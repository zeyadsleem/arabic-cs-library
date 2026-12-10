#!/usr/bin/env python3
import json, re, os
AR = re.compile(r'[\u0600-\u06FF]')
ARABIC_RUN = re.compile(r'[\u0600-\u06FF][\u0600-\u06FF\s\u060C\u061B\u061F«»…\-—]*')
HEAD = re.compile(r'^(#{1,6})[ \t]+(.*?)[ \t]*$')

KEEP = {  # deliberate corrections: keep the Arabic the pass wrote
 'content/mit-6100l/lecture-01--notes.md:57',
 'content/mit-6100l/lecture-08--notes.md:141',
 'content/mit-6100l/lecture-08--notes.md:182',
 'content/mit-6100l/lecture-08--notes.md:208',
 'content/mit-6100l/lecture-08--notes.md:219',
 'content/mit-6100l/lecture-12--notes.md:58',
}

def core(old):
    """The old heading's Arabic, with a trailing Latin-only gloss removed."""
    o = old.strip()
    m = re.search(r'\s*\(([^()]*)\)\s*$', o)
    if m and not AR.search(m.group(1)):
        o = o[:m.start()].strip()
    return o

def english_part(text):
    t = text.strip()
    # drop parenthesised groups that carry Arabic
    t = re.sub(r'\s*\([^()]*[\u0600-\u06FF][^()]*\)', '', t)
    # drop any Arabic left outside parentheses
    t = re.sub(r'[\u0600-\u06FF\u060C\u061B\u061F]+', ' ', t)
    t = re.sub(r'\s+', ' ', t)
    t = t.strip(' \t:—-,.')
    # balance bold markers
    if t.count('**') % 2 == 1:
        t = t + '**'
    t = t.replace(' **', '**').replace('** ', '**')
    return t.strip()

rows = json.load(open('/tmp/mit-audit/rows.json', encoding='utf-8'))
by_file = {}
for r in rows:
    if 'line' not in r:
        print('SKIP (count mismatch)', r); continue
    by_file.setdefault(r['file'], []).append(r)

changed = kept = 0
for path, items in by_file.items():
    lines = open(path, encoding='utf-8').read().split('\n')
    for r in items:
        key = f"{r['file']}:{r['line']}"
        if key in KEEP:
            kept += 1
            continue
        i = r['line'] - 1
        line = lines[i]
        m = HEAD.match(line)
        assert m, (path, r['line'], line)
        level, text = m.group(1), m.group(2)
        assert text.strip() == r['text'].strip(), (path, r['line'], text, r['text'])
        e = english_part(text)
        c = core(r['before'])
        if e.endswith('**') and e.count('**') % 2 == 1:
            new = e[:-2].rstrip() + f' ({c})**'
        else:
            new = f'{e} ({c})'
        lines[i] = f'{level} {new}'
        changed += 1
    open(path, 'w', encoding='utf-8').write('\n'.join(lines))

print('restored', changed, 'kept', kept, 'files', len(by_file))
