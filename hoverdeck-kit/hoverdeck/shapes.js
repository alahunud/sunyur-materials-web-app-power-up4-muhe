// Shape library. Every path is drawn in a 100 x 100 box and stretched to the size of the object.
const poly = pts => 'M' + pts.map(p => p.map(n => +n.toFixed(2)).join(' ')).join('L') + 'Z';
const burst = (n, inner, rot = -90) => poly(Array.from({ length: n * 2 }, (_, i) => { const a = (rot + i * 180 / n) * Math.PI / 180, r = i % 2 ? 50 * inner : 50; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; }));
const scallop = (n, depth = 7) => { let d = ''; for (let i = 0; i <= n; i++) { const a = i * 2 * Math.PI / n - Math.PI / 2, r = 50 - depth; const x = 50 + r * Math.cos(a), y = 50 + r * Math.sin(a), k = 2 * r * Math.sin(Math.PI / n) / 2 * 1.04; d += i ? `A${k.toFixed(2)} ${k.toFixed(2)} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}` : `M${x.toFixed(2)} ${y.toFixed(2)}`; } return d + 'Z'; };

/* id: [name, path, group, options]  options: a = natural width/height, eo = even-odd fill (holes), line = outline only, tx = text area [x,y,w,h] in % */
export const SHAPES = {
  rect: ['Rectangle', 'M0 0H100V100H0Z', 'Basic', { a: 1.5 }],
  round: ['Rounded box', '', 'Basic', { a: 1.6, round: .18 }],
  pill: ['Pill', '', 'Basic', { a: 2.6, round: .5 }],
  ellipse: ['Circle', 'M50 0A50 50 0 1 1 49.99 0Z', 'Basic', { tx: [15, 15, 70, 70] }],
  tri: ['Triangle', 'M50 0L100 100H0Z', 'Basic', { a: 1.15, tx: [25, 45, 50, 50] }],
  rtri: ['Right triangle', 'M0 0L100 100H0Z', 'Basic', { tx: [5, 50, 55, 45] }],
  diamond: ['Diamond', 'M50 0L100 50L50 100L0 50Z', 'Basic', { tx: [24, 24, 52, 52] }],
  penta: ['Pentagon', 'M50 0L100 38L81 100H19L0 38Z', 'Basic', { tx: [16, 26, 68, 62] }],
  hexa: ['Hexagon', 'M25 0H75L100 50L75 100H25L0 50Z', 'Basic', { a: 1.15, tx: [16, 14, 68, 72] }],
  octa: ['Octagon', 'M30 0H70L100 30V70L70 100H30L0 70V30Z', 'Basic', { tx: [12, 12, 76, 76] }],
  para: ['Parallelogram', 'M25 0H100L75 100H0Z', 'Basic', { a: 1.6, tx: [22, 10, 56, 80] }],
  trap: ['Trapezium', 'M20 0H80L100 100H0Z', 'Basic', { a: 1.5, tx: [18, 12, 64, 80] }],
  half: ['Half circle', 'M0 100A50 100 0 0 1 100 100Z', 'Basic', { a: 2, tx: [18, 34, 64, 60] }],
  ring: ['Ring', 'M50 0A50 50 0 1 1 49.99 0ZM50 22A28 28 0 1 0 50.01 22Z', 'Basic', { eo: 1 }],
  frame: ['Frame', 'M0 0H100V100H0ZM12 12V88H88V12Z', 'Basic', { eo: 1, a: 1.4 }],
  cube: ['Cube', 'M0 25L25 0H100V75L75 100H0ZM0 25H75V100M75 25L100 0', 'Solids', { tx: [4, 30, 66, 66] }],
  cyl: ['Cylinder', 'M0 14A50 14 0 0 1 100 14V86A50 14 0 0 1 0 86ZM0 14A50 14 0 0 0 100 14', 'Solids', { a: .8, tx: [8, 32, 84, 54] }],
  cone: ['Cone', 'M50 0L100 86A50 14 0 0 1 0 86ZM0 86A50 14 0 0 1 100 86', 'Solids', { a: .9, tx: [26, 50, 48, 36] }],
  pyramid: ['Pyramid', 'M46 0L100 80L62 100L0 84ZM46 0L62 100', 'Solids', {}],
  arrR: ['Arrow right', 'M0 28H60V4L100 50L60 96V72H0Z', 'Arrows', { a: 1.7, tx: [6, 30, 70, 40] }],
  arrL: ['Arrow left', 'M100 28H40V4L0 50L40 96V72H100Z', 'Arrows', { a: 1.7, tx: [24, 30, 70, 40] }],
  arrU: ['Arrow up', 'M28 100V40H4L50 0L96 40H72V100Z', 'Arrows', { a: .7, tx: [30, 34, 40, 60] }],
  arrD: ['Arrow down', 'M28 0V60H4L50 100L96 60H72V0Z', 'Arrows', { a: .7, tx: [30, 6, 40, 60] }],
  arrD2: ['Double arrow', 'M0 50L26 6V30H74V6L100 50L74 94V70H26V94Z', 'Arrows', { a: 2, tx: [20, 30, 60, 40] }],
  chev: ['Chevron', 'M0 0H68L100 50L68 100H0L32 50Z', 'Arrows', { a: 1.6, tx: [30, 15, 48, 70] }],
  step: ['Step', 'M0 0H76L100 50L76 100H0Z', 'Arrows', { a: 2.2, tx: [6, 12, 76, 76] }],
  bent: ['Turning arrow', 'M0 100V46Q0 18 28 18H60V0L100 32L60 64V46H34Q28 46 28 52V100Z', 'Arrows', {}],
  uturn: ['U-turn', 'M0 100V40A38 38 0 0 1 76 40V56H100L64 100L28 56H52V40A14 14 0 0 0 24 40V100Z', 'Arrows', {}],
  say: ['Speech bubble', 'M12 0H88Q100 0 100 14V62Q100 76 88 76H44L20 100L24 76H12Q0 76 0 62V14Q0 0 12 0Z', 'Talk', { a: 1.45, tx: [7, 6, 86, 64] }],
  sayR: ['Speech, right', 'M88 0H12Q0 0 0 14V62Q0 76 12 76H56L80 100L76 76H88Q100 76 100 62V14Q100 0 88 0Z', 'Talk', { a: 1.45, tx: [7, 6, 86, 64] }],
  oval: ['Round bubble', 'M50 0C78 0 100 16 100 38C100 60 78 76 50 76C45 76 40 75.5 36 74.6L12 100L18 67C7 60 0 50 0 38C0 16 22 0 50 0Z', 'Talk', { a: 1.3, tx: [14, 10, 72, 56] }],
  think: ['Thought bubble', 'M22 72C9 72 0 63 0 51C0 41 7 33 17 31C16 13 30 0 47 0C60 0 70 7 75 18C89 18 100 28 100 45C100 61 90 72 76 72ZM26 82A8 6 0 1 1 25.9 82ZM10 94A5 4 0 1 1 9.9 94Z', 'Talk', { a: 1.3, tx: [16, 14, 68, 48] }],
  shout: ['Shout', 'M8 18L26 22L30 4L46 17L62 0L68 17L90 8L86 26L100 36L88 46L98 64L78 62L74 78L58 68L30 100L36 70L14 76L18 58L0 50L14 38Z', 'Talk', { a: 1.3, tx: [22, 20, 58, 46] }],
  note: ['Folded note', 'M0 0H100V74L74 100H0ZM100 74H74V100', 'Talk', { tx: [8, 8, 84, 72] }],
  star5: ['Star', 'M50 0L61.5 38.2H100L68.8 62.6L80.2 100L50 76.9L19.8 100L31.2 62.6L0 38.2H38.5Z', 'Fun', { a: 1.05, tx: [28, 34, 44, 34] }],
  star4: ['Sparkle', 'M50 0Q56 44 100 50Q56 56 50 100Q44 56 0 50Q44 44 50 0Z', 'Fun', {}],
  star6: ['Six-point star', burst(6, .58), 'Fun', { tx: [26, 30, 48, 40] }],
  burst: ['Burst', burst(12, .76), 'Fun', { tx: [20, 26, 60, 48] }],
  seal: ['Seal', scallop(14), 'Fun', { tx: [18, 24, 64, 52] }],
  sun: ['Sun', burst(16, .66), 'Fun', { tx: [24, 30, 52, 40] }],
  heart: ['Heart', 'M50 100C20 74 0 56 0 30C0 12 13 0 28 0C38 0 46 6 50 15C54 6 62 0 72 0C87 0 100 12 100 30C100 56 80 74 50 100Z', 'Fun', { a: 1.08, tx: [18, 18, 64, 44] }],
  cloud: ['Cloud', 'M24 100C10 100 0 88 0 74C0 60 8 50 19 49C18 22 32 0 50 0C64 0 75 12 79 28C91 29 100 44 100 66C100 86 89 100 75 100Z', 'Fun', { a: 1.5, tx: [16, 34, 68, 52] }],
  bolt: ['Lightning', 'M62 0L6 58H44L30 100L94 38H56Z', 'Fun', { a: .8 }],
  moon: ['Moon', 'M66 0A50 50 0 1 0 100 66A42 42 0 0 1 66 0Z', 'Fun', {}],
  drop: ['Drop', 'M50 0C72 34 92 48 92 68A42 32 0 0 1 8 68C8 48 28 34 50 0Z', 'Fun', { a: .75, tx: [20, 46, 60, 40] }],
  ribbon: ['Ribbon', 'M14 0H86V72H14ZM14 22H0L8 60L0 100H28V72H14ZM86 22H100L92 60L100 100H72V72H86Z', 'Fun', { a: 3, tx: [16, 6, 68, 60] }],
  flag: ['Pennant', 'M0 0H100L78 50L100 100H0Z', 'Fun', { a: 2, tx: [6, 14, 68, 72] }],
  tagS: ['Label', 'M22 0H100V100H22L0 50ZM18 42A8 8 0 1 0 18.01 42Z', 'Fun', { a: 2, eo: 1, tx: [30, 12, 64, 76] }],
  tick: ['Tick', 'M0 56L15 40L38 64L85 6L100 20L40 96Z', 'Marks', { a: 1.1 }],
  cross: ['Cross', 'M14 0L50 36L86 0L100 14L64 50L100 86L86 100L50 64L14 100L0 86L36 50L0 14Z', 'Marks', {}],
  plus: ['Plus', 'M35 0H65V35H100V65H65V100H35V65H0V35H35Z', 'Marks', {}],
  brackets: ['Brackets', 'M14 0H0V100H14M86 0H100V100H86', 'Marks', { line: 1, a: 1.6 }],
  brace: ['Curly brace', 'M100 0Q50 0 50 20V38Q50 50 0 50Q50 50 50 62V80Q50 100 100 100', 'Marks', { line: 1, a: .25 }],
  scribbleO: ['Loop round it', 'M52 4C20 2 0 26 2 52C4 82 30 100 58 97C86 94 102 70 98 44C94 18 70 2 38 9C28 11 20 16 14 23', 'Marks', { line: 1, a: 2 }]
};
export const SHAPE_GROUPS = ['Basic', 'Arrows', 'Talk', 'Fun', 'Marks', 'Solids'];

const cache = new Map();
/** Path2D of a shape at a size in px (strokes keep their width because the path itself is scaled). */
export function shapePath(id, w, h) {
  const key = id + '|' + w.toFixed(1) + '|' + h.toFixed(1);
  let p = cache.get(key); if (p) return p;
  const [, d, , o] = SHAPES[id] || SHAPES.rect; p = new Path2D();
  if (o.round) p.roundRect(0, 0, w, h, Math.min(w, h) * o.round);
  else p.addPath(new Path2D(d), new DOMMatrix().scale(w / 100, h / 100));
  if (cache.size > 600) cache.clear(); cache.set(key, p); return p;
}
/** Little SVG preview used on tool chips. */
export function shapeSVG(id, size = 30) {
  const [, d, , o] = SHAPES[id]; const a = o.a || 1, w = a >= 1 ? 100 : 100 * a, hh = a >= 1 ? 100 / a : 100;
  const inner = o.round ? `<rect x="0" y="0" width="${w}" height="${hh}" rx="${Math.min(w, hh) * o.round}"/>` : `<path transform="scale(${w / 100} ${hh / 100})" d="${d}"${o.eo ? ' fill-rule="evenodd"' : ''}/>`;
  return `<svg viewBox="-6 ${-6 - (100 - hh) / 2} 112 112" width="${size}" height="${size}" aria-hidden="true"><g transform="translate(${(100 - w) / 2} 0)" ${o.line ? 'fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"' : 'fill="currentColor"'}>${inner}</g></svg>`;
}
