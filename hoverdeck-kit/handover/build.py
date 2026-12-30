# Packs the kit three ways. It writes files and deletes nothing.
#   HoverDeck_Kit.zip    for sending
#   site/kit.json        the same files in one text file, which the handover page zips in the browser and a new chat can unpack
#   site/                the handover page with kit.json, README.md and MASTER_PROMPT.md beside it, ready to publish
# python3 handover/build.py [folder for the page]
import base64, hashlib, json, os, re, shutil, sys, zipfile

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(KIT, 'handover', 'site')
full = lambda *p: os.path.join(KIT, *p)
words = lambda p: open(p, encoding='utf-8').read()

paths = ['README.md', 'MASTER_PROMPT.md', 'package.json', 'index.html', 'starter.html', 'img/orangutan.jpg', 'img/reserve.jpg']
for d in ('hoverdeck', 'examples', 'tests', 'tools', 'handover'):
    for root, dirs, files in os.walk(full(d)):
        dirs[:] = sorted(x for x in dirs if x not in ('node_modules', '__pycache__', 'site'))
        paths += [os.path.relpath(os.path.join(root, f), KIT).replace(os.sep, '/') for f in sorted(files) if not f.startswith('.')]

version = json.loads(words(full('package.json')))['version']
assert 'HANDOVER_URL' not in words(full('MASTER_PROMPT.md')), 'put the address of the handover page in part 4 of the prompt first'
assert f"'{version}'" in words(full('hoverdeck', 'core.js')), 'package.json and hoverdeck/core.js give different versions'

rows, total = [], 0
with zipfile.ZipFile(full('HoverDeck_Kit.zip'), 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for p in paths:
        data = open(full(p), 'rb').read()
        total += len(data)
        row = {'path': p, 'sha256': hashlib.sha256(data).hexdigest()}
        try:
            row['text'] = data.decode('utf-8')
        except UnicodeDecodeError:
            row['base64'] = base64.b64encode(data).decode()
        rows.append(row)
        z.writestr(zipfile.ZipInfo('HoverDeck_Kit/' + p, (2026, 12, 30, 9, 0, 0)), data, zipfile.ZIP_DEFLATED)

os.makedirs(os.path.join(SITE, 'hoverdeck'), exist_ok=True)
with open(os.path.join(SITE, 'kit.json'), 'w', encoding='utf-8') as f:
    lines = ',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in rows)
    f.write('{"name":"Hover Deck and Bolt","version":%s,"files":[\n%s\n]}\n' % (json.dumps(version), lines))
size = os.path.getsize(os.path.join(SITE, 'kit.json'))
page, n = re.subn(r'KIT_BYTES = \d+', f'KIT_BYTES = {size}', words(full('handover', 'index.html')))
assert n == 1
with open(os.path.join(SITE, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(page)
mine = {'index.html', 'kit.json', 'README.md', 'MASTER_PROMPT.md', 'hoverdeck/icons.js'}
for p in ('README.md', 'MASTER_PROMPT.md', 'hoverdeck/icons.js'):
    shutil.copy(full(p), os.path.join(SITE, p))
others = [os.path.relpath(os.path.join(r, x), SITE) for r, _, fs in os.walk(SITE) for x in fs]
others = [x for x in others if x.replace(os.sep, '/') not in mine]
print(f"{len(rows)} files, {total / 1e6:.2f} MB; zip {os.path.getsize(full('HoverDeck_Kit.zip')) / 1e6:.2f} MB; kit.json {size / 1e6:.2f} MB; page folder {SITE}")
if others:
    print('Not from this script, look at them before you publish the folder:', *others[:10])
