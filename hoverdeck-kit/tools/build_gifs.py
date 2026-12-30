"""Turns the frame sheets from build_gifs.cjs into transparent, looping GIFs in hoverdeck/gifs."""
import glob, os, sys
from PIL import Image
src = sys.argv[1]; dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'hoverdeck', 'gifs'); PX = 200; total = 0
for f in sorted(glob.glob(os.path.join(src, '*.png'))):
    sheet = Image.open(f).convert('RGBA'); n = sheet.width // PX
    flat = Image.new('RGB', sheet.size, (255, 255, 255)); flat.paste(sheet, mask=sheet.split()[3]); pal = flat.quantize(colors=96, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    frames = []
    for i in range(n):
        box = (i * PX, 0, (i + 1) * PX, PX); a = sheet.crop(box).split()[3]; q = flat.crop(box).quantize(palette=pal, dither=Image.Dither.NONE); q.paste(255, mask=a.point(lambda v: 255 if v < 120 else 0)); frames.append(q)
    out = os.path.join(dst, os.path.basename(f)[:-4] + '.gif'); frames[0].save(out, save_all=True, append_images=frames[1:], duration=60, loop=0, transparency=255, disposal=2, optimize=False); total += os.path.getsize(out)
print('gifs', len(os.listdir(dst)), 'total KB', total // 1024)
