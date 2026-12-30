// Effects drawn over everything on the page or board: pointers, vanishing ink, celebrations, banners and the curtain.
import { app, settings, h, icon, clamp, sizeOf, calm, emit, pick, play } from './core.js';
import { W, H, paintBoard, inkPath, zoomOf } from './scene.js';
import { stickerImage } from './stickers.js';

export const ptr = { x: -999, y: -999, on: false, mode: null, tail: [] };
const rings = [], fades = [], bits = [];
let hud = null, raf = 0;
const now = () => performance.now();
export const wake = () => { raf ||= requestAnimationFrame(tick); };

export function setPointer(mode) { ptr.mode = mode; ptr.tail.length = 0; document.documentElement.classList.toggle('hd-nocursor', !!mode && mode !== 'lens' && mode !== 'spot'); if (mode !== 'lens') hideLens(); wake(); }
export function movePointer(x, y, on = true) { ptr.x = x; ptr.y = y; ptr.on = on; if (ptr.mode === 'laser' && settings.ink.tail && on) ptr.tail.push([x, y, now()]); if (!on) hideLens(); if (ptr.mode || hud) wake(); }
export function ring(x, y, c = settings.ink.color) { rings.push({ x, y, c, t: now(), r: Math.max(26, sizeOf(app.tool) || 26) }); wake(); }
/** Shows the new size next to the pointer while the wheel turns. */
export function showSize(id, x = ptr.x, y = ptr.y) { const board = app.surface.kind === 'board' && !['laser', 'spot', 'lens', 'arrow'].includes(id); hud = { id, x, y, t: now(), z: board ? zoomOf() : 1 }; wake(); }
export function fade(pts, c, s) { const f = { pts, c, s, t: 0 }; fades.push(f); wake(); return f; }

/* ── celebrations ── */
const COL = ['#f2382c', '#ffc917', '#2f49e6', '#17a35b', '#e6307f', '#12a7e0', '#ff8616'];
export function confetti({ x = W() / 2, y = H() * .35, n = 150, power = 13, spread = Math.PI * 2, dir = -Math.PI / 2 } = {}) {
  if (calm()) n = 24; for (let i = 0; i < n; i++) { const a = dir + (Math.random() - .5) * spread, v = power * (.35 + Math.random() * .9); bits.push({ k: 'c', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, g: .3, w: 7 + Math.random() * 8, h: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: pick(COL), life: 130 + Math.random() * 60, dr: .985 }); } wake();
}
export function cannons() { confetti({ x: 0, y: H(), n: 110, power: 24, spread: .7, dir: -Math.PI / 3 }); confetti({ x: W(), y: H(), n: 110, power: 24, spread: .7, dir: -Math.PI * 2 / 3 }); }
export function fireworks(times = 6) { for (let i = 0; i < (calm() ? 1 : times); i++) setTimeout(() => { const x = W() * (.15 + Math.random() * .7), y = H() * (.12 + Math.random() * .4), c = pick(COL); play('pop'); for (let j = 0; j < 70; j++) { const a = j / 70 * Math.PI * 2, v = 4 + Math.random() * 5; bits.push({ k: 's', x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .09, c: Math.random() < .25 ? '#fff' : c, life: 55 + Math.random() * 30, dr: .965 }); } wake(); }, i * 330); }
export function rain(items, n = 46) { for (let i = 0; i < (calm() ? 8 : n); i++) bits.push({ k: 'e', v: pick(items), x: Math.random() * W(), y: -60 - Math.random() * H() * .9, vx: (Math.random() - .5) * 1.2, vy: 3 + Math.random() * 3.5, g: .02, r: (Math.random() - .5) * .6, vr: (Math.random() - .5) * .04, s: 38 + Math.random() * 34, life: 420, dr: 1 }); wake(); }

function drawLaser(g, x, y, d, c) {
  const G = g.createRadialGradient(x, y, 0, x, y, d); G.addColorStop(0, c); G.addColorStop(.34, c + 'cc'); G.addColorStop(.5, c + '55'); G.addColorStop(1, c + '00'); g.fillStyle = G; g.beginPath(); g.arc(x, y, d, 0, 7); g.fill();
  g.fillStyle = c; g.beginPath(); g.arc(x, y, d * .42, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(x - d * .1, y - d * .1, d * .15, 0, 7); g.fill();
}
function tick() {
  raf = 0; const cv = app.el.fx; if (!cv) return; const g = cv.getContext('2d'), t = now(), D = app.dpr; let live = false; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W(), H()); const c = settings.ink.color;
  if (ptr.mode === 'spot') { // everything dark except the light
    const s = sizeOf('spot'), shape = settings.ink.spot; g.fillStyle = 'rgba(10,10,14,.78)'; g.fillRect(0, 0, W(), H()); g.globalCompositeOperation = 'destination-out';
    if (shape === 'circle') { const G = g.createRadialGradient(ptr.x, ptr.y, s * .82, ptr.x, ptr.y, s); G.addColorStop(0, '#000'); G.addColorStop(1, 'transparent'); g.fillStyle = G; g.beginPath(); g.arc(ptr.x, ptr.y, s, 0, 7); g.fill(); }
    else { g.fillStyle = '#000'; g.beginPath(); if (shape === 'strip') g.rect(0, ptr.y - s * .32, W(), s * .64); else g.roundRect(ptr.x - s * 1.35, ptr.y - s * .7, s * 2.7, s * 1.4, 18); g.fill(); }
    g.globalCompositeOperation = 'source-over'; if (shape === 'strip') { g.fillStyle = c; g.fillRect(0, ptr.y + s * .32, W(), 4); }
  }
  if (ptr.mode === 'lens' && ptr.on) drawLens(g);
  if (ptr.mode === 'laser' && ptr.on) {
    const s = sizeOf('laser'), T = ptr.tail; while (T.length && t - T[0][2] > 380) T.shift();
    if (T.length > 2) { live = true; g.lineCap = 'round'; for (let i = 1; i < T.length; i++) { const k = 1 - (t - T[i][2]) / 380; g.globalAlpha = k * .55; g.strokeStyle = c; g.lineWidth = s * .55 * k + 1; g.beginPath(); g.moveTo(T[i - 1][0], T[i - 1][1]); g.lineTo(T[i][0], T[i][1]); g.stroke(); } g.globalAlpha = 1; }
    drawLaser(g, ptr.x, ptr.y, s / 2 + 5, c);
  }
  if (ptr.mode === 'arrow' && ptr.on) { const s = sizeOf('arrow') / 24; g.save(); g.translate(ptr.x, ptr.y); g.scale(s, s); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 8; g.shadowOffsetY = 3; g.fillStyle = c; g.strokeStyle = '#fff'; g.lineWidth = 2; g.lineJoin = 'round'; const p = new Path2D('M0 0L0 22L5.6 17L9.4 25.4L13.6 23.5L9.9 15.4L17.4 15.2Z'); g.fill(p); g.shadowColor = 'transparent'; g.stroke(p); g.restore(); }
  for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i], k = (t - r.t) / 520; if (k >= 1) { rings.splice(i, 1); continue; } live = true; g.globalAlpha = 1 - k; g.strokeStyle = r.c; g.lineWidth = 5 * (1 - k) + 1; g.beginPath(); g.arc(r.x, r.y, r.r * (.5 + k * 1.5), 0, 7); g.stroke(); g.globalAlpha = 1; }
  for (let i = fades.length - 1; i >= 0; i--) { const f = fades[i], age = f.t ? (t - f.t) / 1000 : 0, k = clamp(1 - (age - 1.6) / .9, 0, 1); if (k <= 0) { fades.splice(i, 1); continue; } live = true; g.globalAlpha = k; g.fillStyle = f.c; g.shadowColor = f.c; g.shadowBlur = 10; g.fill(inkPath({ pts: f.pts, s: f.s, b: 'pen', live: !f.t })); g.shadowBlur = 0; g.globalAlpha = 1; }
  for (let i = bits.length - 1; i >= 0; i--) {
    const b = bits[i]; b.life--; b.vy += b.g; b.vx *= b.dr; b.vy *= b.dr; b.px = b.x; b.py = b.y; b.x += b.vx; b.y += b.vy; b.r += b.vr || 0; if (b.life <= 0 || b.y > H() + 80) { bits.splice(i, 1); continue; } live = true; g.globalAlpha = Math.min(1, b.life / 24);
    if (b.k === 's') { g.strokeStyle = b.c; g.lineWidth = 2.6; g.beginPath(); g.moveTo(b.px - b.vx, b.py - b.vy); g.lineTo(b.x, b.y); g.stroke(); }
    else { g.save(); g.translate(b.x, b.y); g.rotate(b.r); if (b.k === 'c') { g.scale(1, Math.cos(b.life * .16)); g.fillStyle = b.c; g.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); } else if (b.v[0] === '#') { const im = stickerImage(b.v.slice(1)); if (im.complete) g.drawImage(im, -b.s / 2, -b.s / 2, b.s, b.s); } else { g.font = `${b.s}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(b.v, 0, 0); } g.restore(); }
    g.globalAlpha = 1;
  }
  if (hud) {
    const k = (t - hud.t) / 900; if (k >= 1) hud = null; else { live = true; g.globalAlpha = Math.min(1, (1 - k) * 2.5); const s = sizeOf(hud.id), r = Math.max(3, s * hud.z / (hud.id === 'spot' || hud.id === 'lens' ? 1 : 2)); if (!['laser', 'spot', 'lens', 'arrow'].includes(hud.id)) { g.lineWidth = 2; g.strokeStyle = '#fff'; g.beginPath(); g.arc(hud.x, hud.y, r + 1.5, 0, 7); g.stroke(); g.strokeStyle = '#1c1a17'; g.beginPath(); g.arc(hud.x, hud.y, r, 0, 7); g.stroke(); }
      const lab = String(s); g.font = '700 16px "Hanken Grotesk", system-ui, sans-serif'; const w = g.measureText(lab).width + 20, bx = clamp(hud.x + Math.min(r, 90) + 14, 8, W() - w - 8), by = clamp(hud.y - 14, 8, H() - 36); g.fillStyle = '#1c1a17'; g.beginPath(); g.roundRect(bx, by, w, 28, 14); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(lab, bx + w / 2, by + 14.5); g.globalAlpha = 1; }
  }
  if (live) wake();
}

/* ── magnifier: boards are redrawn larger, the ebook page is copied into a round lens ── */
let lensBlock = null, lensCopy = null;
function drawLens(g) {
  const R = sizeOf('lens'), k = settings.ink.zoom, { x, y } = ptr, s = app.surface;
  if (s.kind === 'board' && s.bg.type !== 'glass') { hideLens(); const v = s.view; g.save(); g.beginPath(); g.arc(x, y, R, 0, 7); g.fillStyle = app.desk || '#d8dbe0'; g.fill(); g.clip(); paintBoard(g, s, { x: x - (x - v.x) * k, y: y - (y - v.y) * k, z: v.z * k }); g.restore(); }
  else pageLens(x, y, R, k);
  g.lineWidth = 6; g.strokeStyle = '#fff'; g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke(); g.lineWidth = 2; g.strokeStyle = '#1c1a17'; g.beginPath(); g.arc(x, y, R + 3, 0, 7); g.stroke();
}
export function hideLens() { if (app.el.lens) app.el.lens.style.display = 'none'; lensBlock = null; }
function pageLens(x, y, R, k) {
  const L = app.el.lens, root = app.cfg.rootEl; let b = document.elementsFromPoint(x, y).find(e => e !== app.host && e !== app.el.hl && e !== L && root.contains(e)); if (!b) return hideLens();
  while (b !== root && b.parentElement !== root && b.parentElement.getBoundingClientRect().height < 1300) b = b.parentElement;
  if (b !== lensBlock) { // rebuild the copy only when the pointer reaches another block; empty copies of the parents keep the book's own styles working
    lensBlock = b; let inner = lensCopy = b.cloneNode(true); for (let n = b.parentElement; n && n !== document.body; n = n.parentElement) { const c = n.cloneNode(false); c.style.setProperty('display', 'contents', 'important'); c.append(inner); inner = c; } L.replaceChildren(inner);
  }
  const r = b.getBoundingClientRect(); let bg = 'rgb(255,255,255)'; for (let n = b; n; n = n.parentElement) { const c = getComputedStyle(n).backgroundColor; if (c && !/, 0\)$|transparent/.test(c)) { bg = c; break; } }
  L.style.cssText = `display:block;position:fixed;left:${x - R}px;top:${y - R}px;width:${R * 2}px;height:${R * 2}px;border-radius:50%;overflow:hidden;pointer-events:none;z-index:2147482990;background:${bg};margin:0`;
  Object.assign(lensCopy.style, { position: 'absolute', left: '0', top: '0', margin: '0', width: r.width + 'px', height: r.height + 'px', maxWidth: 'none', transformOrigin: '0 0', transform: `translate(${R - (x - r.left) * k}px,${R - (y - r.top) * k}px) scale(${k})` });
}

/* ── banner: one big line across the screen ── */
export function banner(text, { color = '#f2382c', ms = 3500, name } = {}) {
  app.el.top.querySelector('.bigline')?.remove(); const b = h('div', { class: 'bigline', style: { '--c': color, '--on': color === '#ffc917' ? '#1c1a17' : '#fff' }, role: 'status' }, name && h('span', { class: 'art', html: `<img alt="" src="${stickerImage(name).src}">` }), h('strong', {}, text)); app.el.top.append(b); if (ms) setTimeout(() => { b.classList.add('out'); setTimeout(() => b.remove(), 420); }, ms); b.onclick = () => b.remove(); return b;
}
export function countdown(n = 3, then) { const box = h('div', { class: 'count' }); app.el.top.append(box); const step = () => { if (n <= 0) { box.remove(); then?.(); return; } box.replaceChildren(h('b', {}, String(n))); play('tick'); n--; setTimeout(step, 850); }; step(); }

/* ── curtain: cover the screen and uncover it from the top or the bottom ── */
export function curtain(show = !app.el.curtain) {
  if (!show) { app.el.curtain?.remove(); app.el.curtain = null; emit('curtain'); return; } if (app.el.curtain) return;
  let a = 0, b = 0; const set = () => { c.style.top = a + 'px'; c.style.bottom = b + 'px'; };
  const grip = (side, label) => { const g = h('button', { type: 'button', class: 'grip ' + side, 'aria-label': label, html: icon('grip-horizontal', 26) }); g.onpointerdown = e => { g.setPointerCapture(e.pointerId); g.onpointermove = m => { if (side === 'top') a = clamp(m.clientY - 16, 0, H() - b - 60); else b = clamp(H() - m.clientY - 16, 0, H() - a - 60); set(); }; }; g.onpointerup = () => { g.onpointermove = null; if (a + b > H() - 90) curtain(false); }; g.onkeydown = e => { const d = e.key === 'ArrowDown' ? 40 : e.key === 'ArrowUp' ? -40 : 0; if (!d) return; e.preventDefault(); if (side === 'top') a = clamp(a + d, 0, H() - b - 60); else b = clamp(b - d, 0, H() - a - 60); set(); }; return g; };
  const c = app.el.curtain = h('div', { class: 'curtain' }, grip('top', 'Uncover from the top'), h('button', { type: 'button', class: 'btn light', onclick: () => curtain(false) }, 'Open curtain'), grip('bot', 'Uncover from the bottom')); app.el.fxui.append(c); set(); emit('curtain');
}
