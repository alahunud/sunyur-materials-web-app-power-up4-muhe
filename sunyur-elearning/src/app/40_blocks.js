/* Lesson blocks: text, media, vocabulary, grammar cards, tasks, mission planner, lab widgets */
const GLOSS = {}; SYD.glossary.forEach(g => { GLOSS[g[0]] = g; });
const TOOLK = {}; SYD.toolkit.forEach(g => { TOOLK[g.key] = g; });
const imgSrc = k => 'img/' + k + '.jpg';
const tickHTML = (id, label) => `<label class="tick"><input type="checkbox" id="tk-${id}" data-act="tick" data-id="${id}"${ST.done[id] ? ' checked' : ''}><span>${label || t('task.done')}</span></label>`;

function vocabCard(w) {
  const g = GLOSS[w]; if (!g) return '';
  const tr = ST.lang === 'ar' ? `<span class="tr" lang="ar" dir="rtl">${esc(g[4])}</span>` : ST.lang === 'zh' ? `<span class="tr" lang="zh">${esc(g[5])}</span>` : '';
  return `<div class="vcard card"><div class="w"><span>${EN(`<b>${esc(g[0])}</b>`)} <span class="pos">${esc(g[1])}</span></span>${sayBtn(g[0], '', t('v.word'))}</div>${tr}<span class="def" lang="en" dir="ltr">${esc(g[3])}</span><span class="exm" lang="en" dir="ltr">${sayBtn(g[6], '', t('v.ex'))}<span>${esc(g[6])}</span></span></div>`;
}
function grammarCard(key) {
  const g = TOOLK[key]; if (!g) return '';
  const rows = g.ex.map(e => { const can = !/[→·…]/.test(e[1]); return `<div><span>${esc(e[0])}</span><p>${esc(e[1])}</p>${can ? sayBtn(e[1]) : '<i></i>'}</div>`; }).join('');
  return `<div class="gram card"><div class="gram-h">${ico('abc')}<h3>${esc(tl(g.title))}</h3></div><div class="gram-b"><p class="body">${md(tl(g.body))}</p><div class="gtab" lang="en" dir="ltr">${rows}</div><p class="tip">${ico('bulb')}<span><b>${t('g.tip')}:</b> ${esc(tl(g.tip))}</span></p></div></div>`;
}
function passageHTML(id) {
  const p = SYD.passages[id]; const ref = 'p:' + id;
  const paras = p.paras.map((x, i) => `<p>${esc((p.display && p.display[i]) || x)}</p>`).join('');
  return `<div class="passage card" dir="ltr"><h3 lang="en">${esc(p.title)}</h3>${playerHTML(ref)}<div class="txt${p.verse ? ' verse' : ''}" lang="en" dir="ltr">${paras}</div></div>`;
}
function dialogueHTML(id) {
  const d = SYD.dialogues[id];
  const lines = d.lines.map(l => `<p><b>${esc(d.cast[l[0]][0])}</b><span>${esc(l[1])}</span></p>`).join('');
  return `<div class="grid" style="gap:.6rem">${playerHTML('d:' + id)}<details><summary class="btn sm ghost tx-toggle">${ico('eye')}${t('b.transcript')}</summary><div class="dlg card" lang="en" dir="ltr" style="padding:1rem;margin-top:.6rem">${lines}</div></details></div>`;
}
function brainSVG() {
  return `<div class="brainfig card"><svg viewBox="0 0 400 250" role="img" aria-label="Diagram of the brain with the cerebellum highlighted">
    <path d="M70 128c-22-48 8-98 72-106 60-8 122 14 142 60 14 34 2 72-34 86-18 7-40 8-58 4-10 14-34 20-58 14-34-8-54-30-64-58z" fill="var(--card2)" stroke="var(--line2)" stroke-width="3"/>
    <path d="M104 62c22-18 54-20 70-6M92 104c26-14 50-8 62 10M150 44c22 6 36 22 34 44M206 46c20 8 34 26 32 48M176 116c22-10 46-6 60 10M122 142c14-12 34-12 46 0" fill="none" stroke="var(--line2)" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="238" cy="182" rx="50" ry="31" fill="var(--teal)" stroke="var(--jade)" stroke-width="3"/>
    <path d="M196 174c26-10 58-10 84 0M192 184c30-9 62-9 92 0M198 195c26-7 54-7 80 0" fill="none" stroke="var(--jade)" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M160 176c6 22 10 44 8 66h30c-2-24-8-46-18-64z" fill="var(--amber)" stroke="var(--orange)" stroke-width="3"/>
    <line x1="268" y1="204" x2="296" y2="228" stroke="var(--fg2)" stroke-width="1.5"/><text x="300" y="234" lang="en">cerebellum</text>
    <line x1="92" y1="56" x2="60" y2="32" stroke="var(--fg2)" stroke-width="1.5"/><text x="8" y="26" lang="en">cerebrum</text>
    <line x1="166" y1="232" x2="132" y2="238" stroke="var(--fg2)" stroke-width="1.5"/><text x="50" y="243" lang="en">brain stem</text>
  </svg><p class="muted" style="font-size:.88rem;text-align:center">${t('br.cap')}</p></div>`;
}

/* ── mission planner ── */
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const DAYN = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday' };
const SLOTS = ['wake', 'breakfast', 'lunch', 'dinner', 'bed'];
const ROLES = ['trapeze artist', 'acrobat', 'juggler', 'clown', 'tightrope walker', 'dancer', 'musician'];
const ACTS = ['catch', 'climb', 'dance', 'hop', 'jump', 'skip', 'juggle', 'sing', 'balance', 'run'];
const WARMS = ['stretch my arms and legs', 'skip', 'walk on the spot', 'bend my knees', 'stand on one leg', 'hop and jump'];
const TIMES = (() => { const a = []; for (let h = 5; h < 24; h++) { a.push(h + ':00'); a.push(h + ':30'); } a.push('0:00'); return a; })();
const timeOpts = v => `<option value="">${t('m.choose')}</option>` + TIMES.map(x => `<option value="${x}"${v === x ? ' selected' : ''}>${fmtTime(x)} · ${timeWords(x)}</option>`).join('');
const listOpts = (arr, v) => `<option value="">${t('m.choose')}</option>` + arr.map(x => `<option value="${x}"${v === x ? ' selected' : ''}>${x}</option>`).join('');
function missionState() {
  const m = ST.mission; const dayFull = k => m.days[k] && SLOTS.every(s => m.days[k][s]);
  const s1 = !!m.role && DAYS.every(dayFull);
  const s2 = s1 && m.practice.every(p => p.day && p.time && p.a1 && p.a2);
  const s3 = s2 && !!(m.warm.time && m.warm.act && m.warm.mins);
  return { s1, s2, s3, s4: s3, dayFull };
}
function syncMission() { const s = missionState(); [s.s1, s.s2, s.s3, s.s4].forEach((ok, i) => { if (ok) ST.done['mission' + (i + 1)] = 1; else delete ST.done['mission' + (i + 1)]; }); }
function weekTable() {
  const m = ST.mission; const cell = v => v ? fmtTime(v) : '–';
  const rows = [['m.wake', k => cell((m.days[k] || {}).wake)], ['m.breakfast', k => cell((m.days[k] || {}).breakfast)],
    ['m.warm', k => m.practice.some(p => p.day === k) && m.warm.time ? cell(m.warm.time) : '–'],
    ['m.practice', k => { const p = m.practice.find(x => x.day === k); return p && p.time ? cell(p.time) : '–'; }],
    ['m.lunch', k => cell((m.days[k] || {}).lunch)], ['m.dinner', k => cell((m.days[k] || {}).dinner)], ['m.bed', k => cell((m.days[k] || {}).bed)]];
  return `<div class="scroll"><table class="tbl week"><thead><tr><th></th>${DAYS.map(d => `<th lang="en">${DAYN[d].slice(0, 3)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><th>${t(r[0], { n: '' }).trim()}</th>${DAYS.map(d => `<td>${r[1](d)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function missionNotes() {
  const m = ST.mission, d = m.days, tw = timeWords; const an = /^[aeiou]/.test(m.role) ? 'an' : 'a';
  const base = k => `I wake up at ${tw(d[k].wake)} and I have breakfast at ${tw(d[k].breakfast)}. I have lunch at ${tw(d[k].lunch)} and dinner at ${tw(d[k].dinner)}. I go to bed at ${tw(d[k].bed)}.`;
  const same = DAYS.every(k => SLOTS.every(s => d[k][s] === d.mon[s]));
  const out = [`Good morning, everyone. I'm going to tell you about my week as ${an} ${m.role}.`];
  const eq = k => SLOTS.every(s => d[k][s] === d.mon[s]);
  if (same) out.push('From Monday to Saturday ' + base('mon'));
  else { const wk = ['tue', 'wed', 'thu', 'fri'].every(eq); out.push((wk ? 'From Monday to Friday ' : 'On Mondays ') + base('mon')); const diff = DAYS.find(k => !eq(k)); out.push(`On ${DAYN[diff]}s my day is different. ` + base(diff)); }
  out.push(m.practice.map(p => `I practise on ${DAYN[p.day]}s at ${tw(p.time)}. I ${p.a1} and ${p.a2}.`).join(' '));
  out.push(`Before every practice I must warm up. At ${tw(m.warm.time)} I ${m.warm.act} for ${m.warm.mins} minutes.`);
  out.push('Thank you for listening. Do you have any questions?');
  return out.join('\n\n');
}
function plannerHTML(stage) {
  const m = ST.mission, ms = missionState(); const pid = 'pl' + stage; const done = ms['s' + stage];
  const head = `<div class="sect-h"><h3>${ico('cal')} ${t('m.stage', { n: stage })}: ${t('m.s' + stage)}</h3><span class="status ${done ? 'ok' : 'todo'}">${ico(done ? 'check' : 'pencil')}${done ? t('m.complete') : t('m.incomplete')}</span></div>`;
  let body = '';
  if (stage > 1 && !ms['s' + (stage - 1)]) body = `<p class="tip">${ico('info')}<span>${t('m.need', { n: stage - 1 })} <a href="#mission">${t('m.title')}</a></span></p>`;
  else if (stage === 1) {
    const day = m.day || 'mon'; const dv = m.days[day] || {};
    body = `<div class="fld"><label for="${pid}-role">${t('m.role')}</label><select id="${pid}-role" data-act="pl" data-f="role" lang="en">${listOpts(ROLES, m.role)}</select></div>
      <div class="fld"><span class="lbl">${t('m.day')}</span><div class="days" lang="en" dir="ltr">${DAYS.map(k => `<button type="button" data-act="plday" data-d="${k}" aria-pressed="${k === day}" class="${ms.dayFull(k) ? 'full' : ''}">${DAYN[k].slice(0, 3)}</button>`).join('')}</div></div>
      <div class="pl-grid">${SLOTS.map(s => `<div class="fld"><label for="${pid}-${s}">${t('m.' + s)}</label><select id="${pid}-${s}" data-act="pl" data-f="slot:${s}" lang="en">${timeOpts(dv[s])}</select></div>`).join('')}</div>
      <div class="row"><button type="button" class="btn sm ghost" data-act="plcopy">${ico('copy')}${t('m.copy')}</button></div>`;
  } else if (stage === 2) {
    body = m.practice.map((p, i) => `<div class="fld"><span class="lbl">${t('m.practice', { n: i + 1 })}</span><div class="pl-grid">
      <div class="fld"><label for="${pid}-d${i}">${t('m.day')}</label><select id="${pid}-d${i}" data-act="pl" data-f="p${i}:day" lang="en">${`<option value="">${t('m.choose')}</option>` + DAYS.map(k => `<option value="${k}"${p.day === k ? ' selected' : ''}>${DAYN[k]}</option>`).join('')}</select></div>
      <div class="fld"><label for="${pid}-t${i}">${t('m.time')}</label><select id="${pid}-t${i}" data-act="pl" data-f="p${i}:time" lang="en">${timeOpts(p.time)}</select></div>
      <div class="fld"><label for="${pid}-a${i}">${t('m.act1')}</label><select id="${pid}-a${i}" data-act="pl" data-f="p${i}:a1" lang="en">${listOpts(ACTS, p.a1)}</select></div>
      <div class="fld"><label for="${pid}-b${i}">${t('m.act2')}</label><select id="${pid}-b${i}" data-act="pl" data-f="p${i}:a2" lang="en">${listOpts(ACTS, p.a2)}</select></div></div></div>`).join('');
  } else if (stage === 3) {
    body = `<div class="pl-grid"><div class="fld"><label for="${pid}-wt">${t('m.time')}</label><select id="${pid}-wt" data-act="pl" data-f="w:time" lang="en">${timeOpts(m.warm.time)}</select></div>
      <div class="fld"><label for="${pid}-wa">${t('m.warmact')}</label><select id="${pid}-wa" data-act="pl" data-f="w:act" lang="en">${listOpts(WARMS, m.warm.act)}</select></div>
      <div class="fld"><label for="${pid}-wm">${t('m.warmmin')}</label><select id="${pid}-wm" data-act="pl" data-f="w:mins" lang="en">${listOpts(['5', '10', '15', '20'], m.warm.mins)}</select></div></div>`;
  } else {
    body = ms.s3 ? `<div class="fld"><span class="lbl">${t('m.notes')}</span><div class="notes" id="${pid}-notes" lang="en" dir="ltr">${esc(missionNotes())}</div></div><div class="row"><button type="button" class="btn sm ghost" data-act="plnotes">${ico('copy')}${t('m.copynotes')}</button></div>` : `<p class="muted">${t('m.empty')}</p>`;
  }
  const wk = (stage === 1 || ms['s' + Math.max(1, stage - 1)]) ? `<div class="fld"><span class="lbl">${t('m.week')}</span>${weekTable()}</div>` : '';
  return `<div class="planner card" data-planner="${stage}">${head}${body}${wk}</div>`;
}
function refreshPlanners() {
  const act = document.activeElement; const fid = act && act.id;
  $$('[data-planner]').forEach(el => { const tmp = document.createElement('div'); tmp.innerHTML = plannerHTML(+el.dataset.planner); el.replaceWith(tmp.firstElementChild); });
  if (fid) { const f = document.getElementById(fid); if (f) f.focus(); }
}
function plannerChange(el) {
  const m = ST.mission, f = el.dataset.f, v = el.value; const lesson = curLesson(); const before = lesson ? lessonProg(lesson).pct === 100 : false;
  if (f === 'role') m.role = v;
  else if (f.startsWith('slot:')) { const day = m.day || 'mon'; (m.days[day] || (m.days[day] = {}))[f.slice(5)] = v; }
  else if (f[0] === 'p') { m.practice[+f[1]][f.slice(3)] = v; }
  else if (f[0] === 'w') m.warm[f.slice(2)] = v;
  syncMission(); save(); refreshPlanners(); if (lesson) onProgress(lesson, before);
}

/* ── self-assessment rubric and stopwatch ── */
const RUBCRIT = {};
function rubricHTML(id) {
  const pre = RUBCRIT[id] || 'r'; const r = ST.rub[id] || []; const tot = r.reduce((a, b) => a + (b || 0), 0);
  return `<div class="task card" data-rubric="${id}"><h3>${ico('award')}${t('r.title')}</h3><p class="muted">${t('r.lead')}</p><div class="rub">${[1, 2, 3, 4, 5].map((c, i) => `<div class="rubrow"><p>${t(pre + '.c' + c)}</p><span class="seg">${[1, 2, 3, 4].map(n => `<button type="button" data-act="rub" data-id="${id}" data-i="${i}" data-n="${n}" aria-pressed="${r[i] === n}">${n}</button>`).join('')}</span></div>`).join('')}</div><p class="status ${ST.done[id] ? 'ok' : 'todo'}">${t('r.total', { n: tot })}</p></div>`;
}
const SW = { t0: 0, raf: 0 };
function stopwatchHTML(id) {
  const s = ST.sw[id] || {};
  return `<div class="sw card" data-sw="${id}"><h3>${t('sw.title')}</h3><p class="muted" style="max-width:34rem">${t('sw.lead')}</p><div class="sw-time" data-swt>${(s.last || 0).toFixed(1)}</div><button type="button" class="btn lg${SW.t0 ? ' verm' : ''}" data-act="sw" data-id="${id}">${SW.t0 ? t('sw.stop') : t('sw.start')}</button>${s.best ? `<p class="status ok">${t('sw.best', { n: s.best.toFixed(1) })}</p><p>${t('sw.say')} ${EN(`<b>I could stand on one leg for ${Math.round(s.best)} seconds.</b>`)}</p>` : ''}</div>`;
}
function swToggle(id) {
  const el = $(`[data-sw="${id}"]`); const lesson = curLesson(); const before = lesson ? lessonProg(lesson).pct === 100 : false;
  if (!SW.t0) { SW.t0 = performance.now(); const tick = () => { const d = $('[data-swt]'); if (d && SW.t0) { d.textContent = ((performance.now() - SW.t0) / 1000).toFixed(1); SW.raf = requestAnimationFrame(tick); } }; el.outerHTML = stopwatchHTML(id); tick(); return; }
  const secs = (performance.now() - SW.t0) / 1000; SW.t0 = 0; cancelAnimationFrame(SW.raf);
  const s = ST.sw[id] || (ST.sw[id] = {}); s.last = secs; s.best = Math.max(s.best || 0, secs); if (secs >= 1) ST.done[id] = 1; save();
  $(`[data-sw="${id}"]`).outerHTML = stopwatchHTML(id); if (lesson) onProgress(lesson, before);
}

/* ── block dispatcher ── */
function renderBlock(b) {
  switch (b.b) {
    case 'text': return `<p class="prose" lang="en" dir="ltr">${md(b.md)}</p>`;
    case 'img': return `<figure><img loading="lazy" src="${imgSrc(b.src)}" alt="${esc(String(b.cap).split('. Photo')[0])}" style="object-position:${b.pos || 'center'}${b.ratio ? ';aspect-ratio:' + b.ratio : ''}"><figcaption lang="en" dir="ltr">${esc(b.cap)}</figcaption></figure>`;
    case 'discuss': return `<div class="task card"><h3>${ico('chat')}${t('task.discuss')}</h3><ol lang="en" dir="ltr">${b.qs.map(q => `<li>${esc(q)}</li>`).join('')}</ol>${tickHTML(b.id)}</div>`;
    case 'speak': return speakBlock(b);
    case 'audio': return dialogueHTML(b.id.slice(2));
    case 'read': return passageHTML(b.id);
    case 'vocab': return `<div class="vgrid">${b.items.map(vocabCard).join('')}</div>`;
    case 'gallery': return `<div class="pgrid${b.small ? ' small' : ''}">${b.items.map(g => `<div class="pcard"><img loading="lazy" src="${imgSrc(g[0])}" alt="" style="object-position:${g[2] || 'center'}"><div class="lab" lang="en" dir="ltr"><span>${esc(g[1])}</span>${sayBtn(galleryWord(g[1]))}</div></div>`).join('')}</div>`;
    case 'clocks': return `<div class="cgrid">${b.items.map(tm => `<div class="ccard card">${clockSVG(tm)}<span class="lab" lang="en" dir="ltr">${esc(timeWords(tm))}${sayBtn(timeWords(tm))}</span></div>`).join('')}</div>`;
    case 'grammar': return grammarCard(b.key);
    case 'ex': return renderSet(b);
    case 'table': return `<div class="card" style="padding:1rem" lang="en" dir="ltr"><p style="font-weight:700;margin-bottom:.5rem">${esc(b.title)}</p><div class="scroll"><table class="tbl"><thead><tr>${b.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
    case 'planner': return plannerHTML(b.stage);
    case 'rubric': if (b.crit) RUBCRIT[b.id] = b.crit; return rubricHTML(b.id);
    case 'tourbook': return tourBookHTML(true);
    case 'stopwatch': return stopwatchHTML(b.id);
    case 'brain': return brainSVG();
    case 'cta': return `<div class="donebox card"><h3 class="h-md">${t('cta.t')}</h3><p>${t('cta.d')}</p><div><a class="btn" href="#assessment">${ico('award')}${t('cta.b')}</a></div></div>`;
  }
  return '';
}

