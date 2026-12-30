/* Exercise engine: rendering, checking, hints and answer reveal.
   Rule of the house: the answer is never shown up front. "Hint" is always available;
   "Show answer" unlocks only after a wrong attempt. */
const SETS = {}, ITEMS = {}, TMP = {}, MSG = {}, LESSONS = [];

function indexContent() {
  SYD.units.forEach((u, ui) => u.lessons.forEach((l, li) => {
    l.u = u; l.ui = ui; l.li = li; l.code = (ui + 1) + '.' + (li + 1); l.track = []; LESSONS.push(l);
    l.stages.forEach((s, si) => s.blocks.forEach(b => {
      if (b.b === 'ex') { SETS[b.id] = b; b.lesson = l; b.items.forEach((it, i) => { it.id = b.id + '.' + i; it.set = b; ITEMS[it.id] = it; l.track.push({ k: 'i', id: it.id, si }); }); }
      else if (['discuss', 'speak', 'stopwatch', 'rubric'].includes(b.b)) l.track.push({ k: 'd', id: b.id, si });
      else if (b.b === 'planner') l.track.push({ k: 'd', id: 'mission' + b.stage, si });
    }));
  }));
}
const IS = id => ST.items[id] || {};
const resolved = id => { const s = IS(id).s; return s === 'r' || s === 's'; };
function lessonProg(l) { let d = 0; for (const x of l.track) if (x.k === 'i' ? resolved(x.id) : ST.done[x.id]) d++; return { d, n: l.track.length, pct: Math.floor(100 * d / l.track.length) }; }
function lessonScore(l) { let s = 0, n = 0; for (const x of l.track) if (x.k === 'i' && ITEMS[x.id].t !== 'write' && resolved(x.id)) { s += IS(x.id).sc || 0; n++; } return n ? Math.round(100 * s / n) : null; }
function unitProg(u) { const ps = u.lessons.map(lessonProg); return { d: ps.filter(p => p.pct === 100).length, n: ps.length, pct: Math.floor(ps.reduce((a, p) => a + p.d / p.n, 0) / ps.length * 100) }; }
const unitDone = u => u.lessons.every(l => lessonProg(l).pct === 100);

/* ── helpers ── */
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function seedShuffle(n, seed) {
  const idx = Array.from({ length: n }, (_, i) => i); let h = hash(seed) || 1;
  const rnd = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const x = idx[i]; idx[i] = idx[j]; idx[j] = x; }
  if (n > 1 && idx.every((v, i) => v === i)) idx.push(idx.shift());
  return idx;
}
const lowq = s => String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”"]/g, '').replace(/[.,!;:()]/g, ' ').replace(/\s+/g, ' ').trim();
const CONTR = [["couldn't", 'could not'], ["mustn't", 'must not'], ["don't", 'do not'], ["doesn't", 'does not'], ["didn't", 'did not'], ["isn't", 'is not'], ["aren't", 'are not'], ["wasn't", 'was not'], ["weren't", 'were not'], ["can't", 'cannot'], ['can not', 'cannot'], ["won't", 'will not'], ["i'm", 'i am'], ["it's", 'it is'], ["we're", 'we are'], ["they're", 'they are'], ["you're", 'you are'], ["he's", 'he is'], ["she's", 'she is'], ["i'll", 'i will'], ["when's", 'when is'], ["what's", 'what is'], ['o clock', "o'clock"], ['oclock', "o'clock"]];
function canon(s) { let x = ' ' + lowq(s).replace(/\?/g, ' ').replace(/\s+/g, ' ') + ' '; for (const c of CONTR) x = x.split(' ' + c[0] + ' ').join(' ' + c[1] + ' '); return x.replace(/-/g, ' ').replace(/\s+/g, ' ').trim(); }
const wordCount = s => (String(s || '').trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
function ordParts(it) {
  const a = it.a.trim(); const end = /[.?!]$/.test(a) ? a.slice(-1) : ''; const words = (end ? a.slice(0, -1) : a).split(/\s+/);
  if (words[0] !== 'I' && !/^I'/.test(words[0])) words[0] = words[0].toLowerCase();
  return { words, end };
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const tfLabel = v => t(v === 'T' ? 'tf.t' : v === 'F' ? 'tf.f' : 'tf.ng');

/* ── grading ── */
function gradeShort(it, val) {
  const c = canon(val); let ok = true;
  if (it.need2) ok = it.need2.filter(w => c.includes(w)).length >= 2;
  else for (const g of (it.kw || [])) if (!g.some(k => c.includes(canon(k)))) ok = false;
  if (it.re) { const base = lowq(val).replace(/\?/g, ' ').replace(/\s+/g, ' ').trim(); const s2 = it.rawQ && /\?\s*$/.test(val) ? base + '?' : base; for (const r of it.re) if (!new RegExp(r, 'i').test(s2)) ok = false; }
  return ok;
}
function grade(it, v) {
  switch (it.t) {
    case 'mcq': return v == null ? { empty: 'f.choose' } : { ok: v === it.a };
    case 'tf': return v == null ? { empty: 'f.choose' } : { ok: v === it.a };
    case 'pick': { if (!v || !v.length) return { empty: 'f.choose' }; const a = it.a.slice().sort().join(), b = v.slice().sort().join(); return { ok: a === b }; }
    case 'gap': {
      const multi = Array.isArray(it.a[0]); const acc = multi ? it.a : [it.a]; const vals = (v || []).map(x => String(x || '').trim());
      if (acc.some((_, i) => !vals[i])) return { empty: 'f.type' };
      let g = acc.map((a, i) => a.some(x => canon(x) === canon(vals[i])));
      if (it.anyOrder && !g.every(Boolean)) { const sw = acc.map((a, i) => a.some(x => canon(x) === canon(vals[acc.length - 1 - i]))); if (sw.every(Boolean)) g = sw; }
      return { ok: g.every(Boolean), g };
    }
    case 'order': { const p = ordParts(it); if (!v || v.length < p.words.length) return { empty: 'f.finish' }; const s = v.map(i => p.words[i]).join(' ').toLowerCase(); return { ok: s === p.words.join(' ').toLowerCase() || (it.alt || []).some(a => canon(a) === canon(s)) }; }
    case 'seq': { const g = v.map((x, i) => x === i); return { ok: g.every(Boolean), g, part: [g.filter(Boolean).length, g.length] }; }
    case 'match': { const m = (v && v.map) || {}; if (it.pairs.some((_, i) => m[i] == null)) return { empty: 'f.finish' }; const g = it.pairs.map((_, i) => m[i] === i); return { ok: g.every(Boolean), g, part: [g.filter(Boolean).length, g.length] }; }
    case 'sort': { const m = v || {}; if (it.items.some((_, i) => m[i] == null)) return { empty: 'f.finish' }; const g = it.items.map((x, i) => m[i] === x[1]); return { ok: g.every(Boolean), g, part: [g.filter(Boolean).length, g.length] }; }
    case 'short': return !String(v || '').trim() ? { empty: 'f.type' } : { ok: gradeShort(it, v) };
    case 'dict': { if (!String(v || '').trim()) return { empty: 'f.type' }; const a = canon(it.say).split(' '), b = canon(v).split(' '); const hit = a.filter((w, i) => b[i] === w).length; return { ok: a.join(' ') === b.join(' '), part: [hit, a.length] }; }
  }
  return { ok: false };
}

/* ── the correct answer, as display text ── */
function answerText(it) {
  switch (it.t) {
    case 'mcq': return esc(it.oc ? timeWords(it.o[it.a]) + ' (' + fmtTime(it.o[it.a]) + ')' : it.o[it.a]);
    case 'tf': return esc(it.a === 'T' ? 'True' : it.a === 'F' ? 'False' : 'Not given');
    case 'pick': return it.a.map(i => esc(it.o[i])).join(' · ');
    case 'gap': return (Array.isArray(it.a[0]) ? it.a.map(a => a[0]) : [it.a[0]]).map(esc).join(' · ');
    case 'order': return esc(it.a);
    case 'seq': return '<ol>' + it.a.map(s => `<li>${esc(s)}</li>`).join('') + '</ol>';
    case 'match': return it.pairs.map(p => `${esc(p[0])} → ${esc(p[1])}`).join('<br>');
    case 'sort': return it.cats.map((c, ci) => `<b>${esc(c)}:</b> ${it.items.filter(x => x[1] === ci).map(x => esc(x[0])).join(', ')}`).join('<br>');
    case 'short': return esc(it.model);
    case 'dict': return esc(it.say);
    case 'write': return `<span class="model">${esc(it.model)}</span>`;
  }
  return '';
}

/* ── rendering ── */
function itemMedia(it) {
  let h = '';
  if (it.say && it.t !== 'dict') h += sayBtn(it.say, 'big');
  if (it.clock) h += clockSVG(it.clock, 'lg');
  if (it.img) h += `<img loading="lazy" src="img/${it.img}.jpg" alt="">`;
  return h ? `<div class="it-media">${h}</div>` : '';
}
function optBtn(it, st, locked, i, val, label, inner, test) {
  const v = TMP[it.id]; let cls = 'opt', dis = '';
  if (!test) {
    if (locked && val === it.a) cls += ' ok';
    else if ((st.x || []).includes(val)) { cls += ' no'; dis = ' disabled'; }
    if (locked) dis = ' disabled';
  }
  return `<button type="button" class="${cls}" data-act="opt" data-v="${val}" aria-pressed="${v === val}"${dis}><span class="k">${label}</span>${inner}</button>`;
}
function renderBody(it, st, locked, test) {
  const v = TMP[it.id];
  switch (it.t) {
    case 'mcq': return `<div class="opts${it.oc ? ' clocks' : ''}" lang="en" dir="ltr">${it.o.map((o, i) => optBtn(it, st, locked, i, i, 'ABCDEFGH'[i], it.oc ? clockSVG(o, 'sm') : `<span>${esc(o)}</span>`, test)).join('')}</div>`;
    case 'tf': { const ops = (it.ng || (it.set && it.set.ng)) ? ['T', 'F', 'NG'] : ['T', 'F']; return `<div class="opts">${ops.map((o, i) => optBtn(it, st, locked, i, o, o === 'NG' ? '?' : o, `<span>${tfLabel(o)}</span>`, test)).join('')}</div>`; }
    case 'pick': return `<div class="picks" lang="en" dir="ltr">${it.o.map((o, i) => { const on = (v || []).includes(i); let cls = 'opt'; if (locked) cls += it.a.includes(i) ? ' ok' : ''; return `<button type="button" class="${cls}" data-act="pick" data-i="${i}" aria-pressed="${on}"${locked ? ' disabled' : ''}><span class="k">${on ? '✓' : ''}</span><span>${esc(o)}</span></button>`; }).join('')}</div>`;
    case 'order': {
      const p = ordParts(it); const sel = v || []; const order = seedShuffle(p.words.length, it.id);
      if (locked) return `<div class="line" lang="en" dir="ltr"><b>${esc(it.a)}</b></div>`;
      const line = sel.map((wi, k) => `<button type="button" class="tok in" data-act="unord" data-k="${k}">${esc(k === 0 ? cap(p.words[wi]) : p.words[wi])}</button>`).join('') + (p.end ? `<span class="end">${p.end}</span>` : '');
      const bank = order.map(wi => `<button type="button" class="tok" data-act="ord" data-i="${wi}"${sel.includes(wi) ? ' disabled' : ''}>${esc(p.words[wi])}</button>`).join('');
      return `<div class="line" lang="en" dir="ltr" aria-live="polite">${line}</div><div class="bank" lang="en" dir="ltr">${bank}</div>`;
    }
    case 'seq': {
      const ord = v || (TMP[it.id] = seedShuffle(it.a.length, it.id));
      return `<div class="seqrows" lang="en" dir="ltr">${ord.map((si, k) => { const g = st.g ? (st.g[k] ? ' ok' : ' no') : ''; return `<div class="seqrow${locked ? ' ok' : g}"><span>${esc(it.a[locked ? k : si])}</span><span class="mv">${locked ? '' : `<button type="button" data-act="sq" data-k="${k}" data-d="-1" aria-label="${t('b.up')}"${k === 0 ? ' disabled' : ''}>${ico('up')}</button><button type="button" data-act="sq" data-k="${k}" data-d="1" aria-label="${t('b.down')}"${k === ord.length - 1 ? ' disabled' : ''}>${ico('down')}</button>`}</span></div>`; }).join('')}</div>`;
    }
    case 'match': {
      const tm = v || (TMP[it.id] = { map: {}, sel: null }); const ro = seedShuffle(it.pairs.length, it.id + 'r'); const ok = st.ok || [];
      const rev = {}; Object.keys(tm.map).forEach(l => { rev[tm.map[l]] = +l; });
      let h = '';
      it.pairs.forEach((p, i) => {
        const j = ro[i]; const lp = tm.map[i] != null, rp = rev[j] != null;
        const lc = locked || ok.includes(i) ? ' ok' : (tm.sel && tm.sel.s === 'l' && tm.sel.i === i ? ' sel' : lp ? ' paired' : '');
        const rc = locked || (rp && ok.includes(rev[j])) ? ' ok' : (tm.sel && tm.sel.s === 'r' && tm.sel.i === j ? ' sel' : rp ? ' paired' : '');
        h += `<button type="button" class="${lc.trim()}" data-act="ml" data-i="${i}"${locked || ok.includes(i) ? ' disabled' : ''}><span class="tag">${i + 1}</span><span>${esc(p[0])}</span></button>`;
        h += `<button type="button" class="${rc.trim()}" data-act="mr" data-i="${j}"${locked || (rp && ok.includes(rev[j])) ? ' disabled' : ''}><span class="tag">${locked ? j + 1 : rp ? rev[j] + 1 : ''}</span><span>${esc(it.pairs[j][1])}</span></button>`;
      });
      return `<div class="match" lang="en" dir="ltr">${h}</div>`;
    }
    case 'sort': {
      const m = v || (TMP[it.id] = {}); const ok = st.ok || [];
      return `<div class="sortrows" lang="en" dir="ltr">${it.items.map((x, i) => { const fixed = locked || ok.includes(i); const flag = fixed ? ' ok' : (st.bad || []).includes(i) ? ' no' : '';
        return `<div class="sortrow${flag}"><b>${it.sayItems ? sayBtn(x[0]) : ''}${esc(x[0])}</b><span class="seg">${it.cats.map((c, ci) => `<button type="button" data-act="sortc" data-i="${i}" data-c="${ci}" aria-pressed="${(locked ? x[1] : m[i]) === ci}"${fixed ? ' disabled' : ''}>${esc(c)}</button>`).join('')}</span></div>`; }).join('')}</div>`;
    }
    case 'short': return `<input class="txtin" id="in-${it.id}" data-act="txt" value="${esc(v || '')}" lang="en" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="answer"${locked ? ' disabled' : ''}>`;
    case 'dict': return `<div class="it-media">${sayBtn(it.say, 'big')}<input class="txtin" id="in-${it.id}" data-act="txt" value="${esc(v || '')}" lang="en" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="answer" style="flex:1 1 14rem"${locked ? ' disabled' : ''}></div>`;
    case 'write': {
      const txt = v != null ? v : (TMP[it.id] = st.v || '');
      const crit = `<ul class="crit" lang="en" dir="ltr"><li>${critMark(st.wc == null ? null : st.wc >= it.min)}<span>${t('f.minwords', { n: it.min })}</span></li>${it.must.map((m, i) => `<li>${critMark(st.cr ? st.cr[i] : null)}<span>${esc(m[1])}</span></li>`).join('')}</ul>`;
      return `<textarea class="txtin" id="in-${it.id}" data-act="txt" lang="en" dir="ltr" spellcheck="true" aria-label="your text"${st.s === 'r' ? ' disabled' : ''}>${esc(txt)}</textarea><div class="row" style="justify-content:space-between"><span class="wcount" data-wc>${t('f.wcount', { n: wordCount(txt) })}</span></div>${crit}`;
    }
  }
  return '';
}
const critMark = b => b == null ? `<span class="muted">○</span>` : b ? `<span class="y">${ico('check')}</span>` : `<span class="n">${ico('x')}</span>`;
function gapHTML(it, st, locked, test) {
  const vals = TMP[it.id] || []; const multi = Array.isArray(it.a[0]); let gi = 0;
  return esc(it.q).replace(/___/g, () => {
    const i = gi++; const acc = multi ? it.a[i] : it.a; const w = Math.max(7, Math.min(24, Math.max.apply(null, acc.map(s => s.length)) + 3));
    let cls = 'gapin'; if (!test) { if (st.s === 'r') cls += ' ok'; else if (st.g && st.g[i] === false) cls += ' no'; else if (st.g && st.g[i]) cls += ' ok'; }
    return `<input class="${cls}" id="in-${it.id}-${i}" data-act="gap" data-i="${i}" value="${esc(vals[i] || '')}" style="width:${w}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="gap ${i + 1}"${locked ? ' disabled' : ''}>`;
  });
}
function feedbackHTML(it, st) {
  let h = '';
  if (MSG[it.id]) h += `<div class="f-hint">${ico('info')}<span dir="auto">${esc(MSG[it.id])}</span></div>`;
  const why = it.x ? ` ${EN(esc(it.x))}` : '';
  if (st.s === 'r') {
    if (it.t === 'write') h += `<div class="f-ok">${ico('check')}<span dir="auto">${t('f.allmet')}</span></div>`;
    else h += `<div class="f-ok">${ico('check')}<span><b class="lbl">${t(st.sc === 1 ? 'f.correct' : 'f.correct2')}</b>${why}</span></div>`;
  } else if (st.s === 'w') {
    const part = st.part ? ' ' + t(it.t === 'dict' ? 'f.words' : 'f.partial', { n: st.part[0], t: st.part[1] }) : '';
    h += `<div class="f-no">${ico('x')}<span dir="auto">${it.t === 'write' ? t('f.notmet') : t(st.n > 1 ? 'f.wrong2' : 'f.wrong') + part}</span></div>`;
  }
  if (st.h && it.h && st.s !== 'r' && st.s !== 's') h += `<div class="f-hint">${ico('bulb')}<span><b class="lbl">${t('f.hint')}:</b>${EN(esc(it.h))}</span></div>`;
  if (st.s === 's' || (it.t === 'write' && st.m)) h += `<div class="f-ans">${ico('eye')}<span><b class="lbl">${t(it.t === 'write' || it.t === 'short' ? 'f.model' : 'f.answer')}:</b>${EN(answerText(it))}${it.t !== 'write' && it.x ? `<br><b class="lbl">${t('f.why')}:</b>${EN(esc(it.x))}` : ''}</span></div>`;
  return `<div class="fb" aria-live="polite">${h}</div>`;
}
function actionsHTML(it, st) {
  const locked = st.s === 'r' || st.s === 's';
  if (it.t === 'write') {
    let h = (st.s === 'r' || st.s === 's') ? '' : `<button type="button" class="btn sm" data-act="check">${ico('check')}${t('b.checkwriting')}</button>`;
    if ((st.n || 0) >= 1 && !st.m) h += `<button type="button" class="btn sm ghost" data-act="model">${ico('eye')}${t('b.model')}</button>`;
    return h ? `<div class="it-act">${h}</div>` : '';
  }
  if (locked) return '';
  let h = `<button type="button" class="btn sm" data-act="check">${ico('check')}${t('b.check')}</button>`;
  if (it.h && !st.h) h += `<button type="button" class="btn sm ghost" data-act="hint">${ico('bulb')}${t('b.hint')}</button>`;
  if ((st.n || 0) >= 1) h += `<button type="button" class="btn sm ghost" data-act="show">${ico('eye')}${t('b.show')}</button>`;
  if (it.t === 'order' && (TMP[it.id] || []).length) h += `<button type="button" class="btn sm ghost" data-act="ordclr">${t('b.clear')}</button>`;
  return `<div class="it-act">${h}</div>`;
}
function renderItem(it, n) {
  const test = it.mode === 't'; const st = test ? {} : IS(it.id); const locked = st.s === 'r' || st.s === 's';
  const q = it.t === 'gap' ? gapHTML(it, st, locked, test) : (it.q ? esc(it.q) : '');
  const lvl = it.lvl === 'B1' && !test ? '<span class="chip b1">B1</span>' : '';
  const head = (q || n) ? `<div class="it-h">${n ? `<span class="it-n">${n}</span>` : ''}<div class="it-q" lang="en" dir="ltr">${q}</div>${lvl}</div>` : '';
  return `<article class="it card${st.s ? ' is-' + st.s : ''}" dir="ltr" data-item="${it.id}" data-n="${n || ''}">${head}${itemMedia(it)}${renderBody(it, st, locked, test)}${test ? '' : feedbackHTML(it, st) + actionsHTML(it, st)}</article>`;
}
const SET_ICON = { 't.listen': 'vol', 't.sounds': 'vol', 't.write': 'pencil', 't.time': 'clock', 't.check': 'flag', 't.review': 'refresh', 't.exam': 'award', 't.b1': 'target', 't.mind': 'chart' };
function setCount(b) { return b.items.filter(it => resolved(it.id)).length + ' / ' + b.items.length; }
function renderSet(b) {
  const one = b.items.length === 1; const items = b.items.map((it, i) => renderItem(it, one ? 0 : i + 1)).join('');
  const inner = b.layout === 'mind' ? `<div class="mind"><div class="mind-c" lang="en" dir="ltr">${esc(b.center)}</div>${items}</div>` : `<div class="items">${items}</div>`;
  return `<section class="ex" data-set="${b.id}"><div class="ex-h"><h3>${ico(SET_ICON[b.title] || 'pencil')}${t(b.title)}</h3><span class="ex-count" data-count>${setCount(b)}</span></div><p class="ex-inst">${t(b.inst)}</p>${inner}</section>`;
}

/* ── interaction ── */
function rerenderItem(it) {
  const el = document.querySelector(`[data-item="${CSS.escape(it.id)}"]`); if (!el) return;
  const act = document.activeElement; const fid = act && el.contains(act) ? act.id : null; const pos = fid && act.selectionStart != null ? act.selectionStart : null;
  const tmp = document.createElement('div'); tmp.innerHTML = renderItem(it, +el.dataset.n || 0); const nu = tmp.firstElementChild; el.replaceWith(nu);
  if (fid) { const f = document.getElementById(fid); if (f && !f.disabled) { f.focus(); if (pos != null) try { f.setSelectionRange(pos, pos); } catch (e) { /* */ } } }
}
function checkItem(it) {
  const st = ST.items[it.id] || (ST.items[it.id] = { n: 0 }); const l = it.set.lesson; const before = lessonProg(l).pct === 100;
  if (it.t === 'write') {
    const txt = String(TMP[it.id] || '').trim(); if (!txt) { MSG[it.id] = t('f.type'); return rerenderItem(it); }
    const low = txt.toLowerCase().replace(/[’‘]/g, "'"); st.cr = it.must.map(m => (m[2] === 'cs' ? new RegExp(m[0]).test(txt) : new RegExp(m[0], 'i').test(low))); st.wc = wordCount(txt); st.n = (st.n || 0) + 1; st.v = txt;
    st.s = (st.wc >= it.min && st.cr.every(Boolean)) ? 'r' : (st.m ? 's' : 'w'); st.sc = 0;
    save(); rerenderItem(it); return onProgress(l, before);
  }
  const res = grade(it, TMP[it.id]);
  if (res.empty) { MSG[it.id] = t(res.empty); return rerenderItem(it); }
  st.n = (st.n || 0) + 1; delete st.part; delete st.g; delete st.bad;
  if (res.ok) { st.s = 'r'; st.sc = (st.n === 1 && !st.h) ? 1 : 0.5; }
  else {
    st.s = 'w'; if (res.part) st.part = res.part;
    if (it.t === 'mcq' || it.t === 'tf') { st.x = (st.x || []).concat([TMP[it.id]]); TMP[it.id] = null; }
    if (it.t === 'gap' || it.t === 'seq') st.g = res.g;
    if (it.t === 'match') { st.ok = res.g.map((g, i) => g ? i : -1).filter(i => i >= 0); const m = TMP[it.id].map; res.g.forEach((g, i) => { if (!g) delete m[i]; }); }
    if (it.t === 'sort') { st.ok = res.g.map((g, i) => g ? i : -1).filter(i => i >= 0); st.bad = res.g.map((g, i) => g ? -1 : i).filter(i => i >= 0); }
  }
  save(); rerenderItem(it); onProgress(l, before);
}
function exAct(act, el) {
  const art = el.closest('[data-item]'); if (!art) return false; const it = ITEMS[art.dataset.item]; if (!it) return false;
  const test = it.mode === 't'; delete MSG[it.id];
  const st = test ? {} : (ST.items[it.id] || (ST.items[it.id] = { n: 0 }));
  if (!test && (st.s === 'r' || st.s === 's') && act !== 'model') return true;
  switch (act) {
    case 'opt': { const raw = el.dataset.v; TMP[it.id] = it.t === 'mcq' ? +raw : raw; break; }
    case 'pick': { const a = TMP[it.id] || (TMP[it.id] = []); const i = +el.dataset.i; const k = a.indexOf(i); if (k >= 0) a.splice(k, 1); else a.push(i); break; }
    case 'ord': (TMP[it.id] || (TMP[it.id] = [])).push(+el.dataset.i); break;
    case 'unord': TMP[it.id].splice(+el.dataset.k, 1); break;
    case 'ordclr': TMP[it.id] = []; break;
    case 'sq': { const a = TMP[it.id]; const k = +el.dataset.k, d = +el.dataset.d; if (a[k + d] != null) { const x = a[k]; a[k] = a[k + d]; a[k + d] = x; } delete st.g; break; }
    case 'ml': case 'mr': {
      const tm = TMP[it.id]; const side = act === 'ml' ? 'l' : 'r'; const i = +el.dataset.i;
      const unpair = () => { if (side === 'l') delete tm.map[i]; else Object.keys(tm.map).forEach(l => { if (tm.map[l] === i) delete tm.map[l]; }); };
      if (tm.sel && tm.sel.s !== side) { const l = side === 'l' ? i : tm.sel.i, r = side === 'r' ? i : tm.sel.i; Object.keys(tm.map).forEach(k => { if (tm.map[k] === r) delete tm.map[k]; }); tm.map[l] = r; tm.sel = null; }
      else if (tm.sel && tm.sel.s === side && tm.sel.i === i) tm.sel = null;
      else { unpair(); tm.sel = { s: side, i }; }
      break;
    }
    case 'sortc': { const m = TMP[it.id] || (TMP[it.id] = {}); m[+el.dataset.i] = +el.dataset.c; if (st.bad) st.bad = st.bad.filter(x => x !== +el.dataset.i); break; }
    case 'check': checkItem(it); return true;
    case 'hint': st.h = 1; save(); break;
    case 'show': { const l = it.set.lesson; const before = lessonProg(l).pct === 100; st.s = 's'; st.sc = 0; save(); rerenderItem(it); onProgress(l, before); return true; }
    case 'model': { const l = it.set.lesson; const before = lessonProg(l).pct === 100; st.m = 1; if (st.s !== 'r') st.s = 's'; save(); rerenderItem(it); onProgress(l, before); return true; }
    default: return false;
  }
  rerenderItem(it); if (test) testChanged(it);
  return true;
}
function exInput(el) {
  const art = el.closest('[data-item]'); if (!art) return; const it = ITEMS[art.dataset.item]; if (!it) return;
  if (el.dataset.act === 'gap') { const a = TMP[it.id] || (TMP[it.id] = []); a[+el.dataset.i] = el.value; }
  else if (el.dataset.act === 'txt') {
    TMP[it.id] = el.value;
    if (it.t === 'write') { const wc = $('[data-wc]', art); if (wc) wc.textContent = t('f.wcount', { n: wordCount(el.value) }); if (it.mode !== 't') { (ST.items[it.id] || (ST.items[it.id] = { n: 0 })).v = el.value; save(); } }
  }
  if (it.mode === 't') testChanged(it);
}

