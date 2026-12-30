// Bolt: the pivot of the Deck. It fans out the few tools you need this minute.
// The Deck is the whole swatch book. Bolt decides what to bring forward from four things:
//   1. what you keep there (pins)   2. the lesson step in progress   3. what is on screen   4. what you use most
import { app, settings, saveSettings, h, icon, ibtn, emit, on, clamp, sizeOf, wheelSize, inkOn, mmss, toast } from './core.js';
import { CATS } from './tools.js';
import { run, tool } from './input.js';
import { W, H, selected, allObjs, dirty } from './scene.js';
import { showSize } from './fx.js';
import { KINDS, L, step, progress } from './lesson.js';
import { MOVES } from './class.js';
import { btn, hint, section } from './ui.js';
import { toggleDeck, openCat } from './deck.js';

const words = () => { const s = getSelection(); return s && !s.isCollapsed && app.cfg.rootEl?.contains(s.anchorNode) && String(s).trim().length > 0; };
/** What is happening now, and the tools that go with it. Add a rule here to teach Bolt something new. */
export const RULES = [
  // the way back comes after the teacher's own pins and before everything else. A touch screen has no Esc key
  { id: 'full', on: () => !!app.present, why: 'You are in full view', t: { unfull: 195.5 } },
  { id: 'away', on: () => !app.deckOn && !app.present, why: 'The Deck is put away', t: { deck: 195.5 } },
  { id: 'late', on: () => L().run && L().left < 60, why: 'This step is nearly over', t: { next: 60, 'm-eyes': 30 } },
  { id: 'words', on: words, why: 'You selected words in the book', t: { texthl: 58, saysel: 54, sayit: 40, textul: 30 } },
  { id: 'pic', on: () => selected().some(o => o.t === 'img'), why: 'A picture is selected', t: { crop: 56, cutout: 52, mirror: 34, turnpic: 28 } },
  { id: 'draw', on: () => tool().draws, why: 'You are drawing', t: { undo: 50, erase: 46, browse: 42 } },
  { id: 'glass', on: () => app.surface?.bg?.type === 'glass', why: 'You are painting on glass', t: { brush: 44, fill: 40, spray: 26, rainbow: 18 } },
  { id: 'pdf', on: () => app.surface?.bg?.type === 'pdf', why: 'A PDF is open', t: { texthl: 48, note: 38, textul: 34, signit: 26, savepdf: 30 } },
  { id: 'sheet', on: () => app.surface?.kind === 'board' && !/pdf|glass/.test(app.surface.bg.type), why: 'A board is open', t: { pen: 40, erase: 32, text: 30, note: 28, marker: 20 } },
  { id: 'point', on: () => !!tool().pointer, why: 'You are pointing', t: { browse: 40, spot: 24, lens: 22, vanish: 20 } },
  { id: 'notes', on: () => app.surface?.kind === 'page' && allObjs().length > 3, why: 'There are notes on this page', t: { select: 14, clearink: 6 } },
  { id: 'names', on: () => settings.roster.length > 1, why: 'Your class list is ready', t: { 'm-pick': 16, 'm-group': 10 } },
  { id: 'start', on: () => true, why: 'Useful with any page', t: { laser: 13, texthl: 12, pen: 11, spot: 9, note: 8, 'm-eyes': 7, timer: 6, 'm-yay': 5 } }
];
const BACK = /^(deck|unfull)$/;
export function suggest(n = 7) {
  const list = [], now = Date.now(), act = RULES.filter(r => { try { return r.on(); } catch { return false; } }), K = app.phase && KINDS[app.phase];
  for (const it of app.items.values()) {
    if (it.id === app.tool && it.id !== 'browse') continue; let s = 0, best = 0, why = ''; const add = (v, w) => { s += v; if (v > best) { best = v; why = w; } };
    if (settings.bolt.pins.includes(it.id)) add(200 - settings.bolt.pins.indexOf(it.id), 'Kept here by you'); for (const r of act) if (r.t[it.id]) add(r.t[it.id], r.why); const i = K ? K.t.indexOf(it.id) : -1; if (i >= 0) add(36 - i * 4, 'Suits this step: ' + step().n);
    const u = settings.bolt.use[it.id]; if (u && settings.bolt.learn && s + u.n > 1.5 && it.id !== 'browse' && !BACK.test(it.id)) { add(Math.min(24, u.n * Math.pow(.5, (now - u.t) / 6048e5) * 3), 'You use this often'); if (now - u.t < 6e5) add(8 * (1 - (now - u.t) / 6e5), 'You just used this'); }
    if (s > 0 && (!it.hidden || act.some(r => r.t[it.id]) || i >= 0)) list.push({ it, s, why });
  }
  list.sort((a, b) => b.s - a.s); const back = list.findIndex(x => BACK.test(x.it.id)); if (back >= n) list.splice(n - 1, 0, ...list.splice(back, 1)); // the way back always gets a place
  return list.slice(0, n);
}
export const reasons = () => [app.phase && `The lesson is at: ${step().n}`, ...RULES.filter(r => r.id !== 'start' && r.on()).map(r => r.why)].filter(Boolean);

let el, hex, fan, tag, ringP, openT = 0, closeT = 0, isOpen = false, sticky = false, shown = '';
const colour = it => (it.macro ? '#1c1a17' : CATS.find(c => c.id === it.cat)?.c || '#1c1a17');
const sheet = () => app.surface?.kind === 'board', home = () => ({ x: settings.deck.side === 'right' && W() > 760 ? 62 : W() - 62, y: H() - (W() > 760 ? 64 : sheet() ? 170 : 112) });
/** Where the ebook has a fixed button or bar of its own in that corner, Bolt starts above it. Once the teacher has dragged Bolt somewhere, it stays there. */
let lift = 0; const CTL = 'a[href],button,input,select,textarea,summary,[role=button],[role=tab]';
const taken = (x, y) => document.elementsFromPoint(x, y).some(n => { for (n = n.closest?.(CTL); n && n !== document.body; n = n.parentElement) if (/fixed|sticky/.test(getComputedStyle(n).position)) return true; return false; });
function room() { if (isOpen || sheet() || settings.bolt.y != null) return; const { x, y } = home(), D = [-34, 0, 34]; let up = 0; while (up < 260 && D.some(a => D.some(b => taken(x + a, y - up + b)))) up += 12; if (up >= 260) up = 0; if (up !== lift) { lift = up; layout(true); } }
function place() { const b = settings.bolt, o = home(), x = b.x == null ? o.x : clamp(b.x * W(), 40, W() - 40), y = b.y == null ? o.y - (sheet() ? 0 : lift) : clamp(b.y * H(), 44, H() - 44); el.style.transform = `translate(${x}px,${y}px)`; app.root.style.setProperty('--tb', W() <= 760 && y > H() * .45 ? H() - y + 50 + 'px' : '120px'); el.classList.toggle('lft', x < W() / 2); return { x, y }; }
/** Chrome gives a finger's tap to the button it thinks was meant, and guesses wrong between tilted strips. Go by where the finger really landed. */
let finger = null; const meant = () => finger && app.sr.elementFromPoint(finger.x, finger.y)?.closest?.('.leaf')?.dataset.id;
/** Fan the strips toward the middle of the screen, like opening a swatch book. */
function layout(force) {
  if (isOpen && !force) return; const n = W() < 520 ? 6 : 7, S = suggest(n), k = S.map(s => s.it.id).join() + app.tool; if (k === shown && !force) return; const changed = shown && k !== shown; shown = k; const { x, y } = place(), base = Math.atan2(H() / 2 - y, W() / 2 - x) * 180 / Math.PI, gap = 17, a0 = clampArc(base, (S.length - 1) * gap, x, y);
  fan.replaceChildren(...S.map((s, i) => { const a = a0 + i * gap, c = colour(s.it), flip = Math.cos(a * Math.PI / 180) < 0; return h('button', { type: 'button', class: 'leaf' + (flip ? ' flip' : '') + (s.it.macro ? ' mv' : ''), 'data-id': s.it.id, 'data-tip': s.why, 'data-fast': '', tabindex: isOpen ? 0 : -1, 'aria-label': `${s.it.name}. ${s.why}`, style: { '--a': a.toFixed(1) + 'deg', '--b': (base).toFixed(1) + 'deg', '--c': c, '--on': s.it.macro ? '#ffc917' : inkOn(c), '--i': i }, onclick: e => { run((e.detail && meant()) || s.it.id, 'bolt'); close(true); } }, h('span', { class: 'ln' }, s.it.name), h('span', { class: 'li', html: icon(s.it.icon, 22) })); }));
  if (changed && !isOpen) { el.classList.remove('spark'); void el.offsetWidth; el.classList.add('spark'); }
}
/** Keep the whole fan on screen when Bolt sits in a corner. */
function clampArc(base, arc, x, y) { const R = 240, ok = a => { const t = a * Math.PI / 180, X = x + Math.cos(t) * R, Y = y + Math.sin(t) * R; return X > 23 && X < W() - 23 && Y > 23 && Y < H() - 23; }; let best = base - arc / 2, score = -1; for (let o = -60; o <= 60; o += 1) { const s = base - arc / 2 + o; let c = 0; for (let i = 0; i <= 12; i++) if (ok(s + arc * i / 12)) c += 1; c -= Math.abs(o) / 400; if (c > score) { score = c; best = s; } } return best; }
function openFan(stick = false) { clearTimeout(closeT); if (isOpen) { sticky ||= stick; return; } layout(true); isOpen = true; sticky = stick; app.el.toasts.querySelectorAll('[data-k=deck],[data-k=full]').forEach(t => t.remove()); el.classList.add('open'); hex.setAttribute('aria-expanded', 'true'); fan.querySelectorAll('.leaf').forEach(b => { b.tabIndex = 0; }); }
function close(now) { clearTimeout(openT); clearTimeout(closeT); const f = () => { isOpen = sticky = false; el.classList.remove('open'); hex.setAttribute('aria-expanded', 'false'); setTimeout(() => layout(), 260); }; if (now) f(); else closeT = setTimeout(f, 420); }
const status = () => {
  const t = app.timer, l = settings.lesson, on_ = t?.run || (l && (l.run || l.left != null) && l.steps.length); let p = 0, text = '', c = '#f2382c';
  if (t?.run) { p = t.left / t.total; text = `${t.label ? t.label[0].toUpperCase() + t.label.slice(1) + ' ' : ''}${mmss(Math.ceil(t.left))}`; } else if (on_ && step()) { p = 1 - progress(); text = `${step().n} ${mmss(Math.ceil(l.left ?? step().m * 60))}`; c = KINDS[step().k].c; }
  ringP.style.strokeDashoffset = 251.3 * (1 - p); el.style.setProperty('--rc', c); el.classList.toggle('busy', !!on_); tag.hidden = !text; if (tag.lastChild.textContent !== text) tag.lastChild.textContent = text; tag.firstChild.style.background = c; el.classList.toggle('low', !!t?.run && t.left < 10);
};
export function initBolt() {
  hex = h('button', { type: 'button', class: 'hex', 'aria-label': 'Bolt: quick tools. Tap again for the whole Deck', 'aria-expanded': 'false', html: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="rt" cx="50" cy="50" r="40"/><circle class="rp" cx="50" cy="50" r="40" stroke-dasharray="251.3" stroke-dashoffset="251.3" transform="rotate(-90 50 50)"/><path class="hs" d="M50 20L74 33.5V61.5L50 75L26 61.5V33.5Z" transform="translate(0 6)"/><path class="hb" d="M50 20L74 33.5V61.5L50 75L26 61.5V33.5Z"/><path class="hz" d="M53.5 28L37 51H48.5L45 67L63 43.5H51.5Z"/></svg>` });
  fan = h('div', { class: 'fan', role: 'group', 'aria-label': 'Bolt suggestions' }); tag = h('button', { type: 'button', class: 'tag', hidden: true, 'aria-label': 'Open the lesson flow', onclick: () => openCat('lesson') }, h('i'), h('span')); el = app.el.bolt = h('div', { class: 'bolt', 'data-ui': '' }, fan, tag, hex); app.el.ui.append(el); ringP = hex.querySelector('.rp');
  let press = null, held = 0; hex.onpointerdown = e => { if (e.button) return; hex.setPointerCapture(e.pointerId); const p = place(); press = { x: e.clientX, y: e.clientY, bx: p.x, by: p.y, drag: false, touch: e.pointerType === 'touch' }; held = setTimeout(() => { if (press && !press.drag) { press = null; close(true); openCat('bolt'); } }, 650); };
  hex.onpointermove = e => { if (!press) return; const dx = e.clientX - press.x, dy = e.clientY - press.y; if (!press.drag && Math.hypot(dx, dy) > 7) { press.drag = true; clearTimeout(held); close(true); el.classList.add('drag'); } if (press.drag) { settings.bolt.x = (press.bx + dx) / W(); settings.bolt.y = (press.by + dy) / H(); place(); } };
  hex.onpointerup = () => { clearTimeout(held); el.classList.remove('drag'); if (press?.drag) { saveSettings(); shown = ''; layout(true); } else if (press) { if (isOpen && (sticky || !press.touch)) { close(true); app.present ? app.setPresent(false) : toggleDeck(!app.deckOn, true); } else openFan(true); } press = null; };
  hex.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (isOpen) { close(true); app.present ? app.setPresent(false) : toggleDeck(true); } else { openFan(true); fan.querySelector('.leaf')?.focus(); } } }; hex.oncontextmenu = e => { e.preventDefault(); openCat('bolt'); };
  fan.addEventListener('pointerdown', e => { finger = { x: e.clientX, y: e.clientY }; }, true);
  fan.onkeydown = e => { const b = [...fan.children], i = b.indexOf(app.sr.activeElement), d = /Arrow(Right|Down)/.test(e.key) ? 1 : /Arrow(Left|Up)/.test(e.key) ? -1 : 0; if (d) { e.preventDefault(); e.stopPropagation(); b[(i + d + b.length) % b.length].focus(); } if (e.key === 'Escape') { e.stopPropagation(); close(true); hex.focus(); } };
  el.addEventListener('pointerenter', e => { if (e.pointerType === 'touch' || press?.drag) return; clearTimeout(closeT); openT = setTimeout(() => openFan(), 90); }); el.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') { clearTimeout(openT); close(); } });
  el.addEventListener('wheel', e => { const t = tool(); e.preventDefault(); if (!t.size) return; wheelSize(t.id, e); const r = hex.getBoundingClientRect(); showSize(t.id, r.left - 40, r.top); }, { passive: false }); addEventListener('pointerdown', e => { if (isOpen && !e.composedPath().includes(el)) close(true); }, true);
  let q = 0; const soon = () => { clearTimeout(q); q = setTimeout(() => { layout(); status(); }, 120); }; for (const ev of ['tool', 'select', 'surface', 'lesson', 'history', 'pins', 'roster', 'ran', 'boards', 'side', 'deck']) on(ev, soon); document.addEventListener('selectionchange', soon); on('timer', status); on('lesson-tick', () => { status(); if (L().left < 60 && L().left > 58) soon(); }); on('resize', () => { shown = ''; place(); layout(true); room(); }); on('surface', () => setTimeout(room, 350)); for (const t of [300, 1500]) setTimeout(room, t); on('bolt', () => { openFan(true); fan.querySelector('.leaf')?.focus(); }); place(); layout(true); status();
  if (!settings.seen.fan) app.intro = setTimeout(() => { if (isOpen || app.tool !== 'browse' || app.root.classList.contains('open')) return; settings.seen.fan = 1; saveSettings(); openFan(true); app.intro = setTimeout(() => { if (!el.matches(':hover')) close(true); }, 3600); }, 1700); // shows once what Bolt does
}

/** The Bolt card in the Deck: what it sees, what it offers and why. */
export function boltPanel(ui) {
  const S = suggest(7), R = reasons(); return [
    h('p', { class: 'lead' }, 'The Deck holds every tool. Bolt holds the few you need this minute.'), section('What Bolt sees now', h('ul', { class: 'sees' }, (R.length ? R : ['A page of the book, nothing else going on']).map(r => h('li', {}, r)))),
    section('So it offers', h('ol', { class: 'offers' }, S.map(({ it, why }) => { const p = settings.bolt.pins.includes(it.id); return h('li', { style: { '--c': colour(it), '--on': it.macro ? '#ffc917' : inkOn(colour(it)) } }, h('button', { type: 'button', class: 'of', onclick: () => run(it.id, 'bolt') }, h('span', { html: icon(it.icon, 18) }), h('b', {}, it.name), h('small', {}, why)), ibtn(p ? 'pin-off' : 'pin', (p ? 'Let go of ' : 'Always keep ') + it.name, async () => { const { togglePin } = await import('./deck.js'); togglePin(it.id); }, { size: 17, class: p ? 'is' : '' })); }))),
    section('Moves', hint('One tap runs several tools together.'), h('ul', { class: 'moves' }, MOVES.filter(m => app.items.has(m.id)).map(m => h('li', {}, h('button', { type: 'button', onclick: () => run(m.id, 'bolt') }, h('span', { html: icon(m.icon, 20) }), h('b', {}, m.name), h('small', {}, m.say)), ibtn(settings.bolt.pins.includes(m.id) ? 'pin-off' : 'pin', 'Keep in Bolt: ' + m.name, async () => { const { togglePin } = await import('./deck.js'); togglePin(m.id); }, { size: 17, class: settings.bolt.pins.includes(m.id) ? 'is' : '' }))))),
    section('Habits', h('label', { class: 'tog' }, h('input', { type: 'checkbox', id: 'hd-learn', checked: settings.bolt.learn, onchange: e => { settings.bolt.learn = e.target.checked; saveSettings(); emit('pins'); } }), 'Learn from the tools I use'), btn('Forget my habits', () => { settings.bolt.use = {}; saveSettings(); emit('pins'); toast('Bolt starts fresh'); emit('opencat', 'bolt'); }, { cls: 'mini quiet' }), hint('Drag Bolt anywhere. Scroll over it to change the size of the tool in your hand. Press and hold it to come back here.'))];
}
