/* "Feelings in colour": vocabulary + pronunciation homework for Murphy. 40 advanced emotion words as little cards:
   word, sound guide (stress in capitals) + IPA, meaning, a line for his own words, two ticks ("I know it", "I can say it")
   and three colours to circle. Output: work/pdf_out/pdf/hw/HW_Extra_Feelings-in-colour.pdf (+ a copy in the project root) */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const { ROOT, esc, shuffle, CSS, FONTCSS, header } = require('./lib.js');
const { openRenderer } = require('./render.js');
const { colours, words } = require('./data/emotions.js');
const OUT = path.join(ROOT, 'work', 'pdf_out');
const SPLIT = (process.argv[2] || '6,14,14,6').split(',').map(Number); // cards on page 1 (with the instructions), 2, 3, 4 (with the sound traps)

/* ── checks on the data ── */
const problems = [];
if (words.length !== 40) problems.push('expected 40 words, got ' + words.length);
const seen = new Set();
words.forEach(([w, guide, ipa, m, cs]) => {
  if (seen.has(w)) problems.push('duplicate word ' + w); seen.add(w);
  if (m.length > 66) problems.push(`meaning too long (${m.length}) for ${w}`);
  if (/[A-Z]/.test(w)) problems.push('headword should be lower case: ' + w);
  if (guide.split('·').filter(g => g === g.toUpperCase() && /[A-Z]/.test(g)).length !== 1) problems.push('sound guide needs exactly one CAPITAL syllable: ' + w);
  if (!/^\/.+\/$/.test(ipa)) problems.push('IPA must sit between slashes: ' + w);
  if (cs.length !== 3 || new Set(cs).size !== 3) problems.push('need three different colours for ' + w);
  cs.forEach(c => { if (!colours[c]) problems.push(`unknown colour "${c}" for ${w}`); });
});
if (SPLIT.reduce((a, b) => a + b, 0) !== 40) problems.push('SPLIT must add up to 40: ' + SPLIT);
if (problems.length) { console.error('DATA PROBLEMS:\n - ' + problems.join('\n - ')); process.exit(1); }

const EXTRA = `
.pgl{font:700 .72em 'Atkinson Hyperlegible Next';letter-spacing:.14em;text-transform:uppercase;color:var(--brick);margin:.05em 0 .45em}
.how{display:grid;grid-template-columns:1.2fr 1fr;gap:1em;margin:.1em 0 .5em;align-items:start}
.step{display:flex;gap:.6em;align-items:flex-start;margin:.3em 0;line-height:1.36}
.step .n{flex:none;width:1.55em;height:1.55em;border-radius:50%;background:var(--orange);border:1.2px solid var(--ink);display:grid;place-items:center;font:800 .8em 'Bricolage Grotesque'}
.exl{font:700 .68em 'Atkinson Hyperlegible Next';letter-spacing:.15em;text-transform:uppercase;color:var(--teal-t);margin-bottom:.35em}
.exn{font-size:.76em;color:var(--mut);line-height:1.35;margin-top:.45em}
.exn b{color:var(--brick)}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:.5em .85em}
.cd{border:1.3px solid var(--ink);border-radius:.8em;background:var(--card);padding:.34em .62em .38em;box-shadow:0 .14em 0 var(--ink);break-inside:avoid;display:flex;flex-direction:column;gap:.06em}
.ct{display:flex;align-items:baseline;gap:.5em}
.cn{font:700 .68em 'Atkinson Hyperlegible Next';color:var(--mut);min-width:1.5em}
.cw{font:800 1.45em/1.05 'Bricolage Grotesque',sans-serif;letter-spacing:-.015em}
.ck{margin-left:auto;font:700 .68em 'Atkinson Hyperlegible Next';color:var(--mut);display:flex;align-items:center;gap:.45em;white-space:nowrap;align-self:center}
.ck i{width:1.65em;height:1.65em;border:1.2px solid var(--ink);border-radius:.3em;background:#fff;display:inline-block;position:relative}
.ck i.on{background:var(--teal)}
.ck i.on:after{content:'';position:absolute;left:.46em;top:.12em;width:.42em;height:.92em;border:solid #fff;border-width:0 .2em .2em 0;transform:rotate(42deg)}
.cp{display:flex;align-items:center;gap:.7em;font-size:.88em;line-height:1.2;margin:.02em 0 .06em}
.cp .g{font-weight:700;letter-spacing:.01em;white-space:nowrap}
.cp .g b{color:var(--brick);font-weight:800}
.cp .ipa{font-family:'Inter','Atkinson Hyperlegible Next',sans-serif;font-size:.97em;color:#5a3b2b;white-space:nowrap}
.cp .ck{font-size:.78em}
.cm{font-size:.95em;line-height:1.26;min-height:2.5em}
.cb{display:flex;align-items:flex-end;gap:.7em;margin-top:.05em}
.cl{flex:1;display:flex;align-items:flex-end;gap:.4em;font:700 .6em 'Atkinson Hyperlegible Next';color:var(--mut);text-transform:uppercase;letter-spacing:.1em;padding-bottom:.35em;min-width:0}
.cl span{white-space:nowrap}
.cl u{flex:1;border-bottom:1.1px solid #b8975a;height:2.5em;text-decoration:none;min-width:0;font:italic 1.9em/1.5 'Instrument Serif',serif;text-transform:none;letter-spacing:0;color:var(--ink);padding-left:.3em;white-space:nowrap;overflow:hidden}
.cs{display:flex;gap:.12em}
.cs b{display:flex;flex-direction:column;align-items:center;gap:.16em;width:3.3em;position:relative}
.cs b i{width:2.15em;height:2.15em;border-radius:50%;border:1.2px solid rgba(42,19,12,.55);display:block}
.cs b em{font:700 .72em/1.08 'Atkinson Hyperlegible Next';font-style:normal;text-align:center;color:var(--ink)}
.ex .cs b{gap:.36em}
.cs b.pick:after{content:'';position:absolute;left:.4em;right:.4em;top:-.3em;height:2.62em;border:2px solid var(--verm);border-radius:48% 52% 50% 50%/55% 45% 55% 45%;transform:rotate(-7deg)}
.ckey{border:1.3px solid var(--ink);border-radius:.8em;background:var(--card);padding:.4em .7em .42em;margin:.15em 0 .5em}
.ckey .lab{font:700 .68em 'Atkinson Hyperlegible Next';letter-spacing:.15em;text-transform:uppercase;color:var(--brick);margin-bottom:.3em}
.cks{display:grid;grid-template-columns:repeat(8,1fr);gap:.3em .2em}
.cks b{display:flex;flex-direction:column;align-items:center;gap:.14em}
.cks b i{width:1.65em;height:1.65em;border-radius:50%;border:1.2px solid rgba(42,19,12,.55);display:block}
.cks b em{font:700 .68em/1.08 'Atkinson Hyperlegible Next';font-style:normal;text-align:center}
.fam{margin:.1em 0 .5em;font-size:.9em}
.fam .chips{margin:.3em 0 0}
.fam .chips span{font-size:.74em;font-weight:700}
.talk{margin:.2em 0 .45em}
.talk .think{margin:0}
.traps{margin:.5em 0 .6em}
.traps .read{margin:0}
.traps ul{margin:.25em 0 0;padding:0;list-style:none;columns:2;column-gap:1.4em;font-size:.92em;line-height:1.38}
.traps li{break-inside:avoid;margin:0 0 .4em}
.traps li b{color:var(--brick)}
.plan{margin:.5em 0 .1em}
.plan .lab{font:700 .68em 'Atkinson Hyperlegible Next';letter-spacing:.15em;text-transform:uppercase;color:var(--brick);margin-bottom:.35em}
.plan .row{display:grid;grid-template-columns:repeat(5,1fr);gap:.5em}
.plan .pd{border:1.2px solid var(--ink);border-radius:.7em;background:var(--card);padding:.35em .5em .4em;font-size:.84em;line-height:1.3;display:flex;flex-direction:column;gap:.15em;min-height:5.6em}
.plan .pd b{font:800 1.02em 'Bricolage Grotesque';color:var(--brick)}
.plan .pd i{margin-top:auto;align-self:flex-end;width:1.5em;height:1.5em;border:1.2px solid var(--ink);border-radius:.3em;background:#fff}
.chal{margin:.4em 0 .5em}
.chal .ln{height:1.9em}
.tchk{display:flex;flex-wrap:wrap;gap:.4em 1.4em;align-items:center;border:1.4px solid var(--ink);border-radius:.9em;background:var(--s4);padding:.5em .9em;box-shadow:0 .16em 0 var(--ink);font-size:.92em;margin-top:.6em}
.tchk b{font:700 1.02em 'Bricolage Grotesque'}
.tchk .sc{display:inline-block;width:2.1em;height:1.55em;border:1.2px solid var(--ink);border-radius:.4em;background:#fff;vertical-align:middle;margin:0 .2em}
.tchk .ln2{display:inline-block;width:6em;border-bottom:1.1px solid var(--ink);margin-left:.4em}
`;

const guideHTML = g => g.split('·').map(s => (s === s.toUpperCase() ? `<b>${esc(s)}</b>` : esc(s))).join('·');
const sw = (c, pick) => `<b${pick ? ' class="pick"' : ''}><i style="background:${colours[c]}"></i><em>${esc(c)}</em></b>`;
const tick = (on, label) => `<span class="ck"><i${on ? ' class="on"' : ''}></i>${label}</span>`;
const cardHTML = ({ no, word, guide, ipa, meaning, order, mine, pick, on }) =>
  `<div class="cd"><div class="ct"><span class="cn">${no}</span><span class="cw">${esc(word)}</span>${tick(on, 'I know it')}</div>` +
  `<div class="cp"><span class="g">${guideHTML(guide)}</span><span class="ipa">${esc(ipa)}</span>${tick(on, 'I can say it')}</div>` +
  `<div class="cm">${esc(meaning)}</div><div class="cb"><div class="cl"><span>My words</span><u>${esc(mine || '')}</u></div><div class="cs">${order.map(c => sw(c, c === pick)).join('')}</div></div></div>`;
const card = (w, i) => cardHTML({ no: String(i + 1).padStart(2, '0'), word: w[0], guide: w[1], ipa: w[2], meaning: w[3], order: shuffle(3, 'emo-' + w[0]).map(k => w[4][k]) });
const example = cardHTML({ no: 'e.g.', word: 'blissful', guide: 'BLIS·ful', ipa: '/ˈblɪsfəl/', meaning: 'extremely happy and peaceful', order: ['yellow', 'pink', 'light blue'], mine: 'very happy, no worries', pick: 'pink', on: true });

const FAMILIES = ['1–8 joy and excitement', '9–16 calm and gentle', '17–22 anger and irritation', '23–28 fear and worry', '29–35 sadness and regret', '36–40 mixed and social feelings'];
const cards = words.map(card);
const hd = header({ kind: 'Homework', right: 'Vocabulary · Feelings', rightSub: '40 words for emotions' });

const traps = `<div class="traps"><div class="read"><b class="h">Sound traps in these 40 words</b><ul>
  <li><b>x = /gz/</b> in exhilarated, exuberant, exasperated: ig·ZIL·uh·ray·tid.</li>
  <li><b>ch = /k/</b> in melancholy, but <b>ch = /ʃ/</b> (“sh”) in nonchalant.</li>
  <li><b>th = /θ/</b>: put your tongue between your teeth for en<b>th</b>ralled and apa<b>th</b>etic.</li>
  <li><b>ph = /f/</b> in triumphant. <b>g = /dʒ/</b> (“j”) in nostalgic, agitated and dejected.</li>
  <li><b>Silent letters:</b> the <b>u</b> in intrigued (in·TREEGD); “sci” says /ʃ/ (“sh”) in self-conscious.</li>
  <li><b>-ed endings:</b> /ɪd/ in elated and agitated; just /d/ in composed, enthralled and bewildered.</li>
  <li><b>Weak syllables (uh):</b> VUL·nuh·ruh·bul, am·BIV·uh·lunt. Say the small syllables fast and quiet.</li>
  <li><b>Stress is the shape of the word:</b> the red CAPITAL syllable is longer and louder than the others.</li>
</ul></div></div>`;

const plan = `<div class="plan"><div class="lab">Your plan · 5 days</div><div class="row">
  <div class="pd"><b>Day 1</b><span>Learn 5 words: say them and learn the meanings.</span><i></i></div>
  <div class="pd"><b>Day 2</b><span>5 new words. Test yourself on Day 1.</span><i></i></div>
  <div class="pd"><b>Day 3</b><span>5 new words. Test yourself on Days 1 and 2.</span><i></i></div>
  <div class="pd"><b>Day 4</b><span>5 new words. Test yourself on all 20.</span><i></i></div>
  <div class="pd"><b>Day 5</b><span>Say your words to a friend, or record yourself. Check your colours.</span><i></i></div>
</div></div>`;

const page1 = `<div class="sheet">${hd}
  <h1 class="t">Feelings in <i>colour</i></h1><div class="sub">40 advanced words for emotions: say them clearly, learn them, then choose the colour that fits each feeling.</div>
  <div class="namebox"><span><small>Name</small><b>Murphy</b></span><span><small>Date</small><span class="ln2"></span></span><span><small>Words I know</small><span class="sc"></span> / 40 <small style="margin-left:.5em">(at least 20)</small></span></div>
  <div class="how">
    <div>
      <div class="step"><span class="n">1</span><div><b>Read</b> the word, the sound guide and the meaning.</div></div>
      <div class="step"><span class="n">2</span><div><b>Say it out loud.</b> Clap the syllables and say the red CAPITAL part loudest. Check the sound in a dictionary app (tap the speaker icon) or ask your teacher.</div></div>
      <div class="step"><span class="n">3</span><div><b>Learn at least 20 words</b> and their meanings (see <b>Your plan</b> on page 4). Cover the meaning, say it, then check. Tick <b>I know it</b> and <b>I can say it</b>.</div></div>
      <div class="step"><span class="n">4</span><div><b>Write</b> the meaning in your own words (or in your language) on the line.</div></div>
      <div class="step"><span class="n">5</span><div><b>Circle</b> the colour that fits the feeling best. No colour is wrong, but be ready to say why.</div></div>
    </div>
    <div class="ex"><div class="exl">Example</div>${example}<div class="exn">Say the red <b>CAPITAL</b> syllable loudest. The /slashes/ show the dictionary sound (American English).</div></div>
  </div>
  <div class="fam"><b>Tip:</b> the words come in families. Learn one family at a time.<div class="chips">${FAMILIES.map(f => `<span>${esc(f)}</span>`).join('')}</div></div>
  <div class="ckey"><div class="lab">The 16 colours on the cards</div><div class="cks">${Object.keys(colours).map(c => `<b><i style="background:${colours[c]}"></i><em>${esc(c)}</em></b>`).join('')}</div></div>
  <div class="talk"><div class="think"><span class="lab">Be ready to talk</span><div>Choose 3 cards. Say each word clearly, then tell your teacher why you chose the colour: <i style="display:inline">“I chose ___ for ___ because ___.”</i> Do you think everyone chooses the same colours? Why, or why not?</div></div></div>
  <div class="pgl">Words 1 to ${SPLIT[0]}</div>
  <div class="cards">${cards.slice(0, SPLIT[0]).join('')}</div></div>`;

let from = SPLIT[0];
const rest = SPLIT.slice(1).map((n, k) => {
  const last = k === SPLIT.length - 2;
  const h = `<div class="sheet">${hd}<div class="pgl">Words ${from + 1} to ${from + n}</div><div class="cards">${cards.slice(from, from + n).join('')}</div>` +
    (last ? `${traps}
    ${plan}
    <div class="chal"><div class="think"><span class="lab">Challenge · optional</span><div>Choose 3 words you have learned. Write a sentence about <b>your own life</b> for each one.</div></div><div class="ln"></div><div class="ln"></div><div class="ln"></div></div>
    <div class="tchk"><b>Teacher check</b><span>Words known<span class="sc"></span>/ 40</span><span>Said clearly<span class="sc"></span>/ 40</span><span>Colours explained<span class="sc"></span>/ 3</span><span>Date<span class="ln2"></span></span></div>` : '') + '</div>';
  from += n; return h;
});

(async () => {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Feelings in colour: 40 emotion words (Murphy)</title>${FONTCSS()}<style>${CSS}${EXTRA}</style></head><body>${page1}${rest.join('')}</body></html>`;
  const r = await openRenderer();
  const file = path.join(OUT, 'pdf/hw/HW_Extra_Feelings-in-colour.pdf');
  const fit = await r.pdf(html, file, { footer: 'Sunyur e-Learning · Homework · Feelings in colour · Murphy', maxZoom: 1.0 });
  await r.close();
  console.log('split', SPLIT.join(','), '| sheets', fit.length, '| zoom/height per sheet:', fit.map(x => `${x.z}/${x.h}px${x.ok ? '' : ' OVERFLOW'}`).join('  '));
  const dest = path.join(ROOT, 'Murphy_Feelings_in_Colour_Homework.pdf');
  fs.copyFileSync(file, dest);
  console.log(cp.execFileSync('pdfinfo', [dest]).toString().split('\n').filter(l => /Pages|File size/.test(l)).join(' | '));
})();
