/* Cue-card pages: Murphy's card, teacher's script, intro + tracker, quick questions. Same look as the Week 1-4 cue-card PDFs. */
const { esc, header, docHTML } = require('./lib.js');

const LVL = { 1: 'A2', 2: 'A2+', 3: 'B1' };
const TAG = { circus: 'Circus', design: 'Design', mix: 'Circus + design' };
const lessonNo = u => { const m = /^u(\d+)l(\d)$/.exec(u); return m ? `${m[1]}.${m[2]}` : u; };

const CUE_CSS = `
.pills{display:flex;flex-wrap:wrap;gap:.35em .4em;margin:.2em 0 .3em}
.pill{border:1.2px solid var(--ink);border-radius:99px;padding:.08em .65em;font-weight:700;font-size:.86em;background:#fff}
.kw{border:1.2px solid var(--ink);border-radius:99px;padding:.08em .65em;font-weight:700;font-size:.86em;background:var(--s2)}
.card{border:1.3px solid var(--ink);border-radius:.8em;padding:.5em .85em .65em;background:var(--card);box-shadow:0 .14em 0 var(--ink)}
.card h3.ch{font:700 .78em 'Atkinson Hyperlegible Next',sans-serif;letter-spacing:.17em;color:var(--brick);text-transform:uppercase;margin:0 0 .35em}
.card h4.ch2{font:700 .72em 'Atkinson Hyperlegible Next',sans-serif;letter-spacing:.14em;color:var(--mut);text-transform:uppercase;margin:.55em 0 .25em}
.c-amber{background:var(--s4)}.c-teal{background:var(--s2)}.c-peach{background:var(--s1)}
.big{font:800 1.45em/1.15 'Bricolage Grotesque',sans-serif;margin:.05em 0 .25em}
.two{display:grid;grid-template-columns:1fr 1fr;gap:.8em;margin:.7em 0}
table.kv{border-collapse:collapse;width:100%;background:#fff;border:1.1px solid var(--ink);font-size:.92em}
table.kv td{padding:.28em .55em;border-top:1px solid #e0c08a;vertical-align:top}
table.kv tr:first-child td{border-top:0}
table.kv td:first-child{font-weight:700;width:34%}
.chk{list-style:none;margin:.1em 0;padding:0}
.chk li{position:relative;padding-left:1.55em;margin:.22em 0}
.chk li:before{content:"";position:absolute;left:0;top:.22em;width:.9em;height:.9em;border:1.2px solid var(--ink);border-radius:.22em;background:#fff}
.chk.plain li:before{content:"•";border:0;background:none;top:0;left:.3em;width:auto;height:auto}
h2.sec{font:800 1.5em 'Bricolage Grotesque',sans-serif;border-bottom:1.6px solid var(--ink);padding-bottom:.15em;margin:.9em 0 .5em}
.cue{display:grid;grid-template-columns:2em 1fr;gap:.1em .55em;margin:.5em 0}
.cue .n,.stp .n{width:1.7em;height:1.7em;border-radius:50%;background:var(--orange);border:1.2px solid var(--ink);display:grid;place-items:center;font:800 .85em 'Bricolage Grotesque'}
.cue b{font-size:1.02em}
.stp{display:grid;grid-template-columns:2em 1fr;gap:.1em .55em;margin:.55em 0}
.stp .tl{font:italic 400 1.12em/1.3 'Instrument Serif',serif}
.stp .mc{font-size:.8em;margin:.1em 0 .3em;color:var(--mut)}.stp .mc b{color:var(--ink)}
.tri{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.45em}
.tri div{border:1.2px solid var(--ink);border-radius:.5em;background:var(--card);padding:.25em .5em .35em;font-size:.82em;line-height:1.35}
.tri div b{display:block;font:700 .78em 'Atkinson Hyperlegible Next';letter-spacing:.14em;color:var(--brick);text-transform:uppercase}
.model{background:var(--s4);border-radius:.4em;padding:.2em .55em;margin-top:.3em;font-size:.84em}.model b{color:var(--brick)}
.cando b.q{font-weight:700}
.bx{display:inline-block;width:.95em;height:.95em;border:1.2px solid var(--ink);border-radius:.22em;vertical-align:-.12em;margin:0 .2em 0 .7em;background:#fff}
table.trk{width:100%;border-collapse:collapse;font-size:.92em}
table.trk th{font:700 .8em 'Atkinson Hyperlegible Next';text-align:left;padding:.35em .5em;border-bottom:1.6px solid var(--ink);background:var(--card)}
table.trk td{padding:.38em .5em;border-bottom:1px solid #e0c8a0;vertical-align:top}
table.trk td small{display:block;color:var(--mut);font-size:.82em}
.qn{display:grid;grid-template-columns:2.2em 1fr;margin:.35em 0}
.qn .k{font-weight:700;color:var(--mut)}
.qn small{display:block;color:var(--mut)}
.band2{font:800 .86em 'Atkinson Hyperlegible Next';letter-spacing:.16em;text-transform:uppercase;color:var(--brick);margin:1em 0 .3em;border-bottom:1.2px solid var(--line);padding-bottom:.2em}
`;

const chip = (cls, items) => `<div class="pills">${items.map(x => `<span class="${cls}">${esc(x)}</span>`).join('')}</div>`;
const chips = (c, unit, wk, mode) => `<div class="chips"><span class="c1">Week ${wk} · ${esc(unit)}</span><span class="c2">Lesson ${lessonNo(c.u)}</span><span class="c3">${LVL[c.lvl]}</span><span>${c.steps.length} steps · ${c.min} min</span><span class="c4">${TAG[c.tag] || c.tag}</span></div>`;

function kvCard(t, rows, list) {
  if (rows.length && Array.isArray(rows[0])) return `<h3 class="ch">${esc(t)}</h3><table class="kv">${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>`;
  return `<h3 class="ch">${esc(t)}</h3><ul class="chk ${list || ''}">${rows.map(r => `<li>${esc(r)}</li>`).join('')}</ul>`;
}

function cardHTML(c, unit) {
  return `<div class="sheet">${header({ kind: 'Cue card', right: `Murphy's card · Week ${c.wk}`, rightSub: `Lesson ${lessonNo(c.u)} · ${LVL[c.lvl]}` })}
  <h1 class="t">${esc(c.title)}</h1><div class="sub" style="font-size:1em;color:var(--ink)">${esc(c.scene)}</div>${chips(c, unit, c.wk)}
  <div class="card c-amber"><h3 class="ch">Murphy's card · keep it private</h3><div class="big">${esc(c.mrole)}</div><div><b>Goal:</b> ${esc(c.goal)}</div></div>
  <div class="two"><div class="card">${kvCard(c.mf.t, c.mf.rows)}</div><div class="card"><h3 class="ch">Useful language</h3>${chip('pill', c.lang)}<h4 class="ch2">Key words</h4>${chip('kw', c.words)}</div></div>
  <h2 class="sec">Your cues</h2>
  ${c.steps.map((s, i) => `<div class="cue"><span class="n">${i + 1}</span><div><b>${esc(s.c)}</b>${chip('pill', s.f)}</div></div>`).join('')}
  <div class="card c-peach cando" style="margin-top:.8em"><h3 class="ch">Can-do</h3><div>${esc(c.can)}</div><div style="display:flex;justify-content:space-between;margin-top:.4em"><span><b class="q">How did it go?</b><span class="bx"></span>Again<span class="bx"></span>Good<span class="bx"></span>Great</span><span>Date: _______</span></div></div>
  </div>`;
}

function scriptHTML(c, unit) {
  const tf = c.tf;
  return `<div class="sheet">${header({ kind: 'Cue card', right: `Teacher's card · Week ${c.wk}`, rightSub: `Lesson ${lessonNo(c.u)} · ${LVL[c.lvl]}` })}
  <h1 class="t" style="font-size:2.2em">${esc(c.title)}</h1><div class="sub" style="font-size:.95em;color:var(--ink)">${esc(c.scene)}</div>${chips(c, unit, c.wk)}
  <div class="two" style="margin:.5em 0"><div class="card c-teal"><h3 class="ch">Teacher's card</h3><div class="big" style="font-size:1.25em">${esc(c.trole)}</div>${kvCard(tf.t, tf.rows).replace('<h3 class="ch">', '<h4 class="ch2" style="color:var(--ink)">').replace('</h3>', '</h4>')}</div>
    <div class="card c-amber"><h3 class="ch">Murphy's goal</h3><div>${esc(c.goal)}</div><h4 class="ch2" style="color:var(--ink)">Language to listen for</h4>${chip('pill', c.lang)}<h4 class="ch2" style="color:var(--ink)">Key words</h4>${chip('kw', c.words)}</div></div>
  <h2 class="sec" style="margin-top:.5em">The conversation, step by step</h2>
  ${c.steps.map((s, i) => `<div class="stp"><span class="n">${i + 1}</span><div><div class="tl">${esc(s.s)}</div><div class="mc"><b>Murphy's cue:</b> ${esc(s.c)}</div><div class="tri"><div><b>Listen for</b>${esc(s.l)}</div><div><b>If stuck</b>${esc(s.h)}</div><div><b>Push further</b>${esc(s.x)}</div></div><div class="model"><b>Model answer</b> ${esc(s.m)}</div></div></div>`).join('')}
  <div class="two" style="margin-top:.6em"><div class="card c-peach"><h3 class="ch">Go further</h3><div>${esc(c.ext)}</div></div><div class="card"><h3 class="ch">Notes</h3><div class="ln"></div><div class="ln"></div></div></div>
  </div>`;
}

function introHTML(cues, wkRange, nQuick) {
  const rows = cues.map((c, i) => `<tr><td>${i + 1}</td><td><b>${esc(c.title)}</b><small>Week ${c.wk} · ${esc(TAG[c.tag])} · ${c.steps.length} steps</small></td><td>${lessonNo(c.u)}</td><td>${LVL[c.lvl]}</td><td></td><td></td></tr>`).join('');
  return `<div class="flow">${header({ kind: 'Cue cards', right: 'Teacher scripts', rightSub: wkRange })}
  <h1 class="t">Cue cards: <i>teacher's scripts</i></h1><div class="sub">${cues.length} two-sided conversations and ${nQuick} quick questions · Speak Studio, Cue-card mode · nothing is recorded</div>
  <div class="card c-amber"><h3 class="ch">How to run a cue-card conversation</h3><ul class="chk">
   <li>Sit face to face. Murphy reads only Murphy's card and the teacher reads only the teacher's card, so each of you knows something the other does not.</li>
   <li>Go one step at a time. Murphy's cue starts each step. The teacher says the line and listens for the key words.</li>
   <li>Wait. A few seconds of silence is thinking time, not failure. Use "If stuck" only after the pause.</li>
   <li>Do not correct every mistake. Note one or two, then say the correct sentence naturally and move on.</li>
   <li>Finish with "Go further", then rate the talk. Do each one twice: the second time is easier and better.</li></ul></div>
  <div class="card c-teal" style="margin-top:.7em"><h3 class="ch">In the app and on paper</h3><ul class="chk plain">
   <li>App: Speak › Cue cards. Choose Cue cards at the top of Speak Studio and every speaking activity works without a microphone. The Cue Cards page shows both cards, the steps, a timer and the teacher's notes.</li>
   <li>Paper: print Murphy's cards (one page each) for Murphy, and keep these scripts. Each conversation also appears in its lesson plan.</li>
   <li>Levels: ★ A2, ★★ A2+, ★★★ B1. Start with the first conversation of the week and finish with the B1 ones.</li></ul></div>
  <h2 class="sec">Conversation tracker</h2>
  <table class="trk"><thead><tr><th>#</th><th>Conversation</th><th>Lesson</th><th>Level</th><th style="width:12%">Date</th><th style="width:16%">Again · Good · Great</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function quickHTML(cards, wkTitle, nQuick) {
  const wks = [...new Set(cards.map(c => c.cat))];
  let n = 0;
  return `<div class="flow">${header({ kind: 'Quick questions', right: 'Cue cards', rightSub: 'Weeks 5 to 12' })}
  <h1 class="t">Quick questions</h1><div class="sub">${nQuick} short cards · the teacher asks, Murphy answers, then the follow-up · Murphy may pass any card</div>
  ${wks.map(cat => `<div class="band2">${esc(wkTitle(cat))}</div>${cards.filter(c => c.cat === cat).map((c, i) => `<div class="qn"><span class="k">${i + 1}</span><div><b>${esc(c.q)}</b><small>Follow-up: ${esc(c.fu)}</small></div></div>`).join('')}`).join('')}</div>`;
}

const wrapCue = body => (title => docHTML(body, title).replace('</style>', CUE_CSS + '.flow{font-size:9.6pt}.flow .chips{margin-bottom:.6em}</style>'));
module.exports = { cardHTML, scriptHTML, introHTML, quickHTML, CUE_CSS, lessonNo, LVL, TAG };
