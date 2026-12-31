/* What is still to do for a new student's course?   node tools/ready.js
   It compares the course with its plan (weeks and lessons in SY.course) and looks for what is easy to forget: sample texts, recordings,
   PDFs, answer keys, Bolt's plans, photos, names from another course. It ends without an error only when nothing is left. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { SY, C, units, last, lessons, pages, s } = require('./course.js');
if (!SY.course) { console.log('This is the first course, and it is finished. For a new student: node tools/new_student.js'); process.exit(0); }
const ROOT = path.join(__dirname, '..'), has = f => fs.existsSync(path.join(ROOT, f)), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), todo = [], add = (when, text) => { if (when) todo.push(text); };
const files = dir => (has(dir) ? fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap(e => (e.isDirectory() ? files(`${dir}/${e.name}`) : [`${dir}/${e.name}`])) : []);
const some = (list, n = 8) => list.slice(0, n).join(', ') + (list.length > n ? ` and ${list.length - n} more` : '');

/* the course, week by week */
const sp = SY.speak, inWeek = (list, w) => (list || []).filter(x => x.wk === w).length, sheet = w => (has(`tools/pdf/data/u${w}.js`) ? require(`./pdf/data/u${w}.js`) : []);
const table = units.map((u, i) => { const w = i + 1; return { lessons: u.lessons.length, exercises: u.lessons.flatMap(l => l.stages.flatMap(x => x.blocks)).reduce((n, b) => n + (b.b === 'ex' ? b.items.length : 0), 0), 'own page': pages.filter(x => x.w === w).length, words: SY.glossary.filter(g => g[2] === w).length, 'cue cards': inWeek(sp.cues, w), questions: (sp.cards || []).filter(c => c.cat === 'w' + w).length, shadow: inWeek(sp.shadow, w), 'role-plays': inWeek(sp.roles, w), talks: inWeek(sp.talks, w), worksheets: sheet(w).length }; });
const cols = Object.keys(table[0]); console.log(`${C.name}: ${C.now} to ${C.goal}, ${C.weeks} week${s(C.weeks)} with ${C.lessons} lesson${s(C.lessons)} each\n\nweek  ${cols.join('  ')}`);
table.forEach((r, i) => console.log(String(i + 1).padEnd(4), ' ', cols.map(c => String(r[c]).padEnd(c.length)).join('  ')));
add(last < C.weeks, `Week${s(C.weeks - last)} ${last + 1 === C.weeks ? C.weeks : `${last + 1} to ${C.weeks}`}: not written yet`);
table.forEach((r, i) => { add(r.lessons !== C.lessons, `Week ${i + 1} has ${r.lessons} lesson${s(r.lessons)}, the plan says ${C.lessons}`); add(r.worksheets < r.lessons, `Week ${i + 1}: ${r.lessons - r.worksheets} worksheet${s(r.lessons - r.worksheets)} missing (tools/pdf/data/u${i + 1}.js)`); const none = cols.filter(c => !r[c] && c !== 'worksheets'); add(none.length, `Week ${i + 1} has no ${none.join(', no ')}`); });
const q = SY.test.sections.reduce((n, x) => n + (x.pool ? Object.values(x.pick).reduce((a, b) => a + b, 0) : (x.forms[0].items || x.forms[0].clips.flatMap(c => c.items)).length), 0); add(q < 25, `The level test asks ${q} questions. About 32 fill ${SY.test.minutes} minutes`);

/* the sample course, and words from another one */
const own = [...files('src'), ...files('tools/pdf/data'), ...files('assets/teach'), ...files('teacher-keys')].filter(f => /\.(js|css|html)$/.test(f)), starter = own.filter(f => read(f).includes('STARTER:'));
add(starter.length, `Still the sample course: ${some(starter, 30)}`);
const other = new RegExp(['Murphy', 'Muhe', 'ميرفي', 'Diversicus', 'Tour Book', "'sunyur\\.", ...(C.name === 'Layla' ? [] : ['Layla', 'ليلى', 'Blue Lantern'])].join('|'), 'g');
const names = own.map(f => [f, [...new Set(read(f).replace(/\/\*\s*STARTER:[^]*?\*\//g, '').match(other) || [])]]).filter(x => x[1].length && !starter.includes(x[0])); add(names.length, `Words from another course: ${some(names.map(([f, w]) => `${f} (${w.join(', ')})`))}`);

/* the files behind the pages */
const list = JSON.parse(read('src/manifest.json')), parts = files('src').map(f => f.slice(4)).filter(f => !/\.json$/.test(f)), out = parts.filter(f => !list.includes(f)), gone = list.filter(f => !parts.includes(f));
add(out.length, `Not in src/manifest.json, so not in the app: ${some(out)}`); add(gone.length, `In src/manifest.json, but no such file: ${some(gone)}`);
const text = own.filter(f => f.startsWith('src/')).map(read).join('\n'), photos = files('assets/img').map(f => path.basename(f, '.jpg')), idle = photos.filter(k => !new RegExp(`(['":])${k}\\1|\\b${k}:`).test(text.replace(/SY\.photos = \{[^]*?\};/, ''))), nameless = photos.filter(k => !SY.photos[k]);
add(nameless.length, `Photos without the photographer's name (SY.photos): ${some(nameless)}`); add(idle.length, `Photos that no page uses: ${some(idle)}`);
const rec = JSON.parse(execFileSync('node', [path.join(__dirname, 'audio_todo.js')], { encoding: 'utf8', maxBuffer: 1e9 })).stats; add(rec.dialogues + rec.passages + rec.sprites, `Recordings: ${rec.dialogues} dialogue${s(rec.dialogues)}, ${rec.passages} text${s(rec.passages)} and ${rec.sprites} short lines have none. The app reads them with the device's voice`);
const lostA = Object.keys(SY.audio.dur).map(k => `assets/audio/${k}.mp3`).concat(Object.values(SY.audio.spr).flatMap(v => v.files.map(f => 'assets/audio/' + f))).filter(f => !has(f)); add(lostA.length, `Recordings in the list, but no such file: ${some(lostA)}`);
const hw = SY.docs.filter(d => /^hw/.test(d.group)).length, plans = SY.docs.filter(d => d.group === 'plans').length, lostD = SY.docs.filter(d => !has('assets/' + d.file)).map(d => d.file); add(hw < lessons.length || plans < last || SY.docs.length < lessons.length + last + 2, `PDFs: ${hw} of ${lessons.length} worksheets, ${plans} of ${last} lesson plans, ${SY.docs.length - hw - plans} other files`); add(lostD.length, `PDFs in the list, but no such file: ${some(lostD)}`);
const listed = new Set(SY.docs.flatMap(d => [d.file, d.thumb])), old = files('assets/pdf').filter(f => !listed.has(f.slice(7))); add(old.length, `PDFs from an earlier build that the app no longer offers. Take them out of the project and of the live page: ${some(old)}`);
add(!has('teacher-keys/pdf/keys.pdf'), 'The answer keys (teacher-keys/pdf/keys.pdf)');
const bolt = new Function(read('assets/teach/plans.js').replace(/export const/g, 'const') + ';return PLANS')(), en = x => (x && x.en) || x, stale = lessons.filter(x => (bolt[`${x.w}-${x.n}`] || {}).title !== `${x.code} ${en(x.l.title)}`); add(stale.length, `Bolt has no plan, or an old one, for ${some(stale.map(x => x.code))}: node tools/build_teach.js`);
const all = files('assets'), size = all.reduce((n, f) => n + fs.statSync(path.join(ROOT, f)).size, 0) / 1048576; console.log(`\n${all.length} files, ${size.toFixed(0)} MB (one page on claude.ai holds 511 files and 256 MB)`); add(all.length > 511 || size > 256, 'Too much for one page on claude.ai');

console.log(todo.length ? '\nStill to do\n' + todo.map(x => '  - ' + x).join('\n') : '\nNothing is left to do. Now the tests, then the live page.'); process.exitCode = todo.length ? 1 : 0;
