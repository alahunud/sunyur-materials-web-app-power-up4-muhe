/* Speaking documents: the student's cue cards (a page each), teacher scripts, speaking pack. Output into work/pdf_out/pdf/speak + meta_speak.json */
const fs = require('fs'), path = require('path');
const { SY, C, sheets: wks, span, word } = require('../course.js');
const { ROOT, esc, header, docHTML } = require('./lib.js');
const { openRenderer } = require('./render.js');
const { cardHTML, scriptHTML, introHTML, quickHTML, CUE_CSS, lessonNo } = require('./cues.js');
const OUT = path.join(ROOT, 'work', 'pdf_out');
const FLOWCSS = '.flow{font-size:9.6pt;break-after:page}.flow:last-child{break-after:auto}.flow .chips{margin-bottom:.6em}';
const wrapAll = (body, title) => docHTML(body, title).replace('</style>', CUE_CSS + FLOWCSS + '</style>');

(async () => {
  const unitOf = wk => SY.units[wk - 1].title.en;
  const cues = SY.speak.cues.filter(c => wks.includes(c.wk)).sort((a, b) => a.wk - b.wk || a.u.localeCompare(b.u));
  const cards = SY.speak.cards.filter(c => /^w(\d+)$/.test(c.cat) && wks.includes(+c.cat.slice(1)));
  const wkTitle = cat => { const w = +cat.slice(1); return `Week ${w} · ${unitOf(w)}`; };
  const r = await openRenderer(); const meta = [], weeks = span('-').replace(' ', '_');

  // 1. the student's cards
  let f = `pdf/speak/${C.file}_Cue_Cards_${weeks}_${C.file}s_Cards.pdf`;
  let fit = await r.pdf(wrapAll(cues.map(c => cardHTML(c, unitOf(c.wk))).join(''), `Cue cards: ${C.name}'s cards, ${span('-')}`), path.join(OUT, f), { footer: `Sunyur e-Learning · Cue cards · ${C.name}'s cards · ${span('–')}`, maxZoom: 1.0 });
  console.log('cards z', fit.map(x => x.z).join(' '));
  meta.push({ id: 'CUEM2', file: f, kind: 'cards' });

  // 2. Teacher scripts: intro + tracker, the scripts (one page each), quick questions
  f = `pdf/speak/${C.file}_Cue_Cards_${weeks}_Teacher_Scripts.pdf`;
  const body = introHTML(cues, span(), cards.length) + '<div style="break-after:page"></div>'.slice(0, 0) + cues.map(c => scriptHTML(c, unitOf(c.wk))).join('') + quickHTML(cards, wkTitle, cards.length);
  fit = await r.pdf(wrapAll(body, `Cue cards: teacher's scripts, ${span('-')}`), path.join(OUT, f), { footer: `Sunyur e-Learning · Cue cards · Teacher scripts · ${span('–')}`, maxZoom: 1.0 });
  console.log('scripts z', fit.map(x => x.z).join(' '));
  meta.push({ id: 'CUET2', file: f, kind: 'scripts' });

  // 3. Speaking pack
  const talks = SY.speak.talks.filter(t => wks.includes(t.wk));
  const plan = wks.map(w => `<tr><td><b>Week ${w}</b><small>${esc(unitOf(w))}</small></td><td>${SY.speak.shadow.filter(s => s.wk === w).map(s => esc(s.t)).join('<br>')}</td><td>${SY.speak.roles.filter(x => x.wk === w).map(x => esc(x.title)).join('<br>')}</td><td>${talks.filter(t => t.wk === w).map(t => esc(t.title)).join('<br>')}</td></tr>`).join('');
  const lines = wks.map(w => SY.speak.shadow.filter(s => s.wk === w).length), same = lines.every(n => n === lines[0]);
  const talkRows = talks.map(t => `<tr><td><b>${esc(t.title)}</b><small>Week ${t.wk}</small></td><td>${t.f.map(esc).join('<br>')}</td><td>${t.w.map(esc).join(', ')}</td></tr>`).join('');
  const SPCSS = `.pk h2.sec{margin-top:1em}table.pl{border-collapse:collapse;width:100%;font-size:.92em;margin:.3em 0}table.pl th{background:var(--s4);text-align:left;padding:.3em .5em;border:1.1px solid var(--ink);font-weight:700}table.pl td{padding:.3em .5em;border:1.1px solid #d9b98a;vertical-align:top;background:var(--card)}table.pl small{display:block;color:var(--mut)}.pk .card{break-inside:avoid}.pk table{break-inside:auto}.pk tr{break-inside:avoid}.logrow td{height:2.2em}`;
  const rescue = (SY.speak.rescue || []).map(x => `<li>${esc(typeof x === 'string' ? x : (x.t || x.en || x.p))}</li>`).join('');
  const pack = `<div class="flow pk">${header({ kind: 'Speaking pack', right: 'Speak Studio', rightSub: span() })}
   <h1 class="t">Speaking pack</h1><div class="sub">Speak Studio on paper · ${word(wks.length)}${wks[0] > 1 ? ' more' : ''} week${wks.length > 1 ? 's' : ''} of Shadow It, role-plays, 60-second talks, quick questions and a log</div>
   <div class="two"><div class="card c-amber"><h3 class="ch">How to use this pack</h3><ul class="chk plain"><li>Climb the ladder: copy a sentence, answer in a role-play, describe a picture, then talk for one minute.</li><li>Practise a little every day: five minutes is better than one long session.</li><li>Quiet is fine. Start by whispering, then speak louder. Record yourself and listen back, or switch to Cue cards.</li><li>Use a rescue phrase whenever you are stuck. It counts as good English.</li></ul></div>
   <div class="card c-teal"><h3 class="ch">Rescue phrases</h3><ul class="chk plain">${rescue}</ul></div></div>
   <h2 class="sec">${word(wks.length)[0].toUpperCase() + word(wks.length).slice(1)}-week speaking plan</h2>
   <table class="pl"><thead><tr><th style="width:14%">Week</th><th>Shadow It (${same ? lines[0] + ' lines' : 'the lines of the week'})</th><th style="width:22%">Role-play</th><th style="width:24%">60-second talks</th></tr></thead><tbody>${plan}</tbody></table>
   <h2 class="sec">60-second talk cards</h2>
   <table class="pl"><thead><tr><th style="width:26%">Topic</th><th>Sentence starters</th><th style="width:26%">Key words</th></tr></thead><tbody>${talkRows}</tbody></table>
   ${quickHTML(cards, wkTitle, cards.length).replace(/^<div class="flow">.*?<div class="sub">.*?<\/div>/s, '<h2 class="sec">Quick question cards</h2><div class="sub">The teacher asks the question. ' + C.name + ' answers, then the teacher tries the follow-up. ' + C.name + ' may pass any card. No recording is needed: switch Speak Studio to Cue cards.</div>').replace(/<\/div>$/, '')}
   <h2 class="sec">Speaking self-check</h2>
   <table class="pl"><thead><tr><th>Score 1 to 4</th><th style="width:14%">Talk 1</th><th style="width:14%">Talk 2</th><th style="width:14%">Talk 3</th></tr></thead><tbody>${['Clear: people can understand my words', 'Fluent: I keep going without long stops', 'Accurate: my verbs and times are mostly correct', 'Rich: I use new words from this week', 'Confident: I speak with a strong, calm voice'].map(x => `<tr class="logrow"><td>${x}</td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>
   <h2 class="sec">Weekly speaking log</h2>
   <table class="pl"><thead><tr><th style="width:14%">Week</th><th>What I practised</th><th style="width:12%">Minutes</th><th style="width:30%">One goal for next week</th></tr></thead><tbody>${wks.map(w => `<tr class="logrow"><td><b>Week ${w}</b></td><td></td><td></td><td></td></tr>`).join('')}</tbody></table></div>`;
  f = `pdf/speak/${C.file}_Speaking_Pack_${weeks}.pdf`;
  await r.pdf(wrapAll(pack, `Speaking pack ${span('-')}`).replace('</style>', SPCSS + '</style>'), path.join(OUT, f), { footer: `Sunyur e-Learning · Speaking pack · ${span('–')}`, maxZoom: 1.0 });
  meta.push({ id: 'SPEAK2', file: f, kind: 'pack' });
  fs.writeFileSync(path.join(OUT, 'meta_speak.json'), JSON.stringify(meta, null, 1));
  await r.close();
  for (const m of meta) console.log(m.file, require('child_process').execSync(`pdfinfo "${path.join(OUT, m.file)}" | awk '/Pages/{print $2}'`).toString().trim());
})();
