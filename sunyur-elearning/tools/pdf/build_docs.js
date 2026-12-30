/* Course map and objectives (Weeks 5-12) and the updated app guide (12 weeks). Output: work/pdf_out/pdf/plans/Course_Map_and_Objectives_Weeks_5-12.pdf, pdf/guide/Murphy_App_Guide.pdf */
const fs = require('fs'), path = require('path');
const { loadSY } = require('../load_content.js');
const { ROOT, esc, header, docHTML, teacherData } = require('./lib.js');
const { openRenderer } = require('./render.js');
const OUT = path.join(ROOT, 'work', 'pdf_out');

const BOOKS = { 5: 'Oxford Discover 1, Unit 4 · Great Writing 1, Unit 1', 6: 'Great Writing 1, Unit 1', 7: 'Oxford Discover 1, Units 5–6', 8: 'Great Writing 1, Unit 2', 9: 'Oxford Discover 1, Units 7–8', 10: 'Oxford Discover 1, Unit 9 · Great Writing 1, Unit 3', 11: 'Oxford Discover 1, Units 10–11 · Great Writing 1, Unit 4', 12: 'Oxford Discover 1, Unit 12 · Great Writing 1, Units 5–6' };

const DOC_CSS = `
.flow{font-size:9.6pt}
h1.t i{font-family:'Instrument Serif',serif;font-weight:400;color:var(--brick)}
.card{border:1.3px solid var(--ink);border-radius:.8em;padding:.5em .9em .65em;background:var(--card);break-inside:avoid}
.card h3.ch{font:700 .8em 'Atkinson Hyperlegible Next',sans-serif;letter-spacing:.17em;color:var(--brick);text-transform:uppercase;margin:0 0 .4em}
.c-amber{background:var(--s4)}.c-teal{background:var(--s2)}.c-peach{background:var(--s1)}
.chk{list-style:none;margin:.1em 0;padding:0}.chk li{position:relative;padding-left:1.55em;margin:.25em 0}
.chk li:before{content:"";position:absolute;left:0;top:.22em;width:.9em;height:.9em;border:1.2px solid var(--ink);border-radius:.22em;background:#fff}
.chk.plain li:before{content:"•";border:0;background:none;top:0;left:.3em;width:auto;height:auto}
h2.wk{font:800 1.45em 'Bricolage Grotesque',sans-serif;margin:1.05em 0 .15em;break-after:avoid}
.wkd{color:var(--mut);margin:0 0 .35em;break-after:avoid}.wkd b{color:var(--ink)}
table.om{width:100%;border-collapse:collapse;font-size:.93em;margin-bottom:.4em}
table.om th{background:var(--s4);text-align:left;padding:.32em .55em;border:1.1px solid var(--ink);font-weight:700}
table.om td{padding:.38em .55em;border:1.1px solid #d9b98a;vertical-align:top;background:var(--card)}
table.om tr{break-inside:avoid}
table.om td.l{width:9%}table.om td.l b{font-size:1.05em}table.om td.l small{display:block;color:var(--mut)}
table.om td.f{width:32%}table.om td.f small{display:block;color:var(--mut)}
table.om ul{margin:0;padding:0;list-style:none}table.om li{position:relative;padding-left:.95em;margin:.1em 0}table.om li:before{content:"•";position:absolute;left:.1em}
.sec2{font:800 1.3em 'Bricolage Grotesque',sans-serif;border-bottom:1.6px solid var(--ink);padding-bottom:.12em;margin:.9em 0 .45em;break-after:avoid}
.step{display:grid;grid-template-columns:2em 1fr;gap:.55em;margin:.55em 0;break-inside:avoid}
.step .n{width:1.7em;height:1.7em;border-radius:50%;background:var(--orange);border:1.2px solid var(--ink);display:grid;place-items:center;font:800 .85em 'Bricolage Grotesque'}
.step b{display:block}.step span.d{color:var(--mut)}
table.ft{width:100%;border-collapse:collapse;font-size:.95em}
table.ft td{padding:.32em .5em;border-bottom:1px solid #e0c8a0;vertical-align:top}table.ft td:first-child{width:24%;font-weight:700}
.tri3{display:grid;grid-template-columns:auto 1fr 1fr;gap:.2em 1em;align-items:start}
.qh{border:1.3px solid var(--ink);border-radius:.8em;background:var(--s2);padding:.45em .9em;display:grid;grid-template-columns:auto 1fr 1fr 1fr;gap:.2em 1.1em;align-items:center;font-size:.95em}
.qh b{color:var(--brick)}.qh .ar{direction:rtl;font-family:'DejaVu Sans',sans-serif}.qh .zh{font-family:'WenQuanYi Zen Hei','Noto Sans CJK SC',sans-serif}
.two{display:grid;grid-template-columns:1fr 1fr;gap:.8em;margin:.7em 0}
p{margin:.3em 0}
`;
const wrap = (body, title) => docHTML(body, title).replace('</style>', DOC_CSS + '</style>');

(async () => {
  const SY = loadSY(); const r = await openRenderer(); const meta = [];

  /* ── Course map and objectives, Weeks 5–12 ── */
  let sections = '';
  for (let wk = 5; wk <= 12; wk++) {
    const data = teacherData('u' + wk); const u = SY.units[wk - 1];
    sections += `<h2 class="wk">Week ${wk} · ${esc(u.title.en)}</h2><div class="wkd">${esc(u.tagline.en)} <b>Books:</b> ${esc(BOOKS[wk])}.</div>
    <table class="om"><thead><tr><th>Lesson</th><th>Focus</th><th>Objectives (Murphy can ...)</th></tr></thead><tbody>${data.map(d => { const l = u.lessons.find(x => x.id === d.lesson); return `<tr><td class="l"><b>${d.id}</b><small>${l.mins}'</small></td><td class="f"><b>${esc(l.title.en)}</b><small>${esc(l.focus.en)}</small></td><td><ul>${d.plan.obj.map(o => `<li>${esc(o)}</li>`).join('')}</ul></td></tr>`; }).join('')}</tbody></table>`;
  }
  const map = `<div class="flow">${header({ kind: 'Objectives', right: 'Weeks 5 to 12', rightSub: 'Colours to the final presentation' })}
   <h1 class="t">Course map and <i>objectives</i></h1><div class="sub">Weeks 5 to 12 · eight units · 40 lessons · A2 to B1 · for Murphy, graphic design</div>
   <div class="card c-amber"><h3 class="ch">What Murphy can do by the end of Week 12</h3><ul class="chk">
    <li>Describe colours, places, animals, seasons and numbers in clear sentences</li>
    <li>Write a clear paragraph with a title, a topic sentence, details and an ending</li>
    <li>Tell a story in the past with order words, and talk about plans and predictions</li>
    <li>Present his finished Tour Book in two to three minutes (final presentation)</li>
    <li>Use the translator and phrasebook to ask for help when he cannot explain</li></ul></div>
   ${sections}
   <div class="card c-teal" style="margin-top:.9em"><h3 class="ch">About the sources</h3><p>Weeks 5 to 12 follow the topics and skills of Oxford Discover 1 and Great Writing 1, in the order of the school syllabus. All texts, dialogues and exercises are original and written for an adult A2 to B1 learner; they are not copied from the books. Photographs are from Unsplash.</p></div></div>`;
  let f = 'pdf/plans/Course_Map_and_Objectives_Weeks_5-12.pdf';
  await r.pdf(wrap(map, 'Course map and objectives, Weeks 5-12'), path.join(OUT, f), { footer: 'Sunyur e-Learning · Course map and objectives · Weeks 5–12' });
  meta.push({ id: 'OBJ2', file: f });

  /* ── App guide, 12 weeks ── */
  const sp = SY.speak;
  const thinkN = SY.think.reduce((a, g) => a + g.items.length, 0);
  const guide = `<div class="flow">${header({ kind: 'App guide', right: 'Guide', rightSub: 'Weeks 1 to 12' })}
   <h1 class="t">Your English studio, explained</h1><div class="sub">App guide for Murphy · how everything works · 3 minutes to read</div>
   <div class="qh"><b>Quick help</b><span>Tap the magnifier at the top to translate any word.</span><span class="ar">اضغط على العدسة في الأعلى لترجمة أي كلمة.</span><span class="zh">点击顶部的放大镜，翻译任何单词。</span></div>
   <div class="sec2">Start here</div>
   <div class="step"><span class="n">1</span><div><b>Open the app and choose the welcome emblem</b><span class="d">It shows your name. You can change your name, the narrator voice (female or male) and light or dark mode in the sliders menu.</span></div></div>
   <div class="step"><span class="n">2</span><div><b>Pick your language and text size</b><span class="d">EN, ع and 中 change the menus. A− and A+ make the text smaller or bigger, from 90% to 170%.</span></div></div>
   <div class="step"><span class="n">3</span><div><b>Start with Week 1, Lesson 1.1</b><span class="d">The course has 12 weeks in three parts, with five lessons in each week. Each lesson has stages: Warm-up, Listen or Read, Grammar, Practice and Your turn. A bar shows how much is done, and the progress ring shows all twelve weeks.</span></div></div>
   <div class="sec2">Inside a lesson</div>
   <p><b>Hint first.</b> Every question has a Hint button. If your answer is wrong, you can try again. After one wrong try, Show answer appears. The answer is never shown up front, so your brain does the work first.</p>
   <p><b>Listen.</b> Press the speaker icons to hear words and sentences. The recordings are by a female and a male narrator. Choose the one you like.</p>
   <div class="sec2">Your Tour Book (Weeks 5 to 12)</div>
   <p>From Week 5, the last lesson of every week ends with one page of your Tour Book: a colour chart, a famous place, an animal booklet, a healthy-habits paragraph, a seasons journal, an infographic text, a story and, in Week 12, your final presentation. Write each page in its lesson. The Tour Book tile on the home page shows all eight pages, with a status for each (new, draft or done), and lets you copy the whole book or save it as a text file.</p>
   <div class="sec2">Tools at the top</div>
   <table class="ft"><tr><td>✓ Translator</td><td>Type English, Arabic or Chinese. You see all three languages, Chinese pinyin, a picture and a speaker button. Press / on the keyboard to open it. Words that are not in the list can be sent to Claude. Press Show big to show a word to someone.</td></tr>
   <tr><td>✓ Phrasebook</td><td>About ${Math.floor(SY.phrases.length / 10) * 10} phrases for "I do not understand", class, feelings, design studio talk, campus and meeting people. Tap a phrase and it opens in big letters in English, Arabic and Chinese.</td></tr></table>
   <div class="sec2">Speak Studio</div>
   <table class="ft"><tr><td>Shadow It</td><td>${sp.shadow.length} sentences. Listen, copy the rhythm, record, compare. A tip shows the stress and joined sounds.</td></tr>
   <tr><td>Role-play</td><td>${sp.roles.length} real situations. The app speaks first and you answer. Switch the help phrases off for a challenge.</td></tr>
   <tr><td>60-second Talks</td><td>${sp.talks.length} topics with sentence starters and key words. Aim for one minute.</td></tr>
   <tr><td>Picture Talk and Sound Lab</td><td>Describe ${sp.pics.length} photos; train tricky sounds, word pairs, -ed endings and tongue twisters.</td></tr>
   <tr><td>Cue Cards</td><td>${sp.cues.length} two-sided conversations about the course world (circus, design, colours, places, animals and the Tour Book), plus ${sp.cards.length} quick questions. Murphy holds one card and the teacher holds the other. Nothing is recorded.</td></tr></table>
   <p style="margin-top:.5em"><b>Record or cue cards?</b> At the top of Speak Studio, choose Record myself or Cue cards. In Record mode, when your browser allows it, the app listens and marks each word it heard; if not, it records you or just times you, and you rate yourself. In Cue-card mode the microphone is never switched on: you talk with your teacher, use the timer and rate yourself. The choice is remembered. Rescue phrases such as "Could you say that again?" are always one tap away.</p>
   <div class="sec2">Games and brain lab</div>
   <table class="ft"><tr><td>Think Lab</td><td>${thinkN} critical thinking questions: fact or opinion, strong or weak reasons, odd one out, decisions and open opinions.</td></tr>
   <tr><td>Argument Builder</td><td>Build a paragraph with a claim, reason, example and ending, then write your own.</td></tr>
   <tr><td>Design Detective</td><td>Find the language mistake hidden in a poster, menu or email.</td></tr>
   <tr><td>Word Pairs</td><td>Memory game with photos and words, with sound.</td></tr>
   <tr><td>60-second Sprint</td><td>Name pictures and clocks quickly.</td></tr>
   <tr><td>Brawl Bits</td><td>The arcade game. One free match. It locks until all five Unit 1 lessons are complete, then stays open.</td></tr></table>
   <div class="sec2">Check your level</div>
   <p>The Assessment takes 15 minutes: vocabulary, grammar, reading, listening and writing. It gives a level from Pre-A2 to B1+ and shows which skill to practise next. Take it at the start of Week 1, again after Week 4, and once more at the end of Week 12 to see how far you have come.</p>
   <div class="sec2">Downloads</div>
   <p>The Downloads page has this guide, the course maps with objectives (Weeks 1 to 4 and Weeks 5 to 12), the lesson plans for all 60 lessons, a homework sheet for every lesson (60 sheets) with packs for printing, the speaking packs and the cue cards. Homework sheets have lines for writing, so print on A4 single-sided or copy into a notebook.</p>
   <div class="two"><div class="card c-amber"><h3 class="ch">A good week</h3><ul class="chk plain"><li>Five lessons of 50 to 60 minutes: three in class time and two on your own.</li><li>One homework sheet after each lesson.</li><li>One game session when you want a break (they count as practice).</li><li>Ask for help at any time. "Can you say it again?" and "I do not understand" are strong sentences.</li></ul></div>
   <div class="card c-teal"><h3 class="ch">For the teacher</h3><ul class="chk plain"><li>Progress, scores, answers and Tour Book pages are saved in the browser on the device Murphy uses. Reset all progress is on the Me page.</li><li>No sound? Tap any speaker once first (browsers need a tap), then check the volume.</li><li>The translator works offline for its word list. Claude translation needs the viewer to allow it once.</li><li>Lesson plans give timings, objectives, exit tickets, support and stretch ideas for all 60 lessons.</li></ul></div></div></div>`;
  f = 'pdf/guide/Murphy_App_Guide.pdf';
  await r.pdf(wrap(guide, 'App guide'), path.join(OUT, f), { footer: 'Sunyur e-Learning · App guide · Murphy' });
  meta.push({ id: 'GUIDE', file: f });
  fs.writeFileSync(path.join(OUT, 'meta_docs.json'), JSON.stringify(meta, null, 1));
  await r.close();
  for (const m of meta) console.log(m.file, require('child_process').execSync(`pdfinfo "${path.join(OUT, m.file)}" | awk '/Pages/{print $2}'`).toString().trim());
})();
