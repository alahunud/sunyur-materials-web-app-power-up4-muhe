/* Attach a solo speaking task to every lesson: reuse the lesson's own speak block when it has one
   (so saved ticks stay valid), otherwise add one at the end of the last stage. */
SY.units.forEach(u => u.lessons.forEach(l => {
  if (!SY.speak.lesson[l.id]) return;
  let hit = null;
  l.stages.forEach(s => s.blocks.forEach(b => { if (b.b === 'speak' && !hit) hit = b; }));
  if (hit) hit.solo = l.id; else l.stages[l.stages.length - 1].blocks.push({ b: 'speak', id: l.id + 'x', solo: l.id });
}));

