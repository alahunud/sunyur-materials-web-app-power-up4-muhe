/* Assessment portal: 15-minute timed test, automatic scoring, indicative CEFR-style band */
let T = null, TV = 'intro', TTIMER = 0; const RV = {};
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
const secDef = k => SYD.test.sections.find(s => s.key === k);

function newSpec() {
  const spec = {}; const n = ST.tests.length;
  SYD.test.sections.forEach(s => {
    if (s.pool) { const out = []; ['A2', 'B1'].forEach(lv => { const idx = shuffle(s.pool.map((it, i) => (it.lvl === lv ? i : -1)).filter(i => i >= 0)); out.push.apply(out, idx.slice(0, s.pick[lv])); }); spec[s.key] = out; }
    else spec[s.key] = n % s.forms.length;
  });
  return spec;
}
function buildTest(spec) {
  const mk = (it, id, sec) => { const c = Object.assign({}, it, { id, mode: 't', sec, set: null }); ITEMS[id] = c; return c; };
  return SYD.test.sections.map(s => {
    const sec = { key: s.key, items: [] };
    if (s.pool) spec[s.key].forEach((pi, i) => sec.items.push(mk(s.pool[pi], 'T.' + s.key + '.' + i, s.key)));
    else if (s.key === 'reading') { const f = s.forms[spec.reading]; sec.passage = f; f.items.forEach((it, i) => { const c = mk(it, 'T.reading.' + i, s.key); if (c.t === 'tf') c.ng = true; sec.items.push(c); }); }
    else { const f = s.forms[spec.listening]; let k = 0; sec.clips = f.clips.map(c => { const its = c.items.map(it => mk(it, 'T.listening.' + (k++), s.key)); sec.items.push.apply(sec.items, its); return { ref: c.id, items: its }; }); }
    return sec;
  });
}
function answered(it) {
  const v = TMP[it.id];
  switch (it.t) {
    case 'mcq': case 'tf': return v != null;
    case 'gap': { const n = Array.isArray(it.a[0]) ? it.a.length : 1; for (let i = 0; i < n; i++) if (!v || !String(v[i] || '').trim()) return false; return true; }
    case 'order': return !!v && v.length === ordParts(it).words.length;
    default: return !!String(v || '').trim();
  }
}
const allItems = () => T.secs.reduce((a, s) => a.concat(s.items), []);
function startTest() {
  Object.keys(TMP).forEach(k => { if (k.indexOf('T.') === 0) delete TMP[k]; });
  const now = Date.now(); ST.run = { start: now, end: now + SYD.test.minutes * 60000, spec: newSpec(), ans: {}, plays: {}, cur: 0 }; save();
  T = { secs: buildTest(ST.run.spec) }; TV = 'run'; startTimer(); renderView(false);
}
function resumeTest() {
  if (!ST.run) return false;
  T = { secs: buildTest(ST.run.spec) }; Object.keys(ST.run.ans).forEach(k => { TMP[k] = JSON.parse(JSON.stringify(ST.run.ans[k])); });
  if (Date.now() >= ST.run.end) { finishTest(true); return false; }
  TV = 'run'; startTimer(); return true;
}
function startTimer() { clearInterval(TTIMER); TTIMER = setInterval(tickTimer, 500); }
function tickTimer() {
  if (!ST.run) { clearInterval(TTIMER); return; }
  const left = (ST.run.end - Date.now()) / 1000;
  if (left <= 0) { clearInterval(TTIMER); finishTest(true); toast(t('as.timeup')); if (ROUTE.name === 'assessment') renderView(false); return; }
  const el = $('#timer'); if (el) { el.lastChild.textContent = mmss(left); el.classList.toggle('low', left < 120); }
}
function testChanged(it) {
  if (!ST.run) return; const v = TMP[it.id]; ST.run.ans[it.id] = v == null ? null : JSON.parse(JSON.stringify(v)); save(); testCounts();
}
function testCounts() {
  const all = allItems(), n = all.filter(answered).length;
  const a = $('#t-ans'); if (a) a.textContent = t('as.answered', { n, t: all.length });
  const m = $('#t-meter'); if (m) m.style.width = (100 * n / all.length) + '%';
  T.secs.forEach((s, i) => { const b = $(`[data-sec="${i}"] small`); if (b) b.textContent = s.items.filter(answered).length + '/' + s.items.length; });
}
window.testPlay = function (ref, pl) {
  if (!ST.run) return true; const used = ST.run.plays[ref] || 0; if (used >= 2) return false;
  ST.run.plays[ref] = used + 1; save(); const lab = $('[data-plays]', pl); if (lab) lab.textContent = t('a.plays', { n: 2 - used - 1 }); return true;
};
function bandFor(pct, b1) {
  let id = 'preA2';
  if (pct >= 82 && b1 >= 0.65) id = 'B1plus'; else if (pct >= 65 && b1 >= 0.45) id = 'B1'; else if (pct >= 50) id = 'A2plus'; else if (pct >= 30) id = 'A2';
  return id;
}
function finishTest(auto) {
  if (!ST.run) return; if (!T) T = { secs: buildTest(ST.run.spec) };
  let score = 0, total = 0; const skills = {}, lv = { A2: [0, 0], B1: [0, 0] }, marks = {};
  T.secs.forEach(s => { let c = 0; s.items.forEach(it => { const ok = answered(it) && !!grade(it, TMP[it.id]).ok; marks[it.id] = ok ? 1 : 0; total++; lv[it.lvl || 'A2'][1]++; if (ok) { c++; score++; lv[it.lvl || 'A2'][0]++; } }); skills[s.key] = [c, s.items.length]; });
  const pct = Math.round(100 * score / total), b1 = lv.B1[1] ? lv.B1[0] / lv.B1[1] : 0;
  const secs = Math.min(SYD.test.minutes * 60, Math.round((Date.now() - ST.run.start) / 1000));
  ST.tests.push({ date: Date.now(), score, total, pct, band: bandFor(pct, b1), secs, skills, lv }); if (ST.tests.length > 20) ST.tests.shift();
  const ans = {}; allItems().forEach(it => { ans[it.id] = TMP[it.id] == null ? null : JSON.parse(JSON.stringify(TMP[it.id])); });
  ST.review = { spec: ST.run.spec, ans, marks }; ST.run = null; save(); clearInterval(TTIMER); stopAudio(); TV = 'result'; Object.keys(RV).forEach(k => delete RV[k]);
}

/* ── views ── */
function gaugeSVG(pct, label) {
  const a = p => -90 + 1.8 * p; const bands = SYD.test.bands; let ticks = '';
  bands.forEach(b => { const ang = a(b.min) * Math.PI / 180; const p1 = [100 + 87 * Math.sin(ang), 100 - 87 * Math.cos(ang)], p2 = [100 + 94 * Math.sin(ang), 100 - 94 * Math.cos(ang)], p3 = [100 + 106 * Math.sin(ang), 100 - 106 * Math.cos(ang)];
    ticks += `<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="var(--fg2)" stroke-width="1.5"/><text x="${p3[0].toFixed(1)}" y="${(p3[1] + 3).toFixed(1)}" text-anchor="${b.min < 45 ? 'end' : b.min > 55 ? 'start' : 'middle'}" font-size="8.5" font-weight="700" fill="var(--fg2)">${b.label}</text>`; });
  return `<svg class="gauge" viewBox="-34 -18 268 134" role="img" aria-label="${pct}% · ${label}"><path d="${arcPath(100, 100, 78, -90, 90)}" fill="none" stroke="var(--track)" stroke-width="13"/>${pct > 0 ? `<path d="${arcPath(100, 100, 78, -90, a(Math.max(1, pct)))}" fill="none" stroke="var(--c1)" stroke-width="13"/>` : ''}${ticks}<text x="100" y="86" text-anchor="middle" font-size="30" font-weight="800" fill="var(--fg)">${pct}%</text><text x="100" y="103" text-anchor="middle" font-size="9" font-weight="700" fill="var(--mut)">${esc(t('as.score'))}</text></svg>`;
}
function historyHTML() {
  if (ST.tests.length < 1) return '';
  return `<section class="grid"><h2 class="h-md">${t('as.history')}</h2><div class="scroll card" style="padding:.4rem .8rem"><table class="tbl"><thead><tr><th>${t('pr.date')}</th><th>${t('pr.result')}</th><th>${t('pr.level')}</th><th>${t('pr.time')}</th></tr></thead><tbody>${ST.tests.slice().reverse().map(x => `<tr><td>${new Date(x.date).toLocaleDateString()}</td><td>${x.score} / ${x.total} (${x.pct}%)</td><td>${bandById(x.band).label}</td><td>${mmss(x.secs)}</td></tr>`).join('')}</tbody></table></div></section>`;
}
function testIntroHTML() {
  return `<div class="wrap page"><div class="grid" style="gap:.5rem"><p class="eyebrow">${t('nav.test')}</p><h1 class="h-xl">${t('as.title')}</h1><p class="lead">${t('as.lead')}</p></div>
    <div class="steps">${[1, 2, 3, 4].map(n => `<div class="step card"><b>${t('as.s' + n)}</b><span>${t('as.s' + n + 'd')}</span></div>`).join('')}</div>
    <section class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));gap:1.4rem;align-items:start">
      <div class="card rcard"><h2 class="h-md">${t('as.rules')}</h2><ul class="goals">${[1, 2, 3, 4].map(n => `<li>${ico('check')}<span>${t('as.r' + n)}</span></li>`).join('')}</ul><div class="row"><button type="button" class="btn lg" data-act="t-start">${ico('play')}${t(ST.run ? 'as.resume' : 'as.start')}</button>${ST.review ? `<button type="button" class="btn lg ghost" data-act="t-result">${t('as.result')}</button>` : ''}</div><p class="muted" style="font-size:.86rem">${t('as.note')}</p></div>
      <figure><img src="${imgSrc('students2')}" alt="" style="aspect-ratio:4/3"><figcaption lang="en" dir="ltr">Photo: Vitaly Gariev / Unsplash</figcaption></figure>
    </section>${historyHTML()}</div>`;
}
function testRunHTML() {
  const cur = Math.min(ST.run.cur || 0, T.secs.length - 1), sec = T.secs[cur]; let base = 0; for (let i = 0; i < cur; i++) base += T.secs[i].items.length;
  const all = allItems(), n = all.filter(answered).length; const left = (ST.run.end - Date.now()) / 1000;
  const items = (arr, off) => `<div class="items">${arr.map((it, i) => renderItem(it, base + off + i + 1)).join('')}</div>`;
  let body = '';
  if (sec.passage) body = `<div class="passage card"><h3 lang="en" dir="ltr">${esc(sec.passage.title)}</h3><div class="txt" lang="en" dir="ltr">${sec.passage.paras.map(p => `<p>${esc(p)}</p>`).join('')}</div></div>${items(sec.items, 0)}`;
  else if (sec.clips) { let off = 0; body = sec.clips.map((c, ci) => { const h = `<div class="grid" style="gap:.8rem"><h3 class="h-md">${t('as.rec', { n: ci + 1 })}</h3>${playerHTML(c.ref, { limit: 2, left: 2 - (ST.run.plays[c.ref] || 0) })}${items(c.items, off)}</div>`; off += c.items.length; return h; }).join(''); }
  else body = items(sec.items, 0);
  return `<div class="wrap page" style="padding-top:1rem"><div class="col grid" style="gap:1.2rem">
    <div class="tbar"><span class="timer${left < 120 ? ' low' : ''}" id="timer" aria-label="timer">${ico('clock')}<span>${mmss(left)}</span></span><div class="meter"><i id="t-meter" style="width:${100 * n / all.length}%;background:var(--c2)"></i></div><span class="ex-count" id="t-ans">${t('as.answered', { n, t: all.length })}</span><button type="button" class="btn sm" data-act="t-submit">${ico('flag')}${t('as.submit')}</button></div>
    <div class="tsecs">${T.secs.map((s, i) => `<button type="button" data-act="t-sec" data-sec="${i}" aria-pressed="${i === cur}">${t('as.sec.' + s.key)} <small>${s.items.filter(answered).length}/${s.items.length}</small></button>`).join('')}</div>
    <p class="ex-inst">${t(sec.key === 'reading' ? 'i.tfng' : sec.key === 'listening' ? 'as.r2' : sec.key === 'writing' ? 'i.short' : 'i.choose')}</p>
    ${body}
    <div class="lfoot">${cur > 0 ? `<button type="button" class="btn ghost" data-act="t-sec" data-sec="${cur - 1}">${ico('left', 'flip')}${t('as.prev')}</button>` : '<span></span>'}${cur < T.secs.length - 1 ? `<button type="button" class="btn" data-act="t-sec" data-sec="${cur + 1}">${t('as.next')}${ico('right', 'flip')}</button>` : `<button type="button" class="btn" data-act="t-submit">${ico('flag')}${t('as.submit')}</button>`}</div>
  </div></div>`;
}
function testResultHTML() {
  const r = ST.tests[ST.tests.length - 1]; if (!r) return testIntroHTML(); const b = bandById(r.band);
  const keys = SYD.test.sections.map(s => s.key);
  const bars = keys.map(k => { const s = r.skills[k], f = s[0] / s[1]; return `<div class="skill"><span>${t('as.sec.' + k)}</span><div class="bar" title="${s[0]} / ${s[1]}"><i style="width:${Math.max(2, Math.round(f * 100))}%"></i></div><b>${s[0]}/${s[1]} · ${t(f >= 0.8 ? 'sk.hi' : f >= 0.6 ? 'sk.mid' : 'sk.lo')}</b></div>`; }).join('');
  const weak = keys.filter(k => r.skills[k][0] / r.skills[k][1] < 0.6);
  const recs = (weak.length ? weak.map(k => t('rec.' + k)) : [t('rec.none')]).map(x => `<li>${ico('right', 'flip')}<span>${esc(x)}</span></li>`).join('');
  return `<div class="wrap page"><div class="grid" style="gap:.5rem"><p class="eyebrow">${t('nav.test')} · ${new Date(r.date).toLocaleDateString()}</p><h1 class="h-xl">${t('as.result')}</h1></div>
    <section class="result">
      <div class="card rcard">${gaugeSVG(r.pct, b.label)}<p class="eyebrow" style="text-align:center">${t('as.level')}</p><p class="bandname" lang="en" dir="ltr">${b.label}</p><p style="text-align:center">${t('band.' + b.id + '.d')}</p>
        <div class="steps"><div class="step"><b>${r.score} / ${r.total}</b><span>${t('as.score')}</span></div><div class="step"><b>${mmss(r.secs)}</b><span>${t('as.timeused')}</span></div><div class="step"><b>${r.lv.A2[0]} / ${r.lv.A2[1]}</b><span>${t('as.a2')}</span></div><div class="step"><b>${r.lv.B1[0]} / ${r.lv.B1[1]}</b><span>${t('as.b1')}</span></div></div>
        <p class="muted" style="font-size:.84rem">${t('as.note')}</p></div>
      <div class="grid"><div class="card rcard"><h2 class="h-md">${t('as.skills')}</h2><div class="skills">${bars}</div></div>
        <div class="card rcard"><h2 class="h-md">${t('as.nextsteps')}</h2><ul class="goals">${recs}</ul></div>
        <div class="row"><button type="button" class="btn" data-act="t-review">${ico('eye')}${t('as.review')}</button><button type="button" class="btn ghost" data-act="t-new">${ico('refresh')}${t('as.retake')}</button><button type="button" class="btn ghost" data-act="t-copy">${ico('copy')}${t('as.copy')}</button></div></div>
    </section>${ST.tests.length > 1 ? historyHTML() : ''}</div>`;
}
function userAnswer(it, v) {
  if (v == null || v === '' || (Array.isArray(v) && !v.length)) return '';
  switch (it.t) {
    case 'mcq': return it.oc ? timeWords(it.o[v]) + ' (' + fmtTime(it.o[v]) + ')' : it.o[v];
    case 'tf': return v === 'T' ? 'True' : v === 'F' ? 'False' : 'Not given';
    case 'gap': return v.filter(Boolean).join(' · ');
    case 'order': { const p = ordParts(it); return cap(v.map(i => p.words[i]).join(' ')) + p.end; }
    default: return String(v);
  }
}
function reviewItemHTML(it, n, rv) {
  const v = rv.ans[it.id], ok = rv.marks[it.id] === 1, ua = userAnswer(it, v);
  const q = it.q ? esc(it.q) : (it.t === 'order' ? esc(t('i.order')) : '');
  const show = RV[it.id] ? `<div class="f-ans">${ico('eye')}<span><b class="lbl">${t('f.answer')}:</b>${EN(it.t === 'short' ? esc(it.model) : answerText(it))}${it.x && it.t !== 'order' ? `<br><b class="lbl">${t('f.why')}:</b>${EN(esc(it.x))}` : ''}</span></div>` : '';
  return `<article class="it card is-${ok ? 'r' : 'w'}" dir="ltr" data-rv="${it.id}"><div class="it-h"><span class="it-n">${n}</span><div class="it-q" lang="en" dir="ltr">${q}</div><span class="chip${it.lvl === 'B1' ? ' b1' : ''}">${it.lvl || 'A2'}</span></div>${it.clock ? `<div class="it-media">${clockSVG(it.clock, 'sm')}</div>` : ''}
    <div class="fb"><div class="${ok ? 'f-ok' : 'f-no'}">${ico(ok ? 'check' : 'x')}<span class="yours">${t('as.your')}: ${ua ? EN(`<b>${esc(ua)}</b>`) : `<i>${t('as.noans')}</i>`}</span></div>${show}</div>
    ${!ok && !RV[it.id] ? `<div class="it-act"><button type="button" class="btn sm ghost" data-act="rv-show" data-id="${it.id}">${ico('eye')}${t('b.show')}</button></div>` : ''}</article>`;
}
function testReviewHTML() {
  const rv = ST.review; if (!rv) return testIntroHTML(); const secs = buildTest(rv.spec); let n = 0;
  const blocks = secs.map(s => {
    let pre = '';
    if (s.passage) pre = `<details class="card" style="padding:.8rem 1rem"><summary style="font-weight:700;cursor:pointer" lang="en" dir="ltr">${esc(s.passage.title)}</summary><div class="passage" style="border:0;padding:.8rem 0 0"><div class="txt" lang="en" dir="ltr">${s.passage.paras.map(p => `<p>${esc(p)}</p>`).join('')}</div></div></details>`;
    let body;
    if (s.clips) body = s.clips.map(c => `${c.ref[0] === 'd' ? dialogueHTML(c.ref.slice(2)) : passageHTML(c.ref.slice(2))}<div class="items rev">${c.items.map(it => reviewItemHTML(it, ++n, rv)).join('')}</div>`).join('');
    else body = `<div class="items rev">${s.items.map(it => reviewItemHTML(it, ++n, rv)).join('')}</div>`;
    return `<section class="stage"><div class="stage-h"><h2>${t('as.sec.' + s.key)}</h2></div>${pre}${body}</section>`;
  }).join('');
  return `<div class="wrap page"><div class="col grid" style="gap:2rem"><div class="grid" style="gap:.5rem"><p class="eyebrow">${t('nav.test')}</p><h1 class="h-xl">${t('as.rev.title')}</h1><p class="lead">${t('as.rev.lead')}</p><div><button type="button" class="btn ghost sm" data-act="t-result">${ico('left', 'flip')}${t('as.backres')}</button></div></div>${blocks}<div><button type="button" class="btn ghost" data-act="t-result">${ico('left', 'flip')}${t('as.backres')}</button></div></div></div>`;
}
function vTest() {
  if (ST.run) { if ((!T || TV !== 'run') && !resumeTest()) return testResultHTML(); return testRunHTML(); }
  if (TV === 'run') TV = 'intro';
  if (TV === 'result') return testResultHTML();
  if (TV === 'review') return testReviewHTML();
  return testIntroHTML();
}
function testAct(act, el) {
  switch (act) {
    case 't-start': if (ST.run) { resumeTest(); renderView(false); } else startTest(); return true;
    case 't-sec': stopAudio(); ST.run.cur = +el.dataset.sec; save(); renderView(false); return true;
    case 't-submit': { const all = allItems(), left = all.length - all.filter(answered).length; modal(`<h2>${t('as.confirm.t')}</h2><p>${left ? t('as.confirm.d', { n: left }) : t('as.confirm.d0')}</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" data-act="modal-close">${t('as.confirm.n')}</button><button type="button" class="btn" data-act="t-submit-yes">${t('as.confirm.y')}</button></div>`, t('as.confirm.t')); return true; }
    case 't-submit-yes': closeModal(); finishTest(false); renderView(false); return true;
    case 't-result': TV = 'result'; renderView(false); return true;
    case 't-review': TV = 'review'; renderView(false); return true;
    case 't-new': TV = 'intro'; renderView(false); return true;
    case 't-copy': { const r = ST.tests[ST.tests.length - 1]; const ks = SYD.test.sections.map(s => s.key); const cp = k => k.charAt(0).toUpperCase() + k.slice(1);
      copyText(`Sunyur e-Learning Center – Assessment result\nDate: ${new Date(r.date).toLocaleString()}\nScore: ${r.score}/${r.total} (${r.pct}%)\nIndicative level: ${bandById(r.band).label}\n${ks.map(k => cp(k) + ' ' + r.skills[k][0] + '/' + r.skills[k][1]).join(' · ')}\nA2 questions ${r.lv.A2[0]}/${r.lv.A2[1]} · B1 questions ${r.lv.B1[0]}/${r.lv.B1[1]}\nTime used: ${mmss(r.secs)}`, t('as.copied')); return true; }
    case 'rv-show': { RV[el.dataset.id] = 1; const rv = ST.review; const art = el.closest('[data-rv]'); const it = ITEMS[el.dataset.id]; if (art && it) { const n = $('.it-n', art).textContent; art.outerHTML = reviewItemHTML(it, n, rv); } return true; }
  }
  return false;
}

