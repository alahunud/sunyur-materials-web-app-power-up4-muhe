/* Core: state, preferences, i18n, icons, clocks, audio */
const SYD = window.SY;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
const EN = (html, tag = 'span', cls = '') => `<${tag} lang="en" dir="ltr" class="en${cls ? ' ' + cls : ''}">${html}</${tag}>`;

const KEY = 'sunyur.elc.v1';
const DEF = () => ({ lang: 'en', fs: 1, voice: 'f', theme: 'light', name: 'Murphy', v2: 1, rate: 1, items: {}, done: {}, game: { used: 0 }, tests: [], run: null, rub: {}, sw: {},
  mission: { role: '', day: 'mon', days: {}, practice: [{}, {}], warm: {} } });
let ST = DEF();
try { const raw = localStorage.getItem(KEY); if (raw) { const o = JSON.parse(raw); ST = Object.assign(DEF(), o); ST.mission = Object.assign(DEF().mission, o.mission || {}); ST.game = Object.assign({ used: 0 }, o.game || {}); } } catch (e) { /* storage may be blocked: run in memory */ }
if (!ST.v2) { ST.v2 = 1; ST.theme = 'light'; }
if (!ST.name) ST.name = 'Murphy';
let saveTimer = 0;
function save() { clearTimeout(saveTimer); saveTimer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { /* ignore */ } }, 120); }
/* When a new version is published the viewer reloads this page by itself. Write any pending save first, so the last words typed are never lost. */
function flushSave() { clearTimeout(saveTimer); try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { /* ignore */ } }
addEventListener('pagehide', flushSave);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushSave(); });

/* ── i18n ── */
function t(k, v) {
  let s = (I18N[ST.lang] && I18N[ST.lang][k]); if (s == null) s = I18N.en[k]; if (s == null) s = k;
  if (v) for (const key in v) s = s.split('{' + key + '}').join(v[key]);
  return s;
}
const tl = o => (typeof o === 'string' ? o : (o[ST.lang] || o.en));
const LANGS = [['en', 'EN', 'English'], ['ar', 'ع', 'العربية'], ['zh', '中', '中文']];
const FS = [0.9, 1, 1.15, 1.3, 1.5, 1.7];
const hostTheme = document.documentElement.getAttribute('data-theme');
function applyPrefs() {
  const r = document.documentElement;
  r.lang = ST.lang; r.dir = ST.lang === 'ar' ? 'rtl' : 'ltr';
  r.style.setProperty('--fs', ST.fs);
  if (ST.theme === 'auto') { const dk = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; r.setAttribute('data-theme', hostTheme || (dk ? 'dark' : 'light')); }
  else r.setAttribute('data-theme', ST.theme);
}

/* ── icons ── */
const IC = {
  play: '<path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="none"/>', pause: '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.6 10.8c.6.5 1 1.2 1.1 2.2h5c.1-1 .5-1.7 1.1-2.2A6 6 0 0012 3z"/>',
  eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', unlock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 017.5-2"/>',
  vol: '<path d="M4 10v4h3l4.5 4V6L7 10z"/><path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>',
  home: '<path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z"/>',
  book: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 21V5M9 7h6"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.6 5 2.6-1.5-7.5"/>',
  game: '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7 11v3M5.5 12.5h3M15.5 11.5h.01M18 13.5h.01"/>',
  chart: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  right: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="M19 12H5M11 6l-6 6 6 6"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>', pencil: '<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 013 3L8 18.5z"/><path d="M14.5 6l3.5 3.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
  abc: '<path d="M4 18l4-11 4 11M5.5 14.5h5M15 18V8M15 12.5a3 3 0 110 5.4"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  refresh: '<path d="M20 11a8 8 0 10-2.3 6.3M20 5v6h-6"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  cards: '<rect x="3" y="6" width="12.5" height="14" rx="2"/><path d="M8 6V5a2 2 0 012-2h9a2 2 0 012 2v10a2 2 0 01-2 2h-2.5"/><path d="M6.5 11h6M6.5 14.5h4"/>'
};
const ico = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;

/* ── analogue clock (SVG) ── */
function clockSVG(tm, cls = '') {
  const p = tm.split(':'); const h = +p[0], m = +p[1];
  const pt = (a, r) => [50 + r * Math.sin(a * Math.PI / 180), 50 - r * Math.cos(a * Math.PI / 180)].map(n => n.toFixed(2));
  let ticks = '', nums = '';
  for (let i = 0; i < 60; i++) { const a = pt(i * 6, i % 5 ? 43.5 : 41), b = pt(i * 6, 46); ticks += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--fg2)" stroke-width="${i % 5 ? 0.5 : 1.5}"/>`; }
  for (let i = 1; i <= 12; i++) { const c = pt(i * 30, 33.5); nums += `<text x="${c[0]}" y="${(+c[1] + 3.6).toFixed(2)}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--fg)" font-family="Bricolage Grotesque,system-ui,sans-serif">${i}</text>`; }
  const hh = pt((h % 12) * 30 + m * 0.5, 21), mm = pt(m * 6, 31);
  const sky = (m === 0 && h === 0) ? '<path d="M53 64a6 6 0 110-11 5 5 0 000 11z" fill="var(--teal)"/>' : (m === 0 && h === 12) ? '<circle cx="50" cy="63" r="3.6" fill="var(--amber)"/><path d="M50 56.5v-2M50 71.5v-2M43.5 63h-2M58.5 63h-2M45.4 58.4l-1.4-1.4M56 69l-1.4-1.4M54.6 58.4l1.4-1.4M44 69l1.4-1.4" stroke="var(--amber)" stroke-width="1.2" stroke-linecap="round"/>' : '';
  return `<svg class="clock ${cls}" viewBox="0 0 100 100" role="img" aria-label="Analogue clock"><circle cx="50" cy="50" r="48.5" fill="var(--amber)"/><circle cx="50" cy="50" r="46.5" fill="var(--bg2)"/>${ticks}${nums}${sky}<line x1="50" y1="50" x2="${hh[0]}" y2="${hh[1]}" stroke="var(--fg)" stroke-width="3.6" stroke-linecap="round"/><line x1="50" y1="50" x2="${mm[0]}" y2="${mm[1]}" stroke="var(--verm)" stroke-width="2.2" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="var(--verm)"/></svg>`;
}
const fmtTime = tm => { const p = tm.split(':'); return (+p[0]) + ':' + p[1]; };
const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

/* ── toast ── */
let toastTimer = 0;
function toast(msg) {
  let el = $('#toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); $('#layer').appendChild(el); }
  el.innerHTML = `<div>${esc(msg)}</div>`; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.innerHTML = ''; }, 3200);
}

/* ── audio: recorded passages (HTMLAudio) + short clips (Web Audio sprites) ── */
const AU = { el: new Audio(), cur: null, ctx: null, bufs: {}, src: null, btn: null, warned: 0 };
AU.el.preload = 'none';
const ADATA = () => SYD.audio || { dur: {}, spr: {} };
function refInfo(ref) {
  const k = ref[0], id = ref.slice(2);
  if (k === 'd') { const d = SYD.dialogues[id]; return { key: 'd_' + id, url: 'audio/d_' + id + '.mp3', title: d.title, text: d.lines.map(l => l[1]).join(' '), voices: Object.keys(d.cast).length > 2 ? 'a.multi' : 'a.two' }; }
  const p = SYD.passages[id]; return { key: 'p_' + id + '.' + ST.voice, url: 'audio/p_' + id + '.' + ST.voice + '.mp3', title: p.title, text: p.paras.join(' '), voices: 'a.' + ST.voice };
}
function playerHTML(ref, opt = {}) {
  const inf = refInfo(ref); const dur = ADATA().dur[inf.key];
  const lim = opt.limit ? ` data-limit="${opt.limit}"` : '';
  const left = opt.limit ? `<span class="voice" data-plays>${t('a.plays', { n: opt.left })}</span>` : `<button type="button" class="rate" dir="ltr" data-act="rate" aria-label="${t('ui.speed')}">${ST.rate}×</button>`;
  return `<div class="player${opt.limit ? ' is-test' : ''}" data-ref="${ref}"${lim}>
    <button type="button" class="pp" data-act="pp" aria-label="${t('b.listen')}"${opt.limit && opt.left <= 0 ? ' disabled' : ''}>${ico('play')}</button>
    <div class="mid"><span class="ttl">${EN(esc(opt.title || inf.title))}</span><input type="range" min="0" max="1000" value="0" step="1" aria-label="${esc(inf.title)}" data-act="seek"${opt.limit ? ' disabled' : ''}></div>
    <div class="end"><span class="voice">${t(inf.voices)}</span><span data-time>${dur ? mmss(dur) : ''}</span>${left}</div></div>`;
}
function stopAudio() {
  AU.turn = (AU.turn || 0) + 1;
  try { AU.el.pause(); } catch (e) { /* */ }
  if (AU.slow) { AU.slow.pause(); AU.slow = null; }
  if (AU.src) { try { AU.src.onended = null; AU.src.stop(); } catch (e) { /* */ } AU.src = null; }
  if (AU.btn) { AU.btn.classList.remove('playing'); AU.btn = null; }
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  setPP(AU.cur, false);
}
function setPP(pl, playing) { if (!pl || !pl.isConnected) return; const b = $('.pp', pl); if (b) b.innerHTML = ico(playing ? 'pause' : 'play'); }
function deviceSpeak(text) {
  if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = 0.92; window.speechSynthesis.speak(u);
  if (!AU.warned) { AU.warned = 1; toast(t('a.fallback')); }
}
function togglePlayer(pl) {
  const ref = pl.dataset.ref, inf = refInfo(ref);
  if (AU.cur === pl && AU.el.src && !AU.el.ended) { if (AU.el.paused) AU.el.play().catch(() => {}); else AU.el.pause(); return; }
  if (pl.dataset.limit) { if (!window.testPlay || !window.testPlay(ref, pl)) return; }
  stopAudio(); AU.cur = pl; AU.el.src = inf.url; AU.el.playbackRate = pl.dataset.limit ? 1 : ST.rate;
  AU.el.play().catch(() => { if (AU.cur === pl) deviceSpeak(inf.text); });
}
AU.el.addEventListener('play', () => setPP(AU.cur, true));
AU.el.addEventListener('pause', () => setPP(AU.cur, false));
AU.el.addEventListener('ended', () => { setPP(AU.cur, false); const pl = AU.cur; if (pl && pl.isConnected) { const r = $('input', pl); if (r) r.value = 0; } });
AU.el.addEventListener('error', () => { const pl = AU.cur; if (pl && pl.isConnected && AU.el.src) deviceSpeak(refInfo(pl.dataset.ref).text); });
AU.el.addEventListener('timeupdate', () => {
  const pl = AU.cur; if (!pl || !pl.isConnected) return; const d = AU.el.duration; if (!d || !isFinite(d)) return;
  const r = $('input', pl); if (r && document.activeElement !== r) r.value = Math.round(AU.el.currentTime / d * 1000);
  const tm = $('[data-time]', pl); if (tm) tm.textContent = mmss(AU.el.currentTime) + ' / ' + mmss(d);
});
function loadSprite(file) {
  if (AU.bufs[file]) return AU.bufs[file];
  return (AU.bufs[file] = fetch('audio/' + file).then(r => { if (!r.ok) throw new Error('audio'); return r.arrayBuffer(); })
    .then(ab => new Promise((res, rej) => { const p = AU.ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); }))
    .catch(e => { delete AU.bufs[file]; throw e; }));
}
async function say(text, btn) {
  const key = sayKey(text); const sp = ADATA().spr[ST.voice]; const e = sp && sp.map[key];
  stopAudio();
  if (!e) { deviceSpeak(text); return; }
  try {
    if (!AU.ctx) AU.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (AU.ctx.state === 'suspended') await AU.ctx.resume();
    const buf = await loadSprite(sp.files[e[0]]);
    const s = AU.ctx.createBufferSource(); s.buffer = buf; s.connect(AU.ctx.destination); s.start(0, e[1], e[2]);
    AU.src = s; AU.btn = btn || null; if (btn) btn.classList.add('playing');
    s.onended = () => { if (btn) btn.classList.remove('playing'); if (AU.src === s) AU.src = null; };
  } catch (err) { deviceSpeak(text); }
}
const sayBtn = (text, cls = '', label) => `<button type="button" class="saybtn ${cls}" data-act="say" data-say="${esc(text)}" aria-label="${esc(label || t('b.listen'))}">${ico('vol')}</button>`;

