import re, sys, json, glob, os, difflib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bilingual import md_headings, html_headings, strip_markers, strip_type, ARA, find_source

NUM = re.compile(r'\d+(?:\.\d+)*')

# Generic structural labels: used only to decide which English heading belongs
# with which Arabic heading, never to write the heading text. Only labels that
# occur at most once per page are used as anchors, so a repeated label can never
# drag a pair out of order.
SINGLETON = {
    'reading questions': 'RQ', 'أسئلة القراءة': 'RQ',
    'investigate!': 'INVEST', 'استكشف!': 'INVEST',
    'objectives': 'OBJ', 'الأهداف': 'OBJ',
    'section preview': 'PREVIEW', 'معاينة القسم': 'PREVIEW',
    'preview activity': 'ACT', 'نشاط تمهيدي': 'ACT',
    'chapter summary': 'SUMMARY', 'خلاصة الفصل': 'SUMMARY',
    'محتوى الفصل': 'TOC',
    'exercises exercises': 'EXERCISES', 'exercises': 'EXERCISES',
}
STRUCTURAL_AR = {'محتوى الفصل'}


def label_of(text):
    t = re.sub(r'\s+', ' ', text).strip().rstrip('.:').lower()
    for k, v in SINGLETON.items():
        if t == k or t.startswith(k + ' ') or t.startswith(k + ':'):
            return v
    return None


def key(h):
    body, _ = strip_markers(h['text'])
    body = re.sub(r'\s+', ' ', body).strip()
    lab = label_of(body)
    if lab:
        return 'l:' + lab
    m = NUM.search(body)
    if m:
        return 'n:' + m.group(0)
    return None


def align(ar, en):
    ak = [key(h) or '@a%d' % i for i, h in enumerate(ar)]
    ek = [key(h) or '@e%d' % i for i, h in enumerate(en)]
    sm = difflib.SequenceMatcher(None, ak, ek, autojunk=False)
    pairs = []
    for block in sm.get_matching_blocks():
        for k in range(block.size):
            pairs.append((block.a + k, block.b + k))
    pairs.sort()
    return pairs


def walk(ar, en):
    """Return a list of ('pair', ai, ei) / ('ar_only', ai, None) / ('en_only', None, ei)."""
    pairs = align(ar, en)
    prev_a = -1
    prev_e = -1
    result = []
    for (ai, ei) in pairs + [(len(ar), len(en))]:
        gap_ar = list(range(prev_a + 1, ai))
        gap_en = list(range(prev_e + 1, ei))
        if len(gap_ar) == len(gap_en):
            for x, y in zip(gap_ar, gap_en):
                result.append(('pair', x, y))
        else:
            for x in gap_ar:
                result.append(('ar_only', x, None))
            for y in gap_en:
                result.append(('en_only', None, y))
        if ai < len(ar) and ei < len(en):
            result.append(('pair', ai, ei))
        prev_a, prev_e = ai, ei
    # a single leftover on each side is the page-title heading: pair it
    left_ar = [r for r in result if r[0] == 'ar_only']
    left_en = [r for r in result if r[0] == 'en_only']
    if len(left_ar) == 1 and len(left_en) == 1:
        result = [r for r in result if r[0] == 'pair']
        result.append(('pair', left_ar[0][1], left_en[0][2]))
        result.sort(key=lambda r: r[1] if r[1] is not None else 10 ** 6)
    return result


def analyse(course):
    pages = []
    for f in sorted(glob.glob('content/%s/*.md' % course)):
        src = find_source(course, f)
        page = {'file': f, 'src': src, 'status': 'ok', 'conv': 0, 'flagged': 0, 'skipped': 0, 'en_only': 0}
        if src is None:
            page['status'] = 'no_source'
            pages.append(page)
            continue
        ar = md_headings(f)
        en = html_headings(src) if src.endswith('.html') else md_headings(src)
        for kind, x, y in walk(ar, en):
            if kind == 'en_only':
                page['en_only'] += 1
                continue
            body, _ = strip_markers(ar[x]['text'])
            if not ARA.search(body) or body.strip().rstrip('.:') in STRUCTURAL_AR:
                page['skipped'] += 1
                continue
            if kind == 'ar_only':
                page['flagged'] += 1
                continue
            page['conv'] += 1
        pages.append(page)
    return pages


if __name__ == '__main__':
    course = sys.argv[1]
    pages = analyse(course)
    tot = lambda k: sum(p[k] for p in pages)
    print(json.dumps({'course': course, 'pages': len(pages),
                      'convertible': tot('conv'), 'flagged_ar_only': tot('flagged'),
                      'structural': tot('skipped'), 'en_only_dropped': tot('en_only'),
                      'pages_with_flags': sum(1 for p in pages if p['flagged'])}, ensure_ascii=False))
