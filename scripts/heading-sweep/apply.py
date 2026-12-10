"""Bilingual heading + page-title pass for one course.

Pairs each Arabic page's headings with the page's English source headings by
ordinal position between numeric and structural-label anchors (align2.walk),
then rewrites each heading as `English (عربي)`. Headings with no English
counterpart are left alone and reported, never guessed.
"""
import sys, re, json, glob, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bilingual import md_headings, html_headings, strip_markers, strip_type, strip_ar_chrome, ARA, find_source
from align2 import walk, STRUCTURAL_AR

JUNK = re.compile('[\ue000-\uf8ff\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]')
PAREN = re.compile(r'\s*\(([^)]*)\)')


def clean_en(t):
    t = JUNK.sub('', t)
    t = re.sub(r'\s+', ' ', t).strip()
    t = strip_type(t)
    # A source heading often ends with its own link target, e.g.
    # "Installation (/docs/installation)"; that is not part of the term.
    t = re.sub(r'\s*\((?:\s*)?(?:/|https?://)[^)]*\)\s*$', '', t)
    return JUNK.sub('', t).strip()


def words(s):
    return set(re.findall(r'[A-Za-z]+', s.lower()))


def clean_ar(body, en):
    ar = strip_ar_chrome(body)
    # A heading that ends with its own link target keeps it out of the gloss.
    ar = re.sub(r'\s*\((?:\s*)?(?:/|https?://)[^)]*\)\s*$', '', ar).strip() or ar
    en_w = words(en)

    def drop(m):
        inner = m.group(1)
        if not re.search('[A-Za-z]', inner) or ARA.search(inner):
            return m.group(0)
        iw = words(inner)
        if iw and iw <= en_w:
            return ''
        return m.group(0)

    ar2 = PAREN.sub(drop, ar).strip()
    return ar2 or ar


def build(course):
    report = {'course': course, 'pages': []}
    for f in sorted(glob.glob('content/%s/*.md' % course)):
        src = find_source(course, f)
        page = {'file': f, 'src': src, 'converted': 0, 'flagged': [], 'en_only': 0,
                'structural': 0, 'title_from': None, 'title_to': None}
        if src is None:
            page['flagged'].append('(no English source found)')
            report['pages'].append(page)
            continue
        ar = md_headings(f)
        en = html_headings(src) if src.endswith('.html') else md_headings(src)
        lines = open(f, encoding='utf-8').read().split('\n')
        # A page that opens with its own chapter heading, when the source file carries that
        # title in frontmatter instead of as a heading: pair the two, so the extra Arabic
        # heading does not push every other pair out of step.
        en_fm = ''
        if src.endswith('.md'):
            sm = re.search(r'^title:\s*"(.*?)"\s*$', open(src, encoding='utf-8').read(800), re.M)
            if sm:
                en_fm = JUNK.sub('', sm.group(1)).strip()
        if en_fm and ar and ar[0]['level'] == 1 and len(ar) == len(en) + 1:
            first = ar.pop(0)
            body, marks = strip_markers(first['text'])
            if ARA.search(body):
                new = '# ' + en_fm + ' (' + clean_ar(body, en_fm) + ')'
                if marks:
                    new += ' ' + ' '.join(marks)
                lines[first['line'] - 1] = new
                page['converted'] += 1
        for kind, x, y in walk(ar, en):
            if x is None:
                page['en_only'] += 1
                continue
            a = ar[x]
            body, marks = strip_markers(a['text'])
            if not ARA.search(body) or body.strip().rstrip('.:') in STRUCTURAL_AR:
                page['structural'] += 1
                continue
            if kind == 'ar_only' or y is None:
                page['flagged'].append(a['text'][:90])
                continue
            enx = clean_en(en[y]['text'])
            if not enx:
                page['structural'] += 1
                continue
            arx = clean_ar(body, enx)
            new = '#' * a['level'] + ' ' + enx + ' (' + arx + ')'
            if marks:
                new += ' ' + ' '.join(marks)
            lines[a['line'] - 1] = new
            page['converted'] += 1
        raw = '\n'.join(lines)
        m = re.search(r'^title:\s*"(.*?)"\s*$', raw, re.M)
        en_title = ''
        if src.endswith('.md'):
            sm = re.search(r'^title:\s*"(.*?)"\s*$', open(src, encoding='utf-8').read(800), re.M)
            if sm:
                en_title = JUNK.sub('', sm.group(1)).strip()
        if m and en:
            old_title = m.group(1)
            if not en_title:
                en_title = clean_en(en[0]['text'])
            if ARA.search(old_title) and en_title and not ARA.search(en_title):
                new_title = '%s (%s)' % (en_title, old_title.strip())
                raw = raw[:m.start()] + 'title: "%s"' % new_title.replace('"', "'") + raw[m.end():]
                page['title_from'] = old_title
                page['title_to'] = new_title
        page['text'] = raw
        report['pages'].append(page)
    return report


if __name__ == '__main__':
    course = sys.argv[1]
    write = '--write' in sys.argv
    rep = build(course)
    conv = sum(p['converted'] for p in rep['pages'])
    flagged = sum(len(p['flagged']) for p in rep['pages'])
    titles = sum(1 for p in rep['pages'] if p['title_to'])
    print(json.dumps({'course': course, 'converted': conv, 'flagged': flagged,
                      'titles': titles, 'pages': len(rep['pages'])}, ensure_ascii=False))
    for p in rep['pages']:
        if p['flagged']:
            print(' FLAG', p['file'])
            for t in p['flagged'][:8]:
                print('    -', t)
    if write:
        for p in rep['pages']:
            if p.get('text') is not None:
                open(p['file'], 'w', encoding='utf-8').write(p['text'])
        json.dump(rep, open('/tmp/work/report-%s.json' % course, 'w'), ensure_ascii=False, indent=1)
        print('written')
