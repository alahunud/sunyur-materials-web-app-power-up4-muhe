// Scene: what is on the page or board, how it is drawn, found, undone and saved.
//  - page surface : vector notes on the ebook itself. Each note is anchored to the block under it, so it follows the text.
//  - board surface: a sheet of its own (whiteboard, PDF page, picture) or "glass" laid over the page. Has layers.
import { app, emit, nid, clamp, idb, debounce, isDark, toast } from './core.js';
import { shapePath, SHAPES } from './shapes.js';
import { stickerImage } from './stickers.js';
import getStroke from './lib/freehand.js';

export const FONTS = {
  'Hanken Grotesk': 'Clean', 'Patrick Hand': 'Handwriting', 'Caveat': 'Quick script', 'Lexend': 'Easy reading', 'Literata': 'Book', 'Comic Neue': 'Friendly', 'Rubik Mono One': 'Loud', 'Courier Prime': 'Typewriter'
};
const stack = f => `"${f}", ${f === 'Literata' ? 'Georgia, serif' : f === 'Courier Prime' ? 'monospace' : /Caveat|Patrick|Comic/.test(f) ? '"Comic Sans MS", cursive' : 'system-ui, sans-serif'}`;
export const fontCSS = (o, px) => `${o.it ? 'italic ' : ''}${o.bd ? 700 : 400} ${px}px ${stack(o.ff || 'Hanken Grotesk')}`;
export const fontStack = stack;
const mctx = document.createElement('canvas').getContext('2d');
export const W = () => window.innerWidth, H = () => window.innerHeight;
const key = (...k) => [app.cfg.book, ...k].join('|');

/* ── pictures and files used by objects ── */
export const assets = new Map();
const loadImg = url => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('This picture could not be read.')); i.src = url; });
export async function addAsset(blob, name = 'picture', id = nid(), store = true) {
  let b = blob, img = null, url = null;
  if (!/pdf/.test(blob.type)) {
    url = URL.createObjectURL(b); img = await loadImg(url);
    const w = img.naturalWidth || 400, hh = img.naturalHeight || 300, max = 2600;
    if (blob.type !== 'image/gif' && Math.max(w, hh) > max) { // keep big phone photos light
      const k = max / Math.max(w, hh), c = document.createElement('canvas'); c.width = w * k; c.height = hh * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      b = await new Promise(r => c.toBlob(r, /png|webp|svg/.test(blob.type) ? 'image/png' : 'image/jpeg', .9)); URL.revokeObjectURL(url); url = URL.createObjectURL(b); img = await loadImg(url);
    }
  }
  const a = { id, name, blob: b, url, img, w: img?.naturalWidth || 400, h: img?.naturalHeight || 300, gif: b.type === 'image/gif' };
  assets.set(id, a); if (store) idb.set(key('asset', id), { name, blob: b }); return a;
}
export function canvasAsset(cv, name = 'cut-out') {
  const a = { id: nid(), name, blob: null, url: null, img: cv, w: cv.width, h: cv.height }; assets.set(a.id, a);
  a.saving = new Promise(r => cv.toBlob(b => { a.blob = b; a.url = URL.createObjectURL(b); idb.set(key('asset', a.id), { name, blob: b }); r(); })); return a;
}
export async function needAsset(id) {
  if (!id || assets.has(id)) return assets.get(id);
  const r = await idb.get(key('asset', id)); if (!r) return null;
  try { const a = await addAsset(r.blob, r.name, id, false); dirty(); return a; } catch { return null; }
}

/* ── surfaces ── */
export const pages = new Map();
export const boards = [];
const objLayer = name => ({ id: nid(), kind: 'objects', name, on: true, lock: false, op: 1, blend: 'normal', objs: [] });
const rasLayer = name => ({ id: nid(), kind: 'raster', name, on: true, lock: false, op: 1, blend: 'normal', cv: null });
export { objLayer, rasLayer };
export function pageSurface(k) {
  let s = pages.get(k);
  if (!s) { s = { kind: 'page', key: k, layers: [objLayer('On the page')], active: 0, hist: { u: [], r: [] } }; pages.set(k, s); }
  return s;
}
export function newBoard({ name = 'Board', w = 1600, h: hh = 900, bg = { type: 'plain', color: '#ffffff' } } = {}) {
  return { kind: 'board', id: nid(), name, w, h: hh, bg, view: null, layers: [rasLayer('Paint'), objLayer('Objects')], active: 1, hist: { u: [], r: [] } };
}
export const objects = (s = app.surface) => { const L = objTarget(s); return L ? L.objs : []; };
/** The layer new objects go to: the active one if it can hold objects, else the top object layer. */
export function objTarget(s = app.surface) {
  const a = s.layers[s.active]; if (a?.kind === 'objects' && !a.lock) return a;
  for (let i = s.layers.length - 1; i >= 0; i--) if (s.layers[i].kind === 'objects' && !s.layers[i].lock) return s.layers[i];
  const L = objLayer('Objects'); s.layers.push(L); return L;
}
export function rasterTarget(b = app.surface) {
  const a = b.layers[b.active]; let L = a?.kind === 'raster' && !a.lock ? a : null;
  if (!L) for (let i = b.layers.length - 1; i >= 0 && !L; i--) if (b.layers[i].kind === 'raster' && !b.layers[i].lock) L = b.layers[i];
  if (!L) { L = rasLayer('Paint'); b.layers.unshift(L); b.active++; }
  return ensureRaster(L, b);
}
export function ensureRaster(L, b) {
  if (!L.cv) { L.rs = Math.min(2, Math.max(1, app.dpr), Math.sqrt(9e6 / (b.w * b.h))); L.cv = document.createElement('canvas'); L.cv.width = Math.round(b.w * L.rs); L.cv.height = Math.round(b.h * L.rs); }
  L.rs ||= L.cv.width / b.w; return L;
}
export const allObjs = (s = app.surface) => s.layers.filter(L => L.kind === 'objects').flatMap(L => L.objs);
export const byId = id => { for (const L of app.surface.layers) if (L.objs) { const o = L.objs.find(x => x.id === id); if (o) return o; } return null; };
export const layerOf = id => app.surface.layers.find(L => L.objs?.some(o => o.id === id));
export const selected = () => app.sel.map(byId).filter(Boolean);

/* ── where things are ── */
/** Where the page starts on screen. When the root is itself a scrolling panel, its own scroll counts too. */
export const rootRect = () => { const n = app.cfg.rootEl, r = n.getBoundingClientRect(); return n !== document.body && n !== document.documentElement && (n.scrollTop || n.scrollLeft) ? { left: r.left - n.scrollLeft, top: r.top - n.scrollTop, width: r.width, height: r.height } : r; };
/** The window the page scrolls or slides behind, if it has one. Notes made inside it are cut off at its edges, like the words. */
let panels = null;
function panelRect() {
  if (!panels) { panels = []; const rr = app.cfg.rootEl.getBoundingClientRect(); for (let n = app.cfg.rootEl; n && n !== document.body && n !== document.documentElement; n = n.parentElement) { const s = getComputedStyle(n), r = n.getBoundingClientRect(); if (/auto|scroll|hidden|clip/.test(s.overflowX + s.overflowY) && (n.scrollHeight > n.clientHeight + 4 || n.scrollWidth > n.clientWidth + 4 || rr.left < r.left - 4 || rr.right > r.right + 4 || rr.top < r.top - 4 || rr.bottom > r.bottom + 4)) panels.push(n); } }
  if (!panels.length) return null; let x = 0, y = 0, x2 = W(), y2 = H(); for (const n of panels) { const r = n.getBoundingClientRect(); x = Math.max(x, r.left); y = Math.max(y, r.top); x2 = Math.min(x2, r.right); y2 = Math.min(y2, r.bottom); } return { x, y, w: Math.max(0, x2 - x), h: Math.max(0, y2 - y) };
}
export function toLocal(cx, cy, s = app.surface) { if (s.kind === 'page') { const r = rootRect(); return { x: cx - r.left, y: cy - r.top }; } const v = s.view; return { x: (cx - v.x) / v.z, y: (cy - v.y) / v.z }; }
export function toClient(x, y, s = app.surface) { if (s.kind === 'page') { const r = rootRect(); return { x: x + r.left, y: y + r.top }; } const v = s.view; return { x: x * v.z + v.x, y: y * v.z + v.y }; }
export const zoomOf = (s = app.surface) => (s.kind === 'page' ? 1 : s.view.z);
export function fit(b = app.surface) {
  if (b.kind !== 'board') return;
  if (b.bg.type === 'glass') { b.view = { x: 0, y: 0, z: 1 }; return dirty(); }
  const full = app.present, side = !full && app.deckInset ? app.deckInset() : { l: 0, r: 0 }, m = full ? 0 : 16, bot = full ? 0 : 68, top = full ? 0 : 60;
  const aw = W() - side.l - side.r - m * 2, ah = H() - top - bot, z = b.h > b.w * 1.15 ? Math.min(aw / b.w, 1.4) : Math.min(aw / b.w, ah / b.h);
  b.view = { z, x: side.l + m + (aw - b.w * z) / 2, y: b.h * z > ah ? top : top + (ah - b.h * z) / 2 }; dirty();
}
export function zoomAt(b, cx, cy, k) { const v = b.view, z = clamp(v.z * k, .08, 12); v.x = cx - (cx - v.x) * z / v.z; v.y = cy - (cy - v.y) * z / v.z; v.z = z; dirty(); }

/* ── anchors: keep a page note beside the words it was made for ── */
const BLOCK = 'p,li,h1,h2,h3,h4,h5,h6,figure,img,svg,td,th,blockquote,pre,label,button,input,textarea,summary,dt,dd,[data-id],[data-hd-block]';
const rects = new Map();
let layoutV = 0, fontV = 0;
export function relayout() { layoutV++; rects.clear(); panels = null; dirty(); }
export function refont() { fontV++; relayout(); }
export function blockAt(cx, cy) {
  const root = app.cfg.rootEl;
  for (const e of document.elementsFromPoint(cx, cy)) { if (e === app.host || e === app.el.hl || !root.contains(e)) continue; if (e === root) return root; const b = e.closest(BLOCK); return b && root.contains(b) && b !== root ? b : e; }
  return null;
}
const uniq = (root, q) => { try { return root.querySelectorAll(q).length === 1; } catch { return false; } };
export function pathOf(el) {
  const root = app.cfg.rootEl, parts = [];
  for (let n = el; n && n !== root; n = n.parentElement) {
    if (n.id && uniq(root, '#' + CSS.escape(n.id))) { parts.unshift('#' + CSS.escape(n.id)); return parts.join('>'); }
    const d = n.getAttribute('data-id'); if (d && uniq(root, `[data-id="${CSS.escape(d)}"]`)) { parts.unshift(`[data-id="${CSS.escape(d)}"]`); return parts.join('>'); }
    parts.unshift(`${n.tagName.toLowerCase()}:nth-child(${[...n.parentElement.children].indexOf(n) + 1})`);
  }
  return parts.length ? ':scope>' + parts.join('>') : '';
}
export const elOf = path => { try { return path ? app.cfg.rootEl.querySelector(path) : app.cfg.rootEl; } catch { return null; } };
function anchorRect(path) {
  if (rects.has(path)) return rects.get(path);
  const e = elOf(path), rr = rootRect(), r = e?.getBoundingClientRect(); const out = !e ? 'gone' : r.width ? { x: r.left - rr.left, y: r.top - rr.top, w: r.width } : null;
  rects.set(path, out); return out;
}
/** Remember which block an object belongs to. */
export function anchor(o, s = app.surface) {
  if (s.kind !== 'page' || o.t === 'hl') return o;
  const c = toClient(o.x + o.w / 2, o.y + o.h / 2, s), el = blockAt(clamp(c.x, 1, W() - 2), clamp(c.y, 1, H() - 2)) || app.cfg.rootEl, p = pathOf(el), r = anchorRect(p);
  const box = panelRect(), i = !!box && c.x >= box.x && c.x <= box.x + box.w && c.y >= box.y && c.y <= box.y + box.h;
  o.a = r && r !== 'gone' ? { p, x: r.x, y: r.y, w: r.w, ...(i && { i: 1 }) } : null; return o;
}
/** Where an object sits now: scale k and shift dx, dy. null = hidden together with its block. */
export function placeOf(o) {
  if (!o.a) return { k: 1, dx: 0, dy: 0 };
  const r = anchorRect(o.a.p); if (r === 'gone') return { k: 1, dx: 0, dy: 0 }; if (!r) return null;
  let k = r.w / o.a.w; if (Math.abs(k - 1) < .02) k = 1; return { k, dx: r.x - o.a.x * k, dy: r.y - o.a.y * k };
}
/** Write the current position into the object, before the teacher moves or edits it. */
export function settle(o, s = app.surface) {
  if (s.kind !== 'page' || !o.a) return o;
  const p = placeOf(o); if (!p || (p.k === 1 && !p.dx && !p.dy)) return o;
  if (o.t === 'line') for (const [a, b] of [['x1', 'y1'], ['x2', 'y2'], ['mx', 'my']]) if (o[a] != null) { o[a] = o[a] * p.k + p.dx; o[b] = o[b] * p.k + p.dy; }
  o.x = o.x * p.k + p.dx; o.y = o.y * p.k + p.dy; o.w *= p.k; o.h *= p.k; if (o.fs) o.fs *= p.k; if (o.s && o.t !== 'ink') o.s *= p.k;
  const r = anchorRect(o.a.p); o.a = r && r !== 'gone' ? { ...o.a, x: r.x, y: r.y, w: r.w } : null; return o;
}

/* ── text highlights keep the words, not the pixels ── */
function spanAt(el, from, to) {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), r = document.createRange(); let n, i = 0, open = false;
  while ((n = w.nextNode())) { const L = n.length; if (!open && from <= i + L) { r.setStart(n, clamp(from - i, 0, L)); open = true; } if (open && to <= i + L) { r.setEnd(n, clamp(to - i, 0, L)); return r; } i += L; }
  return null;
}
export function rangeOf(o) {
  const el = elOf(o.p), r = el && spanAt(el, o.from, o.to); if (!o.q || (r && r.toString().trim() === o.q)) return r || null;
  // the ebook was edited since: look for the same words nearby, then anywhere on this page
  for (const n of [el, app.cfg.rootEl]) if (n) { const t = n.textContent; let best = -1; for (let i = t.indexOf(o.q); i >= 0; i = t.indexOf(o.q, i + 1)) if (best < 0 || Math.abs(i - o.from) < Math.abs(best - o.from)) best = i; if (best >= 0) return spanAt(n, best, best + o.q.length); }
  return null;
}
export function offsetsIn(el, range) {
  const pre = document.createRange(); pre.selectNodeContents(el); pre.setEnd(range.startContainer, range.startOffset); const from = pre.toString().length; return { from, to: from + range.toString().length };
}
/** One rectangle per line of text. */
export function lineRects(list) {
  const out = [];
  for (const r of [...list].filter(r => r.width > 1 && r.height > 1).sort((a, b) => a.top - b.top || a.left - b.left)) {
    const l = out.find(o => Math.abs((o.y + o.h / 2) - (r.top + r.height / 2)) < Math.min(o.h, r.height) * .6);
    if (l) { const x2 = Math.max(l.x + l.w, r.left + r.width), y2 = Math.max(l.y + l.h, r.top + r.height); l.x = Math.min(l.x, r.left); l.y = Math.min(l.y, r.top); l.w = x2 - l.x; l.h = y2 - l.y; } else out.push({ x: r.left, y: r.top, w: r.width, h: r.height });
  }
  return out;
}
function hlRects(o) {
  if (o._v === layoutV && o._rects) return o._rects;
  const rr = rootRect(), g = rangeOf(o); o._rects = g ? lineRects(g.getClientRects()).map(r => ({ ...r, x: r.x - rr.left, y: r.y - rr.top })) : []; o._v = layoutV;
  if (o._rects.length) { o.x = Math.min(...o._rects.map(r => r.x)); o.y = Math.min(...o._rects.map(r => r.y)); o.w = Math.max(...o._rects.map(r => r.x + r.w)) - o.x; o.h = Math.max(...o._rects.map(r => r.y + r.h)) - o.y; }
  return o._rects;
}
function drawMarks(ctx, list, st, c) {
  for (const r of list) {
    if (st === 'hl') { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(r.x - 2, r.y, r.w + 4, r.h, 3); ctx.fill(); continue; }
    ctx.strokeStyle = c; ctx.lineWidth = Math.max(2, r.h * .09); ctx.lineCap = 'round'; ctx.beginPath(); const y = st === 'st' ? r.y + r.h * .54 : r.y + r.h - 1;
    if (st === 'sq') { const a = Math.max(2, r.h * .08); ctx.moveTo(r.x, y); for (let x = r.x, i = 0; x < r.x + r.w; x += a * 2, i++) ctx.quadraticCurveTo(x + a, y + (i % 2 ? a : -a) * 1.4, Math.min(x + a * 2, r.x + r.w), y); } else { ctx.moveTo(r.x, y); ctx.lineTo(r.x + r.w, y); }
    ctx.stroke();
  }
}

/* ── ink ── */
const inkCache = new WeakMap();
const outline = pts => { if (pts.length < 3) return ''; let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}Q`; for (let i = 0; i < pts.length; i++) { const [x, y] = pts[i], [a, b] = pts[(i + 1) % pts.length]; d += `${x.toFixed(1)} ${y.toFixed(1)} ${((x + a) / 2).toFixed(1)} ${((y + b) / 2).toFixed(1)} `; } return d + 'Z'; };
export function inkPath(o) {
  let c = inkCache.get(o.pts); if (c && c.n === o.pts.length && c.s === o.s) return c.p;
  const P = o.pts; let p;
  if (o.b === 'pen') { const a = []; for (let i = 0; i < P.length; i += 3) a.push([P[i], P[i + 1], P[i + 2] || .5]); p = new Path2D(outline(getStroke(a, { size: o.s * 1.5, thinning: .58, smoothing: .55, streamline: o.live ? .42 : .42, simulatePressure: !o.pr, last: !o.live }))); }
  else { p = new Path2D(); p.moveTo(P[0], P[1]); if (P.length < 6) p.lineTo(P[0] + .01, P[1]); for (let i = 3; i < P.length - 3; i += 3) p.quadraticCurveTo(P[i], P[i + 1], (P[i] + P[i + 3]) / 2, (P[i + 1] + P[i + 4]) / 2); if (P.length >= 6) p.lineTo(P[P.length - 3], P[P.length - 2]); }
  inkCache.set(o.pts, { n: P.length, s: o.s, p }); return p;
}
/** Make an ink object from raw points [x,y,pressure,...]. */
export function inkObject(raw, st) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i < raw.length; i += 3) { x0 = Math.min(x0, raw[i]); y0 = Math.min(y0, raw[i + 1]); x1 = Math.max(x1, raw[i]); y1 = Math.max(y1, raw[i + 1]); }
  const m = st.s / 2 + 2; x0 -= m; y0 -= m; x1 += m; y1 += m; const pts = raw.slice(); for (let i = 0; i < pts.length; i += 3) { pts[i] = +(pts[i] - x0).toFixed(1); pts[i + 1] = +(pts[i + 1] - y0).toFixed(1); pts[i + 2] = +pts[i + 2].toFixed(2); }
  const w = x1 - x0, h = y1 - y0; return { id: nid(), t: 'ink', x: x0, y: y0, w, h, w0: w, h0: h, pts, ...st };
}

/* ── text ── */
const wrapCache = new WeakMap();
export function wrap(text, font, max) {
  mctx.font = font; const out = [];
  for (const para of String(text).split('\n')) {
    let line = '';
    for (const tok of para.split(/(\s+)/)) {
      const t = line + tok; if (line && mctx.measureText(t.trimEnd()).width > max) { out.push(line.trimEnd()); line = tok.trimStart(); } else line = t;
      while (line.length > 1 && mctx.measureText(line.trimEnd()).width > max) { let n = line.length - 1; while (n > 1 && mctx.measureText(line.slice(0, n)).width > max) n--; out.push(line.slice(0, n)); line = line.slice(n); }
    }
    out.push(line.trimEnd());
  }
  return out;
}
export const lineH = o => o.fs * (/Caveat|Patrick/.test(o.ff) ? 1.12 : 1.26);
/** The box, inside the object, that text may use. */
export function textBox(o) { if (o.t === 'shape') { const [x, y, w, h] = SHAPES[o.sh]?.[3].tx || [8, 8, 84, 84]; return { x: o.w * x / 100, y: o.h * y / 100, w: o.w * w / 100, h: o.h * h / 100, mid: true }; } const p = o.pad ?? (o.bg ? o.fs * .45 : 2); return { x: p, y: p, w: Math.max(8, o.w - p * 2), h: o.h - p * 2, p }; }
export function layoutText(o) {
  const b = textBox(o), k = `${o.text}|${b.w.toFixed(0)}|${o.fs}|${o.ff}|${o.bd}|${o.it}|${fontV}`; let c = wrapCache.get(o);
  if (!c || c.k !== k) { c = { k, lines: wrap(o.text || '', fontCSS(o, o.fs), b.w) }; wrapCache.set(o, c); }
  return { ...b, lines: c.lines, lh: lineH(o), th: c.lines.length * lineH(o) };
}
/** Text boxes grow to fit their words. */
export const fitText = o => { if (o.t === 'text') { const L = layoutText(o); o.h = Math.max(L.th + (L.p || 0) * 2, o.minH || 0); } return o; };
function drawText(ctx, o, ox, oy) {
  if (!o.text || o._ed) return; const L = layoutText(o); ctx.font = fontCSS(o, o.fs); ctx.fillStyle = o.tc || o.c || '#1c1a17'; ctx.textBaseline = 'middle';
  const rtl = /[\u0590-\u08ff]/.test(o.text), al = o.al || (o.t === 'shape' ? 'center' : rtl ? 'right' : 'left'); ctx.textAlign = al; ctx.direction = rtl ? 'rtl' : 'ltr';
  const x = ox + L.x + (al === 'center' ? L.w / 2 : al === 'right' ? L.w : 0); let y = oy + L.y + L.lh / 2 + (L.mid ? Math.max(0, (L.h - L.th) / 2) : 0);
  for (const s of L.lines) {
    ctx.fillText(s, x, y);
    if (o.ul && s) { const w = ctx.measureText(s).width, x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x; ctx.fillRect(x0, y + o.fs * .42, w, Math.max(1.5, o.fs * .06)); }
    y += L.lh;
  }
}

/* ── picture adjustments ── */
export const FX0 = { br: 1, co: 1, sa: 1, hu: 0, bl: 0, gr: 0, se: 0, iv: 0 };
export const fxString = f => f ? [f.br !== 1 && f.br != null && `brightness(${f.br})`, f.co !== 1 && f.co != null && `contrast(${f.co})`, f.sa !== 1 && f.sa != null && `saturate(${f.sa})`, f.hu && `hue-rotate(${f.hu}deg)`, f.gr && `grayscale(${f.gr})`, f.se && `sepia(${f.se})`, f.iv && `invert(${f.iv})`, f.bl && `blur(${f.bl}px)`].filter(Boolean).join(' ') : '';
const CAN_FILTER = 'filter' in CanvasRenderingContext2D.prototype;
const soft = new WeakMap();
/** Browsers without canvas filters get the same look worked out pixel by pixel. */
function softFilter(a, f) {
  let m = soft.get(a); if (!m) soft.set(a, m = new Map()); const k = JSON.stringify(f); if (m.has(k)) return m.get(k); if (m.size > 6) m.clear();
  const z = Math.min(1, 1200 / Math.max(a.w, a.h)), c = document.createElement('canvas'); c.width = a.w * z; c.height = a.h * z; const x = c.getContext('2d'); x.drawImage(a.img, 0, 0, c.width, c.height);
  try {
    const d = x.getImageData(0, 0, c.width, c.height), p = d.data, A = (f.hu || 0) * Math.PI / 180, cs = Math.cos(A), sn = Math.sin(A), br = f.br ?? 1, co = f.co ?? 1, sa = (f.sa ?? 1) * (1 - (f.gr || 0)), se = f.se || 0, iv = f.iv || 0;
    for (let i = 0; i < p.length; i += 4) {
      let r = (p[i] * br - 128) * co + 128, g = (p[i + 1] * br - 128) * co + 128, b = (p[i + 2] * br - 128) * co + 128;
      if (f.hu) { const R = r, G = g, B = b; r = R * (.213 + cs * .787 - sn * .213) + G * (.715 - cs * .715 - sn * .715) + B * (.072 - cs * .072 + sn * .928); g = R * (.213 - cs * .213 + sn * .143) + G * (.715 + cs * .285 + sn * .14) + B * (.072 - cs * .072 - sn * .283); b = R * (.213 - cs * .213 - sn * .787) + G * (.715 - cs * .715 + sn * .715) + B * (.072 + cs * .928 + sn * .072); }
      const l = r * .213 + g * .715 + b * .072; r = l + (r - l) * sa; g = l + (g - l) * sa; b = l + (b - l) * sa;
      if (se) { const R = r * .393 + g * .769 + b * .189, G = r * .349 + g * .686 + b * .168, B = r * .272 + g * .534 + b * .131; r += (R - r) * se; g += (G - g) * se; b += (B - b) * se; }
      if (iv) { r += (255 - 2 * r) * iv; g += (255 - 2 * g) * iv; b += (255 - 2 * b) * iv; }
      p[i] = r; p[i + 1] = g; p[i + 2] = b;
    }
    x.putImageData(d, 0, 0);
  } catch { /* leave as it is */ }
  m.set(k, c); return c;
}

/* ── drawing one object, centred on 0,0 ── */
const dash = (ctx, d, s) => ctx.setLineDash(d === 'dash' ? [s * 3, s * 2.2] : d === 'dot' ? [.01, s * 2] : []);
const PAINT = {
  ink(ctx, o) { ctx.scale(o.w / o.w0, o.h / o.h0); ctx.translate(-o.w0 / 2, -o.h0 / 2); const p = inkPath(o); if (o.b === 'pen') { ctx.fillStyle = o.c; ctx.fill(p); } else { ctx.strokeStyle = o.c; ctx.lineWidth = o.s; ctx.lineCap = o.b === 'hl' ? 'butt' : 'round'; ctx.lineJoin = 'round'; dash(ctx, o.d, o.s); ctx.stroke(p); } },
  shape(ctx, o) {
    const p = shapePath(o.sh, o.w, o.h), m = SHAPES[o.sh]?.[3] || {}; ctx.translate(-o.w / 2, -o.h / 2);
    if (o.f && !m.line) { if (o.g) { const g = ctx.createLinearGradient(0, 0, o.w * .4, o.h); g.addColorStop(0, o.f); g.addColorStop(1, o.g); ctx.fillStyle = g; } else ctx.fillStyle = o.f; ctx.fill(p, m.eo ? 'evenodd' : 'nonzero'); }
    if (o.c && o.s) { ctx.strokeStyle = o.c; ctx.lineWidth = o.s; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; dash(ctx, o.d, o.s); ctx.stroke(p); ctx.setLineDash([]); }
    drawText(ctx, o, 0, 0);
  },
  text(ctx, o) {
    const x = -o.w / 2, y = -o.h / 2;
    if (o.bg) { ctx.save(); if (o.note) { ctx.shadowColor = 'rgba(0,0,0,.28)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; } ctx.fillStyle = o.bg; ctx.beginPath(); ctx.roundRect(x, y, o.w, o.h, o.rad ?? 8); ctx.fill(); ctx.restore(); if (o.note) { ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(x, y, o.w, Math.min(o.h * .12, 16)); } }
    if (o.bc) { ctx.strokeStyle = o.bc; ctx.lineWidth = o.s || 2; ctx.beginPath(); ctx.roundRect(x, y, o.w, o.h, o.rad ?? 8); ctx.stroke(); }
    drawText(ctx, o, x, y);
  },
  sticker(ctx, o) { const i = stickerImage(o.id2, dirty); if (i.complete && i.naturalWidth) ctx.drawImage(i, -o.w / 2, -o.h / 2, o.w, o.h); },
  emoji(ctx, o) { ctx.font = `${o.h * .82}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000'; ctx.fillText(o.ch, 0, o.h * .05); },
  gif(ctx, o, env) { if (env.live) return; const i = liveNodes.get(o.id) || gifStill(o); if (i?.complete && i.naturalWidth) ctx.drawImage(i, -o.w / 2, -o.h / 2, o.w, o.h); },
  img(ctx, o) {
    const a = assets.get(o.src); if (!a) { needAsset(o.src); ctx.fillStyle = 'rgba(120,120,120,.18)'; ctx.fillRect(-o.w / 2, -o.h / 2, o.w, o.h); return; }
    const cr = o.crop || [0, 0, 0, 0], sx = a.w * cr[0], sy = a.h * cr[1], sw = a.w * (1 - cr[0] - cr[2]), sh = a.h * (1 - cr[1] - cr[3]), fs = fxString(o.fx);
    if (o.sd) { ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8; }
    const mask = o.mask === 'circle' ? 'ellipse' : o.mask; let target = ctx;
    if (mask || o.rad) { const p = mask ? shapePath(mask, o.w, o.h) : null; ctx.translate(-o.w / 2, -o.h / 2); if (o.sd) { ctx.fillStyle = '#fff'; if (p) ctx.fill(p); else { ctx.beginPath(); ctx.roundRect(0, 0, o.w, o.h, o.rad); ctx.fill(); } ctx.shadowColor = 'transparent'; } if (o.bw) { ctx.save(); ctx.strokeStyle = o.bcol || '#fff'; ctx.lineWidth = o.bw * 2; ctx.lineJoin = 'round'; if (p) ctx.stroke(p); else { ctx.beginPath(); ctx.roundRect(0, 0, o.w, o.h, o.rad); ctx.stroke(); } ctx.restore(); } if (p) ctx.clip(p); else { ctx.beginPath(); ctx.roundRect(0, 0, o.w, o.h, o.rad); ctx.clip(); } ctx.translate(o.w / 2, o.h / 2); }
    else if (o.bw) { ctx.fillStyle = o.bcol || '#fff'; ctx.fillRect(-o.w / 2 - o.bw, -o.h / 2 - o.bw, o.w + o.bw * 2, o.h + o.bw * 2); ctx.shadowColor = 'transparent'; }
    ctx.scale(o.fx1 ? -1 : 1, o.fy1 ? -1 : 1); let src = a.img; if (fs) { if (CAN_FILTER) target.filter = fs; else src = softFilter(a, o.fx); }
    const q = src === a.img ? 1 : src.width / a.w; ctx.drawImage(src, sx * q, sy * q, sw * q, sh * q, -o.w / 2, -o.h / 2, o.w, o.h);
  }
};
export function lineGeo(o) { const mx = o.mx ?? (o.x1 + o.x2) / 2, my = o.my ?? (o.y1 + o.y2) / 2; return { cx: 2 * mx - (o.x1 + o.x2) / 2, cy: 2 * my - (o.y1 + o.y2) / 2, mx, my }; }
export function boxLine(o) { const g = lineGeo(o), m = (o.s || 4) * 2; const xs = [o.x1, o.x2, g.mx], ys = [o.y1, o.y2, g.my]; o.x = Math.min(...xs) - m; o.y = Math.min(...ys) - m; o.w = Math.max(...xs) + m - o.x; o.h = Math.max(...ys) + m - o.y; return o; }
function drawLine(ctx, o) {
  const g = lineGeo(o), s = o.s; ctx.strokeStyle = ctx.fillStyle = o.c; ctx.lineWidth = s; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const el = o.el, A = Math.max(s * 3.4, 11), head = (x, y, ang) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(s * .4, 0); ctx.lineTo(-A, -A * .5); ctx.lineTo(-A * .74, 0); ctx.lineTo(-A, A * .5); ctx.closePath(); ctx.fill(); ctx.restore(); };
  const e1 = Math.atan2(o.y2 - (el ? o.y2 : g.cy), o.x2 - (el ? g.mx : g.cx)), e0 = Math.atan2(o.y1 - (el ? o.y1 : g.cy), o.x1 - (el ? g.mx : g.cx)), end = o.hd === 'end' || o.hd === 'both', start = o.hd === 'both';
  const x2 = o.x2 - (end ? Math.cos(e1) * A * .6 : 0), y2 = o.y2 - (end ? Math.sin(e1) * A * .6 : 0), x1 = o.x1 - (start ? Math.cos(e0) * A * .6 : 0), y1 = o.y1 - (start ? Math.sin(e0) * A * .6 : 0);
  dash(ctx, o.d, s); ctx.beginPath(); ctx.moveTo(x1, y1); if (el) { ctx.lineTo(g.mx, y1); ctx.lineTo(g.mx, y2); ctx.lineTo(x2, y2); } else ctx.quadraticCurveTo(g.cx, g.cy, x2, y2); ctx.stroke(); ctx.setLineDash([]);
  if (end) head(o.x2, o.y2, e1); if (start) head(o.x1, o.y1, e0);
  if (o.hd === 'dots') for (const [x, y] of [[o.x1, o.y1], [o.x2, o.y2]]) { ctx.beginPath(); ctx.arc(x, y, s * 1.5, 0, 7); ctx.fill(); }
}
export function drawObj(ctx, o, env = {}) {
  ctx.save(); ctx.globalAlpha *= o.o ?? 1; if (o.blend && o.blend !== 'normal') ctx.globalCompositeOperation = o.blend; else if (o.mul && env.board) ctx.globalCompositeOperation = 'multiply';
  if (o.t === 'line') drawLine(ctx, o); else if (o.t === 'mark') { if (o.st === 'hl' && env.board) ctx.globalCompositeOperation = 'multiply'; drawMarks(ctx, o.rects, o.st, o.c); }
  else { ctx.translate(o.x + o.w / 2, o.y + o.h / 2); if (o.r) ctx.rotate(o.r); PAINT[o.t]?.(ctx, o, env); }
  ctx.restore();
}

/* ── boards ── */
export const PAPERS = { plain: 'Plain', lines: 'Lined', esl: 'Handwriting', grid: 'Squared', dots: 'Dotted', axes: 'Graph', tchart: 'T-chart', venn: 'Venn', kwl: 'KWL', frayer: 'Word map', story: 'Storyboard', mind: 'Mind map', time: 'Timeline', stress: 'Word stress' };
export const PAPER_COLORS = ['#ffffff', '#fff6d8', '#e7f4ff', '#1f5a43', '#22335c', '#1c1a17'];
export function drawPaper(ctx, b) {
  const { type, color = '#ffffff' } = b.bg, w = b.w, hh = b.h, dk = isDark(color); ctx.fillStyle = color; ctx.fillRect(0, 0, w, hh);
  const L = dk ? 'rgba(255,255,255,.26)' : 'rgba(40,80,190,.26)', S = dk ? 'rgba(255,255,255,.75)' : '#1c1a17'; ctx.strokeStyle = L; ctx.lineWidth = 2;
  const ln = (x1, y1, x2, y2) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }, tx = (t, x, y, px = 30, al = 'center') => { ctx.fillStyle = S; ctx.font = `700 ${px}px ${stack('Hanken Grotesk')}`; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillText(t, x, y); };
  const strong = () => { ctx.strokeStyle = S; ctx.lineWidth = 4; };
  if (type === 'lines') for (let y = 120; y < hh; y += 60) ln(0, y, w, y);
  else if (type === 'esl') for (let y = 90; y < hh - 60; y += 170) { ln(60, y, w - 60, y); ctx.setLineDash([12, 10]); ln(60, y + 38, w - 60, y + 38); ctx.setLineDash([]); ctx.save(); ctx.strokeStyle = dk ? '#ff9d8f' : '#e5322d'; ln(60, y + 76, w - 60, y + 76); ctx.restore(); ln(60, y + 114, w - 60, y + 114); }
  else if (type === 'grid') { ctx.lineWidth = 1.2; for (let x = 50; x < w; x += 50) ln(x, 0, x, hh); for (let y = 50; y < hh; y += 50) ln(0, y, w, y); }
  else if (type === 'dots') { ctx.fillStyle = dk ? 'rgba(255,255,255,.4)' : 'rgba(40,80,190,.4)'; for (let x = 40; x < w; x += 40) for (let y = 40; y < hh; y += 40) { ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 7); ctx.fill(); } }
  else if (type === 'axes') { ctx.lineWidth = 1.2; for (let x = w / 2 % 50; x < w; x += 50) ln(x, 0, x, hh); for (let y = hh / 2 % 50; y < hh; y += 50) ln(0, y, w, y); strong(); ln(0, hh / 2, w, hh / 2); ln(w / 2, 0, w / 2, hh); for (let i = 1; i < w / 100; i++) { tx(String(i), w / 2 + i * 50, hh / 2 + 20, 16); tx(String(-i), w / 2 - i * 50, hh / 2 + 20, 16); } }
  else if (type === 'tchart') { strong(); ln(80, 150, w - 80, 150); ln(w / 2, 60, w / 2, hh - 60); }
  else if (type === 'venn') { strong(); const r = Math.min(w * .27, hh * .42); for (const x of [w / 2 - r * .62, w / 2 + r * .62]) { ctx.beginPath(); ctx.arc(x, hh / 2 + 20, r, 0, 7); ctx.stroke(); } tx('Both', w / 2, hh / 2 - r + 70, 26); }
  else if (type === 'kwl') { strong(); ln(60, 140, w - 60, 140); for (const i of [1, 2]) ln(60 + (w - 120) * i / 3, 50, 60 + (w - 120) * i / 3, hh - 50); ['What I know', 'What I want to know', 'What I learned'].forEach((t, i) => tx(t, 60 + (w - 120) * (i + .5) / 3, 95, 34)); }
  else if (type === 'frayer') { strong(); ctx.strokeRect(60, 50, w - 120, hh - 100); ln(60, hh / 2, w - 60, hh / 2); ln(w / 2, 50, w / 2, hh - 50);[['Meaning', 90, 92], ['Picture', w / 2 + 40, 92], ['Example sentence', 90, hh / 2 + 42], ['Opposite or similar words', w / 2 + 40, hh / 2 + 42]].forEach(([t, x, y]) => tx(t, x, y, 28, 'left')); ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(w / 2, hh / 2, 230, 84, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  else if (type === 'story') { strong(); const cw = (w - 180) / 3, ch = (hh - 170) / 2; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const x = 60 + c * (cw + 30), y = 50 + r * (ch + 60); ctx.strokeRect(x, y, cw, ch - 40); ctx.save(); ctx.strokeStyle = L; ln(x, y + ch, x + cw, y + ch); ctx.restore(); tx(String(r * 3 + c + 1), x + 26, y + 30, 26); } }
  else if (type === 'mind') { strong(); const cx = w / 2, cy = hh / 2; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6, x = cx + Math.cos(a) * w * .34, y = cy + Math.sin(a) * hh * .36; ln(cx + Math.cos(a) * 190, cy + Math.sin(a) * 80, x - Math.cos(a) * 120, y - Math.sin(a) * 60); ctx.beginPath(); ctx.ellipse(x, y, 150, 68, 0, 0, 7); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(cx, cy, 210, 92, 0, 0, 7); ctx.stroke(); }
  else if (type === 'time') { strong(); ctx.lineWidth = 8; ln(80, hh / 2, w - 80, hh / 2); ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { const x = 140 + i * (w - 280) / 5; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, hh / 2, 18, 0, 7); ctx.fill(); ctx.stroke(); ln(x, hh / 2 + (i % 2 ? 18 : -18), x, hh / 2 + (i % 2 ? 110 : -110)); } }
  else if (type === 'stress') { ['●•', '•●', '●••', '•●•', '••●'].forEach((t, i) => { const x = 60 + i * (w - 120) / 5; strong(); if (i) ln(x, 50, x, hh - 50); tx(t.replace(/●/g, '⬤ ').replace(/•/g, '● ').trim(), x + (w - 120) / 10, 100, 34); }); strong(); ln(60, 150, w - 60, 150); }
}
let groupCv;
export function paintBoard(ctx, b, { x = 0, y = 0, z = 1, live = false, only = null } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(z, z); ctx.beginPath(); ctx.rect(0, 0, b.w, b.h); ctx.clip();
  if (!only) {
    if (b.bg.type === 'pdf') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, b.w, b.h); if (b.bg.cv) ctx.drawImage(b.bg.cv, 0, 0, b.w, b.h); else { if (b.bg.mini) ctx.drawImage(b.bg.mini, 0, 0, b.w, b.h); if (b === app.surface) app.pdf?.render(b); } }
    else if (b.bg.type === 'image') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, b.w, b.h); const a = assets.get(b.bg.src); if (a) ctx.drawImage(a.img, 0, 0, b.w, b.h); else needAsset(b.bg.src); }
    else if (b.bg.type !== 'glass') drawPaper(ctx, b);
  }
  for (const L of b.layers) {
    if (!L.on || (only && only !== L)) continue; const plain = L.op === 1 && L.blend === 'normal', st = b.stroke?.L === L ? b.stroke : null;
    if (L.kind === 'raster') {
      if (!L.cv && !st) continue; ctx.save(); ctx.globalAlpha = L.op; if (L.blend !== 'normal') ctx.globalCompositeOperation = L.blend; if (L.cv) ctx.drawImage(L.cv, 0, 0, b.w, b.h);
      if (st) { ctx.globalAlpha = L.op * st.alpha; if (st.blend) ctx.globalCompositeOperation = st.blend; ctx.drawImage(st.cv, 0, 0, b.w, b.h); } ctx.restore();
    } else if (plain) for (const o of L.objs) drawObj(ctx, o, { live, board: true });
    else {
      groupCv ||= document.createElement('canvas'); const c = ctx.canvas; if (groupCv.width !== c.width || groupCv.height !== c.height) { groupCv.width = c.width; groupCv.height = c.height; }
      const g = groupCv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(ctx.getTransform()); for (const o of L.objs) drawObj(g, o, { live, board: true });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = L.op; if (L.blend !== 'normal') ctx.globalCompositeOperation = L.blend; ctx.drawImage(groupCv, 0, 0); ctx.restore();
    }
  }
  ctx.restore();
}
/** The whole board as a canvas (export, thumbnails, fill, colour picker). */
export function snapshot(b, scale = 1, opts = {}) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(b.w * scale)); c.height = Math.max(1, Math.round(b.h * scale)); paintBoard(c.getContext('2d', { willReadFrequently: !!opts.read }), b, { z: scale, only: opts.only }); return c; }

/* ── moving stickers (GIFs) are real <img> elements placed over the canvas ── */
export const liveNodes = new Map();
const stills = new Map();
export const gifURL = src => (src.startsWith('stock:') ? app.cfg.assets + 'gifs/' + src.slice(6) + '.gif' : assets.get(src)?.url);
function gifStill(o) { let i = stills.get(o.src); if (!i) { i = new Image(); const u = gifURL(o.src); if (u) i.src = u; else needAsset(o.src); stills.set(o.src, i); } return i; }
export function syncLive() {
  const seen = new Set(), top = app.surface, box = top.kind === 'page' && app.cfg.rootEl ? panelRect() : null; app.el.live.style.clipPath = box && allObjs(top).every(o => o.t !== 'gif' || o.a?.i) ? `inset(${box.y}px ${W() - box.x - box.w}px ${H() - box.y - box.h}px ${box.x}px)` : ''; for (const s of top.bg?.type === 'glass' && top.from ? [top.from, top] : [top]) { const page = s.kind === 'page', z = zoomOf(s);
  for (const L of s.layers) if (L.objs && L.on) for (const o of L.objs) if (o.t === 'gif') {
    const pl = page ? placeOf(o) : { k: 1, dx: 0, dy: 0 }; if (!pl) continue; seen.add(o.id); let n = liveNodes.get(o.id);
    if (!n) { const u = gifURL(o.src); if (!u) { needAsset(o.src); continue; } n = new Image(); n.src = u; n.alt = ''; n.draggable = false; liveNodes.set(o.id, n); app.el.live.append(n); }
    const c = toClient((o.x + o.w / 2) * pl.k + pl.dx, (o.y + o.h / 2) * pl.k + pl.dy, s), w = o.w * z * pl.k, hh = o.h * z * pl.k;
    n.style.cssText = `width:${w}px;height:${hh}px;opacity:${(o.o ?? 1) * L.op};transform:translate(${c.x - w / 2}px,${c.y - hh / 2}px) rotate(${o.r || 0}rad)`;
  } }
  for (const [id, n] of liveNodes) if (!seen.has(id)) { n.remove(); liveNodes.delete(id); }
}

/* ── the frame ── */
let raf = 0;
export const dirty = () => { raf ||= requestAnimationFrame(draw); };
export function resize() {
  app.dpr = Math.min(2.5, window.devicePixelRatio || 1);
  for (const c of [app.el.ink, app.el.hl, app.el.fx]) { c.width = Math.round(W() * app.dpr); c.height = Math.round(H() * app.dpr); c.style.width = W() + 'px'; c.style.height = H() + 'px'; }
  relayout();
}
export function draw() {
  raf = 0; const s = app.surface; if (!s) return; const d = app.dpr, ctx = app.el.ink.getContext('2d'), hc = app.el.hl, hx = hc.getContext('2d');
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W(), H()); if (hc.used) { hx.setTransform(d, 0, 0, d, 0, 0); hx.clearRect(0, 0, W(), H()); hc.used = false; }
  const under = s.kind === 'page' ? s : s.bg.type === 'glass' ? s.from : null;
  if (under) {
    const rr = rootRect(), box = panelRect(), night = app.night, cut = c => { if (box) { c.setTransform(d, 0, 0, d, 0, 0); c.beginPath(); c.rect(box.x, box.y, box.w, box.h); c.clip(); } }, one = o => {
      if (o.t === 'hl') { const list = hlRects(o); if (!list.length || o.y + o.h + rr.top < 0 || o.y + rr.top > H()) return; const c = o.st === 'hl' ? hx : ctx; if (c === hx) hc.used = true; c.save(); cut(c); c.setTransform(d, 0, 0, d, rr.left * d, rr.top * d); drawMarks(c, list, o.st, o.c); c.restore(); return; }
      const p = placeOf(o); if (!p) return; const y = o.y * p.k + p.dy + rr.top, R = Math.max(o.w, o.h) * p.k; if (y + o.h * p.k + R * .3 < 0 || y - R * .3 > H()) return;
      const c = o.mul && !night ? hx : ctx; if (c === hx) hc.used = true; c.save(); if (o.a?.i) cut(c); if (o.mul && night) c.globalAlpha = .45; c.setTransform(d * p.k, 0, 0, d * p.k, (rr.left + p.dx) * d, (rr.top + p.dy) * d); drawObj(c, o, { live: true }); c.restore();
    };
    under.layers[0].objs.forEach(one); if (app.draft && s === under) one(app.draft);
  }
  if (s.kind !== 'page') {
    if (s.bg.type !== 'glass') { const v = s.view; ctx.fillStyle = app.desk || '#d8dbe0'; ctx.fillRect(0, 0, W(), H()); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8 * d; ctx.fillStyle = '#fff'; ctx.fillRect(v.x, v.y, s.w * v.z, s.h * v.z); ctx.restore(); }
    paintBoard(ctx, s, { ...s.view, live: true });
    if (app.draft) { ctx.save(); ctx.translate(s.view.x, s.view.y); ctx.scale(s.view.z, s.view.z); drawObj(ctx, app.draft, { live: true, board: true }); ctx.restore(); }
  }
  syncLive(); emit('drawn');
}

/* ── finding things ── */
export function localPoint(o, p) { let x = p.x - (o.x + o.w / 2), y = p.y - (o.y + o.h / 2); if (o.r) { const c = Math.cos(-o.r), s = Math.sin(-o.r); [x, y] = [x * c - y * s, x * s + y * c]; } return { x: x + o.w / 2, y: y + o.h / 2 }; }
const seg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
export function hit(o, p, tol = 8) {
  if (o.t === 'hl' || o.t === 'mark') return (o.rects || o._rects || []).some(r => p.x >= r.x - 3 && p.x <= r.x + r.w + 3 && p.y >= r.y - 3 && p.y <= r.y + r.h + 3);
  if (o.t === 'line') { const g = lineGeo(o); let d = 1e9, ax = o.x1, ay = o.y1; const pts = o.el ? [[g.mx, o.y1], [g.mx, o.y2], [o.x2, o.y2]] : Array.from({ length: 12 }, (_, i) => { const t = (i + 1) / 12, u = 1 - t; return [u * u * o.x1 + 2 * u * t * g.cx + t * t * o.x2, u * u * o.y1 + 2 * u * t * g.cy + t * t * o.y2]; }); for (const [x, y] of pts) { d = Math.min(d, seg(p.x, p.y, ax, ay, x, y)); ax = x; ay = y; } return d <= o.s / 2 + tol; }
  const q = localPoint(o, p); if (q.x < -tol || q.y < -tol || q.x > o.w + tol || q.y > o.h + tol) return false;
  if (o.t === 'ink') { const kx = o.w0 / o.w, ky = o.h0 / o.h, x = q.x * kx, y = q.y * ky, P = o.pts, r = o.s / 2 + tol * Math.max(kx, ky); if (P.length < 6) return Math.hypot(P[0] - x, P[1] - y) <= r; for (let i = 3; i < P.length; i += 3) if (seg(x, y, P[i - 3], P[i - 2], P[i], P[i + 1]) <= r) return true; return false; }
  if (o.t === 'shape') { const pa = shapePath(o.sh, o.w, o.h); mctx.lineWidth = (o.s || 2) + tol * 2; return (o.f && mctx.isPointInPath(pa, q.x, q.y)) || mctx.isPointInStroke(pa, q.x, q.y) || (!!o.text && q.x > o.w * .15 && q.x < o.w * .85 && q.y > o.h * .15 && q.y < o.h * .85); }
  return true;
}
/** Point in the object's own coordinates (page notes may have moved with their text). */
export function unplace(o, p) { if (app.surface.kind !== 'page' || !o.a) return p; const k = placeOf(o); return k ? { x: (p.x - k.dx) / k.k, y: (p.y - k.dy) / k.k } : { x: -1e9, y: -1e9 }; }
export function topAt(p, tol = 8, skipLocked = true) {
  const s = app.surface; for (let i = s.layers.length - 1; i >= 0; i--) { const L = s.layers[i]; if (!L.objs || !L.on || L.lock) continue; for (let j = L.objs.length - 1; j >= 0; j--) { const o = L.objs[j]; if (skipLocked && o.lock) continue; if (hit(o, unplace(o, p), tol / zoomOf(s))) return o; } }
  return null;
}
/** Outer box of an object on screen, allowing for rotation. */
export function clientBox(o) {
  const s = app.surface, pl = s.kind === 'page' && o.t !== 'hl' ? placeOf(o) || { k: 1, dx: 0, dy: 0 } : { k: 1, dx: 0, dy: 0 }, c = toClient((o.x + o.w / 2) * pl.k + pl.dx, (o.y + o.h / 2) * pl.k + pl.dy, s), z = zoomOf(s) * pl.k; return { cx: c.x, cy: c.y, w: o.w * z, h: o.h * z, r: o.r || 0, z };
}

/* ── undo ── */
const clean = o => { const c = { ...o }; for (const k in c) if (k[0] === '_') delete c[k]; if (c.rects) c.rects = c.rects.map(r => ({ ...r })); return c; };
const snap = L => L.objs.map(clean);
export function push(s, label, undo, redo) { s.hist.u.push({ label, undo, redo }); if (s.hist.u.length > 120) s.hist.u.shift(); s.hist.r.length = 0; touched(s); emit('history'); }
/** Change objects in one undoable step. */
export function change(label, fn, L = objTarget(), s = app.surface) { const a = snap(L); fn(L.objs, L); const b = snap(L); push(s, label, () => { L.objs = a.map(clean); }, () => { L.objs = b.map(clean); }); dirty(); }
/** For drags: remember now, commit at the end. */
export function begin(L = objTarget(), s = app.surface) { const a = snap(L); return { end(label) { const b = snap(L); push(s, label, () => { L.objs = a.map(clean); }, () => { L.objs = b.map(clean); }); dirty(); }, cancel() { L.objs = a.map(clean); dirty(); } }; }
export function undo() { const s = app.surface, e = s.hist.u.pop(); if (!e) return toast('Nothing to undo'); e.undo(); s.hist.r.push(e); after(s); }
export function redo() { const s = app.surface, e = s.hist.r.pop(); if (!e) return toast('Nothing to redo'); e.redo(); s.hist.u.push(e); after(s); }
const after = s => { app.sel = app.sel.filter(byId); emit('select'); touched(s); emit('history'); dirty(); };
/** Undoable change to a paint layer. Only the changed area is kept. */
export function rasterStep(b, L, label, fn) {
  const w = L.cv.width, hh = L.cv.height, before = document.createElement('canvas'); before.width = w; before.height = hh; before.getContext('2d').drawImage(L.cv, 0, 0);
  return { done(box) { let x = Math.floor(clamp(box.x, 0, w)), y = Math.floor(clamp(box.y, 0, hh)), x2 = Math.ceil(clamp(box.x + box.w, 0, w)), y2 = Math.ceil(clamp(box.y + box.h, 0, hh)); if (x2 <= x || y2 <= y) return; const cut = c => { const n = document.createElement('canvas'); n.width = x2 - x; n.height = y2 - y; n.getContext('2d').drawImage(c, -x, -y); return n; }, A = cut(before), B = cut(L.cv), put = n => { const c = L.cv.getContext('2d'); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(x, y, x2 - x, y2 - y); c.drawImage(n, x, y); c.restore(); }; push(b, label, () => put(A), () => put(B)); } };
}

/* ── adding, removing, ordering ── */
export function add(o, { select = true, label = 'Add', L } = {}) { const s = app.surface; o.id ||= nid(); fitText(o); anchor(o); change(label, list => list.push(o), L || objTarget(s)); if (select) { app.sel = [o.id]; emit('select'); } emit('added', o); return o; }
export function removeSel() { const ids = new Set(app.sel); if (!ids.size) return; for (const L of app.surface.layers) if (L.objs?.some(o => ids.has(o.id))) change('Delete', (list, l) => { l.objs = list.filter(o => !ids.has(o.id)); }, L); app.sel = []; emit('select'); }
export function duplicateSel(off = 22) { const src = selected().filter(o => o.t !== 'hl'); if (!src.length) return []; const made = src.map(o => { const c = clean(settle(o)); c.id = nid(); shift(c, off, off); anchor(c); return c; }); change('Duplicate', list => list.push(...made)); app.sel = made.map(o => o.id); emit('select'); return made; }
export function shift(o, dx, dy) { o.x += dx; o.y += dy; if (o.t === 'line') { o.x1 += dx; o.x2 += dx; o.y1 += dy; o.y2 += dy; if (o.mx != null) { o.mx += dx; o.my += dy; } } if (o.rects) o.rects = o.rects.map(r => ({ ...r, x: r.x + dx, y: r.y + dy })); return o; }
export function order(dir) { const ids = new Set(app.sel); for (const L of app.surface.layers) if (L.objs?.some(o => ids.has(o.id))) change('Order', (list, l) => { const a = list.filter(o => ids.has(o.id)), b = list.filter(o => !ids.has(o.id)); l.objs = dir > 0 ? [...b, ...a] : [...a, ...b]; }, L); }
export function patchSel(props, label = 'Change') { const ids = new Set(app.sel); if (!ids.size) return; for (const L of app.surface.layers) if (L.objs?.some(o => ids.has(o.id))) change(label, list => { for (const o of list) if (ids.has(o.id)) { const p = typeof props === 'function' ? props(o) : props; if (p) { Object.assign(o, p); if (o.t === 'line') boxLine(o); fitText(o); } } }, L); }

/* ── saving ── */
const pending = new Set(); let told = false;
const kept = async p => { if (await p === undefined && !told) { told = true; emit('unsaved'); } }; // the browser blocks saving, or its space is full: say so once
const flush = debounce(async () => { for (const s of [...pending]) { pending.delete(s); if (s.kind === 'page') kept(idb.set(key('page', s.key), s.layers[0].objs.map(clean))); else if (s.bg.type !== 'glass') { kept(idb.set(key('board', s.id), await packBoard(s))); saveIndex(); } } emit('saved'); }, 700);
export const touched = s => { pending.add(s); s.rev = (s.rev || 0) + 1; flush(); };
export const flushNow = () => flush.flush();
export const saveIndex = () => idb.set(key('boards'), boards.filter(b => b.bg.type !== 'glass').map(b => b.id));
const toBlob = cv => new Promise(r => cv.toBlob(r));
export async function packBoard(b) { const { cv, mini, busy, ...bg } = b.bg; return { id: b.id, name: b.name, group: b.group, w: b.w, h: b.h, bg, active: b.active, layers: await Promise.all(b.layers.map(async L => ({ id: L.id, kind: L.kind, name: L.name, on: L.on, lock: L.lock, op: L.op, blend: L.blend, ...(L.kind === 'objects' ? { objs: L.objs.map(clean) } : { png: L.cv ? await toBlob(L.cv) : null }) }))) }; }
export async function unpackBoard(p) {
  const b = { kind: 'board', view: null, hist: { u: [], r: [] }, ...p, layers: [] };
  for (const L of p.layers) { const { png, ...l } = L; if (l.kind === 'raster') { l.cv = null; if (png) { const i = await loadImg(URL.createObjectURL(png)).catch(() => null); if (i) { l.cv = document.createElement('canvas'); l.cv.width = i.naturalWidth; l.cv.height = i.naturalHeight; l.cv.getContext('2d').drawImage(i, 0, 0); l.rs = l.cv.width / b.w; } } } b.layers.push(l); }
  return b;
}
export async function loadPage(k) { const s = pageSurface(k); if (s.loaded) return s; s.loaded = true; const objs = await idb.get(key('page', k)); if (objs?.length && !s.layers[0].objs.length) s.layers[0].objs = objs; else if (!objs && app.cfg.samples?.[k] && !s.layers[0].objs.length) app.cfg.samples[k](s); return s; }
export async function loadAllPages() { const pre = key('page', ''); for (const k of (await idb.keys()) || []) if (String(k).startsWith(pre)) await loadPage(k.slice(pre.length)); return pages; }
export async function loadBoards() { const ids = await idb.get(key('boards')); for (const id of ids || []) { const p = await idb.get(key('board', id)); if (p) boards.push(await unpackBoard(p)); } emit('boards'); }
export async function deleteBoard(b) { const i = boards.indexOf(b); if (i >= 0) boards.splice(i, 1); idb.del(key('board', b.id)); saveIndex(); emit('boards'); }

/* one file with everything, for moving to another computer */
const dataURL = blob => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(blob); });
const fromURL = async u => { const [m, d] = u.split(','), bin = atob(d), a = new Uint8Array(bin.length); for (let i = 0; i < a.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], { type: m.slice(5, m.indexOf(';')) }); };
export async function exportAll() {
  const out = { app: 'hoverdeck', v: 1, book: app.cfg.book, pages: {}, boards: [], assets: {} }, need = new Set(), scan = l => l.forEach(o => o.src && !String(o.src).startsWith('stock:') && need.add(o.src));
  const keys = ((await idb.keys()) || []).filter(k => String(k).startsWith(key('page', '')));
  for (const k of keys) { const v = await idb.get(k); if (v?.length) { out.pages[k.slice(key('page', '').length)] = v; scan(v); } }
  for (const [k, s] of pages) { const v = s.layers[0].objs.map(clean); if (v.length) { out.pages[k] = v; scan(v); } }
  for (const b of boards) if (b.bg.type !== 'glass') { const p = await packBoard(b); for (const L of p.layers) { if (L.png) L.png = await dataURL(L.png); if (L.objs) scan(L.objs); } if (b.bg.src) need.add(b.bg.src); out.boards.push(p); }
  for (const id of need) { const a = await needAsset(id); if (a) { await a.saving; if (a.blob) out.assets[id] = { name: a.name, data: await dataURL(a.blob) }; } }
  return JSON.stringify(out);
}
export async function importAll(text) {
  const d = JSON.parse(text); if (d.app !== 'hoverdeck') throw new Error('not a Hover Deck file');
  for (const [id, a] of Object.entries(d.assets || {})) if (!assets.has(id)) await addAsset(await fromURL(a.data), a.name, id);
  for (const [k, objs] of Object.entries(d.pages || {})) { const s = pageSurface(k), have = new Set(s.layers[0].objs.map(o => o.id)); s.loaded = true; s.layers[0].objs.push(...objs.filter(o => !have.has(o.id))); touched(s); }
  for (const p of d.boards || []) { for (const L of p.layers) if (L.png) L.png = await fromURL(L.png); const b = await unpackBoard(p); if (boards.some(x => x.id === b.id)) b.id = nid(); boards.push(b); touched(b); }
  emit('boards'); dirty(); return { pages: Object.keys(d.pages || {}).length, boards: (d.boards || []).length };
}
