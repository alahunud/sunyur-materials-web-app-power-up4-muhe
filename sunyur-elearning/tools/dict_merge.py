#!/usr/bin/env python3
"""Merge tools/data/dict_add_*.txt into assets/data/dict.json:  python3 tools/dict_merge.py

Each line:  en | ar | zh | glyph      (glyph optional)
Pinyin is generated with pypinyin (pip install pypinyin), toned and space separated like the
existing entries; variants separated by " / " keep their slash.  Words that already exist in the
base dictionary or in the glossary are left alone.  The base file tools/data/dict.base.json is the
dictionary published for Weeks 1-4; it is created on the first run, so the script can be rerun.
"""
import json, os, re, subprocess, sys, glob
from pypinyin import lazy_pinyin, Style

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
BASE = os.path.join(ROOT, 'tools/data/dict.base.json')
OUT = os.path.join(ROOT, 'assets/data/dict.json')

if not os.path.exists(BASE):
    with open(OUT, encoding='utf8') as f, open(BASE, 'w', encoding='utf8') as g:
        g.write(f.read())
base = json.load(open(BASE, encoding='utf8'))


def key_of(en):
    return re.sub(r'\s*\(.*?\)', '', en.lower().replace('’', "'")).strip()


def pinyin(zh):
    out = []
    for v in re.split(r'\s*/\s*', zh):
        v = re.sub(r'[（(].*?[）)]', '', v)       # drop the bracketed gloss
        v = re.sub(r'[A-Za-z0-9\-]+', ' ', v)      # drop latin words
        v = v.replace('…', ' ').replace('。', ' ')
        v = ' '.join(lazy_pinyin(v.strip(), style=Style.TONE)).strip()
        v = re.sub(r'\s+', ' ', v)
        if v:
            out.append(v)
    return ' / '.join(out)


# readings the library gets wrong for these particular words (checked by hand)
OVERRIDES = {'line': 'xiàn / háng', 'taught': 'jiāo le', 'become': 'chéng wéi / biàn de',
             'quickly': 'kuài sù de', 'exactly': 'què qiè de'}

# the words of the course glossary, read from src/content
js = "console.log(JSON.stringify(require('./tools/load_content.js').loadSY().glossary.map(g => g[0])))"
glossary = {key_of(w) for w in json.loads(subprocess.run(['node', '-e', js], cwd=ROOT, stdout=subprocess.PIPE, check=True, encoding='utf8').stdout)}
have = {key_of(r[0]) for r in base['core']}
added, skipped, seen = [], [], set()
for path in sorted(glob.glob(os.path.join(ROOT, 'tools/data/dict_add_*.txt'))):
    for n, line in enumerate(open(path, encoding='utf8'), 1):
        line = line.rstrip('\n')
        if not line.strip() or line.lstrip().startswith('#'):
            continue
        parts = [p.strip() for p in line.split(' | ')]
        if len(parts) == 3 and parts[2].endswith('|'):
            parts[2] = parts[2][:-1].strip(); parts.append('')
        if len(parts) == 4 and parts[3].endswith('|'):
            parts[3] = parts[3][:-1].strip()
        if len(parts) < 3 or not all(parts[:3]):
            print('BAD LINE', os.path.basename(path), n, line); sys.exit(1)
        en, ar, zh = parts[0], parts[1], parts[2]
        glyph = parts[3].rstrip('|').strip() if len(parts) > 3 else ''
        k = key_of(en)
        if k in seen:
            skipped.append((en, 'duplicate in additions')); continue
        seen.add(k)
        if k in have:
            skipped.append((en, 'already in base dictionary')); continue
        if k in glossary:
            skipped.append((en, 'already in glossary')); continue
        added.append([en, ar, zh, OVERRIDES.get(k, pinyin(zh)), glyph])

base['core'] = base['core'] + added
with open(OUT, 'w', encoding='utf8') as f:
    f.write(json.dumps(base, ensure_ascii=False, separators=(',', ':')))
print('added', len(added), 'skipped', len(skipped), 'core now', len(base['core']), 'bytes', os.path.getsize(OUT))
for en, why in skipped:
    print('  skip', en, '-', why)
