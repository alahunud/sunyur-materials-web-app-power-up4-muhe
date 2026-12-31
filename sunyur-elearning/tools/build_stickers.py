#!/usr/bin/env python3
"""Draw the course's own stickers for Hover Deck and write assets/teach/stickers.js.

  python3 tools/build_stickers.py            needs  pip install fonttools brotli uharfbuzz

Eight flat pictures in the app's colours, with thick ink lines and one label each. The words are drawn as shapes, so they look the
same on every computer. Hover Deck adds the white cut-out edge by itself. Only needed to change a sticker or to make a new one.
"""
import glob, json, math, os, re
import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
INK, CREAM, AMBER, ORANGE, VERM, TEAL, PINK, BLUE, LIME = '#2a130c', '#fff4e2', '#ffb627', '#ff8a1f', '#ff4b2b', '#12b8a2', '#ff6f91', '#2f9bff', '#c5d11a'
LOOK = os.path.join(HERE, '..', 'src', 'css', '20_look.css')
if os.path.exists(LOOK):  # a course made with tools/new_student.js has its own colours. The light ones come first in the file
    _look = open(LOOK, encoding='utf8').read()
    INK, CREAM, AMBER, ORANGE, VERM, TEAL = (re.search(r'--%s:(#[0-9a-f]{6})' % k, _look).group(1) for k in ('ink', 'on-dark', 'amber', 'orange', 'verm', 'teal'))

FONT = TTFont(next(f for f in glob.glob(os.path.join(HERE, 'pdf', 'fonts', '*GIInE.woff2'))))
FONT.flavor = None
_raw = os.path.join('/tmp', 'sticker-font-%d.ttf' % os.getpid())
FONT.save(_raw)
_hb = hb.Font(hb.Face(open(_raw, 'rb').read()))
os.unlink(_raw)
GLYPHS, UPM = FONT.getGlyphSet(), FONT['head'].unitsPerEm
r1 = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')


def text(words, size, x=0, y=0, track=0.0, anchor='middle'):
    """The outline of some words as one SVG path, set with the font's own kerning. x, y: where the baseline starts, or its middle."""
    buf = hb.Buffer(); buf.add_str(words); buf.guess_segment_properties(); hb.shape(_hb, buf, {'kern': True})
    k, order = size / UPM, FONT.getGlyphOrder()
    total = sum(p.x_advance for p in buf.glyph_positions) * k + track * size * (len(words) - 1)
    at, pen = x - (total / 2 if anchor == 'middle' else 0), SVGPathPen(GLYPHS, ntos=r1)
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        GLYPHS[order[info.codepoint]].draw(TransformPen(pen, (k, 0, 0, -k, at + pos.x_offset * k, y - pos.y_offset * k)))
        at += pos.x_advance * k + track * size
    return pen.getCommands(), total


def label(words, y, fill=INK, ink=AMBER, size=29, turn=-4, x=120):
    """The tag at the foot of every sticker."""
    d, w = text(words, size, 0, size * .36, .015)
    h = size * 1.62
    return f'<g transform="translate({x} {y}) rotate({turn})"><rect x="{r1(-w / 2 - 15)}" y="{r1(-h / 2)}" width="{r1(w + 30)}" height="{r1(h)}" rx="9" fill="{fill}" stroke="{INK}" stroke-width="6"/><path d="{d}" fill="{ink}"/></g>'


def pt(cx, cy, r, deg): return cx + r * math.cos(math.radians(deg)), cy + r * math.sin(math.radians(deg))
def P(*a): return ' '.join(r1(v) for v in a)
def arc(cx, cy, r, a, b): return f'M{P(*pt(cx, cy, r, a))}A{r1(r)} {r1(r)} 0 {int(b - a > 180)} 1 {P(*pt(cx, cy, r, b))}'
def ray(cx, cy, r0, r1_, deg): return f'M{P(*pt(cx, cy, r0, deg))}L{P(*pt(cx, cy, r1_, deg))}'


S = f'stroke="{INK}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"'


def loud():
    waves = ''.join(f'<path d="{arc(132, 92, r, -36, 36)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>' for r, c, w in ((62, INK, 21), (62, TEAL, 9), (88, INK, 21), (88, PINK, 9)))
    return f'''<g transform="rotate(-14 110 96)"><path d="M58 118l8 44h28l-10-46Z" fill="{TEAL}" {S}/>{waves}<path d="M40 74h40V120H40a23 23 0 0 1 0-46Z" fill="{AMBER}" {S}/><path d="M80 74L160 34V158L80 120Z" fill="{VERM}" {S}/><ellipse cx="160" cy="96" rx="17" ry="62" fill="{ORANGE}" {S}/><ellipse cx="160" cy="96" rx="5" ry="24" fill="{INK}"/><path d="M94 82l40-20" stroke="{CREAM}" stroke-width="8" stroke-linecap="round"/></g>''' + label('LOUD + CLEAR', 198)


def slow():
    sp, a = [], 0
    for i in range(0, 91):
        a = i * 8.8; r = 50 - i * .505; sp.append(P(*pt(108, 92, r, a + 60)))
    return f'''<path d="M26 158C26 140 48 140 70 140H140L150 92C160 62 214 62 216 98C218 134 206 164 170 164H34Q26 164 26 158Z" fill="{AMBER}" {S}/><path d="M184 76L176 40M204 78L214 42" {S}/><circle cx="175" cy="36" r="11" fill="{CREAM}" {S}/><circle cx="215" cy="38" r="11" fill="{CREAM}" {S}/><circle cx="177" cy="36" r="3.5" fill="{INK}"/><circle cx="217" cy="38" r="3.5" fill="{INK}"/><circle cx="108" cy="92" r="66" fill="{TEAL}" {S}/><path d="M{'L'.join(sp)}" fill="none" stroke="{CREAM}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M189 116q9 9 19-1" fill="none" {S}/>''' + label('SLOW = CLEAR', 196, VERM, CREAM)


def beat():
    hits = ''.join(f'<path d="{ray(120, 88, 74, 92, d)}" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>' for d in (-150, -120, -90, -60, -30))
    return f'''{hits}<circle cx="120" cy="88" r="58" fill="{VERM}" {S}/><path d="{arc(120, 88, 40, 190, 262)}" fill="none" stroke="{CREAM}" stroke-width="9" stroke-linecap="round"/><circle cx="34" cy="124" r="22" fill="{TEAL}" {S}/><circle cx="206" cy="124" r="22" fill="{TEAL}" {S}/>''' + label('HIT THE BEAT', 186, AMBER, INK)


def idea():
    rays = ''.join(f'<path d="{ray(120, 80, 82, 100, d)}" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>' for d in (-170, -140, -110, -70, -40, -10))
    return f'''{rays}<clipPath id="b"><path d="M120 20a60 60 0 0 1 38 106c-8 7-11 13-11 22H93c0-9-3-15-11-22A60 60 0 0 1 120 20Z"/></clipPath><g clip-path="url(#b)"><rect x="50" y="10" width="140" height="150" fill="{AMBER}"/><path d="M120 20H190V80H120Z" fill="{VERM}"/><path d="M50 80H120V160H50Z" fill="{TEAL}"/><circle cx="120" cy="80" r="31" fill="{CREAM}"/><path d="M120 49A31 31 0 0 1 120 111Z" fill="{PINK}"/></g><path d="M120 20a60 60 0 0 1 38 106c-8 7-11 13-11 22H93c0-9-3-15-11-22A60 60 0 0 1 120 20Z" fill="none" {S}/>''' + label('BIG IDEA', 176, INK, CREAM, 32)


def bold():
    b, _ = text('B', 196, 128, 152)
    outer = 'M' + max(b.split('M'), key=len)
    back = ''.join(f'<path d="{outer}" fill="{INK}" stroke="{INK}" stroke-width="16" stroke-linejoin="round" transform="translate({x} {y})"/>' for x, y in ((14, 10), (9, 6), (4, 3)))
    speed = ''.join(f'<path d="M{a} {y}H{b_}" stroke="{c}" stroke-width="13" stroke-linecap="round"/>' for a, b_, y, c in ((10, 48, 52, ORANGE), (24, 46, 84, PINK), (4, 44, 116, TEAL)))
    under = ''.join(f'<path d="M{a} {y}H{b_}" stroke="{INK}" stroke-width="27" stroke-linecap="round"/>' for a, b_, y in ((10, 48, 52), (24, 46, 84), (4, 44, 116)))
    return f'''<g transform="skewX(-9) translate(18 0)">{under}{speed}{back}<path d="{b}" fill="{AMBER}" stroke="{INK}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"/></g>''' + label('BOLD MOVE', 190, VERM, CREAM, 31)


def kerning():
    both, _ = text('AV', 132, 120, 134, -.022)
    return f'''<rect x="16" y="14" width="208" height="150" rx="16" fill="{TEAL}" {S}/><path d="M16 134H224M16 42H224" stroke="{INK}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><path d="{both}" fill="{CREAM}" stroke="{INK}" stroke-width="13" stroke-linejoin="round" paint-order="stroke"/><path d="M120 24V152" stroke="{VERM}" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 12"/>''' + label('NICE KERNING', 182, AMBER, INK, 28)


def colours():
    strips = ''
    for i, (c, soft) in enumerate(((TEAL, '#bdeee4'), (BLUE, '#cfe6ff'), (PINK, '#ffd3de'), (VERM, '#ffc5b8'), (AMBER, '#ffe7a8'))):
        strips += f'<g transform="rotate({-48 + i * 24} 120 166)"><rect x="93" y="22" width="54" height="158" rx="10" fill="{CREAM}" {S}/><path d="M97 26h46v82H97Z" fill="{c}"/><path d="M97 108h46v26H97Z" fill="{soft}"/><rect x="93" y="22" width="54" height="158" rx="10" fill="none" {S}/></g>'
    return strips + f'<circle cx="120" cy="158" r="6" fill="{INK}"/>' + label('TRUE COLOURS', 194, INK, CREAM, 28)


def show():
    top, n = '', 6
    for i in range(n):
        x0, x1 = 22 + i * 196 / n, 22 + (i + 1) * 196 / n
        top += f'<path d="M120 46L{P(x0, 104)}V{r1(112)}Q{P((x0 + x1) / 2, 136, x1, 112)}V104Z" fill="{VERM if i % 2 == 0 else CREAM}"/>'
    wall = ''.join(f'<path d="M{r1(38 + i * 164 / 6)} 112h{r1(164 / 6)}v60h-{r1(164 / 6)}Z" fill="{AMBER if i % 2 else ORANGE}"/>' for i in range(6))
    return f'''<path d="M120 46V16" {S}/><path d="M120 14L158 24L120 36Z" fill="{TEAL}" {S}/>{wall}<path d="M38 112V172H202V112" fill="none" {S}/><path d="M120 116C116 150 100 164 88 172H152C140 164 124 150 120 116Z" fill="{INK}" {S}/>{top}<path d="M120 46L22 104V112Q38.3 136 54.7 112Q71 136 87.3 112Q103.7 136 120 112Q136.3 136 152.7 112Q169 136 185.3 112Q201.7 136 218 112V104Z" fill="none" {S}/>''' + label('SHOWTIME', 184, TEAL, INK, 32)


# name, picture, and the box that holds it: left, top, width, height
SET = [('Loud and clear', loud, (8, 7, 224, 226)), ('Slow is clear', slow, (5, 20, 231, 211)), ('Hit the beat', beat, (7, -10, 227, 230)), ('Big idea', idea, (16, -20, 209, 231)),
       ('Bold move', bold, (-11, 16, 234, 210)), ('Nice kerning', kerning, (8, 9, 224, 207)), ('True colours', colours, (-6, 17, 253, 212)), ('Showtime', show, (17, 9, 207, 212))]


def svg(body, box):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(map(str, box))}" width="{box[2]}" height="{box[3]}">{body}</svg>'


if __name__ == '__main__':
    out = os.path.join(HERE, '..', 'assets', 'teach', 'stickers.js')
    rows = ',\n'.join('  { name: %s, src: %s }' % (json.dumps(n), json.dumps(svg(f(), box).replace('\n', ''), ensure_ascii=False)) for n, f, box in SET)
    with open(out, 'w', encoding='utf8') as f:
        f.write('// The course\'s own stickers. Drawn by tools/build_stickers.py: change them there.\nexport const STICKERS = [\n' + rows + '\n];\n')
    print(len(SET), 'stickers,', os.path.getsize(out), 'bytes')
