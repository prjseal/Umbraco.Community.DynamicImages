var Kr = (e) => {
  throw TypeError(e);
};
var fs = (e, t, i) => t.has(e) || Kr("Cannot " + i);
var c = (e, t, i) => (fs(e, t, "read from private field"), i ? i.call(e) : t.get(e)), $ = (e, t, i) => t.has(e) ? Kr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), v = (e, t, i, a) => (fs(e, t, "write to private field"), a ? a.call(e, i) : t.set(e, i), i), I = (e, t, i) => (fs(e, t, "access private method"), i);
var gs = (e, t, i, a) => ({
  set _(o) {
    v(e, t, o, i);
  },
  get _() {
    return c(e, t, a);
  }
});
import { UmbSubmittableWorkspaceContextBase as oh, UmbEntityWorkspaceDataManager as sh, UmbSubmitWorkspaceAction as ya, UmbEntityNamedDetailWorkspaceContextBase as An, UMB_WORKSPACE_CONTEXT as nh, UmbEntityDetailWorkspaceContextBase as rh, UmbWorkspaceActionBase as lh } from "@umbraco-cms/backoffice/workspace";
import { UmbContextToken as nt, UmbContextConsumerController as ch } from "@umbraco-cms/backoffice/context-api";
import { UmbDetailRepositoryBase as Ua, UmbItemRepositoryBase as $c, UmbItemServerDataSourceBase as xc, UmbRepositoryBase as je } from "@umbraco-cms/backoffice/repository";
import { UmbDetailStoreBase as Na, UmbItemStoreBase as Tc } from "@umbraco-cms/backoffice/store";
import { UmbId as kc } from "@umbraco-cms/backoffice/id";
import { UMB_BOOLEAN_VALUE_TYPE as uh, UMB_DATE_TIME_VALUE_TYPE as dh } from "@umbraco-cms/backoffice/value-type";
import { nothing as h, html as r, css as M, state as m, customElement as F, ifDefined as fa, property as f, repeat as re, classMap as Fn, styleMap as V } from "@umbraco-cms/backoffice/external/lit";
import { UmbLitElement as R } from "@umbraco-cms/backoffice/lit-element";
import { UmbTreeServerDataSourceBase as Dc, UmbTreeRepositoryBase as Sc } from "@umbraco-cms/backoffice/tree";
import { UMB_ACTION_EVENT_CONTEXT as rt } from "@umbraco-cms/backoffice/action";
import { UmbRequestReloadChildrenOfEntityEvent as ui, UmbRequestReloadStructureForEntityEvent as Pn, UmbEntityActionBase as di } from "@umbraco-cms/backoffice/entity-action";
import { UMB_NOTIFICATION_CONTEXT as Y } from "@umbraco-cms/backoffice/notification";
import { UmbEntityCreateOptionActionBase as Ec } from "@umbraco-cms/backoffice/entity-create-option-action";
import { UMB_AUTH_CONTEXT as Oe } from "@umbraco-cms/backoffice/auth";
import { umbOpenModal as Rn, UMB_DISCARD_CHANGES_MODAL as ph, umbConfirmModal as Ic, UmbModalToken as Cc, UmbModalBaseElement as Oc } from "@umbraco-cms/backoffice/modal";
import "@umbraco-cms/backoffice/external/uui";
import { UMB_ENTITY_CONTEXT as Mn } from "@umbraco-cms/backoffice/entity";
import { UmbDefaultCollectionContext as Ac } from "@umbraco-cms/backoffice/collection";
import { UmbSelectedEvent as Fc, UmbDeselectedEvent as Pc } from "@umbraco-cms/backoffice/event";
import { UmbConditionBase as hh } from "@umbraco-cms/backoffice/extension-registry";
import { UMB_SECTION_CONTEXT as mh } from "@umbraco-cms/backoffice/section";
import "@umbraco-cms/backoffice/document-type";
import "@umbraco-cms/backoffice/media";
import { UmbArrayState as Gi, UmbStringState as Vr, UmbObjectState as qr, UmbBooleanState as Za, UmbNumberState as yh } from "@umbraco-cms/backoffice/observable-api";
import { UmbPropertyActionBase as fh } from "@umbraco-cms/backoffice/property-action";
import { UMB_PROPERTY_CONTEXT as gh } from "@umbraco-cms/backoffice/property";
import { UMB_DOCUMENT_WORKSPACE_CONTEXT as vh } from "@umbraco-cms/backoffice/document";
import { UmbTextStyles as bh } from "@umbraco-cms/backoffice/style";
import { tryExecute as _h } from "@umbraco-cms/backoffice/resources";
const ts = "dynamic-images", is = "di-template", Ms = "di:templates-changed", wh = "/umbraco/management/api/v1/dynamic-images";
class oi extends Error {
  constructor(t, i, a) {
    super(t), this.status = i, this.detail = a, this.name = "DiApiError";
  }
}
async function g(e, t, i) {
  const a = await t(), o = new Headers(i == null ? void 0 : i.headers);
  a && o.set("Authorization", `Bearer ${a}`);
  let s = i == null ? void 0 : i.body;
  (i == null ? void 0 : i.json) !== void 0 && (o.set("Content-Type", "application/json"), s = JSON.stringify(i.json));
  const n = await fetch(`${wh}${e}`, { ...i, headers: o, body: s });
  if (!n.ok) throw await $h(n);
  return n;
}
async function $h(e) {
  let t = `Request failed (${e.status})`, i;
  try {
    const a = await e.json();
    a != null && a.title && (t = a.title), a != null && a.detail && (i = a.detail);
  } catch {
  }
  return new oi(t, e.status, i);
}
const T = async (e) => e.json();
async function xh(e) {
  const t = await g("/templates?take=500", e);
  return (await T(t)).items;
}
const Ln = async (e, t) => T(await g(`/templates/${e}`, t)), Th = async (e, t) => T(await g("/templates", t, { method: "POST", json: e })), kh = async (e, t) => T(await g(`/templates/${e.key}`, t, { method: "PUT", json: e }));
async function Dh(e, t) {
  await g(`/templates/${e}`, t, { method: "DELETE" });
}
const Sh = async (e, t, i) => T(await g(`/templates/${e}/duplicate`, i, { method: "POST", json: { targetKey: t } })), Eh = async (e, t, i) => T(await g(`/templates/${e}/enabled`, i, { method: "PUT", json: { isEnabled: t } }));
async function Ih(e, t) {
  return (await g(`/templates/${e}/export`, t)).blob();
}
const Ch = async (e, t, i, a = null) => T(await g("/templates/import", i, { method: "POST", json: { json: e, mode: t, parentKey: a } }));
function as(e, t, i, a) {
  const o = new URLSearchParams({ skip: String(e), take: String(t) });
  return i && o.set("foldersOnly", "true"), a && o.set("parentKey", a), o.toString();
}
const Yr = async (e, t, i, a) => T(await g(`/tree/root?${as(e, t, i)}`, a)), Oh = async (e, t, i, a, o) => T(await g(`/tree/children?${as(t, i, a, e)}`, o)), Ah = async (e, t) => T(await g(`/tree/ancestors?descendantKey=${encodeURIComponent(e)}`, t));
async function os(e, t) {
  if (e.length === 0) return [];
  const i = new URLSearchParams();
  for (const a of e) i.append("key", a);
  return T(await g(`/item?${i}`, t));
}
async function Fh(e, t) {
  const i = new URLSearchParams({ skip: String(e.skip ?? 0), take: String(e.take ?? 100) });
  return e.parentKey && i.set("parentKey", e.parentKey), e.filter && i.set("filter", e.filter), e.orderBy && i.set("orderBy", e.orderBy), T(await g(`/collection/templates?${i}`, t));
}
async function Ph(e, t, i) {
  return (await g(`/templates/${e}/thumbnail?width=${t}`, i)).blob();
}
const Rh = async (e, t) => T(await g("/folders", t, { method: "POST", json: e })), Mh = async (e, t) => T(await g(`/folders/${e}`, t)), Lh = async (e, t, i) => T(await g(`/folders/${e}`, i, { method: "PUT", json: { name: t } }));
async function Rc(e, t) {
  await g(`/folders/${e}`, t, { method: "DELETE" });
}
async function zh(e, t, i) {
  await g(`/templates/${e}/move`, i, { method: "PUT", json: { targetKey: t } });
}
async function Wh(e, t, i) {
  await g(`/folders/${e}/move`, i, { method: "PUT", json: { targetKey: t } });
}
async function Uh(e, t, i) {
  await g("/tree/bulk-move", i, { method: "PUT", json: { keys: e, targetKey: t } });
}
const Nh = async (e, t, i) => T(await g("/templates/bulk-duplicate", i, { method: "POST", json: { keys: e, targetKey: t } }));
async function Bh(e, t, i) {
  await g("/tree/sort", i, { method: "PUT", json: { parentKey: e, sorting: t } });
}
const Ls = async (e) => T(await g("/fonts", e)), jh = async (e, t) => T(await g(`/fonts/${e}`, t));
async function Kh(e, t, i = {}) {
  const a = new FormData();
  return a.append("file", e), i.familyKey && a.append("familyKey", i.familyKey), i.parentKey && a.append("parentKey", i.parentKey), T(await g("/fonts", t, { method: "POST", body: a }));
}
const Vh = async (e, t, i = {}) => T(await g("/fonts/register-path", t, { method: "POST", json: { path: e, ...i } })), qh = async (e, t, i = {}) => T(await g("/fonts/register-web", t, { method: "POST", json: { ...e, ...i } })), Yh = async (e, t) => T(await g(`/fonts/${e}/refresh`, t, { method: "POST" })), Hh = async (e, t, i, a, o) => T(await g(`/fonts/${e}`, a, {
  method: "PUT",
  json: { familyName: t, styles: i, weight: (o == null ? void 0 : o.weight) ?? null, isItalic: (o == null ? void 0 : o.isItalic) ?? null }
}));
async function Mc(e, t) {
  await g(`/fonts/${e}`, t, { method: "DELETE" });
}
async function Gh(e, t) {
  return (await g(`/fonts/${e}/file`, t)).arrayBuffer();
}
const Hr = async (e, t, i, a) => T(await g(`/fonts/tree/root?${as(e, t, i)}`, a)), Xh = async (e, t, i, a, o) => T(await g(`/fonts/tree/children?${as(t, i, a, e)}`, o)), Jh = async (e, t) => T(await g(`/fonts/tree/ancestors?descendantKey=${encodeURIComponent(e)}`, t));
async function ss(e, t) {
  if (e.length === 0) return [];
  const i = new URLSearchParams();
  for (const a of e) i.append("key", a);
  return T(await g(`/fonts/item?${i}`, t));
}
async function Zh(e, t) {
  const i = new URLSearchParams({ skip: String(e.skip ?? 0), take: String(e.take ?? 100) });
  return e.parentKey && i.set("parentKey", e.parentKey), e.filter && i.set("filter", e.filter), T(await g(`/fonts/collection?${i}`, t));
}
const Lc = async (e, t, i, a) => T(await g(`/fonts/${e}/references?skip=${t}&take=${i}`, a));
async function Qh(e, t, i, a) {
  const o = new URLSearchParams({ skip: String(t), take: String(i) });
  for (const s of e) o.append("key", s);
  return T(await g(`/fonts/are-referenced?${o}`, a));
}
const em = async (e, t) => T(await g("/fonts/folders", t, { method: "POST", json: e })), tm = async (e, t) => T(await g(`/fonts/folders/${e}`, t)), im = async (e, t, i) => T(await g(`/fonts/folders/${e}`, i, { method: "PUT", json: { name: t } }));
async function zc(e, t) {
  await g(`/fonts/folders/${e}`, t, { method: "DELETE" });
}
const am = async (e, t) => T(await g(`/fonts/families/${e}`, t)), om = async (e, t, i) => T(await g(`/fonts/families/${e}`, i, { method: "PUT", json: { name: t } }));
async function Wc(e, t) {
  await g(`/fonts/families/${e}`, t, { method: "DELETE" });
}
async function sm(e, t, i) {
  await g(`/fonts/families/${e}/move`, i, { method: "PUT", json: { targetKey: t } });
}
async function nm(e, t, i) {
  await g(`/fonts/folders/${e}/move`, i, { method: "PUT", json: { targetKey: t } });
}
async function rm(e, t, i) {
  await g("/fonts/tree/sort", i, { method: "PUT", json: { parentKey: e, sorting: t } });
}
async function lm(e, t, i) {
  await g("/fonts/tree/bulk-move", i, { method: "PUT", json: { keys: e, targetKey: t } });
}
const Uc = async (e) => T(await g("/document-types", e)), cm = async (e, t) => T(await g(`/document-types/${encodeURIComponent(e)}/properties`, t)), um = async (e, t, i) => T(await g(
  `/document-types/${encodeURIComponent(e)}/properties/${encodeURIComponent(t)}/linked`,
  i
));
async function Nc(e, t, i) {
  return (await g("/preview", i, {
    method: "POST",
    signal: t.signal,
    json: {
      template: e,
      contentKey: t.contentKey ?? null,
      useSampleData: t.useSampleData ?? !1,
      scale: t.scale ?? null
    }
  })).blob();
}
const Bc = async (e, t, i) => T(await g("/preview/layout", i, {
  method: "POST",
  signal: t.signal,
  json: {
    template: e,
    contentKey: t.contentKey ?? null,
    useSampleData: t.useSampleData ?? !1
  }
})), jc = async (e, t) => T(await g(`/media/${e}/image-info`, t)), zn = async (e, t) => T(await g(`/documents/${e}/regenerate`, t, { method: "POST" })), Kc = async (e, t, i) => T(await g(`/templates/${e}/regenerate`, i, { method: "POST", json: { onlyMissing: t } })), dm = async (e, t) => T(await g(`/jobs/${e}`, t));
async function pm(e, t) {
  await g(`/jobs/${e}/cancel`, t, { method: "POST" });
}
const hm = async (e, t) => T(await g(`/templates/${e}/usage`, t)), Vc = async (e) => T(await g("/health", e)), mm = async (e) => T(await g("/sync/status", e)), ym = async (e) => T(await g("/sync/export", e, { method: "POST" })), fm = async (e) => T(await g("/sync/import", e, { method: "POST" }));
function Ba(e) {
  const t = `section/${ts}/workspace/${is}/edit/${e}`;
  return new URL(t, document.baseURI).pathname;
}
function gm(e) {
  const t = e ? `/parent/${e.entityType}/${e.unique ?? "null"}` : "";
  return new URL(`section/${ts}/workspace/${is}/create${t}`, document.baseURI).pathname;
}
function si(e, t) {
  const i = t ? `/edit/${t}` : "";
  return new URL(`section/${ts}/workspace/${e}${i}`, document.baseURI).pathname;
}
function vm(e) {
  return new URL(`section/${ts}/dashboard/${e}`, document.baseURI).pathname;
}
function Wn() {
  window.dispatchEvent(new CustomEvent(Ms));
}
const ns = () => crypto.randomUUID();
function rs(e) {
  return {
    x: Math.round(e.x ?? e.template.canvas.width / 2),
    y: Math.round(e.y ?? e.template.canvas.height / 2)
  };
}
function qc(e, t, i) {
  const { x: a, y: o } = rs(e);
  return {
    type: "text",
    key: ns(),
    name: t,
    isVisible: !0,
    isLocked: !1,
    opacity: 1,
    // Dropped layers are centred on the pointer, which is what "I put it there" means.
    position: { x: a, y: o, anchor: "middleCentre" },
    size: { width: Math.round(e.template.canvas.width * 0.8), height: null },
    rotation: 0,
    visibility: { rule: "always" },
    binding: i,
    prefix: "",
    suffix: "",
    style: {
      fontKey: e.defaultFontKey ?? "",
      styleName: null,
      fontSize: 48,
      fontStyle: "Regular",
      colour: "#FFFFFF",
      textAlign: "left",
      lineSpacing: 1.1,
      letterSpacing: 0,
      textTransform: "none",
      maxLines: 3,
      overflow: "shrink"
    }
  };
}
function Yc(e, t, i) {
  const { x: a, y: o } = rs(e);
  return {
    type: "image",
    key: ns(),
    name: t,
    isVisible: !0,
    isLocked: !1,
    opacity: 1,
    position: { x: a, y: o, anchor: "middleCentre" },
    size: { width: 320, height: 180 },
    rotation: 0,
    visibility: { rule: "always" },
    source: i ? { kind: "property", propertyAlias: i, fallback: null } : { kind: "none" },
    fit: "cover",
    cornerRadius: 16,
    border: null
  };
}
function Hc(e, t, i) {
  const { x: a, y: o } = rs(e);
  return {
    type: "badges",
    key: ns(),
    name: t,
    isVisible: !0,
    isLocked: !1,
    opacity: 1,
    position: { x: a, y: o, anchor: "middleCentre" },
    size: {},
    rotation: 0,
    visibility: { rule: "always" },
    itemsPropertyAlias: i,
    labelPropertyAlias: null,
    maxItems: 2,
    gap: 40,
    direction: "horizontal",
    wrap: !1,
    rowGap: 20,
    icon: { kind: "pathPattern", basePath: "/assets/og-icons", propertyAlias: "shortName", extension: ".png" },
    badge: { size: 88, innerSize: 44, fillColour: "#FFFFFF14", borderColour: "#FFFFFF26", borderWidth: 1.5 },
    label: {
      fontKey: e.defaultFontKey ?? "",
      styleName: null,
      fontSize: 22,
      colour: "#6B7280",
      textTransform: "uppercase",
      letterSpacing: 1,
      gap: 10,
      position: "below"
    }
  };
}
const ga = {
  rectangle: { label: "Rectangle", icon: "icon-shape-rectangle-horizontal", shape: "rectangle", size: { width: 400, height: 200 }, cornerRadius: 0 },
  roundedRectangle: {
    label: "Rounded rectangle",
    icon: "icon-shape-square",
    shape: "rectangle",
    size: { width: 400, height: 200 },
    cornerRadius: 24
  },
  circle: { label: "Circle", icon: "icon-shape-circle", shape: "ellipse", size: { width: 200, height: 200 }, lockAspect: !0 },
  ellipse: { label: "Ellipse", icon: "icon-record", shape: "ellipse", size: { width: 300, height: 180 } },
  polygon: { label: "Polygon", icon: "icon-shape-hexagon", shape: "polygon", size: { width: 220, height: 220 }, sides: 6 },
  triangle: { label: "Triangle", icon: "icon-shape-triangle", shape: "polygon", size: { width: 220, height: 200 }, sides: 3 },
  star: { label: "Star", icon: "icon-star", shape: "star", size: { width: 220, height: 220 }, sides: 5, innerRatio: 0.5 }
}, bm = Object.keys(ga);
function _m(e, t = "Shape", i = "rectangle") {
  const { x: a, y: o } = rs(e), s = ga[i] ?? ga.rectangle;
  return {
    type: "rect",
    key: ns(),
    name: t === "Shape" ? s.label : t,
    isVisible: !0,
    isLocked: !1,
    opacity: 1,
    position: { x: a, y: o, anchor: "middleCentre" },
    size: { ...s.size },
    rotation: 0,
    visibility: { rule: "always" },
    shape: s.shape,
    fill: "#00000099",
    gradient: null,
    cornerRadius: s.cornerRadius ?? 0,
    sides: s.sides ?? 5,
    innerRatio: s.innerRatio ?? 0.5,
    border: null,
    ...s.lockAspect ? { lockAspect: !0 } : {}
  };
}
function wm(e) {
  switch (e) {
    case "media":
      return "image";
    case "content":
    case "list":
      return "badges";
    // Spelled out rather than left to the default, because a boolean does not produce a layer at
    // all - see createLayerForProperty. This is what it *would* be if it did.
    case "boolean":
      return "text";
    default:
      return "text";
  }
}
function $m(e, t) {
  if (e.classification === "boolean")
    return { kind: "condition", propertyAlias: e.alias, propertyName: e.name };
  switch (wm(e.classification)) {
    case "image":
      return { kind: "layer", layer: Yc(t, e.name, e.alias) };
    case "badges":
      return { kind: "layer", layer: Hc(t, e.name, e.alias) };
    default:
      return { kind: "layer", layer: qc(t, e.name, xm(e)) };
  }
}
function xm(e) {
  return e.alias === "name" ? { kind: "nodeName" } : e.alias === "readingTime" ? { kind: "readingTime", propertyAlias: "mainContent" } : e.classification === "date" ? { kind: "date", propertyAlias: e.alias, format: "d MMMM yyyy" } : { kind: "property", propertyAlias: e.alias };
}
function Gc() {
  return { kind: "linear", from: "#000000CC", to: "#00000000", angle: 180, centreX: 0.5, centreY: 0.5 };
}
function Tm(e) {
  return {
    schemaVersion: 2,
    key: crypto.randomUUID(),
    alias: "",
    name: e,
    isEnabled: !0,
    docTypeAliases: [],
    targetPropertyAlias: "",
    trigger: { onPublish: !0, onlyWhenEmpty: !0 },
    output: { mediaFolderKey: null, fileNamePattern: "{name}", format: "png", quality: 90 },
    canvas: {
      width: 1200,
      height: 630,
      background: "#0B0F19",
      baseImage: { kind: "none" },
      baseImageFit: "cover"
    },
    layers: [],
    // The server stamps this on save; an epoch value means "I have never seen a stored version",
    // which the concurrency check treats as a first write.
    updatedUtc: (/* @__PURE__ */ new Date(0)).toISOString()
  };
}
const Xc = [
  "topLeft",
  "topCentre",
  "topRight",
  "middleLeft",
  "middleCentre",
  "middleRight",
  "bottomLeft",
  "bottomCentre",
  "bottomRight"
];
function va(e) {
  switch (e) {
    case "topLeft":
    case "middleLeft":
    case "bottomLeft":
      return 0;
    case "topCentre":
    case "middleCentre":
    case "bottomCentre":
      return 0.5;
    default:
      return 1;
  }
}
function ba(e) {
  switch (e) {
    case "topLeft":
    case "topCentre":
    case "topRight":
      return 0;
    case "middleLeft":
    case "middleCentre":
    case "middleRight":
      return 0.5;
    default:
      return 1;
  }
}
function zs(e, t) {
  const i = e < 0.25 ? 0 : e < 0.75 ? 1 : 2, a = t < 0.25 ? 0 : t < 0.75 ? 1 : 2;
  return Xc[a * 3 + i];
}
function ls(e, t, i) {
  return {
    x: e.x - t * va(e.anchor),
    y: e.y - i * ba(e.anchor)
  };
}
function Un(e, t, i, a, o) {
  return {
    x: e + i * va(o),
    y: t + a * ba(o)
  };
}
function km(e, t, i, a) {
  const o = ls(e, t, i), s = Un(o.x, o.y, t, i, a);
  return { ...e, x: Math.round(s.x), y: Math.round(s.y), anchor: a };
}
function Dm(e, t, i, a) {
  const o = km(e, t || 0, i || 0, a);
  return {
    ...o,
    x: t ? o.x : e.x,
    y: i ? o.y : e.y
  };
}
function Sm(e, t) {
  const i = Un(e.x, e.y, e.width, e.height, t.anchor);
  return { ...t, x: Math.round(i.x), y: Math.round(i.y) };
}
function Jc(e) {
  let t = e % 360;
  return t > 180 ? t -= 360 : t <= -180 && (t += 360), t === 0 ? 0 : t;
}
function fi(e, t, i, a, o) {
  if (o === 0) return { x: e, y: t };
  const s = o * Math.PI / 180, n = Math.cos(s), l = Math.sin(s), p = e - i, y = t - a;
  return { x: i + p * n - y * l, y: a + p * l + y * n };
}
function Em(e, t, i, a, o) {
  return fi(e, t, i, a, -o);
}
function Zc(e, t, i, a) {
  if (a === 0) return e;
  const o = [
    fi(e.x, e.y, t, i, a),
    fi(e.x + e.width, e.y, t, i, a),
    fi(e.x + e.width, e.y + e.height, t, i, a),
    fi(e.x, e.y + e.height, t, i, a)
  ], s = Math.min(...o.map((y) => y.x)), n = Math.max(...o.map((y) => y.x)), l = Math.min(...o.map((y) => y.y)), p = Math.max(...o.map((y) => y.y));
  return { x: s, y: l, width: n - s, height: p - l };
}
const Im = 10;
function Ue(e, t) {
  return t === "x" ? !!e.relativeX : !!e.relativeY;
}
function Qc(e) {
  return !!e.relativeX || !!e.relativeY;
}
function Co(e, t) {
  return t === "x" ? e.relativeX : e.relativeY;
}
function Gr(e) {
  return e === "below" || e === "above";
}
function Xr(e) {
  const t = [];
  return e.relativeX && t.push(e.relativeX), e.relativeY && t.push(e.relativeY), t;
}
function Cm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e)
    t.has(i.key) || t.set(i.key, i);
  return t;
}
function Om(e, t) {
  const i = t.get(e);
  if (!i) return !1;
  const a = /* @__PURE__ */ new Set(), o = Xr(i.position).map((s) => s.layerKey);
  for (; o.length > 0; ) {
    const s = o.pop();
    if (s === e) return !0;
    if (a.has(s)) continue;
    a.add(s);
    const n = t.get(s);
    n && o.push(...Xr(n.position).map((l) => l.layerKey));
  }
  return !1;
}
function Am(e, t, i) {
  const a = e.position;
  if (!Qc(a)) return a;
  if (Om(e.key, t))
    return { x: a.x, y: a.y, anchor: a.anchor };
  let o = a.x, s = a.y, n = va(a.anchor), l = ba(a.anchor);
  const p = Jr(e, a.relativeX, !1, t, i);
  p && (o = p.coordinate, n = p.factor);
  const y = Jr(e, a.relativeY, !0, t, i);
  return y && (s = y.coordinate, l = y.factor), { x: o, y: s, anchor: zs(n, l) };
}
function Jr(e, t, i, a, o) {
  if (!t || Gr(t.edge) !== i) return;
  const s = /* @__PURE__ */ new Set([e.key]);
  let n = t.layerKey;
  for (; !s.has(n); ) {
    s.add(n);
    const l = a.get(n);
    if (!l) return;
    const p = o(n);
    if (p)
      switch (t.edge) {
        case "below":
          return { coordinate: p.y + p.height + t.gap, factor: 0 };
        case "above":
          return { coordinate: p.y - t.gap, factor: 1 };
        case "rightOf":
          return { coordinate: p.x + p.width + t.gap, factor: 0 };
        default:
          return { coordinate: p.x - t.gap, factor: 1 };
      }
    const y = i ? l.position.relativeY : l.position.relativeX;
    if (!y || Gr(y.edge) !== i) return;
    n = y.layerKey;
  }
}
function Fm(e, t, i) {
  const a = Cm(e), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), n = (l) => {
    const p = o.get(l.key);
    if (p) return p;
    let y;
    s.has(l.key) ? y = { x: l.position.x, y: l.position.y, anchor: l.position.anchor } : (s.add(l.key), y = Am(l, a, (he) => {
      const $e = a.get(he);
      return $e && !i($e) ? n($e).extent : void 0;
    }), s.delete(l.key));
    const S = t(l), E = ls(y, S.width, S.height), z = { x: E.x, y: E.y, width: S.width, height: S.height }, Fe = { position: y, box: z, extent: Zc(z, y.x, y.y, l.rotation ?? 0) };
    return o.set(l.key, Fe), Fe;
  };
  for (const l of e) n(l);
  return o;
}
function Ws(e, t, i) {
  return t === "x" ? {
    ...e,
    relativeX: null,
    x: i ? Math.round(i.x) : e.x,
    anchor: i ? zs(va(i.anchor), ba(e.anchor)) : e.anchor
  } : {
    ...e,
    relativeY: null,
    y: i ? Math.round(i.y) : e.y,
    anchor: i ? zs(va(e.anchor), ba(i.anchor)) : e.anchor
  };
}
var me, Ye, Me, gt;
class Pm {
  constructor(t = 100) {
    $(this, me, []);
    $(this, Ye, []);
    $(this, Me, 0);
    $(this, gt);
    this.limit = t;
  }
  get canUndo() {
    return c(this, me).length > 0;
  }
  get canRedo() {
    return c(this, Ye).length > 0;
  }
  /** Records the state *before* a change. Ignored inside a transaction, which already took one. */
  push(t) {
    c(this, Me) > 0 || (c(this, me).push(structuredClone(t)), c(this, me).length > this.limit && c(this, me).shift(), v(this, Ye, []));
  }
  /**
   * Starts a coalesced change. Nested calls are counted, so a drag that internally begins another
   * transaction still ends up as one undo entry.
   */
  begin(t) {
    c(this, Me) === 0 && v(this, gt, structuredClone(t)), gs(this, Me)._++;
  }
  /**
   * Ends it. <paramref name="changed"/> false discards the snapshot, so a click that selected a
   * layer without moving it does not leave an empty undo step behind.
   */
  end(t = !0) {
    c(this, Me) !== 0 && (gs(this, Me)._--, !(c(this, Me) > 0) && (t && c(this, gt) !== void 0 && (c(this, me).push(c(this, gt)), c(this, me).length > this.limit && c(this, me).shift(), v(this, Ye, [])), v(this, gt, void 0)));
  }
  undo(t) {
    const i = c(this, me).pop();
    if (i !== void 0)
      return c(this, Ye).push(structuredClone(t)), i;
  }
  redo(t) {
    const i = c(this, Ye).pop();
    if (i !== void 0)
      return c(this, me).push(structuredClone(t)), i;
  }
  clear() {
    v(this, me, []), v(this, Ye, []), v(this, Me, 0), v(this, gt, void 0);
  }
}
me = new WeakMap(), Ye = new WeakMap(), Me = new WeakMap(), gt = new WeakMap();
const Us = 3, Rm = (e) => Mm(e), Zr = (e, t) => e.slice(0, Math.max(0, t)).join("."), Mm = (e) => (e ?? "").split(".").map((t) => t.trim()).filter((t) => t.length > 0), Lm = "Page";
function zm(e) {
  return e.isSystem ? Lm : e.tab ? `${e.tab} › ${e.group}` : e.group;
}
const pi = (e) => e ?? Number.MAX_SAFE_INTEGER;
function Wm(e) {
  return e.map((t, i) => ({ property: t, index: i })).sort((t, i) => Number(i.property.isSystem) - Number(t.property.isSystem) || pi(t.property.tabSortOrder) - pi(i.property.tabSortOrder) || pi(t.property.groupSortOrder) - pi(i.property.groupSortOrder) || pi(t.property.sortOrder) - pi(i.property.sortOrder) || t.index - i.index).map(({ property: t }) => t);
}
function Um(e, t) {
  const i = Wm(e).map((a) => ({
    name: a.name,
    value: a.alias,
    group: zm(a),
    selected: a.alias === t
  }));
  return i.push({ name: "- none -", value: "", selected: !t }), t && !e.some((a) => a.alias === t) && i.push({ name: `${t} (not in this list)`, value: t, selected: !0 }), i;
}
function Nm(e, t) {
  return t === "all" || e.length === 0 ? "Property on the linked item" : `Property on the linked ${e.join(" or ")}`;
}
const Bm = "DynamicImages.Workspace.Template", jm = 12, Qr = 36;
var Di, vt, Vt, qt, Si, Yt, Ei, Ii, Ht, bt, Ci, He, Oi, Ai, ye, Fa, Gt, Le, Xt, k, eu, Fi, Pi, Ns, Bs, js, Ve, Ut, Ks, ro, tu, iu, au, Vs;
class Km extends oh {
  constructor(i) {
    super(i, Bm);
    $(this, k);
    $(this, Di);
    $(this, vt);
    $(this, Vt);
    $(this, qt);
    $(this, Si);
    $(this, Yt);
    $(this, Ei);
    $(this, Ii);
    $(this, Ht);
    $(this, bt);
    $(this, Ci);
    $(this, He);
    $(this, Oi);
    $(this, Ai);
    $(this, ye);
    $(this, Fa);
    $(this, Gt);
    $(this, Le);
    $(this, Xt);
    $(this, Fi);
    $(this, Pi);
    this._data = new sh(this), this.template = this._data.current, v(this, Di, new Gi([], (a) => a.key)), this.layers = c(this, Di).asObservable(), v(this, vt, new Vr(void 0)), this.selectedLayerKey = c(this, vt).asObservable(), v(this, Vt, new Gi([], (a) => a.alias)), this.properties = c(this, Vt).asObservable(), v(this, qt, new qr({})), this.linkedProperties = c(this, qt).asObservable(), v(this, Si, new qr({})), this.linkedCaptions = c(this, Si).asObservable(), v(this, Yt, new Gi([], (a) => a.key)), this.fonts = c(this, Yt).asObservable(), v(this, Ei, new Gi([], (a) => a.key)), this.serverBounds = c(this, Ei).asObservable(), v(this, Ii, new Gi([], (a) => `${a.code}:${a.layerKey ?? ""}:${a.message}`)), this.issues = c(this, Ii).asObservable(), v(this, Ht, new Vr(void 0)), this.sampleContentKey = c(this, Ht).asObservable(), v(this, bt, new Za(!0)), this.useSampleData = c(this, bt).asObservable(), v(this, Ci, new yh(1)), this.zoom = c(this, Ci).asObservable(), v(this, He, new Za(!0)), this.loading = c(this, He).asObservable(), this.unique = this._data.createObservablePartOfCurrent((a) => a == null ? void 0 : a.key), v(this, Oi, new Za(!1)), this.canUndo = c(this, Oi).asObservable(), v(this, Ai, new Za(!1)), this.canRedo = c(this, Ai).asObservable(), v(this, ye, new Pm()), v(this, Le, !1), v(this, Xt, !1), this.getHasUnpersistedChanges = () => this._data.getHasUnpersistedChanges(), v(this, Fi, async (a) => {
      const o = a.detail;
      if (c(this, Xt) || !(o != null && o.url) || !I(this, k, eu).call(this, o.url) || !this.getHasUnpersistedChanges()) return !0;
      a.preventDefault();
      try {
        return await Rn(this, ph), v(this, Xt, !0), window.history.pushState({}, "", o.url instanceof URL ? o.url.href : o.url), !0;
      } catch {
        return !1;
      }
    }), v(this, Pi, (a) => {
      this.getHasUnpersistedChanges() && (a.preventDefault(), a.returnValue = "");
    }), this.getToken = () => {
      var a;
      return (a = c(this, Fa)) == null ? void 0 : a.getLatestToken();
    }, this.getEntityType = () => "di-template", this.getUnique = () => {
      var a;
      return (a = this._data.getCurrent()) == null ? void 0 : a.key;
    }, this.getData = () => this._data.getCurrent(), this.routes.setRoutes([
      {
        // Create… on a folder in the tree: the same shape as core's create routes, so the new
        // template is saved into the folder it was started from.
        path: "create/parent/:parentEntityType/:parentUnique",
        component: () => Promise.resolve().then(() => xs),
        setup: (a, o) => {
          const s = o.match.params.parentUnique;
          return this.createScaffold(void 0, s && s !== "null" ? s : null);
        }
      },
      {
        path: "create",
        component: () => Promise.resolve().then(() => xs),
        setup: () => this.createScaffold()
      },
      {
        // `:unique` rather than `:key` so this workspace's route reads like every other one in
        // the backoffice, and so anything matching on the conventional param name finds it.
        path: "edit/:unique",
        component: () => Promise.resolve().then(() => xs),
        setup: (a, o) => this.load(o.match.params.unique)
      },
      {
        path: "",
        redirectTo: "create"
      }
    ]), this.consumeContext(Oe, (a) => {
      v(this, Fa, a);
    }), this.consumeContext(Y, (a) => {
      v(this, Gt, a);
    }), window.addEventListener("willchangestate", c(this, Fi)), window.addEventListener("beforeunload", c(this, Pi)), this.observe(this._data.createObservablePartOfCurrent((a) => a == null ? void 0 : a.name), (a) => {
      this.view.setTitle(a || "New template");
    });
  }
  /** True until the first successful save. `isNew` itself is an observable on the base class. */
  get isUnsaved() {
    return c(this, Le);
  }
  // ------------------------------------------------------------------ loading
  async load(i) {
    c(this, He).setValue(!0), v(this, Le, !1);
    try {
      const a = await Ln(i, this.getToken);
      I(this, k, Ut).call(this, a, { resetHistory: !0, persist: !0 }), I(this, k, iu).call(this), this.setIsNew(!1), await I(this, k, Ns).call(this, a);
    } catch (a) {
      I(this, k, Vs).call(this, "This template could not be loaded", a);
    } finally {
      c(this, He).setValue(!1);
    }
  }
  async createScaffold(i = "New template", a = null) {
    c(this, He).setValue(!0), v(this, Le, !0), I(this, k, Ut).call(this, { ...Tm(i), parentKey: a }, { resetHistory: !0, persist: !0 }), this.setIsNew(!0), await I(this, k, Ns).call(this, this._data.getCurrent()), c(this, He).setValue(!1);
  }
  async reloadProperties() {
    const i = this._data.getCurrent();
    if (!i) return;
    const a = await I(this, k, js).call(this, i.docTypeAliases);
    c(this, Vt).setValue(a), c(this, qt).setValue(await I(this, k, Bs).call(this, i.docTypeAliases, a));
  }
  async reloadFonts() {
    c(this, Yt).setValue(await Ls(this.getToken).catch(() => []));
  }
  updateTemplateFields(i) {
    I(this, k, Ve).call(this, (a) => ({ ...a, ...i }));
  }
  updateCanvas(i) {
    I(this, k, Ve).call(this, (a) => ({ ...a, canvas: { ...a.canvas, ...i } }));
  }
  updateOutput(i) {
    I(this, k, Ve).call(this, (a) => ({ ...a, output: { ...a.output, ...i } }));
  }
  updateTrigger(i) {
    I(this, k, Ve).call(this, (a) => ({ ...a, trigger: { ...a.trigger, ...i } }));
  }
  addLayer(i, a = !0) {
    I(this, k, Ve).call(this, (o) => ({ ...o, layers: [...o.layers, i] })), a && this.selectLayer(i.key);
  }
  /** A shallow merge onto one layer. Nested objects are replaced wholesale by design. */
  updateLayer(i, a) {
    I(this, k, Ve).call(this, (o) => ({
      ...o,
      layers: o.layers.map((s) => s.key === i ? { ...s, ...a } : s)
    }));
  }
  /**
   * Removes a layer, and detaches anything positioned against it in the same update - so one undo
   * restores both the layer and the links to it. `resolvedPositions` is where those layers were
   * actually drawn, which is what lets them stay put; without it they fall back to their own
   * stored coordinates.
   */
  removeLayer(i, a) {
    I(this, k, Ve).call(this, (o) => ({
      ...o,
      layers: o.layers.filter((s) => s.key !== i).map((s) => {
        var l, p;
        let n = s.position;
        return ((l = Co(n, "x")) == null ? void 0 : l.layerKey) === i && (n = Ws(n, "x", a == null ? void 0 : a.get(s.key))), ((p = Co(n, "y")) == null ? void 0 : p.layerKey) === i && (n = Ws(n, "y", a == null ? void 0 : a.get(s.key))), n === s.position ? s : { ...s, position: n };
      })
    })), c(this, vt).getValue() === i && this.selectLayer(void 0);
  }
  duplicateLayer(i) {
    var s;
    const a = (s = this._data.getCurrent()) == null ? void 0 : s.layers.find((n) => n.key === i);
    if (!a) return;
    const o = {
      ...structuredClone(a),
      key: crypto.randomUUID(),
      name: `${a.name} copy`,
      // Offset so the copy is visibly a copy rather than hidden exactly behind the original.
      position: { ...a.position, x: a.position.x + 20, y: a.position.y + 20 }
    };
    this.addLayer(o);
  }
  /** Moves a layer to an index in the array, which is its z-order. */
  moveLayer(i, a) {
    I(this, k, Ve).call(this, (o) => {
      const s = [...o.layers], n = s.findIndex((p) => p.key === i);
      if (n < 0) return o;
      const [l] = s.splice(n, 1);
      return s.splice(Math.max(0, Math.min(s.length, a)), 0, l), { ...o, layers: s };
    });
  }
  setLayerVisible(i, a) {
    this.updateLayer(i, { isVisible: a });
  }
  setLayerLocked(i, a) {
    this.updateLayer(i, { isLocked: a });
  }
  selectLayer(i) {
    c(this, vt).setValue(i);
  }
  getSelectedLayer() {
    var a;
    const i = c(this, vt).getValue();
    return i ? (a = this._data.getCurrent()) == null ? void 0 : a.layers.find((o) => o.key === i) : void 0;
  }
  // ------------------------------------------------------------------ transactions and history
  /** Opens a coalesced change - a whole drag becomes one undo entry rather than hundreds. */
  beginTransaction() {
    const i = this._data.getCurrent();
    i && c(this, ye).begin(i);
  }
  endTransaction(i = !0) {
    c(this, ye).end(i), I(this, k, Ks).call(this);
  }
  undo() {
    const i = this._data.getCurrent();
    if (!i) return;
    const a = c(this, ye).undo(i);
    a && I(this, k, Ut).call(this, a);
  }
  redo() {
    const i = this._data.getCurrent();
    if (!i) return;
    const a = c(this, ye).redo(i);
    a && I(this, k, Ut).call(this, a);
  }
  // ------------------------------------------------------------------ preview state
  setServerBounds(i) {
    c(this, Ei).setValue(i);
  }
  setIssues(i) {
    c(this, Ii).setValue(i);
  }
  /**
   * The page previews render against, or undefined for sample data. One value for the whole
   * workspace, so the Preview & test picker and the designer strip's picker always agree - and
   * remembered per template, so coming back to it does not mean choosing again.
   */
  setSampleContentKey(i) {
    c(this, Ht).setValue(i), c(this, bt).setValue(!i), I(this, k, tu).call(this, i);
  }
  setUseSampleData(i) {
    c(this, bt).setValue(i);
  }
  setZoom(i) {
    c(this, Ci).setValue(Math.max(0.1, Math.min(4, i)));
  }
  // ------------------------------------------------------------------ saving
  async submit() {
    var a, o;
    const i = this._data.getCurrent();
    if (!i) throw new Error("There is nothing to save.");
    try {
      const s = c(this, Le) ? await Th(i, this.getToken) : await kh(i, this.getToken);
      I(this, k, Ut).call(this, s.template, { resetHistory: !0, persist: !0 });
      const n = c(this, Le);
      v(this, Le, !1), this.setIsNew(!1), Wn(), await I(this, k, au).call(this, s.template, n), (a = c(this, Gt)) == null || a.peek("positive", {
        data: { message: `'${s.template.name}' saved.` }
      });
      for (const l of s.warnings)
        (o = c(this, Gt)) == null || o.peek("warning", { data: { message: l.message } });
      n && window.history.replaceState({}, "", Ba(s.template.key));
    } catch (s) {
      throw I(this, k, Vs).call(this, "The template could not be saved", s), s;
    }
  }
  resetState() {
    super.resetState(), this._data.clear(), v(this, Xt, !1);
  }
  destroy() {
    window.removeEventListener("willchangestate", c(this, Fi)), window.removeEventListener("beforeunload", c(this, Pi)), c(this, ye).clear(), super.destroy();
  }
}
Di = new WeakMap(), vt = new WeakMap(), Vt = new WeakMap(), qt = new WeakMap(), Si = new WeakMap(), Yt = new WeakMap(), Ei = new WeakMap(), Ii = new WeakMap(), Ht = new WeakMap(), bt = new WeakMap(), Ci = new WeakMap(), He = new WeakMap(), Oi = new WeakMap(), Ai = new WeakMap(), ye = new WeakMap(), Fa = new WeakMap(), Gt = new WeakMap(), Le = new WeakMap(), Xt = new WeakMap(), k = new WeakSet(), /**
 * True when the new URL leaves this workspace. Switching between the four workspace views keeps
 * the workspace's own path as a prefix (`…/edit/<key>/view/<pathname>`), so this is false for
 * those and the editor is never prompted for moving between Design and Preview & test.
 *
 * Core has the same check as a protected method on `UmbEntityDetailWorkspaceContextBase`.
 * There is no exported helper for it, so it is inlined rather than reached for.
 *
 * The `URL` branch is not defensive padding: a real in-app navigation puts a `URL` **object**
 * in `event.detail.url`, and only a synthetic event carries a string. Without it `.includes`
 * throws, and because the handler is async the rejection is swallowed - so the guard silently
 * did nothing on exactly the navigations it exists for, while passing every test that
 * dispatched the event by hand.
 */
eu = function(i) {
  return !(i instanceof URL ? i.href : i).includes(this.routes.getActiveLocalPath());
}, Fi = new WeakMap(), Pi = new WeakMap(), Ns = async function(i) {
  const [a, o] = await Promise.all([
    Ls(this.getToken).catch(() => []),
    I(this, k, js).call(this, i.docTypeAliases)
  ]);
  c(this, Yt).setValue(a), c(this, Vt).setValue(o), c(this, qt).setValue(await I(this, k, Bs).call(this, i.docTypeAliases, o));
}, Bs = async function(i, a) {
  const o = {}, s = {};
  if (i.length === 0) return o;
  let n = a.filter((p) => p.classification === "content").slice(0, jm).map((p) => p.alias), l = 0;
  for (let p = 1; p <= Us && n.length > 0 && l < Qr; p++) {
    const y = n.slice(0, Qr - l);
    l += y.length;
    const S = await Promise.all(y.map(async (E) => {
      var Yi;
      const z = await Promise.all(
        i.map((le) => um(le, E, this.getToken).catch(() => null))
      ), Fe = /* @__PURE__ */ new Map();
      for (const le of z.flatMap((pt) => (pt == null ? void 0 : pt.properties) ?? []))
        Fe.has(le.alias) || Fe.set(le.alias, le);
      const he = z.filter((le) => le !== null), $e = [...new Set(he.flatMap((le) => le.targetDocTypes.map((pt) => pt.name)))], Rt = he.some((le) => le.inference === "all") ? "all" : (Yi = he[0]) == null ? void 0 : Yi.inference;
      return { prefix: E, properties: [...Fe.values()], caption: Nm($e, Rt) };
    }));
    n = [];
    for (const E of S)
      E.properties.length !== 0 && (o[E.prefix] = E.properties, s[E.prefix] = E.caption, p < Us && n.push(...E.properties.filter((z) => z.classification === "content" && !z.isSystem).map((z) => `${E.prefix}.${z.alias}`)));
  }
  return c(this, Si).setValue(s), o;
}, js = async function(i) {
  if (i.length === 0) return [];
  const a = await Promise.all(
    i.map((s) => cm(s, this.getToken).catch(() => []))
  ), o = /* @__PURE__ */ new Map();
  for (const s of a.flat())
    o.has(s.alias) || o.set(s.alias, s);
  return [...o.values()];
}, // ------------------------------------------------------------------ mutation
/**
 * The single write path. Everything the designer changes goes through here, which is what makes
 * the undo stack, the dirty flag and the derived observables consistent by construction.
 */
Ve = function(i, a = !0) {
  const o = this._data.getCurrent();
  if (!o) return;
  a && c(this, ye).push(o);
  const s = i(structuredClone(o));
  I(this, k, Ut).call(this, s);
}, /**
 * `persist` marks this template as the saved state too. Both halves get the *same* object, so
 * the JSON comparison behind `getHasUnpersistedChanges()` cannot report a false positive.
 */
Ut = function(i, a) {
  a != null && a.resetHistory && c(this, ye).clear(), this._data.setCurrent(i), a != null && a.persist && this._data.setPersisted(i), c(this, Di).setValue(i.layers), I(this, k, Ks).call(this);
}, Ks = function() {
  c(this, Oi).setValue(c(this, ye).canUndo), c(this, Ai).setValue(c(this, ye).canRedo);
}, ro = function() {
  var i;
  return `di:sample-node:${((i = this._data.getCurrent()) == null ? void 0 : i.key) ?? "new"}`;
}, tu = function(i) {
  try {
    i ? localStorage.setItem(I(this, k, ro).call(this), JSON.stringify({ key: i })) : localStorage.removeItem(I(this, k, ro).call(this));
  } catch {
  }
}, /** Accepts the older remembered shape too, which stored the whole picked item. */
iu = function() {
  let i;
  try {
    const a = localStorage.getItem(I(this, k, ro).call(this));
    i = a ? JSON.parse(a).key : void 0;
  } catch {
    i = void 0;
  }
  c(this, Ht).setValue(i), c(this, bt).setValue(!i);
}, au = async function(i, a) {
  const o = await this.getContext(rt).catch(() => {
  });
  o && (a ? o.dispatchEvent(new ui({
    entityType: i.parentKey ? "di-template-folder" : "di-template-root",
    unique: i.parentKey ?? null
  })) : o.dispatchEvent(new Pn({ entityType: "di-template", unique: i.key })));
}, Vs = function(i, a) {
  var s;
  const o = a instanceof oi ? a.detail ?? a.message : a instanceof Error ? a.message : i;
  console.error("[DynamicImages]", i, a), (s = c(this, Gt)) == null || s.peek("danger", { data: { headline: i, message: o } });
};
const At = new nt(
  "UmbWorkspaceContext",
  void 0,
  // Discriminated on the workspace alias, so consuming it inside a document workspace (where the
  // property action lives) cannot accidentally resolve this one.
  (e) => {
    var t;
    return ((t = e.getEntityType) == null ? void 0 : t.call(e)) === "di-template";
  }
), Qe = "di-template-root", N = "di-template-folder", G = is, Kt = "DynamicImages.Tree.Templates", gi = "DynamicImages.Repository.TemplateTree", na = "DynamicImages.Repository.TemplateFolder", Vm = "DynamicImages.Store.TemplateFolder", Oo = "DynamicImages.Workspace.TemplateFolder", ou = "DynamicImages.Workspace.TemplateRoot", vs = "DynamicImages.Repository.TemplateItem", qm = "DynamicImages.Store.TemplateItem", bs = "DynamicImages.Repository.TemplateDetail", Ym = "DynamicImages.Store.TemplateDetail", el = "DynamicImages.Repository.MoveTemplate", tl = "DynamicImages.Repository.MoveTemplateFolder", il = "DynamicImages.Repository.DuplicateTemplate", al = "DynamicImages.Repository.BulkMoveTemplates", ol = "DynamicImages.Repository.BulkDuplicateTemplates", sl = "DynamicImages.Repository.SortTemplateChildren", Nn = "icon-picture", Bn = "icon-picture color-grey", su = "icon-folder", Ao = "DynamicImages.Collection.Templates", nl = "DynamicImages.Repository.TemplateCollection";
async function x(e, t) {
  const i = (async () => {
    const a = await new ch(e, Oe).asPromise().catch(() => {
    });
    try {
      return { data: await t(() => a == null ? void 0 : a.getLatestToken()) };
    } catch (o) {
      throw o instanceof oi ? { type: "error", title: o.message, status: o.status, detail: o.detail } : o;
    }
  })();
  return await _h(e, i);
}
var _t;
class Hm {
  constructor(t) {
    $(this, _t);
    v(this, _t, t);
  }
  async createScaffold(t) {
    return { data: {
      entityType: N,
      unique: kc.new(),
      name: "",
      ...t
    } };
  }
  async read(t) {
    if (!t) throw new Error("Unique is missing");
    const { data: i, error: a } = await x(c(this, _t), (o) => Mh(t, o));
    return i ? { data: { entityType: N, unique: i.key, name: i.name } } : { error: a };
  }
  async create(t, i) {
    if (!t.unique) throw new Error("Unique is missing");
    if (!t.name) throw new Error("Name is missing");
    const a = t.unique, { error: o } = await x(c(this, _t), (s) => Rh({ key: a, name: t.name, parentKey: i }, s));
    return o ? { error: o } : this.read(a);
  }
  async update(t) {
    if (!t.unique) throw new Error("Unique is missing");
    if (!t.name) throw new Error("Folder name is missing");
    const i = t.unique, { error: a } = await x(c(this, _t), (o) => Lh(i, t.name, o));
    return a ? { error: a } : this.read(i);
  }
  async delete(t) {
    if (!t) throw new Error("Unique is missing");
    return x(c(this, _t), (i) => Rc(t, i));
  }
}
_t = new WeakMap();
const jn = new nt("DiTemplateFolderStore");
class nu extends Na {
  constructor(t) {
    super(t, jn);
  }
}
class rl extends Ua {
  constructor(t) {
    super(t, Hm, jn);
  }
}
const Gm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DI_TEMPLATE_FOLDER_STORE_CONTEXT: jn,
  DiTemplateFolderRepository: rl,
  DiTemplateFolderStore: nu,
  api: rl
}, Symbol.toStringTag, { value: "Module" })), Xm = [
  {
    type: "repository",
    alias: na,
    name: "Dynamic Images Template Folder Repository",
    api: () => Promise.resolve().then(() => Gm)
  },
  {
    type: "store",
    alias: Vm,
    name: "Dynamic Images Template Folder Store",
    api: nu
  },
  {
    type: "entityAction",
    kind: "folderUpdate",
    alias: "DynamicImages.EntityAction.TemplateFolder.Rename",
    name: "Rename Dynamic Images Template Folder",
    forEntityTypes: [N],
    meta: { folderRepositoryAlias: na }
  },
  {
    type: "entityAction",
    kind: "folderDelete",
    alias: "DynamicImages.EntityAction.TemplateFolder.Delete",
    name: "Delete Dynamic Images Template Folder",
    forEntityTypes: [N],
    meta: { folderRepositoryAlias: na }
  },
  {
    type: "workspace",
    kind: "routable",
    alias: Oo,
    name: "Dynamic Images Template Folder Workspace",
    api: () => Promise.resolve().then(() => Py),
    meta: { entityType: N }
  },
  {
    type: "workspaceAction",
    kind: "default",
    alias: "DynamicImages.WorkspaceAction.TemplateFolder.Submit",
    name: "Save Dynamic Images Template Folder",
    api: ya,
    meta: { label: "#buttons_save", look: "primary", color: "positive" },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: Oo }]
  }
], Jm = [
  {
    type: "repository",
    alias: gi,
    name: "Dynamic Images Template Tree Repository",
    api: () => Promise.resolve().then(() => Ly)
  },
  {
    type: "tree",
    kind: "default",
    alias: Kt,
    name: "Dynamic Images Template Tree",
    meta: { repositoryAlias: gi }
  },
  {
    type: "treeItem",
    kind: "default",
    alias: "DynamicImages.TreeItem.Templates",
    name: "Dynamic Images Template Tree Item",
    forEntityTypes: [Qe, N, G]
  },
  {
    type: "menuItem",
    kind: "tree",
    alias: "DynamicImages.MenuItem.Templates",
    name: "Dynamic Images Templates Menu Item",
    weight: 200,
    meta: { label: "Templates", treeAlias: Kt, menus: ["DynamicImages.Menu"] }
  },
  {
    // Selecting the root shows the collection of everything directly under it (collection/manifests.ts).
    type: "workspace",
    kind: "default",
    alias: ou,
    name: "Dynamic Images Templates Root Workspace",
    meta: { entityType: Qe, headline: "Templates" }
  },
  ...Xm
], Kn = new nt("DiTemplateItemStore");
class ru extends Tc {
  constructor(t) {
    super(t, Kn);
  }
}
class Zm extends xc {
  constructor(t) {
    super(t, {
      getItems: (i) => x(t, (a) => os(i, a)),
      mapper: (i) => ({
        unique: i.key,
        entityType: i.entityType === "folder" ? N : G,
        name: i.name,
        isFolder: i.entityType === "folder",
        isEnabled: i.isEnabled
      })
    });
  }
}
class ll extends $c {
  constructor(t) {
    super(t, Zm, Kn);
  }
}
const Qm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DI_TEMPLATE_ITEM_STORE_CONTEXT: Kn,
  DiTemplateItemRepository: ll,
  DiTemplateItemStore: ru,
  api: ll
}, Symbol.toStringTag, { value: "Module" })), Vn = new nt("DiTemplateDetailStore");
class lu extends Na {
  constructor(t) {
    super(t, Vn);
  }
}
const _s = () => Promise.resolve({ error: new Error("Templates are created and edited in the template workspace.") });
var Ri;
class ey {
  constructor(t) {
    $(this, Ri);
    this.createScaffold = _s, this.create = _s, this.update = _s, v(this, Ri, t);
  }
  async read(t) {
    const { data: i, error: a } = await x(c(this, Ri), (o) => Ln(t, o));
    return i ? { data: { entityType: G, unique: i.key, name: i.name } } : { error: a };
  }
  /**
   * A template, or a folder: the collection's bulk Delete sends every selected key here, and a
   * selection can hold both. A folder that is not empty is refused by the server with a 409, which
   * core's bulk action shows as that item's error.
   */
  delete(t) {
    return x(c(this, Ri), async (i) => {
      const [a] = await os([t], i);
      return (a == null ? void 0 : a.entityType) === "folder" ? Rc(t, i) : Dh(t, i);
    });
  }
}
Ri = new WeakMap();
class cl extends Ua {
  constructor(t) {
    super(t, ey, Vn);
  }
}
const ty = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DI_TEMPLATE_DETAIL_STORE_CONTEXT: Vn,
  DiTemplateDetailRepository: cl,
  DiTemplateDetailStore: lu,
  api: cl
}, Symbol.toStringTag, { value: "Module" })), hi = [Qe, N], ws = [{ alias: "Umb.Condition.CollectionAlias", match: Ao }], iy = [
  // ---------------------------------------------------------------- repositories
  {
    type: "repository",
    alias: vs,
    name: "Dynamic Images Template Item Repository",
    api: () => Promise.resolve().then(() => Qm)
  },
  {
    type: "itemStore",
    alias: qm,
    name: "Dynamic Images Template Item Store",
    api: ru
  },
  {
    type: "repository",
    alias: bs,
    name: "Dynamic Images Template Detail Repository",
    api: () => Promise.resolve().then(() => ty)
  },
  {
    type: "store",
    alias: Ym,
    name: "Dynamic Images Template Detail Store",
    api: lu
  },
  {
    type: "repository",
    alias: el,
    name: "Dynamic Images Move Template Repository",
    api: () => Promise.resolve().then(() => Uy)
  },
  {
    type: "repository",
    alias: tl,
    name: "Dynamic Images Move Template Folder Repository",
    api: () => Promise.resolve().then(() => Ny)
  },
  {
    type: "repository",
    alias: il,
    name: "Dynamic Images Duplicate Template Repository",
    api: () => Promise.resolve().then(() => By)
  },
  {
    type: "repository",
    alias: sl,
    name: "Dynamic Images Sort Template Children Repository",
    api: () => Promise.resolve().then(() => jy)
  },
  {
    type: "repository",
    alias: al,
    name: "Dynamic Images Bulk Move Templates Repository",
    api: () => Promise.resolve().then(() => qy)
  },
  {
    type: "repository",
    alias: ol,
    name: "Dynamic Images Bulk Duplicate Templates Repository",
    api: () => Promise.resolve().then(() => Yy)
  },
  // ---------------------------------------------------------------- create
  {
    type: "entityAction",
    kind: "create",
    alias: "DynamicImages.EntityAction.Template.Create",
    name: "Create Dynamic Images Template",
    weight: 1200,
    forEntityTypes: hi,
    meta: { icon: "icon-add", label: "#actions_createFor", additionalOptions: !0, headline: "Create under Templates" }
  },
  {
    type: "entityCreateOptionAction",
    alias: "DynamicImages.EntityCreateOptionAction.Template",
    name: "Dynamic Images Template Create Option",
    weight: 100,
    api: () => Promise.resolve().then(() => Hy),
    forEntityTypes: hi,
    meta: {
      icon: "icon-picture",
      label: "Template",
      description: "A generated image design for one or more document types"
    }
  },
  // Cast because 17.5's folder create option kind declares its manifest type in a file that no
  // public entry point imports, so the global manifest map never learns about `kind: "folder"`.
  // The kind itself is registered and works exactly as core's document type folder option.
  {
    type: "entityCreateOptionAction",
    kind: "folder",
    alias: "DynamicImages.EntityCreateOptionAction.TemplateFolder",
    name: "Dynamic Images Template Folder Create Option",
    weight: 90,
    forEntityTypes: hi,
    meta: {
      icon: "icon-folder",
      label: "#create_folder",
      additionalOptions: !0,
      folderRepositoryAlias: na
    }
  },
  // ---------------------------------------------------------------- template
  {
    type: "entityAction",
    kind: "moveTo",
    alias: "DynamicImages.EntityAction.Template.MoveTo",
    name: "Move Dynamic Images Template",
    forEntityTypes: [G],
    meta: {
      treeRepositoryAlias: gi,
      moveRepositoryAlias: el,
      treeAlias: Kt,
      foldersOnly: !0,
      additionalOptions: !0
    }
  },
  {
    type: "entityAction",
    kind: "duplicateTo",
    alias: "DynamicImages.EntityAction.Template.DuplicateTo",
    name: "Duplicate Dynamic Images Template To",
    forEntityTypes: [G],
    meta: {
      duplicateRepositoryAlias: il,
      treeRepositoryAlias: gi,
      treeAlias: Kt,
      foldersOnly: !0
    }
  },
  {
    type: "entityAction",
    kind: "default",
    alias: "DynamicImages.EntityAction.Template.Enable",
    name: "Enable Dynamic Images Template",
    api: () => Promise.resolve().then(() => Gy),
    forEntityTypes: [G],
    weight: 560,
    meta: { icon: "icon-check", label: "Enable", additionalOptions: !0 }
  },
  {
    type: "entityAction",
    kind: "default",
    alias: "DynamicImages.EntityAction.Template.Disable",
    name: "Disable Dynamic Images Template",
    api: () => Promise.resolve().then(() => Xy),
    forEntityTypes: [G],
    weight: 550,
    meta: { icon: "icon-block", label: "Disable", additionalOptions: !0 }
  },
  {
    type: "entityAction",
    kind: "default",
    alias: "DynamicImages.EntityAction.Template.Export",
    name: "Export Dynamic Images Template",
    api: () => Promise.resolve().then(() => Jy),
    forEntityTypes: [G],
    weight: 500,
    meta: { icon: "icon-download-alt", label: "Export JSON", additionalOptions: !0 }
  },
  {
    type: "entityAction",
    kind: "default",
    alias: "DynamicImages.EntityAction.Template.Regenerate",
    name: "Regenerate every image for a Dynamic Images Template",
    api: () => Promise.resolve().then(() => Qy),
    forEntityTypes: [G],
    weight: 400,
    meta: { icon: "icon-sync", label: "Regenerate all", additionalOptions: !0 }
  },
  {
    type: "entityAction",
    kind: "delete",
    alias: "DynamicImages.EntityAction.Template.Delete",
    name: "Delete Dynamic Images Template",
    forEntityTypes: [G],
    meta: {
      itemRepositoryAlias: vs,
      detailRepositoryAlias: bs,
      additionalOptions: !0,
      confirm: {
        headline: "Delete template",
        message: "Delete <strong>{0}</strong>? Images it already generated stay in the media library."
      }
    }
  },
  // ---------------------------------------------------------------- folder
  {
    type: "entityAction",
    kind: "moveTo",
    alias: "DynamicImages.EntityAction.TemplateFolder.MoveTo",
    name: "Move Dynamic Images Template Folder",
    forEntityTypes: [N],
    meta: {
      treeRepositoryAlias: gi,
      moveRepositoryAlias: tl,
      treeAlias: Kt,
      foldersOnly: !0,
      additionalOptions: !0
    }
  },
  // ---------------------------------------------------------------- root and folder
  {
    type: "entityAction",
    kind: "default",
    alias: "DynamicImages.EntityAction.Template.Import",
    name: "Import a Dynamic Images Template",
    api: () => Promise.resolve().then(() => af),
    forEntityTypes: hi,
    weight: 300,
    meta: { icon: "icon-page-up", label: "Import JSON", additionalOptions: !0 }
  },
  {
    type: "entityAction",
    kind: "sortChildrenOf",
    alias: "DynamicImages.EntityAction.Template.SortChildren",
    name: "Sort Dynamic Images Templates",
    forEntityTypes: hi,
    meta: {
      sortChildrenOfRepositoryAlias: sl,
      treeRepositoryAlias: gi
    }
  },
  {
    type: "entityAction",
    kind: "reloadTreeItemChildren",
    alias: "DynamicImages.EntityAction.Template.ReloadChildren",
    name: "Reload Dynamic Images Templates",
    forEntityTypes: hi
  },
  // ---------------------------------------------------------------- collection selection
  // Any of these applying is what turns on the collection's checkboxes.
  {
    type: "entityBulkAction",
    kind: "moveTo",
    alias: "DynamicImages.EntityBulkAction.Template.MoveTo",
    name: "Move Dynamic Images Templates",
    forEntityTypes: [G, N],
    meta: {
      bulkMoveRepositoryAlias: al,
      treeAlias: Kt,
      foldersOnly: !0
    },
    conditions: ws
  },
  {
    type: "entityBulkAction",
    kind: "duplicateTo",
    alias: "DynamicImages.EntityBulkAction.Template.DuplicateTo",
    name: "Duplicate Dynamic Images Templates To",
    forEntityTypes: [G, N],
    meta: {
      bulkDuplicateRepositoryAlias: ol,
      treeAlias: Kt,
      foldersOnly: !0
    },
    conditions: ws
  },
  {
    type: "entityBulkAction",
    kind: "delete",
    alias: "DynamicImages.EntityBulkAction.Template.Delete",
    name: "Delete Dynamic Images Templates",
    forEntityTypes: [G, N],
    meta: {
      itemRepositoryAlias: vs,
      detailRepositoryAlias: bs
    },
    conditions: ws
  },
  {
    type: "modal",
    alias: "DynamicImages.Modal.ImportTemplate",
    name: "Dynamic Images Import Template",
    element: () => Promise.resolve().then(() => cf)
  }
], Qa = [{ alias: "Umb.Condition.CollectionAlias", match: Ao }], ay = [
  {
    type: "repository",
    alias: nl,
    name: "Dynamic Images Template Collection Repository",
    api: () => Promise.resolve().then(() => uf)
  },
  {
    type: "collection",
    kind: "default",
    alias: Ao,
    name: "Dynamic Images Template Collection",
    api: () => Promise.resolve().then(() => df),
    meta: { repositoryAlias: nl }
  },
  {
    type: "collectionView",
    kind: "table",
    alias: "DynamicImages.CollectionView.Templates.Table",
    name: "Dynamic Images Template Table View",
    weight: 300,
    meta: {
      label: "List",
      icon: "icon-list",
      pathName: "list",
      columns: [
        { field: "docTypes", label: "Document types" },
        { field: "targetProperty", label: "Target property" },
        { field: "canvas", label: "Canvas" },
        { field: "layers", label: "Layers" },
        { field: "isEnabled", label: "Enabled", valueType: uh },
        { field: "updated", label: "Last updated", valueType: dh }
      ]
    },
    conditions: Qa
  },
  {
    type: "collectionView",
    kind: "card",
    alias: "DynamicImages.CollectionView.Templates.Grid",
    name: "Dynamic Images Template Grid View",
    weight: 200,
    meta: { label: "Grid", icon: "icon-grid", pathName: "grid" },
    conditions: Qa
  },
  {
    type: "entityCollectionItemCard",
    alias: "DynamicImages.EntityCollectionItemCard.Template",
    name: "Dynamic Images Template Card",
    element: () => Promise.resolve().then(() => yf),
    forEntityTypes: [G]
  },
  {
    type: "collectionTextFilter",
    kind: "default",
    alias: "DynamicImages.CollectionTextFilter.Templates",
    name: "Dynamic Images Template Collection Filter",
    conditions: Qa
  },
  {
    type: "collectionAction",
    kind: "create",
    alias: "DynamicImages.CollectionAction.Templates.Create",
    name: "Create in the Dynamic Images Template Collection",
    conditions: Qa
  },
  {
    type: "workspaceView",
    kind: "collection",
    alias: "DynamicImages.WorkspaceView.Templates.Collection",
    name: "Dynamic Images Templates Collection Workspace View",
    meta: {
      label: "Templates",
      pathname: "templates",
      icon: "icon-grid",
      collectionAlias: Ao
    },
    conditions: [
      {
        alias: "Umb.Condition.WorkspaceAlias",
        oneOf: [ou, Oo]
      }
    ]
  }
], It = "di-font-root", ne = "di-font-folder", J = "di-font-family", et = "di-font", ra = "DynamicImages.Tree.Fonts", la = "DynamicImages.Repository.FontTree", ca = "DynamicImages.Repository.FontFolder", oy = "DynamicImages.Store.FontFolder", Fo = "DynamicImages.Workspace.FontFolder", cu = "DynamicImages.Workspace.FontRoot", Po = "DynamicImages.Workspace.FontFamily", lo = "DynamicImages.Workspace.Font", eo = "DynamicImages.Repository.FontItem", sy = "DynamicImages.Store.FontItem", qn = "DynamicImages.Repository.FontDetail", ny = "DynamicImages.Store.FontDetail", Yn = "DynamicImages.Repository.FontFamilyDetail", ry = "DynamicImages.Store.FontFamilyDetail", to = "DynamicImages.Repository.FontReference", ul = "DynamicImages.Repository.MoveFontFamily", dl = "DynamicImages.Repository.MoveFontFolder", pl = "DynamicImages.Repository.BulkMoveFonts", hl = "DynamicImages.Repository.SortFontChildren", ml = "DynamicImages.Repository.FontBulkDelete", yl = "DynamicImages.Condition.IsWebFont", Ro = "DynamicImages.Collection.Fonts", $s = "DynamicImages.Repository.FontCollection", qs = "DynamicImages.Collection.FontVariants", ly = "icon-folder", cy = "icon-font", uy = "icon-font color-grey", dy = "icon-cloud";
function Hn(e) {
  switch (e) {
    case "folder":
      return ne;
    case "family":
      return J;
    default:
      return et;
  }
}
function Gn(e, t) {
  switch (e) {
    case "folder":
      return ly;
    case "family":
      return cy;
    default:
      return t ? dy : uy;
  }
}
const py = [
  {
    type: "repository",
    alias: la,
    name: "Dynamic Images Font Tree Repository",
    api: () => Promise.resolve().then(() => vf)
  },
  {
    type: "tree",
    kind: "default",
    alias: ra,
    name: "Dynamic Images Font Tree",
    meta: { repositoryAlias: la }
  },
  {
    type: "treeItem",
    kind: "default",
    alias: "DynamicImages.TreeItem.Fonts",
    name: "Dynamic Images Font Tree Item",
    forEntityTypes: [It, ne, J, et]
  },
  {
    type: "menuItem",
    kind: "tree",
    alias: "DynamicImages.MenuItem.Fonts",
    name: "Dynamic Images Fonts Menu Item",
    weight: 100,
    meta: { label: "Fonts", treeAlias: ra, menus: ["DynamicImages.Menu"] }
  },
  {
    type: "workspace",
    kind: "default",
    alias: cu,
    name: "Dynamic Images Fonts Root Workspace",
    meta: { entityType: It, headline: "Fonts" }
  }
];
var wt;
class hy {
  constructor(t) {
    $(this, wt);
    v(this, wt, t);
  }
  async createScaffold(t) {
    return { data: { entityType: ne, unique: kc.new(), name: "", ...t } };
  }
  async read(t) {
    if (!t) throw new Error("Unique is missing");
    const { data: i, error: a } = await x(c(this, wt), (o) => tm(t, o));
    return i ? { data: { entityType: ne, unique: i.key, name: i.name } } : { error: a };
  }
  async create(t, i) {
    if (!t.unique) throw new Error("Unique is missing");
    if (!t.name) throw new Error("Name is missing");
    const a = t.unique, { error: o } = await x(c(this, wt), (s) => em({ key: a, name: t.name, parentKey: i }, s));
    return o ? { error: o } : this.read(a);
  }
  async update(t) {
    if (!t.unique) throw new Error("Unique is missing");
    if (!t.name) throw new Error("Folder name is missing");
    const i = t.unique, { error: a } = await x(c(this, wt), (o) => im(i, t.name, o));
    return a ? { error: a } : this.read(i);
  }
  async delete(t) {
    if (!t) throw new Error("Unique is missing");
    return x(c(this, wt), (i) => zc(t, i));
  }
}
wt = new WeakMap();
const Xn = new nt("DiFontFolderStore");
class uu extends Na {
  constructor(t) {
    super(t, Xn);
  }
}
class fl extends Ua {
  constructor(t) {
    super(t, hy, Xn);
  }
}
const my = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DI_FONT_FOLDER_STORE_CONTEXT: Xn,
  DiFontFolderRepository: fl,
  DiFontFolderStore: uu,
  api: fl
}, Symbol.toStringTag, { value: "Module" })), yy = [
  {
    type: "repository",
    alias: ca,
    name: "Dynamic Images Font Folder Repository",
    api: () => Promise.resolve().then(() => my)
  },
  {
    type: "store",
    alias: oy,
    name: "Dynamic Images Font Folder Store",
    api: uu
  },
  {
    type: "entityAction",
    kind: "folderUpdate",
    alias: "DynamicImages.EntityAction.FontFolder.Rename",
    name: "Rename Dynamic Images Font Folder",
    forEntityTypes: [ne],
    meta: { folderRepositoryAlias: ca }
  },
  {
    type: "entityAction",
    kind: "folderDelete",
    alias: "DynamicImages.EntityAction.FontFolder.Delete",
    name: "Delete Dynamic Images Font Folder",
    forEntityTypes: [ne],
    meta: { folderRepositoryAlias: ca }
  },
  {
    type: "workspace",
    kind: "routable",
    alias: Fo,
    name: "Dynamic Images Font Folder Workspace",
    api: () => Promise.resolve().then(() => bf),
    meta: { entityType: ne }
  },
  {
    type: "workspaceAction",
    kind: "default",
    alias: "DynamicImages.WorkspaceAction.FontFolder.Submit",
    name: "Save Dynamic Images Font Folder",
    api: ya,
    meta: { label: "#buttons_save", look: "primary", color: "positive" },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: Fo }]
  }
], gl = [{ alias: "Umb.Condition.CollectionAlias", match: Ro }], vl = [{ alias: "Umb.Condition.CollectionAlias", match: qs }], bl = (e, t) => [
  {
    type: "collectionView",
    kind: "card",
    alias: `DynamicImages.CollectionView.${e}.Grid`,
    name: `Dynamic Images ${e} Grid View`,
    weight: 200,
    meta: { label: "Grid", icon: "icon-grid", pathName: "grid" },
    conditions: t
  },
  {
    type: "collectionTextFilter",
    kind: "default",
    alias: `DynamicImages.CollectionTextFilter.${e}`,
    name: `Dynamic Images ${e} Collection Filter`,
    conditions: t
  },
  {
    type: "collectionAction",
    kind: "create",
    alias: `DynamicImages.CollectionAction.${e}.Create`,
    name: `Create in the Dynamic Images ${e} Collection`,
    conditions: t
  }
], fy = [
  {
    type: "repository",
    alias: $s,
    name: "Dynamic Images Font Collection Repository",
    api: () => Promise.resolve().then(() => wf)
  },
  {
    type: "collection",
    kind: "default",
    alias: Ro,
    name: "Dynamic Images Font Collection",
    api: () => Promise.resolve().then(() => ql),
    meta: { repositoryAlias: $s }
  },
  {
    type: "collection",
    kind: "default",
    alias: qs,
    name: "Dynamic Images Font Variant Collection",
    api: () => Promise.resolve().then(() => ql),
    meta: { repositoryAlias: $s }
  },
  // ---------------------------------------------------------------- views
  {
    type: "collectionView",
    kind: "table",
    alias: "DynamicImages.CollectionView.Fonts.Table",
    name: "Dynamic Images Font Table View",
    weight: 300,
    meta: {
      label: "List",
      icon: "icon-list",
      pathName: "list",
      columns: [
        { field: "variants", label: "Variants" },
        { field: "usedBy", label: "Used by templates" }
      ]
    },
    conditions: gl
  },
  {
    type: "collectionView",
    kind: "table",
    alias: "DynamicImages.CollectionView.FontVariants.Table",
    name: "Dynamic Images Font Variant Table View",
    weight: 300,
    meta: {
      label: "List",
      icon: "icon-list",
      pathName: "list",
      columns: [
        { field: "weight", label: "Weight" },
        { field: "style", label: "Style" },
        { field: "source", label: "Source" },
        { field: "usedBy", label: "Used by templates" }
      ]
    },
    conditions: vl
  },
  ...bl("Fonts", gl),
  ...bl("FontVariants", vl),
  {
    type: "entityCollectionItemCard",
    alias: "DynamicImages.EntityCollectionItemCard.Font",
    name: "Dynamic Images Font Card",
    element: () => Promise.resolve().then(() => Df),
    forEntityTypes: [ne, J, et]
  },
  // ---------------------------------------------------------------- where they show
  {
    type: "workspaceView",
    kind: "collection",
    alias: "DynamicImages.WorkspaceView.Fonts.Collection",
    name: "Dynamic Images Fonts Collection Workspace View",
    meta: { label: "Fonts", pathname: "fonts", icon: "icon-grid", collectionAlias: Ro },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", oneOf: [cu, Fo] }]
  },
  {
    type: "workspaceView",
    kind: "collection",
    alias: "DynamicImages.WorkspaceView.FontVariants.Collection",
    name: "Dynamic Images Font Variants Collection Workspace View",
    meta: { label: "Variants", pathname: "variants", icon: "icon-font", collectionAlias: qs },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: Po }]
  }
];
function Jn(e) {
  return {
    unique: e.key,
    entityType: Hn(e.entityType),
    name: e.name,
    icon: Gn(e.entityType, e.isUrlFont),
    isUrlFont: e.isUrlFont
  };
}
const Zn = new nt("DiFontItemStore");
class du extends Tc {
  constructor(t) {
    super(t, Zn);
  }
}
class gy extends xc {
  constructor(t) {
    super(t, {
      getItems: (i) => x(t, (a) => ss(i, a)),
      mapper: Jn
    });
  }
}
class _l extends $c {
  constructor(t) {
    super(t, gy, Zn);
  }
}
const vy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DI_FONT_ITEM_STORE_CONTEXT: Zn,
  DiFontItemRepository: _l,
  DiFontItemStore: du,
  api: _l,
  mapFontItem: Jn
}, Symbol.toStringTag, { value: "Module" })), Mt = [It, ne], wl = [{ alias: "Umb.Condition.CollectionAlias", match: Ro }], Lt = (e, t, i) => ({ type: "repository", alias: e, name: t, api: i }), by = [
  // ---------------------------------------------------------------- repositories
  Lt(eo, "Dynamic Images Font Item Repository", () => Promise.resolve().then(() => vy)),
  { type: "itemStore", alias: sy, name: "Dynamic Images Font Item Store", api: du },
  Lt(
    to,
    "Dynamic Images Font Reference Repository",
    () => Promise.resolve().then(() => Sf)
  ),
  Lt(
    ml,
    "Dynamic Images Font Bulk Delete Repository",
    () => Promise.resolve().then(() => Ef)
  ),
  Lt(
    ul,
    "Dynamic Images Move Font Family Repository",
    () => Promise.resolve().then(() => Af)
  ),
  Lt(
    dl,
    "Dynamic Images Move Font Folder Repository",
    () => Promise.resolve().then(() => Ff)
  ),
  Lt(
    pl,
    "Dynamic Images Bulk Move Fonts Repository",
    () => Promise.resolve().then(() => Pf)
  ),
  Lt(
    hl,
    "Dynamic Images Sort Font Children Repository",
    () => Promise.resolve().then(() => Rf)
  ),
  {
    type: "condition",
    alias: yl,
    name: "Dynamic Images Is Web Font Condition",
    api: () => Promise.resolve().then(() => Mf)
  },
  // How the delete modal draws each template still using a font. Cast because 17.5 declares the
  // entityItemRef manifest type in a file no public entry point imports - the folder create
  // option's problem again. The extension type itself is registered and resolved by entity type.
  {
    type: "entityItemRef",
    alias: "DynamicImages.EntityItemRef.Template",
    name: "Dynamic Images Template Item Ref",
    element: () => Promise.resolve().then(() => Wf),
    forEntityTypes: [G]
  },
  // ---------------------------------------------------------------- create
  {
    type: "entityAction",
    kind: "create",
    alias: "DynamicImages.EntityAction.Font.Create",
    name: "Create Dynamic Images Font",
    weight: 1200,
    forEntityTypes: [...Mt, J],
    meta: { icon: "icon-add", label: "#actions_createFor", additionalOptions: !0, headline: "Add to Fonts" }
  },
  {
    type: "entityCreateOptionAction",
    alias: "DynamicImages.EntityCreateOptionAction.Font.Upload",
    name: "Upload a Dynamic Images Font File",
    weight: 100,
    api: () => Promise.resolve().then(() => Kf),
    forEntityTypes: Mt,
    meta: {
      icon: "icon-cloud-upload",
      label: "Upload font file",
      description: "A .ttf, .otf, .woff2 or .woff, stored in the media library"
    }
  },
  {
    type: "entityCreateOptionAction",
    alias: "DynamicImages.EntityCreateOptionAction.Font.Web",
    name: "Add a Dynamic Images Web Font",
    weight: 90,
    api: () => Promise.resolve().then(() => Vf),
    forEntityTypes: Mt,
    meta: { icon: "icon-cloud", label: "Web font", description: "From Google Fonts, Bunny Fonts or a file URL" }
  },
  {
    type: "entityCreateOptionAction",
    alias: "DynamicImages.EntityCreateOptionAction.Font.Path",
    name: "Register a Dynamic Images Font Path",
    weight: 80,
    api: () => Promise.resolve().then(() => qf),
    forEntityTypes: Mt,
    meta: { icon: "icon-font", label: "Font from path", description: "A font file already in the site's wwwroot" }
  },
  // Cast for the same reason as the template folder option in entity-actions/manifests.ts.
  {
    type: "entityCreateOptionAction",
    kind: "folder",
    alias: "DynamicImages.EntityCreateOptionAction.FontFolder",
    name: "Dynamic Images Font Folder Create Option",
    weight: 70,
    forEntityTypes: Mt,
    meta: {
      icon: "icon-folder",
      label: "#create_folder",
      additionalOptions: !0,
      folderRepositoryAlias: ca
    }
  },
  {
    type: "entityCreateOptionAction",
    alias: "DynamicImages.EntityCreateOptionAction.Font.AddVariant",
    name: "Add a Variant to a Dynamic Images Font Family",
    weight: 100,
    api: () => Promise.resolve().then(() => Yf),
    forEntityTypes: [J],
    meta: { icon: "icon-add", label: "Add variant", description: "Another weight or slant of this family" }
  },
  // ---------------------------------------------------------------- family
  {
    type: "entityAction",
    kind: "moveTo",
    alias: "DynamicImages.EntityAction.FontFamily.MoveTo",
    name: "Move Dynamic Images Font Family",
    forEntityTypes: [J],
    meta: {
      treeRepositoryAlias: la,
      moveRepositoryAlias: ul,
      treeAlias: ra,
      foldersOnly: !0,
      additionalOptions: !0
    }
  },
  {
    type: "entityAction",
    kind: "default",
    alias: "DynamicImages.EntityAction.FontFamily.Rename",
    name: "Rename Dynamic Images Font Family",
    api: () => Promise.resolve().then(() => Hf),
    forEntityTypes: [J],
    weight: 650,
    meta: { icon: "icon-edit", label: "#actions_rename", additionalOptions: !0 }
  },
  {
    type: "entityAction",
    kind: "deleteWithRelation",
    alias: "DynamicImages.EntityAction.FontFamily.Delete",
    name: "Delete Dynamic Images Font Family",
    forEntityTypes: [J],
    meta: {
      itemRepositoryAlias: eo,
      detailRepositoryAlias: Yn,
      referenceRepositoryAlias: to
    }
  },
  // ---------------------------------------------------------------- variant
  {
    type: "entityAction",
    kind: "default",
    alias: "DynamicImages.EntityAction.Font.Refresh",
    name: "Refresh a Dynamic Images Web Font",
    api: () => Promise.resolve().then(() => Gf),
    forEntityTypes: [et],
    weight: 500,
    meta: { icon: "icon-sync", label: "Refresh", additionalOptions: !0 },
    conditions: [{ alias: yl }]
  },
  {
    type: "entityAction",
    kind: "deleteWithRelation",
    alias: "DynamicImages.EntityAction.Font.Delete",
    name: "Delete a Dynamic Images Font",
    forEntityTypes: [et],
    meta: {
      itemRepositoryAlias: eo,
      detailRepositoryAlias: qn,
      referenceRepositoryAlias: to
    }
  },
  // ---------------------------------------------------------------- folder
  {
    type: "entityAction",
    kind: "moveTo",
    alias: "DynamicImages.EntityAction.FontFolder.MoveTo",
    name: "Move Dynamic Images Font Folder",
    forEntityTypes: [ne],
    meta: {
      treeRepositoryAlias: la,
      moveRepositoryAlias: dl,
      treeAlias: ra,
      foldersOnly: !0,
      additionalOptions: !0
    }
  },
  // ---------------------------------------------------------------- root and folder
  {
    type: "entityAction",
    kind: "sortChildrenOf",
    alias: "DynamicImages.EntityAction.Font.SortChildren",
    name: "Sort Dynamic Images Fonts",
    forEntityTypes: Mt,
    meta: {
      sortChildrenOfRepositoryAlias: hl,
      treeRepositoryAlias: la
    }
  },
  // ---------------------------------------------------------------- collection selection
  {
    type: "entityBulkAction",
    kind: "moveTo",
    alias: "DynamicImages.EntityBulkAction.Font.MoveTo",
    name: "Move Dynamic Images Fonts",
    forEntityTypes: [ne, J],
    meta: { bulkMoveRepositoryAlias: pl, treeAlias: ra, foldersOnly: !0 },
    conditions: wl
  },
  {
    type: "entityBulkAction",
    kind: "deleteWithRelation",
    alias: "DynamicImages.EntityBulkAction.Font.Delete",
    name: "Delete Dynamic Images Fonts",
    forEntityTypes: [ne, J],
    meta: {
      itemRepositoryAlias: eo,
      detailRepositoryAlias: ml,
      referenceRepositoryAlias: to
    },
    conditions: wl
  },
  // ---------------------------------------------------------------- reload
  {
    type: "entityAction",
    kind: "reloadTreeItemChildren",
    alias: "DynamicImages.EntityAction.Font.ReloadChildren",
    name: "Reload Dynamic Images Fonts",
    forEntityTypes: [...Mt, J]
  }
], Qn = new nt("DiFontFamilyDetailStore");
class pu extends Na {
  constructor(t) {
    super(t, Qn);
  }
}
const $l = () => Promise.resolve({ error: new Error("A font family is created by adding a font.") });
var Jt;
class _y {
  constructor(t) {
    $(this, Jt);
    this.createScaffold = $l, this.create = $l, v(this, Jt, t);
  }
  async read(t) {
    const { data: i, error: a } = await x(c(this, Jt), (o) => am(t, o));
    return i ? { data: { entityType: J, unique: i.key, name: i.name } } : { error: a };
  }
  /** A rename: the server carries it onto every variant's family name. */
  async update(t) {
    const { error: i } = await x(c(this, Jt), (a) => om(t.unique, t.name, a));
    return i ? { error: i } : this.read(t.unique);
  }
  delete(t) {
    return x(c(this, Jt), (i) => Wc(t, i));
  }
}
Jt = new WeakMap();
class xl extends Ua {
  constructor(t) {
    super(t, _y, Qn);
  }
}
const wy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DI_FONT_FAMILY_DETAIL_STORE_CONTEXT: Qn,
  DiFontFamilyDetailRepository: xl,
  DiFontFamilyDetailStore: pu,
  api: xl
}, Symbol.toStringTag, { value: "Module" })), $y = {
  100: "Thin",
  200: "ExtraLight",
  300: "Light",
  400: "Regular",
  500: "Medium",
  600: "SemiBold",
  700: "Bold",
  800: "ExtraBold",
  900: "Black"
};
function Mo(e, t) {
  const i = $y[e], a = i ? `${i} ${e}` : String(e);
  return t ? `${a} Italic` : a;
}
const er = new nt("DiFontDetailStore");
class hu extends Na {
  constructor(t) {
    super(t, er);
  }
}
const Tl = () => Promise.resolve({ error: new Error("A font is added from the Fonts tree's Create….") });
function Ys(e) {
  return {
    entityType: et,
    unique: e.key,
    name: Mo(e.weight, e.isItalic),
    font: e,
    weight: e.weight,
    isItalic: e.isItalic,
    styles: e.styles
  };
}
var Zt;
class xy {
  constructor(t) {
    $(this, Zt);
    this.createScaffold = Tl, this.create = Tl, v(this, Zt, t);
  }
  async read(t) {
    const { data: i, error: a } = await x(c(this, Zt), (o) => jh(t, o));
    return i ? { data: Ys(i) } : { error: a };
  }
  /** The named styles, weight and slant. The family name is the family's, so it goes back unchanged. */
  async update(t) {
    const { data: i, error: a } = await x(c(this, Zt), (o) => Hh(t.unique, t.font.familyName, t.styles, o, { weight: t.weight, isItalic: t.isItalic }));
    return i ? { data: Ys(i) } : { error: a };
  }
  delete(t) {
    return x(c(this, Zt), (i) => Mc(t, i));
  }
}
Zt = new WeakMap();
class kl extends Ua {
  constructor(t) {
    super(t, xy, er);
  }
}
const Ty = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DI_FONT_DETAIL_STORE_CONTEXT: er,
  DiFontDetailRepository: kl,
  DiFontDetailStore: hu,
  api: kl,
  toDetail: Ys,
  variantName: Mo
}, Symbol.toStringTag, { value: "Module" })), Dl = (e, t) => ({
  type: "workspaceAction",
  kind: "default",
  alias: e,
  name: `Save ${t}`,
  api: ya,
  meta: { label: "#buttons_save", look: "primary", color: "positive" },
  conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: t }]
}), ky = [
  // ---------------------------------------------------------------- family
  {
    type: "repository",
    alias: Yn,
    name: "Dynamic Images Font Family Detail Repository",
    api: () => Promise.resolve().then(() => wy)
  },
  {
    type: "store",
    alias: ry,
    name: "Dynamic Images Font Family Detail Store",
    api: pu
  },
  {
    type: "workspace",
    kind: "routable",
    alias: Po,
    name: "Dynamic Images Font Family Workspace",
    api: () => Promise.resolve().then(() => Xf),
    meta: { entityType: J }
  },
  Dl("DynamicImages.WorkspaceAction.FontFamily.Submit", Po),
  // ---------------------------------------------------------------- variant
  {
    type: "repository",
    alias: qn,
    name: "Dynamic Images Font Detail Repository",
    api: () => Promise.resolve().then(() => Ty)
  },
  {
    type: "store",
    alias: ny,
    name: "Dynamic Images Font Detail Store",
    api: hu
  },
  {
    type: "workspace",
    kind: "routable",
    alias: lo,
    name: "Dynamic Images Font Workspace",
    api: () => Promise.resolve().then(() => Jf),
    meta: { entityType: et }
  },
  {
    type: "workspaceView",
    alias: "DynamicImages.WorkspaceView.Font",
    name: "Dynamic Images Font View",
    element: () => Promise.resolve().then(() => ag),
    weight: 100,
    meta: { label: "Font", pathname: "font", icon: "icon-font" },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: lo }]
  },
  Dl("DynamicImages.WorkspaceAction.Font.Submit", lo)
], Dy = [
  ...py,
  ...yy,
  ...fy,
  ...by,
  ...ky
], Sy = [
  ...Jm,
  ...iy,
  ...ay,
  ...Dy,
  // ---------------------------------------------------------------- sidebar
  //
  // The sidebar app, the menu and the Health link item are NOT here - they live in
  // wwwroot/App_Plugins/DynamicImages/umbraco-package.json, which Umbraco reads before this
  // bundle loads, so the section chrome paints immediately rather than after the entry point
  // has downloaded. None of them needs an element, so nothing is lost by moving them.
  //
  // The Templates and Fonts trees' menu items are in tree/manifests.ts and fonts/tree/manifests.ts:
  // `tree` kind menu items, which need their trees registered first.
  // ---------------------------------------------------------------- dashboards
  {
    type: "dashboard",
    alias: "DynamicImages.Dashboard.Overview",
    name: "Dynamic Images Overview",
    element: () => Promise.resolve().then(() => rg),
    weight: 100,
    meta: { label: "Overview", pathname: "overview" },
    conditions: [{ alias: "Umb.Condition.SectionAlias", match: "DynamicImages.Section" }]
  },
  {
    // Fonts are the Fonts tree now. The dashboard's route stays, as a redirect to the tree's root
    // workspace, so a bookmarked dashboard/fonts still lands somewhere.
    type: "dashboard",
    alias: "DynamicImages.Dashboard.Fonts",
    name: "Dynamic Images Fonts",
    element: () => Promise.resolve().then(() => dg),
    weight: 90,
    meta: { label: "Fonts", pathname: "fonts" },
    conditions: [{ alias: "Umb.Condition.SectionAlias", match: "DynamicImages.Section" }]
  },
  {
    type: "dashboard",
    alias: "DynamicImages.Dashboard.Health",
    name: "Dynamic Images Health",
    element: () => Promise.resolve().then(() => yg),
    weight: 80,
    meta: { label: "Health", pathname: "health" },
    conditions: [{ alias: "Umb.Condition.SectionAlias", match: "DynamicImages.Section" }]
  },
  // ---------------------------------------------------------------- workspace
  {
    type: "workspace",
    kind: "routable",
    alias: "DynamicImages.Workspace.Template",
    name: "Dynamic Images Template Workspace",
    api: Km,
    meta: { entityType: is }
  },
  {
    type: "workspaceView",
    alias: "DynamicImages.WorkspaceView.Design",
    name: "Dynamic Images Design View",
    element: () => Promise.resolve().then(() => Kv),
    weight: 300,
    meta: { label: "Design", pathname: "design", icon: "icon-brush" },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: "DynamicImages.Workspace.Template" }]
  },
  {
    type: "workspaceView",
    alias: "DynamicImages.WorkspaceView.Preview",
    name: "Dynamic Images Preview View",
    element: () => Promise.resolve().then(() => Hv),
    weight: 200,
    meta: { label: "Preview & test", pathname: "preview", icon: "icon-eye" },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: "DynamicImages.Workspace.Template" }]
  },
  {
    type: "workspaceView",
    alias: "DynamicImages.WorkspaceView.Settings",
    name: "Dynamic Images Settings View",
    element: () => Promise.resolve().then(() => Qv),
    weight: 100,
    meta: { label: "Settings", pathname: "settings", icon: "icon-settings" },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: "DynamicImages.Workspace.Template" }]
  },
  {
    type: "workspaceView",
    alias: "DynamicImages.WorkspaceView.Usage",
    name: "Dynamic Images Usage View",
    element: () => Promise.resolve().then(() => ob),
    weight: 50,
    meta: { label: "Usage", pathname: "usage", icon: "icon-documents" },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: "DynamicImages.Workspace.Template" }]
  },
  // ---------------------------------------------------------------- workspace actions
  {
    type: "workspaceAction",
    kind: "default",
    alias: "DynamicImages.WorkspaceAction.Save",
    name: "Dynamic Images Save",
    api: () => Promise.resolve().then(() => sb),
    weight: 100,
    meta: { label: "Save", look: "primary", color: "positive" },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: "DynamicImages.Workspace.Template" }]
  },
  {
    type: "workspaceAction",
    kind: "default",
    alias: "DynamicImages.WorkspaceAction.Regenerate",
    name: "Dynamic Images Regenerate",
    api: () => Promise.resolve().then(() => nb),
    weight: 90,
    meta: { label: "Regenerate all", look: "secondary", color: "default" },
    conditions: [{ alias: "Umb.Condition.WorkspaceAlias", match: "DynamicImages.Workspace.Template" }]
  },
  // ---------------------------------------------------------------- content integration
  {
    type: "entityAction",
    kind: "default",
    alias: "DynamicImages.EntityAction.RegenerateDocument",
    name: "Regenerate OG image",
    api: () => Promise.resolve().then(() => rb),
    forEntityTypes: ["document"],
    weight: 100,
    meta: { icon: "icon-picture", label: "Regenerate OG image" }
  },
  {
    type: "propertyAction",
    kind: "default",
    alias: "DynamicImages.PropertyAction.Regenerate",
    name: "Regenerate OG image",
    api: () => Promise.resolve().then(() => lb),
    // A property action rather than a custom property editor UI, so adopting the package needs no
    // data type changes on anyone's existing document types.
    forPropertyEditorUis: ["Umb.PropertyEditorUi.MediaPicker"],
    meta: { icon: "icon-picture", label: "Regenerate OG image" }
  },
  // ---------------------------------------------------------------- modals
  {
    type: "modal",
    alias: "DynamicImages.Modal.FontUpload",
    name: "Dynamic Images Font Upload",
    element: () => Promise.resolve().then(() => yb)
  }
], a_ = (e, t) => {
  t.registerMany(Sy);
};
var Ey = Object.defineProperty, Iy = Object.getOwnPropertyDescriptor, mu = (e) => {
  throw TypeError(e);
}, tr = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? Iy(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Ey(t, i, o), o;
}, ir = (e, t, i) => t.has(e) || mu("Cannot " + i), Cy = (e, t, i) => (ir(e, t, "read from private field"), t.get(e)), Sl = (e, t, i) => t.has(e) ? mu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Oy = (e, t, i, a) => (ir(e, t, "write to private field"), t.set(e, i), i), Ay = (e, t, i) => (ir(e, t, "access private method"), i), Lo, Hs, yu;
let ni = class extends R {
  constructor() {
    super(), Sl(this, Hs), Sl(this, Lo), this._name = "", this._loading = !0, this.consumeContext(At, (e) => {
      Oy(this, Lo, e), e && (this.observe(e.template, (t) => {
        this._name = (t == null ? void 0 : t.name) ?? "";
      }), this.observe(e.loading, (t) => {
        this._loading = t ?? !1;
      }));
    });
  }
  render() {
    return r`
      <umb-workspace-editor alias="DynamicImages.Workspace.Template" .loading=${this._loading}>
        <div slot="header" class="header">
          <uui-input
            id="name"
            label="Template name"
            placeholder="Give this template a name"
            .value=${this._name}
            @input=${Ay(this, Hs, yu)}>
          </uui-input>
        </div>
      </umb-workspace-editor>
      ${this._loading ? r`<uui-loader-bar></uui-loader-bar>` : h}
    `;
  }
};
Lo = /* @__PURE__ */ new WeakMap();
Hs = /* @__PURE__ */ new WeakSet();
yu = function(e) {
  var i;
  const t = e.target.value;
  (i = Cy(this, Lo)) == null || i.updateTemplateFields({ name: t });
};
ni.styles = M`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .header {
      display: flex;
      width: 100%;
    }

    #name {
      width: 100%;
      flex: 1 1 auto;
    }
  `;
tr([
  m()
], ni.prototype, "_name", 2);
tr([
  m()
], ni.prototype, "_loading", 2);
ni = tr([
  F("di-template-editor")
], ni);
const Fy = ni, xs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiTemplateEditorElement() {
    return ni;
  },
  default: Fy
}, Symbol.toStringTag, { value: "Module" }));
class El extends An {
  constructor(t) {
    super(t, {
      workspaceAlias: Oo,
      entityType: N,
      detailRepositoryAlias: na
    }), this.routes.setRoutes([
      {
        path: "edit/:unique",
        component: () => Promise.resolve().then(() => ih),
        setup: (i, a) => {
          this.load(a.match.params.unique);
        }
      }
    ]);
  }
}
const Py = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiTemplateFolderWorkspaceContext: El,
  api: El
}, Symbol.toStringTag, { value: "Module" }));
function Ts(e) {
  const t = e.paging;
  return { skip: (t == null ? void 0 : t.skip) ?? e.skip ?? 0, take: (t == null ? void 0 : t.take) ?? e.take ?? 100 };
}
function Ry(e) {
  const t = e.entityType === "folder";
  return {
    unique: e.key,
    parent: {
      unique: e.parentKey,
      entityType: e.parentKey ? N : Qe
    },
    name: e.name,
    entityType: t ? N : G,
    hasChildren: e.hasChildren,
    isFolder: t,
    icon: t ? su : e.isEnabled ? Nn : Bn,
    isEnabled: e.isEnabled
  };
}
class My extends Dc {
  constructor(t) {
    super(t, {
      getRootItems: (i) => {
        const { skip: a, take: o } = Ts(i);
        return x(t, (s) => Yr(a, o, i.foldersOnly ?? !1, s));
      },
      getChildrenOf: (i) => {
        if (i.parent.unique === null) {
          const { skip: n, take: l } = Ts(i);
          return x(t, (p) => Yr(n, l, i.foldersOnly ?? !1, p));
        }
        const a = i.parent.unique, { skip: o, take: s } = Ts(i);
        return x(t, (n) => Oh(a, o, s, i.foldersOnly ?? !1, n));
      },
      getAncestorsOf: (i) => x(t, (a) => Ah(i.treeItem.unique, a)),
      mapper: Ry
    });
  }
}
class Il extends Sc {
  constructor(t) {
    super(t, My);
  }
  async requestTreeRoot() {
    const { data: t } = await this._treeSource.getRootItems({ skip: 0, take: 0, paging: { skip: 0, take: 0 } });
    return { data: {
      unique: null,
      entityType: Qe,
      name: "Templates",
      icon: "icon-folder",
      hasChildren: t ? t.total > 0 : !1,
      isFolder: !0
    } };
  }
}
const Ly = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiTemplateTreeRepository: Il,
  api: Il
}, Symbol.toStringTag, { value: "Module" }));
class fu extends je {
  async requestMoveTo(t) {
    const { error: i } = await x(this, (a) => this.move(t.unique, t.destination.unique, a));
    if (!i) {
      const a = await this.getContext(Y);
      a == null || a.peek("positive", { data: { message: "Moved" } });
      const o = await this.getContext(rt).catch(() => {
      }), s = t.destination.unique;
      o == null || o.dispatchEvent(new ui({
        entityType: s ? N : Qe,
        unique: s
      }));
    }
    return { error: i };
  }
}
class zy extends fu {
  constructor() {
    super(...arguments), this.move = zh;
  }
}
class Wy extends fu {
  constructor() {
    super(...arguments), this.move = Wh;
  }
}
const Uy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: zy
}, Symbol.toStringTag, { value: "Module" })), Ny = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: Wy
}, Symbol.toStringTag, { value: "Module" }));
class Cl extends je {
  async requestDuplicateTo(t) {
    const i = t.destination.unique, { data: a, error: o } = await x(this, (s) => Sh(t.unique, i, s));
    if (a) {
      const s = await this.getContext(Y);
      s == null || s.peek("positive", { data: { message: `'${a.template.name}' created` } });
      const n = await this.getContext(rt).catch(() => {
      });
      n == null || n.dispatchEvent(new ui({
        entityType: i ? N : Qe,
        unique: i
      }));
    }
    return { error: o };
  }
}
const By = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiDuplicateToTemplateRepository: Cl,
  api: Cl
}, Symbol.toStringTag, { value: "Module" }));
class Ol extends je {
  async sortChildrenOf(t) {
    const i = t.sorting.map((o) => ({ key: o.unique, sortOrder: o.sortOrder })), { error: a } = await x(this, (o) => Bh(t.unique, i, o));
    if (!a) {
      const o = await this.getContext(Y);
      o == null || o.peek("positive", { data: { message: "Sorted" } });
    }
    return { error: a };
  }
}
const jy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiSortTemplateChildrenRepository: Ol,
  api: Ol
}, Symbol.toStringTag, { value: "Module" })), gu = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`;
class vu extends je {
  async reloadDestination(t) {
    const i = await this.getContext(rt).catch(() => {
    });
    i == null || i.dispatchEvent(new ui({
      entityType: t ? N : Qe,
      unique: t
    }));
  }
  async notify(t, i) {
    const a = await this.getContext(Y);
    a == null || a.peek(t, { data: { message: i } });
  }
}
class Ky extends vu {
  async requestBulkMoveTo(t) {
    const i = t.destination.unique, { error: a } = await x(this, (o) => Uh(t.uniques, i, o));
    return await this.reloadDestination(i), a || await this.notify("positive", `Moved ${gu(t.uniques.length, "item")}`), { error: a };
  }
}
class Vy extends vu {
  async requestBulkDuplicateTo(t) {
    const i = t.destination.unique, { data: a, error: o } = await x(this, (s) => Nh(t.uniques, i, s));
    return a ? (await this.reloadDestination(i), a.created.length > 0 && await this.notify("positive", `Copied ${gu(a.created.length, "template")}`), a.skippedFolders.length > 0 && await this.notify("warning", `Folders are not copied: ${a.skippedFolders.join(", ")}`), a.errors.length > 0 && await this.notify("warning", a.errors.join(" ")), {}) : { error: o };
  }
}
const qy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: Ky
}, Symbol.toStringTag, { value: "Module" })), Yy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: Vy
}, Symbol.toStringTag, { value: "Module" }));
class Al extends Ec {
  async getHref() {
    return gm({ entityType: this.args.entityType, unique: this.args.unique ?? null });
  }
}
const Hy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiCreateTemplateOptionAction: Al,
  api: Al
}, Symbol.toStringTag, { value: "Module" }));
class ar extends di {
  async execute() {
    var y;
    const t = this.args.unique;
    if (!t) return;
    const { data: i, error: a } = await x(this, (S) => Eh(t, this.enable, S));
    if (a || !i) throw a ?? new Error("The template could not be changed.");
    const { data: o } = await x(this, (S) => os([t], S)), s = ((y = o == null ? void 0 : o[0]) == null ? void 0 : y.name) ?? "The template", n = this.enable ? "enabled" : "disabled", l = await this.getContext(Y);
    if (!i.changed) {
      l == null || l.peek("default", { data: { message: `'${s}' is already ${n}` } });
      return;
    }
    l == null || l.peek("positive", { data: { message: `'${s}' ${n}` } });
    const p = await this.getContext(rt).catch(() => {
    });
    p == null || p.dispatchEvent(new Pn({ unique: t, entityType: this.args.entityType })), Wn();
  }
}
class Fl extends ar {
  constructor() {
    super(...arguments), this.enable = !0;
  }
}
const Gy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiEnableTemplateEntityAction: Fl,
  DiSetTemplateEnabledEntityAction: ar,
  api: Fl
}, Symbol.toStringTag, { value: "Module" }));
class Pl extends ar {
  constructor() {
    super(...arguments), this.enable = !1;
  }
}
const Xy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiDisableTemplateEntityAction: Pl,
  api: Pl
}, Symbol.toStringTag, { value: "Module" }));
class Rl extends di {
  async execute() {
    const t = this.args.unique;
    if (!t) return;
    const { data: i, error: a } = await x(this, async (n) => ({
      blob: await Ih(t, n),
      alias: (await Ln(t, n)).alias
    }));
    if (a || !i) throw a ?? new Error("The template could not be exported.");
    const o = URL.createObjectURL(i.blob), s = document.createElement("a");
    s.href = o, s.download = `${i.alias}.json`, s.click(), URL.revokeObjectURL(o);
  }
}
const Jy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiExportTemplateEntityAction: Rl,
  api: Rl
}, Symbol.toStringTag, { value: "Module" })), Zy = 1500;
async function bu(e, t, i) {
  let a = e;
  for (; a.status === "queued" || a.status === "running"; ) {
    await new Promise((o) => setTimeout(o, Zy));
    try {
      a = await dm(a.id, t);
    } catch {
      i == null || i.peek("warning", { data: { message: "Lost track of the regeneration job." } });
      return;
    }
  }
  if (a.status === "completed") {
    const o = a.failures.length;
    i == null || i.peek(o > 0 ? "warning" : "positive", {
      data: {
        headline: "Regeneration finished",
        message: `${a.generated} generated, ${a.skipped} skipped${o > 0 ? `, ${o} failed` : ""}.`
      }
    });
    for (const s of a.failures.slice(0, 3))
      i == null || i.peek("danger", { data: { message: s } });
  } else
    i == null || i.peek("danger", {
      data: { headline: `Regeneration ${a.status}`, message: a.failures[0] ?? "" }
    });
}
class Ml extends di {
  async execute() {
    var p;
    const t = this.args.unique;
    if (!t) return;
    const { data: i } = await x(this, (y) => os([t], y)), a = ((p = i == null ? void 0 : i[0]) == null ? void 0 : p.name) ?? "this template";
    await Ic(this, {
      headline: `Regenerate every image for '${a}'?`,
      content: "Each node's existing image file is replaced in place, so links keep working. This can take a while on a large site.",
      confirmLabel: "Regenerate",
      color: "warning"
    });
    const { data: o, error: s } = await x(this, (y) => Kc(t, !1, y));
    if (s || !o) throw s ?? new Error("Regeneration could not be started.");
    const n = await this.getContext(Y);
    n == null || n.peek("positive", { data: { message: `Regenerating ${o.total} item(s)…` } });
    const l = await this.getContext(Oe);
    await bu(o, () => l == null ? void 0 : l.getLatestToken(), n);
  }
}
const Qy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiRegenerateTemplateEntityAction: Ml,
  api: Ml
}, Symbol.toStringTag, { value: "Module" })), ef = new Cc(
  "DynamicImages.Modal.FontUpload",
  { modal: { type: "dialog", size: "small" } }
), tf = new Cc(
  "DynamicImages.Modal.ImportTemplate",
  { modal: { type: "sidebar", size: "small" } }
);
class Ll extends di {
  async execute() {
    const { json: t } = await Rn(this, tf, { data: {} }), i = this.args.unique ?? null, { data: a, error: o } = await x(this, (l) => Ch(t, "create", l, i));
    if (o || !a) throw o ?? new Error("The template could not be imported.");
    const s = await this.getContext(Y);
    s == null || s.peek("positive", { data: { message: `'${a.template.name}' imported` } });
    for (const l of a.warnings) s == null || s.peek("warning", { data: { message: l.message } });
    const n = await this.getContext(rt);
    n == null || n.dispatchEvent(new ui({
      entityType: this.args.entityType,
      unique: this.args.unique
    }));
  }
}
const af = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiImportTemplateEntityAction: Ll,
  api: Ll
}, Symbol.toStringTag, { value: "Module" }));
var of = Object.defineProperty, sf = Object.getOwnPropertyDescriptor, _u = (e) => {
  throw TypeError(e);
}, wu = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? sf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && of(t, i, o), o;
}, nf = (e, t, i) => t.has(e) || _u("Cannot " + i), rf = (e, t, i) => t.has(e) ? _u("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), zl = (e, t, i) => (nf(e, t, "access private method"), i), co, $u, xu;
let Ni = class extends Oc {
  constructor() {
    super(...arguments), rf(this, co), this._json = "";
  }
  render() {
    return r`
      <umb-body-layout headline="Import template">
        <uui-box>
          <umb-property-layout
            orientation="vertical"
            label="Template JSON"
            description="Paste an exported template, or choose its .json file. An alias already in use gets a new one.">
            <div slot="editor" class="editor">
              <input type="file" accept=".json,application/json" @change=${zl(this, co, $u)} aria-label="Choose a file" />
              <uui-textarea
                label="Template JSON"
                rows="16"
                .value=${this._json}
                @input=${(e) => this._json = e.target.value}></uui-textarea>
            </div>
          </umb-property-layout>
        </uui-box>
        <div slot="actions">
          <uui-button label="Close" @click=${this._rejectModal}></uui-button>
          <uui-button
            look="primary"
            color="positive"
            label="Import"
            ?disabled=${!this._json.trim()}
            @click=${zl(this, co, xu)}></uui-button>
        </div>
      </umb-body-layout>
    `;
  }
};
co = /* @__PURE__ */ new WeakSet();
$u = async function(e) {
  var i;
  const t = (i = e.target.files) == null ? void 0 : i[0];
  t && (this._json = await t.text());
};
xu = function() {
  this._json.trim() && (this.value = { json: this._json }, this._submitModal());
};
Ni.styles = [
  M`
      .editor {
        display: flex;
        flex-direction: column;
        gap: var(--uui-size-space-3);
      }

      uui-textarea {
        width: 100%;
        font-family: monospace;
      }
    `
];
wu([
  m()
], Ni.prototype, "_json", 2);
Ni = wu([
  F("di-import-template-modal")
], Ni);
const lf = Ni, cf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiImportTemplateModalElement() {
    return Ni;
  },
  default: lf
}, Symbol.toStringTag, { value: "Module" }));
function Tu(e) {
  const t = e.entityType === "folder";
  return {
    unique: e.key,
    entityType: t ? N : G,
    name: e.name,
    icon: t ? su : e.isEnabled ? Nn : Bn,
    isFolder: t,
    docTypes: (e.docTypeAliases ?? []).join(", "),
    targetProperty: e.targetPropertyAlias ?? "",
    canvas: e.canvasWidth && e.canvasHeight ? `${e.canvasWidth} × ${e.canvasHeight}` : "",
    layers: e.layerCount === null ? "" : String(e.layerCount),
    isEnabled: t ? void 0 : e.isEnabled,
    updated: e.updatedUtc ?? void 0
  };
}
class Wl extends je {
  async requestCollection(t = {}) {
    const i = await this.getContext(Mn), a = (i == null ? void 0 : i.getUnique()) ?? null, { data: o, error: s } = await x(this, (n) => Fh({ parentKey: a, filter: t.filter, skip: t.skip, take: t.take }, n));
    return o ? { data: { total: o.total, items: o.items.map(Tu) } } : { error: s };
  }
}
const uf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiTemplateCollectionRepository: Wl,
  api: Wl,
  mapCollectionItem: Tu
}, Symbol.toStringTag, { value: "Module" }));
class Ul extends Ac {
  async requestItemHref(t) {
    return t.entityType === N ? si(N, t.unique) : Ba(t.unique);
  }
}
const df = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiTemplateCollectionContext: Ul,
  api: Ul
}, Symbol.toStringTag, { value: "Module" }));
var pf = Object.defineProperty, hf = Object.getOwnPropertyDescriptor, ku = (e) => {
  throw TypeError(e);
}, lt = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? hf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && pf(t, i, o), o;
}, or = (e, t, i) => t.has(e) || ku("Cannot " + i), zo = (e, t, i) => (or(e, t, "read from private field"), i ? i.call(e) : t.get(e)), io = (e, t, i) => t.has(e) ? ku("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), uo = (e, t, i, a) => (or(e, t, "write to private field"), t.set(e, i), i), ks = (e, t, i) => (or(e, t, "access private method"), i), Wo, Zi, _a, Qi, Du, Su, Eu;
const mf = 400;
let ve = class extends R {
  constructor() {
    super(), io(this, Qi), this.selectable = !1, this.selected = !1, this.selectOnly = !1, this.disabled = !1, this._failed = !1, io(this, Wo), io(this, Zi), io(this, _a), this.consumeContext(Oe, (e) => {
      uo(this, Wo, e);
    });
  }
  connectedCallback() {
    super.connectedCallback(), uo(this, Zi, new IntersectionObserver((e) => {
      e.some((t) => t.isIntersecting) && ks(this, Qi, Du).call(this);
    })), zo(this, Zi).observe(this);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = zo(this, Zi)) == null || e.disconnect(), this._src && URL.revokeObjectURL(this._src), this._src = void 0, uo(this, _a, void 0);
  }
  render() {
    return this.item ? r`
      <uui-card-media
        name=${this.item.name}
        detail=${fa(this.item.docTypes || void 0)}
        href=${fa(this.href)}
        data-mark="${this.item.entityType}:${this.item.unique}"
        ?selectable=${this.selectable}
        ?select-only=${this.selectOnly}
        ?selected=${this.selected}
        ?disabled=${this.disabled}
        @selected=${ks(this, Qi, Su)}
        @deselected=${ks(this, Qi, Eu)}>
        ${this._src ? r`<img src=${this._src} alt=${this.item.name} />` : r`<umb-icon name=${this._failed ? "icon-picture" : this.item.icon}></umb-icon>`}
        ${this.item.isEnabled === !1 ? r`<uui-tag slot="tag" look="secondary">Disabled</uui-tag>` : h}
        <slot name="actions" slot="actions"></slot>
      </uui-card-media>
    ` : h;
  }
};
Wo = /* @__PURE__ */ new WeakMap();
Zi = /* @__PURE__ */ new WeakMap();
_a = /* @__PURE__ */ new WeakMap();
Qi = /* @__PURE__ */ new WeakSet();
Du = async function() {
  const e = this.item, t = e ? `${e.unique}:${e.updated ?? ""}` : void 0;
  if (!(!e || e.isFolder || !t || zo(this, _a) === t)) {
    uo(this, _a, t);
    try {
      const i = await Ph(e.unique, mf, () => {
        var a;
        return (a = zo(this, Wo)) == null ? void 0 : a.getLatestToken();
      });
      this._src && URL.revokeObjectURL(this._src), this._src = URL.createObjectURL(i), this._failed = !1;
    } catch {
      this._failed = !0;
    }
  }
};
Su = function(e) {
  this.item && (e.stopPropagation(), this.dispatchEvent(new Fc(this.item.unique)));
};
Eu = function(e) {
  this.item && (e.stopPropagation(), this.dispatchEvent(new Pc(this.item.unique)));
};
ve.styles = [
  M`
      uui-card-media {
        height: 100%;
      }

      img {
        object-fit: contain;
      }

      slot[name="actions"] {
        --uui-button-background-color: var(--uui-color-surface);
        --uui-button-background-color-hover: var(--uui-color-surface);
      }
    `
];
lt([
  f({ type: Object })
], ve.prototype, "item", 2);
lt([
  f({ type: Boolean })
], ve.prototype, "selectable", 2);
lt([
  f({ type: Boolean })
], ve.prototype, "selected", 2);
lt([
  f({ type: Boolean, attribute: "select-only" })
], ve.prototype, "selectOnly", 2);
lt([
  f({ type: Boolean })
], ve.prototype, "disabled", 2);
lt([
  f({ type: String })
], ve.prototype, "href", 2);
lt([
  m()
], ve.prototype, "_src", 2);
lt([
  m()
], ve.prototype, "_failed", 2);
ve = lt([
  F("di-template-collection-card")
], ve);
const yf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiTemplateCollectionCardElement() {
    return ve;
  },
  get element() {
    return ve;
  }
}, Symbol.toStringTag, { value: "Module" }));
function Nl(e) {
  const t = e.paging;
  return { skip: (t == null ? void 0 : t.skip) ?? e.skip ?? 0, take: (t == null ? void 0 : t.take) ?? e.take ?? 100 };
}
function ff(e) {
  const t = e.parentKey ? e.entityType === "font" ? J : ne : It;
  return {
    unique: e.key,
    parent: { unique: e.parentKey, entityType: t },
    name: e.name,
    entityType: Hn(e.entityType),
    hasChildren: e.hasChildren,
    isFolder: e.entityType !== "font",
    icon: Gn(e.entityType, e.isUrlFont),
    isUrlFont: e.isUrlFont
  };
}
class gf extends Dc {
  constructor(t) {
    super(t, {
      getRootItems: (i) => {
        const { skip: a, take: o } = Nl(i);
        return x(t, (s) => Hr(a, o, i.foldersOnly ?? !1, s));
      },
      getChildrenOf: (i) => {
        const { skip: a, take: o } = Nl(i);
        if (i.parent.unique === null)
          return x(t, (n) => Hr(a, o, i.foldersOnly ?? !1, n));
        const s = i.parent.unique;
        return x(t, (n) => Xh(s, a, o, i.foldersOnly ?? !1, n));
      },
      getAncestorsOf: (i) => x(t, (a) => Jh(i.treeItem.unique, a)),
      mapper: ff
    });
  }
}
class Bl extends Sc {
  constructor(t) {
    super(t, gf);
  }
  async requestTreeRoot() {
    const { data: t } = await this._treeSource.getRootItems({ skip: 0, take: 0, paging: { skip: 0, take: 0 } });
    return { data: {
      unique: null,
      entityType: It,
      name: "Fonts",
      icon: "icon-folder",
      hasChildren: t ? t.total > 0 : !1,
      isFolder: !0
    } };
  }
}
const vf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiFontTreeRepository: Bl,
  api: Bl
}, Symbol.toStringTag, { value: "Module" }));
class jl extends An {
  constructor(t) {
    super(t, {
      workspaceAlias: Fo,
      entityType: ne,
      detailRepositoryAlias: ca
    }), this.routes.setRoutes([
      {
        path: "edit/:unique",
        // The same element as a template folder's: core's editable folder header, nothing more.
        component: () => Promise.resolve().then(() => ih),
        setup: (i, a) => {
          this.load(a.match.params.unique);
        }
      }
    ]);
  }
}
const bf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiFontFolderWorkspaceContext: jl,
  api: jl
}, Symbol.toStringTag, { value: "Module" }));
function _f(e) {
  switch (e.sourceKind) {
    case "path":
      return "wwwroot";
    case "url":
      return e.provider === "google" ? "Google Fonts" : e.provider === "bunny" ? "Bunny Fonts" : "Web";
    case "media":
      return "Media library";
    default:
      return "";
  }
}
function Iu(e) {
  return {
    unique: e.key,
    entityType: Hn(e.entityType),
    name: e.name,
    icon: Gn(e.entityType, e.sourceKind === "url"),
    isFolder: e.entityType === "folder",
    variants: e.variantCount === null ? "" : String(e.variantCount),
    usedBy: e.usedByTemplateCount === null ? "" : String(e.usedByTemplateCount),
    weight: e.weight === null ? "" : String(e.weight),
    style: e.isItalic === null ? "" : e.isItalic ? "Italic" : "Upright",
    source: _f(e),
    sampleFontKey: e.sampleFontKey
  };
}
class Kl extends je {
  async requestCollection(t = {}) {
    const i = await this.getContext(Mn), a = (i == null ? void 0 : i.getUnique()) ?? null, { data: o, error: s } = await x(this, (n) => Zh({ parentKey: a, filter: t.filter, skip: t.skip, take: t.take }, n));
    return o ? { data: { total: o.total, items: o.items.map(Iu) } } : { error: s };
  }
}
const wf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiFontCollectionRepository: Kl,
  api: Kl,
  mapFontCollectionItem: Iu
}, Symbol.toStringTag, { value: "Module" }));
class Vl extends Ac {
  async requestItemHref(t) {
    return si(t.entityType, t.unique);
  }
}
const ql = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiFontCollectionContext: Vl,
  api: Vl
}, Symbol.toStringTag, { value: "Module" })), Gs = /* @__PURE__ */ new Map(), ja = (e) => `di-${e}`;
function sr(e, t) {
  if (!e) return Promise.resolve(void 0);
  const i = Gs.get(e);
  if (i) return i;
  const a = (async () => {
    try {
      const o = await Gh(e, t), s = new FontFace(ja(e), o);
      return await s.load(), document.fonts.add(s), s;
    } catch (o) {
      console.warn("[DynamicImages] Could not load font", e, o);
      return;
    }
  })();
  return Gs.set(e, a), a;
}
async function $f(e, t) {
  const i = [...new Set([...e].filter(Boolean))];
  await Promise.all(i.map((a) => sr(a, t)));
}
function xf(e) {
  Gs.delete(e);
}
var Tf = Object.defineProperty, kf = Object.getOwnPropertyDescriptor, Cu = (e) => {
  throw TypeError(e);
}, Ft = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? kf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Tf(t, i, o), o;
}, nr = (e, t, i) => t.has(e) || Cu("Cannot " + i), Ds = (e, t, i) => (nr(e, t, "read from private field"), t.get(e)), Ss = (e, t, i) => t.has(e) ? Cu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Ou = (e, t, i, a) => (nr(e, t, "write to private field"), t.set(e, i), i), ao = (e, t, i) => (nr(e, t, "access private method"), i), Uo, ua, mi, Xs, Au, Fu;
let Te = class extends R {
  constructor() {
    super(), Ss(this, mi), this.selectable = !1, this.selected = !1, this.selectOnly = !1, this.disabled = !1, this._loaded = !1, Ss(this, Uo), Ss(this, ua), this.consumeContext(Oe, (e) => {
      Ou(this, Uo, e), ao(this, mi, Xs).call(this);
    });
  }
  willUpdate(e) {
    super.willUpdate(e), e.has("item") && ao(this, mi, Xs).call(this);
  }
  render() {
    if (!this.item) return h;
    const e = this.item.isFolder ? void 0 : this.item.variants ? `${this.item.variants} variant${this.item.variants === "1" ? "" : "s"}` : [this.item.style, this.item.source].filter(Boolean).join(" · ");
    return r`
      <uui-card-media
        name=${this.item.name}
        detail=${fa(e)}
        href=${fa(this.href)}
        data-mark="${this.item.entityType}:${this.item.unique}"
        ?selectable=${this.selectable}
        ?select-only=${this.selectOnly}
        ?selected=${this.selected}
        ?disabled=${this.disabled}
        @selected=${ao(this, mi, Au)}
        @deselected=${ao(this, mi, Fu)}>
        ${this.item.sampleFontKey && this._loaded ? r`<div class="specimen" style="font-family: ${ja(this.item.sampleFontKey)}, serif">Aa Bb</div>` : r`<umb-icon name=${this.item.icon}></umb-icon>`}
        <slot name="actions" slot="actions"></slot>
      </uui-card-media>
    `;
  }
};
Uo = /* @__PURE__ */ new WeakMap();
ua = /* @__PURE__ */ new WeakMap();
mi = /* @__PURE__ */ new WeakSet();
Xs = function() {
  var i;
  const e = (i = this.item) == null ? void 0 : i.sampleFontKey, t = Ds(this, Uo);
  !t || !e || Ds(this, ua) === e || (Ou(this, ua, e), this._loaded = !1, sr(e, () => t.getLatestToken()).then((a) => {
    Ds(this, ua) === e && (this._loaded = !!a);
  }));
};
Au = function(e) {
  this.item && (e.stopPropagation(), this.dispatchEvent(new Fc(this.item.unique)));
};
Fu = function(e) {
  this.item && (e.stopPropagation(), this.dispatchEvent(new Pc(this.item.unique)));
};
Te.styles = [
  M`
      uui-card-media {
        height: 100%;
      }

      .specimen {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        font-size: 48px;
        line-height: 1;
      }

      slot[name="actions"] {
        --uui-button-background-color: var(--uui-color-surface);
        --uui-button-background-color-hover: var(--uui-color-surface);
      }
    `
];
Ft([
  f({ type: Object })
], Te.prototype, "item", 2);
Ft([
  f({ type: Boolean })
], Te.prototype, "selectable", 2);
Ft([
  f({ type: Boolean })
], Te.prototype, "selected", 2);
Ft([
  f({ type: Boolean, attribute: "select-only" })
], Te.prototype, "selectOnly", 2);
Ft([
  f({ type: Boolean })
], Te.prototype, "disabled", 2);
Ft([
  f({ type: String })
], Te.prototype, "href", 2);
Ft([
  m()
], Te.prototype, "_loaded", 2);
Te = Ft([
  F("di-font-collection-card")
], Te);
const Df = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiFontCollectionCardElement() {
    return Te;
  },
  get element() {
    return Te;
  }
}, Symbol.toStringTag, { value: "Module" }));
class Yl extends je {
  async requestReferencedBy(t, i = 0, a = 20) {
    const { data: o, error: s } = await x(this, (l) => Lc(t, i, a, l));
    if (!o) return { error: s };
    const n = o.items.map((l) => ({
      entityType: G,
      unique: l.key,
      name: l.name,
      isEnabled: l.isEnabled
    }));
    return { data: { total: o.total, items: n } };
  }
  /** Which of a bulk selection is in use - the fonts themselves, which the bulk modal names. */
  async requestAreReferenced(t, i = 0, a = 20) {
    const { data: o, error: s } = await x(this, (n) => Qh(t, i, a, n));
    return o ? { data: { total: o.total, items: o.items.map(Jn) } } : { error: s };
  }
}
const Sf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiFontReferenceRepository: Yl,
  api: Yl
}, Symbol.toStringTag, { value: "Module" }));
class Hl extends je {
  delete(t) {
    return x(this, async (i) => {
      const [a] = await ss([t], i);
      switch (a == null ? void 0 : a.entityType) {
        case "folder":
          return zc(t, i);
        case "family":
          return Wc(t, i);
        default:
          return Mc(t, i);
      }
    });
  }
}
const Ef = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiFontBulkDeleteRepository: Hl,
  api: Hl
}, Symbol.toStringTag, { value: "Module" }));
class Pu extends je {
  async moved(t, i) {
    if (i) {
      const o = await this.getContext(Y);
      o == null || o.peek("positive", { data: { message: i } });
    }
    const a = await this.getContext(rt).catch(() => {
    });
    a == null || a.dispatchEvent(new ui({
      entityType: t ? ne : It,
      unique: t
    }));
  }
}
class Ru extends Pu {
  async requestMoveTo(t) {
    const i = t.destination.unique, { error: a } = await x(this, (o) => this.move(t.unique, i, o));
    return a || await this.moved(i, "Moved"), { error: a };
  }
}
class If extends Ru {
  constructor() {
    super(...arguments), this.move = sm;
  }
}
class Cf extends Ru {
  constructor() {
    super(...arguments), this.move = nm;
  }
}
class Of extends Pu {
  async requestBulkMoveTo(t) {
    const i = t.destination.unique, { error: a } = await x(this, (o) => lm(t.uniques, i, o));
    return await this.moved(i, a ? void 0 : `Moved ${t.uniques.length} item${t.uniques.length === 1 ? "" : "s"}`), { error: a };
  }
}
const Af = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: If
}, Symbol.toStringTag, { value: "Module" })), Ff = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: Cf
}, Symbol.toStringTag, { value: "Module" })), Pf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: Of
}, Symbol.toStringTag, { value: "Module" }));
class Gl extends je {
  async sortChildrenOf(t) {
    const i = t.sorting.map((o) => ({ key: o.unique, sortOrder: o.sortOrder })), { error: a } = await x(this, (o) => rm(t.unique, i, o));
    if (!a) {
      const o = await this.getContext(Y);
      o == null || o.peek("positive", { data: { message: "Sorted" } });
    }
    return { error: a };
  }
}
const Rf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiSortFontChildrenRepository: Gl,
  api: Gl
}, Symbol.toStringTag, { value: "Module" }));
class Xl extends hh {
  constructor(t, i) {
    super(t, i), this.consumeContext(Mn, (a) => {
      this.observe(a == null ? void 0 : a.unique, async (o) => {
        var n;
        if (!o) {
          this.permitted = !1;
          return;
        }
        const { data: s } = await x(this, (l) => ss([o], l));
        this.permitted = ((n = s == null ? void 0 : s[0]) == null ? void 0 : n.isUrlFont) ?? !1;
      });
    });
  }
}
const Mf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiIsWebFontCondition: Xl,
  api: Xl
}, Symbol.toStringTag, { value: "Module" }));
var Lf = Object.defineProperty, zf = Object.getOwnPropertyDescriptor, cs = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? zf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Lf(t, i, o), o;
};
let ri = class extends R {
  constructor() {
    super(...arguments), this.readonly = !1, this.standalone = !1;
  }
  render() {
    return this.item ? r`
      <uui-ref-node
        name=${this.item.name ?? "Template"}
        href=${Ba(this.item.unique)}
        ?readonly=${this.readonly}
        ?standalone=${this.standalone}>
        <umb-icon slot="icon" name=${this.item.isEnabled === !1 ? Bn : Nn}></umb-icon>
        <slot name="actions" slot="actions"></slot>
      </uui-ref-node>
    ` : h;
  }
};
cs([
  f({ type: Object })
], ri.prototype, "item", 2);
cs([
  f({ type: Boolean })
], ri.prototype, "readonly", 2);
cs([
  f({ type: Boolean })
], ri.prototype, "standalone", 2);
ri = cs([
  F("di-template-item-ref")
], ri);
const Wf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiTemplateItemRefElement() {
    return ri;
  },
  get element() {
    return ri;
  }
}, Symbol.toStringTag, { value: "Module" }));
class us extends Ec {
  async execute() {
    var n, l;
    const t = this.args.unique ?? null, i = { mode: this.mode };
    if (this.args.entityType === J && t) {
      const { data: p } = await x(this, (y) => ss([t], y));
      i.familyKey = t, i.familyName = (n = p == null ? void 0 : p[0]) == null ? void 0 : n.name;
    } else
      i.parentKey = t;
    const a = await Rn(this, ef, { data: i });
    if (!(a != null && a.uploaded)) return;
    const o = await this.getContext(Y);
    o == null || o.peek("positive", { data: { message: "Font added" } }), (l = a.warnings) != null && l.length && (o == null || o.peek("warning", { data: { headline: "Some variants were not added", message: a.warnings.join(" ") } }));
    const s = await this.getContext(rt);
    s == null || s.dispatchEvent(new ui({ entityType: this.args.entityType, unique: t })), Wn();
  }
}
class Uf extends us {
  constructor() {
    super(...arguments), this.mode = "upload";
  }
}
class Nf extends us {
  constructor() {
    super(...arguments), this.mode = "web";
  }
}
class Bf extends us {
  constructor() {
    super(...arguments), this.mode = "path";
  }
}
class jf extends us {
  constructor() {
    super(...arguments), this.mode = void 0;
  }
}
const Kf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: Uf
}, Symbol.toStringTag, { value: "Module" })), Vf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: Nf
}, Symbol.toStringTag, { value: "Module" })), qf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: Bf
}, Symbol.toStringTag, { value: "Module" })), Yf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: jf
}, Symbol.toStringTag, { value: "Module" }));
class Jl extends di {
  async getHref() {
    return this.args.unique ? si(this.args.entityType, this.args.unique) : void 0;
  }
}
const Hf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiRenameFontFamilyEntityAction: Jl,
  api: Jl
}, Symbol.toStringTag, { value: "Module" }));
class Zl extends di {
  async execute() {
    const t = this.args.unique;
    if (!t) return;
    const { data: i, error: a } = await x(this, (n) => Yh(t, n));
    if (a || !i) throw a ?? new Error("The font could not be refreshed.");
    xf(t);
    const o = await this.getContext(Y);
    o == null || o.peek("positive", { data: { message: `'${i.familyName}' refreshed` } });
    const s = await this.getContext(rt).catch(() => {
    });
    s == null || s.dispatchEvent(new Pn({ unique: t, entityType: this.args.entityType }));
  }
}
const Gf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiRefreshFontEntityAction: Zl,
  api: Zl
}, Symbol.toStringTag, { value: "Module" }));
class Ql extends An {
  constructor(t) {
    super(t, {
      workspaceAlias: Po,
      entityType: J,
      detailRepositoryAlias: Yn
    }), this.routes.setRoutes([
      {
        path: "edit/:unique",
        component: () => Promise.resolve().then(() => $b),
        setup: (i, a) => {
          this.load(a.match.params.unique);
        }
      }
    ]);
  }
}
const Xf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiFontFamilyWorkspaceContext: Ql,
  api: Ql
}, Symbol.toStringTag, { value: "Module" }));
class ec extends rh {
  constructor(t) {
    super(t, {
      workspaceAlias: lo,
      entityType: et,
      detailRepositoryAlias: qn
    }), this.current = this._data.current, this.routes.setRoutes([
      {
        path: "edit/:unique",
        component: () => Promise.resolve().then(() => Db),
        setup: (i, a) => {
          this.load(a.match.params.unique);
        }
      }
    ]);
  }
  setStyles(t) {
    this._data.updateCurrent({ styles: t });
  }
  /** A detected weight is a guess read out of the file's names; this is how it is corrected. */
  setWeight(t) {
    const i = this._data.getCurrent();
    this._data.updateCurrent({ weight: t, name: Mo(t, (i == null ? void 0 : i.isItalic) ?? !1) });
  }
  setItalic(t) {
    const i = this._data.getCurrent();
    this._data.updateCurrent({ isItalic: t, name: Mo((i == null ? void 0 : i.weight) ?? 400, t) });
  }
}
const rr = new nt(
  nh.contextAlias,
  void 0,
  (e) => {
    var t;
    return ((t = e.getEntityType) == null ? void 0 : t.call(e)) === et;
  }
), Jf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DI_FONT_WORKSPACE_CONTEXT: rr,
  DiFontWorkspaceContext: ec,
  api: ec
}, Symbol.toStringTag, { value: "Module" }));
var Zf = Object.defineProperty, Qf = Object.getOwnPropertyDescriptor, Mu = (e) => {
  throw TypeError(e);
}, Ka = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? Qf(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Zf(t, i, o), o;
}, lr = (e, t, i) => t.has(e) || Mu("Cannot " + i), li = (e, t, i) => (lr(e, t, "read from private field"), i ? i.call(e) : t.get(e)), oo = (e, t, i) => t.has(e) ? Mu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Js = (e, t, i, a) => (lr(e, t, "write to private field"), t.set(e, i), i), Xe = (e, t, i) => (lr(e, t, "access private method"), i), kt, No, Bo, Ee, Zs, Lu, po, zu, Wu, Uu;
const eg = ["Regular", "Bold", "Italic", "BoldItalic"];
function tg(e) {
  switch (e.sourceKind) {
    case "path":
      return `wwwroot: ${e.path ?? ""}`;
    case "url":
      return e.provider === "google" ? `Google Fonts · ${e.providerFamily ?? e.familyName}` : e.provider === "bunny" ? `Bunny Fonts · ${e.providerFamily ?? e.familyName}` : e.sourceUrl ?? "Web";
    default:
      return "Media library";
  }
}
let tt = class extends R {
  constructor() {
    super(), oo(this, Ee), this._sampleLoaded = !1, this._usedBy = [], this._usedByTotal = 0, oo(this, kt), oo(this, No), oo(this, Bo), this.consumeContext(Oe, (e) => {
      Js(this, No, () => e == null ? void 0 : e.getLatestToken()), Xe(this, Ee, Zs).call(this);
    }), this.consumeContext(rr, (e) => {
      Js(this, kt, e), this.observe(e == null ? void 0 : e.current, (t) => {
        this._data = t, Xe(this, Ee, Zs).call(this);
      });
    });
  }
  render() {
    const e = this._data;
    return e ? r`
      <uui-box headline="Sample">
        <p class="specimen" style=${this._sampleLoaded ? `font-family: ${ja(e.unique)}, serif` : ""}>
          Designing social share images that actually get clicked
        </p>
      </uui-box>

      <uui-box headline="Weight and slant">
        <div class="identity">
          <uui-input
            id="weight"
            type="number"
            label="Weight"
            min="1"
            max="1000"
            step="100"
            .value=${String(e.weight)}
            @change=${(t) => {
      var i;
      return (i = li(this, kt)) == null ? void 0 : i.setWeight(Number(t.target.value) || 400);
    }}>
          </uui-input>
          <uui-toggle
            id="italic"
            label="Italic"
            ?checked=${e.isItalic}
            @change=${(t) => {
      var i;
      return (i = li(this, kt)) == null ? void 0 : i.setItalic(t.target.checked);
    }}>
            Italic
          </uui-toggle>
        </div>
        <small class="hint">
          Weight and slant are detected from the font file. Correct them here if they are wrong - a named style below
          chooses the <em>face</em> (Regular, Bold, Italic, BoldItalic), while this is the variant's numeric weight.
        </small>
      </uui-box>

      <uui-box headline="Named styles">
        <small class="hint">A named style - "Title", "Meta" - applies a size and face in one click in the designer.</small>
        ${Xe(this, Ee, Uu).call(this, e.styles)}
        <uui-button look="secondary" label="Add a named style" @click=${Xe(this, Ee, zu)}>Add a style</uui-button>
      </uui-box>

      <uui-box headline="Source">
        <dl>
          <dt>Family</dt>
          <dd>
            ${e.font.familyKey ? r`<a href=${si(J, e.font.familyKey)}>${e.font.familyName}</a>` : e.font.familyName}
          </dd>
          <dt>File</dt>
          <dd>${tg(e.font)}</dd>
        </dl>
      </uui-box>

      <uui-box headline="Used by">
        ${this._usedByTotal === 0 ? r`<p class="hint">No template uses this font.</p>` : r`<ul class="used-by">
              ${re(
      this._usedBy,
      (t) => t.key,
      (t) => r`<li>
                  <uui-ref-node name=${t.name} href=${Ba(t.key)}>
                    <umb-icon slot="icon" name=${t.isEnabled ? "icon-picture" : "icon-picture color-grey"}></umb-icon>
                  </uui-ref-node>
                </li>`
    )}
            </ul>
            ${this._usedByTotal > this._usedBy.length ? r`<p class="hint">and ${this._usedByTotal - this._usedBy.length} more</p>` : h}`}
      </uui-box>
    ` : r`<uui-loader></uui-loader>`;
  }
};
kt = /* @__PURE__ */ new WeakMap();
No = /* @__PURE__ */ new WeakMap();
Bo = /* @__PURE__ */ new WeakMap();
Ee = /* @__PURE__ */ new WeakSet();
Zs = async function() {
  var o;
  const e = (o = this._data) == null ? void 0 : o.unique, t = li(this, No);
  if (!e || !t || li(this, Bo) === e) return;
  Js(this, Bo, e);
  const [i, a] = await Promise.all([
    sr(e, t),
    Lc(e, 0, 50, t).catch(() => {
    })
  ]);
  this._sampleLoaded = !!i, this._usedBy = (a == null ? void 0 : a.items) ?? [], this._usedByTotal = (a == null ? void 0 : a.total) ?? 0;
};
Lu = async function() {
  var a;
  await this.updateComplete, await new Promise((o) => requestAnimationFrame(o));
  const e = this.renderRoot.querySelectorAll(".style-name"), t = e[e.length - 1];
  if (!t) return;
  await t.updateComplete, (((a = t.shadowRoot) == null ? void 0 : a.querySelector("input")) ?? t).focus();
};
po = function(e, t) {
  var a, o;
  const i = [...((a = this._data) == null ? void 0 : a.styles) ?? []];
  i[e] = { ...i[e], ...t }, (o = li(this, kt)) == null || o.setStyles(i);
};
zu = function() {
  var e, t;
  (t = li(this, kt)) == null || t.setStyles([...((e = this._data) == null ? void 0 : e.styles) ?? [], { name: "New style", size: 32, fontStyle: "Regular" }]), Xe(this, Ee, Lu).call(this);
};
Wu = function(e) {
  var i, a;
  const t = [...((i = this._data) == null ? void 0 : i.styles) ?? []];
  t.splice(e, 1), (a = li(this, kt)) == null || a.setStyles(t);
};
Uu = function(e) {
  return e.length === 0 ? h : r`
      <uui-table>
        <uui-table-head>
          <uui-table-head-cell>Name</uui-table-head-cell>
          <uui-table-head-cell>Size</uui-table-head-cell>
          <uui-table-head-cell>Face</uui-table-head-cell>
          <uui-table-head-cell></uui-table-head-cell>
        </uui-table-head>
        ${re(
    e,
    (t, i) => i,
    (t, i) => r`
            <uui-table-row>
              <uui-table-cell>
                <uui-input
                  class="style-name"
                  label="Style name"
                  .value=${t.name}
                  @change=${(a) => Xe(this, Ee, po).call(this, i, { name: a.target.value })}>
                </uui-input>
              </uui-table-cell>
              <uui-table-cell>
                <uui-input
                  type="number"
                  label="Size"
                  .value=${String(t.size)}
                  @change=${(a) => Xe(this, Ee, po).call(this, i, { size: Number(a.target.value) })}>
                </uui-input>
              </uui-table-cell>
              <uui-table-cell>
                <uui-select
                  label="Face"
                  .options=${eg.map((a) => ({ name: a, value: a, selected: a === t.fontStyle }))}
                  @change=${(a) => Xe(this, Ee, po).call(this, i, { fontStyle: a.target.value })}>
                </uui-select>
              </uui-table-cell>
              <uui-table-cell>
                <uui-button
                  compact
                  look="secondary"
                  color="danger"
                  label="Remove ${t.name}"
                  @click=${() => Xe(this, Ee, Wu).call(this, i)}>
                  <uui-icon name="icon-trash"></uui-icon>
                </uui-button>
              </uui-table-cell>
            </uui-table-row>
          `
  )}
      </uui-table>
    `;
};
tt.styles = M`
    :host {
      display: grid;
      gap: var(--uui-size-layout-1);
      padding: var(--uui-size-layout-1);
    }

    .specimen {
      margin: 0;
      font-size: 32px;
      line-height: 1.2;
    }

    .identity {
      display: flex;
      gap: var(--uui-size-space-4);
      align-items: center;
      flex-wrap: wrap;
    }

    .hint {
      display: block;
      margin: var(--uui-size-space-2) 0 var(--uui-size-space-4);
      color: var(--uui-color-text-alt);
      font-size: 12px;
    }

    uui-table {
      margin-bottom: var(--uui-size-space-4);
    }

    dl {
      display: grid;
      grid-template-columns: max-content 1fr;
      gap: var(--uui-size-space-2) var(--uui-size-space-5);
      margin: 0;
    }

    dt {
      font-weight: 700;
    }

    dd {
      margin: 0;
      overflow-wrap: anywhere;
    }

    .used-by {
      list-style: none;
      margin: 0;
      padding: 0;
    }
  `;
Ka([
  m()
], tt.prototype, "_data", 2);
Ka([
  m()
], tt.prototype, "_sampleLoaded", 2);
Ka([
  m()
], tt.prototype, "_usedBy", 2);
Ka([
  m()
], tt.prototype, "_usedByTotal", 2);
tt = Ka([
  F("di-font-workspace-view")
], tt);
const ig = tt, ag = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiFontWorkspaceViewElement() {
    return tt;
  },
  default: ig
}, Symbol.toStringTag, { value: "Module" }));
var og = Object.defineProperty, sg = Object.getOwnPropertyDescriptor, Nu = (e) => {
  throw TypeError(e);
}, Va = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? sg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && og(t, i, o), o;
}, cr = (e, t, i) => t.has(e) || Nu("Cannot " + i), Dt = (e, t, i) => (cr(e, t, "read from private field"), t.get(e)), Xi = (e, t, i) => t.has(e) ? Nu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), tc = (e, t, i, a) => (cr(e, t, "write to private field"), t.set(e, i), i), Je = (e, t, i) => (cr(e, t, "access private method"), i), ea, jo, ho, da, Ie, Qs, Bu, ju, ta, Ku;
let it = class extends R {
  constructor() {
    super(), Xi(this, Ie), Xi(this, ea), Xi(this, jo), this._templates = [], this._fonts = [], this._loading = !0, Xi(this, ho, () => {
      Dt(this, ea) && Je(this, Ie, Qs).call(this);
    }), Xi(this, da, () => {
      var e;
      return (e = Dt(this, ea)) == null ? void 0 : e.getLatestToken();
    }), this.consumeContext(Y, (e) => {
      tc(this, jo, e);
    }), this.consumeContext(Oe, (e) => {
      tc(this, ea, e), e && Je(this, Ie, Qs).call(this);
    });
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener(Ms, Dt(this, ho));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener(Ms, Dt(this, ho));
  }
  render() {
    return this._loading ? r`<div class="state"><uui-loader></uui-loader></div>` : r`
      <umb-body-layout headline="Dynamic Images">
        ${Je(this, Ie, ju).call(this)} ${Je(this, Ie, Ku).call(this)}
      </umb-body-layout>
    `;
  }
};
ea = /* @__PURE__ */ new WeakMap();
jo = /* @__PURE__ */ new WeakMap();
ho = /* @__PURE__ */ new WeakMap();
da = /* @__PURE__ */ new WeakMap();
Ie = /* @__PURE__ */ new WeakSet();
Qs = async function() {
  this._loading = !0;
  try {
    const [e, t, i] = await Promise.all([
      xh(Dt(this, da)),
      Ls(Dt(this, da)).catch(() => []),
      Vc(Dt(this, da)).catch(() => {
      })
    ]);
    this._templates = e, this._fonts = t, this._health = i;
  } catch (e) {
    Je(this, Ie, Bu).call(this, "danger", "The dashboard could not be loaded", e);
  } finally {
    this._loading = !1;
  }
};
Bu = function(e, t, i) {
  var o;
  const a = i instanceof Error ? i.message : "";
  i && console.error("[DynamicImages]", t, i), (o = Dt(this, jo)) == null || o.peek(e, { data: { headline: t, message: a } });
};
ju = function() {
  var t, i, a;
  const e = ((t = this._health) == null ? void 0 : t.issues.filter((o) => o.severity !== "info").length) ?? 0;
  return r`
      <div class="stats">
        ${Je(this, Ie, ta).call(this, "Templates", this._templates.length, "icon-brush", !1, si(Qe))}
        ${Je(this, Ie, ta).call(this, "Fonts", this._fonts.length, "icon-font", !1, si(It))}
        ${Je(this, Ie, ta).call(this, "Issues", e, e > 0 ? "icon-alert" : "icon-check", e > 0)}
        ${Je(this, Ie, ta).call(this, "Generation", ((i = this._health) == null ? void 0 : i.isEnabled) === !1 ? "Off" : "On", "icon-power", ((a = this._health) == null ? void 0 : a.isEnabled) === !1)}
      </div>
    `;
};
ta = function(e, t, i, a = !1, o) {
  const s = r`
      <uui-icon name=${i}></uui-icon>
      <div class="stat-value">${t}</div>
      <div class="stat-label">${e}</div>
    `;
  return r`
      <uui-box class="stat ${a ? "warn" : ""}">
        ${o ? r`<a class="stat-link" href=${o} aria-label="${e}: ${t}">${s}</a>` : s}
      </uui-box>
    `;
};
Ku = function() {
  var t;
  const e = ((t = this._health) == null ? void 0 : t.issues.filter((i) => i.severity !== "info")) ?? [];
  return e.length === 0 ? h : r`
      <uui-box headline="Needs attention">
        <uui-table>
          ${re(
    e.slice(0, 8),
    (i, a) => `${i.code}-${a}`,
    (i) => r`
              <uui-table-row>
                <uui-table-cell style="width: 90px">
                  <uui-tag color=${i.severity === "error" ? "danger" : "warning"} look="secondary">
                    ${i.severity}
                  </uui-tag>
                </uui-table-cell>
                <uui-table-cell>
                  ${i.templateName ? r`<strong>${i.templateName}</strong> — ` : h}${i.message}
                </uui-table-cell>
              </uui-table-row>
            `
  )}
        </uui-table>
        <uui-button look="secondary" href=${vm("health")} label="See all issues">See all</uui-button>
      </uui-box>
    `;
};
it.styles = M`
    :host {
      display: block;
    }

    .state {
      display: flex;
      justify-content: center;
      padding: var(--uui-size-layout-3);
    }

    uui-box {
      margin-bottom: var(--uui-size-layout-1);
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: var(--uui-size-space-4);
      margin-bottom: var(--uui-size-layout-1);
    }

    .stat {
      text-align: center;
    }

    .stat.warn {
      border-left: 3px solid var(--uui-color-warning);
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 700;
      line-height: 1.1;
    }

    .stat-label {
      color: var(--uui-color-text-alt);
      font-size: 0.85rem;
    }

    .stat-link {
      display: block;
      color: inherit;
      text-decoration: none;
    }

    .stat-link:hover .stat-label {
      text-decoration: underline;
    }
  `;
Va([
  m()
], it.prototype, "_templates", 2);
Va([
  m()
], it.prototype, "_fonts", 2);
Va([
  m()
], it.prototype, "_health", 2);
Va([
  m()
], it.prototype, "_loading", 2);
it = Va([
  F("di-overview-dashboard")
], it);
const ng = it, rg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiOverviewDashboardElement() {
    return it;
  },
  default: ng
}, Symbol.toStringTag, { value: "Module" }));
var lg = Object.getOwnPropertyDescriptor, cg = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? lg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = n(o) || o);
  return o;
};
let Ko = class extends R {
  connectedCallback() {
    super.connectedCallback(), window.history.replaceState(null, "", si(It));
  }
};
Ko = cg([
  F("di-fonts-redirect")
], Ko);
const ug = Ko, dg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiFontsRedirectElement() {
    return Ko;
  },
  default: ug
}, Symbol.toStringTag, { value: "Module" }));
var pg = Object.defineProperty, hg = Object.getOwnPropertyDescriptor, Vu = (e) => {
  throw TypeError(e);
}, qa = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? hg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && pg(t, i, o), o;
}, ur = (e, t, i) => t.has(e) || Vu("Cannot " + i), mt = (e, t, i) => (ur(e, t, "read from private field"), i ? i.call(e) : t.get(e)), so = (e, t, i) => t.has(e) ? Vu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), ic = (e, t, i, a) => (ur(e, t, "write to private field"), t.set(e, i), i), _i = (e, t, i) => (ur(e, t, "access private method"), i), mo, wi, Bi, St, Vo, en, qu;
let at = class extends R {
  constructor() {
    super(), so(this, St), so(this, mo), so(this, wi), this._loading = !0, this._busy = !1, so(this, Bi, () => {
      var e;
      return (e = mt(this, mo)) == null ? void 0 : e.getLatestToken();
    }), this.consumeContext(Y, (e) => {
      ic(this, wi, e);
    }), this.consumeContext(Oe, (e) => {
      ic(this, mo, e), e && _i(this, St, Vo).call(this);
    });
  }
  render() {
    if (this._loading) return r`<div class="state"><uui-loader></uui-loader></div>`;
    if (!this._health) return r`<p class="empty">The health report could not be loaded.</p>`;
    const e = this._health.issues, t = e.filter((a) => a.severity === "error"), i = e.filter((a) => a.severity === "warning");
    return r`
      <umb-body-layout headline="Health">
        <uui-box headline="Summary">
          <div slot="header-actions">
            <uui-button look="secondary" label="Re-check" @click=${() => _i(this, St, Vo).call(this)}>Re-check</uui-button>
          </div>

          <ul class="summary">
            <li>
              Image generation is
              <strong class=${this._health.isEnabled ? "ok" : "bad"}>${this._health.isEnabled ? "on" : "off"}</strong>
              ${this._health.isEnabled ? h : r`(set <code>DynamicImages:Enabled</code> to true)`}
            </li>
            <li><strong>${this._health.templateCount}</strong> template(s), <strong>${this._health.fontCount}</strong> font(s)</li>
            <li>
              <strong class=${t.length > 0 ? "bad" : "ok"}>${t.length}</strong> error(s),
              <strong>${i.length}</strong> warning(s)
            </li>
          </ul>
        </uui-box>

        <uui-box headline="Issues">
          ${e.length === 0 ? r`<p class="empty"><uui-icon name="icon-check"></uui-icon> Everything checks out.</p>` : r`<uui-table>
                <uui-table-head>
                  <uui-table-head-cell>Severity</uui-table-head-cell>
                  <uui-table-head-cell>Template</uui-table-head-cell>
                  <uui-table-head-cell>Issue</uui-table-head-cell>
                  <uui-table-head-cell>Code</uui-table-head-cell>
                </uui-table-head>
                ${re(
      e,
      (a, o) => `${a.code}-${o}`,
      (a) => r`
                    <uui-table-row>
                      <uui-table-cell>
                        <uui-tag
                          look="secondary"
                          color=${a.severity === "error" ? "danger" : a.severity === "warning" ? "warning" : "default"}>
                          ${a.severity}
                        </uui-tag>
                      </uui-table-cell>
                      <uui-table-cell>
                        ${a.templateKey ? r`<a href=${Ba(a.templateKey)}>${a.templateName}</a>` : r`<em>Site-wide</em>`}
                      </uui-table-cell>
                      <uui-table-cell>${a.message}</uui-table-cell>
                      <uui-table-cell><code>${a.code}</code></uui-table-cell>
                    </uui-table-row>
                  `
    )}
              </uui-table>`}
        </uui-box>

        ${_i(this, St, qu).call(this)}
      </umb-body-layout>
    `;
  }
};
mo = /* @__PURE__ */ new WeakMap();
wi = /* @__PURE__ */ new WeakMap();
Bi = /* @__PURE__ */ new WeakMap();
St = /* @__PURE__ */ new WeakSet();
Vo = async function() {
  this._loading = !0;
  try {
    const [e, t] = await Promise.all([
      Vc(mt(this, Bi)),
      mm(mt(this, Bi)).catch(() => {
      })
    ]);
    this._health = e, this._sync = t;
  } catch (e) {
    console.error("[DynamicImages] Failed to load health", e);
  } finally {
    this._loading = !1;
  }
};
en = async function(e) {
  var t, i, a;
  this._busy = !0;
  try {
    const o = e === "export" ? await ym(mt(this, Bi)) : await fm(mt(this, Bi));
    (t = mt(this, wi)) == null || t.peek("positive", {
      data: {
        headline: e === "export" ? "Exported" : "Imported",
        message: e === "export" ? `${o.written} file(s) written.` : `${o.imported} template(s) imported.`
      }
    });
    for (const s of o.messages.slice(0, 3))
      (i = mt(this, wi)) == null || i.peek("warning", { data: { message: s } });
    await _i(this, St, Vo).call(this);
  } catch (o) {
    (a = mt(this, wi)) == null || a.peek("danger", {
      data: { headline: "That did not work", message: o instanceof Error ? o.message : "" }
    });
  } finally {
    this._busy = !1;
  }
};
qu = function() {
  return this._sync ? r`
      <uui-box headline="Environment transfer">
        <p>
          Templates live in the database. To move them between environments, export them to JSON files under
          <code>${this._sync.folder}</code> and commit those, or import files someone else committed.
        </p>
        <p class="meta">
          Mode: <strong>${this._sync.mode}</strong> · ${this._sync.fileCount} file(s)
          ${this._sync.lastWriteUtc ? r`· last written ${new Date(this._sync.lastWriteUtc).toLocaleString()}` : h}
        </p>

        <div class="row">
          <uui-button look="secondary" label="Export every template to disk" ?disabled=${this._busy} @click=${() => _i(this, St, en).call(this, "export")}>
            Export to disk
          </uui-button>
          <uui-button look="secondary" label="Import templates from disk" ?disabled=${this._busy} @click=${() => _i(this, St, en).call(this, "import")}>
            Import from disk
          </uui-button>
        </div>
      </uui-box>
    ` : h;
};
at.styles = M`
    :host {
      display: block;
    }

    uui-box {
      margin-bottom: var(--uui-size-layout-1);
    }

    .state {
      display: flex;
      justify-content: center;
      padding: var(--uui-size-layout-3);
    }

    .summary {
      margin: 0;
      padding-left: var(--uui-size-space-5);
    }

    .ok {
      color: var(--uui-color-positive);
    }

    .bad {
      color: var(--uui-color-danger);
    }

    .empty {
      color: var(--uui-color-text-alt);
    }

    .meta {
      font-size: 12px;
      color: var(--uui-color-text-alt);
    }

    .row {
      display: flex;
      gap: var(--uui-size-space-2);
      flex-wrap: wrap;
    }

    code {
      background: var(--uui-color-surface-alt);
      padding: 0 4px;
      border-radius: 2px;
    }
  `;
qa([
  m()
], at.prototype, "_health", 2);
qa([
  m()
], at.prototype, "_sync", 2);
qa([
  m()
], at.prototype, "_loading", 2);
qa([
  m()
], at.prototype, "_busy", 2);
at = qa([
  F("di-health-dashboard")
], at);
const mg = at, yg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiHealthDashboardElement() {
    return at;
  },
  default: mg
}, Symbol.toStringTag, { value: "Module" })), Yu = 3, Hu = 12, Gu = 0.1, Xu = 0.9;
function fg(e) {
  return Math.max(Yu, Math.min(Hu, e));
}
function gg(e) {
  return Math.max(Gu, Math.min(Xu, e));
}
function vg(e, t, i) {
  if (e !== "polygon" && e !== "star") return [];
  const a = fg(t), o = 0.5 * gg(i), s = e === "star" ? a * 2 : a, n = e === "star" ? 180 / a : 360 / a, l = [];
  for (let p = 0; p < s; p++) {
    const y = (-90 + p * n) * Math.PI / 180, S = e === "star" && p % 2 === 1 ? o : 0.5;
    l.push({ x: 0.5 + S * Math.cos(y), y: 0.5 + S * Math.sin(y) });
  }
  return l;
}
function bg(e, t, i) {
  const a = vg(e, t, i);
  if (a.length !== 0)
    return `polygon(${a.map((o) => `${(o.x * 100).toFixed(3)}% ${(o.y * 100).toFixed(3)}%`).join(", ")})`;
}
const b = {
  /**
   * Font size, in points. The maximum is the server's: `RenderLimits.MaxFontSize` clamps anything
   * larger, so offering more here would mean the designer showing a size the render will not use.
   */
  fontSize: { min: 1, max: 512 },
  /** Position. Negative is legitimate - a layer can be deliberately bled off the canvas edge. */
  x: { min: -5e3, max: 5e3 },
  y: { min: -5e3, max: 5e3 },
  /**
   * Any box dimension. Zero is not a size; "auto" is expressed by clearing the field, not by 0.
   * The maximum is the server's, and the server is the authority on what a canvas may be: a value
   * this field allowed but the renderer refused would be a template that saves and then cannot
   * produce an image.
   *
   * `RenderLimits.MaxCanvasSide` is the per-side cap. The server also caps the total *area* at 8
   * megapixels, which a number input cannot express - so 4096 x 4096 is typeable here and comes
   * back as a `CanvasSizeInvalid` validation error, which is where an area rule belongs.
   */
  width: { min: 1, max: 4096 },
  height: { min: 1, max: 4096 },
  /** A multiple of the font size. Below 0.5 the lines overlap. */
  lineSpacing: { min: 0.5, max: 4 },
  /** Tracking, in the same units the renderer uses. Negative tightens. */
  letterSpacing: { min: -20, max: 100 },
  maxLines: { min: 1, max: 20 },
  /** The family of non-negative lengths: radii, gaps and the badge sub-sizes. */
  cornerRadius: { min: 0, max: 2e3 },
  gap: { min: 0, max: 2e3 },
  rowGap: { min: 0, max: 2e3 },
  circleSize: { min: 0, max: 2e3 },
  iconSize: { min: 0, max: 2e3 },
  labelSize: { min: 0, max: 2e3 },
  labelGap: { min: 0, max: 2e3 },
  /** A stroke on a rect or a badge. 0 means "no border", which the inspector reads as null. */
  borderWidth: { min: 0, max: 200 },
  /**
   * The gap between a layer and the one it is positioned against. Unlike the badge gaps this one
   * may be negative: overlapping the reference layer is a legitimate design.
   */
  referenceGap: { min: -2e3, max: 2e3 },
  /** How many badges to draw before giving up. */
  maxItems: { min: 1, max: 50 },
  /** A gradient's direction. A full turn, and unlike rotation there is nothing to wrap onto. */
  gradientAngle: { min: 0, max: 360 },
  /** A radial gradient's centre, as a fraction of the box. Edited as a percentage, as zoom is. */
  gradientCentre: { min: 0, max: 1 },
  /** Opacity is a fraction, and always was bounded - it just was not enforced. */
  opacity: { min: 0, max: 1 },
  /**
   * These two are not a UI preference: they are the polygon/star geometry contract, shared with
   * the server and already clamped by `clampSides` / `clampInnerRatio`. Re-exported through the
   * table so the inspector still reads every bound from one place.
   */
  sides: { min: Yu, max: Hu },
  innerRatio: { min: Gu, max: Xu }
}, qo = { min: 0.1, max: 4 };
function _g(e, t, i) {
  if (typeof e == "string" && e.trim() === "") return null;
  const a = Number(e);
  if (!Number.isFinite(a)) return;
  let o = a;
  return t !== void 0 && (o = Math.max(t, o)), i !== void 0 && (o = Math.min(i, o)), o;
}
function Ju(e) {
  const t = e.composedPath()[0];
  return t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) ? !0 : (t == null ? void 0 : t.isContentEditable) === !0;
}
const ac = "di:designer:palette-collapsed", oc = "di:designer:tree-collapsed";
function sc(e) {
  try {
    return localStorage.getItem(e) === "true";
  } catch {
    return !1;
  }
}
function nc(e, t) {
  try {
    t ? localStorage.setItem(e, "true") : localStorage.removeItem(e);
  } catch {
  }
}
const wg = "umb-split-panel-position", rc = "300px";
var $t, Mi, xt, Li, zi, Pa, Ra, Ma, tn;
class $g {
  constructor(t) {
    $(this, Ma);
    $(this, $t);
    $(this, Mi);
    $(this, xt, !1);
    $(this, Li, "");
    $(this, zi, "");
    $(this, Pa, "");
    $(this, Ra, "");
    const i = t == null ? void 0 : t.shadowRoot, a = (i == null ? void 0 : i.querySelector("umb-split-panel")) ?? void 0, o = (i == null ? void 0 : i.querySelector("umb-section-sidebar")) ?? void 0;
    a && o && (v(this, $t, a), v(this, Mi, o));
  }
  get available() {
    return c(this, $t) !== void 0;
  }
  get collapsed() {
    return c(this, xt);
  }
  collapse() {
    const t = c(this, $t), i = c(this, Mi);
    if (!t || !i || c(this, xt)) return;
    v(this, xt, !0), v(this, Li, t.position);
    const a = c(this, Ma, tn);
    v(this, zi, t.style.getPropertyValue("--umb-split-panel-start-min-width")), v(this, Pa, i.style.display), v(this, Ra, (a == null ? void 0 : a.style.visibility) ?? ""), t.style.setProperty("--umb-split-panel-start-min-width", "0px"), i.style.display = "none", a && (a.style.visibility = "hidden"), t.position = "0px";
  }
  restore() {
    const t = c(this, $t), i = c(this, Mi);
    if (!t || !i || !c(this, xt)) return;
    v(this, xt, !1), c(this, zi) ? t.style.setProperty("--umb-split-panel-start-min-width", c(this, zi)) : t.style.removeProperty("--umb-split-panel-start-min-width"), i.style.display = c(this, Pa);
    const a = c(this, Ma, tn);
    a && (a.style.visibility = c(this, Ra)), t.position = Zu(c(this, Li)) ? xg() : c(this, Li);
  }
}
$t = new WeakMap(), Mi = new WeakMap(), xt = new WeakMap(), Li = new WeakMap(), zi = new WeakMap(), Pa = new WeakMap(), Ra = new WeakMap(), Ma = new WeakSet(), tn = function() {
  var t, i;
  return ((i = (t = c(this, $t)) == null ? void 0 : t.shadowRoot) == null ? void 0 : i.querySelector("#divider")) ?? null;
};
function Zu(e) {
  return !e || parseFloat(e) === 0;
}
function xg() {
  try {
    const e = localStorage.getItem(wg);
    return e && !Zu(e) ? e : rc;
  } catch {
    return rc;
  }
}
function dr(e) {
  const t = e.kind ?? "linear", i = Math.round(an(e.centreX ?? 0.5) * 100), a = Math.round(an(e.centreY ?? 0.5) * 100);
  switch (t) {
    case "radial":
      return `radial-gradient(${e.shape ?? "ellipse"} ${kg(e.extent)} at ${i}% ${a}%, ${Es(e)})`;
    case "angular":
      return `conic-gradient(from ${e.angle}deg at ${i}% ${a}%, ${Es(e)})`;
    case "reflected":
      return `linear-gradient(${e.angle}deg, ${on(Dg(Ct(e)))})`;
    case "diamond": {
      const o = on(Ct(e).map((s) => ({ ...s, position: s.position / 2 })));
      return [
        `linear-gradient(to top left, ${o}) left top / ${i}% ${a}% no-repeat`,
        `linear-gradient(to top right, ${o}) right top / ${100 - i}% ${a}% no-repeat`,
        `linear-gradient(to bottom left, ${o}) left bottom / ${i}% ${100 - a}% no-repeat`,
        `linear-gradient(to bottom right, ${o}) right bottom / ${100 - i}% ${100 - a}% no-repeat`
      ].join(", ");
    }
    default:
      return `linear-gradient(${e.angle}deg, ${Es(e)})`;
  }
}
function an(e) {
  return Math.min(1, Math.max(0, e));
}
const Tg = {
  farthestCorner: "farthest-corner",
  farthestSide: "farthest-side",
  closestCorner: "closest-corner",
  closestSide: "closest-side"
};
function kg(e) {
  return Tg[e ?? "farthestCorner"] ?? "farthest-corner";
}
function Ct(e) {
  const t = e.stops;
  return !t || t.length < 2 ? [{ colour: e.from, position: 0 }, { colour: e.to, position: 1 }] : t.map((i, a) => ({ stop: { colour: i.colour, position: an(i.position) }, index: a })).sort((i, a) => i.stop.position - a.stop.position || i.index - a.index).map(({ stop: i }) => i);
}
function Dg(e) {
  return [
    ...[...e].reverse().map((t) => ({ colour: t.colour, position: 0.5 - t.position / 2 })),
    ...e.map((t) => ({ colour: t.colour, position: 0.5 + t.position / 2 }))
  ];
}
function Es(e) {
  const t = e.stops;
  return t && t.length >= 2 ? on(Ct(e)) : `${e.from}, ${e.to}`;
}
function on(e) {
  return e.map((t) => `${t.colour} ${pr(t.position * 100)}%`).join(", ");
}
const pr = (e) => Math.round(e * 100) / 100;
function wa(e, t) {
  const i = Ct({ ...e, stops: t });
  return { ...e, stops: t, from: i[0].colour, to: i[i.length - 1].colour };
}
function Sg(e) {
  const t = [...Ct(e)].reverse().map((i) => ({ colour: i.colour, position: pr(1 - i.position) }));
  return wa(e, t);
}
function Eg(e) {
  const t = Ct(e);
  let i = 0;
  for (let n = 1; n < t.length; n++)
    t[n].position - t[n - 1].position > t[i + 1].position - t[i].position && (i = n - 1);
  const a = t[i], o = t[i + 1], s = pr((a.position + o.position) / 2);
  return wa(e, [...t, { colour: Cg(a.colour, o.colour, 0.5), position: s }]);
}
function Ig(e, t) {
  const i = Ct(e);
  return i.length <= 2 ? e : wa(e, i.filter((a, o) => o !== t));
}
function Cg(e, t, i) {
  const a = lc(e), o = lc(t);
  if (!a || !o) return e;
  const s = (p) => Math.round(a[p] + (o[p] - a[p]) * i).toString(16).padStart(2, "0").toUpperCase(), n = `#${s(0)}${s(1)}${s(2)}`, l = s(3);
  return l === "FF" ? n : `${n}${l}`;
}
function lc(e) {
  const t = (e ?? "").trim().replace(/^#/, "");
  if (!/^[0-9a-f]+$/i.test(t) || ![3, 4, 6, 8].includes(t.length)) return;
  const i = t.length <= 4 ? [...t].map((o) => o + o).join("") : t, a = (o) => parseInt(i.slice(o * 2, o * 2 + 2), 16);
  return [a(0), a(1), a(2), i.length === 8 ? a(3) : 255];
}
const hr = M`
  background-color: #26262b;
  background-image:
    linear-gradient(45deg, #303036 25%, transparent 25%),
    linear-gradient(-45deg, #303036 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #303036 75%),
    linear-gradient(-45deg, transparent 75%, #303036 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0;
`;
function Og(e, t) {
  const i = [], a = t.lockX ? void 0 : cc(
    [
      { value: e.x, offset: 0 },
      { value: e.x + e.width / 2, offset: e.width / 2 },
      { value: e.x + e.width, offset: e.width }
    ],
    Ag(t),
    t.threshold
  ), o = t.lockY ? void 0 : cc(
    [
      { value: e.y, offset: 0 },
      { value: e.y + e.height / 2, offset: e.height / 2 },
      { value: e.y + e.height, offset: e.height }
    ],
    Fg(t),
    t.threshold
  );
  return a && i.push({ orientation: "vertical", at: a.at, label: a.label }), o && i.push({ orientation: "horizontal", at: o.at, label: o.label }), {
    box: {
      ...e,
      x: t.lockX ? e.x : Math.round(a ? a.at - a.offset : e.x),
      y: t.lockY ? e.y : Math.round(o ? o.at - o.offset : e.y)
    },
    guides: i
  };
}
function Ag(e) {
  const t = [
    { at: 0, label: "Left edge" },
    { at: e.canvasWidth / 2, label: "Centre" },
    { at: e.canvasWidth, label: "Right edge" }
  ];
  for (const i of e.others)
    t.push(
      { at: i.x, label: "Layer left" },
      { at: i.x + i.width / 2, label: "Layer centre" },
      { at: i.x + i.width, label: "Layer right" }
    );
  return t;
}
function Fg(e) {
  const t = [
    { at: 0, label: "Top edge" },
    { at: e.canvasHeight / 2, label: "Middle" },
    { at: e.canvasHeight, label: "Bottom edge" }
  ];
  for (const i of e.others)
    t.push(
      { at: i.y, label: "Layer top" },
      { at: i.y + i.height / 2, label: "Layer middle" },
      { at: i.y + i.height, label: "Layer bottom" }
    );
  return t;
}
function cc(e, t, i) {
  let a;
  for (const o of e)
    for (const s of t) {
      const n = Math.abs(s.at - o.value);
      n > i || (!a || n < a.distance) && (a = { at: s.at, offset: o.offset, label: s.label, distance: n });
    }
  return a;
}
var Pg = Object.defineProperty, Rg = Object.getOwnPropertyDescriptor, Qu = (e) => {
  throw TypeError(e);
}, Ke = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? Rg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Pg(t, i, o), o;
}, mr = (e, t, i) => t.has(e) || Qu("Cannot " + i), ue = (e, t, i) => (mr(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Is = (e, t, i) => t.has(e) ? Qu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Cs = (e, t, i, a) => (mr(e, t, "write to private field"), t.set(e, i), i), K = (e, t, i) => (mr(e, t, "access private method"), i), Nt, ia, A, Yo, ed, ds, yr, td, id, ad, od, fr, Ho, sd, nd, rd, gr, ld, cd, ud, dd, pd;
const Mg = ["nw", "n", "ne", "e", "se", "s", "sw", "w"], Os = 18;
let ke = class extends R {
  constructor() {
    super(...arguments), Is(this, A), this.scale = 1, this.selected = !1, this.showMeasured = !1, this._box = { x: 0, y: 0, width: 0, height: 0 }, Is(this, Nt), Is(this, ia);
  }
  willUpdate() {
    this._box = K(this, A, td).call(this);
  }
  updated() {
    var t;
    K(this, A, ed).call(this);
    const e = this.renderRoot.querySelector(".box") ?? void 0;
    e !== ue(this, ia) && ((t = ue(this, Nt)) == null || t.disconnect(), Cs(this, ia, e), e && (ue(this, Nt) ?? Cs(this, Nt, new ResizeObserver(
      () => this.dispatchEvent(new CustomEvent("di-layer-box-resize", { bubbles: !0, composed: !0 }))
    )), ue(this, Nt).observe(e)));
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = ue(this, Nt)) == null || e.disconnect(), Cs(this, ia, void 0);
  }
  // ------------------------------------------------------------------ rendering
  render() {
    if (!this.layer.isVisible) return h;
    const e = this._box;
    return r`
      <div
        class=${Fn({ box: !0, selected: this.selected, locked: this.layer.isLocked })}
        style=${V({
      left: `${e.x * this.scale}px`,
      top: `${e.y * this.scale}px`,
      width: `${e.width * this.scale}px`,
      // An auto-height layer grows downward from its anchored top instead of being cut off at
      // an estimated height - a wrapped two-line title would otherwise lose its second line.
      ...ue(this, A, id) ? { minHeight: `${e.height * this.scale}px`, overflow: "visible" } : { height: `${e.height * this.scale}px` },
      opacity: String(this.layer.opacity),
      ...K(this, A, fr).call(this, e)
    })}
        role="button"
        tabindex=${this.layer.isLocked ? -1 : 0}
        aria-label="${this.layer.name || this.layer.type} layer"
        aria-pressed=${this.selected}
        @pointerdown=${(t) => {
      K(this, A, sd).call(this, t), K(this, A, Ho).call(this, t);
    }}>
        ${K(this, A, nd).call(this)}
      </div>

      ${this.selected ? K(this, A, dd).call(this, e) : h}
      ${this.showMeasured && this.measured ? K(this, A, pd).call(this) : h}
    `;
  }
};
Nt = /* @__PURE__ */ new WeakMap();
ia = /* @__PURE__ */ new WeakMap();
A = /* @__PURE__ */ new WeakSet();
Yo = function() {
  return this.layer.type === "text" && (this.layer.size.width === null || this.layer.size.width === void 0);
};
ed = function() {
  if (!ue(this, A, Yo)) return;
  const e = this.renderRoot.querySelector(".text-measure");
  if (!e || !this.scale) return;
  const t = e.offsetWidth / this.scale;
  t > 0 && Math.abs(t - (this._contentWidth ?? 0)) > 0.5 && (this._contentWidth = t);
};
ds = function() {
  return this.resolvedPosition ?? this.layer.position;
};
yr = function() {
  return this.layer.rotation ?? 0;
};
td = function() {
  var o;
  const e = this.layer, t = e.size.width ?? K(this, A, ad).call(this), i = e.size.height ?? ((o = this.measured) == null ? void 0 : o.height) ?? K(this, A, od).call(this), a = ls(ue(this, A, ds), t, i);
  return { x: a.x, y: a.y, width: t, height: i };
};
id = function() {
  return this.layer.size.height === null || this.layer.size.height === void 0;
};
ad = function() {
  var e, t;
  switch (this.layer.type) {
    case "badges": {
      if ((e = this.measured) != null && e.width) return this.measured.width;
      const { badge: i, label: a, gap: o, maxItems: s, direction: n } = this.layer, l = a.position === "right" ? i.size + a.gap + a.fontSize * 0.6 * 8 : i.size;
      return n === "horizontal" ? s * l + (s - 1) * o : l;
    }
    case "text": {
      if ((t = this.measured) != null && t.width) return this.measured.width;
      if (this._contentWidth) return this._contentWidth;
      const i = this.resolvedText || K(this, A, gr).call(this), a = Math.max(...i.split(`
`).map((o) => o.length));
      return Math.max(1, a) * this.layer.style.fontSize * 0.55;
    }
    default:
      return 240;
  }
};
od = function() {
  switch (this.layer.type) {
    case "text": {
      const { fontSize: e, lineSpacing: t, maxLines: i } = this.layer.style;
      return e * t * (i ?? 1);
    }
    case "badges": {
      const { badge: e, label: t, gap: i, maxItems: a, direction: o } = this.layer, s = t.position === "below" ? e.size + t.gap + t.fontSize * 1.2 : t.position === "right" ? Math.max(e.size, t.fontSize * 1.2) : e.size;
      return o === "horizontal" ? s : a * s + (a - 1) * i;
    }
    default:
      return 135;
  }
};
fr = function(e) {
  const t = ue(this, A, yr);
  if (t === 0) return {};
  const i = ue(this, A, ds);
  return {
    transform: `rotate(${t}deg)`,
    transformOrigin: `${(i.x - e.x) * this.scale}px ${(i.y - e.y) * this.scale}px`
  };
};
Ho = function(e, t) {
  var i, a;
  this.layer.isLocked || (e.preventDefault(), e.stopPropagation(), (a = (i = e.target).setPointerCapture) == null || a.call(i, e.pointerId), this.dispatchEvent(
    new CustomEvent("di-layer-drag-start", {
      bubbles: !0,
      composed: !0,
      detail: {
        key: this.layer.key,
        handle: t,
        startX: e.clientX,
        startY: e.clientY,
        shiftKey: e.shiftKey,
        altKey: e.altKey
      }
    })
  ));
};
sd = function(e) {
  e.stopPropagation(), this.dispatchEvent(
    new CustomEvent("di-layer-select", { bubbles: !0, composed: !0, detail: { key: this.layer.key } })
  );
};
nd = function() {
  switch (this.layer.type) {
    case "text":
      return K(this, A, rd).call(this);
    case "image":
      return K(this, A, ld).call(this);
    case "badges":
      return K(this, A, cd).call(this);
    default:
      return K(this, A, ud).call(this);
  }
};
rd = function() {
  if (this.layer.type !== "text") return h;
  const e = this.layer.style, t = this.resolvedText || K(this, A, gr).call(this);
  return r`
      <div
        class="text"
        style=${V({
    // The real font, loaded through the FontFace API - that is what makes the wrapping in
    // the designer match the wrapping in the render.
    fontFamily: `${ja(e.fontKey)}, sans-serif`,
    fontSize: `${e.fontSize * this.scale}px`,
    lineHeight: String(e.lineSpacing),
    letterSpacing: `${e.letterSpacing * this.scale}px`,
    color: e.colour,
    textAlign: e.textAlign === "centre" ? "center" : e.textAlign,
    textTransform: e.textTransform === "none" ? "none" : e.textTransform,
    // Match the server: no wrap without a width, otherwise break only between words.
    ...ue(this, A, Yo) ? { whiteSpace: "pre" } : { overflowWrap: "break-word" },
    // -webkit-line-clamp is the closest DOM equivalent of the server's maxLines handling.
    ...e.maxLines ? { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: String(e.maxLines), overflow: "hidden" } : {}
  })}>${t}${ue(this, A, Yo) ? r`<span class="text-measure" aria-hidden="true">${t}</span>` : h}</div>
    `;
};
gr = function() {
  if (this.layer.type !== "text") return "";
  switch (this.layer.binding.kind) {
    case "nodeName":
      return "{Page name}";
    case "readingTime":
      return "5 min read";
    case "static":
      return this.layer.binding.text || "Text";
    case "expression":
      return this.layer.binding.text || "{expression}";
    case "date":
      return "1 January 2026";
    default:
      return `{${this.layer.binding.propertyAlias ?? "property"}}`;
  }
};
ld = function() {
  if (this.layer.type !== "image") return h;
  const e = this.layer.border;
  return r`
      <div
        class="image"
        style=${V({
    borderRadius: `${this.layer.cornerRadius * this.scale}px`,
    border: e ? `${e.width * this.scale}px solid ${e.colour}` : "none"
  })}>
        <uui-icon name="icon-picture"></uui-icon>
        <span>${this.layer.source.kind === "property" ? this.layer.source.propertyAlias : this.layer.source.kind}</span>
      </div>
    `;
};
cd = function() {
  if (this.layer.type !== "badges") return h;
  const { badge: e, label: t, gap: i, maxItems: a, direction: o, wrap: s, rowGap: n } = this.layer, l = o === "horizontal", p = l && s, y = t.position ?? "below";
  return r`
      <div
        class="badges"
        style=${V({
    flexDirection: l ? "row" : "column",
    flexWrap: p ? "wrap" : "nowrap",
    gap: `${i * this.scale}px`,
    // Wrapped rows are a row gap apart; the item gap stays between items in a row.
    ...p ? { rowGap: `${n * this.scale}px` } : {}
  })}>
        ${re(
    Array.from({ length: Math.max(1, a) }, (S, E) => E),
    (S) => S,
    () => r`
            <div class=${Fn({ badge: !0, right: y === "right" })}>
              <div
                class="circle"
                style=${V({
      width: `${e.size * this.scale}px`,
      height: `${e.size * this.scale}px`,
      background: e.fillColour,
      border: `${e.borderWidth * this.scale}px solid ${e.borderColour}`
    })}>
              </div>
              ${y === "none" ? h : r`<div
                    class="badge-label"
                    style=${V({
      ...y === "right" ? { marginLeft: `${t.gap * this.scale}px` } : { marginTop: `${t.gap * this.scale}px` },
      fontFamily: `${ja(t.fontKey)}, sans-serif`,
      fontSize: `${t.fontSize * this.scale}px`,
      color: t.colour,
      textTransform: t.textTransform === "none" ? "none" : t.textTransform,
      letterSpacing: `${t.letterSpacing * this.scale}px`
    })}>
                    Label
                  </div>`}
            </div>
          `
  )}
      </div>
    `;
};
ud = function() {
  if (this.layer.type !== "rect") return h;
  const e = this.layer, t = e.shape ?? "rectangle", i = e.gradient, a = i ? dr(i) : e.fill ?? "transparent", o = e.border, s = o ? o.width * this.scale : 0;
  if (t === "rectangle" || t === "ellipse")
    return r`
        <div
          class="shape"
          style=${V({
      background: a,
      borderRadius: t === "ellipse" ? "50%" : `${e.cornerRadius * this.scale}px`,
      border: o ? `${s}px solid ${o.colour}` : "none"
    })}>
        </div>
      `;
  const n = bg(t, e.sides ?? 5, e.innerRatio ?? 0.5) ?? "none";
  return r`
      <div class="shape" style=${V({ clipPath: n, background: o ? o.colour : "transparent" })}>
        <div class="shape-inner" style=${V({ inset: `${s}px`, clipPath: n, background: a })}></div>
      </div>
    `;
};
dd = function(e) {
  const t = e.x * this.scale, i = e.y * this.scale, a = e.width * this.scale, o = e.height * this.scale, s = ue(this, A, ds), n = ue(this, A, yr), l = Ue(this.layer.position, "x") || Ue(this.layer.position, "y");
  return r`
      <div
        class="chrome"
        style=${V({ left: `${t}px`, top: `${i}px`, width: `${a}px`, height: `${o}px`, ...K(this, A, fr).call(this, e) })}>
        <span
          class="tag"
          style=${V(n !== 0 ? { transform: `rotate(${-n}deg)` } : {})}>
          ${l ? r`<uui-icon name="icon-link" title="Positioned relative to another layer"></uui-icon>` : h}
          ${this.layer.name || this.layer.type}
        </span>

        ${this.layer.isLocked ? h : r`
              ${re(
    Mg,
    (p) => p,
    (p) => r`
                  <span
                    class="handle ${p}"
                    role="button"
                    tabindex="-1"
                    aria-label="Resize ${p}"
                    @pointerdown=${(y) => K(this, A, Ho).call(this, y, p)}>
                  </span>
                `
  )}
              <span class="stalk" style=${V({ height: `${Os}px`, top: `${-Os}px` })}></span>
              <span
                class="handle rotate"
                role="button"
                tabindex="-1"
                aria-label="Rotate"
                title="Drag to rotate - hold Shift for 15° steps"
                style=${V({ top: `${-Os}px` })}
                @pointerdown=${(p) => K(this, A, Ho).call(this, p, "rotate")}>
              </span>
            `}

        <span
          class="anchor"
          title="Anchor: ${s.anchor}${n !== 0 ? ` - turns ${n}° here` : ""}"
          style=${V({
    left: `${(s.x - e.x) * this.scale}px`,
    top: `${(s.y - e.y) * this.scale}px`
  })}>
        </span>
      </div>
    `;
};
pd = function() {
  const e = this.measured, t = e.rotation ?? 0;
  return r`
      <div
        class="measured"
        style=${V({
    left: `${e.x * this.scale}px`,
    top: `${e.y * this.scale}px`,
    width: `${e.width * this.scale}px`,
    height: `${e.height * this.scale}px`,
    ...t !== 0 ? {
      transform: `rotate(${t}deg)`,
      transformOrigin: `${(e.pivotX - e.x) * this.scale}px ${(e.pivotY - e.y) * this.scale}px`
    } : {}
  })}>
      </div>
    `;
};
ke.styles = M`
    :host {
      display: contents;
    }

    .box {
      position: absolute;
      overflow: hidden;
      cursor: move;
      user-select: none;
    }

    .box.locked {
      /* Locked layers still render, but pointer gestures pass straight through them. */
      pointer-events: none;
    }

    .box:focus-visible {
      outline: 2px solid var(--uui-color-focus);
      outline-offset: 1px;
    }

    .text {
      position: relative;
      width: 100%;
    }

    /* Invisible unwrapped copy of auto-width text, measured for its width. */
    .text-measure {
      position: absolute;
      top: 0;
      left: 0;
      width: max-content;
      white-space: pre;
      visibility: hidden;
      pointer-events: none;
    }

    .image {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      background: rgba(255, 255, 255, 0.08);
      color: rgba(255, 255, 255, 0.7);
      font-size: 11px;
      overflow: hidden;
    }

    .shape {
      position: relative;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }

    .shape-inner {
      position: absolute;
    }

    .badges {
      display: flex;
      align-items: flex-start;
      align-content: flex-start;
      width: 100%;
      height: 100%;
    }

    .badge {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .badge.right {
      flex-direction: row;
    }

    .circle {
      border-radius: 50%;
      box-sizing: border-box;
    }

    .badge-label {
      white-space: nowrap;
      line-height: 1.2;
    }

    .chrome {
      position: absolute;
      pointer-events: none;
      outline: 1px solid var(--uui-color-focus);
      z-index: 30;
    }

    @media (prefers-reduced-motion: no-preference) {
      .chrome {
        animation: ring 160ms ease-out;
      }
    }

    @keyframes ring {
      from {
        outline-color: transparent;
      }
    }

    .tag {
      position: absolute;
      top: -18px;
      left: 0;
      display: flex;
      align-items: center;
      gap: 3px;
      background: var(--uui-color-focus);
      color: var(--uui-color-surface);
      font-size: 10px;
      line-height: 1;
      padding: 3px 5px;
      border-radius: 2px;
      white-space: nowrap;
      pointer-events: none;
      /* Counter-rotated about its own bottom-left, so it stays readable on a tilted layer. */
      transform-origin: 0 100%;
    }

    .tag uui-icon {
      font-size: 10px;
    }

    .handle {
      position: absolute;
      width: 9px;
      height: 9px;
      margin: -5px 0 0 -5px;
      background: var(--uui-color-surface);
      border: 1px solid var(--uui-color-focus);
      border-radius: 1px;
      pointer-events: auto;
    }

    .nw { left: 0; top: 0; cursor: nwse-resize; }
    .n { left: 50%; top: 0; cursor: ns-resize; }
    .ne { left: 100%; top: 0; cursor: nesw-resize; }
    .e { left: 100%; top: 50%; cursor: ew-resize; }
    .se { left: 100%; top: 100%; cursor: nwse-resize; }
    .s { left: 50%; top: 100%; cursor: ns-resize; }
    .sw { left: 0; top: 100%; cursor: nesw-resize; }
    .w { left: 0; top: 50%; cursor: ew-resize; }

    /* A fixed screen distance above the top edge's handle, whatever the zoom. */
    .stalk {
      position: absolute;
      left: 50%;
      width: 1px;
      background: var(--uui-color-focus);
    }

    .rotate {
      left: 50%;
      width: 11px;
      height: 11px;
      margin: -6px 0 0 -6px;
      border-radius: 50%;
      cursor: grab;
    }

    .rotate:active {
      cursor: grabbing;
    }

    .anchor {
      position: absolute;
      width: 7px;
      height: 7px;
      margin: -4px 0 0 -4px;
      border-radius: 50%;
      background: var(--uui-color-focus);
      box-shadow: 0 0 0 2px var(--uui-color-surface);
      pointer-events: none;
    }

    .measured {
      position: absolute;
      border: 1px dashed rgba(255, 255, 255, 0.55);
      pointer-events: none;
      z-index: 25;
    }
  `;
Ke([
  f({ type: Object })
], ke.prototype, "layer", 2);
Ke([
  f({ type: Number })
], ke.prototype, "scale", 2);
Ke([
  f({ type: Boolean, reflect: !0 })
], ke.prototype, "selected", 2);
Ke([
  f({ type: Object })
], ke.prototype, "measured", 2);
Ke([
  f({ type: Boolean })
], ke.prototype, "showMeasured", 2);
Ke([
  f({ type: String })
], ke.prototype, "resolvedText", 2);
Ke([
  f({ attribute: !1 })
], ke.prototype, "resolvedPosition", 2);
Ke([
  m()
], ke.prototype, "_box", 2);
Ke([
  m()
], ke.prototype, "_contentWidth", 2);
ke = Ke([
  F("di-layer-box")
], ke);
var Lg = Object.defineProperty, zg = Object.getOwnPropertyDescriptor, hd = (e) => {
  throw TypeError(e);
}, vr = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? zg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Lg(t, i, o), o;
}, Wg = (e, t, i) => t.has(e) || hd("Cannot " + i), Ug = (e, t, i) => t.has(e) ? hd("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Ng = (e, t, i) => (Wg(e, t, "access private method"), i), sn, md;
let $a = class extends R {
  constructor() {
    super(...arguments), Ug(this, sn), this.guides = [], this.scale = 1;
  }
  render() {
    return r`${re(
      this.guides,
      (e, t) => `${e.orientation}-${e.at}-${t}`,
      (e) => Ng(this, sn, md).call(this, e)
    )}`;
  }
};
sn = /* @__PURE__ */ new WeakSet();
md = function(e) {
  const t = `${e.at * this.scale}px`;
  return e.orientation === "vertical" ? r`<div class="guide vertical" style="left:${t}"><span class="label">${e.label}</span></div>` : r`<div class="guide horizontal" style="top:${t}"><span class="label">${e.label}</span></div>`;
};
$a.styles = M`
    :host {
      position: absolute;
      inset: 0;
      pointer-events: none;
      /* Above the layer boxes, so a guide is never hidden behind the thing it is guiding. */
      z-index: 40;
    }

    .guide {
      position: absolute;
      /* Hard-coded, unlike everything else: a UUI token could resolve to a colour that vanishes
         against the artboard, and a guide that cannot be seen is worse than no guide. */
      background: #ff3fa4;
    }

    .vertical {
      top: 0;
      bottom: 0;
      width: 1px;
    }

    .horizontal {
      left: 0;
      right: 0;
      height: 1px;
    }

    .label {
      position: absolute;
      background: #ff3fa4;
      color: #fff;
      font-size: 10px;
      line-height: 1;
      padding: 2px 4px;
      border-radius: 2px;
      white-space: nowrap;
    }

    .vertical .label {
      top: 4px;
      left: 4px;
    }

    .horizontal .label {
      left: 4px;
      top: 4px;
    }

    @media (prefers-reduced-motion: no-preference) {
      .guide {
        animation: fade-in 120ms ease-out;
      }
    }

    @keyframes fade-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `;
vr([
  f({ type: Array })
], $a.prototype, "guides", 2);
vr([
  f({ type: Number })
], $a.prototype, "scale", 2);
$a = vr([
  F("di-guides")
], $a);
var Bg = Object.defineProperty, jg = Object.getOwnPropertyDescriptor, yd = (e) => {
  throw TypeError(e);
}, Ya = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? jg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Bg(t, i, o), o;
}, Kg = (e, t, i) => t.has(e) || yd("Cannot " + i), Vg = (e, t, i) => t.has(e) ? yd("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), uc = (e, t, i) => (Kg(e, t, "access private method"), i), yo, nn;
let te = class extends R {
  constructor() {
    super(...arguments), Vg(this, yo), this.canvasWidth = 1200, this.canvasHeight = 630, this.scale = 1;
  }
  updated() {
    uc(this, yo, nn).call(this, "top"), uc(this, yo, nn).call(this, "left");
  }
  render() {
    const e = this.pointer ? this.pointer.x * this.scale : void 0, t = this.pointer ? this.pointer.y * this.scale : void 0;
    return r`
      <div class="corner"></div>
      <div class="top">
        <canvas id="top"></canvas>
        ${e === void 0 ? "" : r`<div class="hairline vertical" style="left:${e}px"></div>`}
      </div>
      <div class="left">
        <canvas id="left"></canvas>
        ${t === void 0 ? "" : r`<div class="hairline horizontal" style="top:${t}px"></div>`}
      </div>
    `;
  }
};
yo = /* @__PURE__ */ new WeakSet();
nn = function(e) {
  const t = this.renderRoot.querySelector(`#${e}`), i = t == null ? void 0 : t.getContext("2d");
  if (!t || !i) return;
  const a = e === "top" ? this.canvasWidth : this.canvasHeight, o = a * this.scale, s = window.devicePixelRatio || 1;
  t.width = (e === "top" ? o : te.thickness) * s, t.height = (e === "top" ? te.thickness : o) * s, t.style.width = `${e === "top" ? o : te.thickness}px`, t.style.height = `${e === "top" ? te.thickness : o}px`, i.setTransform(s, 0, 0, s, 0, 0), i.clearRect(0, 0, t.width, t.height);
  const n = getComputedStyle(this);
  i.strokeStyle = n.getPropertyValue("--uui-color-border").trim() || "#c4c4c4", i.fillStyle = n.getPropertyValue("--uui-color-text-alt").trim() || "#8a8a8a", i.font = "9px sans-serif", i.lineWidth = 1;
  for (let l = 0; l <= a; l += 50) {
    const p = Math.round(l * this.scale) + 0.5, y = l % 100 === 0, S = y ? 8 : 4;
    i.beginPath(), e === "top" ? (i.moveTo(p, te.thickness - S), i.lineTo(p, te.thickness)) : (i.moveTo(te.thickness - S, p), i.lineTo(te.thickness, p)), i.stroke(), y && l > 0 && (e === "top" ? i.fillText(String(l), p + 2, 9) : (i.save(), i.translate(9, p - 2), i.rotate(-Math.PI / 2), i.fillText(String(l), 0, 0), i.restore()));
  }
};
te.thickness = 20;
te.styles = M`
    :host {
      display: contents;
    }

    .corner {
      position: absolute;
      top: 0;
      left: 0;
      width: 20px;
      height: 20px;
      background: var(--uui-color-surface-alt);
      z-index: 3;
    }

    .top,
    .left {
      position: absolute;
      background: var(--uui-color-surface-alt);
      z-index: 2;
      /* A hairline past the end of its ruler must never become the viewport's scrollable overflow. */
      overflow: hidden;
    }

    .top {
      top: 0;
      left: 20px;
      height: 20px;
    }

    .left {
      top: 20px;
      left: 0;
      width: 20px;
    }

    .hairline {
      position: absolute;
      background: var(--uui-color-focus);
      pointer-events: none;
    }

    .vertical {
      top: 0;
      bottom: 0;
      width: 1px;
    }

    .horizontal {
      left: 0;
      right: 0;
      height: 1px;
    }
  `;
Ya([
  f({ type: Number })
], te.prototype, "canvasWidth", 2);
Ya([
  f({ type: Number })
], te.prototype, "canvasHeight", 2);
Ya([
  f({ type: Number })
], te.prototype, "scale", 2);
Ya([
  f({ type: Object })
], te.prototype, "pointer", 2);
te = Ya([
  F("di-rulers")
], te);
var qg = Object.defineProperty, Yg = Object.getOwnPropertyDescriptor, fd = (e) => {
  throw TypeError(e);
}, Q = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? Yg(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && qg(t, i, o), o;
}, br = (e, t, i) => t.has(e) || fd("Cannot " + i), D = (e, t, i) => (br(e, t, "read from private field"), i ? i.call(e) : t.get(e)), W = (e, t, i) => t.has(e) ? fd("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), qe = (e, t, i, a) => (br(e, t, "write to private field"), t.set(e, i), i), P = (e, t, i) => (br(e, t, "access private method"), i), Bt, jt, aa, xa, oa, Et, O, _r, rn, wr, ps, $r, ln, gd, vd, xr, bd, _d, cn, fo, wd, $d, yi, Tr, xd, Td, un, dn, pn, go, vo, bo, hn, mn, yn, kd, fn, gn, vn, Dd;
const Hg = 6, Sd = 20, Gg = 2, Xg = 15, Jg = 0.1, dc = 48, Zg = 16;
let q = class extends R {
  constructor() {
    super(...arguments), W(this, O), this.serverBounds = [], this.showMeasured = !1, this.snapEnabled = !0, this.showRulers = !0, this.showSafeArea = !1, this._fitScale = 1, this._guides = [], this._dropTarget = !1, this._spaceHeld = !1, this._panning = !1, this._offset = { x: 0, y: 0 }, W(this, Bt), W(this, jt), W(this, aa, !1), W(this, xa, { x: 0, y: 0 }), W(this, oa), W(this, Et, /* @__PURE__ */ new Map()), W(this, cn, (e) => {
      const t = this.template.layers.find((n) => n.key === e.detail.key);
      if (!t || t.isLocked) return;
      const i = P(this, O, $r).call(this, t), a = P(this, O, ln).call(this, t), o = P(this, O, gd).call(this, t), s = P(this, O, ps).call(this, e.detail.startX, e.detail.startY);
      qe(this, Bt, {
        key: t.key,
        handle: e.detail.handle,
        startClientX: e.detail.startX,
        startClientY: e.detail.startY,
        startBox: i,
        startPosition: o,
        startRotation: t.rotation ?? 0,
        startExtent: a,
        startAngle: Math.atan2(s.y - o.y, s.x - o.x),
        moved: !1,
        shiftKey: e.detail.shiftKey,
        altKey: e.detail.altKey
      }), this.dispatchEvent(new CustomEvent("di-transaction-begin", { bubbles: !0, composed: !0 }));
    }), W(this, fo, (e) => {
      var le, pt;
      P(this, O, xd).call(this, e.clientX, e.clientY);
      const t = D(this, jt);
      if (t) {
        if (e.pointerId !== t.pointerId) return;
        P(this, O, dn).call(this, t.startOffset.x + e.clientX - t.startX, t.startOffset.y + e.clientY - t.startY);
        return;
      }
      const i = D(this, Bt);
      if (!i) return;
      const a = this.template.layers.find((Hi) => Hi.key === i.key);
      if (!a) return;
      const o = (e.clientX - i.startClientX) / this.scale, s = (e.clientY - i.startClientY) / this.scale;
      if (!i.moved && Math.abs(o) < 1 && Math.abs(s) < 1) return;
      if (i.moved = !0, i.handle === "rotate") {
        P(this, O, $d).call(this, a, i, e);
        return;
      }
      const n = Ue(a.position, "x"), l = Ue(a.position, "y"), p = i.startRotation, y = e.shiftKey || a.type === "rect" && a.lockAspect === !0;
      if (i.handle && p !== 0) {
        P(this, O, wd).call(this, a, i, i.handle, o, s, y, n, l);
        return;
      }
      let S = i.handle ? P(this, O, Tr).call(this, i.startBox, i.handle, o, s, y) : { ...i.startBox, x: i.startBox.x + o, y: i.startBox.y + s };
      n && (S = { ...S, x: i.startBox.x, width: (le = i.handle) != null && le.includes("w") ? i.startBox.width : S.width }), l && (S = { ...S, y: i.startBox.y, height: (pt = i.handle) != null && pt.includes("n") ? i.startBox.height : S.height });
      const E = { x: i.startExtent.x - i.startBox.x, y: i.startExtent.y - i.startBox.y }, z = p !== 0 ? { x: S.x + E.x, y: S.y + E.y, width: i.startExtent.width, height: i.startExtent.height } : S, he = this.snapEnabled && !e.altKey ? Og(z, {
        canvasWidth: this.template.canvas.width,
        canvasHeight: this.template.canvas.height,
        others: this.template.layers.filter((Hi) => Hi.key !== a.key).map((Hi) => P(this, O, ln).call(this, Hi)),
        threshold: Hg / this.scale,
        lockX: n,
        lockY: l
      }) : {
        box: {
          ...z,
          x: n ? z.x : Math.round(z.x),
          y: l ? z.y : Math.round(z.y)
        },
        guides: []
      };
      this._guides = he.guides;
      const $e = p !== 0 ? { ...S, x: he.box.x - E.x, y: he.box.y - E.y } : he.box, Rt = Sm($e, a.position);
      n && (Rt.x = a.position.x), l && (Rt.y = a.position.y);
      const Yi = { position: Rt };
      i.handle && (Yi.size = {
        width: Math.max(1, Math.round($e.width)),
        height: Math.max(1, Math.round($e.height))
      }), this.dispatchEvent(
        new CustomEvent("di-layer-change", { bubbles: !0, composed: !0, detail: { key: a.key, patch: Yi } })
      );
    }), W(this, yi, (e) => {
      if (D(this, jt)) {
        if (e.pointerId !== D(this, jt).pointerId) return;
        qe(this, jt, void 0), this._panning = !1;
        return;
      }
      if (!D(this, Bt)) return;
      const t = D(this, Bt).moved;
      qe(this, Bt, void 0), this._guides = [], this.dispatchEvent(new CustomEvent("di-transaction-end", { bubbles: !0, composed: !0, detail: { moved: t } }));
    }), W(this, un, {
      capture: !0,
      handleEvent: (e) => {
        var s;
        const t = e.currentTarget, i = e.composedPath()[0], a = i === t || ((s = i == null ? void 0 : i.classList) == null ? void 0 : s.contains("artboard")) === !0;
        if (e.button === 1 || e.button === 0 && (this._spaceHeld || a)) {
          e.preventDefault(), e.stopPropagation();
          try {
            t.setPointerCapture(e.pointerId);
          } catch {
          }
          qe(this, jt, {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            startOffset: { ...this._offset }
          }), this._panning = !0;
        }
      }
    }), W(this, pn, (e) => {
      e.button === 1 && e.preventDefault();
    }), W(this, go, (e) => {
      e.key !== " " || !D(this, aa) || Ju(e) || (e.preventDefault(), !e.repeat && (this._spaceHeld = !0));
    }), W(this, vo, (e) => {
      e.key !== " " || !this._spaceHeld || (e.preventDefault(), this._spaceHeld = !1);
    }), W(this, bo, () => {
      this._spaceHeld = !1;
    }), W(this, hn, (e) => {
      var t;
      (t = e.dataTransfer) != null && t.types.includes("application/x-di-palette-item") && (e.preventDefault(), e.dataTransfer.dropEffect = "copy", this._dropTarget = !0);
    }), W(this, mn, () => {
      this._dropTarget = !1;
    }), W(this, yn, (e) => {
      var a;
      this._dropTarget = !1;
      const t = (a = e.dataTransfer) == null ? void 0 : a.getData("application/x-di-palette-item");
      if (!t) return;
      e.preventDefault();
      const i = P(this, O, wr).call(this, e.clientX, e.clientY);
      this.dispatchEvent(
        new CustomEvent("di-palette-drop", {
          bubbles: !0,
          composed: !0,
          detail: { payload: JSON.parse(t), x: i.x, y: i.y, targetKey: P(this, O, kd).call(this, e) }
        })
      );
    }), W(this, fn, (e) => {
      if (e.preventDefault(), !e.ctrlKey && !e.metaKey) {
        const i = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? Zg : 1;
        let a = e.deltaX * i, o = e.deltaY * i;
        e.shiftKey && a === 0 && ([a, o] = [o, 0]), P(this, O, dn).call(this, this._offset.x - a, this._offset.y - o);
        return;
      }
      const t = this.scale * (e.deltaY < 0 ? 1.1 : 1 / 1.1);
      this.dispatchEvent(new CustomEvent("di-zoom-change", { bubbles: !0, composed: !0, detail: { zoom: t } }));
    }), W(this, gn, () => {
      var e;
      (e = this.template) != null && e.layers.some((t) => Qc(t.position)) && this.requestUpdate();
    }), W(this, vn, (e) => {
      e.target === e.currentTarget && this.dispatchEvent(new CustomEvent("di-layer-select", { bubbles: !0, composed: !0, detail: { key: void 0 } }));
    });
  }
  get scale() {
    return this.zoom ?? this._fitScale;
  }
  connectedCallback() {
    super.connectedCallback(), qe(this, oa, new ResizeObserver(() => P(this, O, rn).call(this))), D(this, oa).observe(this), window.addEventListener("pointermove", D(this, fo)), window.addEventListener("pointerup", D(this, yi)), window.addEventListener("pointercancel", D(this, yi)), window.addEventListener("keydown", D(this, go)), window.addEventListener("keyup", D(this, vo)), window.addEventListener("blur", D(this, bo));
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = D(this, oa)) == null || e.disconnect(), window.removeEventListener("pointermove", D(this, fo)), window.removeEventListener("pointerup", D(this, yi)), window.removeEventListener("pointercancel", D(this, yi)), window.removeEventListener("keydown", D(this, go)), window.removeEventListener("keyup", D(this, vo)), window.removeEventListener("blur", D(this, bo));
  }
  willUpdate(e) {
    if (!e.has("zoom") && !e.has("_fitScale")) return;
    if (e.has("zoom") && this.zoom === void 0) {
      this._offset = { x: 0, y: 0 };
      return;
    }
    const t = e.has("zoom") ? e.get("zoom") : this.zoom, i = e.has("_fitScale") ? e.get("_fitScale") : this._fitScale, a = t ?? i;
    if (!a || a === this.scale) return;
    const o = this.scale / a;
    this._offset = { x: this._offset.x * o, y: this._offset.y * o };
  }
  /** Puts the canvas back in the middle of the view, for Fit when it is already at fit. */
  recentre() {
    this._offset = { x: 0, y: 0 };
  }
  updated(e) {
    P(this, O, rn).call(this), e.has("zoom") && P(this, O, _r).call(this);
  }
  /**
   * Where a layer ends up once any tracked axis is resolved, as of the last render. The inspector
   * uses this to bake a position in when a link is removed, and the design view when nudging
   * or deleting.
   */
  resolvedPositionOf(e) {
    var t;
    return (t = D(this, Et).get(e)) == null ? void 0 : t.position;
  }
  // ------------------------------------------------------------------ rendering
  render() {
    if (!this.template) return h;
    const e = this.template.canvas, t = e.width * this.scale, i = e.height * this.scale, a = new Map(this.serverBounds.map((s) => [s.key, s]));
    P(this, O, vd).call(this);
    const o = this.showRulers ? Sd : 0;
    return qe(this, xa, this._offset), r`
      <div
        class=${Fn({
      viewport: !0,
      "drop-target": this._dropTarget,
      "pan-ready": this._spaceHeld,
      panning: this._panning
    })}
        @pointerdown=${D(this, un)}
        @mousedown=${D(this, pn)}
        @pointerenter=${() => {
      qe(this, aa, !0);
    }}
        @pointerleave=${() => {
      qe(this, aa, !1);
    }}
        @wheel=${D(this, fn)}
        @dragover=${D(this, hn)}
        @dragleave=${D(this, mn)}
        @drop=${D(this, yn)}
        @di-layer-drag-start=${D(this, cn)}
        @di-layer-box-resize=${D(this, gn)}>
        <div
          class="artboard"
          style=${V({
      width: `${t + o}px`,
      height: `${i + o}px`,
      "--di-gutter": `${o}px`,
      transform: `translate(${this._offset.x}px, ${this._offset.y}px)`
    })}>
          ${this.showRulers ? r`<di-rulers
                .canvasWidth=${e.width}
                .canvasHeight=${e.height}
                .scale=${this.scale}
                .pointer=${this._pointer}>
              </di-rulers>` : h}

          <div
            class="stage"
            style=${V({
      background: e.backgroundGradient ? dr(e.backgroundGradient) : e.background
    })}
            @pointerdown=${D(this, vn)}
            @pointerleave=${() => {
      this._pointer = void 0;
    }}>
            ${this.baseImageUrl ? r`<img
                  class="base"
                  src=${this.baseImageUrl}
                  alt=""
                  style=${V({ objectFit: e.baseImageFit === "stretch" ? "fill" : e.baseImageFit })} />` : h}

            ${re(
      this.template.layers,
      (s) => s.key,
      (s) => {
        var n, l;
        return r`
                <di-layer-box
                  data-key=${s.key}
                  .layer=${s}
                  .scale=${this.scale}
                  .selected=${s.key === this.selectedLayerKey}
                  .measured=${a.get(s.key)}
                  .showMeasured=${this.showMeasured}
                  .resolvedText=${((n = a.get(s.key)) == null ? void 0 : n.resolvedText) ?? void 0}
                  .resolvedPosition=${(l = D(this, Et).get(s.key)) == null ? void 0 : l.position}>
                </di-layer-box>
              `;
      }
    )}

            ${this.showSafeArea ? P(this, O, Dd).call(this) : h}

            <di-guides .guides=${this._guides} .scale=${this.scale}></di-guides>
          </div>
        </div>
      </div>
    `;
  }
};
Bt = /* @__PURE__ */ new WeakMap();
jt = /* @__PURE__ */ new WeakMap();
aa = /* @__PURE__ */ new WeakMap();
xa = /* @__PURE__ */ new WeakMap();
oa = /* @__PURE__ */ new WeakMap();
Et = /* @__PURE__ */ new WeakMap();
O = /* @__PURE__ */ new WeakSet();
_r = function() {
  this.dispatchEvent(
    new CustomEvent("di-scale-change", { bubbles: !0, composed: !0, detail: { scale: this.scale } })
  );
};
rn = function() {
  if (!this.template) return;
  const e = 48 + (this.showRulers ? Sd : 0) + Gg, t = {
    width: Math.max(1, this.clientWidth - e),
    height: Math.max(1, this.clientHeight - e)
  }, i = Math.min(
    t.width / this.template.canvas.width,
    t.height / this.template.canvas.height,
    // Never scale a small canvas up past 1:1 by default - it would look soft for no reason.
    1
  );
  Math.abs(i - this._fitScale) > 1e-3 && (this._fitScale = i, P(this, O, _r).call(this));
};
wr = function(e, t) {
  const i = P(this, O, ps).call(this, e, t);
  return { x: Math.round(i.x), y: Math.round(i.y) };
};
ps = function(e, t) {
  const i = this.renderRoot.querySelector(".stage");
  if (!i) return { x: 0, y: 0 };
  const a = i.getBoundingClientRect();
  return { x: (e - a.left) / this.scale, y: (t - a.top) / this.scale };
};
$r = function(e) {
  const t = D(this, Et).get(e.key);
  if (t) return t.box;
  const i = P(this, O, xr).call(this, e), a = ls(e.position, i.width, i.height);
  return { x: a.x, y: a.y, ...i };
};
ln = function(e) {
  const t = D(this, Et).get(e.key);
  return t ? t.extent : Zc(P(this, O, $r).call(this, e), e.position.x, e.position.y, e.rotation ?? 0);
};
gd = function(e) {
  var t;
  return ((t = D(this, Et).get(e.key)) == null ? void 0 : t.position) ?? e.position;
};
vd = function() {
  const e = new Map(this.serverBounds.map((i) => [i.key, i])), t = this.serverBounds.length > 0;
  qe(this, Et, Fm(
    this.template.layers,
    (i) => P(this, O, xr).call(this, i, e.get(i.key)),
    (i) => !i.isVisible || t && !e.has(i.key)
  ));
};
xr = function(e, t) {
  const i = this.renderRoot.querySelector(`di-layer-box[data-key="${e.key}"]`), a = (e.type === "badges" || e.type === "text") && (t != null && t.width) ? t.width : void 0;
  return {
    width: e.size.width ?? a ?? P(this, O, bd).call(this, e, i),
    height: e.size.height ?? (t == null ? void 0 : t.height) ?? P(this, O, _d).call(this, e, i)
  };
};
bd = function(e, t) {
  var a;
  const i = (a = t == null ? void 0 : t.querySelector(".box")) == null ? void 0 : a.offsetWidth;
  return i ? i / this.scale : e.type === "text" ? 600 : 240;
};
_d = function(e, t) {
  var a;
  const i = (a = t == null ? void 0 : t.querySelector(".box")) == null ? void 0 : a.offsetHeight;
  return i ? i / this.scale : e.type === "text" ? 80 : 135;
};
cn = /* @__PURE__ */ new WeakMap();
fo = /* @__PURE__ */ new WeakMap();
wd = function(e, t, i, a, o, s, n, l) {
  const p = t.startRotation, y = t.startPosition, S = Em(a, o, 0, 0, p);
  let E = P(this, O, Tr).call(this, t.startBox, i, S.x, S.y, s);
  n && (E = { ...E, x: t.startBox.x, width: i.includes("w") ? t.startBox.width : E.width }), l && (E = { ...E, y: t.startBox.y, height: i.includes("n") ? t.startBox.height : E.height });
  const z = Math.max(1, Math.round(E.width)), Fe = Math.max(1, Math.round(E.height)), he = Un(E.x, E.y, z, Fe, y.anchor), $e = fi(he.x, he.y, y.x, y.y, p), Rt = {
    ...e.position,
    x: n ? e.position.x : Math.round($e.x),
    y: l ? e.position.y : Math.round($e.y)
  };
  this._guides = [], this.dispatchEvent(
    new CustomEvent("di-layer-change", {
      bubbles: !0,
      composed: !0,
      detail: { key: e.key, patch: { position: Rt, size: { width: z, height: Fe } } }
    })
  );
};
$d = function(e, t, i) {
  const a = t.startPosition, o = P(this, O, ps).call(this, i.clientX, i.clientY), n = (Math.atan2(o.y - a.y, o.x - a.x) - t.startAngle) * 180 / Math.PI, l = t.startRotation + n, p = i.shiftKey ? Xg : Jg, y = Jc(Math.round(l / p) * p);
  this._guides = [], y !== (e.rotation ?? 0) && this.dispatchEvent(
    new CustomEvent("di-layer-change", {
      bubbles: !0,
      composed: !0,
      detail: { key: e.key, patch: { rotation: y } }
    })
  );
};
yi = /* @__PURE__ */ new WeakMap();
Tr = function(e, t, i, a, o) {
  let { x: s, y: n, width: l, height: p } = e;
  if (t.includes("w") && (s = e.x + i, l = e.width - i), t.includes("e") && (l = e.width + i), t.includes("n") && (n = e.y + a, p = e.height - a), t.includes("s") && (p = e.height + a), o && e.width > 0 && e.height > 0) {
    const y = e.width / e.height;
    Math.abs(l - e.width) >= Math.abs(p - e.height) ? p = l / y : l = p * y, t.includes("n") && (n = e.y + e.height - p), t.includes("w") && (s = e.x + e.width - l);
  }
  return { x: s, y: n, width: Math.max(4, l), height: Math.max(4, p) };
};
xd = function(e, t) {
  var s, n, l;
  const i = (s = this.template) == null ? void 0 : s.canvas, a = i ? P(this, O, wr).call(this, e, t) : void 0, o = i && a && a.x >= 0 && a.y >= 0 && a.x <= i.width && a.y <= i.height ? a : void 0;
  (o == null ? void 0 : o.x) === ((n = this._pointer) == null ? void 0 : n.x) && (o == null ? void 0 : o.y) === ((l = this._pointer) == null ? void 0 : l.y) || (this._pointer = o);
};
Td = function() {
  return this.renderRoot.querySelector(".viewport");
};
un = /* @__PURE__ */ new WeakMap();
dn = function(e, t) {
  var o, s;
  const i = (o = P(this, O, Td).call(this)) == null ? void 0 : o.getBoundingClientRect(), a = (s = this.renderRoot.querySelector(".artboard")) == null ? void 0 : s.getBoundingClientRect();
  if (i && a) {
    const n = a.left - D(this, xa).x, l = a.top - D(this, xa).y, p = Math.min(dc, a.width), y = Math.min(dc, a.height);
    e = Math.min(Math.max(e, i.left + p - (n + a.width)), i.right - p - n), t = Math.min(Math.max(t, i.top + y - (l + a.height)), i.bottom - y - l);
  }
  e === this._offset.x && t === this._offset.y || (this._offset = { x: e, y: t });
};
pn = /* @__PURE__ */ new WeakMap();
go = /* @__PURE__ */ new WeakMap();
vo = /* @__PURE__ */ new WeakMap();
bo = /* @__PURE__ */ new WeakMap();
hn = /* @__PURE__ */ new WeakMap();
mn = /* @__PURE__ */ new WeakMap();
yn = /* @__PURE__ */ new WeakMap();
kd = function(e) {
  const t = e.composedPath().find(
    (i) => i.tagName === "DI-LAYER-BOX"
  );
  return t == null ? void 0 : t.dataset.key;
};
fn = /* @__PURE__ */ new WeakMap();
gn = /* @__PURE__ */ new WeakMap();
vn = /* @__PURE__ */ new WeakMap();
Dd = function() {
  const e = this.template.canvas, t = e.width / 1.91, i = Math.max(0, (e.height - t) / 2) * this.scale;
  return r`<div class="safe-area" style=${V({ top: `${i}px`, bottom: `${i}px` })}></div>`;
};
q.styles = M`
    :host {
      display: block;
      height: 100%;
      overflow: hidden;
    }

    .viewport {
      width: 100%;
      height: 100%;
      /* Not a scroll container at all: the view moves by the artboard's translate, so there are
         no scrollbars to flicker and no edge a pan stops at. Clip rather than hidden, so nothing
         (a focused layer box, say) can scroll it behind the translate's back either. */
      overflow: clip;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      box-sizing: border-box;
      /* The bare checkerboard is a handle for the view. */
      cursor: grab;
      ${hr}
    }

    .viewport.drop-target {
      outline: 2px dashed var(--uui-color-focus);
      outline-offset: -8px;
    }

    .viewport.pan-ready,
    .viewport.pan-ready * {
      cursor: grab;
    }

    .viewport.panning,
    .viewport.panning * {
      cursor: grabbing;
    }

    /* Layer boxes set their own cursors inside their shadow roots, which no rule here can reach -
       so while Space is held they stop taking the pointer and the stage's grab shows through. */
    .viewport.pan-ready .stage > *,
    .viewport.panning .stage > * {
      pointer-events: none;
    }

    .artboard {
      position: relative;
      flex: 0 0 auto;
    }

    .stage {
      cursor: default;
      position: absolute;
      top: var(--di-gutter, 0px);
      left: var(--di-gutter, 0px);
      right: 0;
      bottom: 0;
      overflow: hidden;
      /* The shadow belongs to the artboard proper, not to the ruler gutter. */
      box-shadow: var(--uui-shadow-depth-5, 0 20px 40px rgba(0, 0, 0, 0.45));
    }

    .base {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }

    .safe-area {
      position: absolute;
      left: 0;
      right: 0;
      border-top: 1px dashed rgba(255, 255, 255, 0.35);
      border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
      pointer-events: none;
      z-index: 20;
    }
  `;
Q([
  f({ type: Object })
], q.prototype, "template", 2);
Q([
  f({ type: String })
], q.prototype, "selectedLayerKey", 2);
Q([
  f({ type: Object })
], q.prototype, "baseImageUrl", 2);
Q([
  f({ type: Array })
], q.prototype, "serverBounds", 2);
Q([
  f({ type: Boolean })
], q.prototype, "showMeasured", 2);
Q([
  f({ type: Boolean })
], q.prototype, "snapEnabled", 2);
Q([
  f({ type: Boolean })
], q.prototype, "showRulers", 2);
Q([
  f({ type: Boolean })
], q.prototype, "showSafeArea", 2);
Q([
  f({ type: Number })
], q.prototype, "zoom", 2);
Q([
  m()
], q.prototype, "_fitScale", 2);
Q([
  m()
], q.prototype, "_guides", 2);
Q([
  m()
], q.prototype, "_pointer", 2);
Q([
  m()
], q.prototype, "_dropTarget", 2);
Q([
  m()
], q.prototype, "_spaceHeld", 2);
Q([
  m()
], q.prototype, "_panning", 2);
Q([
  m()
], q.prototype, "_offset", 2);
q = Q([
  F("di-designer-canvas")
], q);
var Qg = Object.defineProperty, ev = Object.getOwnPropertyDescriptor, Ed = (e) => {
  throw TypeError(e);
}, hs = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? ev(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Qg(t, i, o), o;
}, Id = (e, t, i) => t.has(e) || Ed("Cannot " + i), tv = (e, t, i) => (Id(e, t, "read from private field"), i ? i.call(e) : t.get(e)), iv = (e, t, i) => t.has(e) ? Ed("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), de = (e, t, i) => (Id(e, t, "access private method"), i), Z, Cd, kr, Dr, bn, Od, Ad, Fd, Pd, pa;
const pc = {
  text: "icon-font",
  richtext: "icon-article",
  date: "icon-calendar",
  media: "icon-picture",
  content: "icon-documents",
  list: "icon-tags",
  boolean: "icon-checkbox",
  number: "icon-calculator",
  readingTime: "icon-time",
  other: "icon-block"
};
let ji = class extends R {
  constructor() {
    super(...arguments), iv(this, Z), this.properties = [], this.collapsed = !1, this._search = "";
  }
  render() {
    if (this.collapsed)
      return r`
        <div class="rail">
          <uui-button compact look="secondary" label="Expand the elements panel" @click=${de(this, Z, bn)}>
            <uui-icon name="icon-navigation-right"></uui-icon>
          </uui-button>
        </div>
      `;
    const e = av(tv(this, Z, Cd));
    return r`
      <div class="palette">
        <div class="top">
          <uui-input
            type="search"
            label="Search properties"
            placeholder="Search"
            .value=${this._search}
            @input=${(t) => {
      this._search = t.target.value;
    }}>
          </uui-input>
          <uui-button compact look="secondary" label="Collapse the elements panel" @click=${de(this, Z, bn)}>
            <uui-icon name="icon-navigation-left"></uui-icon>
          </uui-button>
        </div>

        ${de(this, Z, Ad).call(this)}

        ${this.properties.length === 0 ? r`<p class="empty">Pick one or more document types in Settings to see their properties here.</p>` : re(
      [...e.entries()],
      ([t]) => t,
      ([t, i]) => de(this, Z, Od).call(this, t, i)
    )}
      </div>
    `;
  }
};
Z = /* @__PURE__ */ new WeakSet();
Cd = function() {
  const e = this._search.trim().toLowerCase();
  return e ? this.properties.filter(
    (t) => t.name.toLowerCase().includes(e) || t.alias.toLowerCase().includes(e)
  ) : this.properties;
};
kr = function(e) {
  this.dispatchEvent(new CustomEvent("di-palette-add", { bubbles: !0, composed: !0, detail: { payload: e } }));
};
Dr = function(e, t) {
  var i;
  (i = e.dataTransfer) == null || i.setData("application/x-di-palette-item", JSON.stringify(t)), e.dataTransfer && (e.dataTransfer.effectAllowed = "copy");
};
bn = function() {
  this.dispatchEvent(
    new CustomEvent("di-palette-toggle", { bubbles: !0, composed: !0, detail: { collapsed: !this.collapsed } })
  );
};
Od = function(e, t) {
  return r`
      <div class="group">
        <h5>${e}</h5>
        ${re(
    t,
    (i) => i.alias,
    (i) => de(this, Z, pa).call(
      this,
      i.name,
      pc[i.classification] ?? pc.other,
      i.classification,
      { kind: "property", property: i },
      // A Yes/No chip does not add a layer, so the button must not claim it does.
      i.classification === "boolean" ? `Use ${i.name} as a show/hide condition` : void 0
    )
  )}
      </div>
    `;
};
Ad = function() {
  return r`
      <div class="group">
        <h5>Elements</h5>
        ${de(this, Z, pa).call(this, "Text", "icon-font", "text", { kind: "static", layerType: "text" })}
        ${de(this, Z, pa).call(this, "Image", "icon-picture", "media", { kind: "static", layerType: "image" })}
        ${de(this, Z, pa).call(this, "Badge row", "icon-tags", "list", { kind: "static", layerType: "badges" })}
        ${de(this, Z, Fd).call(this)}
      </div>
    `;
};
Fd = function() {
  const e = { kind: "static", layerType: "rect", preset: "rectangle" };
  return r`
      <div
        class="chip other shape"
        draggable="true"
        title="Shape"
        @dragstart=${(t) => de(this, Z, Dr).call(this, t, e)}>
        <uui-icon name="icon-shape-circle"></uui-icon>
        <button type="button" class="label chip-open" popovertarget="shape-menu" aria-label="Choose a shape">
          Shape
        </button>
        <uui-button compact look="secondary" label="Add a shape" popovertarget="shape-menu">
          <uui-icon name="icon-add"></uui-icon>
        </uui-button>
      </div>
      <uui-popover-container id="shape-menu" placement="bottom-end">
        <div class="menu">
          <uui-menu-item label="Add shape" class="menu-heading" disabled></uui-menu-item>
          ${bm.map((t) => r`
            <uui-menu-item
              label=${ga[t].label}
              data-preset=${t}
              @click-label=${() => de(this, Z, Pd).call(this, t)}>
              <uui-icon slot="icon" name=${ga[t].icon}></uui-icon>
            </uui-menu-item>
          `)}
        </div>
      </uui-popover-container>
    `;
};
Pd = function(e) {
  var t, i, a;
  (a = (i = (t = this.shadowRoot) == null ? void 0 : t.querySelector("#shape-menu")) == null ? void 0 : i.hidePopover) == null || a.call(i), de(this, Z, kr).call(this, { kind: "static", layerType: "rect", preset: e });
};
pa = function(e, t, i, a, o) {
  const s = o ?? e;
  return r`
      <div
        class="chip ${i}"
        draggable="true"
        title=${s}
        @dragstart=${(n) => de(this, Z, Dr).call(this, n, a)}>
        <uui-icon name=${t}></uui-icon>
        <span class="label" title=${s}>${e}</span>
        <uui-button
          compact
          look="secondary"
          label=${o ?? `Add ${e} to the canvas`}
          @click=${() => de(this, Z, kr).call(this, a)}>
          <uui-icon name="icon-add"></uui-icon>
        </uui-button>
      </div>
    `;
};
ji.styles = M`
    :host {
      display: block;
      height: 100%;
      overflow: auto;
      border-right: 1px solid var(--uui-color-border);
      background: var(--uui-color-surface);
    }

    :host([collapsed]) {
      overflow: hidden;
    }

    .palette {
      padding: var(--uui-size-space-3);
      display: grid;
      gap: var(--uui-size-space-4);
    }

    .top {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-2);
    }

    .top uui-input {
      flex: 1 1 auto;
      min-width: 0;
    }

    .rail {
      display: flex;
      justify-content: center;
      padding: var(--uui-size-space-2) 0;
    }

    .group h5 {
      margin: 0 0 var(--uui-size-space-2);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--uui-color-text-alt);
    }

    .chip {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-2);
      padding: var(--uui-size-space-2);
      margin-bottom: var(--uui-size-space-1);
      border: 1px solid var(--uui-color-border);
      border-left: 3px solid var(--uui-color-border);
      border-radius: var(--uui-border-radius);
      background: var(--uui-color-surface);
      cursor: grab;
      font-size: 13px;
    }

    .chip:active {
      cursor: grabbing;
    }

    .chip .label {
      flex: 1 1 auto;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* The left border encodes the classification, which is also what decides the layer type a
       drop creates - so the colour is a hint about what will happen, not decoration. */
    .chip.text,
    .chip.richtext {
      border-left-color: var(--uui-color-focus);
    }
    .chip.media {
      border-left-color: var(--uui-color-positive);
    }
    .chip.date {
      border-left-color: var(--uui-color-warning);
    }
    .chip.content,
    .chip.list {
      border-left-color: var(--uui-color-danger);
    }
    /* A Yes/No property is the one chip that does not add a layer at all - it sets a layer's
       visibility condition - so it gets a colour of its own, and a dashed border to say the
       drop needs a target. */
    .chip.boolean {
      border-left-color: var(--uui-color-selected);
      border-left-style: dashed;
    }

    /* The Shape chip's name opens the menu too, so it is a real button - reset to read as the
       label it replaces. */
    .chip-open {
      border: 0;
      background: none;
      padding: 0;
      font: inherit;
      color: inherit;
      text-align: left;
      cursor: pointer;
    }

    .menu {
      min-width: 200px;
      padding: var(--uui-size-space-2) 0;
      background: var(--uui-color-surface);
      border-radius: var(--uui-border-radius);
      box-shadow: var(--uui-shadow-depth-3);
    }

    .menu-heading {
      --uui-menu-item-color-disabled: var(--uui-color-text-alt);
    }

    .empty {
      margin: 0;
      color: var(--uui-color-text-alt);
      font-size: 13px;
    }
  `;
hs([
  f({ type: Array })
], ji.prototype, "properties", 2);
hs([
  f({ type: Boolean, reflect: !0 })
], ji.prototype, "collapsed", 2);
hs([
  m()
], ji.prototype, "_search", 2);
ji = hs([
  F("di-property-palette")
], ji);
function av(e) {
  const t = /* @__PURE__ */ new Map();
  for (const a of e) {
    const o = a.group || "Other", s = t.get(o) ?? [];
    s.push(a), t.set(o, s);
  }
  const i = /* @__PURE__ */ new Map();
  t.has("Node") && i.set("Node", t.get("Node"));
  for (const [a, o] of t)
    a !== "Node" && i.set(a, o);
  return i;
}
function ov(e) {
  return e.backgroundGradient ? "gradient" : sv(e.background) ? "transparent" : "colour";
}
function sv(e) {
  if (!e || e.trim() === "") return !0;
  const t = e.trim().replace(/^#/, "");
  return t.length === 8 && t.slice(6).toUpperCase() === "00";
}
function nv(e, t) {
  const i = (e ?? "").trim().replace(/^#/, ""), a = i.length === 3 ? [...i].map((o) => o + o).join("") : i.length === 6 || i.length === 8 ? i.slice(0, 6) : "000000";
  return t === "FF" ? `#${a.toUpperCase()}` : `#${a.toUpperCase()}00`;
}
var rv = Object.defineProperty, lv = Object.getOwnPropertyDescriptor, Rd = (e) => {
  throw TypeError(e);
}, Sr = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? lv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && rv(t, i, o), o;
}, cv = (e, t, i) => t.has(e) || Rd("Cannot " + i), uv = (e, t, i) => t.has(e) ? Rd("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), hc = (e, t, i) => (cv(e, t, "access private method"), i), _o, _n;
let Ta = class extends R {
  constructor() {
    super(...arguments), uv(this, _o), this.value = "#FFFFFF", this.label = "Colour";
  }
  /**
   * The picker's swatch, and the value as text beside it: the compact picker shows only a swatch,
   * and a colour someone has been handed by a brand guide is typed, not dragged to.
   */
  render() {
    return r`
      <div class="colour">
        <uui-color-picker
          label=${this.label}
          format="hex"
          opacity
          uppercase
          .value=${this.value}
          @change=${hc(this, _o, _n)}></uui-color-picker>
        <uui-input
          label="${this.label} (hex)"
          spellcheck="false"
          .value=${this.value}
          @change=${hc(this, _o, _n)}></uui-input>
      </div>
    `;
  }
};
_o = /* @__PURE__ */ new WeakSet();
_n = function(e) {
  e.stopPropagation();
  const t = mc(e.target.value);
  !t || t === mc(this.value) || (this.value = t, this.dispatchEvent(new CustomEvent("change", { bubbles: !0, composed: !0, detail: { value: t } })));
};
Ta.styles = M`
    :host {
      display: block;
      min-width: 0;
    }

    .colour {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-2);
      min-width: 0;
    }

    /* The picker's host is 100% wide by default, which leaves the hex field no room. */
    uui-color-picker {
      flex: 0 0 auto;
      width: auto;
    }

    uui-input {
      flex: 1 1 auto;
      min-width: 0;
    }
  `;
Sr([
  f({ type: String })
], Ta.prototype, "value", 2);
Sr([
  f({ type: String })
], Ta.prototype, "label", 2);
Ta = Sr([
  F("di-colour-input")
], Ta);
function mc(e) {
  const t = (e ?? "").trim(), i = t.replace(/^#/, "");
  if (!/^[0-9a-f]+$/i.test(i) || ![3, 4, 6, 8].includes(i.length)) return t;
  const o = (i.length <= 4 ? [...i].map((s) => s + s).join("") : i).toUpperCase();
  return o.length === 8 && o.endsWith("FF") ? `#${o.slice(0, 6)}` : `#${o}`;
}
var dv = Object.defineProperty, pv = Object.getOwnPropertyDescriptor, Md = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? pv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && dv(t, i, o), o;
};
const yc = {
  topLeft: "Top left",
  topCentre: "Top centre",
  topRight: "Top right",
  middleLeft: "Middle left",
  middleCentre: "Middle centre",
  middleRight: "Middle right",
  bottomLeft: "Bottom left",
  bottomCentre: "Bottom centre",
  bottomRight: "Bottom right"
};
let Go = class extends R {
  constructor() {
    super(...arguments), this.value = "topLeft";
  }
  render() {
    return r`
      <div class="grid" role="radiogroup" aria-label="Anchor point">
        ${re(
      Xc,
      (e) => e,
      (e) => r`
            <button
              type="button"
              role="radio"
              class=${e === this.value ? "cell active" : "cell"}
              aria-checked=${e === this.value}
              aria-label=${yc[e]}
              title=${yc[e]}
              @click=${() => this.dispatchEvent(
        new CustomEvent("change", { bubbles: !0, composed: !0, detail: { value: e } })
      )}>
            </button>
          `
    )}
      </div>
    `;
  }
};
Go.styles = M`
    :host {
      display: inline-block;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(3, 20px);
      grid-template-rows: repeat(3, 20px);
      gap: 2px;
    }

    .cell {
      border: 1px solid var(--uui-color-border);
      border-radius: 2px;
      background: var(--uui-color-surface);
      cursor: pointer;
      padding: 0;
    }

    .cell:hover {
      border-color: var(--uui-color-focus);
    }

    .cell.active {
      background: var(--uui-color-focus);
      border-color: var(--uui-color-focus);
    }

    .cell:focus-visible {
      outline: 2px solid var(--uui-color-focus);
      outline-offset: 1px;
    }
  `;
Md([
  f({ type: String })
], Go.prototype, "value", 2);
Go = Md([
  F("di-anchor-picker")
], Go);
var hv = Object.defineProperty, mv = Object.getOwnPropertyDescriptor, Ld = (e) => {
  throw TypeError(e);
}, ct = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? mv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && hv(t, i, o), o;
}, yv = (e, t, i) => t.has(e) || Ld("Cannot " + i), fv = (e, t, i) => t.has(e) ? Ld("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), gv = (e, t, i) => (yv(e, t, "access private method"), i), wn, zd;
let Ce = class extends R {
  constructor() {
    super(...arguments), fv(this, wn), this.label = "", this.suffix = "px", this.step = 1, this.compact = !1, this.placeholder = "Auto";
  }
  render() {
    const e = r`
      <span class="input" slot="editor">
        <input
          type="number"
          aria-label=${this.label}
          .value=${this.value === null || this.value === void 0 ? "" : String(this.value)}
          placeholder=${this.placeholder}
          step=${this.step}
          min=${this.min ?? h}
          max=${this.max ?? h}
          @change=${gv(this, wn, zd)} />
        ${this.suffix ? r`<span class="suffix">${this.suffix}</span>` : h}
      </span>
    `;
    return !this.label || this.compact ? e : r`<umb-property-layout orientation="vertical" label=${this.label}>${e}</umb-property-layout>`;
  }
};
wn = /* @__PURE__ */ new WeakSet();
zd = function(e) {
  const t = e.target, i = t.value, a = _g(i, this.min, this.max);
  if (a === void 0) {
    t.value = this.value === null || this.value === void 0 ? "" : String(this.value);
    return;
  }
  const o = a === null ? "" : String(a);
  o !== i && (t.value = o), this.dispatchEvent(new CustomEvent("change", { bubbles: !0, composed: !0, detail: { value: a } }));
};
Ce.styles = M`
    :host {
      display: block;
    }

    /* Core's layout pads for a full-width workspace; the inspector's fields use this. */
    umb-property-layout {
      padding: var(--uui-size-space-3) 0;
    }

    :host([compact]) .input {
      box-sizing: border-box;
      height: 100%;
      border-radius: var(--di-number-field-border-radius, var(--uui-border-radius));
    }

    :host([compact]) input {
      min-height: 0;
      height: 100%;
      padding: 0 2px 0 var(--uui-size-space-2, 6px);
      text-align: right;
      /* The buttons either side already step it; the spinner only crowded the number. */
      appearance: textfield;
      -moz-appearance: textfield;
    }

    :host([compact]) input::-webkit-inner-spin-button,
    :host([compact]) input::-webkit-outer-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }

    :host([compact]) .suffix {
      padding-right: var(--uui-size-space-2, 6px);
    }

    .input {
      display: flex;
      align-items: center;
      border: 1px solid var(--uui-color-border);
      border-radius: var(--uui-border-radius);
      background: var(--uui-color-surface);
    }

    input {
      flex: 1 1 auto;
      width: 100%;
      min-width: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      /* The height of a uui-input or uui-select beside it. */
      min-height: calc(var(--uui-size-11, 36px) - 2px);
      padding: 0 var(--uui-size-space-3, 9px);
      font-variant-numeric: tabular-nums;
    }

    input:focus {
      outline: none;
    }

    .input:focus-within {
      border-color: var(--uui-color-focus);
    }

    .suffix {
      padding-right: var(--uui-size-space-3, 9px);
      font-size: 11px;
      color: var(--uui-color-text-alt);
    }
  `;
ct([
  f({ type: Number })
], Ce.prototype, "value", 2);
ct([
  f({ type: String })
], Ce.prototype, "label", 2);
ct([
  f({ type: String })
], Ce.prototype, "suffix", 2);
ct([
  f({ type: Number })
], Ce.prototype, "step", 2);
ct([
  f({ type: Number })
], Ce.prototype, "min", 2);
ct([
  f({ type: Number })
], Ce.prototype, "max", 2);
ct([
  f({ type: Boolean, reflect: !0 })
], Ce.prototype, "compact", 2);
ct([
  f({ type: String })
], Ce.prototype, "placeholder", 2);
Ce = ct([
  F("di-number-field")
], Ce);
var vv = Object.defineProperty, bv = Object.getOwnPropertyDescriptor, Wd = (e) => {
  throw TypeError(e);
}, Pt = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? bv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && vv(t, i, o), o;
}, _v = (e, t, i) => t.has(e) || Wd("Cannot " + i), wv = (e, t, i) => t.has(e) ? Wd("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), d = (e, t, i) => (_v(e, t, "access private method"), i), u, w, xe, Ud, Nd, Bd, Er, jd, Kd, Vd, $n, qd, Yd, Hd, Gd, Xd, Jd, xn, Zd, Qd, Tn, ep, wo, tp, ip, Ir, Ne, Vi, ap, Cr, op;
const $v = (e, t) => {
  if (!t) return e;
  const i = Array.isArray(t) ? t : [t];
  return e.filter((a) => i.includes(a.classification));
};
let Be = class extends R {
  constructor() {
    super(...arguments), wv(this, u), this.properties = [], this.linkedProperties = {}, this.linkedCaptions = {}, this.fonts = [];
  }
  render() {
    return this.template ? r`<div class="inspector">${this.layer ? d(this, u, qd).call(this, this.layer) : d(this, u, Ud).call(this)}</div>` : h;
  }
};
u = /* @__PURE__ */ new WeakSet();
w = function(e) {
  this.layer && this.dispatchEvent(
    new CustomEvent("di-layer-change", {
      bubbles: !0,
      composed: !0,
      detail: { key: this.layer.key, patch: e }
    })
  );
};
xe = function(e) {
  this.dispatchEvent(new CustomEvent("di-canvas-change", { bubbles: !0, composed: !0, detail: { patch: e } }));
};
Ud = function() {
  const e = this.template.canvas;
  return r`
      <uui-box headline="Canvas">
        <div class="stack">
          <di-number-field
            .min=${b.width.min}
            .max=${b.width.max}
            label="Width"
            .value=${e.width}
            @change=${(t) => d(this, u, xe).call(this, { width: t.detail.value ?? 1200 })}>
          </di-number-field>
          <di-number-field
            .min=${b.height.min}
            .max=${b.height.max}
            label="Height"
            .value=${e.height}
            @change=${(t) => d(this, u, xe).call(this, { height: t.detail.value ?? 630 })}>
          </di-number-field>
        </div>

        ${d(this, u, Nd).call(this, e)}

        <umb-property-layout orientation="vertical" label="Base image">

          <div slot="editor" class="editor">
          <uui-select
            label="Base image source"
            .value=${e.baseImage.kind}
            .options=${sp(e.baseImage.kind)}
            @change=${(t) => d(this, u, xe).call(this, {
    baseImage: { ...e.baseImage, kind: t.target.value }
  })}>
          </uui-select>
        </div>

        </umb-property-layout>

        ${e.baseImage.kind === "media" ? d(this, u, Ne).call(this, "Media item", d(this, u, Ir).call(this, e.baseImage.mediaKey, (t) => d(this, u, xe).call(this, { baseImage: { ...e.baseImage, kind: "media", mediaKey: t } }))) : h}

        ${e.baseImage.kind === "path" ? r`<umb-property-layout orientation="vertical" label="Path">

              <div slot="editor" class="editor">
              <uui-input
                .value=${e.baseImage.path ?? ""}
                placeholder="/assets/og-background.png"
                @change=${(t) => d(this, u, xe).call(this, {
    baseImage: { ...e.baseImage, path: t.target.value }
  })}>
              </uui-input>
            </div>

            </umb-property-layout>` : h}

        ${e.baseImage.kind === "property" ? r`<umb-property-layout orientation="vertical" label="From property">

              <div slot="editor" class="editor">
              ${d(this, u, Vi).call(this, e.baseImage.propertyAlias ?? "", (t) => d(this, u, xe).call(this, { baseImage: { ...e.baseImage, propertyAlias: t } }), { root: ["media", "content"], tail: "media" })}
            </div>

            </umb-property-layout>` : h}

        <umb-property-layout orientation="vertical" label="Fit">

          <div slot="editor" class="editor">
          <uui-select
            .value=${e.baseImageFit}
            .options=${X(["cover", "contain", "stretch"], e.baseImageFit)}
            @change=${(t) => d(this, u, xe).call(this, { baseImageFit: t.target.value })}>
          </uui-select>
        </div>

        </umb-property-layout>

        <uui-button
          look="secondary"
          label="Set the canvas to the base image's own size"
          @click=${() => this.dispatchEvent(new CustomEvent("di-use-image-size", { bubbles: !0, composed: !0 }))}>
          Use image size
        </uui-button>
      </uui-box>

      <p class="hint">Select a layer to edit it, or drag a property from the left onto the canvas.</p>
    `;
};
Nd = function(e) {
  const t = ov(e);
  return r`
      <umb-property-layout orientation="vertical" label="Fill">

        <div slot="editor" class="editor">
        <uui-select
          .value=${t}
          .options=${X(["colour", "gradient", "transparent"], t)}
          @change=${(i) => d(this, u, Bd).call(this, e, i.target.value)}>
        </uui-select>
      </div>

      </umb-property-layout>

      ${t === "colour" ? r`<umb-property-layout orientation="vertical" label="Colour">

            <div slot="editor" class="editor">
            <di-colour-input
              label="Canvas background"
              .value=${e.background}
              @change=${(i) => d(this, u, xe).call(this, { background: i.detail.value })}>
            </di-colour-input>
          </div>

          </umb-property-layout>` : h}

      ${t === "gradient" && e.backgroundGradient ? d(this, u, Er).call(this, e.backgroundGradient, (i) => d(this, u, xe).call(this, { backgroundGradient: i })) : h}

      ${t === "transparent" ? r`<p class="hint">
            The canvas is transparent. PNG and WebP keep transparency; JPEG does not, and will flatten it.
          </p>` : h}
    `;
};
Bd = function(e, t) {
  if (t === "gradient") {
    d(this, u, xe).call(this, { backgroundGradient: e.backgroundGradient ?? Gc() });
    return;
  }
  d(this, u, xe).call(this, {
    background: nv(e.background, t === "transparent" ? "00" : "FF"),
    backgroundGradient: null
  });
};
Er = function(e, t) {
  const i = e.kind ?? "linear", a = i === "linear" || i === "reflected" || i === "angular", o = i === "radial" || i === "angular" || i === "diamond";
  return r`
      ${d(this, u, Ne).call(this, "Gradient type", r`
        <uui-select
          label="Gradient type"
          .value=${i}
          .options=${X(["linear", "radial", "angular", "diamond", "reflected"], i, xv)}
          @change=${(s) => t({ ...e, kind: s.target.value })}>
        </uui-select>
      `)}

      <div class="gradient-preview" role="img" aria-label="The gradient" style="background: ${dr(e)}"></div>

      ${a ? d(this, u, jd).call(this, e, t) : h}
      ${i === "radial" ? d(this, u, Kd).call(this, e, t) : h}
      ${o ? r`
            ${d(this, u, $n).call(this, "Centre X", e.centreX, (s) => t({ ...e, centreX: s }))}
            ${d(this, u, $n).call(this, "Centre Y", e.centreY, (s) => t({ ...e, centreY: s }))}
          ` : h}

      ${d(this, u, Vd).call(this, e, t)}
    `;
};
jd = function(e, t) {
  const i = Math.round(e.angle ?? 180) % 360, a = (o) => t({ ...e, angle: (Math.round(o) % 360 + 360) % 360 });
  return d(this, u, Ne).call(this, e.kind === "angular" ? "Start angle" : "Angle", r`
      <div class="angle">
        <uui-slider
          label="Angle"
          hide-step-values
          min="0"
          max="359"
          step="1"
          .value=${String(i)}
          @change=${(o) => a(Number(o.target.value))}>
        </uui-slider>
        <di-number-field
          label="Degrees"
          suffix="°"
          .min=${b.gradientAngle.min}
          .max=${b.gradientAngle.max}
          .value=${i}
          @change=${(o) => a(o.detail.value ?? 180)}>
        </di-number-field>
        <uui-button-group>
          ${kv.map(([o, s, n]) => r`
            <uui-button
              compact
              look=${i === s ? "primary" : "secondary"}
              label=${n}
              title=${n}
              @click=${() => a(s)}>${o}</uui-button>
          `)}
        </uui-button-group>
      </div>
    `);
};
Kd = function(e, t) {
  const i = e.shape ?? "ellipse", a = e.extent ?? "farthestCorner";
  return r`
      ${d(this, u, Ne).call(this, "Shape", r`
        <uui-select
          label="Radial shape"
          .value=${i}
          .options=${X(["ellipse", "circle"], i)}
          @change=${(o) => t({ ...e, shape: o.target.value })}>
        </uui-select>
      `)}
      ${d(this, u, Ne).call(this, "Size", r`
        <uui-select
          label="Radial size"
          .value=${a}
          .options=${X(["farthestCorner", "farthestSide", "closestCorner", "closestSide"], a, Tv)}
          @change=${(o) => t({ ...e, extent: o.target.value })}>
        </uui-select>
      `, "Where the last colour lands.")}
    `;
};
Vd = function(e, t) {
  const i = Ct(e);
  return d(this, u, Ne).call(this, "Colour stops", r`
      <div class="stops">
        ${i.map((a, o) => r`
          <div class="stop">
            <di-colour-input
              label="Stop ${o + 1} colour"
              .value=${a.colour}
              @change=${(s) => t(wa(e, i.map((n, l) => l === o ? { ...n, colour: s.detail.value } : n)))}>
            </di-colour-input>
            <div class="stop-position">
              <di-number-field
                label="Position"
                suffix="%"
                .min=${0}
                .max=${100}
                .value=${Math.round(a.position * 100)}
                @change=${(s) => t(wa(e, i.map((n, l) => l === o ? { ...n, position: (s.detail.value ?? 0) / 100 } : n)))}>
              </di-number-field>
              <uui-button
                compact
                look="secondary"
                color="danger"
                label="Remove stop ${o + 1}"
                ?disabled=${i.length <= 2}
                @click=${() => t(Ig(e, o))}>
                <uui-icon name="icon-trash"></uui-icon>
              </uui-button>
            </div>
          </div>
        `)}
        <div class="stop-actions">
          <uui-button look="secondary" label="Add stop" @click=${() => t(Eg(e))}>
            <uui-icon name="icon-add"></uui-icon> Add stop
          </uui-button>
          <uui-button look="secondary" label="Reverse the gradient" @click=${() => t(Sg(e))}>
            <uui-icon name="icon-sync"></uui-icon> Reverse
          </uui-button>
        </div>
      </div>
    `);
};
$n = function(e, t, i) {
  return r`<di-number-field
      .min=${b.gradientCentre.min * 100}
      .max=${b.gradientCentre.max * 100}
      label=${e}
      suffix="%"
      .value=${Math.round((t ?? 0.5) * 100)}
      @change=${(a) => i((a.detail.value ?? 50) / 100)}>
    </di-number-field>`;
};
qd = function(e) {
  return r`
      <div class="head">
        <uui-input
          label="Layer name"
          .value=${e.name}
          @change=${(t) => d(this, u, w).call(this, { name: t.target.value })}>
        </uui-input>
        <uui-tag look="secondary">${e.type}</uui-tag>
      </div>

      ${e.type === "text" ? d(this, u, Yd).call(this, e) : h}
      ${e.type === "text" ? d(this, u, Hd).call(this, e) : h}
      ${e.type === "image" ? d(this, u, Gd).call(this, e) : h}
      ${e.type === "badges" ? d(this, u, Xd).call(this, e) : h}
      ${e.type === "rect" ? d(this, u, Zd).call(this, e) : h}
      ${d(this, u, Qd).call(this, e)} ${d(this, u, ip).call(this, e)}
    `;
};
Yd = function(e) {
  const t = e.binding;
  return r`
      <uui-box headline="Content">
        <umb-property-layout orientation="vertical" label="Source">

          <div slot="editor" class="editor">
          <uui-select
            .value=${t.kind}
            .options=${X(
    ["property", "nodeName", "readingTime", "date", "static", "expression"],
    t.kind,
    {
      property: "A property",
      nodeName: "The page name",
      readingTime: "Reading time",
      date: "A date",
      static: "Fixed text",
      expression: "Expression"
    }
  )}
            @change=${(i) => d(this, u, w).call(this, {
    binding: { ...t, kind: i.target.value }
  })}>
          </uui-select>
        </div>

        </umb-property-layout>

        ${t.kind === "property" || t.kind === "date" || t.kind === "readingTime" ? d(this, u, Ne).call(this, "Property", d(this, u, Vi).call(this, t.propertyAlias ?? "", (i) => d(this, u, w).call(this, { binding: { ...t, propertyAlias: i } }))) : h}

        ${t.kind === "date" ? r`<umb-property-layout orientation="vertical" label="Date format">

              <div slot="editor" class="editor">
              <uui-input
                .value=${t.format ?? ""}
                placeholder="d MMMM yyyy"
                @change=${(i) => d(this, u, w).call(this, {
    binding: { ...t, format: i.target.value }
  })}>
              </uui-input>
            </div>

            </umb-property-layout>` : h}

        ${t.kind === "static" || t.kind === "expression" ? r`<umb-property-layout orientation="vertical" label="${t.kind === "static" ? "Text" : "Expression"}">

              <div slot="editor" class="editor">
              <uui-textarea
                rows="2"
                .value=${t.text ?? ""}
                @change=${(i) => d(this, u, w).call(this, {
    binding: { ...t, text: i.target.value }
  })}>
              </uui-textarea>
              ${t.kind === "expression" ? r`<small class="hint">
                    Tokens: <code>{name}</code>, <code>{readingTime}</code>, <code>{prop:alias}</code>,
                    <code>{date:alias:format}</code>
                  </small>` : h}
            </div>

            </umb-property-layout>` : h}

        <div class="stack">
          <umb-property-layout orientation="vertical" label="Prefix">

            <div slot="editor" class="editor">
            <uui-input
              .value=${e.prefix ?? ""}
              @change=${(i) => d(this, u, w).call(this, { prefix: i.target.value })}>
            </uui-input>
          </div>

          </umb-property-layout>
          <umb-property-layout orientation="vertical" label="Suffix">

            <div slot="editor" class="editor">
            <uui-input
              .value=${e.suffix ?? ""}
              @change=${(i) => d(this, u, w).call(this, { suffix: i.target.value })}>
            </uui-input>
          </div>

          </umb-property-layout>
        </div>
      </uui-box>
    `;
};
Hd = function(e) {
  const t = e.style, i = (a) => d(this, u, w).call(this, { style: { ...t, ...a } });
  return r`
      <uui-box headline="Typography">
        <umb-property-layout orientation="vertical" label="Font">

          <div slot="editor" class="editor">
          <uui-select
            .value=${t.fontKey}
            .options=${d(this, u, Cr).call(this, t.fontKey)}
            @change=${(a) => i({ fontKey: a.target.value })}>
          </uui-select>
        </div>

        </umb-property-layout>

        ${d(this, u, op).call(this, t.fontKey, t.styleName ?? "", (a, o, s) => i({ styleName: a || null, fontSize: o ?? t.fontSize, fontStyle: s ?? t.fontStyle }))}

        <div class="stack">
          <di-number-field
            .min=${b.fontSize.min}
            .max=${b.fontSize.max}
            label="Size"
            .value=${t.fontSize}
            @change=${(a) => i({ fontSize: a.detail.value ?? t.fontSize })}>
          </di-number-field>
          <umb-property-layout orientation="vertical" label="Weight">

            <div slot="editor" class="editor">
            <uui-select
              .value=${t.fontStyle}
              .options=${X(["Regular", "Bold", "Italic", "BoldItalic"], t.fontStyle)}
              @change=${(a) => i({ fontStyle: a.target.value })}>
            </uui-select>
          </div>

          </umb-property-layout>
        </div>

        <umb-property-layout orientation="vertical" label="Colour">

          <div slot="editor" class="editor">
          <di-colour-input
            label="Text colour"
            .value=${t.colour}
            @change=${(a) => i({ colour: a.detail.value })}>
          </di-colour-input>
        </div>

        </umb-property-layout>

        <umb-property-layout orientation="vertical" label="Align inside the box">

          <div slot="editor" class="editor">
          <uui-select
            .value=${t.textAlign}
            .options=${X(["left", "centre", "right"], t.textAlign)}
            @change=${(a) => i({ textAlign: a.target.value })}>
          </uui-select>
        </div>

        </umb-property-layout>

        <div class="stack">
          <di-number-field
            .min=${b.lineSpacing.min}
            .max=${b.lineSpacing.max}
            label="Line spacing"
            suffix="×"
            step="0.05"
            .value=${t.lineSpacing}
            @change=${(a) => i({ lineSpacing: a.detail.value ?? 1 })}>
          </di-number-field>
          <di-number-field
            .min=${b.letterSpacing.min}
            .max=${b.letterSpacing.max}
            label="Letter spacing"
            .value=${t.letterSpacing}
            @change=${(a) => i({ letterSpacing: a.detail.value ?? 0 })}>
          </di-number-field>
        </div>

        <div class="stack">
          <di-number-field
            .min=${b.maxLines.min}
            .max=${b.maxLines.max}
            label="Max lines"
            suffix=""
            placeholder="No limit"
            .value=${t.maxLines ?? null}
            @change=${(a) => i({ maxLines: a.detail.value })}>
          </di-number-field>
          <umb-property-layout orientation="vertical" label="When it overflows">

            <div slot="editor" class="editor">
            <uui-select
              .value=${t.overflow}
              .options=${X(["shrink", "ellipsis", "clip"], t.overflow, {
    shrink: "Shrink to fit",
    ellipsis: "Trim with …",
    clip: "Cut off"
  })}
              @change=${(a) => i({ overflow: a.target.value })}>
            </uui-select>
          </div>

          </umb-property-layout>
        </div>

        <umb-property-layout orientation="vertical" label="Transform">

          <div slot="editor" class="editor">
          <uui-select
            .value=${t.textTransform}
            .options=${X(["none", "uppercase", "lowercase"], t.textTransform)}
            @change=${(a) => i({ textTransform: a.target.value })}>
          </uui-select>
        </div>

        </umb-property-layout>
      </uui-box>
    `;
};
Gd = function(e) {
  var i;
  const t = e.source;
  return r`
      <uui-box headline="Image">
        <umb-property-layout orientation="vertical" label="Source">

          <div slot="editor" class="editor">
          <uui-select
            .value=${t.kind}
            .options=${sp(t.kind)}
            @change=${(a) => d(this, u, w).call(this, {
    source: { ...t, kind: a.target.value }
  })}>
          </uui-select>
        </div>

        </umb-property-layout>

        ${t.kind === "property" ? d(this, u, Ne).call(this, "Property", d(this, u, Vi).call(
    this,
    t.propertyAlias ?? "",
    (a) => d(this, u, w).call(this, { source: { ...t, propertyAlias: a } }),
    // The root widens from media to media + content, and the media filter moves to the
    // tail: that is exactly the author.mainImage case, and it never offers a text
    // property as an image source.
    { root: ["media", "content"], tail: "media" }
  )) : h}

        ${t.kind === "path" ? r`<umb-property-layout orientation="vertical" label="Path">

              <div slot="editor" class="editor">
              <uui-input
                .value=${t.path ?? ""}
                placeholder="/assets/logo.png"
                @change=${(a) => d(this, u, w).call(this, {
    source: { ...t, path: a.target.value }
  })}>
              </uui-input>
            </div>

            </umb-property-layout>` : h}

        ${t.kind === "media" ? d(this, u, Ne).call(this, "Media item", d(this, u, Ir).call(this, t.mediaKey, (a) => d(this, u, w).call(this, { source: { ...t, kind: "media", mediaKey: a } }))) : h}

        <umb-property-layout orientation="vertical" label="Fit">

          <div slot="editor" class="editor">
          <uui-select
            .value=${e.fit}
            .options=${X(["cover", "contain", "stretch"], e.fit)}
            @change=${(a) => d(this, u, w).call(this, { fit: a.target.value })}>
          </uui-select>
        </div>

        </umb-property-layout>

        <di-number-field
          .min=${b.cornerRadius.min}
          .max=${b.cornerRadius.max}
          label="Corner radius"
          .value=${e.cornerRadius}
          @change=${(a) => d(this, u, w).call(this, { cornerRadius: a.detail.value ?? 0 })}>
        </di-number-field>

        <umb-property-layout orientation="vertical" label="Border">

          <div slot="editor" class="editor">
          <div class="stack">
            <di-number-field
              .min=${b.borderWidth.min}
              .max=${b.borderWidth.max}
              label="Width"
              .value=${((i = e.border) == null ? void 0 : i.width) ?? 0}
              @change=${(a) => {
    var s;
    const o = a.detail.value ?? 0;
    d(this, u, w).call(this, {
      border: o > 0 ? { width: o, colour: ((s = e.border) == null ? void 0 : s.colour) ?? "#FFFFFF" } : null
    });
  }}>
            </di-number-field>
            ${e.border ? r`<di-colour-input
                  label="Border colour"
                  .value=${e.border.colour}
                  @change=${(a) => d(this, u, w).call(this, { border: { ...e.border, colour: a.detail.value } })}>
                </di-colour-input>` : h}
          </div>
        </div>

        </umb-property-layout>
      </uui-box>
    `;
};
Xd = function(e) {
  const t = (o) => d(this, u, w).call(this, { badge: { ...e.badge, ...o } }), i = (o) => d(this, u, w).call(this, { label: { ...e.label, ...o } }), a = (o) => d(this, u, w).call(this, { icon: { ...e.icon, ...o } });
  return r`
      <uui-box headline="Badges">
        <umb-property-layout orientation="vertical" label="Items from">

          <div slot="editor" class="editor">
          ${d(this, u, Vi).call(this, e.itemsPropertyAlias, (o) => d(this, u, w).call(this, { itemsPropertyAlias: o }))}
        </div>

        </umb-property-layout>

        <div class="stack">
          <di-number-field
            .min=${b.maxItems.min}
            .max=${b.maxItems.max}
            label="Max items"
            suffix=""
            .value=${e.maxItems}
            @change=${(o) => d(this, u, w).call(this, { maxItems: o.detail.value ?? 2 })}>
          </di-number-field>
          <di-number-field
            .min=${b.gap.min}
            .max=${b.gap.max}
            label="Gap"
            .value=${e.gap}
            @change=${(o) => d(this, u, w).call(this, { gap: o.detail.value ?? 40 })}>
          </di-number-field>
        </div>

        <umb-property-layout orientation="vertical" label="Direction">

          <div slot="editor" class="editor">
          <uui-select
            .value=${e.direction}
            .options=${X(["horizontal", "vertical"], e.direction)}
            @change=${(o) => d(this, u, w).call(this, { direction: o.target.value })}>
          </uui-select>
        </div>

        </umb-property-layout>

        ${e.direction === "horizontal" ? r`
              <umb-property-layout orientation="vertical" label="Wrap onto new rows">

                <div slot="editor" class="editor">
                <uui-toggle
                  ?checked=${e.wrap}
                  @change=${(o) => d(this, u, w).call(this, { wrap: o.target.checked })}>
                </uui-toggle>
              </div>

              </umb-property-layout>

              ${e.wrap ? r`
                    <di-number-field
                      .min=${b.rowGap.min}
                      .max=${b.rowGap.max}
                      label="Row gap"
                      .value=${e.rowGap}
                      @change=${(o) => d(this, u, w).call(this, { rowGap: o.detail.value ?? 20 })}>
                    </di-number-field>
                    <small class="hint">Rows are wrapped against the Width in the Layout box below.</small>
                  ` : h}
            ` : h}

        <div class="stack">
          <di-number-field
            .min=${b.circleSize.min}
            .max=${b.circleSize.max}
            label="Circle size"
            .value=${e.badge.size}
            @change=${(o) => t({ size: o.detail.value ?? 88 })}>
          </di-number-field>
          <di-number-field
            .min=${b.iconSize.min}
            .max=${b.iconSize.max}
            label="Icon size"
            .value=${e.badge.innerSize}
            @change=${(o) => t({ innerSize: o.detail.value ?? 44 })}>
          </di-number-field>
        </div>

        <umb-property-layout orientation="vertical" label="Circle fill">

          <div slot="editor" class="editor">
          <di-colour-input
            label="Circle fill"
            .value=${e.badge.fillColour}
            @change=${(o) => t({ fillColour: o.detail.value })}>
          </di-colour-input>
        </div>

        </umb-property-layout>

        <umb-property-layout orientation="vertical" label="Circle border">

          <div slot="editor" class="editor">
          <div class="stack">
            <di-colour-input
              label="Circle border colour"
              .value=${e.badge.borderColour}
              @change=${(o) => t({ borderColour: o.detail.value })}>
            </di-colour-input>
            <di-number-field
              .min=${b.borderWidth.min}
              .max=${b.borderWidth.max}
              label="Width"
              step="0.5"
              .value=${e.badge.borderWidth}
              @change=${(o) => t({ borderWidth: o.detail.value ?? 1.5 })}>
            </di-number-field>
          </div>
        </div>

        </umb-property-layout>

        <umb-property-layout orientation="vertical" label="Icon folder">

          <div slot="editor" class="editor">
          <uui-input
            .value=${e.icon.basePath}
            placeholder="/assets/og-icons"
            @change=${(o) => a({ basePath: o.target.value })}>
          </uui-input>
          <small class="hint">Icons are matched by slugifying the item's name, with default.png as a fallback.</small>
        </div>

        </umb-property-layout>

        <umb-property-layout orientation="vertical" label="Label position">

          <div slot="editor" class="editor">
          <uui-select
            .value=${e.label.position}
            .options=${X(["below", "right", "none"], e.label.position, {
    below: "Below the icon",
    right: "Beside the icon",
    none: "Icon only"
  })}
            @change=${(o) => i({ position: o.target.value })}>
          </uui-select>
          ${e.label.position === "right" ? r`<small class="hint">Each badge is as wide as its own label.</small>` : h}
        </div>

        </umb-property-layout>

        ${e.label.position === "none" ? h : r`
              <umb-property-layout orientation="vertical" label="Label font">

                <div slot="editor" class="editor">
                <uui-select
                  .value=${e.label.fontKey}
                  .options=${d(this, u, Cr).call(this, e.label.fontKey)}
                  @change=${(o) => i({ fontKey: o.target.value })}>
                </uui-select>
              </div>

              </umb-property-layout>

              <div class="stack">
                <di-number-field
                  .min=${b.labelSize.min}
                  .max=${b.labelSize.max}
                  label="Label size"
                  .value=${e.label.fontSize}
                  @change=${(o) => i({ fontSize: o.detail.value ?? 22 })}>
                </di-number-field>
                <di-number-field
                  .min=${b.labelGap.min}
                  .max=${b.labelGap.max}
                  label="Label gap"
                  .value=${e.label.gap}
                  @change=${(o) => i({ gap: o.detail.value ?? 10 })}>
                </di-number-field>
              </div>

              <umb-property-layout orientation="vertical" label="Label colour">

                <div slot="editor" class="editor">
                <di-colour-input
                  label="Label colour"
                  .value=${e.label.colour}
                  @change=${(o) => i({ colour: o.detail.value })}>
                </di-colour-input>
              </div>

              </umb-property-layout>

              <umb-property-layout orientation="vertical" label="Label transform">

                <div slot="editor" class="editor">
                <uui-select
                  .value=${e.label.textTransform}
                  .options=${X(["none", "uppercase", "lowercase"], e.label.textTransform)}
                  @change=${(o) => i({ textTransform: o.target.value })}>
                </uui-select>
              </div>

              </umb-property-layout>
            `}
      </uui-box>
    `;
};
Jd = function(e, t) {
  if (t === "circle") {
    const a = e.size.width ?? e.size.height ?? 200;
    d(this, u, w).call(this, { shape: "ellipse", lockAspect: !0, size: { ...e.size, width: a, height: a } });
    return;
  }
  const i = kn(e) === "circle";
  d(this, u, w).call(this, {
    shape: t,
    ...i ? { lockAspect: !1 } : {}
  });
};
xn = function(e, t, i) {
  const a = e.type === "rect" && e.lockAspect === !0, { width: o, height: s } = e.size;
  if (!a || i === null || !o || !s) {
    d(this, u, w).call(this, { size: { ...e.size, [t]: i } });
    return;
  }
  const n = t === "width" ? { width: i, height: Math.round(i * s / o) } : { width: Math.round(i * o / s), height: i };
  d(this, u, w).call(this, { size: n });
};
Zd = function(e) {
  var a;
  const t = e.shape ?? "rectangle", i = e.fill !== null && e.fill !== void 0;
  return r`
      <uui-box headline="Shape">
        <umb-property-layout orientation="vertical" label="Shape">

          <div slot="editor" class="editor">
          <uui-select
            .value=${kn(e)}
            .options=${X(["rectangle", "circle", "ellipse", "polygon", "star"], kn(e))}
            @change=${(o) => d(this, u, Jd).call(this, e, o.target.value)}>
          </uui-select>
        </div>

        </umb-property-layout>

        <umb-property-layout orientation="vertical" label="Lock aspect ratio">

          <div slot="editor" class="editor">
          <uui-toggle
            label="Lock aspect ratio"
            ?checked=${e.lockAspect === !0}
            @change=${(o) => d(this, u, w).call(this, { lockAspect: o.target.checked })}>
          </uui-toggle>
        </div>

        </umb-property-layout>

        ${t === "polygon" || t === "star" ? r`
              <div class="stack">
                <di-number-field
                  label=${t === "star" ? "Points" : "Sides"}
                  suffix=""
                  .min=${b.sides.min}
                  .max=${b.sides.max}
                  .value=${e.sides ?? 5}
                  @change=${(o) => d(this, u, w).call(this, { sides: Math.round(o.detail.value ?? 5) })}>
                </di-number-field>
                ${t === "star" ? r`<di-number-field
                      label="Inner ratio"
                      suffix=""
                      step="0.05"
                      .min=${b.innerRatio.min}
                      .max=${b.innerRatio.max}
                      .value=${e.innerRatio ?? 0.5}
                      @change=${(o) => d(this, u, w).call(this, { innerRatio: o.detail.value ?? 0.5 })}>
                    </di-number-field>` : h}
              </div>
            ` : h}

        <umb-property-layout orientation="vertical" label="Fill">

          <div slot="editor" class="editor">
          <uui-toggle
            ?checked=${i}
            @change=${(o) => d(this, u, w).call(this, { fill: o.target.checked ? "#000000" : null })}>
          </uui-toggle>
        </div>

        </umb-property-layout>

        ${i ? r`<umb-property-layout orientation="vertical" label="Fill colour">

              <div slot="editor" class="editor">
              <di-colour-input
                label="Fill colour"
                .value=${e.fill ?? "#000000"}
                @change=${(o) => d(this, u, w).call(this, { fill: o.detail.value })}>
              </di-colour-input>
            </div>

            </umb-property-layout>` : h}

        <umb-property-layout orientation="vertical" label="Gradient">

          <div slot="editor" class="editor">
          <uui-toggle
            ?checked=${!!e.gradient}
            @change=${(o) => d(this, u, w).call(this, {
    gradient: o.target.checked ? Gc() : null
  })}>
          </uui-toggle>
        </div>

        </umb-property-layout>

        ${e.gradient ? d(this, u, Er).call(this, e.gradient, (o) => d(this, u, w).call(this, { gradient: o })) : h}

        ${t === "rectangle" ? r`<di-number-field
            .min=${b.cornerRadius.min}
            .max=${b.cornerRadius.max}
              label="Corner radius"
              .value=${e.cornerRadius}
              @change=${(o) => d(this, u, w).call(this, { cornerRadius: o.detail.value ?? 0 })}>
            </di-number-field>` : h}

        <umb-property-layout orientation="vertical" label="Border">

          <div slot="editor" class="editor">
          <div class="stack">
            <di-number-field
              .min=${b.borderWidth.min}
              .max=${b.borderWidth.max}
              label="Width"
              .value=${((a = e.border) == null ? void 0 : a.width) ?? 0}
              @change=${(o) => {
    var n;
    const s = o.detail.value ?? 0;
    d(this, u, w).call(this, {
      border: s > 0 ? { width: s, colour: ((n = e.border) == null ? void 0 : n.colour) ?? "#FFFFFF" } : null
    });
  }}>
            </di-number-field>
            ${e.border ? r`<di-colour-input
                  label="Border colour"
                  .value=${e.border.colour}
                  @change=${(o) => d(this, u, w).call(this, { border: { ...e.border, colour: o.detail.value } })}>
                </di-colour-input>` : h}
          </div>
          <small class="hint">Drawn inside the box. Turn Fill off for an outline only.</small>
        </div>

        </umb-property-layout>
      </uui-box>
    `;
};
Qd = function(e) {
  const t = Ue(e.position, "x"), i = Ue(e.position, "y"), a = e.rotation ?? 0;
  return r`
      <uui-box headline="Layout">
        ${d(this, u, Tn).call(this, e, "x")} ${d(this, u, Tn).call(this, e, "y")}

        <umb-property-layout orientation="vertical" label="Anchor">

          <div slot="editor" class="editor">
          <di-anchor-picker
            .value=${e.position.anchor}
            @change=${(o) => d(this, u, tp).call(this, e, o.detail.value)}>
          </di-anchor-picker>
          <small class="hint">
            Where X and Y sit on the layer's box.
            ${t || i ? r`The ${t && i ? "horizontal and vertical" : t ? "horizontal" : "vertical"}
                  ${t && i ? "components are" : "component is"} set by the edge
                  ${t && i ? "each axis tracks" : "that axis tracks"}.` : h}
            ${a !== 0 ? r`The layer turns around this point.` : h}
          </small>
        </div>

        </umb-property-layout>

        <div class="stack">
          <di-number-field
            label="Rotation"
            suffix="°"
            step="1"
            placeholder="0"
            .value=${a}
            @change=${(o) => d(this, u, w).call(this, { rotation: Jc(o.detail.value ?? 0) })}>
          </di-number-field>
          <small class="hint">Clockwise, around the anchor point. Drag the handle above the selection on the canvas; hold Shift for 15° steps.</small>
        </div>

        <div class="stack">
          <di-number-field
            .min=${b.width.min}
            .max=${b.width.max}
            label="Width"
            placeholder="Auto"
            .value=${e.size.width ?? null}
            @change=${(o) => d(this, u, xn).call(this, e, "width", o.detail.value)}>
          </di-number-field>
          <di-number-field
            .min=${b.height.min}
            .max=${b.height.max}
            label="Height"
            placeholder="Auto"
            .value=${e.size.height ?? null}
            @change=${(o) => d(this, u, xn).call(this, e, "height", o.detail.value)}>
          </di-number-field>
        </div>
      </uui-box>
    `;
};
Tn = function(e, t) {
  const i = Ue(e.position, t), a = Co(e.position, t), o = this.template.layers.filter((n) => n.key !== e.key), s = t === "x" ? ["rightOf", "leftOf"] : ["below", "above"];
  return r`
      <div class="axis">
        <umb-property-layout orientation="vertical" label="${t === "x" ? "Horizontal position" : "Vertical position"}">

          <div slot="editor" class="editor">
          <uui-select
            .value=${i ? "relative" : "absolute"}
            .options=${[
    { name: "Absolute", value: "absolute", selected: !i },
    { name: "Relative to a layer", value: "relative", selected: i }
  ]}
            @change=${(n) => d(this, u, ep).call(this, e, t, n.target.value)}>
          </uui-select>
          ${!i && o.length === 0 ? r`<small class="hint">Add another layer to position this one against it.</small>` : h}
        </div>

        </umb-property-layout>

        ${i && a ? r`
              <umb-property-layout orientation="vertical" label="Tracks">

                <div slot="editor" class="editor">
                <div class="stack">
                  <uui-select
                    .value=${a.layerKey}
                    .options=${o.map((n) => ({
    name: n.name || n.type,
    value: n.key,
    selected: n.key === a.layerKey
  }))}
                    @change=${(n) => d(this, u, wo).call(this, e, t, { layerKey: n.target.value })}>
                  </uui-select>
                  <uui-select
                    .value=${a.edge}
                    .options=${X(s, a.edge, {
    below: "Below it",
    above: "Above it",
    rightOf: "Right of it",
    leftOf: "Left of it"
  })}
                    @change=${(n) => d(this, u, wo).call(this, e, t, { edge: n.target.value })}>
                  </uui-select>
                </div>
              </div>

              </umb-property-layout>

              <di-number-field
                .min=${b.referenceGap.min}
                .max=${b.referenceGap.max}
                label="Gap"
                .value=${a.gap}
                @change=${(n) => d(this, u, wo).call(this, e, t, { gap: n.detail.value ?? 0 })}>
              </di-number-field>
            ` : r`
              <di-number-field
                .min=${t === "x" ? b.x.min : b.y.min}
                .max=${t === "x" ? b.x.max : b.y.max}
                label=${t === "x" ? "X" : "Y"}
                .value=${t === "x" ? e.position.x : e.position.y}
                @change=${(n) => d(this, u, w).call(this, {
    position: { ...e.position, [t]: n.detail.value ?? 0 }
  })}>
              </di-number-field>
            `}
      </div>
    `;
};
ep = function(e, t, i) {
  if (i === "absolute") {
    this.dispatchEvent(
      new CustomEvent("di-layer-detach", { bubbles: !0, composed: !0, detail: { key: e.key, axis: t } })
    );
    return;
  }
  if (Ue(e.position, t)) return;
  const a = this.template.layers.findIndex((s) => s.key === e.key), o = this.template.layers[a - 1] ?? this.template.layers.find((s) => s.key !== e.key);
  o && d(this, u, w).call(this, {
    position: {
      ...e.position,
      [t === "x" ? "relativeX" : "relativeY"]: {
        layerKey: o.key,
        edge: t === "x" ? "rightOf" : "below",
        gap: Im
      }
    }
  });
};
wo = function(e, t, i) {
  const a = Co(e.position, t);
  a && d(this, u, w).call(this, {
    position: { ...e.position, [t === "x" ? "relativeX" : "relativeY"]: { ...a, ...i } }
  });
};
tp = function(e, t) {
  var s;
  const i = ((s = this.measured) == null ? void 0 : s.key) === e.key ? this.measured : void 0, a = e.size.width ?? (i == null ? void 0 : i.width), o = e.size.height ?? (i == null ? void 0 : i.height);
  d(this, u, w).call(this, { position: Dm(e.position, a, o, t) });
};
ip = function(e) {
  return r`
      <uui-box headline="Behaviour">
        <umb-property-layout orientation="vertical" label="Visible">

          <div slot="editor" class="editor">
          <uui-toggle
            ?checked=${e.isVisible}
            @change=${(t) => d(this, u, w).call(this, { isVisible: t.target.checked })}>
          </uui-toggle>
        </div>

        </umb-property-layout>

        <umb-property-layout orientation="vertical" label="Locked">

          <div slot="editor" class="editor">
          <uui-toggle
            ?checked=${e.isLocked}
            @change=${(t) => d(this, u, w).call(this, { isLocked: t.target.checked })}>
          </uui-toggle>
        </div>

        </umb-property-layout>

        <di-number-field
          label="Opacity"
          suffix=""
          step="0.05"
          .min=${b.opacity.min}
          .max=${b.opacity.max}
          .value=${e.opacity}
          @change=${(t) => d(this, u, w).call(this, { opacity: t.detail.value ?? 1 })}>
        </di-number-field>

        <umb-property-layout orientation="vertical" label="Show this layer">

          <div slot="editor" class="editor">
          <uui-select
            .value=${e.visibility.rule}
            .options=${X(["always", "whenNotEmpty", "whenPropertyTruthy"], e.visibility.rule, {
    always: "Always",
    whenNotEmpty: "When it has a value",
    whenPropertyTruthy: "When another property is set"
  })}
            @change=${(t) => d(this, u, w).call(this, {
    visibility: { ...e.visibility, rule: t.target.value }
  })}>
          </uui-select>
        </div>

        </umb-property-layout>

        ${e.visibility.rule === "whenPropertyTruthy" ? r`<umb-property-layout orientation="vertical" label="Controlled by">

              <div slot="editor" class="editor">
              ${d(this, u, Vi).call(this, e.visibility.propertyAlias ?? "", (t) => d(this, u, w).call(this, { visibility: { ...e.visibility, propertyAlias: t } }))}
            </div>

            </umb-property-layout>` : h}
      </uui-box>
    `;
};
Ir = function(e, t) {
  return r`
      <umb-input-media
        max="1"
        .selection=${e ? [e] : []}
        @change=${(i) => t(i.target.selection[0] ?? null)}>
      </umb-input-media>
    `;
};
Ne = function(e, t, i) {
  return r`
      <umb-property-layout orientation="vertical" label=${e} description=${fa(i)}>
        <div slot="editor" class="editor">${t}</div>
      </umb-property-layout>
    `;
};
Vi = function(e, t, i = {}) {
  const a = Rm(e), o = [];
  for (let s = 0; s <= Us; s++) {
    const n = Zr(a, s), l = s === 0 ? this.properties : this.linkedProperties[n] ?? [], p = a[s] ?? "";
    if (s > 0) {
      const E = (s === 1 ? this.properties : this.linkedProperties[Zr(a, s - 1)] ?? []).some(
        (z) => z.alias === a[s - 1] && z.classification === "content"
      );
      if (!a[s - 1] || !E && !p) break;
    }
    const y = d(this, u, ap).call(this, $v(l, s === 0 ? i.root : i.tail), p, (S) => t([...a.slice(0, s), S].filter(Boolean).join(".")));
    o.push(s === 0 ? y : r`<div class="hop">
            <span class="hop-caption">${this.linkedCaptions[n] ?? "Property on the linked item"}</span>
            ${y}
          </div>`);
  }
  return o.length === 1 ? o[0] : r`<div class="path">${o}</div>`;
};
ap = function(e, t, i) {
  return r`
      <uui-select
        class="property-select"
        label="Property"
        title=${t || "No property"}
        .value=${t}
        .options=${Um(e, t)}
        @change=${(a) => i(a.target.value)}>
      </uui-select>
    `;
};
Cr = function(e) {
  return [
    { name: "- none -", value: "" },
    ...this.fonts.map((t) => ({
      name: t.familyName,
      value: t.key,
      selected: t.key === e
    }))
  ];
};
op = function(e, t, i) {
  const a = this.fonts.find((o) => o.key === e);
  return !a || a.styles.length === 0 ? h : r`
      <umb-property-layout orientation="vertical" label="Named style">

        <div slot="editor" class="editor">
        <uui-select
          .value=${t}
          .options=${[
    { name: "- custom -", value: "" },
    ...a.styles.map((o) => ({
      name: `${o.name} (${o.size}px)`,
      value: o.name,
      selected: o.name === t
    }))
  ]}
          @change=${(o) => {
    const s = o.target.value, n = a.styles.find((l) => l.name === s);
    i(s, n == null ? void 0 : n.size, n == null ? void 0 : n.fontStyle);
  }}>
        </uui-select>
      </div>

      </umb-property-layout>
    `;
};
Be.styles = M`
    :host {
      display: block;
      height: 100%;
      overflow: auto;
      border-left: 1px solid var(--uui-color-border);
      background: var(--uui-color-surface);
    }

    .inspector {
      padding: var(--uui-size-space-3);
      display: grid;
      gap: var(--uui-size-space-3);
    }

    .head {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-2);
    }

    .head uui-input {
      flex: 1 1 auto;
    }

    /* Core's property layout, tightened for a 320px panel: its own padding (--uui-size-layout-1
       above and below) is sized for a full-width workspace, and stacked field after field it read
       as a gap rather than as spacing. The label-to-editor distance stays core's own. */
    umb-property-layout {
      padding: var(--uui-size-space-3) 0;
    }

    umb-property-layout:first-child {
      padding-top: 0;
    }

    /* One hop per line, each full width; every hop after the first sits behind a 2px rule, as
       the relative-position axes do, with room either side of it. */
    .path {
      display: flex;
      flex-direction: column;
      gap: var(--uui-size-space-4);
      min-width: 0;
    }

    .hop {
      display: flex;
      flex-direction: column;
      gap: var(--uui-size-space-2);
      margin-left: var(--uui-size-space-1);
      padding: var(--uui-size-space-1) 0 var(--uui-size-space-1) var(--uui-size-space-4);
      border-left: 2px solid var(--uui-color-border);
      min-width: 0;
    }

    .hop-caption {
      color: var(--uui-color-text-alt);
      font-size: var(--uui-type-small-size, 12px);
      line-height: 1.3;
    }

    .gradient-preview {
      height: 28px;
      margin: var(--uui-size-space-3) 0;
      border: 1px solid var(--uui-color-border);
      border-radius: var(--uui-border-radius);
    }

    .angle,
    .stops {
      display: flex;
      flex-direction: column;
      gap: var(--uui-size-space-3);
      min-width: 0;
    }

    .stop {
      display: flex;
      flex-direction: column;
      gap: var(--uui-size-space-2);
      padding: var(--uui-size-space-3);
      border: 1px solid var(--uui-color-border);
      border-radius: var(--uui-border-radius);
      min-width: 0;
    }

    .stop-position {
      display: flex;
      align-items: flex-end;
      gap: var(--uui-size-space-2);
      min-width: 0;
    }

    .stop-position di-number-field {
      flex: 1 1 auto;
      min-width: 0;
    }

    .stop-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--uui-size-space-2);
    }

    /* What used to sit side by side - width and height, from and to, a select and its button -
       is one field per line: side by side, the second was clipped at the default panel width. */
    .stack {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .editor {
      min-width: 0;
    }

    .editor > uui-select,
    .editor > uui-input,
    .editor > di-colour-input {
      width: 100%;
    }

    .property-select {
      width: 100%;
      min-width: 0;
    }

    /* One axis reads as a unit: the mode, then whatever that mode needs. */
    .axis {
      border-left: 2px solid var(--uui-color-divider-standalone);
      padding-left: var(--uui-size-space-3);
      margin-bottom: var(--uui-size-space-3);
    }

    .axis umb-property-layout:last-child {
      padding-bottom: 0;
    }

    .hint {
      font-size: 11px;
      color: var(--uui-color-text-alt);
    }

    code {
      background: var(--uui-color-surface-alt);
      padding: 0 3px;
      border-radius: 2px;
    }
  `;
Pt([
  f({ type: Object })
], Be.prototype, "template", 2);
Pt([
  f({ type: Object })
], Be.prototype, "layer", 2);
Pt([
  f({ type: Array })
], Be.prototype, "properties", 2);
Pt([
  f({ type: Object })
], Be.prototype, "linkedProperties", 2);
Pt([
  f({ type: Object })
], Be.prototype, "linkedCaptions", 2);
Pt([
  f({ type: Array })
], Be.prototype, "fonts", 2);
Pt([
  f({ type: Object })
], Be.prototype, "measured", 2);
Be = Pt([
  F("di-layer-inspector")
], Be);
function X(e, t, i = {}) {
  return e.map((a) => ({
    name: i[a] ?? a.charAt(0).toUpperCase() + a.slice(1),
    value: a,
    selected: a === t
  }));
}
const xv = {
  linear: "Linear",
  radial: "Radial",
  angular: "Angular (conic)",
  diamond: "Diamond",
  reflected: "Reflected"
}, Tv = {
  farthestCorner: "Farthest corner",
  farthestSide: "Farthest side",
  closestCorner: "Closest corner",
  closestSide: "Closest side"
}, kv = [
  ["↑", 0, "Upwards (0°)"],
  ["→", 90, "To the right (90°)"],
  ["↓", 180, "Downwards (180°)"],
  ["←", 270, "To the left (270°)"]
];
function sp(e) {
  return X(["none", "media", "path", "property"], e, {
    none: "Nothing",
    media: "A media item",
    path: "A file in wwwroot",
    property: "A property on the page"
  });
}
function kn(e) {
  const t = e.shape ?? "rectangle";
  return t === "ellipse" && e.lockAspect === !0 ? "circle" : t;
}
var Dv = Object.defineProperty, Sv = Object.getOwnPropertyDescriptor, np = (e) => {
  throw TypeError(e);
}, qi = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? Sv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Dv(t, i, o), o;
}, Ev = (e, t, i) => t.has(e) || np("Cannot " + i), Iv = (e, t, i) => t.has(e) ? np("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), fe = (e, t, i) => (Ev(e, t, "access private method"), i), se, yt, rp, lp, cp, up, dp, pp;
const Cv = {
  text: "icon-font",
  image: "icon-picture",
  badges: "icon-tags",
  rect: "icon-layers"
};
let Ot = class extends R {
  constructor() {
    super(...arguments), Iv(this, se), this.layers = [], this.expanded = !1;
  }
  render() {
    const e = [...this.layers].reverse();
    return r`
      <div class="panel" @drop=${fe(this, se, cp)}>
        <h5>
          <!-- The panel is docked at the bottom and grows upwards, so the chevron points where the
               header is about to move: up to open, down to close - the same as the preview strip. -->
          <button
            class="toggle"
            type="button"
            aria-expanded=${this.expanded}
            @click=${() => this.expanded = !this.expanded}>
            <uui-icon name=${this.expanded ? "icon-navigation-down" : "icon-navigation-up"}></uui-icon>
            Layers <span class="count">(${e.length})</span>
          </button>
        </h5>

        ${this.expanded ? fe(this, se, up).call(this, e) : h}
      </div>
    `;
  }
};
se = /* @__PURE__ */ new WeakSet();
yt = function(e, t) {
  this.dispatchEvent(new CustomEvent(e, { bubbles: !0, composed: !0, detail: t }));
};
rp = function(e, t) {
  this._dragKey = t, e.dataTransfer && (e.dataTransfer.effectAllowed = "move");
};
lp = function(e, t) {
  this._dragKey && (e.preventDefault(), this._dropIndex = t);
};
cp = function(e) {
  if (!this._dragKey || this._dropIndex === void 0) return;
  e.preventDefault();
  const t = this.layers.length - 1 - this._dropIndex;
  fe(this, se, yt).call(this, "di-layer-move", { key: this._dragKey, toIndex: Math.max(0, t) }), this._dragKey = void 0, this._dropIndex = void 0;
};
up = function(e) {
  return r`
        ${e.length === 0 ? r`<p class="empty">No layers yet. Drag a property from the left onto the canvas.</p>` : re(
    e,
    (t) => t.key,
    (t, i) => fe(this, se, pp).call(this, t, i)
  )}

        ${fe(this, se, dp).call(this)}
    `;
};
dp = function() {
  const e = !this.selectedLayerKey, t = () => fe(this, se, yt).call(this, "di-layer-select", { key: void 0 });
  return r`
      <div
        class="row background ${e ? "selected" : ""}"
        role="button"
        tabindex="0"
        aria-pressed=${e}
        title="Canvas settings: size, fill and base image"
        @click=${t}
        @keydown=${(i) => {
    i.key !== "Enter" && i.key !== " " || (i.preventDefault(), t());
  }}>
        <uui-icon name="icon-picture"></uui-icon>
        <span class="name">Background</span>
      </div>
    `;
};
pp = function(e, t) {
  const i = e.key === this.selectedLayerKey;
  return r`
      <div
        class="row ${i ? "selected" : ""} ${this._dropIndex === t ? "drop" : ""}"
        draggable="true"
        role="button"
        tabindex="0"
        aria-pressed=${i}
        @dragstart=${(a) => fe(this, se, rp).call(this, a, e.key)}
        @dragover=${(a) => fe(this, se, lp).call(this, a, t)}
        @click=${() => fe(this, se, yt).call(this, "di-layer-select", { key: e.key })}>
        <uui-icon name=${Cv[e.type]}></uui-icon>
        <span class="name" title=${e.name}>${e.name || e.type}</span>

        <uui-button
          compact
          class="visibility ${e.isVisible ? "" : "off"}"
          look=${e.isVisible ? "primary" : "secondary"}
          label="${e.isVisible ? "Hide" : "Show"} ${e.name}"
          @click=${(a) => {
    a.stopPropagation(), fe(this, se, yt).call(this, "di-layer-visibility", { key: e.key, isVisible: !e.isVisible });
  }}>
          <uui-icon name="icon-eye"></uui-icon>
        </uui-button>

        <uui-button
          compact
          look="secondary"
          label="${e.isLocked ? "Unlock" : "Lock"} ${e.name}"
          @click=${(a) => {
    a.stopPropagation(), fe(this, se, yt).call(this, "di-layer-lock", { key: e.key, isLocked: !e.isLocked });
  }}>
          <uui-icon name=${e.isLocked ? "icon-lock" : "icon-unlocked"}></uui-icon>
        </uui-button>

        <uui-button
          compact
          look="secondary"
          label="Duplicate ${e.name}"
          @click=${(a) => {
    a.stopPropagation(), fe(this, se, yt).call(this, "di-layer-duplicate", { key: e.key });
  }}>
          <uui-icon name="icon-documents"></uui-icon>
        </uui-button>

        <uui-button
          compact
          look="secondary"
          color="danger"
          label="Delete ${e.name}"
          @click=${(a) => {
    a.stopPropagation(), fe(this, se, yt).call(this, "di-layer-delete", { key: e.key });
  }}>
          <uui-icon name="icon-trash"></uui-icon>
        </uui-button>
      </div>
    `;
};
Ot.styles = M`
    /* max-height: 40% resolved against the grid row the panel had already been given, so 60%
       of that row was guaranteed waste - 92px of panel in a 228.8px row, with the list clipped
       mid-row and grey space beneath it. The cap is now against the viewport instead, and the
       scroll moved to .panel so the host can size to its content the way the side column's
       auto row intends. This is also what was clipping the empty-state sentence on a new
       template. */
    :host {
      display: flex;
      flex-direction: column;
      border-top: 1px solid var(--uui-color-border);
      background: var(--uui-color-surface);
      min-height: 0;
      max-height: min(50vh, 100%);
    }

    .panel {
      padding: var(--uui-size-space-3);
      min-height: 0;
      overflow: auto;
    }

    h5 {
      margin: 0 0 var(--uui-size-space-2);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--uui-color-text-alt);
    }

    :host(:not([expanded])) h5 {
      margin-bottom: 0;
    }

    .toggle {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-1);
      width: 100%;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-transform: inherit;
      letter-spacing: inherit;
      cursor: pointer;
      padding: 0;
    }

    .count {
      text-transform: none;
    }

    .row {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-1);
      padding: var(--uui-size-space-1) var(--uui-size-space-2);
      border-radius: var(--uui-border-radius);
      cursor: pointer;
      font-size: 13px;
    }

    .row:hover {
      background: var(--uui-color-surface-alt);
    }

    .row.selected {
      background: var(--uui-color-selected);
      color: var(--uui-color-selected-contrast, inherit);
    }

    .row.drop {
      box-shadow: inset 0 2px 0 var(--uui-color-focus);
    }

    /* The hidden state has no icon of its own to show, so it is carried by the look plus a
       dimmed glyph - the same visual language as the toolbar's toggles. */
    .visibility.off uui-icon {
      opacity: 0.45;
    }

    .name {
      flex: 1 1 auto;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .empty {
      margin: 0;
      font-size: 13px;
      color: var(--uui-color-text-alt);
    }
  `;
qi([
  f({ type: Array })
], Ot.prototype, "layers", 2);
qi([
  f({ type: String })
], Ot.prototype, "selectedLayerKey", 2);
qi([
  f({ type: Boolean, reflect: !0 })
], Ot.prototype, "expanded", 2);
qi([
  m()
], Ot.prototype, "_dragKey", 2);
qi([
  m()
], Ot.prototype, "_dropIndex", 2);
Ot = qi([
  F("di-layers-panel")
], Ot);
var Ov = Object.defineProperty, Av = Object.getOwnPropertyDescriptor, hp = (e) => {
  throw TypeError(e);
}, Ae = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? Av(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Ov(t, i, o), o;
}, Or = (e, t, i) => t.has(e) || hp("Cannot " + i), Fv = (e, t, i) => (Or(e, t, "read from private field"), i ? i.call(e) : t.get(e)), fc = (e, t, i) => t.has(e) ? hp("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Pv = (e, t, i, a) => (Or(e, t, "write to private field"), t.set(e, i), i), ee = (e, t, i) => (Or(e, t, "access private method"), i), H, ze, Xo, mp, yp, fp, sa;
let be = class extends R {
  constructor() {
    super(...arguments), fc(this, H), this.effectiveScale = 1, this.snapEnabled = !0, this.showRulers = !0, this.showSafeArea = !1, this.showMeasured = !1, this.canUndo = !1, this.canRedo = !1, this.previewing = !1, this.treeAvailable = !1, this.treeCollapsed = !1, fc(this, Xo, 100);
  }
  /**
   * The zoom buttons carry the registry's matched `icon-zoom-out` / `icon-zoom-in` magnifier pair.
   * Zoom out used to carry the registry's *remove* icon, which in Umbraco 17 resolves to
   * lucide-trash-2 - a wastebasket - so the control read as [bin] 27% [+] and the minus looked
   * missing entirely. `zoom-controls.browser.test.ts` asserts what actually renders here, since a
   * name that exists but draws the wrong picture is invisible to `icon-contract.test.ts`.
   *
   * Neither old name is spelled out anywhere in this file on purpose: the bundle under wwwroot is
   * committed unminified, comments and all, so grepping the built output for a bad icon name is a
   * real check and a comment quoting one would defeat it.
   */
  render() {
    return r`
      <div class="toolbar" @focusout=${() => this.requestUpdate()}>
        ${ee(this, H, fp).call(this)}

        <div class="zoom">
          <!-- One segmented control, [-|27 %|+], the way Figma, Photoshop and Affinity draw zoom:
               every segment the same height and edge to edge, and no caption above the number -
               the old "Zoom" label pushed the field below the buttons either side of it.
               Stepping multiplies the *effective* scale, so stepping up out of Fit lands one
               step above what is on screen rather than jumping to 125%. -->
          <div class="segmented" role="group" aria-label="Zoom">
            <uui-button
              compact
              look="secondary"
              label="Zoom out"
              @click=${() => ee(this, H, ze).call(this, "di-zoom-change", { zoom: this.effectiveScale / 1.25 })}>
              <uui-icon name="icon-zoom-out"></uui-icon>
            </uui-button>
            <di-number-field
              compact
              class="value"
              label="Zoom"
              suffix="%"
              step="5"
              .min=${qo.min * 100}
              .max=${qo.max * 100}
              .value=${ee(this, H, mp).call(this)}
              @change=${ee(this, H, yp)}>
            </di-number-field>
            <uui-button
              compact
              look="secondary"
              label="Zoom in"
              @click=${() => ee(this, H, ze).call(this, "di-zoom-change", { zoom: this.effectiveScale * 1.25 })}>
              <uui-icon name="icon-zoom-in"></uui-icon>
            </uui-button>
          </div>
          <uui-button compact look="secondary" label="Fit to the window" @click=${() => ee(this, H, ze).call(this, "di-zoom-fit")}>
            Fit
          </uui-button>
        </div>

        <div class="toggles">
          ${ee(this, H, sa).call(this, "Snap", this.snapEnabled, "di-toggle-snap")}
          ${ee(this, H, sa).call(this, "Rulers", this.showRulers, "di-toggle-rulers")}
          ${ee(this, H, sa).call(this, "Safe area", this.showSafeArea, "di-toggle-safe-area")}
          ${ee(this, H, sa).call(this, "Layer bounds", this.showMeasured, "di-toggle-measured")}
        </div>

        <div class="actions">
          <uui-button compact look="secondary" label="Undo" ?disabled=${!this.canUndo} @click=${() => ee(this, H, ze).call(this, "di-undo")}>
            <uui-icon name="icon-undo"></uui-icon>
          </uui-button>
          <uui-button compact look="secondary" label="Redo" ?disabled=${!this.canRedo} @click=${() => ee(this, H, ze).call(this, "di-redo")}>
            <uui-icon name="icon-redo"></uui-icon>
          </uui-button>
          <uui-button
            look="secondary"
            label="Render this template on the server"
            ?disabled=${this.previewing}
            @click=${() => ee(this, H, ze).call(this, "di-request-preview")}>
            <uui-icon name="icon-sync"></uui-icon> Server preview
          </uui-button>
        </div>
      </div>
    `;
  }
};
H = /* @__PURE__ */ new WeakSet();
ze = function(e, t) {
  this.dispatchEvent(new CustomEvent(e, { bubbles: !0, composed: !0, detail: t }));
};
Xo = /* @__PURE__ */ new WeakMap();
mp = function() {
  return this.matches(":focus-within") || Pv(this, Xo, Math.round(this.effectiveScale * 100)), Fv(this, Xo);
};
yp = function(e) {
  var i;
  const t = (i = e.detail) == null ? void 0 : i.value;
  t != null && ee(this, H, ze).call(this, "di-zoom-change", { zoom: t / 100 });
};
fp = function() {
  return this.treeAvailable ? r`
      <uui-button
        compact
        class="tree"
        look="secondary"
        label=${this.treeCollapsed ? "Show tree" : "Hide tree"}
        @click=${() => ee(this, H, ze).call(this, "di-toggle-tree")}>
        <uui-icon name=${this.treeCollapsed ? "icon-navigation-right" : "icon-navigation-left"}></uui-icon>
        ${this.treeCollapsed ? "Show tree" : "Hide tree"}
      </uui-button>
    ` : h;
};
sa = function(e, t, i) {
  return r`
      <uui-button
        compact
        look=${t ? "primary" : "secondary"}
        label="${e}: ${t ? "on" : "off"}"
        @click=${() => ee(this, H, ze).call(this, i)}>
        ${e}
      </uui-button>
    `;
};
be.styles = M`
    :host {
      display: block;
      border-bottom: 1px solid var(--uui-color-border);
      background: var(--uui-color-surface);
    }

    .toolbar {
      /* One height for every control in the row, so nothing sits a few pixels proud of its
         neighbour - the field and the buttons especially. */
      --di-toolbar-control-height: var(--uui-size-11, 33px);
      --uui-button-height: var(--di-toolbar-control-height);

      display: flex;
      align-items: center;
      gap: var(--uui-size-space-4);
      padding: var(--uui-size-space-2) var(--uui-size-space-3);
      flex-wrap: wrap;
    }

    .zoom,
    .toggles,
    .actions {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-1);
    }

    .actions {
      margin-left: auto;
    }

    /* The three segments butt together and only the outer corners are rounded. */
    .segmented {
      display: flex;
      align-items: stretch;
      height: var(--di-toolbar-control-height);
    }

    .segmented uui-button {
      --uui-button-border-radius: 0;
    }

    .segmented uui-button:first-child {
      --uui-button-border-radius: var(--uui-border-radius) 0 0 var(--uui-border-radius);
    }

    .segmented uui-button:last-child {
      --uui-button-border-radius: 0 var(--uui-border-radius) var(--uui-border-radius) 0;
    }

    /* A fixed narrow width, so the toolbar row does not shuffle sideways as the readout goes
       from 27 to 100 to 400. This is what the old span's min-width was for. */
    .value {
      --di-number-field-border-radius: 0;
      width: 56px;
      height: 100%;
      font-size: 12px;
    }
  `;
Ae([
  f({ type: Number })
], be.prototype, "effectiveScale", 2);
Ae([
  f({ type: Boolean })
], be.prototype, "snapEnabled", 2);
Ae([
  f({ type: Boolean })
], be.prototype, "showRulers", 2);
Ae([
  f({ type: Boolean })
], be.prototype, "showSafeArea", 2);
Ae([
  f({ type: Boolean })
], be.prototype, "showMeasured", 2);
Ae([
  f({ type: Boolean })
], be.prototype, "canUndo", 2);
Ae([
  f({ type: Boolean })
], be.prototype, "canRedo", 2);
Ae([
  f({ type: Boolean })
], be.prototype, "previewing", 2);
Ae([
  f({ type: Boolean })
], be.prototype, "treeAvailable", 2);
Ae([
  f({ type: Boolean })
], be.prototype, "treeCollapsed", 2);
be = Ae([
  F("di-canvas-toolbar")
], be);
var Rv = Object.defineProperty, Mv = Object.getOwnPropertyDescriptor, gp = (e) => {
  throw TypeError(e);
}, Ar = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? Mv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Rv(t, i, o), o;
}, Fr = (e, t, i) => t.has(e) || gp("Cannot " + i), vi = (e, t, i) => (Fr(e, t, "read from private field"), t.get(e)), no = (e, t, i) => t.has(e) ? gp("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Dn = (e, t, i, a) => (Fr(e, t, "write to private field"), t.set(e, i), i), gc = (e, t, i) => (Fr(e, t, "access private method"), i), Ki, $o, ha, xo, vp, bp;
let ka = class extends R {
  constructor() {
    super(), no(this, xo), no(this, Ki), this._selection = [], no(this, $o, ""), no(this, ha), customElements.get("umb-input-document") || import("@umbraco-cms/backoffice/document").catch(() => {
    }), this.consumeContext(At, (e) => {
      Dn(this, Ki, e), e && (this.observe(e.sampleContentKey, (t) => {
        this._selection = t ? [t] : [];
      }), this.observe(e.template, (t) => {
        const i = ((t == null ? void 0 : t.docTypeAliases) ?? []).join(",");
        i !== vi(this, $o) && (Dn(this, $o, i), gc(this, xo, vp).call(this, (t == null ? void 0 : t.docTypeAliases) ?? []));
      }));
    });
  }
  render() {
    return r`
      <umb-property-layout orientation="vertical" label="Preview content" description="Empty = sample data">
        <umb-input-document
          slot="editor"
          max="1"
          .allowedContentTypeIds=${this._allowedContentTypeIds}
          .selection=${this._selection}
          @change=${gc(this, xo, bp)}></umb-input-document>
      </umb-property-layout>
    `;
  }
};
Ki = /* @__PURE__ */ new WeakMap();
$o = /* @__PURE__ */ new WeakMap();
ha = /* @__PURE__ */ new WeakMap();
xo = /* @__PURE__ */ new WeakSet();
vp = async function(e) {
  if (!vi(this, Ki)) return;
  vi(this, ha) ?? Dn(this, ha, Uc(vi(this, Ki).getToken).catch(() => []));
  const t = await vi(this, ha), i = new Set(e), a = t.filter((o) => i.has(o.alias)).map((o) => o.key);
  this._allowedContentTypeIds = a.length > 0 ? a : void 0;
};
bp = function(e) {
  var i;
  const t = e.target.selection;
  (i = vi(this, Ki)) == null || i.setSampleContentKey(t[0]);
};
ka.styles = M`
    :host {
      display: block;
    }

    umb-property-layout {
      padding: 0;
    }
  `;
Ar([
  m()
], ka.prototype, "_selection", 2);
Ar([
  m()
], ka.prototype, "_allowedContentTypeIds", 2);
ka = Ar([
  F("di-preview-content-picker")
], ka);
var Lv = Object.defineProperty, zv = Object.getOwnPropertyDescriptor, _p = (e) => {
  throw TypeError(e);
}, Ha = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? zv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Lv(t, i, o), o;
}, Pr = (e, t, i) => t.has(e) || _p("Cannot " + i), ie = (e, t, i) => (Pr(e, t, "read from private field"), t.get(e)), zt = (e, t, i) => t.has(e) ? _p("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), ti = (e, t, i, a) => (Pr(e, t, "write to private field"), t.set(e, i), i), Ge = (e, t, i) => (Pr(e, t, "access private method"), i), ft, $i, xi, ii, Jo, Zo, Se, Rr, To, Mr, Sn;
const Wv = 400;
let ci = class extends R {
  constructor() {
    super(), zt(this, Se), zt(this, ft), zt(this, $i), zt(this, xi), zt(this, ii), zt(this, Jo), zt(this, Zo, !0), this._loading = !1, this._collapsed = !0, this.consumeContext(At, (e) => {
      ti(this, ft, e), e && (this.observe(e.template, (t) => {
        t && Ge(this, Se, To).call(this, t);
      }), this.observe(e.sampleContentKey, (t) => {
        var a;
        ti(this, Jo, t);
        const i = (a = ie(this, ft)) == null ? void 0 : a.getData();
        i && Ge(this, Se, To).call(this, i);
      }), this.observe(e.useSampleData, (t) => {
        ti(this, Zo, t ?? !0);
      }));
    });
  }
  /**
   * Render now, bypassing the debounce, and open the strip if it was collapsed. This is what the
   * toolbar's "Server preview" button does - the button emitted `di-request-preview` and nothing
   * listened for it, so it had never done anything at all.
   */
  refresh() {
    var t;
    const e = (t = ie(this, ft)) == null ? void 0 : t.getData();
    e && (window.clearTimeout(ie(this, $i)), this._collapsed = !1, Ge(this, Se, Mr).call(this, e));
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), window.clearTimeout(ie(this, $i)), (e = ie(this, xi)) == null || e.abort(), Ge(this, Se, Rr).call(this);
  }
  render() {
    return r`
      <div class="strip">
        <button
          class="toggle"
          type="button"
          aria-expanded=${!this._collapsed}
          @click=${() => {
      var e;
      if (this._collapsed = !this._collapsed, !this._collapsed) {
        const t = (e = ie(this, ft)) == null ? void 0 : e.getData();
        t && Ge(this, Se, To).call(this, t);
      }
    }}>
          <uui-icon name=${this._collapsed ? "icon-navigation-up" : "icon-navigation-down"}></uui-icon>
          Server preview
        </button>

        ${this._collapsed ? h : r`
              <div class="content">
                <div class="body">
                  ${this._loading ? r`<uui-loader-bar></uui-loader-bar>` : h}
                  ${this._error ? r`<span class="error" role="status">${this._error}</span>` : this._url ? r`<img src=${this._url} alt="Server-rendered preview of this template" />` : r`<span class="pending">Rendering…</span>`}
                </div>
                <di-preview-content-picker></di-preview-content-picker>
              </div>
            `}
      </div>
    `;
  }
};
ft = /* @__PURE__ */ new WeakMap();
$i = /* @__PURE__ */ new WeakMap();
xi = /* @__PURE__ */ new WeakMap();
ii = /* @__PURE__ */ new WeakMap();
Jo = /* @__PURE__ */ new WeakMap();
Zo = /* @__PURE__ */ new WeakMap();
Se = /* @__PURE__ */ new WeakSet();
Rr = function() {
  ie(this, ii) && (URL.revokeObjectURL(ie(this, ii)), ti(this, ii, void 0));
};
To = function(e) {
  this._collapsed || (window.clearTimeout(ie(this, $i)), ti(this, $i, window.setTimeout(() => void Ge(this, Se, Mr).call(this, e), Wv)));
};
Mr = async function(e) {
  var t;
  if (ie(this, ft)) {
    (t = ie(this, xi)) == null || t.abort(), ti(this, xi, new AbortController()), Ge(this, Se, Sn).call(this, !0), this._error = void 0;
    try {
      const i = await Nc(
        e,
        {
          signal: ie(this, xi).signal,
          contentKey: ie(this, Jo),
          useSampleData: ie(this, Zo)
        },
        ie(this, ft).getToken
      );
      Ge(this, Se, Rr).call(this), ti(this, ii, URL.createObjectURL(i)), this._url = ie(this, ii);
    } catch (i) {
      if ((i == null ? void 0 : i.name) === "AbortError") return;
      this._error = i instanceof Error ? i.message : "The preview could not be rendered.";
    } finally {
      Ge(this, Se, Sn).call(this, !1);
    }
  }
};
Sn = function(e) {
  this._loading = e, this.dispatchEvent(new CustomEvent("di-preview-state", { bubbles: !0, composed: !0, detail: { busy: e } }));
};
ci.styles = M`
    :host {
      display: block;
      border-top: 1px solid var(--uui-color-border);
      background: var(--uui-color-surface);
    }

    .strip {
      padding: var(--uui-size-space-2) var(--uui-size-space-3);
    }

    /* The render on the left half, the Preview content picker on the right. */
    .content {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: var(--uui-size-space-4);
      align-items: start;
      margin-top: var(--uui-size-space-2);
    }

    .toggle {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-1);
      border: 0;
      background: none;
      color: var(--uui-color-text-alt);
      font: inherit;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      cursor: pointer;
      padding: 0;
    }

    /* Both sizes are custom properties so the design view can collapse the strip's reserved
       space on a short window - the shadow boundary means it cannot reach these rules directly.
       See the (max-height: 720px) block in di-design-view. */
    .body {
      display: flex;
      align-items: center;
      gap: var(--uui-size-space-3);
      min-width: 0;
      min-height: var(--di-preview-strip-body-min-height, 84px);
    }

    img {
      max-width: 100%;
      max-height: var(--di-preview-strip-image-max-height, 120px);
      border-radius: var(--uui-border-radius);
      box-shadow: var(--uui-shadow-depth-2);
      /* Behind the image, so a transparent render reads as transparent rather than as white. */
      ${hr}
    }

    @media (prefers-reduced-motion: no-preference) {
      img {
        animation: fade 160ms ease-out;
      }
    }

    @keyframes fade {
      from {
        opacity: 0;
      }
    }

    .error {
      color: var(--uui-color-danger);
      font-size: 12px;
    }

    .pending {
      color: var(--uui-color-text-alt);
      font-size: 12px;
    }
  `;
Ha([
  m()
], ci.prototype, "_url", 2);
Ha([
  m()
], ci.prototype, "_loading", 2);
Ha([
  m()
], ci.prototype, "_error", 2);
Ha([
  m()
], ci.prototype, "_collapsed", 2);
ci = Ha([
  F("di-preview-strip")
], ci);
var Uv = Object.defineProperty, Nv = Object.getOwnPropertyDescriptor, wp = (e) => {
  throw TypeError(e);
}, B = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? Nv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Uv(t, i, o), o;
}, Lr = (e, t, i) => t.has(e) || wp("Cannot " + i), _ = (e, t, i) => (Lr(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Wt = (e, t, i) => t.has(e) ? wp("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), ma = (e, t, i, a) => (Lr(e, t, "write to private field"), t.set(e, i), i), De = (e, t, i) => (Lr(e, t, "access private method"), i), C, Da, Sa, Ti, Pe, j, En, ms, $p, xp, In, Tp, kp, Dp, Cn, Sp, Ep, Ip, ko;
const Bv = 400;
let L = class extends R {
  constructor() {
    super(), Wt(this, j), Wt(this, C), Wt(this, Da), Wt(this, Sa), Wt(this, Ti), this._properties = [], this._linkedProperties = {}, this._linkedCaptions = {}, this._fonts = [], this._serverBounds = [], this._effectiveScale = 1, this._previewing = !1, this._snapEnabled = !0, this._showRulers = !0, this._showSafeArea = !1, this._showMeasured = !1, this._canUndo = !1, this._canRedo = !1, this._paletteCollapsed = sc(ac), Wt(this, Pe), this._treeAvailable = !1, this._treeCollapsed = sc(oc), Wt(this, ko, (e) => {
      var o;
      if (Ju(e)) return;
      const t = _(this, C);
      if (!t) return;
      const i = e.ctrlKey || e.metaKey;
      if (i && e.key.toLowerCase() === "z") {
        e.preventDefault(), e.shiftKey ? t.redo() : t.undo();
        return;
      }
      const a = _(this, j, En);
      if (a) {
        if (i && e.key.toLowerCase() === "d") {
          e.preventDefault(), t.duplicateLayer(a.key);
          return;
        }
        switch (e.key) {
          case "Delete":
          case "Backspace":
            e.preventDefault(), De(this, j, In).call(this, a.key);
            break;
          case "Escape":
            t.selectLayer(void 0);
            break;
          case "ArrowLeft":
          case "ArrowRight":
          case "ArrowUp":
          case "ArrowDown": {
            e.preventDefault();
            const s = e.shiftKey ? 10 : 1, n = e.key === "ArrowLeft" ? -s : e.key === "ArrowRight" ? s : 0, l = e.key === "ArrowUp" ? -s : e.key === "ArrowDown" ? s : 0, p = Ue(a.position, "x") ? 0 : n, y = Ue(a.position, "y") ? 0 : l;
            if (p === 0 && y === 0) break;
            t.updateLayer(a.key, {
              position: { ...a.position, x: a.position.x + p, y: a.position.y + y }
            });
            break;
          }
          case "[":
          case "]": {
            const s = ((o = this._template) == null ? void 0 : o.layers.findIndex((n) => n.key === a.key)) ?? -1;
            if (s < 0) return;
            e.preventDefault(), t.moveLayer(a.key, e.key === "]" ? s + 1 : s - 1);
            break;
          }
        }
      }
    }), this.consumeContext(Y, (e) => {
      ma(this, Da, e);
    }), this.consumeContext(mh, (e) => {
      var t;
      (t = _(this, Pe)) == null || t.restore(), ma(this, Pe, new $g(e == null ? void 0 : e.getHostElement())), this._treeAvailable = _(this, Pe).available, this._treeCollapsed && this.isConnected && _(this, Pe).collapse();
    }), this.consumeContext(At, (e) => {
      ma(this, C, e), e && (this.observe(e.template, (t) => {
        this._template = t, t && (De(this, j, Tp).call(this, t), De(this, j, kp).call(this, t), De(this, j, Dp).call(this));
      }), this.observe(e.selectedLayerKey, (t) => {
        this._selectedKey = t;
      }), this.observe(e.properties, (t) => {
        this._properties = t ?? [];
      }), this.observe(e.linkedCaptions, (t) => {
        this._linkedCaptions = t ?? {};
      }), this.observe(e.linkedProperties, (t) => {
        this._linkedProperties = t ?? {};
      }), this.observe(e.fonts, (t) => {
        this._fonts = t ?? [];
      }), this.observe(e.serverBounds, (t) => {
        this._serverBounds = t ?? [];
      }), this.observe(e.canUndo, (t) => {
        this._canUndo = t ?? !1;
      }), this.observe(e.canRedo, (t) => {
        this._canRedo = t ?? !1;
      }));
    });
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), window.addEventListener("keydown", _(this, ko)), this._treeCollapsed && ((e = _(this, Pe)) == null || e.collapse());
  }
  disconnectedCallback() {
    var e, t;
    super.disconnectedCallback(), window.removeEventListener("keydown", _(this, ko)), (e = _(this, Pe)) == null || e.restore(), window.clearTimeout(_(this, Sa)), (t = _(this, Ti)) == null || t.abort();
  }
  // ------------------------------------------------------------------ rendering
  render() {
    return this._template ? r`
      <div
        class="layout ${this._paletteCollapsed ? "palette-collapsed" : ""}"
        @di-palette-toggle=${(e) => {
      this._paletteCollapsed = e.detail.collapsed, nc(ac, this._paletteCollapsed);
    }}
        @di-layer-change=${(e) => {
      var t;
      return (t = _(this, C)) == null ? void 0 : t.updateLayer(e.detail.key, e.detail.patch);
    }}
        @di-canvas-change=${(e) => {
      var t;
      return (t = _(this, C)) == null ? void 0 : t.updateCanvas(e.detail.patch);
    }}
        @di-layer-select=${(e) => {
      var t;
      return (t = _(this, C)) == null ? void 0 : t.selectLayer(e.detail.key);
    }}
        @di-layer-delete=${(e) => De(this, j, In).call(this, e.detail.key)}
        @di-layer-detach=${(e) => De(this, j, xp).call(this, e.detail.key, e.detail.axis)}
        @di-layer-duplicate=${(e) => {
      var t;
      return (t = _(this, C)) == null ? void 0 : t.duplicateLayer(e.detail.key);
    }}
        @di-layer-move=${(e) => {
      var t;
      return (t = _(this, C)) == null ? void 0 : t.moveLayer(e.detail.key, e.detail.toIndex);
    }}
        @di-layer-visibility=${(e) => {
      var t;
      return (t = _(this, C)) == null ? void 0 : t.setLayerVisible(e.detail.key, e.detail.isVisible);
    }}
        @di-layer-lock=${(e) => {
      var t;
      return (t = _(this, C)) == null ? void 0 : t.setLayerLocked(e.detail.key, e.detail.isLocked);
    }}
        @di-transaction-begin=${() => {
      var e;
      return (e = _(this, C)) == null ? void 0 : e.beginTransaction();
    }}
        @di-transaction-end=${(e) => {
      var t, i;
      return (i = _(this, C)) == null ? void 0 : i.endTransaction(((t = e.detail) == null ? void 0 : t.moved) ?? !0);
    }}
        @di-palette-add=${(e) => De(this, j, Cn).call(this, e.detail.payload)}
        @di-palette-drop=${(e) => De(this, j, Cn).call(this, e.detail.payload, e.detail.x, e.detail.y, e.detail.targetKey)}
        @di-use-image-size=${De(this, j, Ip)}
        @di-request-preview=${() => {
      var e;
      return (e = _(this, j, $p)) == null ? void 0 : e.refresh();
    }}
        @di-preview-state=${(e) => {
      this._previewing = e.detail.busy;
    }}
        @di-scale-change=${(e) => {
      this._effectiveScale = e.detail.scale;
    }}
        @di-zoom-change=${(e) => {
      this._zoom = Math.max(qo.min, Math.min(qo.max, e.detail.zoom));
    }}
        @di-zoom-fit=${() => {
      var e;
      (e = _(this, j, ms)) == null || e.recentre(), this._zoom = void 0;
    }}
        @di-toggle-tree=${() => {
      var e, t;
      this._treeCollapsed = !this._treeCollapsed, this._treeCollapsed ? (e = _(this, Pe)) == null || e.collapse() : (t = _(this, Pe)) == null || t.restore(), nc(oc, this._treeCollapsed);
    }}
        @di-toggle-snap=${() => {
      this._snapEnabled = !this._snapEnabled;
    }}
        @di-toggle-rulers=${() => {
      this._showRulers = !this._showRulers;
    }}
        @di-toggle-safe-area=${() => {
      this._showSafeArea = !this._showSafeArea;
    }}
        @di-toggle-measured=${() => {
      this._showMeasured = !this._showMeasured;
    }}
        @di-undo=${() => {
      var e;
      return (e = _(this, C)) == null ? void 0 : e.undo();
    }}
        @di-redo=${() => {
      var e;
      return (e = _(this, C)) == null ? void 0 : e.redo();
    }}>
        <di-property-palette
          class="palette"
          .properties=${this._properties}
          .collapsed=${this._paletteCollapsed}>
        </di-property-palette>

        <div class="centre">
          <di-canvas-toolbar
            .effectiveScale=${this._effectiveScale}
            .snapEnabled=${this._snapEnabled}
            .showRulers=${this._showRulers}
            .showSafeArea=${this._showSafeArea}
            .showMeasured=${this._showMeasured}
            .canUndo=${this._canUndo}
            .canRedo=${this._canRedo}
            .previewing=${this._previewing}
            .treeAvailable=${this._treeAvailable}
            .treeCollapsed=${this._treeCollapsed}>
          </di-canvas-toolbar>

          <di-designer-canvas
            .template=${this._template}
            .selectedLayerKey=${this._selectedKey}
            .baseImageUrl=${this._baseImageUrl}
            .serverBounds=${this._serverBounds}
            .showMeasured=${this._showMeasured}
            .snapEnabled=${this._snapEnabled}
            .showRulers=${this._showRulers}
            .showSafeArea=${this._showSafeArea}
            .zoom=${this._zoom}>
          </di-designer-canvas>

          <di-preview-strip></di-preview-strip>
        </div>

        <div class="side">
          <di-layer-inspector
            .template=${this._template}
            .layer=${_(this, j, En)}
            .properties=${this._properties}
            .linkedProperties=${this._linkedProperties}
            .linkedCaptions=${this._linkedCaptions}
            .fonts=${this._fonts}
            .measured=${this._serverBounds.find((e) => e.key === this._selectedKey)}>
          </di-layer-inspector>

          <di-layers-panel .layers=${this._template.layers} .selectedLayerKey=${this._selectedKey}></di-layers-panel>
        </div>
      </div>
    ` : r`<div class="state"><uui-loader></uui-loader></div>`;
  }
};
C = /* @__PURE__ */ new WeakMap();
Da = /* @__PURE__ */ new WeakMap();
Sa = /* @__PURE__ */ new WeakMap();
Ti = /* @__PURE__ */ new WeakMap();
Pe = /* @__PURE__ */ new WeakMap();
j = /* @__PURE__ */ new WeakSet();
En = function() {
  var e;
  return (e = this._template) == null ? void 0 : e.layers.find((t) => t.key === this._selectedKey);
};
ms = function() {
  return this.renderRoot.querySelector("di-designer-canvas");
};
$p = function() {
  return this.renderRoot.querySelector("di-preview-strip");
};
xp = function(e, t) {
  var o, s, n;
  const i = (o = this._template) == null ? void 0 : o.layers.find((l) => l.key === e);
  if (!i) return;
  const a = (s = _(this, j, ms)) == null ? void 0 : s.resolvedPositionOf(e);
  (n = _(this, C)) == null || n.updateLayer(e, { position: Ws(i.position, t, a) });
};
In = function(e) {
  var i, a, o;
  const t = /* @__PURE__ */ new Map();
  for (const s of ((i = this._template) == null ? void 0 : i.layers) ?? []) {
    const n = (a = _(this, j, ms)) == null ? void 0 : a.resolvedPositionOf(s.key);
    n && t.set(s.key, n);
  }
  (o = _(this, C)) == null || o.removeLayer(e, t);
};
Tp = async function(e) {
  const t = e.layers.flatMap(
    (i) => i.type === "text" ? [i.style.fontKey] : i.type === "badges" ? [i.label.fontKey] : []
  );
  t.length > 0 && _(this, C) && await $f(t, _(this, C).getToken);
};
kp = async function(e) {
  const t = e.canvas.baseImage;
  if (t.kind === "path" && t.path) {
    this._baseImageUrl = t.path;
    return;
  }
  if (t.kind !== "media" || !t.mediaKey || !_(this, C)) {
    this._baseImageUrl = void 0;
    return;
  }
  const i = await jc(t.mediaKey, _(this, C).getToken).catch(() => {
  });
  this._baseImageUrl = i == null ? void 0 : i.url;
};
Dp = function() {
  window.clearTimeout(_(this, Sa)), ma(this, Sa, window.setTimeout(async () => {
    var t;
    const e = this._template;
    if (!(!e || !_(this, C))) {
      (t = _(this, Ti)) == null || t.abort(), ma(this, Ti, new AbortController());
      try {
        const i = await Bc(
          e,
          { signal: _(this, Ti).signal, useSampleData: !0 },
          _(this, C).getToken
        );
        _(this, C).setServerBounds(i.layers), _(this, C).setIssues(i.issues);
      } catch (i) {
        (i == null ? void 0 : i.name) !== "AbortError" && console.warn("[DynamicImages] Layout measurement failed", i);
      }
    }
  }, Bv));
};
Cn = function(e, t, i, a) {
  const o = this._template;
  if (!o || !_(this, C)) return;
  const s = { template: o, x: t, y: i, defaultFontKey: De(this, j, Ep).call(this) };
  if (e.kind === "property") {
    const l = $m(e.property, s);
    if (l.kind === "condition") {
      De(this, j, Sp).call(this, l.propertyAlias, l.propertyName, a);
      return;
    }
    _(this, C).addLayer(l.layer);
    return;
  }
  const n = e.layerType === "image" ? Yc(s, "Image") : e.layerType === "badges" ? Hc(s, "Badges", "") : e.layerType === "rect" ? _m(s, "Shape", e.preset) : qc(s, "Text", { kind: "static", text: "Text" });
  _(this, C).addLayer(n);
};
Sp = function(e, t, i) {
  var s, n, l, p;
  const a = i ?? this._selectedKey, o = (s = this._template) == null ? void 0 : s.layers.find((y) => y.key === a);
  if (!o) {
    (n = _(this, Da)) == null || n.peek("warning", {
      data: {
        headline: "Nothing to apply that to",
        message: "Drop a Yes/No property onto a layer, or select one first - it controls when that layer is shown."
      }
    });
    return;
  }
  (l = _(this, C)) == null || l.updateLayer(o.key, {
    visibility: { rule: "whenPropertyTruthy", propertyAlias: e }
  }), (p = _(this, Da)) == null || p.peek("positive", {
    data: { message: `'${o.name}' now shows only when '${t}' is ticked.` }
  });
};
Ep = function() {
  var t, i;
  const e = (t = this._template) == null ? void 0 : t.layers.flatMap(
    (a) => a.type === "text" ? [a.style.fontKey] : a.type === "badges" ? [a.label.fontKey] : []
  ).filter(Boolean);
  return (e == null ? void 0 : e[0]) ?? ((i = this._fonts[0]) == null ? void 0 : i.key);
};
Ip = async function() {
  var i;
  const e = (i = this._template) == null ? void 0 : i.canvas.baseImage;
  if ((e == null ? void 0 : e.kind) !== "media" || !e.mediaKey || !_(this, C)) return;
  const t = await jc(e.mediaKey, _(this, C).getToken).catch(() => {
  });
  t && _(this, C).updateCanvas({ width: t.width, height: t.height });
};
ko = /* @__PURE__ */ new WeakMap();
L.styles = M`
    :host {
      display: block;
      height: 100%;
      overflow: hidden;
    }

    .state {
      display: flex;
      justify-content: center;
      padding: var(--uui-size-layout-3);
    }

    .layout {
      display: grid;
      grid-template-columns: 250px 1fr 340px;
      height: 100%;
      min-height: 0;
    }

    /* A collapsed palette is a rail wide enough for its one expand button. */
    .layout.palette-collapsed {
      grid-template-columns: 40px 1fr 340px;
    }

    /* The canvas row has a floor. It used to be the only flexible row in the column, so it
       absorbed every shortfall: at a 1150x666 viewport the toolbar (91px) and preview strip
       (160px) left it 141px of column and it measured 650x0 - no stage at all, and no scrollbar
       to reveal one. With a floor the column scrolls instead, which is a far better failure mode
       than a crushed stage. */
    .centre {
      display: grid;
      grid-template-rows: auto minmax(240px, 1fr) auto;
      min-width: 0;
      min-height: 0;
      overflow: auto;
    }

    .side {
      display: grid;
      grid-template-rows: 1fr auto;
      min-height: 0;
    }

    /* Below this width the three columns stop being usable; the inspector and layers move under
       the canvas rather than squeezing it to nothing. */
    @media (max-width: 1280px) {
      .layout {
        grid-template-columns: 200px 1fr;
        /* The canvas row is guaranteed its share before the side block takes any. */
        grid-template-rows: minmax(320px, 1fr) auto;
      }

      .layout.palette-collapsed {
        grid-template-columns: 40px 1fr;
      }

      .side {
        grid-column: 1 / -1;
        grid-template-rows: auto auto;
        max-height: 40vh;
        overflow: auto;
      }
    }

    /* On a short window the preview strip's reserved space is what the canvas is short of, so
       give it back automatically rather than making the editor collapse the strip by hand -
       which the review measured as recovering the canvas to only 17px anyway. */
    @media (max-height: 720px) {
      di-preview-strip {
        --di-preview-strip-body-min-height: 0px;
        --di-preview-strip-image-max-height: 72px;
      }
    }

    @media (max-width: 860px) {
      .layout {
        grid-template-columns: 1fr;
      }

      .palette {
        max-height: 30vh;
      }

      /* One column, so the palette sits above the canvas in the row that has the canvas' floor.
         Folded away it is only as tall as its rail, and the floor moves down to the canvas. */
      .layout.palette-collapsed {
        grid-template-columns: 1fr;
        grid-template-rows: auto minmax(320px, 1fr) auto;
      }

      .layout.palette-collapsed .palette {
        height: auto;
      }
    }
  `;
B([
  m()
], L.prototype, "_template", 2);
B([
  m()
], L.prototype, "_selectedKey", 2);
B([
  m()
], L.prototype, "_properties", 2);
B([
  m()
], L.prototype, "_linkedProperties", 2);
B([
  m()
], L.prototype, "_linkedCaptions", 2);
B([
  m()
], L.prototype, "_fonts", 2);
B([
  m()
], L.prototype, "_serverBounds", 2);
B([
  m()
], L.prototype, "_baseImageUrl", 2);
B([
  m()
], L.prototype, "_zoom", 2);
B([
  m()
], L.prototype, "_effectiveScale", 2);
B([
  m()
], L.prototype, "_previewing", 2);
B([
  m()
], L.prototype, "_snapEnabled", 2);
B([
  m()
], L.prototype, "_showRulers", 2);
B([
  m()
], L.prototype, "_showSafeArea", 2);
B([
  m()
], L.prototype, "_showMeasured", 2);
B([
  m()
], L.prototype, "_canUndo", 2);
B([
  m()
], L.prototype, "_canRedo", 2);
B([
  m()
], L.prototype, "_paletteCollapsed", 2);
B([
  m()
], L.prototype, "_treeAvailable", 2);
B([
  m()
], L.prototype, "_treeCollapsed", 2);
L = B([
  F("di-design-view")
], L);
const jv = L, Kv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiDesignViewElement() {
    return L;
  },
  default: jv
}, Symbol.toStringTag, { value: "Module" }));
var Vv = Object.defineProperty, qv = Object.getOwnPropertyDescriptor, Cp = (e) => {
  throw TypeError(e);
}, ut = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? qv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Vv(t, i, o), o;
}, zr = (e, t, i) => t.has(e) || Cp("Cannot " + i), oe = (e, t, i) => (zr(e, t, "read from private field"), t.get(e)), Ji = (e, t, i) => t.has(e) ? Cp("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Ea = (e, t, i, a) => (zr(e, t, "write to private field"), t.set(e, i), i), ht = (e, t, i) => (zr(e, t, "access private method"), i), We, Ia, ki, ai, Re, Wr, Do, Op, Ap, Fp;
let _e = class extends R {
  constructor() {
    super(), Ji(this, Re), Ji(this, We), Ji(this, Ia), Ji(this, ki), Ji(this, ai), this._bounds = [], this._skipped = [], this._loading = !1, this._regenerating = !1, this.consumeContext(Y, (e) => {
      Ea(this, Ia, e);
    }), this.consumeContext(At, (e) => {
      Ea(this, We, e), e && (this.observe(e.template, (t) => {
        this._template = t;
      }), this.observe(e.sampleContentKey, (t) => {
        t !== this._contentKey && (this._contentKey = t, ht(this, Re, Do).call(this));
      }));
    });
  }
  connectedCallback() {
    super.connectedCallback(), ht(this, Re, Do).call(this);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = oe(this, ki)) == null || e.abort(), ht(this, Re, Wr).call(this);
  }
  render() {
    return this._template ? r`
      <div class="grid">
        <uui-box>
          <di-preview-content-picker></di-preview-content-picker>
        </uui-box>

        <uui-box headline="Preview">
          <div slot="header-actions" class="actions">
            <uui-button look="secondary" label="Re-render" ?disabled=${this._loading} @click=${() => ht(this, Re, Do).call(this)}>
              Re-render
            </uui-button>
            <uui-button look="secondary" label="Download this image" ?disabled=${!this._url} @click=${ht(this, Re, Ap)}>
              Download
            </uui-button>
          </div>

          ${this._loading ? r`<uui-loader-bar></uui-loader-bar>` : h}
          ${this._error ? r`<div class="error" role="alert"><uui-icon name="icon-alert"></uui-icon> ${this._error}</div>` : this._url ? r`<img class="render" src=${this._url} alt="Rendered preview of this template" />` : h}
        </uui-box>

        <uui-box headline="Resolved values">
          ${this._template.layers.length === 0 ? r`<p class="empty">This template has no layers yet.</p>` : r`<uui-table>
                <uui-table-head>
                  <uui-table-head-cell>Layer</uui-table-head-cell>
                  <uui-table-head-cell>Value</uui-table-head-cell>
                  <uui-table-head-cell>Position</uui-table-head-cell>
                  <uui-table-head-cell>Size</uui-table-head-cell>
                </uui-table-head>
                ${re(
      // A row per *template layer*, not per bounds. A layer that resolved to nothing
      // used to be dropped from this table entirely - no row, no note, no reason -
      // which is exactly when an editor most needs telling.
      this._template.layers,
      (e) => e.key,
      (e) => ht(this, Re, Fp).call(this, e)
    )}
              </uui-table>`}
        </uui-box>

        ${this._contentKey ? r`<uui-box headline="This page">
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
                @click=${ht(this, Re, Op)}>
                Regenerate this node
              </uui-button>
            </uui-box>` : h}
      </div>
    ` : r`<uui-loader></uui-loader>`;
  }
};
We = /* @__PURE__ */ new WeakMap();
Ia = /* @__PURE__ */ new WeakMap();
ki = /* @__PURE__ */ new WeakMap();
ai = /* @__PURE__ */ new WeakMap();
Re = /* @__PURE__ */ new WeakSet();
Wr = function() {
  oe(this, ai) && (URL.revokeObjectURL(oe(this, ai)), Ea(this, ai, void 0));
};
Do = async function() {
  var i;
  const e = this._template;
  if (!e || !oe(this, We)) return;
  (i = oe(this, ki)) == null || i.abort(), Ea(this, ki, new AbortController()), this._loading = !0, this._error = void 0;
  const t = {
    signal: oe(this, ki).signal,
    contentKey: this._contentKey,
    useSampleData: !this._contentKey,
    // Full size here - this view is where fidelity matters.
    scale: 1
  };
  try {
    const [a, o] = await Promise.all([
      Nc(e, t, oe(this, We).getToken),
      Bc(e, t, oe(this, We).getToken)
    ]);
    ht(this, Re, Wr).call(this), Ea(this, ai, URL.createObjectURL(a)), this._url = oe(this, ai), this._bounds = o.layers, this._skipped = o.skipped ?? [], oe(this, We).setServerBounds(o.layers), oe(this, We).setIssues(o.issues);
  } catch (a) {
    if ((a == null ? void 0 : a.name) === "AbortError") return;
    this._error = a instanceof Error ? a.message : "The preview could not be rendered.";
  } finally {
    this._loading = !1;
  }
};
Op = async function() {
  var e, t;
  if (!(!this._contentKey || !oe(this, We))) {
    this._regenerating = !0;
    try {
      const i = await zn(this._contentKey, oe(this, We).getToken), a = i.outcome === "generated" || i.outcome === "generateddraft";
      (e = oe(this, Ia)) == null || e.peek(a ? "positive" : "warning", {
        data: { message: i.message ?? i.outcome }
      });
    } catch (i) {
      (t = oe(this, Ia)) == null || t.peek("danger", {
        data: {
          headline: "The image could not be regenerated",
          message: i instanceof Error ? i.message : ""
        }
      });
    } finally {
      this._regenerating = !1;
    }
  }
};
Ap = function() {
  if (!this._url || !this._template) return;
  const e = document.createElement("a");
  e.href = this._url, e.download = `${this._template.alias || "preview"}.${this._template.output.format}`, e.click();
};
Fp = function(e) {
  var i;
  const t = this._bounds.find((a) => a.key === e.key);
  if (!t) {
    const a = (i = this._skipped.find((o) => o.key === e.key)) == null ? void 0 : i.reason;
    return r`
        <uui-table-row class="not-drawn">
          <uui-table-cell>${e.name || e.type}</uui-table-cell>
          <uui-table-cell colspan="3">
            <span class="reason">not drawn${a ? ` — ${a}` : ""}</span>
          </uui-table-cell>
        </uui-table-row>
      `;
  }
  return r`
      <uui-table-row>
        <uui-table-cell>${e.name || e.type}</uui-table-cell>
        <uui-table-cell>
          ${t.resolvedText ?? r`<em>—</em>`}
          ${t.truncated ? r`<uui-tag color="warning" look="secondary">truncated</uui-tag>` : h}
        </uui-table-cell>
        <uui-table-cell>${Math.round(t.x)}, ${Math.round(t.y)}</uui-table-cell>
        <uui-table-cell>${Math.round(t.width)} × ${Math.round(t.height)}</uui-table-cell>
      </uui-table-row>
    `;
};
_e.styles = M`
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
      max-width: 100%;
      border-radius: var(--uui-border-radius);
      box-shadow: var(--uui-shadow-depth-2);
      /* Behind the image, so a transparent render reads as transparent rather than as white. */
      ${hr}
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
ut([
  m()
], _e.prototype, "_template", 2);
ut([
  m()
], _e.prototype, "_contentKey", 2);
ut([
  m()
], _e.prototype, "_bounds", 2);
ut([
  m()
], _e.prototype, "_skipped", 2);
ut([
  m()
], _e.prototype, "_url", 2);
ut([
  m()
], _e.prototype, "_loading", 2);
ut([
  m()
], _e.prototype, "_error", 2);
ut([
  m()
], _e.prototype, "_regenerating", 2);
_e = ut([
  F("di-preview-view")
], _e);
const Yv = _e, Hv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiPreviewViewElement() {
    return _e;
  },
  default: Yv
}, Symbol.toStringTag, { value: "Module" }));
var Gv = Object.defineProperty, Xv = Object.getOwnPropertyDescriptor, Pp = (e) => {
  throw TypeError(e);
}, Ga = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? Xv(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && Gv(t, i, o), o;
}, Ur = (e, t, i) => t.has(e) || Pp("Cannot " + i), ae = (e, t, i) => (Ur(e, t, "read from private field"), i ? i.call(e) : t.get(e)), vc = (e, t, i) => t.has(e) ? Pp("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), Jv = (e, t, i, a) => (Ur(e, t, "write to private field"), t.set(e, i), i), bi = (e, t, i) => (Ur(e, t, "access private method"), i), pe, ge, Rp, Mp, Qo, Lp, zp, Wp, Up, Np, Bp;
let ot = class extends R {
  constructor() {
    super(), vc(this, ge), vc(this, pe), this._properties = [], this._showAdvanced = !1, this.consumeContext(At, (e) => {
      Jv(this, pe, e), e && (Uc(e.getToken).then((t) => this._documentTypes = t).catch(() => this._documentTypes = []), this.observe(e.template, (t) => {
        this._template = t;
      }), this.observe(e.properties, (t) => {
        this._properties = t ?? [];
      }));
    });
  }
  render() {
    return this._template ? r`
      <div class="grid">
        ${bi(this, ge, Wp).call(this)} ${bi(this, ge, Up).call(this)} ${bi(this, ge, Np).call(this)} ${bi(this, ge, Bp).call(this)}
      </div>
    ` : r`<uui-loader></uui-loader>`;
  }
};
pe = /* @__PURE__ */ new WeakMap();
ge = /* @__PURE__ */ new WeakSet();
Rp = function() {
  return this._properties.filter((e) => e.classification === "media");
};
Mp = function() {
  var t;
  const e = new Map((this._documentTypes ?? []).map((i) => [i.alias, i.key]));
  return (((t = this._template) == null ? void 0 : t.docTypeAliases) ?? []).map((i) => e.get(i)).filter((i) => !!i);
};
Qo = function() {
  var t;
  if (!this._documentTypes) return [];
  const e = new Set(this._documentTypes.map((i) => i.alias));
  return (((t = this._template) == null ? void 0 : t.docTypeAliases) ?? []).filter((i) => !e.has(i));
};
Lp = async function(e) {
  var o, s;
  const t = e.target.selection, i = new Map((this._documentTypes ?? []).map((n) => [n.key, n.alias])), a = [
    ...t.map((n) => i.get(n)).filter((n) => !!n),
    ...ae(this, ge, Qo)
  ].filter((n, l, p) => p.indexOf(n) === l);
  (o = ae(this, pe)) == null || o.updateTemplateFields({ docTypeAliases: a }), await ((s = ae(this, pe)) == null ? void 0 : s.reloadProperties());
};
zp = function(e) {
  var i;
  const t = e.target.selection;
  (i = ae(this, pe)) == null || i.updateOutput({ mediaFolderKey: t[0] ?? null });
};
Wp = function() {
  const e = this._template;
  return r`
      <uui-box headline="Applies to">
        <umb-property-layout label="Document types" description="Publishing one of these generates the image.">
          <div slot="editor">
            ${this._documentTypes ? r`<umb-input-document-type
                  .documentTypesOnly=${!0}
                  .selection=${ae(this, ge, Mp)}
                  @change=${bi(this, ge, Lp)}></umb-input-document-type>` : r`<uui-loader-bar></uui-loader-bar>`}
            ${ae(this, ge, Qo).length > 0 ? r`<p class="note">
                  Also targets ${ae(this, ge, Qo).join(", ")}, which no document type has any more.
                </p>` : h}
          </div>
        </umb-property-layout>

        <umb-property-layout
          label="Target property"
          description="The media picker the generated image is written to.">
          <uui-select
            slot="editor"
            class="full"
            label="Target property"
            .value=${e.targetPropertyAlias}
            .options=${[
    { name: "- none -", value: "" },
    ...ae(this, ge, Rp).map((t) => ({
      name: `${t.name} (${t.alias})`,
      value: t.alias,
      selected: t.alias === e.targetPropertyAlias
    }))
  ]}
            @change=${(t) => {
    var i;
    return (i = ae(this, pe)) == null ? void 0 : i.updateTemplateFields({
      targetPropertyAlias: t.target.value
    });
  }}>
          </uui-select>
        </umb-property-layout>

        <umb-property-layout label="Enabled" description="Disabled templates never run.">
          <uui-toggle
            slot="editor"
            ?checked=${e.isEnabled}
            @change=${(t) => {
    var i;
    return (i = ae(this, pe)) == null ? void 0 : i.updateTemplateFields({ isEnabled: t.target.checked });
  }}>
          </uui-toggle>
        </umb-property-layout>
      </uui-box>
    `;
};
Up = function() {
  const e = this._template;
  return r`
      <uui-box headline="Output">
        <umb-property-layout
          label="Media folder"
          description="Where generated images are saved. Empty = the media root.">
          <umb-input-media
            slot="editor"
            max="1"
            folder-filter="foldersOnly"
            .selection=${e.output.mediaFolderKey ? [e.output.mediaFolderKey] : []}
            @change=${bi(this, ge, zp)}></umb-input-media>
        </umb-property-layout>

        <umb-property-layout label="File name" description="Tokens: {name}, {template}.">
          <uui-input
            slot="editor"
            .value=${e.output.fileNamePattern}
            @change=${(t) => {
    var i;
    return (i = ae(this, pe)) == null ? void 0 : i.updateOutput({ fileNamePattern: t.target.value });
  }}>
          </uui-input>
        </umb-property-layout>

        <umb-property-layout label="Format">
          <uui-select
            slot="editor"
            .value=${e.output.format}
            .options=${["png", "jpeg", "webp"].map((t) => ({
    name: t.toUpperCase(),
    value: t,
    selected: t === e.output.format
  }))}
            @change=${(t) => {
    var i;
    return (i = ae(this, pe)) == null ? void 0 : i.updateOutput({
      format: t.target.value
    });
  }}>
          </uui-select>
        </umb-property-layout>

        ${e.output.format === "png" ? h : r`<umb-property-layout label="Quality" description="1-100. Ignored for PNG.">
              <uui-input
                slot="editor"
                type="number"
                min="1"
                max="100"
                .value=${String(e.output.quality)}
                @change=${(t) => {
    var i;
    return (i = ae(this, pe)) == null ? void 0 : i.updateOutput({ quality: Number(t.target.value) });
  }}>
              </uui-input>
            </umb-property-layout>`}
      </uui-box>
    `;
};
Np = function() {
  const e = this._template;
  return r`
      <uui-box headline="When to run">
        <umb-property-layout label="On publish" description="Generate the image as the content is published.">
          <uui-toggle
            slot="editor"
            ?checked=${e.trigger.onPublish}
            @change=${(t) => {
    var i;
    return (i = ae(this, pe)) == null ? void 0 : i.updateTrigger({ onPublish: t.target.checked });
  }}>
          </uui-toggle>
        </umb-property-layout>

        <umb-property-layout
          label="Only when empty"
          description="Leave on so an image an editor picked by hand is never overwritten.">
          <uui-toggle
            slot="editor"
            ?checked=${e.trigger.onlyWhenEmpty}
            @change=${(t) => {
    var i;
    return (i = ae(this, pe)) == null ? void 0 : i.updateTrigger({ onlyWhenEmpty: t.target.checked });
  }}>
          </uui-toggle>
        </umb-property-layout>
      </uui-box>
    `;
};
Bp = function() {
  const e = this._template;
  return r`
      <uui-box headline="Advanced">
        <umb-property-layout label="Alias" description="Used by export, import and file sync.">
          <uui-input
            slot="editor"
            .value=${e.alias}
            placeholder="Generated from the name"
            @change=${(t) => {
    var i;
    return (i = ae(this, pe)) == null ? void 0 : i.updateTemplateFields({ alias: t.target.value });
  }}>
          </uui-input>
        </umb-property-layout>

        <umb-property-layout label="Template JSON" description="Read-only. This is what export writes.">
          <div slot="editor">
            <uui-button
              look="secondary"
              label="${this._showAdvanced ? "Hide" : "Show"} the template JSON"
              @click=${() => {
    this._showAdvanced = !this._showAdvanced;
  }}>
              ${this._showAdvanced ? "Hide" : "Show"} JSON
            </uui-button>
            ${this._showAdvanced ? r`<pre class="json">${JSON.stringify(e, null, 2)}</pre>` : h}
          </div>
        </umb-property-layout>
      </uui-box>
    `;
};
ot.styles = M`
    :host {
      display: block;
      padding: var(--uui-size-layout-1);
    }

    .grid {
      display: grid;
      gap: var(--uui-size-layout-1);
      max-width: 1100px;
    }

    uui-select.full {
      width: 100%;
    }

    .note {
      margin: var(--uui-size-space-3) 0 0;
      color: var(--uui-color-text-alt);
    }

    .json {
      margin-top: var(--uui-size-space-3);
      padding: var(--uui-size-space-4);
      background: var(--uui-color-surface-alt);
      border: 1px solid var(--uui-color-border);
      border-radius: var(--uui-border-radius);
      max-height: 420px;
      overflow: auto;
      font-size: 12px;
    }
  `;
Ga([
  m()
], ot.prototype, "_template", 2);
Ga([
  m()
], ot.prototype, "_properties", 2);
Ga([
  m()
], ot.prototype, "_showAdvanced", 2);
Ga([
  m()
], ot.prototype, "_documentTypes", 2);
ot = Ga([
  F("di-settings-view")
], ot);
const Zv = ot, Qv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiSettingsViewElement() {
    return ot;
  },
  default: Zv
}, Symbol.toStringTag, { value: "Module" }));
var eb = Object.defineProperty, tb = Object.getOwnPropertyDescriptor, jp = (e) => {
  throw TypeError(e);
}, Xa = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? tb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && eb(t, i, o), o;
}, Nr = (e, t, i) => t.has(e) || jp("Cannot " + i), bc = (e, t, i) => (Nr(e, t, "read from private field"), t.get(e)), _c = (e, t, i) => t.has(e) ? jp("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), ib = (e, t, i, a) => (Nr(e, t, "write to private field"), t.set(e, i), i), wc = (e, t, i) => (Nr(e, t, "access private method"), i), Ca, So, On;
let st = class extends R {
  constructor() {
    super(), _c(this, So), _c(this, Ca), this._loading = !0, this._onlyMissing = !1, this.consumeContext(At, (e) => {
      ib(this, Ca, e), e && this.observe(e.template, (t) => {
        const i = !this._template;
        this._template = t, t && i && wc(this, So, On).call(this);
      });
    });
  }
  render() {
    if (this._loading) return r`<uui-loader></uui-loader>`;
    if (!this._usage) return r`<p class="empty">Save the template to see which content it applies to.</p>`;
    const e = this._onlyMissing ? this._usage.items.filter((t) => !t.hasImage) : this._usage.items;
    return r`
      <uui-box headline="Content using this template">
        <div slot="header-actions">
          <uui-button look="secondary" label="Reload" @click=${() => wc(this, So, On).call(this)}>Reload</uui-button>
        </div>

        <p class="summary">
          <strong>${this._usage.withImageOnPage}</strong> of the
          <strong>${this._usage.items.length}</strong> shown have an image.
          ${this._usage.total > this._usage.items.length ? r`<span class="muted">${this._usage.total} in total.</span>` : h}
        </p>

        <uui-toggle
          label="Only show the ones without an image"
          ?checked=${this._onlyMissing}
          @change=${(t) => {
      this._onlyMissing = t.target.checked;
    }}>
          Only without an image
        </uui-toggle>

        ${e.length === 0 ? r`<p class="empty">Nothing to show.</p>` : r`<uui-table>
              <uui-table-head>
                <uui-table-head-cell>Name</uui-table-head-cell>
                <uui-table-head-cell>Image</uui-table-head-cell>
                <uui-table-head-cell>State</uui-table-head-cell>
              </uui-table-head>
              ${re(
      e,
      (t) => t.key,
      (t) => r`
                  <uui-table-row>
                    <uui-table-cell>${t.name}</uui-table-cell>
                    <uui-table-cell>
                      ${t.hasImage ? r`<uui-tag color="positive" look="secondary">Has one</uui-tag>` : r`<uui-tag color="warning" look="secondary">Missing</uui-tag>`}
                    </uui-table-cell>
                    <uui-table-cell>${t.isPublished ? "Published" : "Draft"}</uui-table-cell>
                  </uui-table-row>
                `
    )}
            </uui-table>`}
      </uui-box>
    `;
  }
};
Ca = /* @__PURE__ */ new WeakMap();
So = /* @__PURE__ */ new WeakSet();
On = async function() {
  const e = this._template;
  if (!(!e || !bc(this, Ca))) {
    this._loading = !0;
    try {
      this._usage = await hm(e.key, bc(this, Ca).getToken);
    } catch (t) {
      console.error("[DynamicImages] Failed to load usage", t), this._usage = void 0;
    } finally {
      this._loading = !1;
    }
  }
};
st.styles = M`
    :host {
      display: block;
      padding: var(--uui-size-layout-1);
      overflow: auto;
    }

    .summary {
      margin: 0 0 var(--uui-size-space-3);
    }

    .summary .muted {
      color: var(--uui-color-text-alt);
    }

    .empty {
      color: var(--uui-color-text-alt);
    }
  `;
Xa([
  m()
], st.prototype, "_template", 2);
Xa([
  m()
], st.prototype, "_usage", 2);
Xa([
  m()
], st.prototype, "_loading", 2);
Xa([
  m()
], st.prototype, "_onlyMissing", 2);
st = Xa([
  F("di-usage-view")
], st);
const ab = st, ob = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiUsageViewElement() {
    return st;
  },
  default: ab
}, Symbol.toStringTag, { value: "Module" })), sb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  api: ya,
  default: ya
}, Symbol.toStringTag, { value: "Module" }));
var Tt, Qt;
class As extends lh {
  constructor(i, a) {
    super(i, a);
    $(this, Tt);
    $(this, Qt);
    this.consumeContext(Y, (o) => {
      v(this, Tt, o);
    }), this.consumeContext(At, (o) => {
      v(this, Qt, o);
    });
  }
  async execute() {
    var o, s, n;
    const i = c(this, Qt), a = i == null ? void 0 : i.getData();
    if (!(!i || !a)) {
      if (i.getIsNew()) {
        (o = c(this, Tt)) == null || o.peek("warning", { data: { message: "Save the template before regenerating." } });
        return;
      }
      await Ic(this._host, {
        headline: `Regenerate every image for '${a.name}'?`,
        content: "Each node's existing image file is replaced in place, so links keep working. This can take a while on a large site.",
        confirmLabel: "Regenerate",
        color: "warning"
      });
      try {
        const l = await Kc(a.key, !1, i.getToken);
        (s = c(this, Tt)) == null || s.peek("positive", {
          data: { message: `Regenerating ${l.total} item(s)…` }
        }), await bu(l, i.getToken, c(this, Tt));
      } catch (l) {
        (n = c(this, Tt)) == null || n.peek("danger", {
          data: {
            headline: "Regeneration could not be started",
            message: l instanceof Error ? l.message : ""
          }
        });
      }
    }
  }
  /** Exposed so a future progress UI can stop a long run; the endpoint already supports it. */
  async cancel(i) {
    c(this, Qt) && await pm(i, c(this, Qt).getToken);
  }
}
Tt = new WeakMap(), Qt = new WeakMap();
const nb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiRegenerateWorkspaceAction: As,
  api: As,
  default: As
}, Symbol.toStringTag, { value: "Module" }));
var La, Wi;
class Fs extends di {
  constructor(i, a) {
    super(i, a);
    $(this, La);
    $(this, Wi);
    this.consumeContext(Oe, (o) => {
      v(this, La, o);
    }), this.consumeContext(Y, (o) => {
      v(this, Wi, o);
    });
  }
  async execute() {
    var a, o;
    const i = this.args.unique;
    if (i)
      try {
        const s = await zn(i, () => {
          var l;
          return (l = c(this, La)) == null ? void 0 : l.getLatestToken();
        }), n = s.outcome === "generated" || s.outcome === "generateddraft";
        (a = c(this, Wi)) == null || a.peek(n ? "positive" : "warning", {
          data: {
            headline: "Dynamic Images",
            message: n ? s.message ?? "The image has been regenerated." : s.message ?? s.outcome
          }
        });
      } catch (s) {
        const n = s instanceof oi && s.status === 404;
        (o = c(this, Wi)) == null || o.peek(n ? "warning" : "danger", {
          data: {
            headline: "Dynamic Images",
            message: s instanceof oi ? s.detail ?? s.message : "The image could not be regenerated."
          }
        });
      }
  }
}
La = new WeakMap(), Wi = new WeakMap();
const rb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiRegenerateDocumentEntityAction: Fs,
  api: Fs,
  default: Fs
}, Symbol.toStringTag, { value: "Module" }));
var za, ei, Wa, Ui;
class Ps extends fh {
  constructor(i, a) {
    super(i, a);
    $(this, za);
    $(this, ei);
    $(this, Wa);
    $(this, Ui);
    this.consumeContext(Oe, (o) => {
      v(this, za, o);
    }), this.consumeContext(Y, (o) => {
      v(this, ei, o);
    }), this.consumeContext(gh, (o) => {
      v(this, Wa, o);
    }), this.consumeContext(vh, (o) => {
      v(this, Ui, (o == null ? void 0 : o.getUnique()) ?? void 0);
    });
  }
  async execute() {
    var i, a, o, s;
    if (!c(this, Ui)) {
      (i = c(this, ei)) == null || i.peek("warning", { data: { message: "Save this page before regenerating its image." } });
      return;
    }
    try {
      const n = await zn(c(this, Ui), () => {
        var l;
        return (l = c(this, za)) == null ? void 0 : l.getLatestToken();
      });
      n.propertyValue && ((a = c(this, Wa)) == null || a.setValue(JSON.parse(n.propertyValue))), (o = c(this, ei)) == null || o.peek("positive", {
        data: {
          headline: "Dynamic Images",
          message: n.message ?? "The image has been regenerated."
        }
      });
    } catch (n) {
      const l = n instanceof oi && n.status === 404;
      (s = c(this, ei)) == null || s.peek(l ? "warning" : "danger", {
        data: {
          headline: "Dynamic Images",
          message: n instanceof oi ? n.detail ?? n.message : "The image could not be regenerated."
        }
      });
    }
  }
}
za = new WeakMap(), ei = new WeakMap(), Wa = new WeakMap(), Ui = new WeakMap();
const lb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DiRegeneratePropertyAction: Ps,
  api: Ps,
  default: Ps
}, Symbol.toStringTag, { value: "Module" }));
var cb = Object.defineProperty, ub = Object.getOwnPropertyDescriptor, Kp = (e) => {
  throw TypeError(e);
}, dt = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? ub(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && cb(t, i, o), o;
}, Br = (e, t, i) => t.has(e) || Kp("Cannot " + i), Ze = (e, t, i) => (Br(e, t, "read from private field"), i ? i.call(e) : t.get(e)), Rs = (e, t, i) => t.has(e) ? Kp("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, i), db = (e, t, i, a) => (Br(e, t, "write to private field"), t.set(e, i), i), ce = (e, t, i) => (Br(e, t, "access private method"), i), Eo, Ja, U, ys, Io, Vp, qp, Yp, jr, Hp, Gp, Xp, Jp, Zp, Qp, eh, th;
const pb = [100, 200, 300, 400, 500, 600, 700, 800, 900], hb = [
  { value: "google", name: "Google Fonts" },
  { value: "bunny", name: "Bunny Fonts" },
  { value: "direct", name: "A direct URL to a font file" }
];
let we = class extends Oc {
  constructor() {
    super(), Rs(this, U), Rs(this, Eo), this._busy = !1, this._path = "", this._provider = "google", this._family = "", this._weights = /* @__PURE__ */ new Set([400]), this._italic = !1, this._url = "", Rs(this, Ja, () => {
      var e;
      return (e = Ze(this, Eo)) == null ? void 0 : e.getLatestToken();
    }), this.consumeContext(Oe, (e) => {
      db(this, Eo, e);
    });
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this.data) != null && e.familyName && (this._family = this.data.familyName);
  }
  render() {
    var t;
    const e = !((t = this.data) != null && t.mode);
    return r`
      <umb-body-layout headline=${ce(this, U, Xp).call(this)}>
        ${ce(this, U, Io).call(this, "upload") ? ce(this, U, Jp).call(this, e) : h}
        ${ce(this, U, Io).call(this, "path") ? ce(this, U, Zp).call(this, e) : h}
        ${ce(this, U, Io).call(this, "web") ? ce(this, U, Qp).call(this, e) : h}

        ${this._error ? r`<p class="error" role="alert">${this._error}</p>` : h}
        ${this._busy ? r`<uui-loader-bar></uui-loader-bar>` : h}

        <div slot="actions">
          <uui-button look="secondary" label="Cancel" @click=${() => this._rejectModal()}>Cancel</uui-button>
        </div>
      </umb-body-layout>
    `;
  }
};
Eo = /* @__PURE__ */ new WeakMap();
Ja = /* @__PURE__ */ new WeakMap();
U = /* @__PURE__ */ new WeakSet();
ys = function() {
  var e, t;
  return { familyKey: ((e = this.data) == null ? void 0 : e.familyKey) ?? null, parentKey: ((t = this.data) == null ? void 0 : t.parentKey) ?? null };
};
Io = function(e) {
  var t;
  return !((t = this.data) != null && t.mode) || this.data.mode === e;
};
Vp = function(e) {
  var i;
  const t = ((i = e.detail) == null ? void 0 : i.files) ?? [];
  ce(this, U, qp).call(this, t);
};
qp = async function(e) {
  if (e.length !== 0) {
    this._busy = !0, this._error = void 0;
    try {
      for (const t of e)
        await Kh(t, Ze(this, Ja), Ze(this, U, ys));
      this.value = { uploaded: !0 }, this._submitModal();
    } catch (t) {
      this._error = t instanceof Error ? t.message : "The font could not be uploaded.";
    } finally {
      this._busy = !1;
    }
  }
};
Yp = async function() {
  if (this._path.trim()) {
    this._busy = !0, this._error = void 0;
    try {
      await Vh(this._path.trim(), Ze(this, Ja), Ze(this, U, ys)), this.value = { uploaded: !0 }, this._submitModal();
    } catch (e) {
      this._error = e instanceof Error ? e.message : "That path could not be registered.";
    } finally {
      this._busy = !1;
    }
  }
};
jr = function() {
  return this._provider === "direct" ? this._url.trim().length > 0 : this._family.trim().length > 0 && this._weights.size > 0;
};
Hp = async function() {
  if (Ze(this, U, jr)) {
    this._busy = !0, this._error = void 0;
    try {
      const e = await qh(
        this._provider === "direct" ? { provider: "direct", includeItalic: !1, url: this._url.trim() } : {
          provider: this._provider,
          family: this._family.trim(),
          weights: [...this._weights].sort((t, i) => t - i),
          includeItalic: this._italic
        },
        Ze(this, Ja),
        Ze(this, U, ys)
      );
      this.value = { uploaded: !0, warnings: e.errors }, this._submitModal();
    } catch (e) {
      this._error = e instanceof Error && "detail" in e && typeof e.detail == "string" ? e.detail : e instanceof Error ? e.message : "That web font could not be added.";
    } finally {
      this._busy = !1;
    }
  }
};
Gp = function(e, t) {
  const i = new Set(this._weights);
  t ? i.add(e) : i.delete(e), this._weights = i;
};
Xp = function() {
  var t, i, a;
  const e = (t = this.data) != null && t.familyName ? ` to ${this.data.familyName}` : "";
  switch ((i = this.data) == null ? void 0 : i.mode) {
    case "upload":
      return `Upload a font file${e}`;
    case "web":
      return `Add a web font${e}`;
    case "path":
      return `Register a font in wwwroot${e}`;
    default:
      return (a = this.data) != null && a.familyName ? `Add a variant to ${this.data.familyName}` : "Add a font";
  }
};
Jp = function(e) {
  return r`
        <uui-box headline=${e ? "Upload a file" : "File"}>
          <!-- uui-file-dropzone rather than a raw <input type="file">: the native
               "Choose files | No file chosen" control looked out of place beside the uui-styled
               inputs in the same dialog. It is what umb-input-dropzone is built on in core, so
               this borrows the control without core's media upload manager. -->
          <uui-file-dropzone
            accept=".ttf,.otf,.woff2,.woff"
            multiple
            label="Drop font files here, or click to browse"
            ?disabled=${this._busy}
            @change=${ce(this, U, Vp)}>
          </uui-file-dropzone>
          <p class="hint">
            .ttf, .otf, .woff2 or .woff. The family name and weight are read from the file. Uploads are stored in the
            media library, so they work on Umbraco Cloud and transfer with Deploy.
          </p>
        </uui-box>
    `;
};
Zp = function(e) {
  return r`
        <uui-box headline=${e ? "Or register a path in wwwroot" : "Path in wwwroot"}>
          <uui-input
            label="Path"
            placeholder="/assets/fonts/Inter-Regular.ttf"
            .value=${this._path}
            ?disabled=${this._busy}
            @input=${(t) => {
    this._path = t.target.value;
  }}>
          </uui-input>
          <uui-button
            look="secondary"
            label="Register this path"
            ?disabled=${this._busy || !this._path.trim()}
            @click=${ce(this, U, Yp)}>
            Register
          </uui-button>
        </uui-box>
    `;
};
Qp = function(e) {
  return r`
        <uui-box headline=${e ? "Or use a web font" : "Web font"}>
          <uui-select
            label="Provider"
            .value=${this._provider}
            .options=${hb.map((t) => ({
    name: t.name,
    value: t.value,
    selected: t.value === this._provider
  }))}
            ?disabled=${this._busy}
            @change=${(t) => {
    this._provider = t.target.value;
  }}>
          </uui-select>

          ${this._provider === "direct" ? ce(this, U, th).call(this) : ce(this, U, eh).call(this)}

          <uui-button
            look="secondary"
            label="Add this web font"
            ?disabled=${this._busy || !Ze(this, U, jr)}
            @click=${ce(this, U, Hp)}>
            Add web font
          </uui-button>
        </uui-box>
    `;
};
eh = function() {
  return r`
      <uui-input
        label="Family"
        placeholder="Inter"
        .value=${this._family}
        ?disabled=${this._busy}
        @input=${(e) => {
    this._family = e.target.value;
  }}>
      </uui-input>

      <div class="weights" role="group" aria-label="Weights">
        ${re(
    pb,
    (e) => e,
    (e) => r`
            <uui-checkbox
              label=${String(e)}
              ?checked=${this._weights.has(e)}
              ?disabled=${this._busy}
              @change=${(t) => ce(this, U, Gp).call(this, e, t.target.checked)}>
              ${e}
            </uui-checkbox>
          `
  )}
      </div>

      <uui-toggle
        label="Include italic"
        ?checked=${this._italic}
        ?disabled=${this._busy}
        @change=${(e) => {
    this._italic = e.target.checked;
  }}>
        Include italic
      </uui-toggle>

      <p class="hint">
        One font is added per weight (and per italic). The family name is the one the provider uses - type it as it
        appears on their site. The file is fetched from the provider the first time each server needs it and cached
        there; it is not stored in the media library.
        ${this._provider === "bunny" ? r`<br />Bunny Fonts serve the Latin subset only, so accented Latin renders but other scripts do not.` : h}
      </p>
    `;
};
th = function() {
  return r`
      <uui-input
        label="Font file URL"
        placeholder="https://cdn.example.com/fonts/Inter-Bold.ttf"
        .value=${this._url}
        ?disabled=${this._busy}
        @input=${(e) => {
    this._url = e.target.value;
  }}>
      </uui-input>
      <p class="hint">
        An https URL to a static .ttf, .otf, .woff2 or .woff file - not a stylesheet, and not a variable font, which
        would render at its default weight. The family name and weight are read from the file.
      </p>
    `;
};
we.styles = M`
    uui-box {
      margin-bottom: var(--uui-size-space-4);
    }

    uui-input,
    uui-select {
      width: 100%;
      margin-bottom: var(--uui-size-space-3);
    }

    .weights {
      display: flex;
      flex-wrap: wrap;
      gap: var(--uui-size-space-2) var(--uui-size-space-4);
      margin-bottom: var(--uui-size-space-3);
    }

    uui-toggle {
      margin-bottom: var(--uui-size-space-3);
    }

    .hint {
      margin: var(--uui-size-space-3) 0 0;
      font-size: 12px;
      color: var(--uui-color-text-alt);
    }

    .error {
      color: var(--uui-color-danger);
    }
  `;
dt([
  m()
], we.prototype, "_busy", 2);
dt([
  m()
], we.prototype, "_error", 2);
dt([
  m()
], we.prototype, "_path", 2);
dt([
  m()
], we.prototype, "_provider", 2);
dt([
  m()
], we.prototype, "_family", 2);
dt([
  m()
], we.prototype, "_weights", 2);
dt([
  m()
], we.prototype, "_italic", 2);
dt([
  m()
], we.prototype, "_url", 2);
we = dt([
  F("di-font-upload-modal")
], we);
const mb = we, yb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiFontUploadModalElement() {
    return we;
  },
  default: mb
}, Symbol.toStringTag, { value: "Module" }));
var fb = Object.getOwnPropertyDescriptor, gb = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? fb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = n(o) || o);
  return o;
};
let es = class extends R {
  render() {
    return r`<umb-folder-workspace-editor></umb-folder-workspace-editor>`;
  }
};
es = gb([
  F("di-template-folder-editor")
], es);
const vb = es, ih = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiTemplateFolderEditorElement() {
    return es;
  },
  default: vb
}, Symbol.toStringTag, { value: "Module" }));
var bb = Object.getOwnPropertyDescriptor, _b = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? bb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = n(o) || o);
  return o;
};
let Oa = class extends R {
  render() {
    return r`<umb-workspace-editor>
      <umb-icon id="icon" slot="header" name="icon-font"></umb-icon>
      <umb-workspace-header-name-editable slot="header"></umb-workspace-header-name-editable>
    </umb-workspace-editor>`;
  }
};
Oa.styles = [
  bh,
  M`
      #icon {
        display: inline-block;
        font-size: var(--uui-size-6);
        margin-right: var(--uui-size-space-4);
      }
    `
];
Oa = _b([
  F("di-font-family-editor")
], Oa);
const wb = Oa, $b = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiFontFamilyEditorElement() {
    return Oa;
  },
  default: wb
}, Symbol.toStringTag, { value: "Module" }));
var xb = Object.defineProperty, Tb = Object.getOwnPropertyDescriptor, ah = (e, t, i, a) => {
  for (var o = a > 1 ? void 0 : a ? Tb(t, i) : t, s = e.length - 1, n; s >= 0; s--)
    (n = e[s]) && (o = (a ? n(t, i, o) : n(o)) || o);
  return a && o && xb(t, i, o), o;
};
let Aa = class extends R {
  constructor() {
    super(), this._headline = "", this.consumeContext(rr, (e) => {
      this.observe(e == null ? void 0 : e.current, (t) => {
        this._headline = t ? `${t.font.familyName} · ${t.name}` : "";
      });
    });
  }
  render() {
    return r`<umb-workspace-editor headline=${this._headline}></umb-workspace-editor>`;
  }
};
ah([
  m()
], Aa.prototype, "_headline", 2);
Aa = ah([
  F("di-font-editor")
], Aa);
const kb = Aa, Db = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DiFontEditorElement() {
    return Aa;
  },
  default: kb
}, Symbol.toStringTag, { value: "Module" }));
export {
  Sy as manifests,
  a_ as onInit
};
//# sourceMappingURL=dynamic-images.js.map
