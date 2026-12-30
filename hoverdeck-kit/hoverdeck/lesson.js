// Lesson flow: timed steps. The step in progress tells Bolt which tools to bring forward.
import { app, settings, saveSettings, h, icon, ibtn, emit, on, toast, ask, clamp, mmss, play, nid, inkOn } from './core.js';
import { reg } from './tools.js';
import { addWidget, openWidget, closeWidget, isOpen } from './class.js';
import { banner } from './fx.js';
import { btn, hint, row, section, select } from './ui.js';

/* kinds of step: colour, icon and the tools that suit it */
export const KINDS = {
  warm: { n: 'Warm up', c: '#ffc917', ic: 'coffee', t: ['prompt', 'wheel', 'm-pairs', 'dice'] },
  teach: { n: 'Teach', c: '#2f49e6', ic: 'presentation', t: ['laser', 'spot', 'texthl', 'pen', 'm-eyes'] },
  read: { n: 'Read', c: '#12a7e0', ic: 'book-open', t: ['texthl', 'spot', 'lens', 'sayit', 'note'] },
  practise: { n: 'Practise', c: '#17a35b', ic: 'pencil', t: ['m-pick', 'timer', 'pen', 'erase', 'm-quiet'] },
  talk: { n: 'Talk', c: '#e6307f', ic: 'message-circle', t: ['m-pairs', 'm-group', 'prompt', 'timer', 'voice'] },
  make: { n: 'Create', c: '#ff8616', ic: 'palette', t: ['glass', 'note', 'timer', 'm-quiet', 'brush'] },
  check: { n: 'Check', c: '#7a4be0', ic: 'list-checks', t: ['poll', 'm-pick', 'score', 'stamp-yes', 'm-reveal'] },
  wrap: { n: 'Wrap up', c: '#0b8f8a', ic: 'flag', t: ['m-exit', 'm-yay', 'prompt', 'savepdf'] }
};
const S = (n, m, k, note = '') => ({ id: nid(), n, m, k, note });
export const PLANS = {
  'Read and talk': () => [S('Warm-up question', 5, 'warm'), S('Look at the page', 5, 'teach'), S('Read together', 12, 'read'), S('Practise', 10, 'practise'), S('Turn and talk', 8, 'talk'), S('Exit ticket', 5, 'wrap')],
  'Present, practise, produce': () => [S('Warm-up', 5, 'warm'), S('Present the language', 10, 'teach'), S('Practise it', 15, 'practise'), S('Use it', 15, 'make'), S('Share and wrap up', 5, 'wrap')],
  'One-to-one lesson': () => [S('Chat', 5, 'warm'), S('Check homework', 8, 'check'), S('New words', 10, 'teach'), S('Speaking', 15, 'talk'), S('Reading', 12, 'read'), S('Feedback and homework', 5, 'wrap')],
  'Task first': () => [S('Set up the task', 5, 'teach'), S('Do the task', 18, 'make'), S('Share results', 10, 'talk'), S('Language focus', 10, 'teach'), S('Reflect', 5, 'wrap')],
  'Review game': () => [S('Make teams', 4, 'talk'), S('Rules', 3, 'teach'), S('Play', 22, 'practise'), S('Check answers', 8, 'check'), S('Celebrate', 5, 'wrap')]
};
/* The plan written in the ebook is copied once, then it is the teacher's to change. Each ebook keeps its own copy, and so does each
   unit when the ebook gives `lesson` as a function of the page. If the ebook's own plan is rewritten later, the new one takes over. */
let own = null, slot = '', held = null;
const tidy = (s, i) => ({ id: nid(), note: '', ...s, n: String(s?.n || '').trim() || 'Step ' + (i + 1), m: clamp(Math.round(+s?.m) || 5, 1, 180), k: KINDS[s?.k] ? s.k : 'practise' }); // a step without minutes gets five
const sign = p => (p?.steps?.length ? JSON.stringify([p.title || '', p.steps.map(tidy).map(s => [s.n, s.m, s.k, s.note || ''])]) : '');
const fresh = () => ({ title: own?.title || 'Today\'s lesson', steps: (own?.steps || []).map(tidy), i: 0, left: null, run: false, auto: true, from: sign(own) });
export const L = () => (settings.lesson ||= fresh());
function take(p, id) {
  if (id === slot && sign(p) === sign(own)) return; own = p || null; slot = id; const was = settings.lessons[id]; if (was) was.steps = (was.steps || []).map(tidy);
  if (was && was.from !== sign(own) && sign(own)) {
    const mine = was.from == null ? sign(was) !== sign(own) : sign(was) !== was.from; if (!mine) { was.from == null ? was.from = sign(own) : delete settings.lessons[id]; }
    else { delete settings.lessons[id]; L(); toast('This ebook has a new lesson plan.', { key: 'newplan', ms: 9000, act: 'Keep mine', onact: () => { settings.lessons[id] = { ...was, from: sign(own) }; saveSettings(); publish(); } }); }
  }
  L(); publish();
}
/** Called for every page. A lesson in progress is never swapped. */
export function planFor(key) { if (!slot && held) { slot = held.slot; own = null; return; } const c = app.cfg.lesson, each = typeof c === 'function', p = each ? c(key) : c; if (slot && (settings.lesson?.run || (each && !p))) return; take(p, app.cfg.book + (each ? '|' + (p?.title || '') : '')); }
/** Put a plan in place from the ebook, for example with a "Teach this lesson" button. */
export function loadPlan(p) { pause_(); take(p, app.cfg.book + '|' + (p.title || '')); saveSettings(); }
/** `settings.lesson` always means the plan in use now. */
export function bindLesson(was) { held = was && settings.lessons[was.slot]?.steps?.length ? was : null; if (held) settings.lessons[held.slot].steps = settings.lessons[held.slot].steps.map(tidy); const old = settings.lesson; delete settings.lesson; if (old?.steps && !settings.lessons[app.cfg.book]) settings.lessons[app.cfg.book] = old; Object.defineProperty(settings, 'lesson', { configurable: true, enumerable: false, get: () => settings.lessons[slot] || null, set: v => { settings.lessons[slot] = v; } }); }
const plan = () => { const l = L(); if (!l.steps.length) { l.steps = PLANS['Read and talk'](); l.from = sign(l); } return l; };
export const step = () => plan().steps[L().i];
export const progress = () => { const l = plan(), s = step(); return s ? 1 - (l.left ?? s.m * 60) / (s.m * 60) : 0; };
let iv = 0, last = 0, end = 0;
const publish = () => { const l = plan(); app.phase = l.run || l.left != null ? step()?.k || null : null; emit('lesson'); };
function beat() { const l = L(); if (!l.run) return; l.left = Math.max(0, (end - Date.now()) / 1000); if (Date.now() - last > 4000) { last = Date.now(); saveSettings(); } if (l.left <= 0) { play('chime'); if (l.auto && l.i < l.steps.length - 1) go(l.i + 1, true); else { l.run = false; l.left = 0; clearInterval(iv); banner(l.i < l.steps.length - 1 ? 'Step finished' : 'Lesson finished', { color: '#0b8f8a', name: 'yes' }); publish(); } } else emit('lesson-tick'); }
export function play_() { const l = plan(); if (l.left == null || l.left <= 0) l.left = step().m * 60; l.run = true; end = Date.now() + l.left * 1000; clearInterval(iv); iv = setInterval(beat, 250); saveSettings(); publish(); }
export function pause_() { const l = plan(); l.run = false; clearInterval(iv); saveSettings(); publish(); }
export function go(i, auto = false) { const l = plan(), was = l.run; i = clamp(i, 0, l.steps.length - 1); l.i = i; l.left = l.steps[i].m * 60; const s = l.steps[i], K = KINDS[s.k]; if (was || auto) { end = Date.now() + l.left * 1000; banner(s.n, { color: K.c, ms: 2200 }); } if (was || auto) play_(); else { saveSettings(); publish(); } }
/** What index.js remembers when the page goes away, and what happens when it comes back within two minutes: the lesson carries on. */
export const running = () => { const l = settings.lesson; return l?.run ? { slot, left: l.left } : null; };
export function resume(gone = 0) { const h = held; held = null; for (const l of Object.values(settings.lessons)) l.run = false; const l = settings.lesson; if (!l?.steps.length) return; if (h) { l.left = Math.max(1, h.left - gone); play_(); } else publish(); }

const clockAt = min => new Date(Date.now() + min * 60000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
export const bar = () => { const l = plan(), tot = l.steps.reduce((a, s) => a + s.m, 0); return h('div', { class: 'flow', role: 'group', 'aria-label': 'Lesson steps' }, l.steps.map((s, i) => h('button', { type: 'button', class: i === l.i ? 'now' : i < l.i ? 'past' : '', style: { flex: s.m / tot + ' 1 0', '--c': KINDS[s.k].c, '--on': inkOn(KINDS[s.k].c) }, 'data-tip': `${s.n}, ${s.m} min`, 'aria-label': `Go to ${s.n}, ${s.m} minutes`, onclick: () => go(i) }, h('i')))); };
const controls = () => { const l = plan(); return row(ibtn('skip-back', 'Previous step', () => go(l.i - 1)), btn(l.run ? 'Pause' : l.left != null && l.left < step().m * 60 ? 'Carry on' : 'Start lesson', () => (l.run ? pause_() : play_()), { cls: 'wide', ic: l.run ? 'pause' : 'play' }), ibtn('skip-forward', 'Next step', () => go(l.i + 1))); };
const paintNow = root => { const l = plan(), s = step(); if (!s) return; root.querySelectorAll('[data-left]').forEach(n => { n.textContent = mmss(Math.ceil(l.left ?? s.m * 60)); }); const f = root.querySelector('.flow .now i'); if (f) f.style.width = progress() * 100 + '%'; };

export function lessonPanel() {
  const l = plan(), s = step(), K = KINDS[s.k], tot = l.steps.reduce((a, x) => a + x.m, 0), rest = l.steps.slice(l.i + 1).reduce((a, x) => a + x.m, 0) + (l.left ?? s.m * 60) / 60;
  const root = h('div', { class: 'lessonp' }, h('input', { class: 'title', id: 'hd-lt', value: l.title, 'aria-label': 'Lesson name', onchange: e => { l.title = e.target.value; saveSettings(); } }),
    h('div', { class: 'now', style: { '--c': K.c, '--on': inkOn(K.c) } }, h('b', {}, s.n), h('span', { 'data-left': '' }), h('small', {}, l.steps[l.i + 1] ? 'Next: ' + l.steps[l.i + 1].n : 'Last step')), bar(), controls(), hint(`${tot} minutes in all. ${l.run ? 'Finishes' : 'Would finish'} at ${clockAt(rest)}.`),
    h('ol', { class: 'steps' }, l.steps.map((x, i) => h('li', { class: i === l.i ? 'on' : '', style: { '--c': KINDS[x.k].c, '--on': inkOn(KINDS[x.k].c) } }, h('button', { type: 'button', class: 'dot', 'aria-label': 'Go to ' + x.n, onclick: () => go(i), html: icon(KINDS[x.k].ic, 16) }), h('input', { value: x.n, id: 'hd-ls' + i, 'aria-label': 'Step name', onchange: e => { x.n = e.target.value; saveSettings(); publish(); } }), h('input', { type: 'number', min: 1, max: 180, value: x.m, id: 'hd-lm' + i, 'aria-label': 'Minutes', onchange: e => { x.m = clamp(+e.target.value || 1, 1, 180); if (i === l.i && !l.run) l.left = null; saveSettings(); publish(); } }), ibtn('ellipsis', 'Change ' + x.n, async () => { const r = await ask({ title: x.n, ok: 'Save', fields: [{ id: 'k', label: 'Kind of step (Bolt uses this)', type: 'select', value: x.k, options: Object.entries(KINDS).map(([k, v]) => [k, v.n]) }, { id: 'note', label: 'Note to yourself', type: 'textarea', rows: 3, value: x.note }, { id: 'up', label: 'Move it earlier', type: 'checkbox' }, { id: 'del', label: 'Remove this step', type: 'checkbox' }] }); if (!r) return; x.k = r.k; x.note = r.note; if (r.del && l.steps.length > 1) { l.steps.splice(i, 1); l.i = clamp(l.i, 0, l.steps.length - 1); } else if (r.up && i) { l.steps.splice(i, 1); l.steps.splice(i - 1, 0, x); } saveSettings(); publish(); })))),
    s.note && h('p', { class: 'hint' }, 'Note: ' + s.note), row(btn('Add step', () => { l.steps.push(S('New step', 5, 'practise')); saveSettings(); publish(); }, { cls: 'mini', ic: 'plus' }), btn('Show on screen', () => openWidget('flow'), { cls: 'mini quiet', ic: 'pin' })),
    app.ai && btn('Draft a plan with Claude', async () => (await import('./plan.js')).draftPlan(), { ic: 'sparkles', cls: 'quiet' }), select('Start from a plan', [['', 'Choose …'], ...Object.keys(PLANS).map(k => [k, k])], '', v => { if (!v) return; pause_(); Object.assign(l, { steps: PLANS[v](), i: 0, left: null }); saveSettings(); publish(); }), h('label', { class: 'tog' }, h('input', { type: 'checkbox', id: 'hd-auto', checked: l.auto, onchange: e => { l.auto = e.target.checked; saveSettings(); } }), 'Go to the next step by itself'));
  paintNow(root); const off = on('lesson-tick', () => (root.isConnected ? paintNow(root) : off())); return [root];
}
export function registerLesson() {
  addWidget('flow', { name: 'Lesson flow', icon: 'route', w: 360, c: '#0b8f8a', big: 1.5, build(b, api) { const draw = () => { const l = plan(), s = step(), K = KINDS[s.k]; b.replaceChildren(h('div', { class: 'now', style: { '--c': K.c, '--on': inkOn(K.c) } }, h('b', {}, s.n), h('span', { 'data-left': '' }), h('small', {}, l.steps[l.i + 1] ? 'Next: ' + l.steps[l.i + 1].n : 'Last step')), bar(), controls()); paintNow(b); }; draw(); const a = on('lesson', draw), c = on('lesson-tick', () => paintNow(b)); api.close = () => { a(); c(); }; } });
  reg({ id: 'flow', name: 'Lesson on screen', icon: 'route', cat: 'lesson', run: () => openWidget('flow'), tip: 'A small card with the current step and the time left.' });
  reg({ id: 'next', name: 'Next step', icon: 'skip-forward', cat: 'lesson', run: () => { const l = plan(); if (l.i >= l.steps.length - 1) return toast('This is the last step.'); if (!l.run && l.left == null) play_(); else go(l.i + 1); } });
  reg({ id: 'startl', name: 'Start or pause', icon: 'play', cat: 'lesson', run: () => (L().run ? pause_() : play_()) });
}
