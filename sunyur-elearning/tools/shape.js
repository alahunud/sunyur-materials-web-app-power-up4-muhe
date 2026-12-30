const { loadSY } = require('./load_content');
const SY = loadSY();
const stageKeys = new Set(), blockTypes = {}, exTypes = {};
SY.units.forEach(u => {
  console.log(`\n## U${u.n} ${u.title.en} | img=${u.img} tone=${u.tone} | keys: ${Object.keys(u).join(',')}`);
  u.lessons.forEach(l => {
    const st = l.stages.map(s => s.k + '(' + s.blocks.map(b => b.b + (b.b === 'ex' ? ':' + b.items.length : '')).join(',') + ')').join(' ');
    console.log(`  ${l.id} [${l.mins}m] ${l.title.en} :: ${st}`);
    l.stages.forEach(s => { stageKeys.add(s.k); s.blocks.forEach(b => { blockTypes[b.b] = (blockTypes[b.b] || 0) + 1; if (b.b === 'ex') b.items.forEach(it => { exTypes[it.t] = (exTypes[it.t] || 0) + 1; }); }); });
  });
});
console.log('\nstage keys:', [...stageKeys].join(', '));
console.log('block types:', JSON.stringify(blockTypes));
console.log('exercise types:', JSON.stringify(exTypes));
console.log('passages:', Object.keys(SY.passages).join(', '));
console.log('dialogues:', Object.keys(SY.dialogues).join(', '));
console.log('toolkit keys:', SY.toolkit.map(t => t.key + '(u' + t.u + ')').join(', '));
console.log('glossary entries:', SY.glossary.length);
console.log('speak keys:', Object.keys(SY.speak).join(', '));
console.log('think/args/detect/pics:', SY.think.length, SY.args.length, SY.detect.length, SY.pics.length);
console.log('test keys:', Object.keys(SY.test).join(', '));
