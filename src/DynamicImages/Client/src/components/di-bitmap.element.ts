import { css, customElement, html, property, query, state } from "@umbraco-cms/backoffice/external/lit";
import { UmbLitElement } from "@umbraco-cms/backoffice/lit-element";

/**
 * Draws an image `Blob` onto a canvas. Unlike `<img src="blob:…">`, no URL is involved, so a strict
 * CSP `img-src` can't block it. Style the canvas from outside with `di-bitmap::part(canvas)`.
 */
@customElement("di-bitmap")
export class DiBitmapElement extends UmbLitElement {
  /** The image to draw; null clears the canvas. */
  @property({ attribute: false })
  blob?: Blob | null;

  /** Accessible name, like an `<img>` alt. */
  @property({ type: String })
  label = "";

  /** True once the blob has been drawn. */
  @property({ type: Boolean, reflect: true })
  drawn = false;

  @state()
  private _failed = false;

  @query("canvas")
  private _canvas?: HTMLCanvasElement;

  /** Bumped per decode so a stale decode never paints over a newer one. */
  #generation = 0;

  override updated(changed: Map<PropertyKey, unknown>) {
    if (changed.has("blob")) void this.#draw(this.blob ?? undefined);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();

    // Cancel any in-flight decode and free the canvas memory now.
    this.#generation++;
    if (this._canvas) {
      this._canvas.width = 0;
      this._canvas.height = 0;
    }
    this.drawn = false;
  }

  override connectedCallback() {
    super.connectedCallback();

    // Redraw after a disconnect cleared the canvas.
    if (this.hasUpdated && this.blob) void this.#draw(this.blob);
  }

  async #draw(blob: Blob | undefined) {
    const generation = ++this.#generation;
    const canvas = this._canvas;
    if (!canvas) return;

    if (!blob) {
      canvas.width = 0;
      canvas.height = 0;
      this.drawn = false;
      return;
    }

    let bitmap: ImageBitmap;
    try {
      bitmap = await createImageBitmap(blob);
    } catch {
      if (generation === this.#generation) {
        this._failed = true;
        this.drawn = false;
      }
      return;
    }

    try {
      if (generation !== this.#generation) return;

      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      canvas.getContext("2d")?.drawImage(bitmap, 0, 0);

      this._failed = false;
      this.drawn = true;
    } finally {
      // The canvas holds the pixels now.
      bitmap.close();
    }
  }

  override render() {
    return html`<canvas
      part="canvas"
      role="img"
      aria-label=${this.label}
      ?hidden=${this._failed}
      width="0"
      height="0"></canvas>`;
  }

  static override styles = css`
    :host {
      display: inline-block;
      max-width: 100%;
      line-height: 0;
    }

    canvas {
      display: block;
      max-width: 100%;
      height: auto;
    }

    canvas[hidden] {
      display: none;
    }
  `;
}

export default DiBitmapElement;

declare global {
  interface HTMLElementTagNameMap {
    "di-bitmap": DiBitmapElement;
  }
}
