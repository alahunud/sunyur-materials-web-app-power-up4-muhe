// Small interface parts shared by the Deck, the Photo Lab, the PDF kit and the widgets.
import { app, h, icon, ibtn, inkOn, settings, emit } from './core.js';

export const section = (title, ...kids) => h('section', { class: 'sec' }, title && h('h3', {}, title), ...kids);
export const row = (...kids) => h('div', { class: 'row' }, ...kids);
export const btn = (label, fn, { ic, cls = '', ...p } = {}) => h('button', { type: 'button', class: 'btn ' + cls, onclick: fn, ...p }, ic && h('span', { class: 'bi', html: icon(ic, 18) }), label);
let sid = 0;
export function slider(label, { min, max, step = 1, value, input, change, fmt = v => v }) {
  const id = 'hds' + ++sid, out = h('output', { for: id }, String(fmt(value))), r = h('input', { type: 'range', id, min, max, step, value }); const paint = () => r.style.setProperty('--v', ((r.value - min) / (max - min) * 100).toFixed(1) + '%'); paint();
  r.oninput = () => { out.textContent = fmt(+r.value); paint(); input?.(+r.value); }; r.onchange = () => change?.(+r.value);
  const el = h('div', { class: 'sl' }, h('label', { for: id }, label), r, out); el.set = v => { if (document.activeElement !== r) { r.value = v; out.textContent = fmt(v); paint(); } }; return el;
}
/** One choice out of a few. options: [[value,label,icon?]] */
export function seg(label, options, value, pick) { const g = h('div', { class: 'seg', role: 'group', 'aria-label': label }); const draw = v => g.replaceChildren(...options.map(([id, name, ic]) => h('button', { type: 'button', 'aria-pressed': String(id === v), 'data-tip': ic ? name : null, 'aria-label': name, onclick: () => { draw(id); pick(id); } }, ic ? h('span', { html: icon(ic, 18) }) : name))); draw(value); g.set = draw; return g; }
export const COLORS = ['#1c1a17', '#7a7f89', '#ffffff', '#e5322d', '#ff8616', '#ffd21f', '#17a35b', '#0b8f8a', '#12a7e0', '#2f49e6', '#7a4be0', '#e6307f', '#ff9ec7', '#8b5a34'];
export const MARKS = ['#ffe14d', '#b8f36b', '#7fe3ff', '#ffb3d9', '#ffc58a', '#d3c0ff'];
export function swatches(label, list, value, pick, { none } = {}) {
  const g = h('div', { class: 'sws', role: 'group', 'aria-label': label }), dot = c => h('button', { type: 'button', class: 'sw', style: { '--c': c }, 'aria-label': 'Colour ' + c, 'aria-pressed': String(c === value), onclick: () => { draw(c); pick(c); } }), id = 'hdc' + ++sid;
  const own = h('label', { class: 'sw own', for: id, 'data-tip': 'Any colour' }, h('span', { html: icon('palette', 16) }), h('input', { type: 'color', id, value: value || '#e5322d', oninput: e => pick(e.target.value), onchange: e => { draw(e.target.value); } }));
  function draw(v) { value = v; g.replaceChildren(...(none ? [h('button', { type: 'button', class: 'sw none', 'aria-label': 'No colour', 'aria-pressed': String(!v), onclick: () => { draw(null); pick(null); } })] : []), ...list.map(dot), ...(v && !list.includes(v) ? [dot(v)] : []), own); } draw(value); g.set = v => { if (v !== value) draw(v); }; return g;
}
export const field = (label, el) => { const id = el.id || 'hdf' + ++sid; el.id = id; return h('div', { class: 'fl' }, h('label', { for: id }, label), el); };
export const select = (label, options, value, pick) => { const s = h('select', { onchange: () => pick(s.value) }, options.map(([v, n]) => h('option', { value: v, selected: v === value }, n))); return field(label, s); };
export const hint = t => h('p', { class: 'hint' }, t);
