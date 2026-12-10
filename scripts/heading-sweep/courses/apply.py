import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from headings import (iter_headings, clean, split_anchor, is_violation,
                       md_headings, html_headings, url_headings, compose,
                       arabic_part, ARA, LAT, first_letter)
from drive import page_map, source_headings, frontmatter_source, CACHE
from dpalign import align_dp, similarity, norm_slug, norm_words

HERE = os.path.dirname(os.path.abspath(__file__))
MANUAL = {}
if os.path.exists(os.path.join(HERE, 'manual.json')):
    MANUAL = json.load(open(os.path.join(HERE, 'manual.json'), encoding='utf-8'))


def fm_title(path):
    txt = open(path, encoding='utf-8').read()
    m = re.match(r'^---\n(.*?)\n---\n', txt, re.S)
    if not m:
        return None
    for line in m.group(1).split('\n'):
        if line.startswith('title:'):
            v = line.split(':', 1)[1].strip()
            if len(v) >= 2 and v[0] == '"' and v[-1] == '"':
                v = v[1:-1]
            return clean(v)
    return None


def fm_title_line(path):
    """1-based line number of the `title:` key inside the frontmatter.

    Not every page keeps the title on line 2: the generated courses carry other
    keys first (mit-6100l has `book: mit-6100l` there), so writing at a fixed
    line would overwrite a real key.
    """
    txt = open(path, encoding='utf-8').read()
    m = re.match(r'^---\n(.*?)\n---\n', txt, re.S)
    if not m:
        return None
    for n, line in enumerate(m.group(1).split('\n'), start=2):
        if line.startswith('title:'):
            return n
    return None


def source_title(spec):
    if spec is None:
        return None
    kind = spec[0]
    if kind in ('md', 'mdindex'):
        t = fm_title(spec[1])
        if t and not re.match(r'^[\d.]+$', t):
            return t
        hs = md_headings(spec[1])
        return hs[0][1] if hs else None
    if kind == 'html':
        hs = html_headings(spec[1])
        if not hs:
            return None
        title = hs[1][1] if len(hs) > 1 and hs[1][0] == 1 else hs[0][1]
        return re.sub(r'^(Chapter|Appendix)\s+[\w]+\s*[:.\u2013-]?\s*', '', title)
    hs = source_headings(spec)
    if kind == 'epub':
        return re.sub(r'^\d+\.\s*', '', hs[0][1]) if hs else None
    for lvl, t in hs:
        if lvl == 1:
            return t
    return hs[0][1] if hs else None


LINK = re.compile(r'^\[(.*)\]\((/book/([^/]+)/(.*))\)$')


def link_english(page, core):
    """English for a heading that is a link: the linked source page's H1."""
    m = LINK.match(core.strip())
    if not m:
        return None
    course, path = m.group(3), m.group(4).rstrip('/')
    if course != 'devops-roadmap':
        return None
    url = 'https://devopsroadmap.io/' + path
    try:
        hs = source_headings(('cached-url', url))
    except Exception:
        return None
    for lvl, t in hs:
        if lvl == 1:
            return t
    return hs[0][1] if hs else None


def features(ar, fenced):
    out = []
    for idx, lvl, t in ar:
        core, anchor = split_anchor(t)
        _, gloss = arabic_part(core, '')
        out.append(dict(idx=idx, level=lvl, text=t, core=core,
                        anchor=anchor, gloss=gloss, fenced=idx in fenced))
    return out


def build(course):
    changes = []
    for f, spec in page_map(course):
        base = os.path.basename(f)
        ar = list(iter_headings(f, skip_fences=False))
        visible = set(idx for idx, _, _ in iter_headings(f))
        fenced = set(idx for idx, _, _ in ar) - visible
        feats = features(ar, fenced)
        en = source_headings(spec) if spec else []
        vidx = {i: k for k, i in enumerate(
            i for i, ft in enumerate(feats) if not ft['fenced'])}

        def manual_for(i):
            m = MANUAL.get('%s|%s' % (base, feats[i]['text']))
            if m is None:
                m = MANUAL.get('%s|#%d' % (base, vidx[i]))
            return m

        # a hand-pinned heading whose English is not in the source is an extra
        # section the Arabic page adds: it must not consume a source heading
        srcnorm = [norm_words(t) for lvl, t in en]
        srcnorm = [t for t in srcnorm if t]
        extras = set()
        for i in vidx:
            m = manual_for(i)
            if isinstance(m, dict):
                m = m.get('full') or m.get('en')
            if not m:
                continue
            n = norm_words(m)
            # a hand-pinned heading is extra only when no source heading shows
            # up in its text (a full replacement carries the Arabic too)
            if not any(t in n for t in srcnorm):
                extras.add(i)
        visidx = [i for i in vidx if i not in extras]
        vfeats = [feats[i] for i in visidx]
        pairs, unmatched = (align_dp(vfeats, en) if en
                            else ([], list(range(len(vfeats)))))
        pairmap = {visidx[i]: j for i, j in pairs}
        for i, ft in enumerate(feats):
            if ft['fenced']:
                continue
            if not is_violation(ft['text']):
                continue
            en_text = None
            src = ''
            manual = manual_for(i)
            if isinstance(manual, dict) and manual.get('full'):
                changes.append(dict(file=f, kind='heading', line=ft['idx'] + 1,
                                    old=ft['text'], new=manual['full'] + ft['anchor'],
                                    en=manual['full'], flag='manual-full', src='manual'))
                continue
            if isinstance(manual, dict):
                manual = manual.get('en')
            if manual:
                en_text, src = manual, 'manual'
            elif LINK.match(ft['core'].strip()):
                en_text, src = link_english(f, ft['core']), 'link-target'
            elif i in pairmap:
                en_text, src = en[pairmap[i]][1], 'aligned'
            if not en_text:
                changes.append(dict(file=f, kind='heading', line=ft['idx'] + 1,
                                    old=ft['text'], new=None, en=None,
                                    flag='unmatched', src=src))
                continue
            new, gloss = compose(ft['core'], en_text)
            if new is None:
                changes.append(dict(file=f, kind='heading', line=ft['idx'] + 1,
                                    old=ft['text'], new=None, en=en_text,
                                    flag='no-arabic', src=src))
                continue
            flag = ''
            if gloss and len(gloss.split()) >= 2 and similarity(gloss, en_text) < 0.6:
                flag = 'gloss-differs: %s' % gloss
            if src == 'aligned' and not ft['gloss'] and not ft['anchor']:
                flag = (flag + ' weak-anchor').strip()
            changes.append(dict(file=f, kind='heading', line=ft['idx'] + 1,
                                old=ft['text'], new=new + ft['anchor'], en=en_text,
                                flag=flag, src=src))
        # frontmatter title
        t = fm_title(f)
        tline = fm_title_line(f) or 2
        if t and is_violation(t):
            manual = MANUAL.get('%s|title' % base)
            st = manual or source_title(spec)
            if not st:
                changes.append(dict(file=f, kind='title', line=tline, old=t, new=None,
                                    en=None, flag='no-source-title', src=''))
            else:
                new, gloss = compose(t, st)
                if new is None:
                    changes.append(dict(file=f, kind='title', line=tline, old=t, new=None,
                                        en=st, flag='no-arabic', src='manual' if manual else 'source'))
                else:
                    changes.append(dict(file=f, kind='title', line=tline, old=t,
                                        new='"%s"' % new, en=st, flag='',
                                        src='manual' if manual else 'source'))
    return changes


def apply(course, changes):
    """Write the planned edits. Returns (written, skipped).

    A line that no longer looks like the heading the plan was built from is a
    skip, and a skip is a failure: the caller must not report success for a run
    that quietly left part of a page unconverted.
    """
    byfile = {}
    for c in changes:
        if c['new'] is None:
            continue
        byfile.setdefault(c['file'], []).append(c)
    n = 0
    skipped = []
    for f, cs in byfile.items():
        lines = open(f, encoding='utf-8').read().split('\n')
        for c in cs:
            i = c['line'] - 1
            if i >= len(lines):
                skipped.append((f, c['line'], 'line past the end of the file'))
                continue
            line = lines[i]
            if c['kind'] == 'heading':
                m = re.match(r'^(#{1,6}\s+)(.*)$', line)
                if not m:
                    skipped.append((f, c['line'], 'shape changed'))
                    continue
                lines[i] = m.group(1) + c['new']
            else:
                if not line.startswith('title:'):
                    skipped.append((f, c['line'], 'title key moved'))
                    continue
                lines[i] = 'title: ' + c['new']
            n += 1
        open(f, 'w', encoding='utf-8').write('\n'.join(lines))
    return n, skipped


if __name__ == '__main__':
    course = sys.argv[1]
    do_apply = '--apply' in sys.argv
    changes = build(course)
    todo = [c for c in changes if c['new']]
    blocked = [c for c in changes if c['new'] is None]
    print('course=%s violations=%d converted=%d blocked=%d gloss_flags=%d weak=%d' % (
        course, len(changes), len(todo), len(blocked),
        len([c for c in changes if c['flag'].startswith('gloss')]),
        len([c for c in changes if 'weak-anchor' in c['flag']])))
    out = os.path.join(os.environ.get('HEADING_OUT', '/tmp'), '%s-changes.tsv' % course)
    with open(out, 'w', encoding='utf-8') as fh:
        for c in changes:
            fh.write('\t'.join([c['file'], str(c['line']), c['kind'],
                                (c['old'] or '').replace('\t', ' '),
                                (c['new'] or '').replace('\t', ' '),
                                (c['en'] or '').replace('\t', ' '),
                                c['flag'], c.get('src', '')]) + '\n')
    for c in blocked:
        print('BLOCKED %s:%d %s | %s' % (c['file'].split('/')[-1], c['line'],
                                         c['old'][:70], c['flag']))
    if do_apply:
        written, skipped = apply(course, changes)
        print('applied %d line edits' % written)
        if skipped:
            print('SKIPPED %d line(s) that no longer match the plan:' % len(skipped))
            for f, line, why in skipped:
                print('   %s:%d %s' % (f, line, why))
            sys.exit(1)
