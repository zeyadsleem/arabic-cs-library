import re
import os
import sys

course = sys.argv[1]
ARA = re.compile('[\u0600-\u06FF]')
bad = 0
n = 0
unconverted = []
for line in open(os.path.join(os.environ.get('HEADING_OUT', '/tmp'), '%s-changes.tsv' % course), encoding='utf-8'):
    p = line.rstrip('\n').split('\t')
    if len(p) < 5:
        continue
    if not p[4]:
        # planned but never converted: no new text, so there is nothing to
        # compare. Counting these as "checked" would hide a run that did
        # nothing, so they are named instead.
        unconverted.append((p[0].split('/')[-1], p[1], p[3][:70], p[6] if len(p) > 6 else ''))
        continue
    n += 1
    old_ar = ''.join(ARA.findall(p[3]))
    new_ar = ''.join(ARA.findall(p[4]))
    if old_ar != new_ar:
        bad += 1
        print('ARABIC CHANGED:', p[0].split('/')[-1], p[1])
        print('   old:', old_ar[:120])
        print('   new:', new_ar[:120])
for page, line, old_text, flag in unconverted:
    print('NOT CONVERTED: %s:%s %s | %s' % (page, line, old_text, flag))
print('checked %d, arabic-mismatch %d, not converted %d' % (n, bad, len(unconverted)))
