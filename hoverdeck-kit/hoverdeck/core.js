// Hover Deck core: shared state, events, saving, sounds and small interface helpers.
import { ICONS } from './icons.js';

export const VERSION = '1.1.2';

export const app = {
  cfg: {},            // mount options
  sr: null,           // shadow root that holds every piece of interface
  el: {},             // named interface elements
  tool: 'browse',     // active tool id
  lastTool: 'pen',    // last drawing tool, for quick return
  surface: null,      // what we are drawing on: the book page or a board
  sel: [],            // ids of selected objects
  items: new Map(),   // every tool and action by id
  cats: [],           // deck categories in order
  phase: null,        // current lesson phase
  editing: null       // text object being edited
};

/* ── events ── */
const subs = {};
export const on = (ev, fn) => { (subs[ev] ||= new Set()).add(fn); return () => subs[ev].delete(fn); };
export const emit = (ev, data) => subs[ev]?.forEach(f => { try { f(data); } catch (e) { console.error('[hoverdeck]', ev, e); } });

/* ── small helpers ── */
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
let seq = 0;
export const nid = () => Date.now().toString(36) + (seq++).toString(36) + Math.random().toString(36).slice(2, 5);
export const debounce = (fn, ms) => { let t; const f = (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; f.flush = (...a) => { clearTimeout(t); fn(...a); }; return f; };
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const mmss = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
export const isDark = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * .299 + ((n >> 8) & 255) * .587 + (n & 255) * .114) < 150; };
export const inkOn = hex => (isDark(hex) ? '#ffffff' : '#1c1a17');
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Build an element: h('button', { class:'x', onclick(){} }, 'text', child). `html` is only ever used with our own markup. */
export function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag); if (tag === 'textarea' || (tag === 'input' && (props.type || 'text') === 'text')) e.dir = 'auto'; // Arabic and Hebrew start on the right
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') for (const p in v) p.startsWith('--') ? e.style.setProperty(p, v[p]) : (e.style[p] = v[p]);
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'value') e.value = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) e.append(kid.nodeType ? kid : document.createTextNode(kid));
  return e;
}
export const icon = (name, size = 20) => `<svg class="i" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
/** Icon button with an accessible name and tooltip. */
export const ibtn = (name, label, fn, props = {}) => h('button', { type: 'button', class: 'ib ' + (props.class || ''), 'aria-label': label, 'data-tip': label, onclick: fn, ...Object.fromEntries(Object.entries(props).filter(([k]) => k !== 'class')), html: icon(name, props.size || 20) });

/* ── settings: this teacher's own preferences, kept in this browser ── */
const LS = 'hoverdeck.settings.v1';
const DEFAULTS = {
  ink: { color: '#e5322d', fill: '#ffd21f', fillOn: true, grad: false, dash: 'solid', sizes: {}, alpha: {}, font: 'Hanken Grotesk', tsize: 30, bold: false, italic: false, under: false, align: 'left', note: '#fff0a3', tol: 34, eraser: 'smart', tail: true, spot: 'circle', zoom: 2 },
  deck: { open: true, side: 'left', x: null, y: null, cat: 'point', ghost: true },
  bolt: { x: null, y: null, pins: ['laser'], learn: true, use: {} },
  wheel: 'size', sound: true, roster: [], picked: [], teams: [{ n: 'Team 1', s: 0 }, { n: 'Team 2', s: 0 }], lessons: {}, wids: {}, recent: ['#e5322d', '#2f49e6', '#1c1a17'], seen: {}
};
const merge = (d, s) => { const o = Array.isArray(d) ? (Array.isArray(s) ? s : d) : { ...d }; if (!Array.isArray(d)) for (const k in (s || {})) o[k] = d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]) ? merge(d[k], s[k]) : s[k]; return o; };
export const settings = merge(DEFAULTS, {});
export function loadSettings() { try { const s = JSON.parse(localStorage.getItem(LS) || 'null'); if (s) Object.assign(settings, merge(DEFAULTS, s)); } catch { /* storage can be blocked: defaults are fine */ } }
export const saveSettings = debounce(() => { try { localStorage.setItem(LS, JSON.stringify(settings)); } catch { /* ignore */ } }, 250);

/* ── one shared size for each tool: the Deck, Bolt and the scroll wheel all change the same number ── */
export const sizeOf = id => settings.ink.sizes[id] ?? app.items.get(id)?.size?.def ?? 4;
/** Scrolling changes size by distance: about 10% for one mouse notch, and just as evenly for a trackpad. */
let fine = { id: '', v: 0 };
export function wheelSize(id, e) { const z = app.items.get(id)?.size, c = sizeOf(id), dy = e.deltaY * (e.deltaMode ? 33 : 1); if (!z || !dy) return; if (fine.id !== id || Math.abs(fine.v - c) > .51) fine = { id, v: c }; fine.v = clamp(fine.v * Math.exp(-clamp(dy, -240, 240) * .001), z.min, z.max); setSize(id, fine.v); }
export function setSize(id, v) { const z = app.items.get(id)?.size; if (!z) return; settings.ink.sizes[id] = clamp(v < 10 ? Math.round(v * 2) / 2 : Math.round(v), z.min, z.max); saveSettings(); emit('ink'); }
export function setInk(props) { Object.assign(settings.ink, props); if (props.color) { settings.recent = [props.color, ...settings.recent.filter(c => c !== props.color)].slice(0, 8); } saveSettings(); emit('ink'); }

/* ── IndexedDB: page notes, boards, pictures ── */
export const idb = (() => {
  let p;
  const open = () => (p ||= new Promise((res, rej) => { const r = indexedDB.open('hoverdeck', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('kv', mode); const q = fn(t.objectStore('kv')); t.oncomplete = () => res(q?.result); t.onerror = () => rej(t.error); }); };
  const safe = f => async (...a) => { try { return await f(...a); } catch { return undefined; } };
  return { get: safe(k => tx('readonly', s => s.get(k))), set: safe((k, v) => tx('readwrite', s => s.put(v, k))), del: safe(k => tx('readwrite', s => s.delete(k))), keys: safe(() => tx('readonly', s => s.getAllKeys())) };
})();

/* ── messages and dialogs (browser alert/confirm/prompt are blocked in many ebooks) ── */
export function toast(text, { act, onact, ms = 3200, key } = {}) {
  const box = app.el.toasts; if (!box) return; if (key) box.querySelector(`[data-k="${key}"]`)?.remove();
  const small = innerWidth <= 760; for (const o of [...box.children]) if (box.children.length > (small ? 1 : 2) || (small && !o.querySelector('button'))) o.remove(); // a phone has room for the newest one, and one that has a button
  const t = h('div', { class: 'toast', role: 'status', 'data-k': key }, h('span', {}, text), act && h('button', { type: 'button', onclick: () => { onact(); t.remove(); } }, act));
  box.append(t); setTimeout(() => t.classList.add('out'), ms); setTimeout(() => t.remove(), ms + 300);
}
/** In-page dialog. fields: [{id,label,type,value,options,rows,hint}] -> resolves with values, or null when cancelled. */
export function ask({ title, text, fields = [], ok = 'OK', cancel = 'Cancel', danger = false }) {
  return new Promise(res => {
    const inputs = {};
    const done = v => { wrap.remove(); res(v); };
    const read = () => Object.fromEntries(fields.map(f => [f.id, f.type === 'checkbox' ? inputs[f.id].checked : inputs[f.id].value]));
    const form = h('form', { class: 'dlg', role: 'dialog', 'aria-modal': 'true', 'aria-label': title, onsubmit: e => { e.preventDefault(); done(read()); } },
      h('h2', {}, title), text && h('p', {}, text),
      fields.map(f => {
        const c = f.type === 'textarea' ? h('textarea', { id: 'dlg-' + f.id, rows: f.rows || 6, placeholder: f.placeholder }) : f.type === 'select' ? h('select', { id: 'dlg-' + f.id }, f.options.map(o => h('option', { value: o[0] }, o[1]))) : h('input', { id: 'dlg-' + f.id, type: f.type || 'text', placeholder: f.placeholder, min: f.min, max: f.max, autocomplete: 'off' });
        if (f.type === 'checkbox') c.checked = !!f.value; else if (f.value != null) c.value = f.value;
        inputs[f.id] = c;
        return h('label', { class: 'fld' + (f.type === 'checkbox' ? ' row' : '') }, h('span', {}, f.label), c, f.hint && h('small', {}, f.hint));
      }),
      h('div', { class: 'acts' }, cancel && h('button', { type: 'button', class: 'btn quiet', onclick: () => done(null) }, cancel), h('button', { type: 'submit', class: 'btn' + (danger ? ' danger' : '') }, ok)));
    const wrap = h('div', { class: 'veil', onpointerdown: e => { if (e.target === wrap) done(null); }, onkeydown: e => { if (e.key === 'Escape') { e.stopPropagation(); done(null); } } }, form);
    app.el.ui.append(wrap); (Object.values(inputs)[0] || form.querySelector('[type=submit]')).focus();
  });
}

/* ── files in and out ── */
export const openFiles = (accept, multiple = false) => new Promise(res => {
  const i = h('input', { type: 'file', accept, multiple, style: { display: 'none' } });
  i.onchange = () => { res([...i.files]); i.remove(); }; i.oncancel = () => { res([]); i.remove(); };
  app.sr.append(i); i.click();
});
let dlCap;
export const warmDownloads = () => { if (window.claude?.use) dlCap = window.claude.use('downloads').catch(() => null); };
export async function saveFile(filename, data) {
  if (window.claude?.use) {
    const dl = await Promise.race([dlCap || window.claude.use('downloads').catch(() => null), new Promise(r => setTimeout(() => r(null), 5000))]);
    if (!dl) { toast('Saving files is not available in this view. Open the page on claude.ai while signed in.'); return false; }
    try { await dl.save({ filename, data }); toast('Saved ' + filename); return true; }
    catch (e) { if (e?.code !== 'declined') toast(e?.code === 'rate_limited' ? 'One moment, another save is still open.' : 'This file could not be saved here.'); return false; }
  }
  const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
  const a = h('a', { href: url, download: filename }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
  toast('Saved ' + filename); return true;
}
export const copyText = async t => { try { await navigator.clipboard.writeText(t); toast('Copied'); } catch { await ask({ title: 'Copy this text', fields: [{ id: 't', label: 'Select all, then copy', type: 'textarea', value: t, rows: 8 }], ok: 'Done', cancel: null }); } };

/* ── sounds, made on the spot (no audio files) ── */
let ac;
const actx = () => { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
function tone({ f = 440, to, t = 0, d = .3, type = 'sine', g = .2 }) {
  const a = actx(), o = a.createOscillator(), v = a.createGain(), s = a.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d);
  v.gain.setValueAtTime(0.0001, s); v.gain.exponentialRampToValueAtTime(g, s + .012); v.gain.exponentialRampToValueAtTime(0.0001, s + d);
  o.connect(v).connect(a.destination); o.start(s); o.stop(s + d + .05);
}
let nbuf;
function noise({ t = 0, d = .1, g = .2, lo = 200, hi = 8000 }) {
  const a = actx(); if (!nbuf) { nbuf = a.createBuffer(1, a.sampleRate, a.sampleRate); const c = nbuf.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; }
  const s = a.currentTime + t, n = a.createBufferSource(), v = a.createGain(), b = a.createBiquadFilter(), l = a.createBiquadFilter();
  n.buffer = nbuf; b.type = 'highpass'; b.frequency.value = lo; l.type = 'lowpass'; l.frequency.value = hi;
  v.gain.setValueAtTime(g, s); v.gain.exponentialRampToValueAtTime(0.0001, s + d);
  n.connect(b).connect(l).connect(v).connect(a.destination); n.start(s, Math.random() * .7, d + .05);
}
export const SOUNDS = {
  bell: ['Bell', () => [1046, 1568, 2093, 3140].forEach((f, i) => tone({ f, d: 1.8 - i * .3, g: .16 / (i + 1) }))],
  chime: ['Chime', () => [784, 988, 1175, 1568].forEach((f, i) => tone({ f, t: i * .14, d: 1.1, g: .13 }))],
  ding: ['Correct', () => { tone({ f: 988, d: .14, g: .2 }); tone({ f: 1319, t: .11, d: .55, g: .2 }); }],
  buzz: ['Try again', () => { tone({ f: 196, to: 130, d: .45, type: 'sawtooth', g: .12 }); }],
  tada: ['Ta-da', () => { [523, 659, 784].forEach(f => tone({ f, d: .2, type: 'triangle', g: .14 })); [698, 880, 1047].forEach(f => tone({ f, t: .22, d: 1, type: 'triangle', g: .14 })); }],
  drum: ['Drum roll', () => { for (let i = 0; i < 34; i++) noise({ t: i * .045, d: .05, g: .06 + i * .004, hi: 1800 }); tone({ f: 110, to: 45, t: 1.58, d: .5, g: .5 }); noise({ t: 1.58, d: .9, g: .2, lo: 4000 }); }],
  clap: ['Applause', () => { for (let i = 0; i < 90; i++) noise({ t: Math.random() * 1.9, d: .03 + Math.random() * .04, g: .05 + Math.random() * .1, lo: 900, hi: 5200 }); }],
  whistle: ['Whistle', () => { tone({ f: 2100, to: 2600, d: .16, g: .1 }); tone({ f: 2600, to: 2300, t: .18, d: .5, g: .12 }); }],
  gong: ['Gong', () => [98, 147, 233, 311].forEach((f, i) => tone({ f, d: 3.2 - i * .5, g: .22 / (i + 1) }))],
  pop: ['Pop', () => tone({ f: 420, to: 900, d: .09, g: .2 })],
  tick: ['Tick', () => noise({ d: .02, g: .1, lo: 2500 })],
  suspense: ['Suspense', () => { for (let i = 0; i < 12; i++) tone({ f: i % 2 ? 155 : 147, t: i * .16, d: .14, type: 'triangle', g: .12 }); }]
};
export const play = id => { if (!settings.sound) return; try { SOUNDS[id]?.[1](); } catch { /* sound needs a first click */ } };
