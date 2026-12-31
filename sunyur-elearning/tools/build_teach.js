/* Bolt's lesson plans. One plan for each lesson, with the real stages of the app and the minutes of the lesson plan PDFs.

     node tools/build_teach.js        writes assets/teach/plans.js      (needs pdftotext, from poppler)

   Run it again after a lesson or a lesson plan PDF changes. The page loads the file only while the teacher's tools are on. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { SY, C, last } = require('./course.js');
const ROOT = path.join(__dirname, '..'), PLANS = path.join(ROOT, 'assets', 'pdf', 'plans');

/* the app's stages: the name on the page, and the kind of step for Bolt (the kinds of its own are in assets/teach/index.js) */
const STAGE = { warm: ['Warm-up', 'warm'], listen: ['Listen', 'listen'], read: ['Read', 'read'], vocab: ['Vocabulary', 'words'], grammar: ['Grammar spotlight', 'teach'], practice: ['Practice', 'practise'], produce: ['Your turn', 'turn'], mission: ['Mission', 'make'], sounds: ['Sounds and spelling', 'words'], check: ['Checkpoint', 'check'], culture: ['Culture', 'read'], science: ['Science link', 'teach'] };
const HEADS = { SUPPORT: 'support', ['STRETCH(' + C.goal.toUpperCase() + ')']: 'stretch', EXITTICKET: 'exit', THINKHARDER: 'think' }, OTHER = /^(LESSONOBJECTIVES|KEYLANGUAGE|MATERIALS|STAGETIMEWHATHAPPENSINTHEAPP|HOMEWORK|SPEAKINGTASK\(.*|CUE-CARDCONVERSATION.*|SPEAKSTUDIO.*|NOTESAFTERTHELESSON|•|SunyureLearning.*|Sunyure-Learning.*)$/;
const EXIT = 3; // minutes for the exit ticket, taken from the last stage: the lesson plans give it no time of its own

/* minutes and teaching notes, read from the lesson plan PDFs the teacher has */
const pdf = {};
for (let w = 1; w <= last; w++) {
  const text = execFileSync('pdftotext', ['-raw', path.join(PLANS, `Lesson_Plans_Week${w}.pdf`), '-'], { encoding: 'utf8' });
  for (const page of text.split('\f')) {
    const id = /Week \d+ · Lesson (\d+)\.(\d+)/.exec(page); if (!id) continue;
    const p = pdf[id[1] + '-' + id[2]] = { mins: [], total: +/(\d+) minutes/.exec(page)[1] }; let at = '';
    for (const line of page.split('\n')) {
      const flat = line.replace(/\s/g, '').toUpperCase() === line.replace(/\s/g, '') ? line.replace(/\s/g, '') : ''; // the headings are set with wide gaps
      if (HEADS[flat]) { at = HEADS[flat]; p[at] = ''; continue; } if (OTHER.test(flat) || OTHER.test(line.trim())) { at = ''; if (/^STAGETIME/.test(flat)) at = 'stages'; continue; }
      if (at === 'stages') { const m = /^([A-Z][A-Za-z -]+?) (\d+)'(?: |$)/.exec(line); if (m) p.mins.push([m[1], +m[2]]); } else if (at) p[at] = (p[at] + ' ' + line.trim()).trim();
    }
  }
}

const EX = { 't.listen': 'listening', 't.grammar': 'grammar practice', 't.vocab': 'word practice', 't.words': 'word order', 't.write': 'writing', 't.time': 'clock practice', 't.comp': 'questions about the text', 't.b1': `the ${C.goal} challenge`, 't.sounds': 'listen and choose', 't.rules': 'rules', 't.seq': 'put it in order', 't.mind': 'a mind map', 't.check': 'the unit checkpoint', 't.review': 'mixed review', 't.exam': 'exam practice', 't.warm': 'think first' };
const wordsOf = b => b.items.map(i => (typeof i === 'string' ? i : b.b === 'gallery' ? i[1].replace(/^[a-z]\s{2,}/, '') : i.w || i.en)), en = x => (typeof x === 'string' ? x : x.en);
const grammar = {}; SY.toolkit.forEach(g => { grammar[g.key] = en(g.title).replace(/^(Grammar spotlight|Sounds): /, ''); });
const end = s => (/[.?!…"]$/.test(s) ? s : s + '.');
/* one line for each stage: what to do there, from the blocks on the page */
const task = b => { const so = b && SY.speak.lesson[b.solo], p = so ? so.p : b && b.prompt; return p ? 'Speaking: ' + p : ''; };
function does(s) {
  const talk = s.blocks.find(b => b.b === 'speak'), has = k => s.blocks.some(b => b.b === k), plan = has('planner') ? 'Fill in the Mission planner together.' : '';
  if (/^(produce|mission)$/.test(s.k) && (plan || task(talk))) return [plan, task(talk)].filter(Boolean).join(' '); // these stages end with speaking: that is the task to have in front of you
  for (const b of s.blocks) {
    if (b.b === 'discuss') return `${has('gallery') ? 'Look at the photos. ' : ''}Ask: ${b.qs[0]}`;
    if (b.b === 'vocab' || (b.b === 'gallery' && s.k === 'vocab')) return `Say each word together: ${wordsOf(b).join(', ')}.`;
    if (b.b === 'audio') { const [k, id] = String(b.id).split(':'), x = k === 'd' ? SY.dialogues[id] : SY.passages[id]; if (x) return `Play "${x.title}" twice, the second time with the text open.`; }
    if (b.b === 'read') { const p = SY.passages[b.id]; if (p) return `${s.k === 'listen' ? 'Listen to' : 'Read'} "${p.title}" together.`; }
    if (b.b === 'grammar' && grammar[b.key]) return end(`${s.k === 'sounds' ? 'Listen and repeat' : 'Teach'}: ${grammar[b.key]}`);
    if (b.b === 'speak' && task(b)) return task(b);
  }
  const ex = [...new Set(s.blocks.filter(b => b.b === 'ex').map(b => EX[b.title] || ''))].filter(Boolean).join(', then '); return ex ? ex[0].toUpperCase() + ex.slice(1) + '.' : has('text') ? 'Read the first lines together and look at the photo.' : '';
}

/* the words of a lesson for the Word card: its own word cards first, else the words of the week that the lesson uses */
const say = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
function lessonWords(l, week) {
  const own = l.stages.flatMap(s => s.blocks.filter(b => b.b === 'vocab' || (b.b === 'gallery' && /^(vocab|listen)$/.test(s.k)))).flatMap(wordsOf); if (own.length >= 5) return own;
  const text = ' ' + say(JSON.stringify(l) + l.stages.flatMap(s => s.blocks).map(b => { const [k, id] = String(b.id || '').split(':'); return JSON.stringify(b.b === 'read' ? SY.passages[b.id] : k === 'd' ? SY.dialogues[id] : k === 'p' ? SY.passages[id] : ''); }).join(' ')) + ' ';
  const NOT = ['present']; // two words in one: the recording is the noun (PREsent), the lesson has the verb (preSENT)
  const times = w => (NOT.includes(w) ? 0 : text.split(' ' + say(w)).length - 1); // how often the lesson uses the word
  const rest = SY.glossary.filter(g => g[2] === week && !own.includes(g[0]) && !/^(q|conj|modal|prep)$/.test(g[1]) && times(g[0])).sort((a, b) => times(b[0]) - times(a[0])).map(g => g[0]);
  const more = SY.glossary.filter(g => g[2] === week && !own.includes(g[0]) && !rest.includes(g[0]) && /^(n|adj|adv|v)$/.test(g[1])).map(g => g[0]); // a lesson that uses few of them gets some more from the same week
  return [...own, ...rest, ...more.slice(0, Math.max(0, 6 - own.length - rest.length))].slice(0, 10);
}

/* how many beats a word has, and which one is strong: "tomorrow" is oOo. The recorded voices say the words this way. */
const ALL = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'beats.json'), 'utf8')), beats = {}, vowels = w => (w.toLowerCase().match(/[aeiouy]+/g) || []).length;

const out = {}, bad = [];
SY.units.forEach((u, ui) => u.lessons.forEach((l, li) => {
  const id = `${ui + 1}-${li + 1}`, p = pdf[id]; if (!p) { bad.push(id + ' has no lesson plan page'); return; }
  const mins = l.stages.map((s, i) => { const [n, m] = p.mins[i] || []; if (n !== STAGE[s.k][0]) bad.push(`${id} stage ${i + 1}: the page has "${STAGE[s.k][0]}", the plan has "${n}"`); return m; });
  if (mins.length !== p.mins.length || mins.reduce((a, b) => a + b, 0) !== l.mins || p.total !== l.mins) bad.push(`${id}: ${mins.join('+')} is not ${l.mins}`);
  for (const k of Object.values(HEADS)) if (!p[k]) bad.push(`${id} has no "${k}" text`);
  const steps = l.stages.map((s, i) => ({ n: STAGE[s.k][0], m: mins[i], k: STAGE[s.k][1], note: does(s) }));
  /* each of the plan's own tips goes to the stage where it helps */
  const put = (kinds, label, text) => { const i = [...kinds, null].map(k => (k ? l.stages.findIndex((s, j) => s.k === k && !steps[j].tip) : steps.findIndex(s => !s.tip))).find(j => j >= 0); if (i == null) return; steps[i].tip = 1; steps[i].note = [steps[i].note, `${label}: ${text}`].filter(Boolean).join(' '); };
  put(['produce', 'mission', 'check'], 'Stretch', p.stretch); put(['grammar', 'practice', 'vocab', 'sounds', 'science'], 'Support', p.support); put(['read', 'listen', 'culture', 'warm'], 'Think harder', p.think);
  steps.forEach(s => { delete s.tip; });
  const last = steps[steps.length - 1]; last.m -= EXIT; steps.push({ n: 'Exit ticket', m: EXIT, k: 'wrap', note: p.exit });
  if (steps.reduce((a, s) => a + s.m, 0) !== l.mins || steps.some(s => !(s.m >= 3))) bad.push(id + ' minutes');
  steps.forEach(s => { if (!s.note || s.note.length > 260) bad.push(`${id} ${s.n}: a note of ${s.note.length} characters`); });
  out[id] = { title: `${ui + 1}.${li + 1} ${en(l.title)}`, words: lessonWords(l, ui + 1), steps };
}));
const voices = Object.values(SY.audio.spr); for (const [id, p] of Object.entries(out)) for (const w of p.words) if (!voices.every(v => v.map[say(w)])) bad.push(`${id}: no recording of "${w}"`);
for (const [id, p] of Object.entries(out)) for (const w of p.words) { if (ALL[w]) beats[w] = ALL[w]; else if (vowels(w.replace(/e$/i, '')) > 1) bad.push(`${id}: how many beats has "${w}"? Add it to tools/data/beats.json`); }
const names = Object.values(out).map(p => p.title); if (new Set(names).size !== names.length) bad.push('two lessons have the same name');
if (bad.length) { console.error(bad.join('\n')); process.exitCode = 1; }

fs.mkdirSync(path.join(ROOT, 'assets', 'teach'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'assets', 'teach', 'plans.js'), `// Written by tools/build_teach.js from the lessons and the lesson plan PDFs. Change those, not this file.\nexport const PLANS = {\n${Object.entries(out).map(([id, p]) => `  '${id}': { title: ${JSON.stringify(p.title)}, words: ${JSON.stringify(p.words)}, steps: [\n${p.steps.map(s => '    ' + JSON.stringify(s)).join(',\n')}\n  ] }`).join(',\n')}\n};\n\n// The beats of each word. O is the strong beat, o a light one. A word that is not here has one beat.\nexport const BEATS = ${JSON.stringify(beats).replace(/,/g, ', ').replace(/":"/g, '": "')};\n`);
console.log(Object.keys(out).length, 'plans,', Object.values(out).reduce((a, p) => a + p.steps.length, 0), 'steps, longest note', Math.max(...Object.values(out).flatMap(p => p.steps.map(s => s.note.length))));
module.exports = out;
