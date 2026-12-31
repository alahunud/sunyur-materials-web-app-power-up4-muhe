/* Lesson-plan page (one per lesson). The stage table is built from the real lesson blocks in src/content. */
const { esc, header, CSS, docHTML } = require('./lib.js');
const { C } = require('../course.js');

const STAGE = { warm: 'Warm-up', listen: 'Listen', read: 'Read', vocab: 'Vocabulary', grammar: 'Grammar spotlight', practice: 'Practice', produce: 'Your turn', mission: 'Mission', sounds: 'Sounds and spelling', check: 'Checkpoint', culture: 'Culture', science: 'Science link' };
const WEIGHT = { warm: 8, listen: 10, read: 12, vocab: 10, grammar: 10, practice: 12, produce: 10, mission: 12, sounds: 8, check: 12, culture: 8, science: 8 };
const EXLABEL = { 't.listen': 'Listening', 't.grammar': 'Grammar practice', 't.vocab': 'Vocabulary practice', 't.words': 'Word order', 't.write': 'Writing', 't.time': 'Clock practice', 't.comp': 'Check your understanding', 't.b1': `${C.goal} challenge`, 't.sounds': 'Listen and choose', 't.rules': 'Rules', 't.seq': 'Put it in order', 't.mind': 'Mind map', 't.check': 'Unit checkpoint', 't.review': 'Mixed review', 't.exam': 'Exam practice', 't.warm': 'Think first' };

function minutes(stages, total) {
  const w = stages.map(s => WEIGHT[s.k] || 10); const sum = w.reduce((a, b) => a + b, 0);
  const raw = w.map(x => x * total / sum); const fl = raw.map(Math.floor); let left = total - fl.reduce((a, b) => a + b, 0);
  raw.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { fl[i]++; left--; } });
  return fl;
}

function bullets(stage, SY, tk) {
  const out = [];
  for (const b of stage.blocks) {
    switch (b.b) {
      case 'discuss': out.push(`Pair talk: "${b.qs[0]}"${b.qs.length > 1 ? ` (+${b.qs.length - 1} more)` : ''}`); break;
      case 'audio': {
        const [kind, id] = String(b.id).split(':');
        if (kind === 'd' && SY.dialogues[id]) { const d = SY.dialogues[id]; out.push(`Listen to "${d.title}" (${Object.keys(d.cast).length} voices); transcript on the second listen`); }
        else if (kind === 'p' && SY.passages[id]) out.push(`Listen to "${SY.passages[id].title}" (female and male voice)`);
        break; }
      case 'read': { const p = SY.passages[b.id]; if (p) out.push(`Read "${p.title}" (${p.paras.length} paragraphs; audio with two voices)`); break; }
      case 'vocab': { const w = b.items.map(i => typeof i === 'string' ? i : (i.w || i.en)); out.push(`Word cards: ${w.slice(0, 4).join(', ')}${w.length > 4 ? ` (+${w.length - 4} more)` : ''}`); break; }
      case 'grammar': out.push(`Grammar spotlight: ${tk[b.key] || b.key}`); break;
      case 'ex': out.push(`${EXLABEL[b.title] || b.title}: ${b.items.length} item${b.items.length === 1 ? '' : 's'}`); break;
      case 'speak': { if (b.prompt) out.push(`Pair speaking: ${b.prompt}`); const so = SY.speak.lesson[b.solo]; if (so) out.push(`Speaking (solo recorder): ${so.p}`); break; }
      case 'table': out.push(`Model table: ${b.title || 'reference'}`); break;
      case 'tourbook': out.push(`${C.book}: pages written so far`); break;
      case 'rubric': out.push('Self-check with the presentation rubric'); break;
      case 'gallery': out.push('Photo gallery: look and name'); break;
      default: break;
    }
  }
  return out;
}

const PLAN_CSS = `
h1.t{font-size:2.35em}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:.7em;margin-bottom:.7em;align-items:stretch}
.col2{display:flex;flex-direction:column;gap:.7em}
.card{border:1.3px solid var(--ink);border-radius:.7em;padding:.5em .85em .6em;background:var(--card);break-inside:avoid}
.card h3.ch{font:700 .86em 'Atkinson Hyperlegible Next',sans-serif;letter-spacing:.17em;color:var(--brick);text-transform:uppercase;margin:0 0 .4em}
.card p{margin:.15em 0}
.card ul{margin:.1em 0 0;padding:0;list-style:none}
.card li{position:relative;padding-left:1.1em;margin:.18em 0;line-height:1.4}
.card li:before{content:"•";position:absolute;left:.15em}
.card.ob li:before{content:"";width:.85em;height:.85em;border:1.2px solid var(--ink);border-radius:.2em;background:#fff;top:.28em;left:0}
.card.ob li{padding-left:1.5em}
.c-amber{background:var(--s4)}.c-teal{background:var(--s2)}.c-peach{background:var(--s1)}.c-pink{background:var(--s3)}.c-white{background:var(--card)}
.sm{font-size:.82em;color:var(--mut)}
table.st{border-collapse:separate;border-spacing:0;width:100%;border:1.3px solid var(--ink);border-radius:.7em;overflow:hidden;margin-bottom:.7em;background:var(--card)}
table.st th{background:var(--ink);color:#fff;font:700 .72em 'Atkinson Hyperlegible Next',sans-serif;letter-spacing:.14em;text-align:left;padding:.3em .55em;text-transform:uppercase}
table.st td{padding:.32em .55em;vertical-align:top;border-top:1px solid #e0c8a0}
table.st tr:first-child td{border-top:0}
table.st td.s{font-weight:700;width:21%;font-family:'Atkinson Hyperlegible Next'}
table.st td.m{text-align:right;font-weight:700;width:7%;white-space:nowrap}
table.st ul{margin:0;padding:0;list-style:none}
table.st li{position:relative;padding-left:1em;margin:.12em 0;font-size:.92em;line-height:1.35}
table.st li:before{content:"•";position:absolute;left:.1em}
.sp b.q{display:block;font-size:1.02em;margin:.05em 0 .3em}
.sp .fr{color:var(--mut)}
.notes{min-height:6.2em}
.notes .ln{margin-top:.45em}
`;

function planHTML(L, ctx) {
  const { SY, tk, wk, unitTitle, plan, hw, cue, quick } = L;
  const l = L.lesson, no = L.id;
  const mins = minutes(l.stages, l.mins);
  const rows = l.stages.map((s, i) => `<tr><td class="s">${esc(STAGE[s.k] || s.k)}</td><td class="m">${mins[i]}'</td><td><ul>${bullets(s, SY, tk).map(x => `<li>${esc(x)}</li>`).join('')}</ul></td></tr>`).join('');
  const sp = SY.speak.lesson[l.id];
  const spk = sp ? `<div class="card sp c-teal"><h3 class="ch">Speaking task (solo or with the teacher)</h3><b class="q">${esc(sp.p)}</b><div class="fr">Starters: ${sp.f.map(esc).join(' · ')}</div><div style="margin-top:.2em"><i>Model: ${esc(sp.m)}</i></div></div>` : '';
  const cueBox = cue
    ? `<div class="card c-amber"><h3 class="ch">Cue-card conversation · Speak Studio › Cue cards</h3><p><b>${esc(cue.title)}</b> · ${esc(cue.lvl)} · ${cue.steps.length} steps · about ${cue.min} min</p><p class="sm" style="color:var(--ink)">${esc(cue.goal)} No recording: ${C.name} and the teacher each hold one card.</p></div>`
    : `<div class="card c-amber"><h3 class="ch">Speak Studio › Quick questions</h3><ul>${quick.map(q => `<li><b>${esc(q.q)}</b> <span class="sm" style="color:var(--ink)">Follow-up: ${esc(q.fu)}</span></li>`).join('')}</ul></div>`;
  const sub = l.focus.en;
  return `<div class="sheet">${header({ kind: 'Lesson plan', right: `Week ${wk} · Lesson ${no}`, rightSub: unitTitle })}
  <h1 class="t">${esc(l.title.en)}</h1><div class="sub">${esc(sub)}</div>
  <div class="chips"><span class="c1">Week ${wk} · ${esc(unitTitle)}</span><span class="c2">Lesson ${no}</span><span class="c3">${l.mins} minutes</span><span>${C.now} → ${C.goal}</span><span class="c4">Homework ${no}</span></div>
  <div class="grid2">
    <div class="col2"><div class="card ob c-amber"><h3 class="ch">Lesson objectives</h3><p>By the end ${C.name} can:</p><ul>${plan.obj.map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>
      <div class="card"><h3 class="ch">Key language</h3><ul>${plan.key.map(k => `<li>${esc(k)}</li>`).join('')}</ul></div></div>
    <div class="col2"><div class="card c-teal"><h3 class="ch">Think harder</h3><p>${esc(plan.think)}</p></div>
      <div class="card"><h3 class="ch">Materials</h3><ul><li>The app: Course › Week ${wk} › Lesson ${no}</li><li>Audio on, headphones, a microphone if possible</li><li>Translator and Phrasebook for support</li></ul></div></div>
  </div>
  <table class="st"><thead><tr><th>Stage</th><th style="text-align:right">Time</th><th>What happens in the app</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="grid2"><div class="card c-peach"><h3 class="ch">Support</h3><p>${esc(plan.support)}</p></div><div class="card c-teal"><h3 class="ch">Exit ticket</h3><p>${esc(plan.exit)}</p></div></div>
  <div class="grid2"><div class="card c-pink"><h3 class="ch">Stretch (${C.goal})</h3><p>${esc(plan.stretch)}</p></div><div class="card"><h3 class="ch">Homework</h3><p>Sheet ${no}: ${esc(hw.title)}</p><p class="sm">${esc(hw.sub)}</p></div></div>
  ${spk}<div style="height:.7em"></div>${cueBox}<div style="height:.7em"></div>
  <div class="card notes"><h3 class="ch">Notes after the lesson</h3><div class="ln"></div><div class="ln"></div></div>
  </div>`;
}

const wrap = (body, title) => docHTML(body, title).replace('</style>', PLAN_CSS + '</style>');
module.exports = { planHTML, wrap, minutes, STAGE };
