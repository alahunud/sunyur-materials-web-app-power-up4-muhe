// The Word card: the words of this lesson, one at a time. Large, with the beats to clap, the course's own recorded voice, and the
// meaning when you ask for it. "Again" brings a word back later. "Clear" ticks it off, and the card remembers that for next time.
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CSS = `
.lw{display:grid;gap:12px}.lw .btn{padding-inline:12px;white-space:nowrap}.lw .t{display:flex;justify-content:space-between;gap:12px;color:var(--mut);font-size:14px;font-weight:600}.lw .t span:last-child{white-space:nowrap}
.lw .w{font-weight:800;font-size:46px;letter-spacing:-.025em;line-height:1.06;text-align:center;overflow-wrap:anywhere;padding-top:6px}.lw .w.long{font-size:34px}
.lw .b{display:flex;justify-content:center;align-items:center;gap:9px;height:44px}.lw .b i{width:16px;height:16px;border-radius:50%;background:#12b8a2}.lw .b i.s{width:38px;height:38px;background:#ff4b2b}.lw .b u{width:13px}
.lw .b i.hit{animation:lwhit .34s cubic-bezier(.3,1.6,.5,1)}@keyframes lwhit{35%{transform:translateY(-9px) scale(1.28)}}
.lw .m{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;align-items:center;background:var(--soft);border-radius:13px;padding:12px 14px;font-size:16.5px;line-height:1.35}.lw .m p{grid-column:2}.lw .m.np p{grid-column:1/-1}
.lw .m .p{grid-row:1/span 3;width:74px;height:74px;border-radius:12px;object-fit:cover;display:grid;place-items:center;font-size:52px;line-height:1}.lw .m .d{font-weight:700}.lw .m .x{color:var(--mut)}.lw .m .tr{font-weight:700;font-size:19px}
.lw .k{background:#ffb627;color:#1c1a17}.lw .g{background:#0d7a41;color:#fff}
.lw .o{display:flex;gap:4px}.lw .o button{flex:1;height:30px;display:grid;align-items:center}.lw .o button::before{content:"";height:12px;border-radius:6px;background:var(--line)}.lw .o .ok::before{background:#17a35b}.lw .o [aria-current]::before{box-shadow:0 0 0 2.5px var(--paper),0 0 0 5px var(--ink)}
`;

/** `id()` is the lesson on screen, `plans` and `beats` come from plans.js, and `A` is what the app offers (see app/92_teach.js). */
export const wordCard = (HD, A, { id, plans, beats }) => ({
  name: 'Lesson words', icon: 'case-sensitive', cat: 'lang', get w() { return Math.min(410, innerWidth - 14); }, big: 1.5, c: '#ff4b2b', tip: 'The words of this lesson: hear them, clap the beats, tick them off.',
  build(box, api, saved) {
    saved.clear ??= {}; let les = '', list = [], at = 0, clap = 0;
    const btn = (k, cls, ic, label) => `<button type="button" class="btn ${cls}" data-k="${k}">${ic ? `<svg class="i" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HD.icons[ic]}</svg>` : ''}<span>${label}</span></button>`;
    box.innerHTML = `<style>${CSS}</style><div class="lw"><p class="t"><span></span><span></span></p><p class="w" lang="en" aria-live="polite"></p><div class="b" role="img"></div>
      <div class="row">${btn('hear', 'wide', 'volume-2', 'Hear it')}${btn('slow', 'quiet', '', 'Slowly')}${btn('beat', 'quiet', '', 'Beats')}${btn('mean', 'quiet', '', 'Meaning')}</div>
      <div class="m" hidden></div><div class="row">${btn('again', 'wide k', 'rotate-ccw', 'Again')}${btn('clear', 'wide g', 'check', 'Clear')}</div><div class="o" role="group" aria-label="All the words"></div></div>`;
    const $ = s => box.querySelector(s), [name, count] = box.querySelectorAll('.t span'), word = $('.w'), dots = $('.b'), mean = $('.m'), all = $('.o'), key = k => $(`[data-k=${k}]`);
    const ok = () => (saved.clear[les] ||= []), left = () => list.filter(w => !ok().includes(w)), fin = () => list.length > 0 && !left().length && at < 0;
    const show = (open = false) => {
      clearTimeout(clap); const w = list[at], end = fin(), p = end ? 'O' : beats[w] || 'O', n = p.replace(/ /g, '').length, strong = [...p.replace(/ /g, '')].map((c, k) => (c === 'O' ? ['first', 'second', 'third', 'fourth', 'fifth'][k] : '')).filter(Boolean);
      name.textContent = plans[les].title; count.textContent = `${list.length - left().length} of ${list.length} clear`; word.textContent = end ? `All ${list.length} words are clear` : w; word.classList.toggle('long', end || w.length > 13);
      dots.style.visibility = end ? 'hidden' : ''; dots.innerHTML = [...p].map(c => (c === ' ' ? '<u></u>' : `<i class="${c === 'O' ? 's' : ''}"></i>`)).join(''); dots.setAttribute('aria-label', n === 1 ? 'One beat' : `${n} beats. Strong: the ${strong.join(' and the ')}`);
      mean.hidden = !open || end; key('mean').setAttribute('aria-pressed', String(!mean.hidden)); for (const k of ['hear', 'slow', 'beat', 'mean', 'clear']) key(k).disabled = end; key('again').lastElementChild.textContent = end ? 'Start again' : 'Again';
      all.innerHTML = list.map((x, k) => `<button type="button" data-w="${k}" class="${ok().includes(x) ? 'ok' : ''}" aria-label="${esc(x)}${ok().includes(x) ? ', clear' : ''}"${k === at ? ' aria-current="true"' : ''} data-tip="${esc(x)}"></button>`).join('');
      if (!mean.hidden) { const m = A.word(w), pic = m.img ? `<img class="p" src="${esc(m.img)}" alt="">` : m.glyph ? `<span class="p" aria-hidden="true">${esc(m.glyph)}</span>` : ''; mean.classList.toggle('np', !pic); mean.innerHTML = `${pic}<p class="d">${esc(m.def || w)}</p>${m.tr ? `<p class="tr" lang="${esc(m.lang)}" dir="auto">${esc(m.tr)}</p>` : ''}${m.ex ? `<p class="x">${esc(m.ex)}</p>` : ''}`; api.keep?.(); }
    };
    /** The next word that is not clear yet, going round. -1 when all of them are. */
    const next = () => { for (let k = 1; k <= list.length; k++) { const j = (Math.max(at, -1) + k + list.length) % list.length; if (!ok().includes(list[j])) return j; } return -1; };
    const beat = () => { const d = [...dots.children]; let k = 0; const step = () => { const n = d[k++]; if (!n) return; if (n.tagName === 'I') { const s = n.className.includes('s'); n.classList.remove('hit'); void n.offsetWidth; n.classList.add('hit'); HD.play(s ? 'pop' : 'tick'); clap = setTimeout(step, s ? 430 : 290); } else clap = setTimeout(step, 170); }; clearTimeout(clap); step(); };
    const load = () => { const now = id(); if (now === les || !plans[now]) return; les = now; list = plans[les].words; at = -1; at = next(); show(); };
    box.onclick = e => {
      const w = e.target.closest('[data-w]'), k = e.target.closest('[data-k]')?.dataset.k; if (w) { at = +w.dataset.w; show(); all.children[at].focus({ preventScroll: true }); return; } if (!k) return;
      if (k === 'hear') A.say(list[at]); else if (k === 'slow') A.saySlow(list[at]); else if (k === 'beat') beat(); else if (k === 'mean') { show(mean.hidden); if (!mean.hidden) A.words().then(() => { if (!mean.hidden) show(true); }, () => { }); } // the meaning at once, its picture as soon as the dictionary is here
      else if (k === 'again') { if (fin()) saved.clear[les] = []; at = next(); show(); }
      else if (k === 'clear') { if (!ok().includes(list[at])) ok().push(list[at]); HD.play('ding'); at = next(); show(); if (at < 0) { const r = box.getBoundingClientRect(); HD.fx.confetti({ x: r.left + r.width / 2, y: r.top + 60, n: 90, power: 9 }); HD.play('tada'); key('again').focus({ preventScroll: true }); } }
    };
    A.words().catch(() => { }); load(); const off = [HD.on('surface', load), HD.on('lesson', load)]; api.close = () => { clearTimeout(clap); off.forEach(f => f()); };
  }
});
