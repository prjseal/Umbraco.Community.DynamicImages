import { afterEach, describe, expect, it, vi } from "vitest";
import "./di-bitmap.element.js";
import type { DiBitmapElement } from "./di-bitmap.element.js";

/** di-bitmap replaces blob: <img> previews so a strict CSP can't break them; needs a real browser to decode. */

async function pngBlob(width: number, height: number, colour: string): Promise<Blob> {
  const canvas = new OffscreenCanvas(width, height);
  const context = canvas.getContext("2d")!;
  context.fillStyle = colour;
  context.fillRect(0, 0, width, height);
  return canvas.convertToBlob({ type: "image/png" });
}

async function mount(): Promise<DiBitmapElement> {
  const element = document.createElement("di-bitmap");
  element.label = "Preview";
  document.body.append(element);
  await element.updateComplete;
  return element;
}

async function waitFor(condition: () => boolean, timeout = 2000) {
  const start = performance.now();
  while (!condition()) {
    if (performance.now() - start > timeout) throw new Error("timed out");
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
}

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

describe("di-bitmap", () => {
  it("draws the blob onto a canvas at its own size, without making an object URL", async () => {
    const createObjectURL = vi.spyOn(URL, "createObjectURL");
    const element = await mount();

    element.blob = await pngBlob(40, 20, "#ff0000");
    await waitFor(() => element.drawn);

    const canvas = element.shadowRoot!.querySelector("canvas")!;
    expect(canvas.width).toBe(40);
    expect(canvas.height).toBe(20);
    expect(Array.from(canvas.getContext("2d")!.getImageData(20, 10, 1, 1).data)).toEqual([255, 0, 0, 255]);
    expect(canvas.getAttribute("role")).toBe("img");
    expect(canvas.getAttribute("aria-label")).toBe("Preview");
    expect(createObjectURL).not.toHaveBeenCalled();
  });

  it("redraws when the blob changes, and the newest blob wins", async () => {
    const element = await mount();

    element.blob = await pngBlob(10, 10, "#ff0000");
    element.blob = await pngBlob(30, 15, "#0000ff");
    await waitFor(() => element.drawn);
    await new Promise((resolve) => setTimeout(resolve, 50));

    const canvas = element.shadowRoot!.querySelector("canvas")!;
    expect(canvas.width).toBe(30);
    expect(Array.from(canvas.getContext("2d")!.getImageData(5, 5, 1, 1).data)).toEqual([0, 0, 255, 255]);
  });

  it("hides the canvas rather than throwing when the blob is not an image", async () => {
    const element = await mount();

    element.blob = new Blob([new Uint8Array([71, 73, 70])], { type: "image/gif" });
    await waitFor(() => element.shadowRoot!.querySelector("canvas")!.hidden);

    expect(element.drawn).toBe(false);
  });
});
