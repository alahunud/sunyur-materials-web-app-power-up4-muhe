// Lists what audio is missing from the generated manifest (src/content/95_generated_audio.js).
// usage: node tools/audio_todo.js > work/audio/todo.json
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const dir = path.join(root, 'src', 'content');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();
const sandbox = { console }; sandbox.window = sandbox; vm.createContext(sandbox);
vm.runInContext(files.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join(''), sandbox, { filename: 'content.js' });
vm.runInContext(fs.readFileSync(path.join(root, 'src/app/10_helpers.js'), 'utf8'), sandbox, { filename: 'helpers.js' });
const SY = sandbox.SY;
// existing manifest (95_generated_audio.js is part of the content set)
const A = SY.audio;
const out = { dialogues: [], passages: [], sprites: [], stats: {} };
Object.keys(SY.dialogues).forEach(id => { if (!(('d_' + id) in A.dur)) out.dialogues.push({ id, title: SY.dialogues[id].title, cast: SY.dialogues[id].cast, lines: SY.dialogues[id].lines }); });
Object.keys(SY.passages).forEach(id => { if (!(('p_' + id + '.f') in A.dur)) out.passages.push({ id, title: SY.passages[id].title, paras: SY.passages[id].paras, verse: !!SY.passages[id].verse }); });
// every utterance the app can play as a sprite
const say = sandbox.collectSay(SY);
const have = A.spr.f.map; const seen = {};
const add = (text, src) => { const k = sandbox.sayKey(text); if (!k || seen[k]) return; seen[k] = 1; if (!(k in have)) out.sprites.push({ key: k, text: String(text), src }); };
say.forEach(x => add(x.text, 'u' + x.u));
(SY.speak.cards || []).forEach(c => add(c.q, 'cards'));
out.stats = { dialogues: out.dialogues.length, passages: out.passages.length, sprites: out.sprites.length, spriteChars: out.sprites.reduce((a, b) => a + b.text.length, 0), existingSprites: Object.keys(have).length };
process.stdout.write(JSON.stringify(out));
