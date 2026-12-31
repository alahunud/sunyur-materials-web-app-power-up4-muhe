/* Start the app of a new student from this one.

     node tools/new_student.js <folder> "<Name>" ["<the name in Arabic>"] [--look=reef]

   <folder> is a new folder, or the empty repository of the new course. It gets the whole app with its tests and PDF scripts, the teaching
   tools (Hover Deck and Bolt), and a small sample course: one week, three lessons, an invented student. The sample shows every kind of
   content once. Each of its files says STARTER: in the first line. Write the new student's course in its place and delete that line.
   The look is one of the files in starter/looks: arcade, blossom, garden, medina, reef or studio (Murphy's). It becomes src/css/20_look.css.
   node tools/ready.js, in the new folder, says what is still to do.

   Nothing in this folder changes. Nothing that exists in the new one is overwritten. If a place in the app's code no longer looks the way
   this script expects, it says which one and writes nothing: correct the list below. */
const fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..'), KIT = path.join(APP, '..', 'hoverdeck-kit', 'hoverdeck'), START = path.join(APP, 'starter');
const stop = why => { console.error(why); process.exit(1); };
const words = process.argv.slice(2).map(x => x.trim()), [folder, name, arabic] = words.filter(x => !x.startsWith('--')), LOOKS = fs.readdirSync(path.join(START, 'looks')).map(f => f.slice(0, -4)), look = (words.find(x => x.startsWith('--look=')) || '--look=reef').slice(7).toLowerCase();
if (!folder || !name || words.some(x => x.startsWith('--') && !x.startsWith('--look='))) stop('node tools/new_student.js <folder> "<Name>" ["<the name in Arabic>"] [--look=reef]');
if (!LOOKS.includes(look)) stop(`There is no look called ${look}. Take one of these: ${LOOKS.join(', ')}. Its colours can be changed later.`);
const file = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, ''), save = file.toLowerCase(), nameAr = arabic || name;
if (!file) stop('Write the name in Latin letters first. The name in Arabic comes after it.');
const OUT = path.resolve(folder); for (const d of ['sunyur-elearning', 'hoverdeck-kit']) if (fs.existsSync(path.join(OUT, d))) stop(`${path.join(OUT, d)} is there already. Nothing was changed.`);
if (!fs.existsSync(KIT)) stop('The folder hoverdeck-kit/hoverdeck is missing. Take the whole repository, not only this folder.');

const read = p => fs.readFileSync(path.join(APP, p), 'utf8'), texts = new Map(), copies = [], q = s => JSON.stringify(s), strip = s => s.replace(/[&<>]/g, '');
const list = (dir, skip = () => false, at = '') => fs.readdirSync(path.join(dir, at), { withFileTypes: true }).flatMap(e => { const p = path.posix.join(at, e.name); return skip(p) ? [] : e.isDirectory() ? list(dir, skip, p) : [p]; });
/** the text with every change made: [the old words, the new ones or a function, how often the old ones are there] */
function change(p, text, list) {
  for (const [a, b, n = 1] of list) { const k = typeof a === 'string' ? text.split(a).length - 1 : (text.match(new RegExp(a, a.flags.replace('g', '') + 'g')) || []).length; if (k !== n) stop(`${p}: this is there ${k} times, not ${n}. Nothing was written.\n${a}`); text = typeof a === 'string' ? text.split(a).join(b) : text.replace(new RegExp(a, a.flags.replace('g', '') + 'g'), typeof b === 'function' ? b : () => b); }
  return text;
}

/* ── the app's code: Murphy's words and numbers become the ones of SY.course ── */
const CODE = {
  'app/20_core.js': [["const SYD = window.SY;", "const SYD = window.SY, CO = SYD.course;"], ["const KEY = 'sunyur.elc.v1';", "const KEY = CO.save + '.elc.v1';"], ["name: 'Murphy', v2", "name: CO.name, v2"], ["ST.name = 'Murphy';", "ST.name = CO.name;"],
    ["['zh', '中', '中文']];", "['zh', '中', '中文']].filter(l => CO.langs.includes(l[0]));\nif (!LANGS.some(l => l[0] === ST.lang)) ST.lang = 'en';\nfor (const l of ['ar', 'zh']) document.documentElement.classList.toggle('no-' + l, !CO.langs.includes(l)); // 10_app.css hides the texts of a language that this student does not need"]],
  'app/30_exercise.js': [["it.lvl === 'B1' && !test ? '<span class=\"chip b1\">B1</span>' : ''", "it.lvl === CO.goal && !test ? `<span class=\"chip b1\">${CO.goal}</span>` : ''"]],
  'app/50_translator.js': [[/^const PHOTOW = \{[^]*?\};$/m, 'const PHOTOW = CO.wordPhotos;'], ["learner at A2-B1 level", "learner at ' + CO.now + '-' + CO.goal + ' level"]],
  'app/60_views.js': [
    ['r="23.5" fill="#0b0807"', 'r="23.5" fill="var(--hard)"'], [/^const TICK = \[\[.*;$/m, 'const TICK = CO.ticker;'], [/^const missionStages = .*\n/m, ''],
    ["[[0, 4, 'home.part1'], [4, 8, 'home.part2'], [8, 12, 'home.part3']]", 'CO.parts.map(([b, title], i) => [i ? CO.parts[i - 1][0] : 0, b, title])'], ['<h3>${t(k)}</h3>', '<h3>${esc(tl(k))}</h3>'],
    ["ST.name || 'Murphy'", 'ST.name || CO.name'], ["slice(0, 24) || 'Murphy'", 'slice(0, 24) || CO.name'],
    [`\${imgSrc('dressup')}" alt="" style="object-position:50% 25%"`, '${imgSrc(CO.hero[0])}" alt="" style="object-position:${CO.hero[1]}"'],
    [/^ *\$\{tile\('mission'.*\n/m, ''], ["'progress', 'mission', ", "'progress', "], [/^ *case 'mission': .*\n/m, ''], [/^function vMission\(\) \{[^]*?^\}\n/m, ''],
    ['<span class="chip">A2</span><span class="chip b1">B1</span>', '<span class="chip">${CO.now}</span><span class="chip b1">${CO.goal}</span>'],
    [/ · (<(bdi|span) lang="(ar|zh)"[^>]*>(?:(?!<\/\2>).)*<\/\2>)/, (all, text, tag, l) => `<span class="l-${l}"> · ${text}</span>`, 8],
    ['Complete all five lessons in Unit 1', 'Complete all the lessons in Unit 1'], ['أكمل الدروس الخمسة في الوحدة الأولى', 'أكمل جميع دروس الوحدة الأولى'], ['完成第一单元的全部五节课', '完成第一单元的所有课程']
  ],
  'app/65_tourbook.js': [["/* Tour Book (Weeks 5–12): the last lesson of each week is one page of the book.", "/* The student's own book (SY.course.book): the last lesson of each week is one page of it."], ['page: it.tb - 4', 'page: it.tb'], ["ST.name || 'Murphy'", 'ST.name || CO.name'], ["'Murphy_Tour_Book.txt'", "CO.file + '_' + CO.book.en.replace(/\\W+/g, '_') + '.txt'"]],
  'app/80_speak.js': [["(SPX().mode === 'cue' ? 'cue' : 'rec')", "((SPX().mode || CO.speak) === 'cue' ? 'cue' : 'rec')"], ["['', 'A2', 'A2+', 'B1']", "['', CO.now, CO.now + '+', CO.goal]"], ["(i + 1)), ['design', 'think'])", '(i + 1)), Object.keys(CO.cats))'], ['Murphy has one card', 'The student has one card']],
  'app/85_downloads.js': [["'Murphy_Homework/Week'", "CO.file + '_Homework/Week'"], ["'Murphy_Homework_All_60.zip'", "CO.file + '_Homework_All_' + hw.length + '.zip'"]],
  'app/90_test.js': [
    ["['A2', 'B1'].forEach", '[CO.now, CO.goal].forEach'], ['lv = { A2: [0, 0], B1: [0, 0] }', 'lv = { [CO.now]: [0, 0], [CO.goal]: [0, 0] }'], ["lv[it.lvl || 'A2']", 'lv[it.lvl || CO.now]', 2],
    ['b1 = lv.B1[1] ? lv.B1[0] / lv.B1[1] : 0', 'b1 = lv[CO.goal][1] ? lv[CO.goal][0] / lv[CO.goal][1] : 0'],
    [/^function bandFor\(pct, b1\) \{[^]*?^\}$/m, `/* the band of the score. The two highest also need enough goal-level answers right */\nfunction bandFor(pct, b1) {\n  const B = SYD.test.bands; let i = 0; B.forEach((b, n) => { if (pct >= b.min) i = n; });\n  if (i === B.length - 1 && b1 < 0.65) i--; if (i === B.length - 2 && b1 < 0.45) i--;\n  return B[i].id;\n}`],
    ['${r.lv.A2[0]} / ${r.lv.A2[1]}', "${r.lv[CO.now].join(' / ')}"], ['${r.lv.B1[0]} / ${r.lv.B1[1]}', "${r.lv[CO.goal].join(' / ')}"], ['A2 questions ${r.lv.A2[0]}/${r.lv.A2[1]} · B1 questions ${r.lv.B1[0]}/${r.lv.B1[1]}', "${CO.now} questions ${r.lv[CO.now].join('/')} · ${CO.goal} questions ${r.lv[CO.goal].join('/')}"],
    ["it.lvl === 'B1' ? ' b1' : ''", "it.lvl === CO.goal ? ' b1' : ''"], ["${it.lvl || 'A2'}", '${it.lvl || CO.now}'], ["imgSrc('students2')", 'imgSrc(CO.testPhoto)'], ['Photo: Vitaly Gariev / Unsplash', 'Photo: ${esc(SYD.photos[CO.testPhoto])} / Unsplash']
  ],
  'app/92_teach.js': [["'sunyur.teach'", "CO.save + '.teach'", 3], ["tourbook: 'Tour Book'", 'tourbook: CO.book.en'], ['Murphy sees the button', 'The student sees the button']],
  'app/95_splash.js': [
    ["'sunyur.in'", "CO.save + '.in'", 2], ["ST.name || 'Murphy'", 'ST.name || CO.name'],
    [/^  const C = \{ ink: .*\};$/m, "  const css = getComputedStyle(sp), c = k => css.getPropertyValue('--' + k).trim(); // the colours of css/20_look.css\n  const C = { ink: c('bg'), ox: c('s2'), ox2: c('s3'), brick: c('jade'), verm: c('verm'), orange: c('orange'), amber: c('amber'), copper: c('s4'), teal: c('teal'), jade: c('line2'), cream: c('ink') }, veil = a => `rgba(${[1, 3, 5].map(i => parseInt(C.ink.slice(i, i + 2), 16)).join()},${a})`;"],
    ["'rgba(255,243,224,' + (0.95 * (1 - boost)) + ')'", 'veil(0.95 * (1 - boost))'], ["'rgba(255,243,224,' + (0.86 * (1 - boost)) + ')'", 'veil(0.86 * (1 - boost))'], ["'rgba(255,243,224,0)'", 'veil(0)'], ["'rgba(120,50,10,' + (0.03", "'rgba(20,40,60,' + (0.03"],
    ["['#f2a23c', '#cf3d1e', '#2f8570', '#d3792f'][i % 4]", '[C.amber, C.verm, C.teal, C.orange][i % 4]'], ['stroke="#f2a23c"', 'stroke="${C.amber}"'], ['stroke="#2f8570"', 'stroke="${C.teal}"'],
    ['if (nm) nm.textContent = who;', "if (nm) nm.textContent = who; $('#enter .tr').innerHTML = LANGS.slice(1).map(([l]) => `<span lang=\"${l}\">${{ ar: 'أهلاً بك', zh: '欢迎' }[l]}</span>`).join(' · ');"]
  ],
  'shell/00_head.html': [['<title>Sunyur e-Learning Center</title>', `<title>${strip(name)} · Sunyur e-Learning Center</title>`]],
  'shell/20_body.html': [['<b class="nm" lang="en">Murphy</b>', `<b class="nm" lang="en">${strip(name)}</b>`]]
};
/* the welcome screen takes its colours from the look, and so do the dark frames of photos */
const SPLASH = { '#fff3e0': 'bg', '#2a130c': 'ink', '#ffd9b0': 's1', '#c8260c': 'verm-t', '#ff4b2b': 'verm', '#12b8a2': 'teal', '#fffdf8': 'card', '#ffe7a8': 's4', '#5b3a2b': 'fg2' }, FRAME = { '#0b0807': 'hard', '#120d0a': 'hard', '#e9d8c2': 'on-dark', '#cdbba6': 'on-dark' };
const paint = (css, map) => css.replace(/#[0-9a-f]{6}\b/g, h => (map[h] ? `var(--${map[h]})` : h));
const lines = change('css/10_app.css', read('src/css/10_app.css'), [['.teachbtn[aria-pressed="true"]{background:#2a130c;color:#ffc65c}', '.teachbtn[aria-pressed="true"]{background:var(--hard);color:var(--amber)}'], ['course parts and the Tour Book', 'course parts and the student\'s own book'],
  ['.opt.ok .k{background:var(--ok);border-color:var(--ok);color:#04201a}', '.opt.ok .k{background:var(--ok);border-color:var(--ok);color:var(--on-ok)}'], ['.match button.paired .tag{background:var(--teal);color:#04201a}', '.match button.paired .tag{background:var(--teal);color:var(--on-accent)}'], [/background:var\(--teal\);color:#06211b/, 'background:var(--teal);color:var(--on-accent)', 2], ['[data-theme="dark"] :is(.h-xl,.h-lg) em{color:#ff8a6b}', '[data-theme="dark"] :is(.h-xl,.h-lg) em{color:var(--verm-t)}'],
  [/Murphy/, 'the student', (read('src/css/10_app.css').match(/Murphy/g) || []).length]]).split('\n');
const from = lines.findIndex(l => l.startsWith('.splash{background:#fff3e0')), to = lines.findIndex(l => l.startsWith('.splash-hint{color:#5b3a2b')); if (from < 0 || to < from) stop('css/10_app.css: the light welcome screen is not where it was. Nothing was written.');
texts.set('src/css/10_app.css', lines.map((l, i) => paint(l, i >= from && i <= to ? SPLASH : FRAME)).join('\n').trimEnd() + `\n\n/* a help language that is not in SY.course.langs is not shown anywhere */\n.no-ar :is([lang="ar"],.l-ar),.no-zh :is([lang="zh"],.l-zh){display:none!important}\n.no-ar.no-zh .seg:has([data-act="lang"]){display:none}\n`);
for (const f of list(path.join(APP, 'src'), p => !/^(app|shell)(\/|$)/.test(p) || /^app\/0/.test(p))) texts.set('src/' + f, change(f, read('src/' + f), CODE[f] || []));
texts.set('src/app/08_version.js', read('src/app/08_version.js')); texts.set('src/version.json', '{"n": 0, "at": ""}\n');

/* ── the texts of the interface: one line for each, in three languages. The ones that the new course writes itself (09_i18n_course.js) are left out ── */
const all = new Function(fs.readdirSync(path.join(APP, 'src/app')).filter(f => /^0[0-7]/.test(f)).sort().map(f => read('src/app/' + f)).join('\n').replace("(function(){\n'use strict';", '') + '\nreturn I18N;')();
const own = new Set([...fs.readFileSync(path.join(START, 'app/09_i18n_course.js'), 'utf8').matchAll(/'([\w.]+)': '/g)].map(m => m[1])), old = /^(home\.(eyebrow|title|part\d)|tile\.(mission|arcade|toolkit|glossary)\.\w|m\.(title|lead|open)|sp\.cat\.(w\d+|design|life|past|opinion|future|think)|cu\.tag\.\w+|dl\.g\.hw\d+|band\.\w+\.d)$/;
const rows = Object.keys(all.en).filter(k => !own.has(k) && !old.test(k)).map(k => { const [en, ar, zh] = ['en', 'ar', 'zh'].map(l => String(all[l][k] ?? all.en[k]).replace(/Murphy|ميرفي/g, () => (l === 'ar' ? nameAr : name))); return `  [${q(k)}, ${q(en)}, ${q(ar)}, ${q(zh)}]`; });
texts.set('src/app/00_i18n.js', `\n(function(){\n'use strict';\n/* Every text of the interface: [key, English, Arabic, Chinese]. {name} and the like are filled in by the app. The texts that belong to one\n   course are in 09_i18n_course.js. Learning content stays in English. The Arabic speaks to a boy or a man: for a girl, change the verbs. */\nconst I18N = { en: {}, ar: {}, zh: {} };\n[\n${rows.join(',\n')}\n].forEach(([k, en, ar, zh]) => { I18N.en[k] = en; I18N.ar[k] = ar; I18N.zh[k] = zh; });\n`);

/* ── the content: the parts that fit every student, from Murphy's course ── */
const base = read('src/content/00_base.js'), helpers = base.slice(0, base.indexOf('/* Photo credits')), image = read('src/content/05_photos2.js').match(/^const IMG = .*$/m);
if (!/const W = /.test(helpers) || !image) stop('content/00_base.js or 05_photos2.js: the helpers are not where they were. Nothing was written.');
texts.set('src/content/00_base.js', helpers.replace(/\/\* Sunyur e-Learning Center[^]*?\*\/\n/, '/* The helpers for writing lessons. This file fits every course.\n   M choose · TF true or false · G gap · O put the words in order · S short answer · D dictation · MT match · ST sort · PK pick several · W write */\n') + '/* a photo with its credit line. The names of the photographers are in SY.photos (05_photos.js) */\n' + image[0] + '\n');
const speak = read('src/content/80_speak.js'), more = read('src/content/82_speak2.js'), cut = (t, a, b) => { const i = t.indexOf(a), j = t.indexOf(b, i); if (i < 0 || j < 0) stop(`the speaking parts: ${a} is not where it was. Nothing was written.`); return t.slice(i, j + b.length); };
texts.set('src/content/78_speak_general.js', '/* SPEAK STUDIO: the parts that fit every student. Put the pairs of sounds that this student finds hard first. */\nSY.speak = {};\n\n/* Rescue phrases: always one tap away, so a quiet student never gets stuck */\n' + cut(speak, 'SY.speak.rescue = [', '\n];') + '\n\n/* Picture Talk: the three steps */\n' + cut(speak, 'SY.speak.picSteps = [', '];') + '\n\n/* Sound Lab: two words that differ in one sound */\n' + cut(speak, 'SY.speak.sounds = [', '\n];') + '\n' + cut(more, 'SY.speak.sounds.push(', '\n);') + '\n\n/* tongue twisters */\n' + cut(speak, 'SY.speak.twisters = [', '\n];') + '\n' + cut(more, 'SY.speak.twisters.push(', '\n);') + '\n\n/* the three ways to say -ed */\n' + cut(speak, 'SY.speak.ed = [', '\n];') + '\n');
for (const f of ['content/90_speakblocks.js']) texts.set('src/' + f, read('src/' + f));
texts.set('src/content/95_generated_audio.js', '/* generated by tools/tts.py */\nwindow.SY.audio = ' + JSON.stringify({ dur: {}, spr: { f: { files: [], map: {} }, m: { files: [], map: {} } } }) + ';\n');
texts.set('src/content/96_generated_docs.js', '/* generated by tools/pdf/finish.js */\nwindow.SY.docs = [];\n');
const book = { SY: {} }; new Function('window', read('src/content/97_generated_phrases.js').replace(/\}\)\(\);\s*$/, ''))(book);
const mine = /Murphy|graphic design|I like drawing/, general = book.SY.phrases.filter(p => p[0] !== 'studio' && !mine.test(p[1])).map(p => '  ' + JSON.stringify(p)).join(',\n');

/* ── the sample course ── */
const inJs = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'"), named = (t, put = inJs) => t.replace(/ليلى/g, () => put(nameAr)).replace(/Layla/g, () => put(name)), PLACE = { content: 'src/content', app: 'src/app', pdf: 'tools/pdf/data', 'teacher-keys': 'teacher-keys', img: 'assets/img' };
for (const f of list(START)) {
  const [top, ...rest] = f.split('/'), to = PLACE[top] && `${PLACE[top]}/${rest.join('/')}`; if (!to) continue;
  if (top === 'img') { copies.push([path.join(START, f), to]); continue; }
  let t = named(fs.readFileSync(path.join(START, f), 'utf8'), /\.js$/.test(f) ? inJs : strip);
  if (f === 'content/01_course.js') t = change(f, t, [[/^  name: '.*?',/m, `  name: '${inJs(name)}',`], [/^  file: '.*?',/m, `  file: '${file}',`], [/^  save: '.*?',/m, `  save: '${save}',`]]);
  if (f === 'content/97_phrases.js') t = change(f, t, [['  /* GENERAL */', general]]) + '\n})();\n';
  if (top === 'teacher-keys') t = t.replace(/TEACHER_.*?_Homework/, `TEACHER_${file}_Homework`);
  texts.set(to, t);
}
const LOOK = fs.readFileSync(path.join(START, 'looks', look + '.css'), 'utf8'), colour = k => LOOK.match(new RegExp(`--${k}:(#[0-9a-f]{6})`))[1]; texts.set('src/css/20_look.css', LOOK);
const beats = Object.assign(JSON.parse(read('tools/data/beats.json')), JSON.parse(fs.readFileSync(path.join(START, 'data/beats.json'), 'utf8')));
texts.set('tools/data/beats.json', '{\n' + Object.entries(beats).sort(([a], [b]) => (a < b ? -1 : 1)).map(([w, b]) => `  ${q(w)}: ${q(b)}`).join(',\n') + '\n}\n');

/* ── the tools, the game, the dictionary, the stickers ── */
for (const f of list(path.join(APP, 'tools'), p => /^(new_student\.js|data|pdf\/data|pdf\/build_emotions\.js)$|__pycache__/.test(p))) (/\.(js|py|css|txt)$/.test(f) ? texts.set('tools/' + f, read('tools/' + f)) : copies.push([path.join(APP, 'tools', f), 'tools/' + f]));
for (const f of ['build/wrapper_pre.txt', 'build/wrapper_post.txt', 'assets/teach/index.js', 'assets/teach/words.js']) texts.set(f, read(f));
for (const f of ['assets/data/dict.json', 'assets/game/brawl-bits.html']) copies.push([path.join(APP, f), f]);
texts.set('assets/teach/plans.js', '// Written by tools/build_teach.js from the lessons and the lesson plan PDFs. Until then Bolt works without a plan.\nexport const PLANS = {};\nexport const BEATS = {};\n');
const DESIGN = ['Nice kerning', 'True colours', 'Showtime']; // stickers from Murphy's world
texts.set('assets/teach/stickers.js', read('assets/teach/stickers.js').split('\n').filter(l => !DESIGN.some(n => l.includes(`name: "${n}"`))).join('\n').replace(/,\n\];/, '\n];').replace(/#(2a130c|fff4e2|ffb627|ff8a1f|ff4b2b|12b8a2)\b/g, (_, h) => colour({ '2a130c': 'ink', fff4e2: 'on-dark', ffb627: 'amber', ff8a1f: 'orange', ff4b2b: 'verm', '12b8a2': 'teal' }[h])));
texts.set('tools/build_stickers.py', DESIGN.reduce((t, n) => change('tools/build_stickers.py', t, [[new RegExp(`,\\s*\\('${n}', \\w+, \\([^)]*\\)\\)`), '']]), read('tools/build_stickers.py')));

/* ── the list of the files, in the order of the page ── */
const was = JSON.parse(read('src/manifest.json')), content = [...texts.keys()].filter(k => k.startsWith('src/content/')).map(k => k.slice(4)).sort(), app = [...texts.keys()].filter(k => k.startsWith('src/app/')).map(k => k.slice(4)).sort();
texts.set('src/manifest.json', '[\n' + ['shell/00_head.html', 'css/10_app.css', 'css/20_look.css', 'shell/20_body.html', ...content, 'shell/30_mid.html', ...app, 'shell/40_tail.html'].map(p => ' ' + q(p)).join(',\n') + '\n]\n');
const lost = was.filter(p => /^(app\/[1-9]|shell)/.test(p) && !texts.has('src/' + p)); if (lost.length) stop('not in the new list: ' + lost.join(', '));

/* ── write it all ── */
const write = (to, data) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, data, { flag: 'wx' }); }, HOME = path.join(OUT, 'sunyur-elearning');
for (const [p, t] of texts) write(path.join(HOME, p), t);
for (const [a, p] of copies) write(path.join(HOME, p), fs.readFileSync(a));
for (const f of list(KIT)) write(path.join(OUT, 'hoverdeck-kit/hoverdeck', f), fs.readFileSync(path.join(KIT, f)));
for (const f of ['.gitignore', '.gitattributes']) if (!fs.existsSync(path.join(OUT, f))) write(path.join(OUT, f), fs.readFileSync(path.join(APP, '..', f)));
const about = fs.readFileSync(path.join(START, 'README.md'), 'utf8').replace(/\{name\}/g, name).replace(/\{file\}/g, file); if (!fs.existsSync(path.join(OUT, 'README.md'))) write(path.join(OUT, 'README.md'), about); else write(path.join(HOME, 'README.md'), about);

const left = [...texts].filter(([p, t]) => name !== 'Murphy' && !p.startsWith('tools/') && /Murphy|Muhe|ميرفي|Tour Book|Diversicus|'sunyur\./.test(t.replace(/\/\*\s*STARTER:[^]*?\*\//g, ''))).map(([p]) => p);
console.log(`${name}'s app is in ${HOME}\n${texts.size + copies.length} files of the app and ${list(KIT).length} of Hover Deck and Bolt.${left.length ? '\nMurphy\'s words are still in: ' + left.join(', ') : ''}\n\n  cd "${HOME}"\n  python3 tools/build.py     puts the app together: assets/index.html\n  node tools/ready.js        says what is still to do`);
