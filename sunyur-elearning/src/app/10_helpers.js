/* DOM-free helpers. Also evaluated by the audio build tool, so keep this file free of browser APIs. */
const NUMW = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
const MINW = { 5: 'five', 10: 'ten', 20: 'twenty', 25: 'twenty-five' };

function timeWords(tm) {
  const p = String(tm).split(':'); const h = +p[0], m = +p[1];
  if (m === 0 && h === 0) return 'midnight';
  if (m === 0 && h === 12) return 'midday';
  const hw = NUMW[h % 12], nw = NUMW[(h + 1) % 12];
  if (m === 0) return hw + " o'clock";
  if (m === 15) return 'quarter past ' + hw;
  if (m === 30) return 'half past ' + hw;
  if (m === 45) return 'quarter to ' + nw;
  if (m < 30) return (MINW[m] || m) + ' past ' + hw;
  return (MINW[60 - m] || (60 - m)) + ' to ' + nw;
}

function sayKey(s) {
  return String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function galleryWord(label) { return String(label).replace(/^[a-z]\s{2,}/, ''); }

/* Every short utterance the app can play, grouped by unit (for audio sprites). */
function collectSay(SY) {
  const out = []; const seen = {};
  const add = (text, u) => { const k = sayKey(text); if (!k || seen[k]) return; seen[k] = 1; out.push({ key: k, text: String(text), u }); };
  SY.units.forEach((unit, ui) => unit.lessons.forEach(l => l.stages.forEach(s => s.blocks.forEach(b => {
    const u = ui + 1;
    if (b.b === 'clocks') b.items.forEach(tm => add(timeWords(tm), u));
    if (b.b === 'gallery') b.items.forEach(g => add(galleryWord(g[1]), u));
    if (b.b === 'ex') b.items.forEach(it => {
      if (it.say) add(it.say, u);
      if (it.sayItems) it.items.forEach(x => add(x[0], u));
    });
  }))));
  SY.glossary.forEach(g => { add(g[0], g[2]); add(g[6], g[2]); });
  SY.toolkit.forEach(tk => tk.ex.forEach(e => { if (!/[→·]/.test(e[1]) && !/…/.test(e[1])) add(e[1], tk.u); }));
  const sp = SY.speak;
  if (sp) {
    sp.rescue.forEach(x => add(x, 7)); sp.shadow.forEach(x => add(x.t, 7));
    sp.roles.forEach(r => r.turns.forEach(x => { add(x.a, 7); add(x.m, 7); }));
    sp.talks.forEach(x => add(x.m, 7)); sp.pics.forEach(x => add(x.m, 7));
    sp.sounds.forEach(g => g.pairs.forEach(pr => { add(pr[0], 7); add(pr[1], 7); }));
    sp.twisters.forEach(x => add(x.t, 7)); sp.ed.forEach(g => g.t.forEach(w => add(w, 7)));
    Object.keys(sp.lesson).forEach(k => add(sp.lesson[k].m, 7));
  }
  return out;
}



