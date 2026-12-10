import re, os, sys, json, glob, html as htmllib

ARA = re.compile('[' + chr(0x600) + '-' + chr(0x6FF) + ']')
LAT = re.compile('[A-Za-z]')
TYPE_WORDS = ['Reading Questions', 'Section', 'Subsection', 'Worksheet', 'Exercises', 'Chapter', 'Appendix']
AR_CHROME = [re.compile('^(?:القسم|الفصل)\\s+[0-9]+(?:\\.[0-9]+)*\\.?\\s*[:：]?\\s*'),
             re.compile('^[0-9]+(?:\\.[0-9]+)*\\.?\\s+'),
             re.compile('^(?:قسم فرعي|ورقة العمل|تمارين|أسئلة القراءة|الملحق|ملحق)\\s*[:\\u061B]\\s*')]

def md_headings(path):
    out = []; fence = None
    for i, line in enumerate(open(path, encoding='utf-8'), 1):
        s = line.rstrip('\n')
        m = re.match(r'^\s*(`{3,}|~{3,})', s)
        if m:
            if fence is None: fence = m.group(1)[0]
            elif s.strip().startswith(fence * 3): fence = None
            continue
        if fence: continue
        m = re.match(r'^(#{1,6})\s+(.*?)\s*$', s)
        if m: out.append({'line': i, 'level': len(m.group(1)), 'text': m.group(2)})
    return out

def html_headings(path):
    s = open(path, encoding='utf-8', errors='replace').read()
    out = []
    for m in re.finditer(r'<h([1-6])([^>]*)>(.*?)</h\1>', s, re.S):
        attrs = m.group(2)
        if 'search-results-heading' in attrs or 'print-preview' in attrs: continue
        txt = re.sub(r'<[^>]+>', '', m.group(3))
        txt = htmllib.unescape(txt)
        txt = txt.strip()
        if not txt: continue
        out.append({'level': int(m.group(1)), 'text': txt, 'attrs': attrs})
    # the site's own page title sits in an h1 and has no counterpart on the page
    while out and out[0]['level'] == 1: out.pop(0)
    return out

def strip_markers(t):
    marks = re.findall(r'\{#[^}]+\}', t)
    body = re.sub(r'\s*\{#[^}]+\}', '', t).strip()
    return body, marks

def strip_type(t):
    parts = re.split(r'\s{2,}', t)
    if len(parts) > 1:
        head = parts[0].strip()
        rest = ' '.join(p.strip() for p in parts[1:] if p.strip())
        for w in TYPE_WORDS:
            if head == w or head.startswith(w + ' '):
                return rest if rest else head
        return t
    for w in TYPE_WORDS:
        if t.startswith(w + ' '): return t[len(w) + 1:].strip()
    return t

def strip_ar_chrome(t):
    for rx in AR_CHROME:
        m = rx.match(t)
        if m and len(t) > m.end():
            return t[m.end():].strip()
    return t

def find_source(course, arfile):
    head = open(arfile, encoding='utf-8').read(900)
    base = None
    m = re.search(r'^source:\s*(\S+)\s*$', head, re.M)
    if m:
        base = os.path.basename(m.group(1).split('?')[0].split('#')[0])
    cands = []
    if base:
        cands += [f'content-src/{course}/{base}', f'content-src/{course}/src/{base}',
                  re.sub(r'\.html$', '.md', f'content-src/{course}/{base}')]
    b = os.path.basename(arfile)
    stem = b.split('--')[0]
    cands += [f'content-src/{course}/{b}', f'content-src/{course}/src/{b}',
              f'content-src/{course}/src/{b.replace(".md", ".en.md")}',
              f'content-src/{course}/{b.replace(".md", ".en.md")}',
              f'content-src/{course}/src/{stem}.en.md',
              f'content-src/{course}/src/{stem}.md',
              f'content-src/{course}/{stem}.en.md',
              f'content-src/{course}/{stem}.md']
    for c in cands:
        if os.path.exists(c): return c
    return None

def classify(ar, en):
    ar_body, marks = strip_markers(ar)
    if not ARA.search(ar_body):
        return {'kind': 'structural'}
    if not en:
        return {'kind': 'no_en'}
    en_clean = strip_type(en)
    ar_clean = strip_ar_chrome(ar_body)
    return {'kind': 'pair', 'en': en_clean, 'ar': ar_clean, 'marks': marks}

def analyse(course):
    pages = []
    for f in sorted(glob.glob(f'content/{course}/*.md')):
        src = find_source(course, f)
        ar = md_headings(f)
        page = {'file': f, 'src': src, 'pairs': [], 'status': 'ok'}
        if src is None:
            page['status'] = 'no_source'
            pages.append(page); continue
        en = html_headings(src) if src.endswith('.html') else md_headings(src)
        if len(ar) != len(en):
            page['status'] = 'count_mismatch'
            page['ar_n'] = len(ar); page['en_n'] = len(en)
            page['pairs'] = [{'kind': 'unmatched'} for _ in ar]
            pages.append(page); continue
        for a, e in zip(ar, en):
            c = classify(a['text'], e['text'])
            c['line'] = a['line']; c['level'] = a['level']; c['ar_raw'] = a['text']; c['en_raw'] = e['text']
            page['pairs'].append(c)
        pages.append(page)
    return pages

if __name__ == '__main__':
    course = sys.argv[1]
    pages = analyse(course)
    kinds = {}
    for p in pages:
        for c in p['pairs']: kinds[c['kind']] = kinds.get(c['kind'], 0) + 1
    print(json.dumps({'course': course, 'pages': len(pages),
                      'status': {s: sum(1 for p in pages if p['status'] == s) for s in set(p['status'] for p in pages)},
                      'kinds': kinds,
                      'mismatches': [{'file': p['file'], 'ar': p.get('ar_n'), 'en': p.get('en_n'), 'src': p['src']} for p in pages if p['status'] == 'count_mismatch'],
                      }, ensure_ascii=False, indent=1))
