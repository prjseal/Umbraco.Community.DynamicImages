import { afterEach, describe, expect, it } from "vitest";
import { fixedBox, resetBody, settle } from "../testing/browser-fixtures.js";
import { createTemplate, createTextLayer } from "../models/layer-factories.js";
import { anchorToTopLeft } from "../models/anchor.js";
import type { DiLayer, DiTemplate, DiTextLayer } from "../api/types.js";
import "./di-layer-inspector.element.js";

/** The anchor grid's column and "Align inside the box" stay in step, both ways, without moving the box. */

type Inspector = HTMLElement & { template: DiTemplate; layer?: DiLayer };

afterEach(() => resetBody());

function textLayer(): DiTextLayer {
  const template = createTemplate("Align fixture");
  const layer = createTextLayer({ template }, "Name", { kind: "static", text: "Sample value" } as never);
  layer.position = { x: 64, y: 410, anchor: "middleLeft" };
  layer.size = { width: 960, height: 200 };
  layer.style = { ...layer.style, textAlign: "left" };
  return layer;
}

/** Mounts the inspector and records the patch its next change sends. */
async function mount(layer: DiTextLayer) {
  const inspector = document.createElement("di-layer-inspector") as Inspector;
  inspector.template = { ...createTemplate("Align fixture"), layers: [layer] };
  inspector.layer = layer;
  fixedBox(320, 2400).append(inspector);
  await settle(inspector, 4);

  const patches: Partial<DiTextLayer>[] = [];
  inspector.addEventListener("di-layer-change", (event) => patches.push((event as CustomEvent).detail.patch));
  return { inspector, patches };
}

function deep(root: Element | ShadowRoot, selector: string): Element[] {
  const found = [...root.querySelectorAll(selector)];
  for (const element of root.querySelectorAll("*")) if (element.shadowRoot) found.push(...deep(element.shadowRoot, selector));
  return found;
}

const boxOf = (layer: DiTextLayer) => anchorToTopLeft(layer.position, layer.size.width!, layer.size.height!);

describe("the anchor grid and Align inside the box", () => {
  it("sets the alignment from the grid's column, keeping the box still", async () => {
    const layer = textLayer();
    const { inspector, patches } = await mount(layer);

    deep(inspector.shadowRoot!, "di-anchor-picker")[0].dispatchEvent(new CustomEvent("change", { detail: { value: "bottomRight" } }));

    const patch = patches.at(-1)!;
    expect(patch.style?.textAlign).toBe("right");
    expect(patch.position?.anchor).toBe("bottomRight");
    expect(boxOf({ ...layer, position: patch.position! })).toEqual(boxOf(layer));
  });

  it("moves the grid's column to the alignment, keeping its row and the box", async () => {
    const layer = textLayer();
    const { inspector, patches } = await mount(layer);

    const select = deep(inspector.shadowRoot!, "uui-select").find((element) => (element as HTMLSelectElement).value === "left")!;
    (select as HTMLSelectElement).value = "centre";
    select.dispatchEvent(new Event("change"));

    const patch = patches.at(-1)!;
    expect(patch.style?.textAlign).toBe("centre");
    expect(patch.position?.anchor).toBe("middleCentre");
    expect(boxOf({ ...layer, position: patch.position! })).toEqual(boxOf(layer));
  });

  it("only moves the text when X tracks another layer", async () => {
    const layer = textLayer();
    layer.position = { ...layer.position, relativeX: { layerKey: "other", edge: "rightOf", gap: 10 } };
    const { inspector, patches } = await mount(layer);

    const select = deep(inspector.shadowRoot!, "uui-select").find((element) => (element as HTMLSelectElement).value === "left")!;
    (select as HTMLSelectElement).value = "right";
    select.dispatchEvent(new Event("change"));

    const patch = patches.at(-1)!;
    expect(patch.style?.textAlign).toBe("right");
    expect(patch.position).toBeUndefined();
  });
});
