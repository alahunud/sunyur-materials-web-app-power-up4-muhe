#!/usr/bin/env python3
"""Put the "Next student's course" page together.   python3 next-student/build.py

It writes next-student/site/: the page with the master prompt (MASTER_PROMPT.md) and the six looks (starter/looks) inside, and its pictures.
Run it after a change to the prompt, a look or the page, then update the page on claude.ai with the files in site/.
"""
import json, os, re, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.join(HERE, '..'); SITE = os.path.join(HERE, 'site')
read = lambda *p: open(os.path.join(*p), encoding='utf8').read()

page, prompt = read(HERE, 'index.html'), read(APP, 'MASTER_PROMPT.md')
# the page changes these places of the prompt, so they have to be there exactly once
for words in ('\n*For the teacher:', '## 1. This student', '## 2. ', '"Layla" "ليلى" --look=reef', "Put the student's own repository, name and look in the last one. The third word, the name in Arabic, can be left out."):
    assert prompt.count(words) == 1, f'MASTER_PROMPT.md: this is there {prompt.count(words)} times, not once: {words}'
assert '</script' not in prompt and '<!--' not in prompt
labels = re.findall(r'^- \*\*(.+?):\*\*', prompt[:prompt.index('## 2. ')], re.M)
for label in labels:
    assert f"line('{label}'" in page, f'the page does not fill in "{label}"'

css, names = [], []
for k in ('reef', 'garden', 'arcade', 'medina', 'blossom', 'studio'):
    text = read(APP, 'starter', 'looks', k + '.css'); title = re.match(r'/\* LOOK (\w+):', text).group(1)
    block = lambda start: ''.join(re.findall(r'--[\w-]+:[^;{}]+;', text[text.index(start):text.index('}', text.index(start))]))
    light, dark = block(':root,.splash{'), block(':root[data-theme="dark"]{')
    css.append(f':root[data-look="{k}"],[data-look="{k}"] .always,.look[data-l="{k}"]{{{light}}}\n:root[data-look="{k}"][data-theme="dark"]{{{dark}}}\n@media (prefers-color-scheme:dark){{:root[data-look="{k}"]:not([data-theme="light"]){{{dark}}}}}')
    names.append([k, title])
assert len(os.listdir(os.path.join(APP, 'starter', 'looks'))) == len(names), 'a look is missing on the page'

for mark, text in (('/*LOOKS*/', '\n'.join(css)), ('/*PROMPT*/', prompt), ('/*NAMES*/[]', json.dumps(names))):
    assert page.count(mark) == 1, mark
    page = page.replace(mark, text)
os.makedirs(os.path.join(SITE, 'img'), exist_ok=True)
with open(os.path.join(SITE, 'index.html'), 'w', encoding='utf8') as f:
    f.write(page)
pictures = sorted(f for f in os.listdir(os.path.join(HERE, 'img')) if f.endswith('.jpg'))
for f in pictures:
    shutil.copy(os.path.join(HERE, 'img', f), os.path.join(SITE, 'img', f))
print(f'next-student/site: {len(page.encode("utf8")) // 1024} KB, {len(names)} looks, {len(prompt.split())} words of prompt, {len(pictures)} pictures')
