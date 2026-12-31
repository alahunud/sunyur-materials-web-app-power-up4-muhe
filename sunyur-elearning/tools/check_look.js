/* Browser test for what the student sees.   node tools/check_look.js [address] [headings|dark|light]
   First: python3 tools/build.py  and, in another window,  python3 -m http.server 8765 --directory assets
   headings      a tap on a part in the lesson bar stops with its heading in view, below the bars: on every screen size, in Arabic, with bigger text
   dark, light   all text can be read on the colour behind it: on every page, and while exercises, the test, games, cue cards and Speak Studio are
                 in use. It presses and points at each kind of button and measures the contrast each time. The dark theme needs 4.5 to 1
                 (3 to 1 for large text and icons). The light theme needs 3 to 1: its small grey notes are between 3.4 and 4.5.
   About a minute for each theme. Give one name to run one part. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const { SY, last, lessons, at, SAVE, IN } = require('./course.js'), HEAD = at(7, 1), KNOWN = SY.glossary[0][0]; // the lesson whose headings are tested, and a word of the course
const ARG = process.argv.slice(2), BASE = ARG.find(a => /^http/.test(a)) || 'http://127.0.0.1:8765/index.html', ONLY = ARG.find(a => !/^http/.test(a));
const wait = ms => new Promise(r => setTimeout(r, ms)); let good = 0, bad = 0; const no = m => { bad++; console.log('NOT OK  ' + m); };
async function open(b, o = {}) {
  const c = await b.newContext({ viewport: { width: o.w || 1280, height: o.h || 900 }, permissions: ['microphone'], reducedMotion: o.still ? 'reduce' : 'no-preference' }), p = await c.newPage();
  p.setDefaultTimeout(9000); p.errs = []; p.on('pageerror', e => p.errs.push(String(e.stack || e).slice(0, 300)));
  await c.addInitScript(([lang, theme, fs, still, SAVE, IN]) => {
    let r = 7; Math.random = () => (r = (r * 16807) % 2147483647) / 2147483647; // the games ask the same questions every time
    try { sessionStorage.setItem(IN, '1'); if (!localStorage.getItem(SAVE)) localStorage.setItem(SAVE, JSON.stringify({ lang, v2: 1, theme, fs })); } catch (e) { /* */ }
    if (still) document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}'; document.head.append(s); });
  }, [o.lang || 'en', o.theme || 'light', o.fs || 1, !!o.still, SAVE, IN]);
  await p.goto(BASE + (o.hash || '#home')); await p.waitForSelector('#view *'); await p.evaluate(() => document.fonts.ready); return p;
}

/* ── headings ── */
const SIZES = []; for (const [w, h] of [[360, 740], [390, 780], [600, 900], [820, 1100], [1024, 768], [1160, 760], [1366, 768], [1440, 900], [1920, 1000]]) for (const [lang, fs] of [['en', 1], ['ar', 1], ['en', 1.3]]) SIZES.push([w, h, lang, fs]);
async function heading(b, [w, h, lang, fs]) {
  const p = await open(b, { w, h, lang, fs, hash: '#' + HEAD.hash }), gap = [], parts = HEAD.l.stages.length;
  for (let i = 0; i < Math.min(4, parts); i++) {
    await p.evaluate(i => document.querySelectorAll('#stagenav [data-act="jump"]')[i].click(), i);
    for (let same = 0, last = -1, k = 0; same < 6 && k < 80; k++) { await wait(60); const y = await p.evaluate(() => [...document.images].some(i => !i.complete && i.loading !== 'lazy') ? -2 : scrollY); same = y === last ? same + 1 : 0; last = y; }
    gap.push(await p.evaluate(i => { const q = s => document.querySelector(s).getBoundingClientRect(), g = Math.round(q('#st-' + i + ' .stage-h').top - Math.max(q('#top').bottom, q('#stagenav').bottom)); return g > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 3 ? 20 : g; }, i)); // the last part can end at the bottom of the page
  }
  if (gap.every(g => g >= 4 && g <= 60) && !p.errs.length) good++; else no(`${w} px, ${lang}, text ${Math.round(fs * 100)}%: the headings are ${gap.join(', ')} px below the bars ${p.errs.join(' ')}`); await p.context().close();
}

/* ── contrast ── */
const PAGES = ['home', 'toolkit', 'glossary', 'assessment', 'arcade', 'progress', 'mission', 'tourbook', 'phrasebook', 'games', 'docs', 'speak', 'speak-shadow', 'speak-role', 'speak-talk', 'speak-pic', 'speak-sound', 'speak-cards', 'game-think', 'game-argue', 'game-detect', 'game-pairs', 'game-sprint'].filter(k => k !== 'mission' || !SY.course); // only the first course has a page about its book
const LATER = ['home', 'progress', 'mission', 'tourbook', 'assessment', 'speak', 'speak-shadow', 'speak-talk', 'speak-pic', 'speak-cards', 'games', 'game-think', 'game-argue', 'game-detect'].filter(k => PAGES.includes(k)); // once more, with things marked as done
const LEAVE = ['lang', 'fs', 'theme', 'play', 'teach', 'reset-yes', 'game-exit', 'dlsave', 'dlzip', 'jump', 'jumpopen', 'say', 'pp', 'seek', 'rate', 'voice', 'modal-close', 'modal-close-nav']; // not pressed: they leave the page, save files or change nothing to look at
const LAST = ['dtshow', 'cureset', 'cunext', 'dtnext', 'tlnext', 'roleagain', 'dtreset', 't-new', 'spmode', 'cutab', 'sotab', 'cueback', 'talkback', 'roleback', 'abback', 'reset', 'trclose']; // pressed after everything else on the page, in this order
const TIMES = { opt: 6, check: 6, ord: 8, tick: 2, hint: 2, show: 3, prflip: 6, dtok: 14, dtfix: 3, dtnext: 2, spans: 9, sopick: 3, sotab: 3, cutab: 3, rec: 2, spmode: 2, custep: 2, rolenext: 14, cutimer: 2, gap: 2, mr: 4, ml: 4, abstance: 3, soedpick: 2, 't-sec': 3 };
/** in the page: every text, icon and tick that is hard to read on what is behind it. need: contrast for small text; at: only the button at this point */
const measure = ([need, at]) => {
  const memo = window.__memo || (window.__memo = {}), WHITE = [255, 255, 255, 1];
  const rgba = c => { if (memo[c]) return memo[c]; const m = c.match(/-?[\d.]+(?:e-?\d+)?/g) || [0, 0, 0, 0], k = /^color\(/.test(c) ? 255 : 1; return (memo[c] = [m[0] * k, m[1] * k, m[2] * k, m[3] === undefined ? 1 : +m[3]]); };
  const mix = (a, b) => { const al = a[3] + b[3] * (1 - a[3]); return al ? [0, 1, 2].map(i => (a[i] * a[3] + b[i] * b[3] * (1 - a[3])) / al).concat(al) : [0, 0, 0, 0]; }; // colour a on top of colour b
  const lum = c => { const f = c.slice(0, 3).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; }, ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  /** pairs of text colour and ground the way the eye gets them, with dimmed groups and see-through parts. More than one for a gradient, null when a photo is behind */
  const pairs = (e, color, own) => {
    const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; let P = [[mix(rgba(color), own || [0, 0, 0, 0]), own || [0, 0, 0, 0]]];
    for (let u = e; u; u = u.parentElement) {
      const s = getComputedStyle(u), img = s.backgroundImage, layers = [[rgba(s.backgroundColor)]], o = +s.opacity;
      if (img !== 'none' && u !== document.body) { if (/url\(/.test(img)) return null; const stops = (img.match(/(?:rgba?|color)\([^()]*\)/g) || []).map(rgba); if (stops.length) layers.unshift(stops); }
      for (const l of layers) P = P.flatMap(([t, g]) => l.map(c => [mix(t, c), mix(g, c)]));
      if (o < 1) P = P.map(q => q.map(c => [c[0], c[1], c[2], c[3] * o])); if (P.every(q => q[1][3] > .99)) break;
      for (const i of u.parentElement ? u.parentElement.children : []) if (i !== u && /^(IMG|CANVAS|VIDEO)$/.test(i.tagName)) { const q = i.getBoundingClientRect(); if (q.left < x && q.right > x && q.top < y && q.bottom > y) return null; }
    }
    return P.map(q => q.map(c => mix(c, WHITE)));
  };
  const ANSWER = '.teal,.verm,.ok,.no,.opt,.found,.fixed'; // a button that is switched off may be faint, but not when it shows the answer
  const seen = e => { if (!e.getClientRects().length || !e.checkVisibility({ visibilityProperty: true })) return false; for (let u = e; u; u = u.parentElement) if (+getComputedStyle(u).opacity < .1 || ((u.disabled || u.getAttribute('aria-disabled') === 'true') && !u.matches(ANSWER))) return false; return true; };
  const tag = u => (u ? u.tagName.toLowerCase() + (u.getAttribute('class') ? '.' + u.getAttribute('class').trim().split(/\s+/).join('.') : '') : ''), name = e => (tag(e.parentElement).slice(0, 48) + ' > ' + tag(e)).slice(0, 104), out = [];
  const put = (e, color, min, text, extra = '', own) => { let k = 99, on = null; for (const q of pairs(e, color, own) || []) { const r = ratio(q[0], q[1]); if (r < k) { k = r; on = q; } } if (k < min) out.push([Math.round(k * 100) / 100, min, name(e) + extra, ...on.map(c => c.slice(0, 3).map(Math.round).join(',')), text]); };
  const roots = at ? [document.elementFromPoint(at[0], at[1])?.closest('a,button,summary,label,[data-act],.card')] : [document.querySelector('#shell'), document.querySelector('#scrim'), document.querySelector('.toast')];
  for (const root of roots) { if (!root) continue;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), done = new Set();
    while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (!n.data.trim() || done.has(e) || e.closest('svg,option,script,style') || !seen(e)) continue; done.add(e); const s = getComputedStyle(e), px = parseFloat(s.fontSize), big = px >= 24 || (px >= 18.6 && +s.fontWeight >= 700); put(e, s.color, big ? 3 : need, n.data.trim().slice(0, 28)); }
    for (const e of root.querySelectorAll('svg.ico')) if (seen(e)) put(e, getComputedStyle(e).color, 3, '(icon)');
    for (const e of root.querySelectorAll('input,textarea,select')) if (seen(e) && !['checkbox', 'radio', 'range'].includes(e.type)) { if (e.value) put(e, getComputedStyle(e).color, need, e.value.slice(0, 20)); else if (e.placeholder) put(e, getComputedStyle(e, '::placeholder').color, 3, e.placeholder.slice(0, 20), '::placeholder'); }
    for (const e of root.querySelectorAll('*')) for (const ps of ['::before', '::after']) { const s = getComputedStyle(e, ps); if (/^"[^"]*[^\s"][^"]*"$/.test(s.content) && s.display !== 'none' && seen(e)) put(e, s.color, 3, s.content, ps, rgba(s.backgroundColor)); }
  }
  return out;
};
const WORDS = [[KNOWN, 'trshow'], ['where is the art studio', 'trask'], ['zzqx', '']], PRESSED = {}, HOVERED = new Set();
async function read(b, theme, pages, found) {
  const p = await open(b, { theme, still: true }), need = theme === 'dark' ? 4.5 : 3;
  const look = async (where, at) => { for (const x of await p.evaluate(measure, [need, at])) { const k = x[2] + '|' + x[3] + '|' + x[4]; if (!found.has(k)) found.set(k, [...x, where]); } };
  const go = async h => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForFunction(h => location.hash === '#' + h && document.querySelector('#view').children.length, h); await wait(50); await look(h); };
  const point = async h => { // point at one of every new kind of button
    for (let k = 0; k < 12; k++) {
      const a = await p.evaluate(seen => { for (const e of document.querySelectorAll('#shell a,#shell button,#shell summary,#shell label,#shell .card')) { if (e.disabled || !e.getClientRects().length) continue; const k = [e.tagName, e.className, e.getAttribute('aria-pressed') || '', e.getAttribute('aria-current') || '', e.parentElement.className].join('|'); if (seen.includes(k)) continue; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(), x = r.left + Math.min(r.width / 2, 200), y = Math.max(5, Math.min(innerHeight - 5, r.top + Math.min(r.height / 2, 300))), hit = document.elementFromPoint(x, y); return [k, x, y, !!hit && e.contains(hit)]; } return null; }, [...HOVERED].filter(k => k.startsWith(theme)).map(k => k.slice(theme.length)));
      if (!a) break; HOVERED.add(theme + a[0]); if (a[3]) { await p.mouse.move(a[1], a[2]); await look(h + ', pointing', [a[1], a[2]]); }
    } await p.mouse.move(2, 2); };
  while (pages.length) {
    const [h, mode] = pages.shift().split('+'); if (mode) { await go('speak'); await p.evaluate(m => document.querySelector(`[data-act="spmode"][data-m="${m}"]`).click(), mode); }
    await go(h); await point(h); good++; const did = mode ? { spmode: 99 } : {}; if (/^(lesson|unit)-/.test(h) && !/^lesson-\d+-(1|3)$/.test(h)) for (const a in PRESSED) if (PRESSED[a] > 7) did[a] = 99; // the other lessons: only what was seldom pressed so far
    for (let step = 0; step < 90; step++) { // press one of every kind of button, then whatever appears next
      const act = await p.evaluate(([LEAVE, LAST, TIMES, did]) => {
        document.querySelectorAll('#view input.gapin,#view input.txtin,#view textarea').forEach(i => { if (!i.value && !i.disabled) { i.value = 'boat'; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); } });
        const n = a => did[a] || 0, all = [...document.querySelectorAll('#view [data-act],#scrim [data-act],.tools [data-act],#trpop [data-act]')].filter(e => !LEAVE.includes(e.dataset.act) && !e.disabled && e.tagName !== 'A' && e.getClientRects().length && n(e.dataset.act) < (TIMES[e.dataset.act] || 1));
        const e = all.sort((x, y) => LAST.indexOf(x.dataset.act) - LAST.indexOf(y.dataset.act) || n(x.dataset.act) - n(y.dataset.act))[0]; if (!e) return null; const kind = e.dataset.act, same = all.filter(x => x.dataset.act === kind); same[n(kind) % same.length].click(); return kind;
      }, [LEAVE, LAST, TIMES, did]); if (!act) break;
      did[act] = (did[act] || 0) + 1; PRESSED[act] = (PRESSED[act] || 0) + 1; await wait(act === 'rec' ? 400 : 40); await look(h + ', after ' + act);
      if (act === 'tropen') for (const [w, then] of WORDS) if (await p.locator('#tr-in').isVisible()) { await p.fill('#tr-in', w); await wait(250); await look(h + ', translating'); if (await p.evaluate(a => { const e = document.querySelector(`#trpop [data-act="${a}"]`); if (e) e.click(); return !!e; }, then)) { PRESSED[then] = 1; await wait(60); await look(h + ', after ' + then); await p.evaluate(() => document.querySelector('#scrim [data-act="modal-close"]')?.click()); } }
    } await point(h + ' in use'); await p.evaluate(() => document.querySelector('#scrim [data-act="modal-close"]')?.click());
  }
  for (const h of LATER) { await go(h); await p.evaluate(() => document.querySelector('#view [data-act="cueopen"],#view [data-act="talkopen"]')?.click()); await wait(40); await look(h + ', later'); }
  if (p.errs.length) no('errors on the page: ' + p.errs.slice(0, 3).join(' | ')); await p.context().close();
}

(async () => {
  const t0 = Date.now(), b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] }), four = f => Promise.all([0, 1, 2, 3].map(f));
  if (!ONLY || ONLY === 'headings') { const q = [...SIZES]; await four(async () => { while (q.length) await heading(b, q.shift()); }); }
  for (const theme of ['dark', 'light']) if (!ONLY || ONLY === theme) {
    const q = [...PAGES, ...['shadow', 'role', 'talk', 'pic', 'sound'].map(x => `speak-${x}+cue`)], found = new Map(); for (let u = 1; u <= last; u++) q.push('unit-' + u, ...lessons.filter(x => x.w === u).map(x => x.hash));
    await four(() => read(b, theme, q, found).catch(e => no('the walk stopped: ' + String(e.message).slice(0, 300))));
    for (const x of [...found.values()].sort((x, y) => x[0] - y[0])) no(`${theme} ${String(x[0]).padEnd(5)} needs ${x[1]}  ${x[2]}  ${x[3]} on ${x[4]}  "${x[5]}"  ${x[6]}`);
  }
  await b.close(); const SRC = path.join(__dirname, '..', 'src', 'app');
  if (Object.keys(PRESSED).length && fs.existsSync(SRC)) { const all = new Set(fs.readdirSync(SRC).flatMap(f => [...fs.readFileSync(path.join(SRC, f), 'utf8').matchAll(/data-act="([a-z0-9-]+)"/g)].map(m => m[1]))), left = [...all].filter(a => !PRESSED[a] && !LEAVE.includes(a)); console.log(`${Object.keys(PRESSED).length} kinds of button pressed, ${HOVERED.size} pointed at${left.length ? '; not reached: ' + left.join(', ') : ''}`); }
  console.log(`${good} fine, ${bad} not. ${Math.round((Date.now() - t0) / 1000)} s`); process.exit(bad ? 1 : 0);
})();
