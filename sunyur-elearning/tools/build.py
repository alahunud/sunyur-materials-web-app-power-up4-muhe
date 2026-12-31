#!/usr/bin/env python3
"""Put the app together from src/.

  python3 tools/build.py            writes  assets/index.html        the whole app, next to its photos, recordings and PDFs
                                            dist/index.html          the page as it is published on claude.ai
                                            dist/index.wrapped.html  the same page with claude.ai's outer wrapper
  python3 tools/build.py --bump     the same, with the next version number and today's date in the footer:
                                    use it once each time the live app is updated
  python3 tools/build.py <page>     also says whether a saved copy of the live page is identical

It also puts the teaching tools behind the Teach button next to the app: assets/hoverdeck is a copy of ../hoverdeck-kit/hoverdeck.
Change the tools there, never in the copy.
"""
import datetime, json, os, shutil, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'src')
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]


def read(*p): return open(os.path.join(*p), encoding='utf8', newline='').read()


def write(text, *p):
    path = os.path.join(*p)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf8', newline='').write(text)


# version stamp shown in the page footer
ver = json.loads(read(SRC, 'version.json'))
if '--bump' in sys.argv:
    malaysia = datetime.timezone(datetime.timedelta(hours=8))
    ver = {'n': ver['n'] + 1, 'at': datetime.datetime.now(malaysia).strftime('%Y-%m-%d')}
    write(json.dumps(ver) + '\n', SRC, 'version.json')
write("/* Version stamp (written by tools/build.py). The footer shows it so you can see which version a tab is running. */\n"
      "window.SY_VERSION = { n: %d, at: '%s' };\n"
      "Object.assign(I18N.en, { 'ver.updated': 'Updated' });\n"
      "Object.assign(I18N.ar, { 'ver.updated': 'آخر تحديث' });\n"
      "Object.assign(I18N.zh, { 'ver.updated': '更新于' });\n" % (ver['n'], ver['at']), SRC, 'app', '08_version.js')

page = ''.join(read(SRC, p) for p in json.loads(read(SRC, 'manifest.json')))
whole = read(ROOT, 'build', 'wrapper_pre.txt') + page + read(ROOT, 'build', 'wrapper_post.txt')
write(page, ROOT, 'dist', 'index.html')
write(whole, ROOT, 'dist', 'index.wrapped.html')
write(whole, ROOT, 'assets', 'index.html')
kit, copy = os.path.join(ROOT, '..', 'hoverdeck-kit', 'hoverdeck'), os.path.join(ROOT, 'assets', 'hoverdeck')
if os.path.isdir(kit):
    shutil.copytree(kit, copy, dirs_exist_ok=True)
    old = [f for d, _, names in os.walk(copy) for f in (os.path.relpath(os.path.join(d, n), copy) for n in names) if not os.path.exists(os.path.join(kit, f))]
    if old:
        print('in assets/hoverdeck but no longer in the kit:', ', '.join(sorted(old)))
print('version %d (%s), %d bytes' % (ver['n'], ver['at'], len(whole.encode('utf8'))))
if ARGS:
    print('identical to', ARGS[0] + ':', open(ARGS[0], 'rb').read() == whole.encode('utf8'))
