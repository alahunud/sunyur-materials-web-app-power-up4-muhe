// What belongs to this course: a plan for each lesson, stickers, the Word card, and which tools Bolt offers in a lesson with one student.
// The app loads this file only after somebody presses Teach. The toolkit itself, ../hoverdeck, is used as it is and never changed here.
import { HoverDeck as HD } from '../hoverdeck/index.js';
import { PLANS, BEATS } from './plans.js';
import { STICKERS } from './stickers.js';
import { wordCard } from './words.js';

/* the parts of a lesson, and the tools that go with each. The names of the first three are this course's own */
Object.assign(HD.kinds, {
  words: { n: 'New words', c: '#ff4b2b', ic: 'case-sensitive', t: ['words', 'laser', 'sayit', 'pen', 'stamp-yes'] },
  listen: { n: 'Listen', c: '#12b8a2', ic: 'ear', t: ['curtain', 'texthl', 'note', 'saysel', 'laser'] },
  turn: { n: 'Your turn', c: '#e6307f', ic: 'mic', t: ['timer', 'words', 'note', 'm-yay', 'stopw'] }
});
for (const [k, t] of Object.entries({ warm: ['prompt', 'wheel', 'timer', 'dice'], teach: ['laser', 'texthl', 'spot', 'pen', 'glass'], read: ['texthl', 'spot', 'lens', 'saysel', 'note'], practise: ['timer', 'pen', 'erase', 'stamp-yes', 'laser'], make: ['glass', 'brush', 'note', 'timer', 'text'], check: ['stamp-yes', 'm-reveal', 'timer', 'note', 'm-yay'] })) HD.kinds[k].t = t;

const ids = Object.fromEntries(Object.entries(PLANS).map(([id, p]) => [p.title, id])), onPage = key => { const m = /^lesson-(\d+-\d)$/.exec(key || ''); return m && PLANS[m[1]] ? m[1] : ''; };
const host = () => document.getElementById('hoverdeck'), html = document.documentElement;
let A, on = false, ready = null;

/* Every lesson has its own plan. Other pages keep the plan in use. If the first page is not a lesson, the plan is the next lesson to do. */
let asked = false; const lesson = key => { const id = onPage(key) || (asked ? '' : A.next()); asked = true; return PLANS[id]; };
/** The lesson on screen, or else the one whose plan is in use. */
const current = () => onPage(HD.app.page) || ids[HD.lesson.state().title] || A.next();

/* The page follows the lesson. When the teacher starts it or moves to another step, that part of the lesson comes into view.
   When the time runs out and the next step begins by itself, the page stays still: somebody may be reading or writing. */
let was = '', tapped = 0;
function follow() {
  const l = HD.lesson.state(), id = ids[l.title], s = l.steps[l.i], now = `${l.title}|${l.i}|${l.run}`, before = was; was = now; if (!id || !s || now === before || performance.now() - tapped > 500 || HD.app.surface?.kind === 'board') return;
  const [t0, i0] = before.split('|'), fresh = l.run && (l.left == null || l.left > s.m * 60 - 1); if (t0 !== l.title || (+i0 === l.i && !fresh)) return;
  const at = PLANS[id].steps.findIndex(x => x.n === s.n && x.k === s.k); if (at >= 0) A.stage(id, Math.min(at, PLANS[id].steps.length - 2)); // the exit ticket belongs to the last part
}

/* While a pen or a pointer is in use, a press on the page belongs to that tool. The Stop button is the one exception: it always works. */
const inside = e => { const r = document.getElementById('teach')?.getBoundingClientRect(); return !!r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; }; let press = false;
function down(e) {
  const s = HD.app.surface, free = HD.app.tool === 'browse' && s.kind === 'page', sheet = s.kind === 'board' && s.bg.type !== 'glass'; if (!on || e.button || free || sheet || !inside(e) || HD.app.sr.elementFromPoint(e.clientX, e.clientY)?.closest('[data-ui]')) return;
  press = true; e.preventDefault(); e.stopImmediatePropagation();
}
function up(e) { if (!press) return; press = false; e.stopImmediatePropagation(); if (inside(e)) A.toggle(); }

async function mount() {
  await HD.mount({ book: 'Sunyur e-Learning', root: '#view', pageKey: A.page, pageName: A.name, lesson, stickers: STICKERS, pins: ['laser', 'texthl', 'words'] });
  HD.widget.add('words', wordCard(HD, A, { id: current, plans: PLANS, beats: BEATS }));
  HD.rules.unshift(
    { id: 'plan', on: () => !!onPage(HD.app.page) && !HD.app.phase && HD.app.surface?.kind === 'page', why: 'This lesson has a plan', t: { startl: 52 } },
    { id: 'studio', on: () => /^speak/.test(HD.app.page || ''), why: 'You are in Speak Studio', t: { timer: 34, note: 30, stopw: 26 } }
  );
  addEventListener('pointerdown', down, true); addEventListener('pointerup', up, true);
  const l = HD.lesson.state(); was = `${l.title}|${l.i}|${l.run}`; HD.on('lesson', follow);
  for (const e of ['click', 'keydown']) host().addEventListener(e, () => { tapped = performance.now(); }, true);
  const deck = HD.app.el.deck, side = () => html.classList.toggle('teach-right', deck.classList.contains('right')); side(); new MutationObserver(side).observe(deck, { attributes: true, attributeFilter: ['class'] }); // the app keeps a strip free where the tabs are
}

export async function start(app) {
  A = app; on = true; await (ready ||= mount()); if (!on) return; HD.app.cfg.keys = true; dispatchEvent(new Event('resize'));
}
/** Everything goes quiet and out of sight, and nothing is lost: notes, the lesson and open cards are there again at the next Teach. */
export function stop() {
  on = false; if (!HD.app.el?.deck) return; if (HD.app.surface?.kind === 'board') HD.app.close(true, true); HD.setTool('browse'); HD.app.setPresent(false); HD.timer.pause(); HD.lesson.pause(); HD.widget.close('voice'); HD.app.cfg.keys = false; A.quiet(); window.speechSynthesis?.cancel();
}
