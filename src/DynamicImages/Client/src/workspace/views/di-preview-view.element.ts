import { css, customElement, html, nothing, repeat, state } from "@umbraco-cms/backoffice/external/lit";
import { UmbLitElement } from "@umbraco-cms/backoffice/lit-element";
import { checkerboard } from "../../designer/checkerboard.js";
import type { ManifestWorkspaceView } from "@umbraco-cms/backoffice/workspace";
import { UMB_NOTIFICATION_CONTEXT } from "@umbraco-cms/backoffice/notification";
import { DI_TEMPLATE_WORKSPACE_CONTEXT, type DiTemplateWorkspaceContext } from "../di-template-workspace.context.js";
import "./di-preview-content-picker.element.js";
import "../../components/di-bitmap.element.js";
import { fetchLayout, fetchPreview, regenerateDocument } from "../../api/dynamic-images-api.js";
import type { DiLayer, DiLayerBounds, DiLayerSkip, DiTemplate } from "../../api/types.js";

/** The full-size server render, what each layer resolved to, and the way to regenerate one node. */
@customElement("di-preview-view")
export class DiPreviewViewElement extends UmbLitElement {
  /** Assigned by the workspace editor once the view is instantiated. */
  manifest?: ManifestWorkspaceView;

  #context?: DiTemplateWorkspaceContext;
  #notificationContext?: typeof UMB_NOTIFICATION_CONTEXT.TYPE;
  #abort?: AbortController;

  @state()
  private _template?: DiTemplate;

  /** The page chosen in the Preview content picker, or undefined for sample data. */
  @state()
  private _contentKey?: string;

  @state()
  private _bounds: DiLayerBounds[] = [];

  /** The layers that produced nothing, with why - see DiLayerSkip. */
  @state()
  private _skipped: DiLayerSkip[] = [];

  /** The full-size render, drawn by di-bitmap (no blob: URL, so CSP img-src doesn't apply). */
  @state()
  private _blob?: Blob;

  @state()
  private _loading = false;

  @state()
  private _error?: string;

  @state()
  private _regenerating = false;

  constructor() {
    super();

    this.consumeContext(UMB_NOTIFICATION_CONTEXT, (context) => {
      this.#notificationContext = context;
    });
    this.consumeContext(DI_TEMPLATE_WORKSPACE_CONTEXT, (context) => {
      this.#context = context;
      if (!context) return;

      this.observe(context.template, (template) => {
        this._template = template;
      });
      // Chosen here or in the designer's strip - either way this view re-renders against it.
      this.observe(context.sampleContentKey, (key) => {
        if (key === this._contentKey) return;
        this._contentKey = key;
        void this.#render();
      });
    });
  }

  override connectedCallback() {
    super.connectedCallback();

    void this.#render();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.#abort?.abort();
  }

  async #render() {
    const template = this._template;
    if (!template || !this.#context) return;

    this.#abort?.abort();
    this.#abort = new AbortController();

    this._loading = true;
    this._error = undefined;

    const options = {
      signal: this.#abort.signal,
      contentKey: this._contentKey,
      useSampleData: !this._contentKey,
      // Full size here - this view is where fidelity matters.
      scale: 1,
    };

    try {
      const [blob, layout] = await Promise.all([
        fetchPreview(template, options, this.#context.getToken),
        fetchLayout(template, options, this.#context.getToken),
      ]);

      this._blob = blob;
      this._bounds = layout.layers;
      this._skipped = layout.skipped ?? [];

      this.#context.setServerBounds(layout.layers);
      this.#context.setIssues(layout.issues);
    } catch (error) {
      if ((error as Error)?.name === "AbortError") return;

      this._error = error instanceof Error ? error.message : "The preview could not be rendered.";
    } finally {
      this._loading = false;
    }
  }

  async #regenerateThisNode() {
    if (!this._contentKey || !this.#context) return;

    this._regenerating = true;

    try {
      const result = await regenerateDocument(this._contentKey, this.#context.getToken);

      const generated = result.outcome === "generated" || result.outcome === "generateddraft";

      this.#notificationContext?.peek(generated ? "positive" : "warning", {
        data: { message: result.message ?? result.outcome },
      });
    } catch (error) {
      this.#notificationContext?.peek("danger", {
        data: {
          headline: "The image could not be regenerated",
          message: error instanceof Error ? error.message : "",
        },
      });
    } finally {
      this._regenerating = false;
    }
  }

  #download() {
    if (!this._blob || !this._template) return;

    // Downloads aren't subject to img-src, so a short-lived object URL is fine here.
    const url = URL.createObjectURL(this._blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${this._template.alias || "preview"}.${this._template.output.format}`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  render() {
    if (!this._template) return html`<uui-loader></uui-loader>`;

    return html`
      <div class="grid">
        <uui-box>
          <di-preview-content-picker></di-preview-content-picker>
        </uui-box>

        <uui-box headline="Preview">
          <div slot="header-actions" class="actions">
            <uui-button look="secondary" label="Re-render" ?disabled=${this._loading} @click=${() => this.#render()}>
              Re-render
            </uui-button>
            <uui-button look="secondary" label="Download this image" ?disabled=${!this._blob} @click=${this.#download}>
              Download
            </uui-button>
          </div>

          ${this._loading ? html`<uui-loader-bar></uui-loader-bar>` : nothing}
          ${this._error
            ? html`<div class="error" role="alert"><uui-icon name="icon-alert"></uui-icon> ${this._error}</div>`
            : this._blob
              ? html`<di-bitmap class="render" .blob=${this._blob} label="Rendered preview of this template"></di-bitmap>`
              : nothing}
        </uui-box>

        <uui-box headline="Resolved values">
          ${this._template.layers.length === 0
            ? html`<p class="empty">This template has no layers yet.</p>`
            : html`<uui-table>
                <uui-table-head>
                  <uui-table-head-cell>Layer</uui-table-head-cell>
                  <uui-table-head-cell>Value</uui-table-head-cell>
                  <uui-table-head-cell>Position</uui-table-head-cell>
                  <uui-table-head-cell>Size</uui-table-head-cell>
                </uui-table-head>
                ${repeat(
                  // A row per *template layer*, not per bounds. A layer that resolved to nothing
                  // used to be dropped from this table entirely - no row, no note, no reason -
                  // which is exactly when an editor most needs telling.
                  this._template.layers,
                  (layer) => layer.key,
                  (layer) => this.#renderLayerRow(layer),
                )}
              </uui-table>`}
        </uui-box>

        ${this._contentKey
          ? html`<uui-box headline="This page">
              <p>
                Regenerating writes a new image into
                <code>${this._template.targetPropertyAlias || "the target property"}</code> on the page
                chosen above, replacing the existing media file in place.
              </p>
              <uui-button
                look="primary"
                color="positive"
                label="Regenerate the image for this page"
                ?disabled=${this._regenerating}
                @click=${this.#regenerateThisNode}>
                Regenerate this node
              </uui-button>
            </uui-box>`
          : nothing}
      </div>
    `;
  }

  /** One row per layer: what it drew, or a muted note saying it did not and why. */
  #renderLayerRow(layer: DiLayer) {
    const bounds = this._bounds.find((candidate) => candidate.key === layer.key);

    if (!bounds) {
      const reason = this._skipped.find((skip) => skip.key === layer.key)?.reason;

      return html`
        <uui-table-row class="not-drawn">
          <uui-table-cell>${layer.name || layer.type}</uui-table-cell>
          <uui-table-cell colspan="3">
            <span class="reason">not drawn${reason ? ` — ${reason}` : ""}</span>
          </uui-table-cell>
        </uui-table-row>
      `;
    }

    return html`
      <uui-table-row>
        <uui-table-cell>${layer.name || layer.type}</uui-table-cell>
        <uui-table-cell>
          ${bounds.resolvedText ?? html`<em>—</em>`}
          ${bounds.truncated ? html`<uui-tag color="warning" look="secondary">truncated</uui-tag>` : nothing}
        </uui-table-cell>
        <uui-table-cell>${Math.round(bounds.x)}, ${Math.round(bounds.y)}</uui-table-cell>
        <uui-table-cell>${Math.round(bounds.width)} × ${Math.round(bounds.height)}</uui-table-cell>
      </uui-table-row>
    `;
  }

  static styles = css`
    :host {
      display: block;
      padding: var(--uui-size-layout-1);
      overflow: auto;
    }

    .grid {
      display: grid;
      gap: var(--uui-size-layout-1);
      max-width: 1200px;
    }

    .actions {
      display: flex;
      gap: var(--uui-size-space-2);
      flex-wrap: wrap;
    }

    .render {
      display: block;
    }

    .render::part(canvas) {
      border-radius: var(--uui-border-radius);
      box-shadow: var(--uui-shadow-depth-2);
      /* Behind the image, so a transparent render reads as transparent rather than as white. */
      ${checkerboard}
    }

    .error {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-2);
      color: var(--uui-color-danger);
    }

    .empty {
      color: var(--uui-color-text-alt);
      margin: 0;
    }

    .not-drawn {
      color: var(--uui-color-text-alt);
    }

    .reason {
      font-style: italic;
    }

    code {
      background: var(--uui-color-surface-alt);
      padding: 0 4px;
      border-radius: 2px;
    }
  `;
}

export default DiPreviewViewElement;

declare global {
  interface HTMLElementTagNameMap {
    "di-preview-view": DiPreviewViewElement;
  }
}
