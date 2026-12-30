// Hover Deck + Bolt: a teaching layer for any ebook or web page.
//
//   <script type="module">
//     import { HoverDeck } from './hoverdeck/index.js';
//     HoverDeck.mount({ book: 'My ebook', root: '#content' });
//   </script>
//
// Everything visual lives in a shadow root, so the book's styles and the Deck's styles never mix.
import { app, settings, loadSettings, saveSettings, h, icon, on, emit, debounce, warmDownloads, toast, VERSION, clamp, idb, SOUNDS, play } from './core.js';
import { ICONS } from './icons.js';
import { addSticker } from './stickers.js';
import * as scene from './scene.js';
import { initInput, setTool, run, route, commitEdit } from './input.js';
import { registerTools, keepGlass, openGlass, useStamp, reg, CATS } from './tools.js';
import { registerPhoto, takeFiles } from './photo.js';
import { registerPDF } from './pdfkit.js';
import { registerClass, registerMoves, addWidget, addMove, MOVES, openWidget, closeWidget, openCards, isCard, startTimer, pauseTimer, carryTimer } from './class.js';
import { registerLesson, resume, running, L as lessonState, go, play_, pause_, KINDS, planFor, loadPlan, bindLesson } from './lesson.js';
import { registerLang, warmVoice, speak } from './lang.js';
import { registerDeck, initDeck, toggleDeck, openCat, redraw } from './deck.js';
import { initBolt, RULES, suggest } from './bolt.js';
import { warmPlanner } from './plan.js';
import { confetti, cannons, banner, curtain, fireworks } from './fx.js';

const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:ital,wght@0,400..900;1,400..900&family=Patrick+Hand&family=Caveat:wght@400..700&family=Lexend:wght@400..700&family=Literata:ital,opsz,wght@0,7..72,400..700;1,7..72,400..700&family=Comic+Neue:ital,wght@0,400;0,700;1,400;1,700&family=Rubik+Mono+One&family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&display=swap';
const here = new URL('./', import.meta.url).href;

/** Open a board, or go back to the book. */
app.open = async b => {
  commitEdit(); app.sel = []; emit('select'); app.draft = null; if (app.surface?.bg?.type === 'glass' && b !== app.surface) app.close(true, true); if (b.bg.type === 'pdf') { app.pdf.render(b); if (!b.bg.mini && b.group) app.pdf.minis(b.bg.doc); } if (b.bg.src) await scene.needAsset(b.bg.src);
  app.surface = b; if (!b.view) scene.fit(b); app.root.classList.toggle('sheet', b.bg.type !== 'glass'); app.root.classList.toggle('glass', b.bg.type === 'glass'); route(); emit('surface'); emit('history'); scene.dirty();
};
app.close = (keep = true, silent) => {
  const b = app.surface; if (b.kind !== 'board') return; commitEdit(); app.setPresent(false); app.sel = []; app.draft = null; emit('select'); let pic = null; if (b.bg.type === 'glass' && keep) pic = keepGlass(b); app.surface = scene.pageSurface(app.page); app.root.classList.remove('sheet', 'glass'); if (pic) { scene.add(pic, { select: false, label: 'Painting' }); if (!silent) toast('Your painting is on the page'); } if (app.items.get(app.tool)?.sheet || b.bg.type === 'glass') setTool('browse'); route(); emit('surface'); emit('history'); scene.dirty();
};
app.addBoards = (list, at = scene.boards.length) => { scene.boards.splice(at, 0, ...list); list.forEach(b => { if (b.bg.type !== 'pdf' || !b.loaded) scene.touched(b); }); scene.saveIndex(); emit('boards'); app.open(list[0]); if (app.tool === 'browse' && list[0].bg.type !== 'pdf') setTool('pen'); };
app.turn = d => { const s = app.surface; if (s.kind !== 'board') return; const l = s.group ? scene.boards.filter(b => b.group === s.group) : scene.boards.filter(b => !b.group), b = l[l.indexOf(s) + d]; if (b) app.open(b); };
app.setPresent = v => { if (!!v === !!app.present) return; app.present = v; app.root.classList.toggle('present', v); try { if (v) document.documentElement.requestFullscreen?.()?.catch(() => { }); else if (document.fullscreenElement) document.exitFullscreen?.()?.catch(() => { }); } catch { /* not offered here */ } if (app.surface.kind === 'board') scene.fit(); emit('surface'); app.el.toasts.querySelector('[data-k=full]')?.remove(); if (v) toast('Full view. Bolt or the Esc key brings you back.', { act: 'Exit', onact: () => app.setPresent(false), ms: 5000, key: 'full' }); };

async function setPage(key) { key = String(key ?? ''); if (app.page === key) return; commitEdit(); app.page = key; planFor(key); const s = await scene.loadPage(key); if (app.page !== key) return; if (app.surface?.kind !== 'board') { app.sel = []; emit('select'); app.surface = s; emit('surface'); } scene.relayout(); }

function tips() {
  const t = h('div', { class: 'tip', role: 'tooltip' }); app.el.ui.append(t); let w = 0, cur = null; const hide = () => { clearTimeout(w); cur = null; t.classList.remove('on'); };
  app.root.addEventListener('pointerover', e => { const n = e.target.closest?.('[data-tip]'); if (e.pointerType === 'touch' || n === cur) return; hide(); if (!n || !n.dataset.tip) return; cur = n; w = setTimeout(() => { if (!n.isConnected) return; t.textContent = n.dataset.tip; const r = (n.querySelector('.li') || n).getBoundingClientRect(), b = t.getBoundingClientRect(); let x = clamp(r.left + r.width / 2 - b.width / 2, 8, innerWidth - b.width - 8), y = r.top - b.height - 9; if (y < 8) y = r.bottom + 9; t.style.transform = `translate(${x}px,${y}px)`; t.classList.add('on'); }, n.dataset.fast != null ? 60 : 480); });
  app.root.addEventListener('pointerdown', hide, true); app.root.addEventListener('pointerout', e => { if (!e.relatedTarget || !cur?.contains(e.relatedTarget)) hide(); });
}
/** On a dark page a highlighter has to brighten instead of darken, so the words turn dark on a clear band of colour. */
let dot; const light = c => { dot ||= h('canvas', { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true }); dot.clearRect(0, 0, 1, 1); dot.fillStyle = '#000'; dot.fillStyle = c; dot.fillRect(0, 0, 1, 1); const [r, g, b] = dot.getImageData(0, 0, 1, 1).data; return r * .299 + g * .587 + b * .114; };
const dusk = () => { const n = light(getComputedStyle(app.cfg.rootEl).color) > 150; if (n === !!app.night) return; app.night = n; app.el.hl.style.mixBlendMode = n ? 'difference' : 'multiply'; scene.dirty(); };
const theme = () => { const t = document.documentElement.getAttribute('data-theme'), d = app.cfg.theme === 'dark' || (app.cfg.theme !== 'light' && (t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches))); app.root.classList.toggle('dark', d); app.desk = d ? '#26272b' : '#d5d9de'; dusk(); scene.dirty(); };

/** Options: book (name used for saving), root (the element that holds the page), pageKey(), pageName(key), lesson {title, steps} or a function of the page, stickers [{name, src}], roster [names], theme, open, hide [tool ids], pins [tool ids], samples {pageKey: fn}, voice 'en-GB', keys false. README.md explains each one. */
export async function mount(cfg = {}) {
  if (app.sr) return HoverDeck; app.cfg = { book: document.title || 'book', assets: here, pageKey: () => location.hash.slice(1), ...cfg }; app.cfg.rootEl = (typeof cfg.root === 'string' ? document.querySelector(cfg.root) : cfg.root) || document.querySelector('main') || document.body; loadSettings(); const was = cameBack(); bindLesson(was?.lesson); if (!localStorageHas()) firstRun(cfg);
  if (cfg.fonts !== false && !document.querySelector('link[data-hoverdeck]')) document.head.append(h('link', { rel: 'stylesheet', href: FONTS_URL, 'data-hoverdeck': '' }));
  document.head.append(h('style', { 'data-hoverdeck': '' }, 'html.hd-nocursor,html.hd-nocursor *{cursor:none!important}@media print{#hoverdeck,[data-hoverdeck]{display:none!important}}'));
  app.el.hl = h('canvas', { 'aria-hidden': 'true', 'data-hoverdeck': '', style: { position: 'fixed', left: '0', top: '0', pointerEvents: 'none', zIndex: '2147482000', mixBlendMode: 'multiply', margin: '0', maxWidth: 'none' } }); app.el.lens = h('div', { 'aria-hidden': 'true', 'data-hoverdeck': '', inert: true, style: { display: 'none' } });
  app.host = h('div', { id: 'hoverdeck', lang: 'en', dir: 'ltr', style: { position: 'fixed', inset: '0', zIndex: '2147483000', pointerEvents: 'none', margin: '0' } }); document.body.append(app.el.hl, app.el.lens, app.host); app.sr = app.host.attachShadow({ mode: 'open' });
  const css = h('link', { rel: 'stylesheet', href: here + 'hoverdeck.css' }), ready = new Promise(r => { css.onload = css.onerror = r; }); const E = app.el, d = c => h('div', { class: c });
  E.ink = h('canvas', { class: 'cv' }); E.live = d('live'); E.catch = d('catch'); E.sel = d('sel'); E.marq = d('marq'); E.fx = h('canvas', { class: 'cv fx' }); E.fxui = d('fxui'); E.wids = d('wids'); E.ui = d('ui'); E.top = d('fxui topmost'); E.toasts = h('div', { class: 'toasts', 'data-ui': '', 'aria-live': 'polite' }); app.root = h('div', { class: 'hd-root' }, E.ink, E.live, E.catch, E.sel, E.marq, E.fx, E.fxui, E.wids, E.ui, E.top, E.toasts); app.sr.append(css, app.root); await ready;
  app.root.addEventListener('mousedown', e => { if (!e.target.closest('input,textarea,select,label')) e.preventDefault(); }); // keeps the book's text selection while a tool is chosen
  registerDeck(); registerTools(); registerPhoto(); registerPDF(); registerClass(); registerMoves(); registerLang(); registerLesson(); for (const id of cfg.hide || []) app.items.delete(id);
  app.page = null; app.surface = scene.pageSurface(''); scene.resize(); planFor(app.cfg.pageKey()); initInput(); initDeck(); initBolt(); tips(); theme(); warmDownloads(); warmVoice(); if (cfg.claude !== false) warmPlanner(); setTool('browse'); await setPage(app.cfg.pageKey()); const boardsIn = scene.loadBoards(); resume(was?.gone); if (was) carryOn(was, boardsIn);
  (async () => { for (const s of cfg.stickers || []) try { await addSticker(s.name, s.src, s); } catch { console.warn('[hoverdeck] this sticker picture did not load:', s.src); } if (cfg.stickers) { redraw(); scene.dirty(); } })();

  /* the ebook changed: ask which page it is, find the page again if it was replaced, and put the notes back in their places */
  const turn = () => { if (!app.cfg.rootEl.isConnected) { const n = typeof cfg.root === 'string' && document.querySelector(cfg.root); if (n) { app.cfg.rootEl = n; watch(); } } return setPage(app.cfg.pageKey()); }, again = debounce(() => { turn(); dusk(); scene.relayout(); }, 60);
  const changed = new MutationObserver(l => { if (l.some(m => m.type === 'attributes' && m.target.contains(app.cfg.rootEl))) follow(150); again(); }), sized = new ResizeObserver(again), part = ['class', 'style', 'hidden', 'open'];
  const watch = () => { changed.disconnect(); sized.disconnect(); const n = app.cfg.rootEl; changed.observe(n, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: part }); sized.observe(n); for (let u = n.parentElement; u && u !== document.documentElement; u = u.parentElement) changed.observe(u, { childList: true, attributes: true, attributeFilter: part }); };
  /* while a page slides, folds or turns, notes are redrawn every frame so they travel with it */
  let until = 0; const frame = () => { if (app.surface?.kind === 'page' && scene.allObjs().length) scene.relayout(); if (performance.now() < until) requestAnimationFrame(frame); else until = 0; }, follow = ms => { const idle = !until; until = Math.max(until, performance.now() + ms); if (idle) requestAnimationFrame(frame); };
  const moving = (e, name, prop) => { const n = e.target, r = app.cfg.rootEl; if (!n?.contains || !(n.contains(r) || r.contains(n))) return; const t = n.getAnimations?.().find(a => a[prop] === name)?.effect?.getComputedTiming().endTime; if (t > 0 && t < Infinity) follow(Math.min(4000, t + 80)); };
  addEventListener('transitionrun', e => { if (/transform|translate|scale|rotate|left|right|top|bottom|inset|width|height|margin|padding|flex|grid|gap|font/.test(e.propertyName)) moving(e, e.propertyName, 'transitionProperty'); }, true); addEventListener('animationstart', e => moving(e, e.animationName, 'animationName'), true);
  watch(); addEventListener('hashchange', () => setTimeout(turn, 30)); addEventListener('popstate', () => setTimeout(turn, 30));
  addEventListener('scroll', e => { const r = app.cfg.rootEl; if (e.target !== document && e.target !== r && r.contains(e.target)) scene.relayout(); else scene.dirty(); }, { capture: true, passive: true }); addEventListener('resize', () => { scene.resize(); if (app.surface.kind === 'board') { if (app.surface.bg.type === 'glass') scene.dirty(); else scene.fit(); } emit('resize'); }); document.fonts?.addEventListener?.('loadingdone', scene.refont); document.fonts?.ready.then(scene.refont); new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
  on('present', app.setPresent); addEventListener('pagehide', () => { scene.flushNow(); goAway(); saveSettings.flush(); }); document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && app.present) app.setPresent(false); });
  addEventListener('dragover', e => { if ([...(e.dataTransfer?.types || [])].includes('Files')) { e.preventDefault(); app.root.classList.add('drop'); } }, true); addEventListener('dragleave', e => { if (!e.relatedTarget) app.root.classList.remove('drop'); }, true); addEventListener('drop', e => { app.root.classList.remove('drop'); const f = [...(e.dataTransfer?.files || [])]; if (!f.length) return; e.preventDefault(); takeFiles(f, scene.toLocal(e.clientX, e.clientY)); }, true);
  const hot = window.claude?.hot; hot?.snapshot?.(() => { scene.flushNow(); return { board: app.surface.kind === 'board' && app.surface.bg.type !== 'glass' ? app.surface.id : null }; }); hot?.ready?.(d => { if (d?.board) setTimeout(() => { const b = scene.boards.find(x => x.id === d.board); if (b) app.open(b); }, 400); }); emit('ready'); await Promise.race([boardsIn, new Promise(r => setTimeout(r, 4000))]); return HoverDeck;
}
/* A reload in the middle of a lesson, or an ebook that moves on to its next file, loses nothing: in the same tab and within two
   minutes the lesson, the timer, open cards and the open board carry on. */
const NOW = 'hoverdeck.now', later = new Set();
const goAway = () => { const t = app.timer, s = app.surface; try { sessionStorage.setItem(NOW, JSON.stringify({ at: Date.now(), book: app.cfg.book, lesson: running(), timer: t?.run ? { left: t.left, total: t.total, label: t.label } : null, cards: openCards(), board: s?.kind === 'board' && s.bg.type !== 'glass' ? s.id : null })); } catch { /* storage can be blocked */ } };
const cameBack = () => { try { const n = JSON.parse(sessionStorage.getItem(NOW)); sessionStorage.removeItem(NOW); if (n?.book !== app.cfg.book) return null; n.gone = (Date.now() - n.at) / 1000; return n.gone < 120 ? n : null; } catch { return null; } };
const carryOn = (n, boardsIn) => { if (n.timer) carryTimer(n.timer, n.gone); for (const id of n.cards || []) isCard(id) ? openWidget(id) : later.add(id); if (n.board) boardsIn.then(() => { const b = scene.boards.find(x => x.id === n.board); if (b && app.surface.kind === 'page') app.open(b); }); };
const localStorageHas = () => { try { return !!localStorage.getItem('hoverdeck.settings.v1'); } catch { return false; } };
function firstRun(cfg) { settings.deck.open = cfg.open !== false; settings.deck.pin = !!cfg.pinned; if (cfg.pins) settings.bolt.pins = [...cfg.pins]; if (cfg.roster) settings.roster = cfg.roster.map(n => ({ n })); if (cfg.cat) settings.deck.cat = cfg.cat; }

/* extras that belong to one ebook: they show on their card under "For this book", in search and in Bolt. The kit stays untouched. */
const fresh = () => { if (app.el.deck) { redraw(); emit('pins'); } };
const own = it => { reg(it); app.items.get(it.id).own = true; fresh(); };

export const HoverDeck = {
  version: VERSION, mount, app, on, run, setTool, setPage, speak, play,
  open: id => (id ? openCat(id) : toggleDeck(true)), close: () => toggleDeck(false),
  timer: { start: startTimer, pause: pauseTimer }, fx: { confetti, cannons, fireworks, banner, curtain },
  lesson: { state: lessonState, load: loadPlan, go, play: play_, pause: pause_ },
  widget: { open: openWidget, close: closeWidget, add(id, def) { addWidget(id, def); own({ id, name: def.name, icon: def.icon, cat: def.cat || 'class', tip: def.tip, widget: true, run: () => openWidget(id) }); if (later.delete(id)) openWidget(id); } },
  board: o => app.addBoards([scene.newBoard(o)]), files: takeFiles, add: scene.add, scene, idb,
  reg: own, moves: { list: MOVES, add(m) { addMove(m); fresh(); } }, stickers: { add: async (name, src, o) => { const id = await addSticker(name, src, o); fresh(); scene.dirty(); return id; } },
  icons: ICONS, sounds: SOUNDS, kinds: KINDS, rules: RULES, cats: CATS, suggest
};
export default HoverDeck;
