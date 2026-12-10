import glob
import json
import os
import urllib.request
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from headings import (iter_headings, clean, split_anchor, is_violation,
                       md_headings, html_headings, url_headings, arabic_part,
                       compose, similarity, ARA, LAT)
from dpalign import align_dp


CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'srcache')

SICP_FILES = {
    'c0-frontmatter--index': 'c0-frontmatter/dedication.md',
    'c0-frontmatter--shukr-taqdir': 'c0-frontmatter/acknowledgments.md',
    'c0-frontmatter--tamhida-1st': 'c0-frontmatter/preface-1e.md',
    'c0-frontmatter--tamhida-2nd': 'c0-frontmatter/preface.md',
    'c0-frontmatter--taqdimah': 'c0-frontmatter/foreword.md',
    'c6-backmatter--bayanta-nashr': 'c6-backmatter/colophon.md',
    'c6-backmatter--index': 'c6-backmatter/references.md',
    'c6-backmatter--lista-ashkal': 'c6-backmatter/figures.md',
    'c6-backmatter--lista-tamrin': 'c6-backmatter/exercises.md',
}

LEARN_OCAML = {
    'working-environment': 'mainch1.html',
    'first-steps': 'mainch2.html',
    'ocaml-concepts': 'mainch3.html',
    'arrays': 'mainch4.html',
    'sets-and-dictionaries': 'mainch5.html',
    'queues': 'mainch6.html',
    'graphs': 'mainch7.html',
    'disjoint-sets': 'mainch8.html',
    'zippers': 'mainch9.html',
    'arithmetic': 'mainch10.html',
    'dynamic-programming': 'mainch11.html',
    'sorting': 'mainch12.html',
    'graph-algorithms': 'mainch13.html',
    'preface': 'mainli2.html',
    'references': 'mainli3.html',
}




def frontmatter_source(path):
    txt = open(path, encoding='utf-8').read()
    m = re.match(r'^---\n(.*?)\n---\n', txt, re.S)
    if not m:
        return None
    for line in m.group(1).split('\n'):
        if line.startswith('source:'):
            return line.split(':', 1)[1].strip().strip('"')
    return None


def page_map(course):
    """Return list of (content_path, source_loader, source_label)."""
    out = []
    files = sorted(glob.glob('content/%s/*.md' % course))
    for f in files:
        base = os.path.basename(f)[:-3]
        src = None
        if course == 'devops-roadmap':
            u = frontmatter_source(f)
            if u:
                src = ('cached-url', u)
        elif course == 'learn-ocaml':
            name = LEARN_OCAML.get(base.split('--')[0])
            if name:
                src = ('epub', name)
        elif course == 'db-design':
            slug = base.split('--')[0]
            p = 'content-src/db-design/%s.html' % slug
            if os.path.exists(p):
                src = ('html', p)
            else:
                p = 'content-src/db-design/%s.md' % slug
                if os.path.exists(p):
                    src = ('md', p)
        elif course == 'hpbn':
            slug = base.split('--')[0]
            p = 'content-src/%s/%s.md' % (course, slug)
            if os.path.exists(p):
                src = ('md', p)
        elif course == 'patterns-dev':
            p = 'content-src/patterns-dev/markdown/%s.md' % base
            if os.path.exists(p):
                src = ('md', p)
        elif course == 'sicp':
            if '--' not in base:
                out.append((f, None))
                continue
            if base in SICP_FILES:
                out.append((f, ('md', 'content-src/sicp/%s' % SICP_FILES[base])))
                continue
            ch, slug = base.split('--', 1)
            if slug == 'index':
                p = 'content-src/sicp/%s/index.md' % ch
                if os.path.exists(p):
                    src = ('mdindex', p, ch)
            else:
                p = 'content-src/sicp/%s/%s.md' % (ch, slug)
                if os.path.exists(p):
                    src = ('md', p)
        out.append((f, src))
    return out


def source_headings(spec):
    kind = spec[0]
    if kind == 'md':
        return md_headings(spec[1])
    if kind == 'mdindex':
        base = md_headings(spec[1])
        d = os.path.dirname(spec[1])
        secs = sorted(glob.glob(os.path.join(d, '*.md')))
        secs = [s for s in secs if os.path.basename(s) not in ('index.md',)]
        extra = md_headings(secs[0]) if secs else []
        return base + extra
    if kind == 'html':
        hs = html_headings(spec[1])
        # the first two h1s are the book title and the chapter title, both of
        # which the page's own title carries; neither may consume an Arabic
        # heading
        if len(hs) > 1 and hs[0][0] == 1 and hs[1][0] == 1:
            hs = hs[2:]
        elif hs and hs[0][0] == 1:
            hs = hs[1:]
        return hs
    if kind == 'url':
        return url_headings(spec[1])
    if kind == 'epub':
        import zipfile
        z = zipfile.ZipFile('content-src/learn-ocaml/lpo.epub')
        s = z.read('OEBPS/' + spec[1]).decode('utf-8', 'replace')
        out = []
        for m in re.finditer(r'<h([1-6])[^>]*>(.*?)</h\1>', s, re.S):
            t = clean(re.sub(r'<[^>]+>', ' ', m.group(2)))
            mm = re.match(r'^Chapter\s+(\d+)\s+(.*)$', t)
            if mm:
                t = '%s. %s' % (mm.group(1), mm.group(2))
            if t:
                out.append((int(m.group(1)), t))
        return out
    if kind == 'cached-url':
        os.makedirs(CACHE, exist_ok=True)
        name = re.sub(r'[^A-Za-z0-9]+', '_', spec[1]) + '.html'
        p = os.path.join(CACHE, name)
        if not os.path.exists(p):
            import subprocess
            subprocess.run(['curl', '-sL', '--max-time', '40', '-o', p, spec[1]], check=True)
        return html_headings(p)
    raise SystemExit('bad spec')


def report(course, verbose=0):
    rows = []
    stats = dict(files=0, headings=0, violations=0, paired=0, unmatched=0,
                 no_english=0, gloss_diff=0, latin_only=0)
    for f, spec in page_map(course):
        stats['files'] += 1
        ar = [(idx, lvl, t) for idx, lvl, t in iter_headings(f)]
        stats['headings'] += len(ar)
        bad = [(idx, lvl, t) for idx, lvl, t in ar if is_violation(t)]
        stats['violations'] += len(bad)
        if spec is None:
            for idx, lvl, t in bad:
                rows.append(dict(page=f, line=idx + 1, level=lvl, old=t,
                                 new=None, en=None, flag='no-source'))
            stats['no_english'] += len(bad)
            continue
        en = source_headings(spec)
        # Same aligner apply.py uses. The positional align() this used to call is
        # the one the README warns about: one missing source section shifts a
        # whole page by a heading or more.
        ars = []
        for idx, lvl, t in ar:
            core, anchor = split_anchor(clean(t))
            _, gloss = arabic_part(core, '')
            ars.append(dict(level=lvl, core=core, anchor=anchor, gloss=gloss))
        pairs, unmatched = align_dp(ars, en) if en else ([], list(range(len(ars))))
        pairmap = {i: j for i, j in pairs}
        for i, (idx, lvl, t) in enumerate(ar):
            if not is_violation(t):
                continue
            if i not in pairmap:
                rows.append(dict(page=f, line=idx + 1, level=lvl, old=t,
                                 new=None, en=None, flag='unmatched'))
                stats['unmatched'] += 1
                continue
            en_text = en[pairmap[i]][1]
            core, anchor = split_anchor(t)
            new, gloss = compose(core, en_text)
            flag = ''
            if new is None:
                flag = 'no-arabic'
            elif gloss and similarity(gloss, en_text) < 0.72:
                flag = 'gloss-differs: %s' % gloss
                stats['gloss_diff'] += 1
            rows.append(dict(page=f, line=idx + 1, level=lvl, old=t,
                             new=new, en=en_text, flag=flag))
            stats['paired'] += 1
    return stats, rows


if __name__ == '__main__':
    course = sys.argv[1]
    limit = int(sys.argv[2]) if len(sys.argv) > 2 else 20
    stats, rows = report(course)
    print(json.dumps(stats))
    print('--- flagged (%d) ---' % len([r for r in rows if r['flag']]))
    for r in rows:
        if r['flag']:
            print('%s:%d %s | OLD %s | EN %s | %s' % (r['page'].split('/')[-1], r['line'], 'h%d' % r['level'], r['old'][:70], (r['en'] or '')[:60], r['flag'][:80]))
    print('--- sample converted (%d) ---' % limit)
    for r in rows[:limit]:
        print('OLD %s' % r['old'][:100])
        print('NEW %s' % (r['new'] or '')[:120])
