"""Heading alignment + bilingual composition for arabic-cs-library.

Reads content/<course>/*.md (Arabic) and its English source, pairs headings by
position/level, and proposes `English (عربي)` headings.
"""
import glob
import html
import json
import os
import re
import sys
import difflib
import urllib.request

ARA = re.compile('[\u0600-\u06FF]')
LAT = re.compile('[A-Za-z]')
HEAD = re.compile(r'^(#{1,6})\s+(.*?)\s*$')
FENCE = re.compile(r'^\s*(`{3,}|~{3,})')
ANCH = re.compile(r'(\s*\{(?:#[^}]*|\.[^}]*)\})+\s*$')
ZW = re.compile('[\u200b\u200c\u200d\ufeff]')


CTRL = re.compile('[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]')


def clean(t):
    t = html.unescape(t)
    t = ZW.sub('', t)
    t = CTRL.sub('', t)
    t = t.replace('\ufffd', '')
    t = t.replace('\u00a0', ' ')
    t = re.sub(r'[ \t]{2,}', ' ', t)
    return t.strip()


def split_anchor(t):
    m = ANCH.search(t)
    if not m:
        return t, ''
    return t[:m.start()], m.group(0)


def iter_headings(path, skip_fences=True):
    """Yield (line_index, level, text) for body ATX headings.

    skip_fences=True matches the gate: a '#' line inside a fenced code block is
    not a heading. skip_fences=False is for alignment only: a translated page
    with a misplaced fence still has to line up with its source, and a heading
    hidden inside a fence must not shift every pair below it.
    """
    fence = None
    lines = open(path, encoding='utf-8').read().split('\n')
    fm = False
    for idx, s in enumerate(lines):
        if idx == 0 and s.strip() == '---':
            fm = True
            continue
        if fm:
            if s.strip() == '---':
                fm = False
            continue
        m = FENCE.match(s)
        if m:
            if fence is None:
                fence = m.group(1)[0]
            elif s.strip().startswith(fence * 3):
                fence = None
            if skip_fences:
                continue
        if fence and skip_fences:
            continue
        m = HEAD.match(s)
        if m:
            yield idx, len(m.group(1)), m.group(2)


def first_letter(t):
    t2 = re.sub(r'`[^`]*`', 'x', t)
    m = re.search(r'[A-Za-z\u0600-\u06FF]', t2)
    return m.group(0) if m else None


def is_violation(t):
    fl = first_letter(t)
    return bool(fl) and bool(ARA.match(fl))


def md_headings(path):
    return [(lvl, clean(t)) for _, lvl, t in iter_headings(path)]


TAG = re.compile(r'<[^>]+>')
SKIP_HTML = ('search-results-heading', 'print-preview')


def html_headings(path):
    s = open(path, encoding='utf-8', errors='replace').read()
    out = []
    for m in re.finditer(r'<h([1-6])([^>]*)>(.*?)</h\1>', s, re.S):
        attrs = m.group(2)
        if any(k in attrs for k in SKIP_HTML):
            continue
        t = clean(TAG.sub('', m.group(3)))
        if t:
            out.append((int(m.group(1)), t))
    return out


def url_headings(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (heading pass)'})
    s = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'replace')
    out = []
    for m in re.finditer(r'<h([1-6])([^>]*)>(.*?)</h\1>', s, re.S):
        attrs = m.group(2)
        if any(k in attrs for k in SKIP_HTML):
            continue
        t = clean(TAG.sub('', m.group(3)))
        if t:
            out.append((int(m.group(1)), t))
    return out


def align(ar, en):
    """ar/en: lists of (level, text). Return list of (i, j) pairs."""
    if len(ar) == len(en):
        return [(i, i) for i in range(len(ar))], []
    a = [x[0] for x in ar]
    b = [x[0] for x in en]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    pairs = []
    unmatched = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            for k in range(i2 - i1):
                pairs.append((i1 + k, j1 + k))
        elif tag == 'replace':
            n = min(i2 - i1, j2 - j1)
            for k in range(n):
                pairs.append((i1 + k, j1 + k))
            for k in range(i1 + n, i2):
                unmatched.append(k)
        elif tag == 'insert':
            for k in range(i1, i2):
                unmatched.append(k)
    return pairs, unmatched


def strip_leading(s, en):
    m = re.match(r'^(\d+(?:\.\d+)*)\.?\s*[-–—:]?\s*', s)
    if m and ARA.search(s[m.end():]):
        s = s[m.end():]
    while True:
        m = re.match(r'^([A-Za-z][A-Za-z0-9./+#’\'_-]*)([\s:.,–—+-]+)', s)
        if not m:
            break
        rest = s[m.end():]
        if not ARA.search(rest):
            break
        if m.group(1).lower() in en.lower():
            s = rest
        else:
            break
    return s.strip()


def arabic_part(core, en):
    """Return (arabic_part, gloss_from_heading)."""
    s = core.strip()
    gloss = None
    m = re.search(r'\s*\(([^()]*)\)\s*$', s)
    if m and LAT.search(m.group(1)) and not ARA.search(m.group(1)):
        gloss = clean(m.group(1))
        s = s[:m.start()].rstrip()
    s = strip_leading(s, en)
    return s.strip(), gloss


def drop_duplicate_parens(ar, en):
    """Drop a Latin-only parenthetical inside the Arabic when English already
    carries it, so the gloss never nests parentheses (it breaks bidi isolation)."""
    low = en.lower()

    def repl(m):
        inner = m.group(1).strip()
        if inner and LAT.search(inner) and not ARA.search(inner) and inner.lower() in low:
            return ''
        return m.group(0)

    out = re.sub(r'\s*\(([^()]*)\)', repl, ar)
    out = re.sub(r'\s{2,}', ' ', out).strip()
    return out


def compose(core, en):
    """Build the new heading core from the Arabic core and English text."""
    link = re.match(r'^\[(.*)\]\((.*)\)$', core.strip(), re.S)
    if link:
        ar, gloss = arabic_part(link.group(1), en)
        ar = drop_duplicate_parens(ar, en)
        return '[%s (%s)](%s)' % (en, ar, link.group(2)), gloss
    ar, gloss = arabic_part(core, en)
    if not ar:
        return None, gloss
    ar = drop_duplicate_parens(ar, en)
    return '%s (%s)' % (en, ar), gloss


def norm(t):
    t = re.sub(r'[^a-z0-9 ]+', ' ', t.lower())
    return ' '.join(t.split())


def similarity(a, b):
    a, b = norm(a), norm(b)
    if not a or not b:
        return 0.0
    return difflib.SequenceMatcher(None, a, b).ratio()
