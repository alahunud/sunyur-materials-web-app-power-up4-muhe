/* Render the 40 homework sheets (Weeks 5-12) + the pack. Output: work/pdf_out/pdf/hw/*.pdf and work/pdf_out/meta_hw.json */
const fs = require('fs'), path = require('path');
const { loadSY } = require('../load_content.js');
const { homeworkHTML, docHTML, ROOT, teacherData } = require('./lib.js');
const { openRenderer } = require('./render.js');
const OUT = path.join(ROOT, 'work', 'pdf_out');
const slug = s => String(s).replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');

(async () => {
  const SY = loadSY();
  const only = process.argv[2]; // e.g. "5.2" to render a single sheet
  const r = await openRenderer();
  const meta = []; const all = [];
  for (let wk = 5; wk <= 12; wk++) {
    const data = teacherData('u' + wk);
    const unit = SY.units[wk - 1].title.en;
    for (const sh of data) {
      const html = homeworkHTML(sh.hw ? { id: sh.id, ...sh.hw } : sh, unit, wk);
      all.push(html);
      if (only && only !== sh.id) continue;
      const file = `pdf/hw/HW_${sh.id}_${slug(sh.hw.title)}.pdf`;
      const fit = await r.pdf(docHTML(html, `Homework ${sh.id}`), path.join(OUT, file), { footer: `Sunyur e-Learning · Homework ${sh.id} · Murphy` });
      meta.push({ id: 'HW' + sh.id, file, title: sh.hw.title, sub: sh.hw.sub, wk, z: fit[0].z, h: fit[0].h });
    }
  }
  if (!only) {
    await r.pdf(docHTML(all.join(''), 'Homework Weeks 5-12'), path.join(OUT, 'pdf/hw/Homework_Weeks_5-12_40_Sheets.pdf'), { footer: 'Sunyur e-Learning · Homework pack · Weeks 5–12 · Murphy' });
    fs.writeFileSync(path.join(OUT, 'meta_hw.json'), JSON.stringify(meta, null, 1));
  }
  await r.close();
  console.log(meta.map(m => `${m.id} z=${m.z} h=${m.h}`).join('\n'));
})();
