/* Lint for Speak Studio data (shadow, roles, talks, pics, sounds, solo tasks, cue cards, quick cards). node tools/lint_speak.js */
const { loadSY } = require('./load_content.js');
const SY = loadSY();
const sp = SY.speak, errs = [], warn = [];
const E = m => errs.push(m), Wn = m => warn.push(m);
const photos = Object.keys(SY.photos || {});
const lessons = []; SY.units.forEach(u => u.lessons.forEach(l => lessons.push(l.id)));
const unitOf = id => +/^u(\d+)/.exec(id)[1];
const words = s => (String(s).match(/[A-Za-z’']+/g) || []).length;

sp.shadow.forEach((x, i) => { if (!x.t || !x.tip || !(x.wk >= 1 && x.wk <= 12)) E('shadow ' + i + ' malformed'); if (words(x.t) > 16) Wn('shadow too long: ' + x.t); });
const perWk = {}; sp.shadow.forEach(x => perWk[x.wk] = (perWk[x.wk] || 0) + 1);
Object.keys(perWk).forEach(k => { if (perWk[k] !== 6 && perWk[k] !== 7) Wn('shadow week ' + k + ' has ' + perWk[k]); });

sp.roles.forEach(r => {
  if (!r.id || !r.title || !r.scene || !r.turns || r.turns.length < 4) E('role ' + r.id + ' malformed');
  if (!photos.includes(r.img)) E('role ' + r.id + ' img ' + r.img);
  (r.turns || []).forEach((t, i) => { if (!t.a || !Array.isArray(t.f) || !t.m) E('role ' + r.id + ' turn ' + i); });
});
sp.talks.forEach(t => {
  if (!t.id || !t.title || !t.p || !t.m || (t.f || []).length !== 4 || (t.w || []).length !== 4) E('talk ' + t.id + ' malformed');
  const n = words(t.m); if (n < 35 || n > 65) Wn('talk ' + t.id + ' model words ' + n);
});
sp.pics.forEach(p => { if (!photos.includes(p.img) || (p.w || []).length !== 4 || !p.m) E('pic ' + p.id + ' malformed'); });
sp.sounds.forEach(s => { if (!s.id || !s.title || !s.note || !(s.pairs || []).length) E('sound ' + s.id); });
sp.twisters.forEach(t => { if (!t.t || !t.note) E('twister'); });

const ids = new Set(); [...sp.roles, ...sp.talks, ...sp.pics, ...sp.sounds, ...sp.cues].forEach(x => { if (ids.has(x.id)) E('duplicate id ' + x.id); ids.add(x.id); });

lessons.forEach(id => {
  const s = sp.lesson[id];
  if (!s) { E('no solo speaking task for ' + id); return; }
  if (!s.p || !Array.isArray(s.f) || !s.f.length || !s.m) E('solo ' + id + ' malformed');
  else { const n = words(s.m); if (n < 8 || n > 70) Wn('solo ' + id + ' model words ' + n); }
});
Object.keys(sp.lesson).forEach(id => { if (!lessons.includes(id)) E('solo task for unknown lesson ' + id); });

const tags = ['circus', 'mix', 'design'];
sp.cues.forEach(c => {
  const need = ['id', 'wk', 'u', 'lvl', 'tag', 'min', 'img', 'title', 'scene', 'goal', 'mrole', 'trole', 'lang', 'words', 'mf', 'tf', 'steps', 'ext', 'can'];
  need.forEach(k => { if (c[k] === undefined) E('cue ' + c.id + ' missing ' + k); });
  if (!lessons.includes(c.u)) E('cue ' + c.id + ' bad lesson ' + c.u);
  else if (unitOf(c.u) !== c.wk) E('cue ' + c.id + ' week ' + c.wk + ' vs lesson ' + c.u);
  if (!photos.includes(c.img)) E('cue ' + c.id + ' img ' + c.img);
  if (!tags.includes(c.tag)) E('cue ' + c.id + ' tag ' + c.tag);
  if (![1, 2, 3].includes(c.lvl)) E('cue ' + c.id + ' lvl');
  if (!c.mf || !c.mf.t || !(c.mf.rows || []).length) E('cue ' + c.id + ' mf');
  if (!c.tf || !c.tf.t || !(c.tf.rows || []).length) E('cue ' + c.id + ' tf');
  (c.steps || []).forEach((s, i) => { ['c', 'm', 's', 'l', 'h', 'x'].forEach(k => { if (!s[k]) E('cue ' + c.id + ' step ' + i + ' missing ' + k); }); if (!Array.isArray(s.f) || !s.f.length) E('cue ' + c.id + ' step ' + i + ' frames'); });
  if ((c.steps || []).length < 5) E('cue ' + c.id + ' has ' + (c.steps || []).length + ' steps');
});
const cueU = {}; sp.cues.forEach(c => { cueU[c.u] = (cueU[c.u] || 0) + 1; });
Object.keys(cueU).forEach(u => { if (cueU[u] > 1) Wn('lesson ' + u + ' has ' + cueU[u] + ' cue cards'); });

const cats = ['warm', 'design', 'think'].concat(Array.from({ length: 12 }, (_, i) => 'w' + (i + 1)));
sp.cards.forEach((c, i) => { if (!cats.includes(c.cat) || !c.q || !c.fu) E('card ' + i + ' ' + JSON.stringify(c)); });
const perCat = {}; sp.cards.forEach(c => perCat[c.cat] = (perCat[c.cat] || 0) + 1);

console.log('shadow', sp.shadow.length, 'roles', sp.roles.length, 'talks', sp.talks.length, 'pics', sp.pics.length, 'sounds', sp.sounds.length, 'twisters', sp.twisters.length, 'solo', Object.keys(sp.lesson).length, 'cues', sp.cues.length, 'cards', sp.cards.length);
console.log('cards per cat', JSON.stringify(perCat));
warn.forEach(w => console.log('WARN', w));
if (errs.length) { errs.forEach(e => console.log('ERR', e)); process.exit(1); }
console.log('OK: speak data');
