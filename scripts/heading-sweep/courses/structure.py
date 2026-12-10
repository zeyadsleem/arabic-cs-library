import json
import os
import re
import sys

REPO_ROOT = os.environ.get('REPO_ROOT', os.getcwd())

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from headings import is_violation
from apply import source_title, page_map

course = sys.argv[1]
apply_it = '--apply' in sys.argv

MANUAL = {}
if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'manual.json')):
    MANUAL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'manual.json'), encoding='utf-8'))

eng = {}
for f, spec in page_map(course):
    base = os.path.basename(f)[:-3]
    if MANUAL.get('%s.md|title' % base):
        eng[base] = MANUAL['%s.md|title' % base]
    elif MANUAL.get('%s|title' % base):
        eng[base] = MANUAL['%s|title' % base]
    elif spec:
        t = source_title(spec)
        if t:
            eng[base] = t

path = os.path.join(REPO_ROOT, 'content/%s-structure.json' % course)
lines = open(path, encoding='utf-8').read().split('\n')

key = None
slug = None
out = []
changes = []
blocked = []
for line in lines:
    m = re.search(r'"key":\s*"([^"]+)"', line)
    if m:
        key = m.group(1)
    m = re.search(r'"slug":\s*"([^"]+)"', line)
    if m:
        slug = m.group(1)
    newline = line

    # chapter-level titleAr (own line, no slug on it)
    if '"titleAr"' in newline and '"slug"' not in newline and key:
        m = re.search(r'"titleAr":\s*"([^"]*)"', newline)
        val = m.group(1)
        if is_violation(val):
            mt = re.search(r'"title":\s*"([^"]*)"', newline)
            en = None
            if mt and not is_violation(mt.group(1)):
                en = mt.group(1)
            else:
                en = eng.get('%s--index' % key)
            if en:
                changes.append((key, 'chapter.titleAr', val, '%s (%s)' % (en, val)))
                newline = newline.replace('"titleAr": "%s"' % val, '"titleAr": "%s (%s)"' % (en, val))
            else:
                blocked.append((key, 'chapter.titleAr', val))
    # section-level title / titleAr on the slug line
    if '"slug"' in newline and slug and key:
        base = '%s--%s' % (key, slug)
        en = eng.get(base)
        for field in ('title', 'titleAr'):
            m = re.search(r'"%s":\s*"([^"]*)"' % field, newline)
            if not m:
                continue
            val = m.group(1)
            if not is_violation(val):
                continue
            if en:
                changes.append((base, 'section.%s' % field, val, '%s (%s)' % (en, val)))
                newline = newline.replace('"%s": "%s"' % (field, val), '"%s": "%s (%s)"' % (field, en, val))
            else:
                blocked.append((base, field, val))
    out.append(newline)

print('course=%s structure titles: convert=%d blocked=%d' % (course, len(changes), len(blocked)))
for b in blocked:
    print('  BLOCKED', b)
for c in changes:
    print('  %-42s %-18s %s ==> %s' % (c[0], c[1], c[2][:34], c[3][:50]))
if apply_it:
    open(path, 'w', encoding='utf-8').write('\n'.join(out))
    print('written', path)
