/* Lesson plans Weeks 5-12: one PDF per week (5 pages), plus the pack of 40. Output: work/pdf_out/pdf/plans/*.pdf, meta_plans.json */
const fs = require('fs'), path = require('path');
const { loadSY } = require('../load_content.js');
const { ROOT, teacherData } = require('./lib.js');
const { planHTML, wrap } = require('./plan.js');
const { openRenderer } = require('./render.js');
const OUT = path.join(ROOT, 'work', 'pdf_out');

(async () => {
  const SY = loadSY();
  const tk = {}; SY.toolkit.forEach(g => tk[g.key] = g.title.en);
  const only = process.argv[2] ? +process.argv[2] : 0;
  const r = await openRenderer(); const meta = []; const all = [];
  for (let wk = 5; wk <= 12; wk++) {
    const data = teacherData('u' + wk); const unit = SY.units[wk - 1];
    const pages = [];
    data.forEach((d, i) => {
      const lesson = unit.lessons.find(x => x.id === d.lesson);
      if (!lesson) throw new Error('no lesson ' + d.lesson);
      const cue = SY.speak.cues.find(c => c.u === d.lesson);
      const qs = SY.speak.cards.filter(c => c.cat === 'w' + wk);
      const quick = [qs[i % qs.length], qs[(i + 3) % qs.length]];
      pages.push(planHTML({ SY, tk, wk, unitTitle: unit.title.en, plan: d.plan, hw: d.hw, cue, quick, lesson, id: d.id }));
    });
    all.push(...pages);
    if (only && only !== wk) continue;
    const file = `pdf/plans/Lesson_Plans_Week${wk}.pdf`;
    const fit = await r.pdf(wrap(pages.join(''), `Lesson plans Week ${wk}`), path.join(OUT, file), { footer: `Sunyur e-Learning · Lesson plans · Week ${wk}`, maxZoom: 1.0 });
    meta.push({ id: 'PLAN' + wk, file, wk, unit: unit.title.en, z: fit.map(f => f.z), h: fit.map(f => f.h) });
    console.log('W' + wk, JSON.stringify(fit.map(f => [f.z, f.h])));
  }
  if (!only) {
    await r.pdf(wrap(all.join(''), 'Lesson plans Weeks 5-12'), path.join(OUT, 'pdf/plans/Lesson_Plans_Weeks_5-12.pdf'), { footer: 'Sunyur e-Learning · Lesson plans · Weeks 5–12', maxZoom: 1.0 });
    fs.writeFileSync(path.join(OUT, 'meta_plans.json'), JSON.stringify(meta, null, 1));
  }
  await r.close();
})();
