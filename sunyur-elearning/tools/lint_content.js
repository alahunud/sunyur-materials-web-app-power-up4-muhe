// Structural lint for course content. Usage: node tools/lint_content.js [unitNumberFrom]
const fs = require('fs'), path = require('path');
const { loadSY } = require('./load_content');
const SY = loadSY();
const from = +(process.argv[2] || 1);
const errs = [], warns = [];
const E = (w, m) => errs.push(w + ': ' + m), Wn = (w, m) => warns.push(w + ': ' + m);
const wordCount = s => (String(s || '').trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
const NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16 };
const gloss = new Set(SY.glossary.map(g => g[0]));
const tk = new Set(SY.toolkit.map(t => t.key));
const exIds = new Set(); const speakIds = new Set();
const imgOk = k => SY.photos[k] && fs.existsSync(path.join(__dirname, '..', 'assets', 'img', k + '.jpg'));
function checkWrite(w, it) {
  if (!it.q || !it.min || !Array.isArray(it.must) || typeof it.model !== 'string') return E(w, 'write item incomplete');
  const txt = it.model.trim(), low = txt.toLowerCase().replace(/[’‘]/g, "'");
  if (wordCount(txt) < it.min) E(w, `write model has ${wordCount(txt)} words < min ${it.min}`);
  it.must.forEach(m => { let ok; try { ok = m[2] === 'cs' ? new RegExp(m[0]).test(txt) : new RegExp(m[0], 'i').test(low); } catch (e) { return E(w, 'bad regex ' + m[0]); } if (!ok) E(w, `write model fails criterion "${m[1]}"`); });
}
function checkItem(w, it) {
  const t = it.t;
  if (['mcq', 'tf', 'gap', 'short'].includes(t) && typeof it.q !== 'string') E(w, 'missing q');
  if (t !== 'write' && t !== 'dict' && t !== 'seq' && t !== 'match' && t !== 'sort' && t !== 'order' && typeof it.h !== 'string') E(w, 'missing hint h: ' + (it.q || '').slice(0, 40));
  if (t === 'mcq') {
    if (!Array.isArray(it.o) || it.o.length < 2) return E(w, 'mcq options');
    if (!Number.isInteger(it.a) || it.a < 0 || it.a >= it.o.length) E(w, 'mcq answer index ' + it.a + ' for ' + it.q);
    if (new Set(it.o).size !== it.o.length) E(w, 'mcq duplicate options: ' + it.q);
  } else if (t === 'tf') { if (it.a !== 'T' && it.a !== 'F') E(w, 'tf answer ' + it.a); }
  else if (t === 'gap') {
    if (!Array.isArray(it.a) || !it.a.length) return E(w, 'gap answers');
    const blanks = (it.q.match(/___/g) || []).length; const multi = Array.isArray(it.a[0]);
    if (blanks === 0) E(w, 'gap has no ___: ' + it.q);
    if (multi ? it.a.length !== blanks : blanks !== 1) E(w, `gap blanks ${blanks} vs answers ${multi ? it.a.length : 1}: ${it.q}`);
    (multi ? it.a.flat() : it.a).forEach(a => { if (typeof a !== 'string') E(w, 'gap answer type'); });
  } else if (t === 'order') { if (typeof it.a !== 'string' || wordCount(it.a) < 3) E(w, 'order sentence'); }
  else if (t === 'short') {
    if (!Array.isArray(it.kw) || !it.kw.every(Array.isArray)) E(w, 'short kw must be array of arrays: ' + it.q); if (typeof it.model !== 'string') E(w, 'short model');
  } else if (t === 'dict') {
    if (typeof it.say !== 'string') E(w, 'dict say'); else { const m = /\b(One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve|Thirteen|Fourteen|Fifteen|Sixteen) words?\b/.exec(it.h || ''); if (m && NUM[m[1].toLowerCase()] !== wordCount(it.say)) E(w, `dict word count hint "${m[1]}" but "${it.say}" has ${wordCount(it.say)}`); }
  } else if (t === 'match') { if (!Array.isArray(it.pairs) || it.pairs.length < 2 || !it.pairs.every(p => p.length === 2)) E(w, 'match pairs'); }
  else if (t === 'sort') { if (!Array.isArray(it.cats) || !it.items.every(x => Number.isInteger(x[1]) && x[1] < it.cats.length)) E(w, 'sort items'); }
  else if (t === 'pick') { if (!Array.isArray(it.o) || !Array.isArray(it.a) || !it.a.every(i => i >= 0 && i < it.o.length)) E(w, 'pick answers'); }
  else if (t === 'seq') { if (!Array.isArray(it.a) || it.a.length < 3) E(w, 'seq'); }
  else if (t === 'write') checkWrite(w, it);
  else E(w, 'unknown item type ' + t);
}
SY.units.forEach((u, ui) => {
  if (ui + 1 < from) return;
  const uw = 'U' + (ui + 1);
  if (u.id !== 'u' + (ui + 1)) E(uw, 'unit id ' + u.id);
  if (!imgOk(u.img)) E(uw, 'unit image missing: ' + u.img);
  ['en', 'ar', 'zh'].forEach(l => { if (!u.title[l] || !u.tagline[l]) E(uw, 'title/tagline ' + l); u.goals.forEach(g => { if (!g[l]) E(uw, 'goal ' + l); }); });
  if (u.goals.length !== 4) Wn(uw, 'goals: ' + u.goals.length);
  u.lessons.forEach((l, li) => {
    const lw = `${uw}.${li + 1}(${l.id})`;
    if (l.id !== `u${ui + 1}l${li + 1}`) E(lw, 'lesson id');
    if (!imgOk(l.img)) E(lw, 'lesson image missing: ' + l.img);
    ['en', 'ar', 'zh'].forEach(x => { if (!l.title[x] || !l.focus[x]) E(lw, 'title/focus ' + x); });
    let items = 0;
    l.stages.forEach(s => s.blocks.forEach(b => {
      const bw = lw + ' ' + b.b;
      switch (b.b) {
        case 'img': if (!imgOk(b.src)) E(bw, 'img ' + b.src); if (!/Photo: .+ \/ Unsplash/.test(b.cap || '')) Wn(bw, 'caption credit'); break;
        case 'gallery': b.items.forEach(g => { if (!imgOk(g[0])) E(bw, 'gallery img ' + g[0]); }); break;
        case 'audio': { const [k, id] = b.id.split(':'); if (k === 'd' ? !SY.dialogues[id] : !SY.passages[id]) E(bw, 'audio id ' + b.id); break; }
        case 'read': if (!SY.passages[b.id]) E(bw, 'passage ' + b.id); break;
        case 'grammar': if (!tk.has(b.key)) E(bw, 'toolkit key ' + b.key); break;
        case 'vocab': b.items.forEach(w => { if (!gloss.has(w)) E(bw, 'glossary missing: ' + w); }); break;
        case 'speak': if (speakIds.has(b.id)) E(bw, 'dup speak id ' + b.id); speakIds.add(b.id); break;
        case 'discuss': if (!b.id || !b.qs || !b.qs.length) E(bw, 'discuss'); break;
        case 'table': if (!b.id || !b.head || !b.rows) E(bw, 'table'); break;
        case 'ex':
          if (!b.id || exIds.has(b.id)) E(bw, 'ex id dup/missing ' + b.id); exIds.add(b.id);
          if (!b.title || !b.title.startsWith('t.') || !b.inst || !b.inst.startsWith('i.')) E(bw, 'ex title/inst ' + b.id);
          b.items.forEach(it => { items++; checkItem(`${lw} ${b.id}`, it); }); break;
        case 'text': case 'cta': case 'clocks': case 'planner': case 'brain': case 'stopwatch': case 'rubric': case 'tourbook': break;
        default: E(bw, 'unknown block');
      }
    }));
    if (items < 10) Wn(lw, 'only ' + items + ' items');
    if (!l.stages.length) E(lw, 'no stages');
  });
});
// dialogues / passages sanity
Object.entries(SY.dialogues).forEach(([k, d]) => { d.lines.forEach(([c, tx]) => { if (!d.cast[c]) E('dialogue ' + k, 'cast ' + c); if (!tx) E('dialogue ' + k, 'empty line'); }); });
const total = SY.units.slice(from - 1).reduce((a, u) => a + u.lessons.reduce((b, l) => b + l.stages.reduce((c, s) => c + s.blocks.reduce((d, bl) => d + (bl.b === 'ex' ? bl.items.length : 0), 0), 0), 0), 0);
console.log(`units from ${from}: ${SY.units.length - from + 1}, items: ${total}, glossary ${SY.glossary.length}, toolkit ${SY.toolkit.length}`);
warns.forEach(x => console.log('WARN ', x)); errs.forEach(x => console.log('ERROR', x));
console.log(errs.length ? `${errs.length} errors` : 'OK: no errors');
process.exit(errs.length ? 1 : 0);
