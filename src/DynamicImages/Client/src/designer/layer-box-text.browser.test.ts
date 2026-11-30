import { afterEach, describe, expect, it } from "vitest";
import { fixedBox, resetBody, settle } from "../testing/browser-fixtures.js";
import { createTemplate, createTextLayer } from "../models/layer-factories.js";
import type { DiLayerBounds, DiTextLayer } from "../api/types.js";
import "./di-layer-box.element.js";
import type { DiLayerBoxElement } from "./di-layer-box.element.js";

/** Designer text laid out as the server does it (auto width = no wrap); needs real layout. */

afterEach(() => {
  resetBody();
});

function textLayer(width: number | null): DiTextLayer {
  const layer = createTextLayer({ template: createTemplate("Text fixture") }, "Subtitle", { kind: "static", text: "" } as never);
  layer.position = { x: 64, y: 100, anchor: "topLeft" };
  layer.size = { width, height: null };
  layer.style = { ...layer.style, fontSize: 30, maxLines: null, textAlign: "left" };
  return layer;
}

async function mount(layer: DiTextLayer, text: string, measured?: DiLayerBounds): Promise<DiLayerBoxElement> {
  const box = document.createElement("di-layer-box") as DiLayerBoxElement;
  box.layer = layer;
  box.scale = 1;
  box.resolvedText = text;
  box.measured = measured;
  box.style.position = "absolute";
  box.style.inset = "0";
  fixedBox(1200, 630).append(box);
  await settle(box, 4);
  return box;
}

/** One rect per line of the visible text (the measuring copy excluded). */
function lineRects(box: DiLayerBoxElement): DOMRect[] {
  const text = box.shadowRoot!.querySelector<HTMLElement>(".text")!;
  const node = [...text.childNodes].find((child) => child.nodeType === Node.TEXT_NODE && child.textContent!.trim())!;
  const range = document.createRange();
  range.selectNodeContents(node);
  const rects = [...range.getClientRects()].filter((rect) => rect.width > 0);
  // Fragments on one line share a top; count distinct tops.
  return rects.filter((rect, index) => rects.findIndex((other) => Math.abs(other.top - rect.top) < 2) === index);
}

describe("text in a di-layer-box", () => {
  const standfirst = "A short standfirst that sits under the headline";

  it("keeps auto-width text on one line, starting at the box's left edge", async () => {
    const box = await mount(textLayer(null), standfirst);

    const boxRect = box.shadowRoot!.querySelector<HTMLElement>(".box")!.getBoundingClientRect();
    const lines = lineRects(box);

    expect(lines).toHaveLength(1);
    // Not pushed in by template whitespace.
    expect(Math.abs(lines[0].left - boxRect.left)).toBeLessThan(4);
    expect(Math.abs(lines[0].top - boxRect.top)).toBeLessThan(4);
  });

  it("sizes auto-width text to its content until the server measures it, then to the server", async () => {
    const box = await mount(textLayer(null), standfirst);

    const boxEl = box.shadowRoot!.querySelector<HTMLElement>(".box")!;
    const probe = box.shadowRoot!.querySelector<HTMLElement>(".text-measure")!;
    expect(Math.abs(boxEl.offsetWidth - probe.offsetWidth)).toBeLessThan(1);
    expect(boxEl.offsetWidth).toBeLessThan(900);

    box.measured = {
      key: box.layer.key, x: 64, y: 100, width: 640, height: 30, lines: 1, truncated: false,
      resolvedText: standfirst, rotation: 0, pivotX: 64, pivotY: 100,
    };
    await settle(box, 3);

    expect(boxEl.offsetWidth).toBe(640);
  });

  it("places text at the anchor's row inside a fixed-height box, as the server does", async () => {
    for (const [anchor, row] of [["topLeft", 0], ["middleLeft", 0.5], ["bottomLeft", 1]] as const) {
      resetBody();
      const layer = textLayer(500);
      layer.position = { x: 64, y: 300, anchor };
      layer.size = { width: 500, height: 200 };
      const box = await mount(layer, standfirst);

      const boxRect = box.shadowRoot!.querySelector<HTMLElement>(".box")!.getBoundingClientRect();
      const text = box.shadowRoot!.querySelector<HTMLElement>(".text")!.getBoundingClientRect();
      const expectedTop = boxRect.top + row * (boxRect.height - text.height);

      expect(Math.abs(text.top - expectedTop), `${anchor}: text top ${text.top}, expected ${expectedTop}`).toBeLessThan(1);
    }
  });

  it("wraps text with a set width between words, never inside one", async () => {
    const box = await mount(textLayer(200), "Supercalifragilistic expialidocious words");

    expect(lineRects(box).length).toBeGreaterThan(1);
    expect(box.shadowRoot!.querySelector(".text-measure")).toBeNull();
    expect(getComputedStyle(box.shadowRoot!.querySelector(".text")!).overflowWrap).toBe("break-word");
  });
});
