// Tools: every pen, brush, shape and stamp. Each one is a small object with down / move / up.
import { app, settings, emit, clamp, nid, toast, sizeOf, setInk, inkOn, isDark, play } from './core.js';
import { W, H, toLocal, zoomOf, dirty, add, change, inkObject, objTarget, rasterTarget, rasterStep, snapshot, boxLine, topAt, hit, unplace, localPoint, canvasAsset, newBoard, anchor, touched, settle, fitText, offsetsIn, pathOf, rangeOf, assets, clientBox, byId } from './scene.js';
import { fade, curtain, ring } from './fx.js';
import { SHAPES } from './shapes.js';
import { STICKERS, BADGES } from './stickers.js';
import { selectTool, editText, setTool, snap15 } from './input.js';

export const CATS = [
  { id: 'bolt', name: 'Bolt', icon: 'zap', c: '#1c1a17' },
  { id: 'point', name: 'Point', icon: 'crosshair', c: '#f2382c' }, { id: 'ink', name: 'Ink', icon: 'pen-line', c: '#2f49e6' }, { id: 'paint', name: 'Paint', icon: 'paintbrush', c: '#e6307f' }, { id: 'shapes', name: 'Shapes', icon: 'shapes', c: '#ff8616' },
  { id: 'text', name: 'Text', icon: 'type', c: '#6b2d5c' }, { id: 'stick', name: 'Stickers', icon: 'sticker', c: '#ffc917' }, { id: 'gif', name: 'GIFs', icon: 'image-play', c: '#12a7e0' }, { id: 'photo', name: 'Photo', icon: 'image', c: '#7a4be0' },
  { id: 'pdf', name: 'PDF', icon: 'file-text', c: '#4e5d73' }, { id: 'class', name: 'Class', icon: 'users', c: '#17a35b' }, { id: 'lesson', name: 'Lesson', icon: 'route', c: '#0b8f8a' }, { id: 'lang', name: 'Language', icon: 'languages', c: '#b03aa6' }, { id: 'board', name: 'Boards', icon: 'presentation', c: '#8b5a34' }
];
/** Register a tool or action (getters are kept, so a tool can behave differently on the page and on a board). */
export const reg = it => app.items.set(it.id, Object.defineProperties({ kind: it.run ? 'action' : 'tool' }, Object.getOwnPropertyDescriptors(it)));
const I = settings.ink, alphaOf = id => I.alpha[id] ?? app.items.get(id)?.alpha ?? 1;

/* ── recognise a drawn line, box, circle or triangle when the pen rests at the end ── */
export function recognise(P) {
  const n = P.length / 3; if (n < 6) return null; let len = 0, area = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const X = i => P[i * 3], Y = i => P[i * 3 + 1];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (i < n - 1) len += Math.hypot(X(j) - X(i), Y(j) - Y(i)); area += X(i) * Y(j) - X(j) * Y(i); x0 = Math.min(x0, X(i)); x1 = Math.max(x1, X(i)); y0 = Math.min(y0, Y(i)); y1 = Math.max(y1, Y(i)); }
  const gap = Math.hypot(X(0) - X(n - 1), Y(0) - Y(n - 1)), w = x1 - x0, h = y1 - y0; if (len < 30) return null; if (gap / len > .93) return { t: 'line', x1: X(0), y1: Y(0), x2: X(n - 1), y2: Y(n - 1) }; if (gap / len > .22 || w < 14 || h < 14) return null;
  const k = Math.abs(area / 2) / (w * h), sh = k > .87 ? 'rect' : k > .66 ? 'ellipse' : k > .36 ? 'tri' : null; return sh && { t: 'shape', sh, x: x0, y: y0, w, h };
}

/* ── ink: editable strokes ── */
function inkTool({ id, name, icon, key, size, b, alpha = 1, mul }) {
  let raw = null, rest = 0, shape = null, start; const col = () => (b === 'hl' ? markColor('hl') : I.color); const style = () => ({ b, c: col(), s: sizeOf(id), o: alphaOf(id), d: I.dash === 'solid' ? undefined : I.dash, mul: mul || undefined, pr: start.pen || undefined, live: true });
  const upd = () => { app.draft = shape || inkObject(raw, style()); dirty(); };
  return {
    id, name, icon, key, cat: 'ink', draws: true, many: true, size, alpha, cursor: 'crosshair', opts: ['color', 'size', 'alpha', ...(b === 'pen' ? [] : ['dash'])], tip: 'Hold still at the end of a stroke to straighten it into a line, box, circle or triangle.',
    down(p) { start = p; raw = [p.x, p.y, p.p]; shape = null; upd(); },
    move(p) { if (!raw) return; if (p.shift) raw = [start.x, start.y, start.p, ...snap15(start.x, start.y, p.x, p.y), p.p]; else { const n = raw.length; if (Math.hypot(p.x - raw[n - 3], p.y - raw[n - 2]) * zoomOf() < 1.2) return; raw.push(p.x, p.y, p.p); } shape = null; clearTimeout(rest); if (b !== 'hl') rest = setTimeout(() => { const r = raw && recognise(raw); if (!r) return; shape = r.t === 'line' ? boxLine({ id: nid(), ...r, c: I.color, s: sizeOf(id), hd: 'none', o: alphaOf(id) }) : { id: nid(), ...r, c: I.color, s: sizeOf(id), f: null, o: alphaOf(id) }; ring(p.cx, p.cy); upd(); }, 560); upd(); },
    up() { clearTimeout(rest); if (!raw) return; const o = shape || inkObject(raw, { ...style(), live: undefined }); raw = shape = app.draft = null; add(o, { select: false, label: name }); },
    cancel() { clearTimeout(rest); raw = shape = app.draft = null; }
  };
}
/* highlight, underline and strike real words: in the ebook by selecting text, in a PDF by dragging over it */
function textMark(id, name, icon, st, key) {
  let a = null; const free = () => app.items.get('hl');
  return {
    id, name, icon, key, cat: 'ink', st, opts: ['color'], mark: st === 'hl', tip: 'Select words in the book. In a PDF, drag across the words.',
    get down() { return app.surface?.kind === 'page' ? undefined : this._down; },
    on() { if (app.surface?.kind === 'page' && !getSelection()?.isCollapsed) this.pageUp(); },
    pageUp() { setTimeout(() => { const sel = getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) return; const r = sel.getRangeAt(0), root = app.cfg.rootEl; if (!root.contains(r.commonAncestorContainer)) return; let el = r.commonAncestorContainer; if (el.nodeType === 3) el = el.parentElement; const { from, to } = offsetsIn(el, r), q = r.toString().trim(); if (!q) return; const s = app.surface; change(name, l => l.push({ id: nid(), t: 'hl', st, c: markColor(st), q, p: pathOf(el), from, to, x: 0, y: 0, w: 1, h: 1 }), s.layers[0]); sel.removeAllRanges(); emit('added'); }, 10); },
    _down(p) { a = p; if (app.surface.bg.type !== 'pdf') free().down(p); }, move(p) { if (!a) return; if (app.surface.bg.type !== 'pdf') return free().move(p); const m = app.pdf.wordsBetween(app.surface, a, p); app.draft = m ? { t: 'mark', st, c: markColor(st), rects: m.rects, q: m.text } : null; dirty(); },
    up(p) { if (app.surface.bg.type !== 'pdf') { a = null; return free().up(p); } const m = a && app.pdf.wordsBetween(app.surface, a, p); a = app.draft = null; if (!m) return dirty(); const R = m.rects, x = Math.min(...R.map(r => r.x)), y = Math.min(...R.map(r => r.y)); add({ t: 'mark', st, c: markColor(st), rects: R, q: m.text, x, y, w: Math.max(...R.map(r => r.x + r.w)) - x, h: Math.max(...R.map(r => r.y + r.h)) - y }, { select: false, label: name }); }, cancel() { a = null; free().cancel(); }
  };
}
const markColor = st => (st === 'hl' ? (I.mark || '#ffe14d') : I.color);

/* ── eraser: cuts ink where it touches, and rubs out paint ── */
let er = null;
const eraser = {
  id: 'erase', name: 'Eraser', icon: 'eraser', key: 'e', cat: 'ink', many: true, size: { min: 4, max: 240, def: 28 }, opts: ['size', 'eraser'], cursor: 'crosshair', tip: 'Smart cuts pen strokes and paint. Whole items removes anything you touch.',
  down(p) { const s = app.surface, L = s.kind === 'board' && I.eraser !== 'items' && s.layers.some(l => l.kind === 'raster' && l.cv) ? rasterTarget(s) : null; er = { s, before: s.layers.filter(l => l.objs && l.on && !l.lock).map(l => ({ l, objs: l.objs })), cut: false, last: p, L, step: L && rasterStep(s, L), box: { x: 1e9, y: 1e9, x2: -1e9, y2: -1e9 } }; this.move(p); },
  move(p) {
    if (!er) return; const r = sizeOf('erase') / 2;
    for (const { l } of er.before) { const out = []; let ch = false; for (const o of l.objs) { const q = unplace(o, p); if (o.t === 'ink' && I.eraser !== 'items') { const parts = cutInk(o, q, r); if (parts) { ch = true; out.push(...parts); } else out.push(o); } else if ((o.t === 'hl' || o.t === 'mark' || (I.eraser === 'items' && !o.lock)) && hit(o, q, r * .5)) ch = true; else out.push(o); } if (ch) { l.objs = out; er.cut = true; } }
    if (er.L) { const { L, last, box } = er, c = L.cv.getContext('2d'), k = L.rs; c.save(); c.setTransform(k, 0, 0, k, 0, 0); c.globalCompositeOperation = 'destination-out'; c.lineWidth = r * 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(last.x, last.y); c.lineTo(p.x + .01, p.y); c.stroke(); c.restore(); for (const q of [last, p]) { box.x = Math.min(box.x, (q.x - r - 2) * k); box.y = Math.min(box.y, (q.y - r - 2) * k); box.x2 = Math.max(box.x2, (q.x + r + 2) * k); box.y2 = Math.max(box.y2, (q.y + r + 2) * k); } } er.last = p; dirty();
  },
  up() { if (!er) return; const { s, before, cut, step, box } = er; if (step) step.done({ x: box.x, y: box.y, w: box.x2 - box.x, h: box.y2 - box.y }); if (cut) { const now = before.map(b => ({ l: b.l, objs: b.l.objs })); const h = s.hist; h.u.push({ label: 'Erase', undo: () => before.forEach(b => { b.l.objs = b.objs; }), redo: () => now.forEach(b => { b.l.objs = b.objs; }) }); h.r.length = 0; touched(s); emit('history'); } er = null; }, cancel() { this.up(); }
};
/** Split a stroke where a round eraser passes. null = not touched. */
function cutInk(o, p, r) {
  const q = localPoint(o, p); if (q.x < -r || q.y < -r || q.x > o.w + r || q.y > o.h + r || !hit(o, p, r * .7)) return null; const kx = o.w0 / o.w, ky = o.h0 / o.h, x = q.x * kx, y = q.y * ky, R = r * (kx + ky) / 2 + o.s * .25, P = o.pts, pts = [];
  for (let i = 0; i < P.length; i += 3) { if (i) { const dx = P[i] - P[i - 3], dy = P[i + 1] - P[i - 2], n = Math.min(400, Math.floor(Math.hypot(dx, dy) / 4)); for (let j = 1; j <= n; j++) pts.push([P[i - 3] + dx * j / (n + 1), P[i - 2] + dy * j / (n + 1), P[i + 2]]); } pts.push([P[i], P[i + 1], P[i + 2]]); }
  const runs = []; let run = []; for (const a of pts) if (Math.hypot(a[0] - x, a[1] - y) <= R) { if (run.length) runs.push(run); run = []; } else run.push(a); if (run.length) runs.push(run);
  const C = Math.cos(o.r || 0), S = Math.sin(o.r || 0), cx = o.x + o.w / 2, cy = o.y + o.h / 2; return runs.filter(a => a.length > 2).map(a => { const raw = []; for (const [u, v, pr] of a) { const lx = u / kx - o.w / 2, ly = v / ky - o.h / 2; raw.push(cx + lx * C - ly * S, cy + lx * S + ly * C, pr); } const n = inkObject(raw, { b: o.b, c: o.c, s: o.s * 2 / (kx + ky), o: o.o, d: o.d, mul: o.mul, pr: o.pr }); n.a = o.a; return n; });
}

/* ── paint: pixels on a paint layer ── */
const dabs = new Map();
function dab(kind, col) {
  const k = kind + col; if (dabs.has(k)) return dabs.get(k); const c = document.createElement('canvas'), n = 96; c.width = c.height = n; const x = c.getContext('2d'), m = n / 2;
  if (kind === 'soft') { const g = x.createRadialGradient(m, m, 0, m, m, m); g.addColorStop(0, col); g.addColorStop(.55, col); g.addColorStop(1, col + '00'); x.fillStyle = g; x.fillRect(0, 0, n, n); }
  else if (kind[0] === 'w') { const j = +kind[1] * 2.1, blot = q => { x.beginPath(); for (let a = 0; a < 6.3; a += .05) { const r = m * q * (.9 + .035 * Math.sin(3 * a + j) + .03 * Math.sin(5 * a + j * 2) + .025 * Math.sin(11 * a + j * 3)); x.lineTo(m + Math.cos(a) * r, m + Math.sin(a) * r); } x.closePath(); }; x.fillStyle = col; blot(1); x.globalAlpha = .1; x.fill(); blot(.8); x.globalAlpha = .025; x.fill(); blot(.95); x.strokeStyle = col; for (const [l, a] of [[9, .025], [6, .03], [3, .03]]) { x.globalAlpha = a; x.lineWidth = l; x.stroke(); } }
  else { x.fillStyle = col; x.beginPath(); x.arc(m, m, m - 1, 0, 7); x.fill(); x.globalCompositeOperation = 'destination-out'; const holes = kind[0] === 'c' ? 1500 : 900; for (let i = 0; i < holes; i++) { x.globalAlpha = Math.random() * .9; const s = kind[0] === 'c' ? Math.random() * 5 : Math.random() * 7; x.fillRect(Math.random() * n, Math.random() * n, s, s); } }
  if (dabs.size > 60) dabs.clear(); dabs.set(k, c); return c;
}
const BRUSH = {
  brush: { gap: .09, paint(c, x, y, s, col) { c.drawImage(dab('soft', col), x - s / 2, y - s / 2, s, s); } },
  pencil: { gap: .28, paint(c, x, y, s, col, i) { c.save(); c.translate(x, y); c.rotate(i * 1.7); c.globalAlpha = .7; c.drawImage(dab('p' + i % 3, col), -s / 2, -s / 2, s, s); c.restore(); } },
  chalk: { gap: .22, paint(c, x, y, s, col, i) { c.save(); c.translate(x, y); c.rotate(i * 2.3); c.globalAlpha = .55; c.drawImage(dab('c' + i % 4, col), -s / 2, -s / 2, s, s); c.restore(); } },
  water: { gap: .038, first: 9, blend: 'multiply', paint(c, x, y, s, col, i) { const k = s * (1.12 + .05 * Math.sin(i * .053) + .03 * Math.sin(i * .137 + 2)); c.save(); c.translate(x, y); c.rotate(i * .021); c.globalAlpha = .5 + .2 * Math.sin(i * .029) + .1 * Math.sin(i * .083 + 1); c.drawImage(dab('w' + (i >> 6) % 3, col), -k / 2, -k / 2, k, k); c.restore(); } },
  rainbow: { gap: .12, paint(c, x, y, s, col, i) { c.fillStyle = `hsl(${i * 3.4 % 360} 92% 56%)`; c.beginPath(); c.arc(x, y, s / 2, 0, 7); c.fill(); } },
  spray: { gap: .3, spray: true, paint(c, x, y, s, col) { c.fillStyle = col; for (let j = 0; j < s * .5; j++) { const a = Math.random() * 7, d = Math.pow(Math.random(), .7) * s * .75; c.globalAlpha = .3 + Math.random() * .6; c.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d, 1.7, 1.7); } c.globalAlpha = 1; } },
  pixel: { gap: .5, paint(c, x, y, s, col) { const g = Math.max(8, Math.round(s)); c.fillStyle = col; c.fillRect(Math.floor(x / g) * g, Math.floor(y / g) * g, g, g); } },
  calli: { seg(c, a, b, s, col) { const nx = Math.cos(-.78) * s / 2, ny = Math.sin(-.78) * s / 2; c.fillStyle = c.strokeStyle = col; c.lineWidth = 1; c.lineJoin = 'round'; c.beginPath(); c.moveTo(a.x - nx, a.y - ny); c.lineTo(a.x + nx, a.y + ny); c.lineTo(b.x + nx, b.y + ny); c.lineTo(b.x - nx, b.y - ny); c.closePath(); c.fill(); c.stroke(); } },
  neon: { path(c, P, s, col) { c.lineCap = c.lineJoin = 'round'; const d = new Path2D(); d.moveTo(P[0].x, P[0].y); for (let i = 1; i < P.length - 1; i++) d.quadraticCurveTo(P[i].x, P[i].y, (P[i].x + P[i + 1].x) / 2, (P[i].y + P[i + 1].y) / 2); d.lineTo(P.at(-1).x + .01, P.at(-1).y); for (const [w, a] of [[3.4, .1], [2.4, .18], [1.6, .3]]) { c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = s * w; c.stroke(d); } c.globalAlpha = 1; c.lineWidth = s; c.stroke(d); c.strokeStyle = '#fff'; c.lineWidth = s * .42; c.stroke(d); } }
};
let buf = null;
function paintTool(id, name, icon, key, size, alpha = 1) {
  const B = BRUSH[id]; let st = null, timer = 0;
  const at = p => { const { c, L } = st, s = sizeOf(id), col = I.color, m = s * (B.path ? 2 : 1) + 4; for (const [a, b] of [['x', p.x], ['y', p.y]]) { st.lo[a] = Math.min(st.lo[a], (b - m) * L.rs); st.hi[a] = Math.max(st.hi[a], (b + m) * L.rs); }
    if (B.path) { st.P.push(p); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, st.cv.width, st.cv.height); c.restore(); B.path(c, st.P, s, col); }
    else if (B.seg) B.seg(c, st.last || { x: p.x - .5, y: p.y }, p, s, col); else { const q = st.last || p, d = Math.hypot(p.x - q.x, p.y - q.y), g = Math.max(.7, s * B.gap); if (!st.last) for (let n = B.first || 1; n--;) B.paint(c, p.x, p.y, s, col, st.i++); st.acc += d; while (st.acc >= g) { st.acc -= g; const t = d ? 1 - st.acc / d : 1; B.paint(c, q.x + (p.x - q.x) * t, q.y + (p.y - q.y) * t, s, col, st.i++); } } st.last = p; dirty(); };
  return {
    id, name, icon, key, cat: 'paint', draws: true, many: true, sheet: true, size, alpha, cursor: 'crosshair', opts: ['color', 'size', 'alpha'],
    down(p) { const b = app.surface, L = rasterTarget(b); if (!buf || buf.width !== L.cv.width || buf.height !== L.cv.height) { buf = document.createElement('canvas'); buf.width = L.cv.width; buf.height = L.cv.height; } const c = buf.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, buf.width, buf.height); c.setTransform(L.rs, 0, 0, L.rs, 0, 0); st = { L, b, cv: buf, c, P: [], i: Math.floor(Math.random() * 90), acc: 0, last: null, lo: { x: 1e9, y: 1e9 }, hi: { x: -1e9, y: -1e9 } }; b.stroke = { L, cv: buf, alpha: alphaOf(id), blend: B.blend }; at(p); if (B.spray) timer = setInterval(() => st && B.paint(st.c, st.last.x, st.last.y, sizeOf(id), I.color) || dirty(), 40); },
    move(p) { if (st) at(p); },
    up() { clearInterval(timer); if (!st) return; const { L, b, lo, hi } = st, step = rasterStep(b, L, name), c = L.cv.getContext('2d'); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = alphaOf(id); if (B.blend) c.globalCompositeOperation = B.blend; c.drawImage(buf, 0, 0); c.restore(); step.done({ x: lo.x, y: lo.y, w: hi.x - lo.x, h: hi.y - lo.y }); b.stroke = null; st = null; dirty(); }, cancel() { clearInterval(timer); if (st) st.b.stroke = null; st = null; }
  };
}
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
/** Paint bucket: fills the area of similar colour under the pointer. */
export function fillAt(b, x, y, hex, tol = I.tol) {
  const L = rasterTarget(b), w = L.cv.width, hh = L.cv.height, S = snapshot(b, L.rs, { read: true }).getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, hh).data, px = Math.floor(x * L.rs), py = Math.floor(y * L.rs); if (px < 0 || py < 0 || px >= w || py >= hh) return false;
  const s = (py * w + px) * 4, T = [S[s], S[s + 1], S[s + 2], S[s + 3]], lim = tol * tol * 4 + 40, same = i => { const j = i * 4, a = S[j] - T[0], g = S[j + 1] - T[1], c = S[j + 2] - T[2], d = S[j + 3] - T[3]; return a * a + g * g + c * c + d * d <= lim; }, mask = new Uint8Array(w * hh), q = [py * w + px]; let x0 = w, x1 = 0, y0 = hh, y1 = 0;
  while (q.length) { const i = q.pop(); if (mask[i]) continue; const row = Math.floor(i / w) * w; let l = i, r = i; while (l > row && !mask[l - 1] && same(l - 1)) l--; while (r < row + w - 1 && !mask[r + 1] && same(r + 1)) r++; const yy = row / w; y0 = Math.min(y0, yy); y1 = Math.max(y1, yy); x0 = Math.min(x0, l - row); x1 = Math.max(x1, r - row); let up = false, dn = false; for (let j = l; j <= r; j++) { mask[j] = 1; if (yy > 0) { const u = j - w; if (!mask[u] && same(u)) { if (!up) q.push(u); up = true; } else up = false; } if (yy < hh - 1) { const v = j + w; if (!mask[v] && same(v)) { if (!dn) q.push(v); dn = true; } else dn = false; } } }
  const step = rasterStep(b, L, 'Fill'), c = L.cv.getContext('2d'), X = Math.max(0, x0 - 2), Y = Math.max(0, y0 - 2), ww = Math.min(w, x1 + 3) - X, h2 = Math.min(hh, y1 + 3) - Y, lay = document.createElement('canvas'); lay.width = ww; lay.height = h2; const g = lay.getContext('2d'), D = g.createImageData(ww, h2), [R, G, B] = rgb(hex);
  for (let yy = 0; yy < h2; yy++) for (let xx = 0; xx < ww; xx++) { const i = (yy + Y) * w + xx + X; if (mask[i] || (xx + X > 0 && mask[i - 1]) || (xx + X < w - 1 && mask[i + 1]) || (yy + Y > 0 && mask[i - w]) || (yy + Y < hh - 1 && mask[i + w])) { const j = (yy * ww + xx) * 4; D.data[j] = R; D.data[j + 1] = G; D.data[j + 2] = B; D.data[j + 3] = 255; } } // one pixel of overlap hides the soft edge of the outline
  g.putImageData(D, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(lay, X, Y); c.restore(); step.done({ x: X, y: Y, w: ww, h: h2 }); dirty(); return true;
}

/* ── cut out an area of paint and turn it into a movable picture ── */
let ar = null;
const area = {
  id: 'area', name: 'Select area', icon: 'lasso-select', key: 'a', cat: 'paint', sheet: true, cursor: 'crosshair', many: true, opts: ['area'], tip: 'Draw round paint to lift it off as a picture you can move, turn or copy.',
  down(p) { ar = { P: [p] }; }, move(p) { if (!ar) return; ar.P.push(p); const m = I.area || 'lasso', a = ar.P[0], s = 1.5 / zoomOf(); app.draft = m === 'lasso' ? { ...inkObject(ar.P.flatMap(q => [q.x, q.y, .5]), { b: 'marker', c: '#2f49e6', s, d: 'dash' }) } : { t: 'shape', sh: m === 'rect' ? 'rect' : 'ellipse', x: Math.min(a.x, p.x), y: Math.min(a.y, p.y), w: Math.abs(p.x - a.x) || 1, h: Math.abs(p.y - a.y) || 1, c: '#2f49e6', s, d: 'dash' }; dirty(); },
  up(p) {
    const b = app.surface, P = ar?.P; ar = app.draft = null; dirty(); if (!P || P.length < 3) return; const m = I.area || 'lasso', a = P[0], d = new Path2D(); let x0, y0, x1, y1;
    if (m === 'lasso') { d.moveTo(a.x, a.y); P.forEach(q => d.lineTo(q.x, q.y)); d.closePath(); x0 = Math.min(...P.map(q => q.x)); x1 = Math.max(...P.map(q => q.x)); y0 = Math.min(...P.map(q => q.y)); y1 = Math.max(...P.map(q => q.y)); } else { x0 = Math.min(a.x, p.x); x1 = Math.max(a.x, p.x); y0 = Math.min(a.y, p.y); y1 = Math.max(a.y, p.y); if (m === 'rect') d.rect(x0, y0, x1 - x0, y1 - y0); else d.ellipse((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, 0, 0, 7); }
    x0 = clamp(x0, 0, b.w); x1 = clamp(x1, 0, b.w); y0 = clamp(y0, 0, b.h); y1 = clamp(y1, 0, b.h); if (x1 - x0 < 4 || y1 - y0 < 4) return; const L = rasterTarget(b), k = L.rs, lift = I.lift === 'all' || !L.cv ? 'all' : 'paint', c = document.createElement('canvas'); c.width = Math.ceil((x1 - x0) * k); c.height = Math.ceil((y1 - y0) * k); const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, -x0 * k, -y0 * k); g.clip(d); g.drawImage(lift === 'all' ? snapshot(b, k) : L.cv, 0, 0, b.w, b.h);
    if (lift === 'paint') { const D = g.getImageData(0, 0, c.width, c.height).data; let any = false; for (let i = 3; i < D.length; i += 16) if (D[i] > 8) { any = true; break; } if (!any) return toast('No paint there. Switch to "Copy everything" to copy what you see.'); const step = rasterStep(b, L, 'Cut area'), z = L.cv.getContext('2d'); z.save(); z.setTransform(k, 0, 0, k, 0, 0); z.globalCompositeOperation = 'destination-out'; z.fill(d); z.restore(); step.done({ x: x0 * k - 1, y: y0 * k - 1, w: (x1 - x0) * k + 2, h: (y1 - y0) * k + 2 }); }
    const as = canvasAsset(c); setTool('select'); add({ t: 'img', src: as.id, x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, { label: 'Lift area' });
  }, cancel() { ar = null; }
};

/* ── shapes, lines, text and stamps ── */
let sd = null;
const shapeTool = {
  id: 'shape', name: 'Shape', icon: 'shapes', cat: 'shapes', hidden: true, keep: true, cursor: 'crosshair', opts: ['color', 'fill', 'line', 'dash'],
  down(p) { sd = { a: p }; }, move(p) { if (!sd) return; let w = p.x - sd.a.x, h = p.y - sd.a.y; const k = SHAPES[app.shape][3].a || 1; if (p.shift) { const m = Math.max(Math.abs(w) / k, Math.abs(h)); w = Math.sign(w || 1) * m * k; h = Math.sign(h || 1) * m; } app.draft = shapeObj(Math.min(sd.a.x, sd.a.x + w), Math.min(sd.a.y, sd.a.y + h), Math.max(2, Math.abs(w)), Math.max(2, Math.abs(h))); dirty(); },
  up(p) { let o = app.draft; app.draft = null; if (!sd) return; if (!o || o.w * zoomOf() < 8) { const k = SHAPES[app.shape][3].a || 1, u = 150 / Math.sqrt(k) / zoomOf(); o = shapeObj(p.x - u * k / 2, p.y - u / 2, u * k, u); } sd = null; setTool('select'); add(o, { label: SHAPES[app.shape][0] }); }, cancel() { sd = null; }
};
export const shapeObj = (x, y, w, h, sh = app.shape) => { const f = I.fillOn && !SHAPES[sh][3].line ? I.fill : null; return { id: nid(), t: 'shape', sh, x, y, w, h, f, g: f && I.grad ? I.fill2 || '#e6307f' : null, c: I.line === 0 ? null : I.color, s: I.line ?? 4, d: I.dash, text: '', fs: 30, ff: I.font, bd: true, tc: f ? inkOn(f) : I.color }; };
const lineTool = (id, name, icon, key, hd, el) => { let a = null; return { id, name, icon, key, cat: 'shapes', cursor: 'crosshair', size: { min: 1, max: 40, def: 5 }, opts: ['color', 'size', 'dash'], down(p) { a = p; }, move(p) { if (!a) return; let { x, y } = p; if (p.shift) [x, y] = snap15(a.x, a.y, x, y); app.draft = boxLine({ id: nid(), t: 'line', x1: a.x, y1: a.y, x2: x, y2: y, c: I.color, s: sizeOf(id), hd, el, d: I.dash }); dirty(); }, up() { const o = app.draft; a = app.draft = null; if (o && Math.hypot(o.x2 - o.x1, o.y2 - o.y1) * zoomOf() > 8) add(o, { select: false, label: name }); else dirty(); }, cancel() { a = null; } }; };

const typed = (p, props) => { const o = { id: nid(), t: 'text', text: '', x: p.x, y: p.y, w: 260, h: 40, fs: I.tsize, ff: I.font, bd: I.bold, it: I.italic, ul: I.under, al: I.align === 'left' ? undefined : I.align, c: I.color, ...props }; objTarget().objs.push(o); app.sel = [o.id]; emit('select'); editText(o, true); return o; };
const onText = p => { const o = topAt(p); if (o && o.t === 'text') { app.sel = [o.id]; emit('select'); editText(byId(o.id)); return true; } return false; };
const textTool = { id: 'text', name: 'Text box', icon: 'type', key: 't', cat: 'text', cursor: 'text', opts: ['color', 'font'], down() { }, up(p) { if (!onText(p)) typed({ x: p.x, y: p.y - I.tsize * .6 }, { w: Math.max(180, I.tsize * 9) }); } };
const noteTool = { id: 'note', name: 'Sticky note', icon: 'sticky-note', key: 'n', cat: 'text', cursor: 'copy', opts: ['note', 'font'], down() { }, up(p) { if (!onText(p)) typed({ x: p.x - 100, y: p.y - 40 }, { w: 210, minH: 130, h: 130, bg: I.note, note: true, c: '#1c1a17', fs: 24, ff: 'Patrick Hand', pad: 16, rad: 4, bd: false, r: (Math.random() - .5) * .05 }); } };
const numTool = { id: 'num', name: 'Number dots', icon: 'list-ordered', key: null, cat: 'text', cursor: 'copy', opts: ['color'], tip: 'Tap to place 1, 2, 3 … Choose the tool again to restart.', on() { app.num = 1; }, down() { }, up(p) { const s = 44 / zoomOf(); add({ t: 'shape', sh: 'ellipse', x: p.x - s / 2, y: p.y - s / 2, w: s, h: s, f: I.color, c: '#ffffff', s: 3 / zoomOf(), text: String(app.num++), fs: s * .5, ff: 'Hanken Grotesk', bd: true, tc: inkOn(I.color) }, { select: false, label: 'Number' }); } };

export function makeStamp(st, p, size = sizeOf('stamp') / zoomOf()) {
  const mid = (w, h) => ({ x: p.x - w / 2, y: p.y - h / 2, w, h }); if (!st) return null;
  if (st.k === 'sticker') { const s = STICKERS[st.id], k = s.sil ? 134 / 132 : s.h / s.w, w = s.sil ? size : s.url ? size * 1.2 / Math.max(1, s.h / s.w) : Math.max(size * 3.4, 420 / zoomOf()); return { t: 'sticker', id2: st.id, ...mid(w, w * k) }; } if (st.k === 'emoji') return { t: 'emoji', ch: st.ch, ...mid(size, size) }; if (st.k === 'gif') { const a = assets.get(st.src), r = a ? a.h / a.w : 1; return { t: 'gif', src: st.src, ...mid(size * 1.3, size * 1.3 * r) }; }
  if (st.k === 'badge') { const [text, sh, f, tc] = BADGES[st.i], a = SHAPES[sh][3].a || 1, w = size * Math.max(1.15, Math.sqrt(a) * 1.35), h = w / a, box = SHAPES[sh][3].tx || [8, 8, 84, 84], word = Math.max(...text.split(' ').map(x => x.length)), fs = Math.min(w * box[2] / 100 / (word * .6), h * box[3] / 100 / (text.split(' ').length > 1 && a < 2 ? 2.4 : 1.25)); return { t: 'shape', sh, ...mid(w, h), f, c: '#ffffff', s: Math.max(3, size * .035), text, tc, fs, ff: 'Hanken Grotesk', bd: true }; }
  if (st.k === 'stress') { const w = size * .34 * st.n.length; return { t: 'text', text: [...st.n].map(c => (c === 'O' ? '●' : '•')).join(' '), ...mid(w, size * .4), fs: size * .3, ff: 'Hanken Grotesk', bd: true, c: I.color, al: 'center' }; }
  return null;
}
const stampTool = { id: 'stamp', name: 'Stamp', icon: 'stamp', cat: 'stick', hidden: true, keep: true, cursor: 'copy', size: { min: 24, max: 700, def: 120 }, opts: ['size'], hover(p) { if (p.e.pointerType === 'touch') return; const o = makeStamp(app.stamp, p); if (o) { o.id = 'ghost'; o.o = .6; app.draft = o.t === 'gif' ? null : o; } dirty(); }, down(p) { this.p = p; }, up(p) { const o = makeStamp(app.stamp, p); app.draft = null; if (!o) return; o.r = o.t === 'sticker' && (STICKERS[o.id2]?.sil || STICKERS[o.id2]?.url) ? (Math.random() - .5) * .16 : 0; add(o, { select: false, label: 'Sticker' }); play('pop'); }, off() { app.draft = null; dirty(); } };
export const useStamp = st => { app.stamp = st; setTool('stamp'); };
app.shape = 'rect'; app.stamp = { k: 'sticker', id: 'star' }; // until something is chosen on the card

/* ── glass: a clear sheet over the page for painting ── */
export function openGlass() { const b = newBoard({ name: 'Glass', w: W(), h: H(), bg: { type: 'glass' } }); b.from = app.surface; b.view = { x: 0, y: 0, z: 1 }; app.open(b); }
/** What was painted on the glass becomes a picture on the page, anchored to the words under it. */
export function keepGlass(b) {
  const c = snapshot(b, Math.min(2, app.dpr), { read: true }), D = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0; for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) if (D[(y * c.width + x) * 4 + 3] > 6) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 <= x0) return null; x0 = Math.max(0, x0 - 4); y0 = Math.max(0, y0 - 4); x1 = Math.min(c.width, x1 + 5); y1 = Math.min(c.height, y1 + 5); const o = document.createElement('canvas'); o.width = x1 - x0; o.height = y1 - y0; o.getContext('2d').drawImage(c, -x0, -y0); const k = c.width / b.w, a = canvasAsset(o, 'painting'), p = toLocal(x0 / k, y0 / k, b.from); return { t: 'img', src: a.id, x: p.x, y: p.y, w: o.width / k, h: o.height / k };
}

export function registerTools() {
  reg({ id: 'browse', name: 'Use the book', icon: 'mouse-pointer-2', key: 'v', cat: 'point', keep: true, tip: 'Click, scroll and type in the ebook as usual.' });
  reg({ id: 'laser', name: 'Laser pointer', icon: 'crosshair', key: 'l', cat: 'point', pointer: 'laser', size: { min: 8, max: 200, def: 26 }, opts: ['color', 'size', 'tail'], tip: 'Scroll to make it bigger or smaller. Shift and scroll moves the page.' });
  reg({ id: 'spot', name: 'Spotlight', icon: 'flashlight', key: 's', cat: 'point', pointer: 'spot', size: { min: 40, max: 700, def: 150 }, opts: ['size', 'spot'], tip: 'Darkens everything except where you point. The strip follows one line of reading.' });
  reg({ id: 'lens', name: 'Magnifier', icon: 'zoom-in', key: 'm', cat: 'point', pointer: 'lens', size: { min: 60, max: 420, def: 130 }, opts: ['size', 'zoom'], tip: 'Enlarges text and pictures under the pointer.' });
  reg({ id: 'arrow', name: 'Big arrow', icon: 'mouse-pointer-2', cat: 'point', pointer: 'arrow', size: { min: 24, max: 240, def: 64 }, opts: ['color', 'size'], tip: 'A large cursor the back row can see.' });
  let f = null; reg({ id: 'vanish', name: 'Vanishing ink', icon: 'wand-sparkles', key: 'i', cat: 'point', many: true, cursor: 'crosshair', size: { min: 2, max: 40, def: 7 }, opts: ['color', 'size'], tip: 'Draw to explain. It fades after two seconds.', down(p) { f = fade([p.cx, p.cy, .5], I.color, sizeOf('vanish')); }, move(p) { if (f) f.pts = [...f.pts, p.cx, p.cy, .5]; }, up() { if (f) f.t = performance.now(); f = null; } });
  reg({ id: 'curtain', name: 'Curtain', icon: 'blinds', cat: 'point', run: () => curtain(), tip: 'Cover the screen, then uncover it bit by bit.' });

  reg(inkTool({ id: 'pen', name: 'Pen', icon: 'pen-line', key: 'p', size: { min: 1, max: 60, def: 4 }, b: 'pen' }));
  reg(inkTool({ id: 'marker', name: 'Marker', icon: 'pen', key: 'k', size: { min: 2, max: 90, def: 12 }, b: 'marker' }));
  reg({ ...inkTool({ id: 'hl', name: 'Highlighter', icon: 'highlighter', key: 'h', size: { min: 6, max: 120, def: 24 }, b: 'hl', alpha: 1, mul: true }), mark: true });
  reg(textMark('texthl', 'Highlight words', 'scan-text', 'hl', 'w')); reg(textMark('textul', 'Underline words', 'underline', 'ul', 'u')); reg(textMark('textst', 'Strike words', 'strikethrough', 'st')); reg(textMark('textsq', 'Wavy line', 'activity', 'sq'));
  reg(eraser); reg({ ...selectTool, id: 'select', name: 'Select and move', icon: 'square-dashed', key: 'x', cat: 'ink', keep: true, opts: [], tip: 'Click to select, drag to move, double-click words to edit.' });

  reg(paintTool('brush', 'Paintbrush', 'paintbrush', 'b', { min: 2, max: 220, def: 22 })); reg(paintTool('pencil', 'Pencil', 'pencil', null, { min: 2, max: 60, def: 5 })); reg(paintTool('calli', 'Calligraphy', 'feather', null, { min: 3, max: 120, def: 18 })); reg(paintTool('chalk', 'Chalk', 'baseline', null, { min: 4, max: 120, def: 16 })); reg(paintTool('spray', 'Spray can', 'spray-can', null, { min: 10, max: 260, def: 60 })); reg(paintTool('water', 'Watercolour', 'droplets', null, { min: 10, max: 260, def: 64 })); reg(paintTool('neon', 'Neon', 'lightbulb', null, { min: 2, max: 60, def: 8 })); reg(paintTool('rainbow', 'Rainbow', 'rainbow', null, { min: 3, max: 120, def: 18 })); reg(paintTool('pixel', 'Pixels', 'grid-2x2', null, { min: 8, max: 120, def: 24 }));
  reg({ id: 'fill', name: 'Fill', icon: 'paint-bucket', key: 'f', cat: 'paint', sheet: true, cursor: 'crosshair', opts: ['color', 'tol'], tip: 'Fills an area of one colour.', down() { }, up(p) { fillAt(app.surface, p.x, p.y, I.color); } });
  reg({ id: 'pick', name: 'Pick a colour', icon: 'pipette', key: 'c', cat: 'paint', cursor: 'crosshair', opts: ['color'], down() { }, async up(p) { const s = app.surface; if (s.kind === 'board' && s.bg.type !== 'glass') { const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('2d'); g.translate(-p.x, -p.y); const m = snapshot(s, 1, { read: true }); g.drawImage(m, 0, 0); const d = g.getImageData(0, 0, 1, 1).data; setInk({ color: '#' + [...d].slice(0, 3).map(v => v.toString(16).padStart(2, '0')).join('') }); setTool(app.lastTool); return; } if ('EyeDropper' in window) try { const r = await new window.EyeDropper().open(); setInk({ color: r.sRGBHex }); setTool(app.lastTool); return; } catch { /* closed or not allowed here */ } const o = topAt(p); if (o?.c) { setInk({ color: o.c }); setTool(app.lastTool); } else toast('Colours can be picked from boards, PDFs and photos.'); } });
  reg(area); reg({ id: 'glass', name: 'Glass sheet', icon: 'frame', cat: 'paint', run: () => { if (app.surface.kind === 'page') { openGlass(); setTool('brush'); } else toast('You are already on a board.'); }, tip: 'A clear sheet over the page. Paint on it, then keep the painting on the page.' });

  reg(shapeTool); reg(lineTool('line', 'Line', 'minus', null, 'none')); reg(lineTool('arrowl', 'Arrow', 'move-right', 'g', 'end')); reg(lineTool('arrow2', 'Two-way arrow', 'arrow-right', null, 'both')); reg(lineTool('elbow', 'Connector', 'route', null, 'end', true)); reg(lineTool('dots', 'Dotted ends', 'spline', null, 'dots'));
  reg(textTool); reg(noteTool); reg(numTool); reg(stampTool);
}
app.openGlass = openGlass;
app.addText = t => { const s = app.surface, c = toLocal(W() / 2, H() / 2); setTool('select'); add(fitText({ t: 'text', text: t, x: c.x - 240, y: c.y - 60, w: 480, h: 40, fs: I.tsize, ff: I.font, c: I.color })); };
