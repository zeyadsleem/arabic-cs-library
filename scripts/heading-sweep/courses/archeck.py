import re
import os
import sys

course = sys.argv[1]
ARA = re.compile('[\u0600-\u06FF]')
bad = 0
n = 0
for line in open(os.path.join(os.environ.get('HEADING_OUT', '/tmp'), '%s-changes.tsv' % course), encoding='utf-8'):
    p = line.rstrip('\n').split('\t')
    if len(p) < 5 or not p[4]:
        continue
    n += 1
    old_ar = ''.join(ARA.findall(p[3]))
    new_ar = ''.join(ARA.findall(p[4]))
    if old_ar != new_ar:
        bad += 1
        print('ARABIC CHANGED:', p[0].split('/')[-1], p[1])
        print('   old:', old_ar[:120])
        print('   new:', new_ar[:120])
print('checked %d, arabic-mismatch %d' % (n, bad))
