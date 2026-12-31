/* HTML string -> A4 PDF through Chromium (A4, page numbers in the footer). Usage: const r = await openRenderer(); await r.pdf(html, outFile, {footer}); await r.close(); */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { ROOT, footerTpl, paint } = require('./lib.js');
const { C } = require('../course.js');
const TMP = path.join(ROOT, 'work', 'pdf_tmp');

async function openRenderer() {
  fs.mkdirSync(TMP, { recursive: true });
  const browser = await chromium.launch();
  let n = 0;
  return {
    async pdf(html, outFile, { footer, maxZoom } = {}) {
      const f = path.join(TMP, `r${process.pid}_${++n}.html`);
      fs.writeFileSync(f, paint(html));
      const page = await browser.newPage({ viewport: { width: 695, height: 1000 } });
      await page.goto('file://' + f, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      // fit every .sheet on one page: largest zoom (<= max) whose height fits the printable area
      const fit = await page.evaluate(({ max, min, limit }) => {
        const out = [];
        document.querySelectorAll('.sheet').forEach((el, i) => {
          let z = max, h = 0;
          for (; z >= min; z = Math.round((z - 0.02) * 100) / 100) { el.style.setProperty('--z', z); h = el.getBoundingClientRect().height; if (h <= limit) break; }
          out.push({ i, z, h: Math.round(h), ok: h <= limit });
        });
        return out;
      }, { max: maxZoom || 1.08, min: 0.7, limit: 1000 });
      const bad = fit.filter(x => !x.ok);
      if (bad.length) console.warn('  does not fit one page:', JSON.stringify(bad));
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      await page.pdf({
        path: outFile, format: 'A4', printBackground: true,
        margin: { top: '12mm', bottom: '14mm', left: '13mm', right: '13mm' },
        displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: paint(footerTpl(footer || `Sunyur e-Learning · ${C.name}`))
      });
      await page.close(); fs.unlinkSync(f);
      return fit;
    },
    async close() { await browser.close(); }
  };
}
module.exports = { openRenderer, TMP };
