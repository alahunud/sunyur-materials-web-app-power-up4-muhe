/* Speak Studio: record yourself, hear a model, get word-by-word feedback when speech recognition is available.
   Three tiers, so it works for everybody:
   1. dictation capability or the browser's speech recogniser: live words and a match score
   2. microphone recording: play it back and compare with the model
   3. timer only: say it aloud, then rate yourself */
const SPX = () => (ST.sp || (ST.sp = { done: {}, sec: 0, days: {}, takes: 0, cards: 0 }));
const SPK = { shadow: { wk: 0, k: 0 }, role: { id: null, i: 0, help: true }, talk: { id: null }, pic: { k: 0 }, sound: { tab: 'pairs', g: 0, q: null }, cards: { tab: 'conv', cat: 'all', i: 0, fu: false, wk: 0, lvl: 0 }, cue: { id: null, view: 'b', tick: {} } };
/* Two ways to practise: 'rec' records you; 'cue' uses cue cards with a teacher and never touches the microphone. */
const spMode = () => (SPX().mode === 'cue' ? 'cue' : 'rec');
const HOW = k => t(spMode() === 'cue' ? k + '.cue' : k);
function modeSwitch(compact) {
  const m = spMode();
  return `<span class="seg modeseg" role="group" aria-label="${esc(t('sp.mode.t'))}">${[['rec', 'mic'], ['cue', 'cards']].map(x => `<button type="button" data-act="spmode" data-m="${x[0]}" aria-pressed="${m === x[0]}">${ico(x[1])}<span>${t('sp.mode.' + x[0] + (compact ? '.s' : ''))}</span></button>`).join('')}</span>`;
}
const spTop = back => `<div class="spbar"><div>${back}</div>${modeSwitch(true)}</div>`;
const spBack = () => spTop(`<a class="btn sm ghost" href="#speak">${ico('left', 'flip')}${t('sp.back')}</a>`);
const todayKey = () => new Date().toISOString().slice(0, 10);
const RES = {};
const MIC = { on: false, box: null, id: '', stream: null, mr: null, chunks: [], t0: 0, tick: 0, sr: null, txt: '', live: '', dOff: null, auto: 0 };
let DICTN = null;
try { if (window.claude && window.claude.use) window.claude.use('dictation').then(d => { DICTN = d || null; }, () => {}); } catch (e) { /* no capability */ }
const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
const micCan = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
const wait = ms => new Promise(r => setTimeout(r, ms));
const shuf = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

/* ── points ── */
function spWeight(id) { return /^(ta\.|cu\.)/.test(id) ? 3 : /^(ro\.|pi\.|so\.|L\.)/.test(id) ? 2 : 1; }
function voicePts() { const D = SPX().done; let p = 0; Object.keys(D).forEach(id => { const r = D[id]; p += spWeight(id) * (r.n >= 3 || (r.p || 0) >= 85 ? 2 : 1); }); return p; }
function spLog(secs) { const s = SPX(); s.sec = (s.sec || 0) + secs; s.takes = (s.takes || 0) + 1; const d = todayKey(); s.days[d] = (s.days[d] || 0) + 1; }

/* ── matching what was said against the target ── */
const NWD = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const wnorm = w => sayKey(String(w).replace(/\b(\d{1,2})\b/g, (m, n) => NWD[+n] || m)).replace(/'/g, '').replace(/ /g, '');
function lev(a, b) { const m = []; for (let i = 0; i <= a.length; i++) { m[i] = [i]; } for (let j = 1; j <= b.length; j++) m[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return m[a.length][b.length]; }
const weq = (a, b) => a === b || (a.length >= 5 && b.length >= 5 && lev(a, b) <= 1);
const SCONTR = { "i'm": ['i', 'am'], "you're": ['you', 'are'], "we're": ['we', 'are'], "they're": ['they', 'are'], "he's": ['he', 'is'], "she's": ['she', 'is'], "it's": ['it', 'is'], "that's": ['that', 'is'], "there's": ['there', 'is'], "can't": ['can', 'not'], "cannot": ['can', 'not'], "won't": ['will', 'not'] };
function spExpand(w) {
  const lw = String(w).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]/g, '');
  if (SCONTR[lw]) return SCONTR[lw].slice();
  let m; if ((m = /^(.+)n't$/.exec(lw))) return [m[1], 'not'];
  if ((m = /^(.+)'ll$/.exec(lw))) return [m[1], 'will']; if ((m = /^(.+)'ve$/.exec(lw))) return [m[1], 'have'];
  return [wnorm(w)];
}
function matchWords(target, said) {
  const tw = String(target).split(/\s+/).filter(Boolean); const tt = [];
  tw.forEach((w, k) => spExpand(w).forEach(x => { if (x) tt.push({ w: x, o: k }); }));
  const sn = []; String(said).split(/\s+/).forEach(w => spExpand(w).forEach(x => { if (x) sn.push(x); }));
  const m = []; for (let i = 0; i <= tt.length; i++) { m[i] = new Array(sn.length + 1).fill(0); }
  for (let i = 1; i <= tt.length; i++) for (let j = 1; j <= sn.length; j++) m[i][j] = weq(tt[i - 1].w, sn[j - 1]) ? m[i - 1][j - 1] + 1 : Math.max(m[i - 1][j], m[i][j - 1]);
  const hit = new Array(tt.length).fill(false); let i = tt.length, j = sn.length;
  while (i > 0 && j > 0) { if (weq(tt[i - 1].w, sn[j - 1]) && m[i][j] === m[i - 1][j - 1] + 1) { hit[i - 1] = true; i--; j--; } else if (m[i - 1][j] >= m[i][j - 1]) i--; else j--; }
  const ok = tw.map(() => true); tt.forEach((x, k) => { if (!hit[k]) ok[x.o] = false; });
  const n = ok.filter(Boolean).length;
  return { words: tw.map((w, k) => ({ t: w, ok: ok[k] })), pct: tw.length ? Math.round(100 * n / tw.length) : 0 };
}

/* ── recorder widget ── */
function recHTML(id, o = {}) {
  const at = ` data-rec="${esc(id)}"` + (o.target ? ` data-target="${esc(o.target)}"` : '') + (o.goal ? ` data-goal="${o.goal}"` : '') + (o.done ? ` data-done="${esc(o.done)}"` : '') + (o.model ? ` data-model="${esc(o.model)}"` : '') + (o.keys ? ` data-keys="${esc(o.keys.join('|'))}"` : '');
  if (spMode() === 'cue') {
    /* cue-card mode: no microphone at all. A timer (when there is a time goal) or one button, then self-rating. */
    const lbl = RES[id] ? t('sp.cue.again') : t(o.goal ? 'sp.cue.start' : 'sp.cue.said');
    return `<div class="rec cue"${at}><div class="rec-top"><button type="button" class="btn recbtn cuebtn" data-act="rec" aria-pressed="false">${ico(o.goal ? 'clock' : 'check')}<span>${lbl}</span></button>${o.goal ? `<span class="rec-time" dir="ltr">0:00</span><span class="rec-goal" dir="ltr">/ ${mmss(o.goal)}</span>` : ''}</div><div class="rec-out">${recOutHTML(id, o)}</div></div>`;
  }
  return `<div class="rec"${at}><div class="rec-top"><button type="button" class="btn recbtn" data-act="rec" aria-pressed="false">${ico('mic')}<span>${t('sp.rec')}</span></button><span class="rec-time" dir="ltr">0:00</span>${o.goal ? `<span class="rec-goal" dir="ltr">/ ${mmss(o.goal)}</span>` : ''}</div>
    <p class="rec-live" lang="en" dir="ltr" hidden></p><div class="rec-out">${recOutHTML(id, o)}</div></div>`;
}
function recOutHTML(id, o) {
  const r = RES[id], d = SPX().done[id]; if (!r && !d) return '';
  let h = '';
  if (r) {
    h += `<div class="rec-res"><div class="row" style="gap:.4rem">${r.url ? `<button type="button" class="btn sm ghost" data-act="recplay">${ico('play')}${t('sp.mine')}</button>` : ''}${o.target ? `<button type="button" class="btn sm ghost" data-act="say" data-say="${esc(o.target)}">${ico('vol')}${t('sp.model')}</button>` : ''}${r.cue && !(r.secs >= 1) ? '' : `<span class="sticker sm" dir="ltr">${mmss(r.secs)}</span>`}</div>`;
    if (r.text && o.target) { const m = matchWords(o.target, r.text); h += `<p class="words" lang="en" dir="ltr">${m.words.map(w => `<span class="w ${w.ok ? 'ok' : 'no'}">${esc(w.t)}</span>`).join(' ')}</p><p class="status ${m.pct >= 70 ? 'ok' : ''}">${t('sp.heard', { n: m.pct })}</p>`; }
    else if (r.text) {
      const wc = r.text.split(/\s+/).filter(Boolean).length; const wpm = r.secs > 5 ? Math.round(wc / r.secs * 60) : 0;
      h += `<p class="heard" lang="en" dir="ltr">“${esc(r.text)}”</p><p class="muted">${t('sp.words', { n: wc })}${wpm ? ' · ' + t('sp.wpm', { n: wpm }) : ''}</p>`;
      if (o.keys) { const low = ' ' + r.text.toLowerCase().replace(/[^a-z' ]/g, ' ') + ' '; h += `<p class="keys" lang="en" dir="ltr">${o.keys.map(k => `<span class="w ${low.indexOf(' ' + k.toLowerCase().replace(/[^a-z' ]/g, '') + ' ') >= 0 ? 'ok' : 'no'}">${esc(k)}</span>`).join(' ')}</p>`; }
    } else if (r.cue) {
      /* no transcript in cue-card mode, so the key words are ticked by hand */
      if (o.keys) { const kk = r.kk || {}; h += `<p class="muted">${t('sp.cue.keys')}</p><p class="keys cuekeys" lang="en" dir="ltr">${o.keys.map((k, i) => `<button type="button" class="w kbtn${kk[i] ? ' ok' : ''}" data-act="cukey" data-i="${i}" aria-pressed="${!!kk[i]}">${esc(k)}</button>`).join(' ')}</p>`; }
    } else if (!r.url) h += `<p class="muted">${t('sp.nomic')}</p>`;
    if (o.goal && !(r.cue && !(r.secs >= 1))) h += `<p class="status ${r.secs >= o.goal * 0.7 ? 'ok' : ''}">${r.secs >= o.goal * 0.7 ? t('sp.longok') : t('sp.longno', { n: Math.round(o.goal * 0.7) })}</p>`;
    h += '</div>';
  }
  h += `<div class="selfrate"><p class="muted">${t('sp.how')}</p><span class="seg">${[1, 2, 3].map(n => `<button type="button" data-act="recrate" data-n="${n}" aria-pressed="${!!d && d.n === n}">${['😬', '🙂', '🤩'][n - 1]} ${t('sp.r' + n)}</button>`).join('')}</span></div>`;
  if (o.model) h += `<div class="modelbox"><button type="button" class="btn sm ghost" data-act="spmodel">${ico('eye')}${t('sp.showmodel')}</button><div class="modeltxt" hidden><p lang="en" dir="ltr">${esc(o.model)}</p><button type="button" class="btn sm" data-act="say" data-say="${esc(o.model)}">${ico('vol')}${t('sp.hear')}</button></div></div>`;
  return h;
}
const boxOpts = box => ({ target: box.dataset.target, goal: +box.dataset.goal || 0, done: box.dataset.done, model: box.dataset.model, keys: box.dataset.keys ? box.dataset.keys.split('|') : null });
function recShowLive(box) { const p = $('.rec-live', box); if (!p) return; const s = (MIC.txt + ' ' + MIC.live).trim(); p.hidden = !s; p.textContent = s; }

function micStart(box) {
  micAbort(); stopAudio();
  const id = box.dataset.rec, goal = +box.dataset.goal || 0;
  Object.assign(MIC, { on: true, box, id, chunks: [], txt: '', live: '', t0: performance.now(), mr: null, stream: null, sr: null, dOff: null });
  const b = $('.recbtn', box); b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); $('span', b).textContent = t('sp.stop');
  const tm = $('.rec-time', box); tm.textContent = '0:00'; $('.rec-live', box).hidden = true;
  MIC.tick = setInterval(() => { const s = (performance.now() - MIC.t0) / 1000; tm.textContent = mmss(s); tm.classList.toggle('hit', goal > 0 && s >= goal); if (s > (goal ? goal * 1.6 : 150)) micStop(); }, 250);
  /* speech to text: platform dictation first (works inside a published page), then the browser recogniser */
  if (DICTN) {
    try { MIC.dOff = [DICTN.onFinal(e => { MIC.txt += e.text; recShowLive(box); }), DICTN.onPartial(e => { MIC.live = e.text; recShowLive(box); })]; DICTN.start({ language: 'en' }).catch(() => {}); } catch (e) { MIC.dOff = null; }
  } else if (SRC) {
    try {
      const r = new SRC(); r.lang = 'en-GB'; r.continuous = true; r.interimResults = true;
      r.onresult = ev => { let fin = '', live = ''; for (let i = 0; i < ev.results.length; i++) { const x = ev.results[i]; if (x.isFinal) fin += x[0].transcript + ' '; else live += x[0].transcript; } MIC.txt = fin; MIC.live = live; recShowLive(box); };
      r.onend = () => { if (MIC.on && MIC.sr === r) { try { r.start(); } catch (e) { /* ignore */ } } };
      r.onerror = () => {}; r.start(); MIC.sr = r;
    } catch (e) { MIC.sr = null; }
  }
  if (micCan()) {
    navigator.mediaDevices.getUserMedia({ audio: true }).then(s => {
      if (!MIC.on || MIC.id !== id) { s.getTracks().forEach(x => x.stop()); return; }
      MIC.stream = s; const mr = new MediaRecorder(s); MIC.mr = mr; mr.ondataavailable = e => { if (e.data && e.data.size) MIC.chunks.push(e.data); }; mr.start();
    }).catch(() => {});
  }
}
async function micStop() {
  if (!MIC.on) return; MIC.on = false; clearInterval(MIC.tick);
  const box = MIC.box, id = MIC.id, secs = (performance.now() - MIC.t0) / 1000;
  if (MIC.sr) { try { MIC.sr.stop(); } catch (e) { /* ignore */ } await wait(400); MIC.sr = null; }
  if (MIC.dOff) { try { await DICTN.stop(); } catch (e) { /* ignore */ } MIC.dOff.forEach(f => f()); MIC.dOff = null; }
  let url = null;
  if (MIC.mr && MIC.mr.state !== 'inactive') url = await new Promise(res => { MIC.mr.onstop = () => res(MIC.chunks.length ? URL.createObjectURL(new Blob(MIC.chunks, { type: MIC.mr.mimeType || 'audio/webm' })) : null); try { MIC.mr.stop(); } catch (e) { res(null); } });
  if (MIC.stream) { MIC.stream.getTracks().forEach(x => x.stop()); MIC.stream = null; }
  if (RES[id] && RES[id].url) { try { URL.revokeObjectURL(RES[id].url); } catch (e) { /* ignore */ } }
  RES[id] = { url, secs, text: (MIC.txt + ' ' + MIC.live).trim() };
  if (secs >= 1) spLog(secs);
  const rec = { ...RES[id] }; rec.pct = null;
  if (rec.text && box && box.dataset.target) rec.pct = matchWords(box.dataset.target, rec.text).pct;
  RES[id].pct = rec.pct; save();
  if (box && box.isConnected) {
    const b = $('.recbtn', box); b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); $('span', b).textContent = t('sp.again');
    $('.rec-live', box).hidden = true; $('.rec-out', box).innerHTML = recOutHTML(id, boxOpts(box));
    if (rec.pct != null && rec.pct >= 85) toast(t('sp.great'));
  }
}
function micAbort() {
  if (!MIC.on) return; MIC.on = false; clearInterval(MIC.tick);
  try { if (MIC.sr) MIC.sr.abort(); } catch (e) { /* ignore */ } MIC.sr = null;
  if (MIC.dOff) { try { DICTN.stop(); } catch (e) { /* ignore */ } MIC.dOff.forEach(f => f()); MIC.dOff = null; }
  try { if (MIC.mr && MIC.mr.state !== 'inactive') MIC.mr.stop(); } catch (e) { /* ignore */ }
  if (MIC.stream) { MIC.stream.getTracks().forEach(x => x.stop()); MIC.stream = null; }
}
function recRate(box, n) {
  const id = box.dataset.rec, S = SPX(), r = RES[id];
  S.done[id] = { n, p: r && r.pct != null ? r.pct : null, s: r ? Math.round(r.secs) : 0, d: todayKey() };
  const dn = box.dataset.done;
  if (dn) { const l = curLesson(), before = l ? lessonProg(l).pct === 100 : false; if (n >= 2) ST.done[dn] = 1; else delete ST.done[dn]; const c = document.getElementById('tk-' + dn); if (c) c.checked = n >= 2; save(); if (l) onProgress(l, before); }
  save(); $('.rec-out', box).innerHTML = recOutHTML(id, boxOpts(box));
  const pt = $('#sp-pts'); if (pt) pt.textContent = voicePts();
  if (n >= 2) toast(t('sp.saved'));
}
/* ── cue-card mode: the same widget without any microphone ── */
const CUE = { on: false, box: null, id: '', t0: 0, tick: 0 };
function cueRecAbort() { if (!CUE.on) return; CUE.on = false; clearInterval(CUE.tick); }
function cueRecToggle(box) {
  const goal = +box.dataset.goal || 0;
  if (!goal) { cueRecFinish(box, 0); return; }
  if (CUE.on && CUE.box === box) { const s = (performance.now() - CUE.t0) / 1000; cueRecAbort(); cueRecFinish(box, s); return; }
  cueRecAbort(); stopAudio();
  Object.assign(CUE, { on: true, box, id: box.dataset.rec, t0: performance.now() });
  const b = $('.recbtn', box); b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); $('span', b).textContent = t('sp.cue.stop');
  const tm = $('.rec-time', box); tm.textContent = '0:00';
  CUE.tick = setInterval(() => { const s = (performance.now() - CUE.t0) / 1000; tm.textContent = mmss(s); tm.classList.toggle('hit', s >= goal); }, 250);
}
function cueRecFinish(box, secs) {
  const id = box.dataset.rec, prev = RES[id];
  RES[id] = { cue: true, secs, url: null, text: '', pct: null, kk: (prev && prev.kk) || {} };
  spLog(secs >= 1 ? secs : 0); save();
  if (box.isConnected) {
    const b = $('.recbtn', box); b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); $('span', b).textContent = t('sp.cue.again');
    $('.rec-out', box).innerHTML = recOutHTML(id, boxOpts(box));
  }
}
function speakCleanup() { micAbort(); cueRecAbort(); cueConvStop(); }

/* ── lesson block ── */
function speakBlock(b) {
  const s = b.solo && SYD.speak.lesson[b.solo];
  if (!s) return `<div class="task card"><h3>${ico('mic')}${t('task.speak')}</h3><p class="say" lang="en" dir="ltr">${esc(b.prompt)}</p>${tickHTML(b.id)}</div>`;
  const prompt = b.prompt ? `<details class="partner"><summary>${t('sp.partner')}</summary><p lang="en" dir="ltr">${esc(b.prompt)}</p></details>` : '';
  const cue = spMode() === 'cue';
  const cu = SYD.speak.cues.filter(c => c.u === b.solo);
  const link = cu.length ? `<p class="row cuelink">${cu.map(c => `<a class="btn sm ghost" href="#speak-cards" data-act="cueopen" data-id="${c.id}">${ico('cards')}${t('cu.lesson.link')}: <span lang="en" dir="ltr">${esc(c.title)}</span></a>`).join('')}</p>` : '';
  const hint = cue ? `<p class="muted cuehint">${ico('cards')} ${t('sp.cue.hint')} <button type="button" class="chip" data-act="spmode" data-m="rec">${t('sp.cue.switch')}</button></p>` : '';
  return `<div class="task card speakblk"><h3>${ico('mic')}${t('task.speak')}</h3><p class="say" lang="en" dir="ltr">${esc(s.p)}</p>
    <div class="frames" lang="en" dir="ltr">${s.f.map(f => `<span class="frame">${esc(f)}</span>`).join('')}</div>
    ${hint}${recHTML('L.' + b.solo, { done: b.id, goal: 30, model: s.m })}${prompt}${link}${tickHTML(b.id)}</div>`;
}

/* ── hub ── */
function spDoneN(prefix) { const D = SPX().done; return Object.keys(D).filter(k => k.indexOf(prefix) === 0 && D[k].n >= 2).length; }
function vSpeak() {
  const S = SPX(), K = SYD.speak, cue = spMode() === 'cue'; const mins = Math.max(0, Math.round((S.sec || 0) / 60)); const days = Object.keys(S.days).length;
  const rescue = K.rescue.map(x => `<button type="button" class="chip" data-act="say" data-say="${esc(x)}" lang="en" dir="ltr">${ico('vol')} ${esc(x)}</button>`).join('');
  return `<div class="wrap page"><div class="grid" style="gap:.6rem"><p class="eyebrow">${t('nav.speak')}</p><h1 class="h-xl">${t('sp.title')}</h1><p class="lead">${t('sp.lead')}</p>
    <p class="row" style="gap:.5rem"><span class="sticker" style="background:var(--teal)">${t('sp.pts')}: <span id="sp-pts">${voicePts()}</span></span><span class="sticker" style="background:var(--amber)">${t('sp.mins', { n: mins })}</span><span class="sticker" style="background:var(--s3)">${t('sp.days', { n: days })}</span></p></div>
    <section class="card modepanel${cue ? ' cue' : ''}"><div class="row" style="justify-content:space-between"><h2 class="h-md">${ico(cue ? 'cards' : 'mic')} ${t('sp.mode.t')}</h2>${modeSwitch(false)}</div><p>${t('sp.mode.' + (cue ? 'cue' : 'rec') + '.d')}</p></section>
    <section class="card rescue"><h2 class="h-md">${ico('chat')} ${t('sp.rescue.t')}</h2><p class="muted">${t('sp.rescue.d')}</p><div class="row" style="gap:.4rem">${rescue}</div></section>
    <div class="grid gcards">
      ${cue ? cueGcard(K) : ''}
      ${gcard('speak-shadow', 'vol', 'teal', t('sp.shadow.t'), t('sp.shadow.d'), t('g.done', { d: spDoneN('sh'), n: K.shadow.length }),)}
      ${gcard('speak-role', 'chat', 'amber', t('sp.role.t'), t('sp.role.d'), t('g.done', { d: spDoneN('ro.') ? Math.min(K.roles.length, K.roles.filter(r => r.turns.every((x, i) => (SPX().done['ro.' + r.id + '.' + i] || {}).n >= 1)).length) : 0, n: K.roles.length }))}
      ${gcard('speak-talk', 'clock', 'verm', t('sp.talk.t'), t('sp.talk.d'), t('g.done', { d: spDoneN('ta.'), n: K.talks.length }))}
      ${gcard('speak-pic', 'eye', 'orange', t('sp.pic.t'), t('sp.pic.d'), t('g.done', { d: spDoneN('pi.'), n: K.pics.length }))}
      ${gcard('speak-sound', 'abc', 'blush', t('sp.sound.t'), t('sp.sound.d'), t('g.done', { d: spDoneN('so.'), n: K.sounds.length + K.twisters.length + 1 }))}
      ${cue ? '' : cueGcard(K)}
    </div>
    <section class="card ladder"><h2 class="h-md">${t('sp.ladder.t')}</h2><ol class="lad">${[1, 2, 3, 4].map(n => `<li><b>${t('sp.l' + n + '.t')}</b><span>${t('sp.l' + n + '.d')}</span></li>`).join('')}</ol>
      <p class="muted">${t(cue ? 'sp.note.cue' : DICTN ? 'sp.note.dict' : SRC ? 'sp.note.sr' : micCan() ? 'sp.note.rec' : 'sp.note.none')}</p></section></div>`;
}

/* ── shadow it ── */
function vShadow() {
  const S = SYD.speak.shadow, f = SPK.shadow; const list = S.map((x, i) => Object.assign({ i }, x)).filter(x => !f.wk || x.wk === f.wk);
  if (f.k >= list.length) f.k = 0; const it = list[f.k], id = 'sh' + it.i, D = SPX().done;
  const WKS = () => Array.from({ length: SYD.units.length + 1 }, (_, i) => i);
  const chips = WKS().map(w => `<button type="button" class="chip${f.wk === w ? ' on' : ''}" data-act="shwk" data-w="${w}">${w ? t('week', { n: w }) : t('g.cat.all')}</button>`).join('');
  const dots = list.map((x, k) => `<button type="button" class="dot${(D['sh' + x.i] || {}).n >= 2 ? ' ok' : ''}${k === f.k ? ' cur' : ''}" data-act="shgo" data-k="${k}" aria-label="${k + 1}">${k + 1}</button>`).join('');
  return `<div class="wrap page"><div class="col grid" style="gap:1.1rem">${spBack()}<div class="grid" style="gap:.4rem"><h1 class="h-xl">${t('sp.shadow.t')}</h1><p class="lead">${HOW('sp.shadow.how')}</p></div>
    <div class="row" style="gap:.4rem">${chips}</div><div class="dots">${dots}</div>
    <article class="card shcard"><p class="eyebrow">${t('week', { n: it.wk })} · ${f.k + 1}/${list.length}</p><p class="bigline" lang="en" dir="ltr">${esc(it.t)}</p>
      <div class="row"><button type="button" class="btn" data-act="say" data-say="${esc(it.t)}">${ico('vol')}${t('sp.listen')}</button></div>
      <p class="tip">${ico('info')}<span lang="en" dir="ltr">${esc(it.tip)}</span></p>
      ${recHTML(id, { target: it.t })}</article>
    <div class="row" style="justify-content:space-between"><button type="button" class="btn ghost" data-act="shstep" data-d="-1">${ico('left', 'flip')}${t('g.prev')}</button><button type="button" class="btn" data-act="shstep" data-d="1">${t('g.next')}${ico('right', 'flip')}</button></div></div></div>`;
}

/* ── role-play ── */
function vRole() {
  const R = SYD.speak.roles, f = SPK.role, D = SPX().done;
  if (!f.id) {
    return `<div class="wrap page"><div class="col grid" style="gap:1.1rem">${spBack()}<div class="grid" style="gap:.4rem"><h1 class="h-xl">${t('sp.role.t')}</h1><p class="lead">${HOW('sp.role.how')}</p></div>
      <div class="grid gcards">${R.map(r => { const n = r.turns.filter((x, i) => (D['ro.' + r.id + '.' + i] || {}).n >= 1).length; return `<button type="button" class="gcard card rolecard" data-act="roleopen" data-id="${r.id}"><img src="${imgSrc(r.img)}" alt="" loading="lazy"><span class="sticker sm">${t('week', { n: r.wk })}</span><h3 lang="en" dir="ltr">${esc(r.title)}</h3><p lang="en" dir="ltr">${esc(r.scene)}</p><span class="gst">${t('g.done', { d: n, n: r.turns.length })}</span></button>`; }).join('')}</div></div></div>`;
  }
  const r = R.find(x => x.id === f.id), end = f.i >= r.turns.length;
  const hist = r.turns.slice(0, Math.min(f.i, r.turns.length)).map((x, i) => `<div class="bub a" lang="en" dir="ltr">${esc(x.a)}${sayBtn(x.a)}</div><div class="bub y">${ico('check')} ${t('sp.you')}</div>`).join('');
  let cur = '';
  if (end) cur = `<div class="card donebox"><h2 class="h-md">${ico('check')} ${t('sp.role.end')}</h2><p>${t('sp.role.end.d')}</p><div class="row"><button type="button" class="btn" data-act="roleagain">${ico('refresh')}${t('g.again')}</button><button type="button" class="btn ghost" data-act="roleback">${t('sp.role.more')}</button></div></div>`;
  else {
    const x = r.turns[f.i], id = 'ro.' + r.id + '.' + f.i;
    cur = `${spMode() === 'cue' ? `<p class="eyebrow cuesays">${ico('chat')} ${t('sp.cue.says')}</p>` : ''}<div class="bub a now" lang="en" dir="ltr">${esc(x.a)}${sayBtn(x.a)}</div>
      <div class="card yourturn"><p class="eyebrow">${t('sp.yourturn')}</p>${f.help ? `<div class="frames" lang="en" dir="ltr">${x.f.map(z => `<span class="frame">${esc(z)}</span>`).join('')}</div>` : `<p class="muted">${t('sp.nohelp')}</p>`}
        ${recHTML(id, { model: x.m })}
        <div class="row" style="justify-content:space-between"><label class="tick"><input type="checkbox" data-act="rolehelp"${f.help ? ' checked' : ''}><span>${t('sp.help')}</span></label><button type="button" class="btn" data-act="rolenext">${t(f.i === r.turns.length - 1 ? 'sp.finish' : 'g.next')}${ico('right', 'flip')}</button></div></div>`;
  }
  return `<div class="wrap page"><div class="col grid" style="gap:1rem">${spBack()}<div class="grid" style="gap:.3rem"><p class="eyebrow">${t('sp.role.t')} · ${t('week', { n: r.wk })}</p><h1 class="h-xl" lang="en" dir="ltr">${esc(r.title)}</h1><p class="lead" lang="en" dir="ltr">${esc(r.scene)}</p></div>
    <div class="chatlog">${hist}${cur}</div></div></div>`;
}

/* ── 60-second talks ── */
function vTalk() {
  const T = SYD.speak.talks, f = SPK.talk, D = SPX().done;
  if (!f.id) {
    return `<div class="wrap page"><div class="col grid" style="gap:1.2rem">${spBack()}<div class="grid" style="gap:.4rem"><h1 class="h-xl">${t('sp.talk.t')}</h1><p class="lead">${HOW('sp.talk.how')}</p></div>
      ${Array.from({ length: SYD.units.length }, (_, i) => i + 1).map(w => `<section class="grid" style="gap:.5rem"><h2 class="h-md">${t('week', { n: w })} · ${esc(tl(SYD.units[w - 1].title))}</h2><div class="grid talks">${T.filter(x => x.wk === w).map(x => `<button type="button" class="card talkcard${(D['ta.' + x.id] || {}).n >= 2 ? ' done' : ''}" data-act="talkopen" data-id="${x.id}"><b lang="en" dir="ltr">${esc(x.title)}</b><span lang="en" dir="ltr">${esc(x.p)}</span>${(D['ta.' + x.id] || {}).n >= 2 ? `<i class="tk">${ico('check')}</i>` : ''}</button>`).join('')}</div></section>`).join('')}</div></div>`;
  }
  const x = T.find(z => z.id === f.id), k = T.indexOf(x), nx = T[k + 1];
  return `<div class="wrap page"><div class="col grid" style="gap:1.1rem">${spTop(`<button type="button" class="btn sm ghost" data-act="talkback">${ico('left', 'flip')}${t('sp.talk.t')}</button>`)}
    <div class="grid" style="gap:.35rem"><p class="eyebrow">${t('week', { n: x.wk })}</p><h1 class="h-xl" lang="en" dir="ltr">${esc(x.title)}</h1><p class="lead" lang="en" dir="ltr">${esc(x.p)}</p></div>
    <div class="card"><p class="eyebrow">${t('sp.frames')}</p><div class="frames" lang="en" dir="ltr">${x.f.map(z => `<span class="frame">${esc(z)}</span>`).join('')}</div><p class="eyebrow" style="margin-top:.8rem">${t('sp.keywords')}</p><div class="frames" lang="en" dir="ltr">${x.w.map(z => `<span class="frame kw">${esc(z)}</span>`).join('')}</div></div>
    <div class="card talkrec"><p class="muted">${HOW('sp.talk.go')}</p>${recHTML('ta.' + x.id, { goal: 60, model: x.m, keys: x.w })}</div>
    <div class="row" style="justify-content:space-between"><button type="button" class="btn ghost" data-act="talkback">${t('sp.talk.all')}</button>${nx ? `<button type="button" class="btn" data-act="talkopen" data-id="${nx.id}">${t('g.next')}${ico('right', 'flip')}</button>` : ''}</div></div></div>`;
}

/* ── picture talk ── */
function vPic() {
  const P = SYD.speak.pics, f = SPK.pic, D = SPX().done; if (f.k >= P.length) f.k = 0; const p = P[f.k];
  const thumbs = P.map((x, k) => `<button type="button" class="pthumb${k === f.k ? ' cur' : ''}${(D['pi.' + x.id] || {}).n >= 2 ? ' ok' : ''}" data-act="pigo" data-k="${k}" aria-label="${k + 1}"><img src="${imgSrc(x.img)}" alt="" loading="lazy" style="object-position:${x.pos || 'center'}"></button>`).join('');
  return `<div class="wrap page"><div class="col grid" style="gap:1.1rem">${spBack()}<div class="grid" style="gap:.4rem"><h1 class="h-xl">${t('sp.pic.t')}</h1><p class="lead">${HOW('sp.pic.how')}</p></div>
    <div class="pthumbs">${thumbs}</div>
    <figure class="picbig"><img src="${imgSrc(p.img)}" alt="" style="object-position:${p.pos || 'center'}"></figure>
    <div class="card"><ol class="steps3" lang="en" dir="ltr">${SYD.speak.picSteps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><p class="eyebrow">${t('sp.keywords')}</p><div class="frames" lang="en" dir="ltr">${p.w.map(z => `<span class="frame kw">${esc(z)}</span>`).join('')}</div></div>
    <div class="card">${recHTML('pi.' + p.id, { goal: 30, model: p.m, keys: p.w })}</div>
    <div class="row" style="justify-content:space-between"><button type="button" class="btn ghost" data-act="pistep" data-d="-1">${ico('left', 'flip')}${t('g.prev')}</button><button type="button" class="btn" data-act="pistep" data-d="1">${t('g.next')}${ico('right', 'flip')}</button></div></div></div>`;
}

/* ── sound lab ── */
function vSound() {
  const K = SYD.speak, f = K.sounds, S = SPK.sound, D = SPX().done;
  const tabs = [['pairs', 'sp.s.pairs'], ['ed', 'sp.s.ed'], ['tw', 'sp.s.tw']].map(x => `<button type="button" class="chip${S.tab === x[0] ? ' on' : ''}" data-act="sotab" data-t="${x[0]}">${t(x[1])}</button>`).join('');
  let body = '';
  if (S.tab === 'pairs') {
    const chips = f.map((g, i) => `<button type="button" class="chip${S.g === i ? ' on' : ''}" data-act="sogrp" data-g="${i}">${esc(g.title)}${(D['so.' + g.id] || {}).n >= 2 ? ' ✓' : ''}</button>`).join('');
    const g = f[S.g]; const q = S.q;
    let qh = '';
    if (!q) qh = `<button type="button" class="btn lg" data-act="soquiz">${ico('play')}${t('sp.s.start')}</button>`;
    else if (q.i >= q.list.length) { const hi = q.score >= q.list.length - 1; qh = `<div class="donebox card"><h3 class="h-md">${t('sp.s.score', { s: q.score, n: q.list.length })}</h3><p>${t(hi ? 'sp.s.hi' : 'sp.s.lo')}</p><div class="row"><button type="button" class="btn" data-act="soquiz">${ico('refresh')}${t('g.again')}</button></div></div>`; }
    else {
      const it = q.list[q.i]; const ans = q.pick != null;
      qh = `<p class="eyebrow">${q.i + 1}/${q.list.length}</p><div class="row"><button type="button" class="btn lg" data-act="say" data-say="${esc(it.w[it.t])}">${ico('vol')}${t('sp.s.hear')}</button></div><p class="muted">${t('sp.s.which')}</p>
        <div class="row" style="gap:.6rem">${it.w.map((w, k) => `<button type="button" class="btn lg ${ans ? (k === it.t ? 'teal' : k === q.pick ? 'verm' : 'ghost') : 'ghost'}" data-act="sopick" data-k="${k}" lang="en" dir="ltr"${ans ? ' disabled' : ''}>${esc(w)}</button>`).join('')}</div>
        ${ans ? `<div class="row"><p class="status ${q.pick === it.t ? 'ok' : ''}">${q.pick === it.t ? t('sp.right') : t('sp.nope')}</p><button type="button" class="btn sm ghost" data-act="say" data-say="${esc(it.w[0])}">${ico('vol')}${esc(it.w[0])}</button><button type="button" class="btn sm ghost" data-act="say" data-say="${esc(it.w[1])}">${ico('vol')}${esc(it.w[1])}</button></div>${recHTML('so.q.' + g.id + '.' + q.i, { target: it.w[0] + ' ' + it.w[1] })}<div class="row"><button type="button" class="btn" data-act="sonext">${t('g.next')}${ico('right', 'flip')}</button></div>` : ''}`;
    }
    body = `<div class="row" style="gap:.4rem">${chips}</div><div class="card"><h2 class="h-md" lang="en" dir="ltr">${esc(g.title)}</h2><p class="tip">${ico('info')}<span lang="en" dir="ltr">${esc(g.note)}</span></p><div class="pairs" lang="en" dir="ltr">${g.pairs.map(p => `<span>${esc(p[0])} · ${esc(p[1])}</span>`).join('')}</div></div><div class="card grid" style="gap:.8rem">${qh}</div>`;
  } else if (S.tab === 'ed') {
    const q = S.q; let qh = '';
    if (!q || q.kind !== 'ed') qh = `<button type="button" class="btn lg" data-act="soed">${ico('play')}${t('sp.s.start')}</button>`;
    else if (q.i >= q.list.length) qh = `<div class="donebox card"><h3 class="h-md">${t('sp.s.score', { s: q.score, n: q.list.length })}</h3><div class="row"><button type="button" class="btn" data-act="soed">${ico('refresh')}${t('g.again')}</button></div></div>`;
    else { const it = q.list[q.i]; const ans = q.pick != null;
      qh = `<p class="eyebrow">${q.i + 1}/${q.list.length}</p><div class="row"><button type="button" class="btn lg" data-act="say" data-say="${esc(it.w)}">${ico('vol')}${t('sp.s.hear')}</button>${ans ? `<b class="bigword" lang="en" dir="ltr">${esc(it.w)}</b>` : ''}</div><p class="muted">${t('sp.s.ending')}</p>
        <div class="row" style="gap:.6rem">${['t', 'd', 'id'].map(s => `<button type="button" class="btn lg ${ans ? (s === it.s ? 'teal' : s === q.pick ? 'verm' : 'ghost') : 'ghost'}" data-act="soedpick" data-s="${s}" dir="ltr"${ans ? ' disabled' : ''}>/${s === 'id' ? 'ɪd' : s}/</button>`).join('')}</div>${ans ? `<div class="row"><p class="status ${q.pick === it.s ? 'ok' : ''}">${q.pick === it.s ? t('sp.right') : t('sp.nope')}</p><button type="button" class="btn" data-act="soednext">${t('g.next')}${ico('right', 'flip')}</button></div>` : ''}`; }
    body = `<div class="card"><p class="tip">${ico('info')}<span>${t('sp.s.ed.note')}</span></p><div class="edcols" lang="en" dir="ltr">${K.ed.map(g => `<div><b dir="ltr">/${g.s === 'id' ? 'ɪd' : g.s}/</b>${g.t.map(w => `<button type="button" class="chip" data-act="say" data-say="${w}">${ico('vol')}${w}</button>`).join('')}</div>`).join('')}</div></div><div class="card grid" style="gap:.8rem">${qh}</div>`;
  } else {
    body = `<div class="grid" style="gap:.8rem">${K.twisters.map((x, i) => `<div class="card tw"><div class="row" style="justify-content:space-between"><b class="bigline sm" lang="en" dir="ltr">${esc(x.t)}</b><span class="sticker sm">${esc(x.note)}</span></div><div class="row"><button type="button" class="btn sm" data-act="say" data-say="${esc(x.t)}">${ico('vol')}${t('sp.listen')}</button></div>${recHTML('tw' + i, { target: x.t })}</div>`).join('')}</div>`;
  }
  return `<div class="wrap page"><div class="col grid" style="gap:1.1rem">${spBack()}<div class="grid" style="gap:.4rem"><h1 class="h-xl">${t('sp.sound.t')}</h1><p class="lead">${HOW('sp.sound.how')}</p></div><div class="row" style="gap:.4rem">${tabs}</div>${body}</div></div>`;
}

/* ── Cue Cards: face-to-face conversations. Murphy has one card, the teacher has the other. Nothing is recorded. ── */
const cueById = id => SYD.speak.cues.find(c => c.id === id);
const LVN = ['', 'A2', 'A2+', 'B1'], stars = n => '★'.repeat(n) + '☆'.repeat(3 - n), lessonNo = u => String(u).replace(/^u(\d{1,2})l(\d)$/, '$1.$2');
const CV = { on: false, id: '', t0: 0, tick: 0, secs: {} };   /* the conversation timer */
function cueConvTick() { const el = $('#cu-time'); if (el && CV.on) el.textContent = mmss((CV.secs[CV.id] || 0) + (performance.now() - CV.t0) / 1000); }
function cueConvStart(id) { cueConvStop(); cueRecAbort(); stopAudio(); Object.assign(CV, { on: true, id, t0: performance.now() }); CV.tick = setInterval(cueConvTick, 500); }
function cueConvStop() { if (!CV.on) return; CV.on = false; clearInterval(CV.tick); const s = (performance.now() - CV.t0) / 1000; CV.secs[CV.id] = (CV.secs[CV.id] || 0) + s; if (s >= 5) spLog(s); save(); }
const cueGcard = K => gcard('speak-cards', 'cards', 'mint', t('sp.cards.t'), t('sp.cards.d'), t('g.done', { d: spDoneN('cu.'), n: K.cues.length }), true);

/* a lesson's speaking task is ticked when its conversation goes well */
function cueTickLesson(c) {
  SYD.units.forEach(u => u.lessons.forEach(l => { if (l.id !== c.u) return; l.stages.forEach(s => s.blocks.forEach(b => { if (b.b === 'speak' && b.solo === c.u && b.id) ST.done[b.id] = 1; })); }));
}

function cueTabs() {
  const f = SPK.cards, K = SYD.speak;
  return `<div class="row cutabs" role="group">${[['conv', 'cu.tab.conv', K.cues.length, 'cards'], ['quick', 'cu.tab.quick', K.cards.length, 'bulb']].map(x => `<button type="button" class="chip tab${f.tab === x[0] ? ' on' : ''}" data-act="cutab" data-t="${x[0]}" aria-pressed="${f.tab === x[0]}">${ico(x[3])}${t(x[1])} <b>${x[2]}</b></button>`).join('')}</div>`;
}
const cueTips = () => `<details class="card cutips"><summary>${ico('info')} ${t('cu.tips.t')}</summary><ol>${[1, 2, 3, 4, 5].map(n => `<li>${t('cu.tips.' + n)}</li>`).join('')}</ol></details>`;

function cueTile(c, D) {
  const d = D['cu.' + c.id], ok = !!d && d.n >= 2;
  return `<button type="button" class="gcard card rolecard cucard${ok ? ' done' : ''}" data-act="cueopen" data-id="${c.id}"><img src="${imgSrc(c.img)}" alt="" loading="lazy"><span class="sticker sm">${t('week', { n: c.wk })}</span>${ok ? `<i class="tk">${ico('check')}</i>` : ''}<h3 lang="en" dir="ltr">${esc(c.title)}</h3><p lang="en" dir="ltr">${esc(c.goal)}</p><span class="cumeta"><i class="lv" dir="ltr">${stars(c.lvl)} ${LVN[c.lvl]}</i><i>${t('cu.steps', { n: c.steps.length })}</i><i>${t('cu.min', { n: c.min })}</i><i class="tg ${c.tag}">${t('cu.tag.' + c.tag)}</i></span></button>`;
}

function vCueList() {
  const f = SPK.cards, C = SYD.speak.cues, D = SPX().done;
  const list = C.filter(c => (!f.wk || c.wk === f.wk) && (!f.lvl || c.lvl === f.lvl));
  const wks = Array.from({ length: SYD.units.length + 1 }, (_, i) => i).map(w => `<button type="button" class="chip${f.wk === w ? ' on' : ''}" data-act="cuwk" data-w="${w}" aria-pressed="${f.wk === w}">${w ? t('week', { n: w }) : t('g.cat.all')}</button>`).join('');
  const lvs = [0, 1, 2, 3].map(l => `<button type="button" class="chip${f.lvl === l ? ' on' : ''}" data-act="culv" data-l="${l}" aria-pressed="${f.lvl === l}">${l ? LVN[l] : t('cu.lvl.all')}</button>`).join('');
  const nDone = C.filter(c => (D['cu.' + c.id] || {}).n >= 2).length;
  return `<div class="wrap page"><div class="col grid" style="gap:1.1rem">${spBack()}<div class="grid" style="gap:.4rem"><p class="eyebrow">${t('g.done', { d: nDone, n: C.length })}</p><h1 class="h-xl">${t('sp.cards.t')}</h1><p class="lead">${t('cu.lead')}</p></div>
    ${cueTabs()}${cueTips()}
    <div class="grid" style="gap:.5rem"><div class="row" style="gap:.4rem">${wks}</div><div class="row" style="gap:.4rem">${lvs}</div></div>
    <div class="grid gcards cugrid">${list.map(c => cueTile(c, D)).join('') || `<p class="muted">${t('cu.none')}</p>`}</div></div></div>`;
}

/* a fact card: rows are [label, value] pairs ('?' is a blank to ask about) or plain lines */
function factsHTML(F) {
  if (!F) return '';
  const body = F.rows.every(Array.isArray)
    ? `<table class="cutbl" lang="en" dir="ltr"><tbody>${F.rows.map(r => `<tr><th lang="en" dir="ltr">${esc(r[0])}</th><td lang="en" dir="ltr">${r[1] === '?' ? `<span class="blank" role="img" aria-label="${esc(t('cu.blank'))}"></span>` : esc(r[1])}</td></tr>`).join('')}</tbody></table>`
    : `<ul class="culist" lang="en" dir="ltr">${F.rows.map(r => `<li>${esc(r)}</li>`).join('')}</ul>`;
  return `<div class="cufacts"><p class="eyebrow" lang="en" dir="ltr">${esc(F.t)}</p>${body}</div>`;
}
const chipsHTML = (arr, kw) => `<div class="frames" lang="en" dir="ltr">${arr.map(z => `<span class="frame${kw ? ' kw' : ''}">${esc(z)}</span>`).join('')}</div>`;

/* the Mission planner feeds the conversations that practise it */
function missionBox(c) {
  const m = ST.mission, ms = missionState(), tw = timeWords, st = c.mission; let txt = '';
  if (ms['s' + st]) txt = st === 2 ? m.practice.map(p => `I practise on ${DAYN[p.day]}s at ${tw(p.time)}. I ${p.a1} and ${p.a2}.`).join(' ') : st === 3 ? `Before every practice I must warm up. At ${tw(m.warm.time)} I ${m.warm.act} for ${m.warm.mins} minutes.` : missionNotes();
  return `<div class="cumission"><p class="eyebrow">${ico('cal')} ${t(st === 4 ? 'cu.mission.final' : 'cu.mission.t', { n: st })}</p>${txt ? `<p class="mn" lang="en" dir="ltr">${esc(txt)}</p>` : `<p class="muted">${t('cu.mission.none')}</p>`}<div class="row"><a class="btn sm ghost" href="#mission">${t('cu.mission.open')}</a>${txt && st === 4 ? `<button type="button" class="btn sm ghost" data-act="plnotes">${ico('copy')}${t('cu.mission.copy')}</button>` : ''}</div></div>`;
}

function cueStep(s, i, view, st) {
  const m = view !== 't', tc = view !== 'm', on = !!st.tick[i];
  const left = `<div class="cs-m"><p class="cs-lab">${t('cu.view.m')}</p><p class="cs-cue" lang="en" dir="ltr">${esc(s.c)}</p>${chipsHTML(s.f)}<div class="modelbox"><button type="button" class="btn sm ghost" data-act="spmodel">${ico('eye')}${t('cu.example')}</button><div class="modeltxt" hidden><p lang="en" dir="ltr">${esc(s.m)}</p></div></div></div>`;
  const right = `<div class="cs-t"><p class="cs-lab">${t('cu.view.t')}</p>${m ? '' : `<p class="cs-task"><b>${t('cu.task')}</b> <span lang="en" dir="ltr">${esc(s.c)}</span></p>`}<p class="cs-say" lang="en" dir="ltr">${esc(s.s)}</p><dl class="cs-dl"><dt>${t('cu.listen')}</dt><dd lang="en" dir="ltr">${esc(s.l)}</dd><dt>${t('cu.help')}</dt><dd lang="en" dir="ltr">${esc(s.h)}</dd><dt>${t('cu.push')}</dt><dd lang="en" dir="ltr">${esc(s.x)}</dd><dt>${t('cu.model')}</dt><dd lang="en" dir="ltr">${esc(s.m)}</dd></dl></div>`;
  return `<li class="cstep${on ? ' done' : ''}"><label class="cs-n"><input type="checkbox" data-act="custep" data-i="${i}"${on ? ' checked' : ''}><b>${i + 1}</b><span class="sr">${t('cu.stepdone')}</span></label><div class="cs-cols${m && tc ? ' two' : ''}">${m ? left : ''}${tc ? right : ''}</div></li>`;
}

function vCueDetail() {
  const st = SPK.cue, C = SYD.speak.cues, c = cueById(st.id); if (!c) { st.id = null; return vCueList(); }
  const S = SPX(), view = st.view || 'b', d = S.done['cu.' + c.id], n = c.steps.length, ticked = c.steps.filter((x, i) => st.tick[i]).length;
  const run = CV.on && CV.id === c.id, tot = (CV.secs[c.id] || 0) + (run ? (performance.now() - CV.t0) / 1000 : 0);
  const showM = view !== 't', showT = view !== 'm';
  const views = [['m', 'cu.view.m'], ['t', 'cu.view.t'], ['b', 'cu.view.b']].map(x => `<button type="button" data-act="cuview" data-v="${x[0]}" aria-pressed="${view === x[0]}">${t(x[1])}</button>`).join('');
  const mside = showM ? `<section class="card cumcard"><p class="eyebrow">${t('cu.view.m')}</p><h2 class="h-md" lang="en" dir="ltr">${esc(c.mrole)}</h2>
      <p lang="en" dir="ltr"><b>${t('cu.goal')}</b> ${esc(c.goal)}</p>${factsHTML(c.mf)}
      <p class="eyebrow">${t('cu.lang')}</p>${chipsHTML(c.lang)}<p class="eyebrow">${t('cu.words')}</p>${chipsHTML(c.words, true)}</section>` : '';
  const tside = showT ? `<section class="card cutcard"><p class="eyebrow">${t('cu.view.t')}</p><h2 class="h-md" lang="en" dir="ltr">${esc(c.trole)}</h2>${factsHTML(c.tf)}
      ${showM ? '' : `<details class="cuother"><summary>${t('cu.facts.other')}</summary><p lang="en" dir="ltr"><b>${t('cu.goal')}</b> ${esc(c.goal)}</p>${factsHTML(c.mf)}<p class="eyebrow">${t('cu.lang')}</p>${chipsHTML(c.lang)}</details>`}</section>` : '';
  const rate = `<div class="selfrate"><p class="muted">${t('cu.how')}</p><span class="seg">${[1, 2, 3].map(x => `<button type="button" data-act="curate" data-n="${x}" aria-pressed="${!!d && d.n === x}">${['😬', '🙂', '🤩'][x - 1]} ${t('sp.r' + x)}</button>`).join('')}</span></div>`;
  const notes = showT ? `<div class="grid" style="gap:.35rem"><label class="eyebrow" for="cu-note">${t('cu.notes')}</label><textarea id="cu-note" class="cunote" data-cunote="${c.id}" rows="3" placeholder="${esc(t('cu.notes.ph'))}" lang="en" dir="ltr">${esc((S.notes || {})[c.id] || '')}</textarea></div>` : '';
  const k = C.indexOf(c);
  return `<div class="wrap page"><div class="col grid cue-d" style="gap:1.1rem">${spTop(`<button type="button" class="btn sm ghost" data-act="cueback">${ico('left', 'flip')}${t('cu.back')}</button>`)}
    <div class="cuehead"><img class="cuehero" src="${imgSrc(c.img)}" alt=""><div class="grid" style="gap:.4rem"><p class="eyebrow">${t('week', { n: c.wk })} · ${t('cu.lesson', { n: lessonNo(c.u) })} · <span dir="ltr">${LVN[c.lvl]}</span> · ${t('cu.tag.' + c.tag)}</p><h1 class="h-xl" lang="en" dir="ltr">${esc(c.title)}</h1><p class="lead" lang="en" dir="ltr">${esc(c.scene)}</p></div></div>
    <div class="cubar"><span class="seg viewseg" role="group" aria-label="${esc(t('cu.view.t'))}">${views}</span>
      <span class="cutimer"><button type="button" class="btn sm${run ? ' on' : ''}" data-act="cutimer" aria-pressed="${run}">${ico('clock')}<span>${t(run ? 'cu.timer.stop' : 'cu.timer.start')}</span></button><b id="cu-time" class="cu-time" dir="ltr">${mmss(tot)}</b><span class="muted" dir="ltr">/ ~${c.min}:00</span></span>
      <span class="cuprog" id="cu-prog">${t('cu.prog', { d: ticked, n })}</span></div>
    <div class="cuboards${showM && showT ? ' two' : ''}">${mside}${tside}</div>
    ${c.mission ? missionBox(c) : ''}
    <ol class="custeps">${c.steps.map((s, i) => cueStep(s, i, view, st)).join('')}</ol>
    <section class="card cuext"><p class="eyebrow">${t('cu.ext')}</p><p lang="en" dir="ltr">${esc(c.ext)}</p><p><b>${t('cu.can')}</b> <span lang="en" dir="ltr">${esc(c.can)}</span></p></section>
    <section class="card cufinish"><h2 class="h-md">${t('cu.finish')}</h2>${rate}${notes}<div class="row"><button type="button" class="btn sm ghost" data-act="cureset">${ico('refresh')}${t('cu.reset')}</button></div></section>
    <div class="row" style="justify-content:space-between"><button type="button" class="btn ghost" data-act="cunext" data-d="-1">${ico('left', 'flip')}${t('g.prev')}</button><span class="muted" dir="ltr">${k + 1} / ${C.length}</span><button type="button" class="btn" data-act="cunext" data-d="1">${t('cu.next')}${ico('right', 'flip')}</button></div></div></div>`;
}

/* quick questions: short cards, one question at a time */
const QCATS = ['all', 'warm'].concat(Array.from({ length: SYD.units.length }, (_, i) => 'w' + (i + 1)), ['design', 'think']);
function quickList() { return SYD.speak.cards.filter(c => SPK.cards.cat === 'all' || c.cat === SPK.cards.cat); }
function vQuick() {
  const f = SPK.cards, list = quickList(); if (f.i >= list.length) f.i = 0; const c = list[f.i];
  const chips = QCATS.map(k => `<button type="button" class="chip${f.cat === k ? ' on' : ''}" data-act="cdcat" data-c="${k}" aria-pressed="${f.cat === k}">${t('sp.cat.' + k)}</button>`).join('');
  return `<div class="wrap page"><div class="col grid" style="gap:1.1rem">${spBack()}<div class="grid" style="gap:.4rem"><h1 class="h-xl">${t('sp.cards.t')}</h1><p class="lead">${t('sp.quick.how')}</p></div>${cueTabs()}<div class="row qchips" style="gap:.4rem">${chips}</div>
    <article class="card bigcard"><p class="eyebrow">${t('sp.cat.' + c.cat)} · ${f.i + 1}/${list.length}</p><p class="bigline" lang="en" dir="ltr">${esc(c.q)}</p>
      <div class="row"><button type="button" class="btn" data-act="say" data-say="${esc(c.q)}">${ico('vol')}${t('sp.listen')}</button><button type="button" class="btn ghost" data-act="cdfu">${ico('bulb')}${t('sp.cards.fu')}</button><button type="button" class="btn ghost" data-act="say" data-say="Can I pass this one, please?">${t('sp.cards.pass')}</button></div>
      <p class="fu" lang="en" dir="ltr"${f.fu ? '' : ' hidden'}>${esc(c.fu)}</p>
      ${recHTML('qq.' + SYD.speak.cards.indexOf(c), { goal: 45 })}</article>
    <div class="row" style="justify-content:space-between"><button type="button" class="btn ghost" data-act="cdstep" data-d="-1">${ico('left', 'flip')}${t('g.prev')}</button><button type="button" class="btn" data-act="cdstep" data-d="1">${t('sp.cards.next')}${ico('right', 'flip')}</button></div></div></div>`;
}
function vCards() { return SPK.cards.tab === 'quick' ? vQuick() : SPK.cue.id ? vCueDetail() : vCueList(); }

/* the teacher's private notes are saved as they type */
let noteT = 0;
document.addEventListener('input', e => {
  const ta = e.target; if (!ta || !ta.matches || !ta.matches('textarea[data-cunote]')) return;
  const S = SPX(); (S.notes || (S.notes = {}))[ta.dataset.cunote] = ta.value; clearTimeout(noteT); noteT = setTimeout(save, 400);
});

/* ── actions ── */
function speakAct(act, el) {
  const F = SPK;
  switch (act) {
    case 'rec': { const box = el.closest('.rec'); if (spMode() === 'cue') { cueRecToggle(box); return true; } if (MIC.on && MIC.box === box) micStop(); else micStart(box); return true; }
    case 'cukey': { const box = el.closest('.rec'), id = box.dataset.rec, r = RES[id]; if (!r) return true; r.kk = r.kk || {}; r.kk[+el.dataset.i] = !r.kk[+el.dataset.i]; $('.rec-out', box).innerHTML = recOutHTML(id, boxOpts(box)); return true; }
    case 'spmode': { const m = el.dataset.m === 'cue' ? 'cue' : 'rec'; if (SPX().mode !== m) { SPX().mode = m; save(); speakCleanup(); renderView(true); toast(t('sp.mode.' + m + '.toast')); } return true; }
    case 'cutab': F.cards.tab = el.dataset.t === 'quick' ? 'quick' : 'conv'; speakCleanup(); renderView(false); return true;
    case 'cuwk': F.cards.wk = +el.dataset.w; renderView(true); return true;
    case 'culv': F.cards.lvl = +el.dataset.l; renderView(true); return true;
    case 'cueopen': F.cards.tab = 'conv'; F.cue.id = el.dataset.id; F.cue.tick = {}; F.cue.view = SPX().cview || 'b'; speakCleanup(); if (el.tagName !== 'A') renderView(false); return true;
    case 'cueback': F.cue.id = null; speakCleanup(); renderView(false); return true;
    case 'cuview': F.cue.view = el.dataset.v; SPX().cview = F.cue.view; save(); renderView(true); return true;
    case 'custep': { const i = +el.dataset.i; F.cue.tick[i] = el.checked; const li = el.closest('.cstep'); if (li) li.classList.toggle('done', el.checked); const c = cueById(F.cue.id), pr = $('#cu-prog'); if (pr && c) pr.textContent = t('cu.prog', { d: c.steps.filter((x, k) => F.cue.tick[k]).length, n: c.steps.length }); return true; }
    case 'cutimer': { if (CV.on && CV.id === F.cue.id) cueConvStop(); else cueConvStart(F.cue.id); renderView(true); return true; }
    case 'cureset': F.cue.tick = {}; renderView(true); return true;
    case 'cunext': { const C = SYD.speak.cues, i = C.findIndex(x => x.id === F.cue.id); F.cue.id = C[(i + (+el.dataset.d) + C.length) % C.length].id; F.cue.tick = {}; speakCleanup(); renderView(false); return true; }
    case 'curate': { const c = cueById(F.cue.id), n = +el.dataset.n; if (!c) return true; cueConvStop(); SPX().done['cu.' + c.id] = { n, p: null, s: Math.round(CV.secs[c.id] || 0), d: todayKey() }; if (n >= 2) cueTickLesson(c); save(); renderView(true); if (n >= 2) toast(t('sp.saved')); return true; }
    case 'recplay': { const box = el.closest('.rec'), r = RES[box.dataset.rec]; if (r && r.url) { stopAudio(); const a = new Audio(r.url); a.play().catch(() => {}); } return true; }
    case 'recrate': recRate(el.closest('.rec'), +el.dataset.n); return true;
    case 'spmodel': { const m = $('.modeltxt', el.parentNode); m.hidden = !m.hidden; return true; }
    case 'shwk': F.shadow.wk = +el.dataset.w; F.shadow.k = 0; speakCleanup(); renderView(true); return true;
    case 'shgo': F.shadow.k = +el.dataset.k; speakCleanup(); renderView(true); return true;
    case 'shstep': { const n = SYD.speak.shadow.filter(x => !F.shadow.wk || x.wk === F.shadow.wk).length; F.shadow.k = (F.shadow.k + (+el.dataset.d) + n) % n; speakCleanup(); renderView(false); return true; }
    case 'roleopen': F.role.id = el.dataset.id; F.role.i = 0; renderView(false); { const r = SYD.speak.roles.find(x => x.id === F.role.id); if (spMode() !== 'cue') say(r.turns[0].a); } return true;
    case 'roleback': F.role.id = null; renderView(false); return true;
    case 'roleagain': F.role.i = 0; renderView(false); { const r = SYD.speak.roles.find(x => x.id === F.role.id); if (spMode() !== 'cue') say(r.turns[0].a); } return true;
    case 'rolehelp': F.role.help = el.checked; { const x = SYD.speak.roles.find(r => r.id === F.role.id).turns[F.role.i]; const yt = $('.yourturn'); const fr = $('.frames', yt); if (fr) fr.hidden = !F.role.help; else if (F.role.help) renderView(true); void x; } return true;
    case 'rolenext': { speakCleanup(); const r = SYD.speak.roles.find(x => x.id === F.role.id); F.role.i++; renderView(false); if (F.role.i < r.turns.length && spMode() !== 'cue') say(r.turns[F.role.i].a); return true; }
    case 'talkopen': F.talk.id = el.dataset.id; speakCleanup(); renderView(false); return true;
    case 'talkback': F.talk.id = null; speakCleanup(); renderView(false); return true;
    case 'pigo': F.pic.k = +el.dataset.k; speakCleanup(); renderView(true); return true;
    case 'pistep': { const n = SYD.speak.pics.length; F.pic.k = (F.pic.k + (+el.dataset.d) + n) % n; speakCleanup(); renderView(false); return true; }
    case 'sotab': F.sound.tab = el.dataset.t; F.sound.q = null; speakCleanup(); renderView(true); return true;
    case 'sogrp': F.sound.g = +el.dataset.g; F.sound.q = null; speakCleanup(); renderView(true); return true;
    case 'soquiz': { const g = SYD.speak.sounds[F.sound.g]; F.sound.q = { kind: 'pairs', i: 0, score: 0, pick: null, list: shuf(g.pairs).map(p => ({ w: p, t: Math.round(Math.random()) })) }; renderView(true); say(F.sound.q.list[0].w[F.sound.q.list[0].t]); return true; }
    case 'sopick': { const q = F.sound.q; if (q.pick != null) return true; q.pick = +el.dataset.k; if (q.pick === q.list[q.i].t) q.score++; renderView(true); return true; }
    case 'sonext': { speakCleanup(); const q = F.sound.q; q.i++; q.pick = null; if (q.i >= q.list.length) { const g = SYD.speak.sounds[F.sound.g]; SPX().done['so.' + g.id] = { n: q.score >= q.list.length - 1 ? 3 : q.score >= 3 ? 2 : 1, p: null, s: 0, d: todayKey() }; save(); } renderView(true); if (q.i < q.list.length) say(q.list[q.i].w[q.list[q.i].t]); return true; }
    case 'soed': { const all = []; SYD.speak.ed.forEach(g => g.t.forEach(w => all.push({ w, s: g.s }))); F.sound.q = { kind: 'ed', i: 0, score: 0, pick: null, list: shuf(all).slice(0, 10) }; renderView(true); say(F.sound.q.list[0].w); return true; }
    case 'soedpick': { const q = F.sound.q; if (q.pick != null) return true; q.pick = el.dataset.s; if (q.pick === q.list[q.i].s) q.score++; renderView(true); return true; }
    case 'soednext': { const q = F.sound.q; q.i++; q.pick = null; if (q.i >= q.list.length) { SPX().done['so.ed'] = { n: q.score >= 9 ? 3 : q.score >= 6 ? 2 : 1, p: null, s: 0, d: todayKey() }; save(); } renderView(true); if (q.i < q.list.length) say(q.list[q.i].w); return true; }
    case 'cdcat': F.cards.cat = el.dataset.c; F.cards.i = 0; F.cards.fu = false; speakCleanup(); renderView(true); return true;
    case 'cdfu': F.cards.fu = !F.cards.fu; { const p = $('.fu'); if (p) p.hidden = !F.cards.fu; } return true;
    case 'cdstep': { const n = quickList().length; F.cards.i = (F.cards.i + (+el.dataset.d) + n) % n; F.cards.fu = false; SPX().cards = (SPX().cards || 0) + 1; save(); speakCleanup(); renderView(false); return true; }
  }
  return false;
}

