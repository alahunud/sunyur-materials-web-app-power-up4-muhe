const { loadSY } = require('./load_content');
const SY = loadSY();
const seen = {};
const cut = (s, n = 420) => (s.length > n ? s.slice(0, n) + '…' : s);
SY.units.forEach(u => u.lessons.forEach(l => l.stages.forEach(s => s.blocks.forEach(b => {
  const key = b.b === 'ex' ? 'ex:' + (b.items[0] && b.items[0].t) : b.b;
  if (!seen[key]) { seen[key] = 1; const o = JSON.parse(JSON.stringify(b)); if (o.items && o.items.length > 2) o.items = o.items.slice(0, 2); console.log(`--- ${key} (${l.id}/${s.k})\n` + cut(JSON.stringify(o))); }
  if (b.b === 'ex') b.items.forEach(it => { const k2 = 'item:' + it.t; if (!seen[k2]) { seen[k2] = 1; console.log(`   ~~ ${k2}: ` + cut(JSON.stringify(it), 700)); } });
}))));
