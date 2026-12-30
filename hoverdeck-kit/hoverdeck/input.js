// Input: sends the mouse, pen, touch, wheel and keyboard to the active tool. Also selection handles and text editing.
import { app, settings, on, emit, h, icon, ibtn, clamp, nid, saveSettings, setSize, sizeOf, wheelSize, setInk, toast, copyText } from './core.js';
import { W, H, toLocal, toClient, zoomOf, zoomAt, fit, dirty, begin, change, selected, byId, layerOf, settle, anchor, topAt, clientBox, boxLine, lineGeo, fitText, textBox, layoutText, fontCSS, lineH, removeSel, duplicateSel, shift, order, undo, redo, patchSel, objTarget, touched, hit, unplace, allObjs, rootRect } from './scene.js';
import { movePointer, setPointer, showSize, ring, ptr } from './fx.js';

export const tool = () => app.items.get(app.tool) || {};
const isUI = e => e.composedPath().some(n => n.dataset?.ui != null);
const typing = e => { const n = e.composedPath()[0]; return n?.isContentEditable || /^(input|textarea|select)$/i.test(n?.tagName || ''); };

/* ── choosing tools and running actions ── */
export function setTool(id) {
  const t = app.items.get(id); if (!t || t.kind !== 'tool') return;
  commitEdit(); tool().off?.();
  if (t.sheet && app.surface.kind === 'page') app.openGlass();
  app.tool = id; if (t.draws) app.lastTool = id; if (id !== 'select' && app.sel.length) { app.sel = []; emit('select'); }
  setPointer(t.pointer || null); t.on?.(); route(); emit('tool', id);
}
/** Run a tool or action by id. Tapping the active tool again puts it away. */
export function run(id, from = 'deck') {
  const it = app.items.get(id); if (!it) return;
  if (id !== 'browse') { const u = settings.bolt.use[id] ||= { n: 0, t: 0 }; u.n = u.n * Math.pow(.5, (Date.now() - u.t) / 6048e5) + 1; u.t = Date.now(); saveSettings(); }
  if (it.kind === 'tool') { if (app.tool === id && !it.keep && from !== 'opt') setTool('browse'); else setTool(id); } else it.run(from);
  emit('ran', { id, from });
}
/** The catcher takes the pointer only when a tool needs it. Otherwise the ebook stays fully usable. */
export function route() {
  const t = tool(), board = app.surface?.kind === 'board'; const take = board || !!t.down; app.el.catch.style.pointerEvents = take ? 'auto' : 'none';
  app.el.catch.style.cursor = board && app.tool === 'browse' ? 'grab' : t.pointer && t.pointer !== 'lens' && t.pointer !== 'spot' ? 'none' : t.cursor || 'default'; app.el.catch.style.touchAction = 'none';
}

/* ── pointer ── */
const touches = new Map(); let active = null, pinch = null, panning = null, space = false;
const pt = e => { const p = toLocal(e.clientX, e.clientY); return { x: p.x, y: p.y, cx: e.clientX, cy: e.clientY, p: e.pointerType === 'pen' ? e.pressure || .5 : .5, pen: e.pointerType === 'pen', shift: e.shiftKey, alt: e.altKey, e }; };
function down(e) {
  if (e.pointerType === 'touch') { touches.set(e.pointerId, e); if (touches.size === 2) { tool().cancel?.(); app.draft = null; active = null; const [a, b] = [...touches.values()]; pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; dirty(); return; } }
  if (pinch) return; if (app.editing) { commitEdit(); if (app.tool === 'text' || app.tool === 'note') return; }
  app.el.catch.setPointerCapture(e.pointerId); movePointer(e.clientX, e.clientY); const s = app.surface;
  if (s.kind === 'board' && s.bg.type !== 'glass' && (space || e.button === 1 || (app.tool === 'browse' && e.button === 0))) { panning = { x: e.clientX, y: e.clientY }; app.el.catch.style.cursor = 'grabbing'; return; }
  if (e.button !== 0) return; if (tool().pointer) { ring(e.clientX, e.clientY); return; }
  active = e.pointerId; tool().down?.(pt(e));
}
function move(e) {
  if (touches.has(e.pointerId)) touches.set(e.pointerId, e);
  if (pinch && touches.size >= 2) { const [a, b] = [...touches.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x = (a.clientX + b.clientX) / 2, y = (a.clientY + b.clientY) / 2, s = app.surface; if (s.kind === 'board' && s.bg.type !== 'glass') { s.view.x += x - pinch.x; s.view.y += y - pinch.y; zoomAt(s, x, y, d / pinch.d); } else scroller(x, y).scrollBy(pinch.x - x, pinch.y - y); pinch = { d, x, y }; return; }
  if (panning) { const v = app.surface.view; v.x += e.clientX - panning.x; v.y += e.clientY - panning.y; panning = { x: e.clientX, y: e.clientY }; dirty(); return; }
  if (active === e.pointerId) { const list = e.getCoalescedEvents?.() || []; if (tool().many && list.length > 1) for (const c of list) tool().move?.(pt(c)); else tool().move?.(pt(e)); } else if (active == null) tool().hover?.(pt(e));
}
function up(e) {
  touches.delete(e.pointerId); if (pinch) { if (!touches.size) pinch = null; return; } if (panning) { panning = null; route(); return; }
  if (active === e.pointerId) { active = null; if (e.type === 'pointercancel') { tool().cancel?.(); app.draft = null; dirty(); } else tool().up?.(pt(e)); }
}
/** The part of the ebook that scrolls under a point. */
function scroller(x, y) { for (let n = document.elementsFromPoint(x, y).find(n => n !== app.host && n !== app.el.hl); n && n !== document.body; n = n.parentElement) { const s = getComputedStyle(n); if (/auto|scroll/.test(s.overflowY) && n.scrollHeight > n.clientHeight + 4) return n; } return document.scrollingElement; }

/* ── wheel: size for pointers and board tools, scroll for the page ── */
function wheel(e) {
  if (isUI(e)) return; const s = app.surface, t = tool(), sheet = s.kind === 'board' && s.bg.type !== 'glass', dy = e.deltaY * (e.deltaMode ? 33 : 1), dx = e.deltaX * (e.deltaMode ? 33 : 1);
  if ((e.ctrlKey || e.metaKey) && sheet) { e.preventDefault(); zoomAt(s, e.clientX, e.clientY, Math.exp(-clamp(dy, -120, 120) * .0028)); return; }
  if (t.size && !e.ctrlKey && !e.metaKey && (e.altKey || (settings.wheel === 'size' && !e.shiftKey && (t.pointer || s.kind === 'board')))) {
    e.preventDefault(); wheelSize(t.id, e); showSize(t.id, e.clientX, e.clientY); return;
  }
  if (sheet) { e.preventDefault(); if (e.shiftKey) s.view.x -= dy || dx; else { s.view.x -= dx; s.view.y -= dy; } dirty(); return; }
  if (s.kind === 'board') { e.preventDefault(); return; }
  if (e.shiftKey && t.pointer) { e.preventDefault(); scroller(e.clientX, e.clientY).scrollBy(0, dy || dx); return; }
  if (app.el.catch.style.pointerEvents === 'auto') { const n = scroller(e.clientX, e.clientY); if (n !== document.scrollingElement) { e.preventDefault(); n.scrollBy(dx, dy); } }
}

/* ── keyboard ── */
function keydown(e) {
  if (typing(e) || (app.cfg.keys === false && e.key !== 'Escape')) return; const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase(), board = app.surface?.kind === 'board', busy = board || app.tool !== 'browse' || app.sel.length;
  if (mod && k === 'k') { e.preventDefault(); emit('search'); return; }
  if (k === 'escape') { if (app.menu) { app.menu(); return; } if (app.present) { emit('present', false); return; } if (app.sel.length) { app.sel = []; emit('select'); dirty(); } else if (app.tool !== 'browse') setTool('browse'); return; }
  if (!busy && !(e.altKey && k === 'b')) return; const eat = () => { e.preventDefault(); e.stopPropagation(); };
  if (mod) {
    if (k === 'z') { eat(); e.shiftKey ? redo() : undo(); } else if (k === 'y') { eat(); redo(); } else if (k === 'd' && app.sel.length) { eat(); duplicateSel(); }
    else if (k === 'c' && app.sel.length) { clip = selected().map(o => ({ ...settle(o) })); } else if (k === 'x' && app.sel.length) { clip = selected().map(o => ({ ...settle(o) })); removeSel(); } else if (k === 'a' && app.tool === 'select') { eat(); app.sel = allObjs().filter(o => !o.lock && o.t !== 'hl').map(o => o.id); emit('select'); dirty(); }
    else if (k === '0' && board) { eat(); fit(); } return;
  }
  if (e.altKey && k === 'b') { eat(); emit('bolt'); return; }
  if (k === ' ' && board) { eat(); space = true; app.el.catch.style.cursor = 'grab'; return; }
  if ((k === 'delete' || k === 'backspace') && app.sel.length) { eat(); removeSel(); return; }
  if (/^arrow/.test(k) && app.sel.length) { eat(); const n = e.shiftKey ? 10 : 1, d = { arrowleft: [-n, 0], arrowright: [n, 0], arrowup: [0, -n], arrowdown: [0, n] }[k]; change('Move', () => selected().forEach(o => { settle(o); shift(o, ...d); }), layerOf(app.sel[0])); return; }
  if (/^arrow(left|right)$|^page(up|down)$/.test(k) && board) { eat(); emit('turn', /right|down/.test(k) ? 1 : -1); return; }
  const t = tool(); if ((k === '[' || k === ']') && t.size) { eat(); const c = sizeOf(t.id); setSize(t.id, c + (k === ']' ? 1 : -1) * Math.max(1, c * .1)); showSize(t.id); return; }
  if (e.altKey) return; for (const it of app.items.values()) if (it.key === k) { eat(); run(it.id, 'key'); return; }
}
function keyup(e) { if (e.key === ' ') { space = false; route(); } }
let clip = [];
async function paste(e) {
  if (typing(e)) return; const files = [...(e.clipboardData?.files || [])].filter(f => /^image\/|pdf$/.test(f.type)); if (files.length) { e.preventDefault(); app.takeFiles(files); return; }
  if (clip.length && (app.tool !== 'browse' || app.surface.kind === 'board')) { e.preventDefault(); const made = clip.map(o => { const c = { ...o, id: nid() }; shift(c, 24, 24); anchor(c); return c; }); clip = made.map(o => ({ ...o })); setTool('select'); change('Paste', l => l.push(...made)); app.sel = made.map(o => o.id); emit('select'); return; }
  const t = e.clipboardData?.getData('text/plain'); if (t && app.surface.kind === 'board') { e.preventDefault(); app.addText(t.slice(0, 4000)); }
}

/* ── selection: frame, handles and the small toolbar beside it ── */
let frame, dragging = null;
const HANDLES = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]];
function buildSel() {
  const box = app.el.sel; box.replaceChildren(); frame = null; const list = selected(); if (!list.length) return; const o = list[0];
  for (const x of list.length > 1 ? list : []) box.append(h('div', { class: 'sf', 'data-o': x.id }));
  if (list.length === 1) {
    if (o.t === 'line') { for (const k of o.el ? ['1', 'm', '2'] : ['1', 'm', '2']) box.append(h('div', { class: 'hd pt', 'data-ui': '', 'data-k': k, onpointerdown: e => dragLine(e, o.id, k) })); }
    else {
      frame = h('div', { class: 'sf one', 'data-o': o.id }); box.append(frame);
      if (!o.lock && o.t !== 'hl' && o.t !== 'mark') { for (const [x, y] of HANDLES) frame.append(h('div', { class: 'hd', 'data-ui': '', style: { left: (x + 1) * 50 + '%', top: (y + 1) * 50 + '%', cursor: x && y ? (x === y ? 'nwse-resize' : 'nesw-resize') : x ? 'ew-resize' : 'ns-resize' }, onpointerdown: e => dragSize(e, o.id, x, y) })); frame.append(h('div', { class: 'hd rot', 'data-ui': '', html: icon('rotate-cw', 14), onpointerdown: e => dragTurn(e, o.id), title: 'Turn' })); }
    }
  }
  box.append(toolbar(list)); syncSel();
}
function toolbar(list) {
  const o = list[0], one = list.length === 1, words = one && (o.t === 'text' || o.t === 'shape'), quote = list.filter(x => x.q).map(x => x.q).join('\n');
  return h('div', { class: 'ctx', 'data-ui': '' },
    words && ibtn('text-cursor-input', 'Edit the words', () => editText(byId(o.id))), one && o.t === 'img' && ibtn('sliders-horizontal', 'Adjust picture', () => emit('opencat', 'photo')),
    quote && ibtn('copy', 'Copy the words', () => copyText(quote)), !quote && ibtn('copy-plus', 'Duplicate', () => duplicateSel()),
    !quote && ibtn('bring-to-front', 'Bring to front', () => order(1)), !quote && ibtn('send-to-back', 'Send to back', () => order(-1)),
    !quote && ibtn(o.lock ? 'lock-open' : 'lock', o.lock ? 'Unlock' : 'Lock in place', () => { patchSel({ lock: !o.lock }, 'Lock'); buildSel(); }), ibtn('trash-2', 'Delete', () => removeSel()));
}
export function syncSel() {
  const box = app.el.sel, list = selected(); if (!list.length) { if (box.childElementCount) box.replaceChildren(); return; } let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const o of list) { const b = clientBox(o), n = box.querySelector(`[data-o="${o.id}"]`), c = Math.abs(Math.cos(b.r)), s = Math.abs(Math.sin(b.r)), bw = b.w * c + b.h * s, bh = b.w * s + b.h * c; x0 = Math.min(x0, b.cx - bw / 2); x1 = Math.max(x1, b.cx + bw / 2); y0 = Math.min(y0, b.cy - bh / 2); y1 = Math.max(y1, b.cy + bh / 2); if (n) n.style.cssText = `width:${b.w}px;height:${b.h}px;transform:translate(${b.cx - b.w / 2}px,${b.cy - b.h / 2}px) rotate(${b.r}rad)`; }
  const o = list[0]; if (list.length === 1 && o.t === 'line') { const g = lineGeo(o), pl = unplaceInv(o); for (const [k, x, y] of [['1', o.x1, o.y1], ['m', g.mx, g.my], ['2', o.x2, o.y2]]) { const n = box.querySelector(`[data-k="${k}"]`), p = pl(x, y); if (n) n.style.transform = `translate(${p.x}px,${p.y}px)`; } }
  const bar = box.querySelector('.ctx'); if (bar) { const bw = bar.offsetWidth, bh = bar.offsetHeight, ty = y0 - bh - (list.length === 1 && o.t !== 'hl' && o.t !== 'mark' ? 44 : 14); bar.style.transform = `translate(${clamp((x0 + x1) / 2 - bw / 2, 8, W() - bw - 8)}px,${ty > 8 ? ty : Math.min(y1 + 18, H() - bh - 8)}px)`; bar.style.visibility = dragging || app.editing ? 'hidden' : ''; }
}
const unplaceInv = o => { const b = clientBox(o), ox = o.x + o.w / 2, oy = o.y + o.h / 2; return (x, y) => ({ x: b.cx + (x - ox) * b.z, y: b.cy + (y - oy) * b.z }); };
function dragStart(e, mv, end) { e.preventDefault(); e.stopPropagation(); const n = e.currentTarget; n.setPointerCapture(e.pointerId); dragging = true; n.onpointermove = ev => { mv(ev); dirty(); }; n.onpointerup = n.onpointercancel = ev => { n.onpointermove = n.onpointerup = n.onpointercancel = null; dragging = null; end?.(ev); dirty(); }; }
function dragSize(e, id, hx, hy) {
  const o = settle(byId(id)), hist = begin(layerOf(id)), s = { ...o }, c0 = { x: s.x + s.w / 2, y: s.y + s.h / 2 }, r = s.r || 0, C = Math.cos(r), S = Math.sin(r), corner = hx && hy;
  dragStart(e, ev => {
    const p = toLocal(ev.clientX, ev.clientY), dx = p.x - c0.x, dy = p.y - c0.y, lx = dx * C + dy * S, ly = -dx * S + dy * C, ax = -hx * s.w / 2, ay = -hy * s.h / 2; let w = hx ? Math.max(12, hx * (lx - ax)) : s.w, hh = hy ? Math.max(12, hy * (ly - ay)) : s.h; const keep = corner && (ev.shiftKey !== ['sticker', 'emoji', 'gif', 'img', 'text', 'ink'].includes(o.t));
    if (keep) { const k = Math.max(w / s.w, hh / s.h); w = s.w * k; hh = s.h * k; } if (o.t === 'text') { if (corner) { o.fs = clamp(s.fs * w / s.w, 6, 600); if (s.pad) o.pad = s.pad * w / s.w; } o.minH = o.note ? hh : 0; }
    o.w = w; o.h = hh; if (o.t === 'text') fitText(o); const nx = hx ? ax + hx * o.w / 2 : 0, ny = hy ? ay + hy * o.h / 2 : o.t === 'text' ? (o.h - s.h) / 2 : 0; o.x = c0.x + nx * C - ny * S - o.w / 2; o.y = c0.y + nx * S + ny * C - o.h / 2;
  }, () => { anchor(o); hist.end('Resize'); });
}
function dragTurn(e, id) { const o = settle(byId(id)), hist = begin(layerOf(id)); dragStart(e, ev => { const b = clientBox(o); let a = Math.atan2(ev.clientY - b.cy, ev.clientX - b.cx) + Math.PI / 2; const q = Math.PI / 12; if (ev.shiftKey) a = Math.round(a / q) * q; else for (const n of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) if (Math.abs(a - n) < .05) a = n; o.r = a; }, () => hist.end('Turn')); }
function dragLine(e, id, k) { const o = settle(byId(id)), hist = begin(layerOf(id)); dragStart(e, ev => { const p = toLocal(ev.clientX, ev.clientY); if (k === 'm') { o.mx = p.x; o.my = p.y; const sx = (o.x1 + o.x2) / 2, sy = (o.y1 + o.y2) / 2; if (!o.el && Math.hypot(sx - p.x, sy - p.y) < 6 / zoomOf()) { delete o.mx; delete o.my; } } else { const n = k === '1' ? '2' : '1', dx = (p.x - o['x' + k]) / 2, dy = (p.y - o['y' + k]) / 2; let { x, y } = p; if (ev.shiftKey) [x, y] = snap15(o['x' + n], o['y' + n], x, y); o['x' + k] = x; o['y' + k] = y; if (o.mx != null) { o.mx += dx; o.my += dy; } } boxLine(o); }, () => { anchor(o); hist.end('Line'); }); }
export function snap15(x0, y0, x, y) { const a = Math.round(Math.atan2(y - y0, x - x0) / (Math.PI / 12)) * Math.PI / 12, d = Math.hypot(x - x0, y - y0); return [x0 + Math.cos(a) * d, y0 + Math.sin(a) * d]; }

/* ── the select tool ── */
let grab = null, box = null;
export const selectTool = {
  cursor: 'default',
  down(p) {
    const o = topAt(p, 8, false); if (!o) { if (!p.shift) app.sel = []; box = { x: p.cx, y: p.cy, x2: p.cx, y2: p.cy, base: [...app.sel] }; emit('select'); dirty(); return; }
    if (p.shift) { app.sel = app.sel.includes(o.id) ? app.sel.filter(i => i !== o.id) : [...app.sel, o.id]; emit('select'); } else if (!app.sel.includes(o.id)) { app.sel = [o.id]; emit('select'); }
    if (p.alt) duplicateSel(0); const list = selected().filter(x => !x.lock && x.t !== 'hl'); if (list.length) { list.forEach(x => settle(x)); grab = { p, list, hist: begin(layerOf(list[0].id)), moved: false }; }
  },
  move(p) {
    if (box) { box.x2 = p.cx; box.y2 = p.cy; const m = app.el.marq, x = Math.min(box.x, p.cx), y = Math.min(box.y, p.cy), w = Math.abs(p.cx - box.x), hh = Math.abs(p.cy - box.y); m.style.cssText = `display:block;transform:translate(${x}px,${y}px);width:${w}px;height:${hh}px`; app.sel = [...new Set([...box.base, ...allObjs().filter(o => { if (o.lock) return false; const b = clientBox(o); return b.cx > x && b.cx < x + w && b.cy > y && b.cy < y + hh; }).map(o => o.id)])]; emit('select'); dirty(); return; }
    if (!grab) return; const dx = p.x - grab.p.x, dy = p.y - grab.p.y; if (!grab.moved && Math.hypot(p.cx - grab.p.cx, p.cy - grab.p.cy) < 4) return; grab.moved = dragging = true; grab.list.forEach(o => shift(o, dx, dy)); grab.p = p; dirty();
  },
  up() { app.el.marq.style.display = 'none'; dragging = null; if (box) { box = null; return; } if (grab) { if (grab.moved) { grab.list.forEach(o => anchor(o)); grab.hist.end('Move'); } grab = null; } syncSel(); },
  cancel() { app.el.marq.style.display = 'none'; grab?.hist.cancel(); grab = box = dragging = null; }
};

/* ── typing on the page ── */
export function editText(o, fresh = false) {
  commitEdit(); if (!o || o.lock) return; settle(o); const L = layerOf(o.id); if (!L) return; const hist = fresh ? null : begin(L); o._ed = true; o.text ||= '';
  const ta = h('textarea', { class: 'edit', 'data-ui': '', spellcheck: 'false', 'aria-label': 'Type your words', dir: 'auto', placeholder: 'Type here' }); ta.value = o.text;
  ta.oninput = () => { o.text = ta.value; fitText(o); placeEdit(); dirty(); };
  ta.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape' || (e.key === 'Enter' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); commitEdit(); } }; ta.onkeyup = e => e.stopPropagation();
  app.editing = { o, ta, hist, L, fresh }; app.el.fxui.append(ta); fitText(o); placeEdit(); ta.focus({ preventScroll: true }); ta.select(); dirty(); emit('editing', true);
}
function placeEdit() {
  const E = app.editing; if (!E) return; const { o, ta } = E, b = clientBox(o), z = b.z, t = textBox(o), T = layoutText(o), al = o.al || (o.t === 'shape' ? 'center' : 'start'), hh = Math.max(T.th, lineH(o)) * z, top = t.mid ? t.y * z + Math.max(0, (t.h * z - hh) / 2) : t.y * z;
  ta.style.cssText = `left:${b.cx - b.w / 2 + t.x * z}px;top:${b.cy - b.h / 2 + top}px;width:${t.w * z + 4}px;height:${hh + 6}px;font:${fontCSS(o, o.fs * z)};line-height:${lineH(o) * z}px;color:${o.tc || o.c || '#1c1a17'};text-align:${al};transform-origin:${b.w / 2 - t.x * z}px ${b.h / 2 - top}px;transform:rotate(${b.r}rad)`;
}
export function commitEdit() {
  const E = app.editing; if (!E) return; app.editing = null; const { o, ta, hist, L, fresh } = E; ta.remove(); delete o._ed; const empty = !o.text.trim() && o.t === 'text';
  if (fresh) { L.objs = L.objs.filter(x => x !== o); if (!empty) { anchor(o); change('Text', l => l.push(o), L); app.sel = app.tool === 'select' ? [o.id] : []; } emit('select'); }
  else if (empty) { app.sel = []; L.objs = L.objs.filter(x => x !== o); hist.end('Delete'); emit('select'); } else hist.end('Edit text');
  emit('editing', false); dirty();
}
/** Put a symbol where the cursor is (phonetic keys, emoji). Returns false when nothing is being typed. */
export function insertText(t) { const E = app.editing; if (!E) return false; const { ta } = E, a = ta.selectionStart, b = ta.selectionEnd; ta.value = ta.value.slice(0, a) + t + ta.value.slice(b); ta.selectionStart = ta.selectionEnd = a + t.length; ta.oninput(); ta.focus({ preventScroll: true }); return true; }

export function initInput() {
  const c = app.el.catch; c.addEventListener('pointerdown', down); c.addEventListener('pointermove', move); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('dblclick', e => { const o = topAt(toLocal(e.clientX, e.clientY)); if (o && (o.t === 'text' || o.t === 'shape') && (app.tool === 'select' || app.tool === 'browse' || app.tool === 'text')) { setTool('select'); app.sel = [o.id]; emit('select'); editText(byId(o.id)); } }); c.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('pointermove', e => movePointer(e.clientX, e.clientY, !isUI(e)), { capture: true, passive: true }); document.documentElement.addEventListener('pointerleave', () => movePointer(ptr.x, ptr.y, false));
  addEventListener('pointerdown', e => { if (isUI(e)) return; if (app.surface.kind === 'page' && tool().pointer) ring(e.clientX, e.clientY); }, { capture: true, passive: true });
  addEventListener('pointerup', e => { if (!isUI(e) && app.surface.kind === 'page') tool().pageUp?.(e); }, { capture: true });
  addEventListener('wheel', wheel, { passive: false, capture: true }); addEventListener('keydown', keydown, true); addEventListener('keyup', keyup, true); addEventListener('paste', paste, true);
  for (const ev of ['keydown', 'keyup', 'keypress', 'paste']) app.sr.addEventListener(ev, e => { if (typing(e)) e.stopPropagation(); }); // typing in our boxes must not trigger the ebook's shortcuts
  on('select', buildSel); on('drawn', () => { syncSel(); placeEdit(); });
}
