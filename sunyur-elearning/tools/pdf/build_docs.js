/* The course map with the objectives, and the app guide. Output: work/pdf_out/pdf/plans/Course_Map_and_Objectives_….pdf, pdf/guide/…_App_Guide.pdf
   The numbers are counted from the course. The words that belong to one course are in SY.course (see tools/course.js). */
const fs = require('fs'), path = require('path');
const { SY, C, last, lessons, pages, sheets, span, word, s, each } = require('../course.js');
const { ROOT, esc, header, docHTML } = require('./lib.js');
const { openRenderer } = require('./render.js');
const ar = !C.langs || C.langs.includes('ar'), zh = !C.langs || C.langs.includes('zh'); // the help languages
const OUT = path.join(ROOT, 'work', 'pdf_out');

const G = C.guide, MAP = `pdf/plans/Course_Map_and_Objectives_${span('-').replace(' ', '_')}.pdf`, GUIDE = `pdf/guide/${C.file}_App_Guide.pdf`;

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
  const r = await openRenderer(); const meta = [];

  /* ── Course map and objectives ── */
  let sections = '';
  const inMap = lessons.filter(x => sheets.includes(x.w)).length, one = sheets.length === 1;
  for (const wk of sheets) {
    const data = require(`./data/u${wk}.js`); const u = SY.units[wk - 1];
    sections += `<h2 class="wk">Week ${wk} · ${esc(u.title.en)}</h2><div class="wkd">${esc(u.tagline.en)}${(C.books || {})[wk] ? ` <b>Books:</b> ${esc(C.books[wk])}.` : ''}</div>
    <table class="om"><thead><tr><th>Lesson</th><th>Focus</th><th>Objectives (${C.name} can ...)</th></tr></thead><tbody>${data.map(d => { const l = u.lessons.find(x => x.id === d.lesson); return `<tr><td class="l"><b>${d.id}</b><small>${l.mins}'</small></td><td class="f"><b>${esc(l.title.en)}</b><small>${esc(l.focus.en)}</small></td><td><ul>${d.plan.obj.map(o => `<li>${esc(o)}</li>`).join('')}</ul></td></tr>`; }).join('')}</tbody></table>`;
  }
  const map = `<div class="flow">${header({ kind: 'Objectives', right: span(), rightSub: C.map.line })}
   <h1 class="t">Course map and <i>objectives</i></h1><div class="sub">${span()} · ${word(sheets.length)} unit${s(sheets.length)} · ${inMap} lessons · ${C.now} to ${C.goal} · for ${C.name}${C.map.who ? ', ' + esc(C.map.who) : ''}</div>
   <div class="card c-amber"><h3 class="ch">What ${C.name} can do by the end of Week ${last}</h3><ul class="chk">
${C.map.can.map(x => `    <li>${esc(x)}</li>`).join('\n')}</ul></div>
   ${sections}
   <div class="card c-teal" style="margin-top:.9em"><h3 class="ch">About the sources</h3><p>${esc(C.map.sources)}</p></div></div>`;
  let f = MAP;
  await r.pdf(wrap(map, `Course map and objectives, ${span('-')}`), path.join(OUT, f), { footer: `Sunyur e-Learning · Course map and objectives · ${span('–')}` });
  meta.push({ id: 'OBJ2', file: f });

  /* ── App guide ── */
  const sp = SY.speak, all = Array.from({ length: last }, (_, i) => i + 1), parts = C.parts.length, p1 = pages[0].w, ring = `${word(last)} weeks`;
  const thinkN = SY.think.reduce((a, g) => a + g.items.length, 0);
  const guide = `<div class="flow">${header({ kind: 'App guide', right: 'Guide', rightSub: span(' to ', all) })}
   <h1 class="t">Your English studio, explained</h1><div class="sub">App guide for ${C.name} · how everything works · 3 minutes to read</div>
   <div class="qh"><b>Quick help</b><span>Tap the magnifier at the top to translate any word.</span>${ar ? '<span class="ar">اضغط على العدسة في الأعلى لترجمة أي كلمة.</span>' : ''}${zh ? '<span class="zh">点击顶部的放大镜，翻译任何单词。</span>' : ''}</div>
   <div class="sec2">Start here</div>
   <div class="step"><span class="n">1</span><div><b>Open the app and choose the welcome emblem</b><span class="d">It shows your name. You can change your name, the narrator voice (female or male) and light or dark mode in the sliders menu.</span></div></div>
   <div class="step"><span class="n">2</span><div><b>Pick your language and text size</b><span class="d">${ar && zh ? 'EN, ع and 中 change the menus. ' : ar ? 'EN and ع change the menus. ' : zh ? 'EN and 中 change the menus. ' : ''}A− and A+ make the text smaller or bigger, from 90% to 170%.</span></div></div>
   <div class="step"><span class="n">3</span><div><b>Start with Week 1, Lesson 1.1</b><span class="d">The course has ${last} week${s(last)}${parts > 1 ? ` in ${word(parts)} parts` : ''}, with ${each} lessons in each week. Each lesson has stages: Warm-up, Listen or Read, Grammar, Practice and Your turn. A bar shows how much is done, and the progress ring shows ${last > 1 ? `all ${ring}` : 'the whole course'}.</span></div></div>
   <div class="sec2">Inside a lesson</div>
   <p><b>Hint first.</b> Every question has a Hint button. If your answer is wrong, you can try again. After one wrong try, Show answer appears. The answer is never shown up front, so your brain does the work first.</p>
   <p><b>Listen.</b> Press the speaker icons to hear words and sentences. The recordings are by a female and a male narrator. Choose the one you like.</p>
   <div class="sec2">Your ${C.book} (${span(' to ', pages.map(x => x.w))})</div>
   <p>From Week ${p1}, the last lesson of every week ends with one page of your ${C.book}: ${esc(G.pages)}. Write each page in its lesson. The ${C.book} tile on the home page shows ${pages.length > 1 ? `all ${word(pages.length)} pages` : 'the page'}, with a status for each (new, draft or done), and lets you copy the whole book or save it as a text file.</p>
   <div class="sec2">Tools at the top</div>
   <table class="ft"><tr><td>✓ Translator</td><td>${ar && zh ? 'Type English, Arabic or Chinese. You see all three languages, Chinese pinyin, a picture and a speaker button.' : ar ? 'Type English or Arabic. You see both languages, a picture and a speaker button.' : zh ? 'Type English or Chinese. You see both languages, pinyin, a picture and a speaker button.' : 'Type an English word. You see its meaning, a picture and a speaker button.'} Press / on the keyboard to open it. Words that are not in the list can be sent to Claude. Press Show big to show a word to someone.</td></tr>
   <tr><td>✓ Phrasebook</td><td>About ${Math.floor(SY.phrases.length / 10) * 10} phrases for "I do not understand", ${esc(G.phrases)}. Tap a phrase and it opens in big letters${ar && zh ? ' in English, Arabic and Chinese' : ar ? ' in English and Arabic' : zh ? ' in English and Chinese' : ''}.</td></tr></table>
   <div class="sec2">Speak Studio</div>
   <table class="ft"><tr><td>Shadow It</td><td>${sp.shadow.length} sentences. Listen, copy the rhythm, record, compare. A tip shows the stress and joined sounds.</td></tr>
   <tr><td>Role-play</td><td>${sp.roles.length} real situation${s(sp.roles.length)}. The app speaks first and you answer. Switch the help phrases off for a challenge.</td></tr>
   <tr><td>60-second Talks</td><td>${sp.talks.length} topics with sentence starters and key words. Aim for one minute.</td></tr>
   <tr><td>Picture Talk and Sound Lab</td><td>Describe ${sp.pics.length} photos; train tricky sounds, word pairs, -ed endings and tongue twisters.</td></tr>
   <tr><td>Cue Cards</td><td>${sp.cues.length} two-sided conversations about the course world (${esc(G.world)}), plus ${sp.cards.length} quick questions. ${C.name} holds one card and the teacher holds the other. Nothing is recorded.</td></tr></table>
   <p style="margin-top:.5em"><b>Record or cue cards?</b> At the top of Speak Studio, choose Record myself or Cue cards. In Record mode, when your browser allows it, the app listens and marks each word it heard; if not, it records you or just times you, and you rate yourself. In Cue-card mode the microphone is never switched on: you talk with your teacher, use the timer and rate yourself. The choice is remembered. Rescue phrases such as "Could you say that again?" are always one tap away.</p>
   <div class="sec2">Games and brain lab</div>
   <table class="ft"><tr><td>Think Lab</td><td>${thinkN} critical thinking questions: fact or opinion, strong or weak reasons, odd one out, decisions and open opinions.</td></tr>
   <tr><td>Argument Builder</td><td>Build a paragraph with a claim, reason, example and ending, then write your own.</td></tr>
   <tr><td>${esc(G.detective)}</td><td>Find the language mistake hidden in a poster, menu or email.</td></tr>
   <tr><td>Word Pairs</td><td>Memory game with photos and words, with sound.</td></tr>
   <tr><td>60-second Sprint</td><td>Name pictures and clocks quickly.</td></tr>
   <tr><td>Brawl Bits</td><td>The arcade game. One free match. It locks until all ${word(SY.units[0].lessons.length)} Unit 1 lessons are complete, then stays open.</td></tr></table>
   <div class="sec2">Check your level</div>
   <p>The Assessment takes 15 minutes: vocabulary, grammar, reading, listening and writing. It gives a level from ${SY.test.bands[0].label} to ${SY.test.bands[SY.test.bands.length - 1].label} and shows which skill to practise next. Take it at the start of Week 1${last > 7 ? ', again after Week 4,' : ''} and once more at the end of Week ${last} to see how far you have come.</p>
   <div class="sec2">Downloads</div>
   <p>The Downloads page has this guide, ${sheets[0] > 1 ? `the course maps with objectives (${span(' to ', all.slice(0, sheets[0] - 1))} and ${span()})` : 'the course map with objectives'}, the lesson plans for all ${lessons.length} lessons, a homework sheet for every lesson (${lessons.length} sheets) with ${sheets[0] > 1 ? 'packs' : 'a pack'} for printing, the speaking packs and the cue cards. Homework sheets have lines for writing, so print on A4 single-sided or copy into a notebook.</p>
   <div class="two"><div class="card c-amber"><h3 class="ch">A good week</h3><ul class="chk plain"><li>${esc(G.week)}</li><li>One homework sheet after each lesson.</li><li>One game session when you want a break (they count as practice).</li><li>Ask for help at any time. "Can you say it again?" and "I do not understand" are strong sentences.</li></ul></div>
   <div class="card c-teal"><h3 class="ch">For the teacher</h3><ul class="chk plain"><li>Progress, scores, answers and ${C.book} pages are saved in the browser on the device ${C.name} uses. Reset all progress is on the Me page.</li><li>No sound? Tap any speaker once first (browsers need a tap), then check the volume.</li><li>The translator works offline for its word list. Claude translation needs the viewer to allow it once.</li><li>Lesson plans give timings, objectives, exit tickets, support and stretch ideas for all ${lessons.length} lessons.</li></ul></div></div></div>`;
  f = GUIDE;
  await r.pdf(wrap(guide, 'App guide'), path.join(OUT, f), { footer: `Sunyur e-Learning · App guide · ${C.name}` });
  meta.push({ id: 'GUIDE', file: f });
  fs.writeFileSync(path.join(OUT, 'meta_docs.json'), JSON.stringify(meta, null, 1));
  await r.close();
  for (const m of meta) console.log(m.file, require('child_process').execSync(`pdfinfo "${path.join(OUT, m.file)}" | awk '/Pages/{print $2}'`).toString().trim());
})();
