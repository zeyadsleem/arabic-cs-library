#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every row's label against the title its page prints.

A row's label is the caption under a player. The page owns the words, so a label that
says something the page does not print is a defect, or an exception with a reason in
video/row-label-baseline.tsv.

A label has two consumers, not one: the row under its own player, and the byline of the
closing card on the page before it, which prints the destination's name. A label held
because one of those is already published must be held for both, so a rewrite has to be
checked against the cards' bylines as well as against the page - five labels rewritten
against the page alone moved five published bylines on 20 Dec. Two shapes are exceptions rather than defects: a label that
is a shorter form of the page title, and a label that drops the page's subtitle. A short
caption under a player is a label doing its job.

The page title is read the way the build reads it: the section's own page under content/
when the book writes one, and the manifest's title for a book whose pages are generated
from a source file (go-tour). Reading only the markdown tree is the mistake that once
made 95 generated pages look like pages that do not exist.

Two failure modes. A disagreement that is not in the baseline fails, and the message
names the row, the label, the page's title and the shape. A baseline row whose label now
matches its page is stale and also fails, so the list is a queue that empties.

    python3 scripts/video/check_row_labels.py
    python3 scripts/video/check_row_labels.py --update-baseline   # only to shrink it
"""
from __future__ import annotations

import argparse
import collections
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
MAP = os.path.join("src", "lib", "video-map.json")
MANIFEST = os.path.join("src", "lib", "generated", "manifest.json")
BASELINE = os.path.join("video", "row-label-baseline.tsv")

AR = re.compile(r'[\u0600-\u06ff]')
LAT = re.compile(r'[A-Za-z]')
BLESSED = ('one is a shorter form of the other',
           'page title carries a subtitle the label drops',
           'left as it is: the page title does not fit a label')


def norm(s):
    s = (s or '').strip()
    s = re.sub(r'[\u064b-\u0652\u0670]', '', s)
    s = re.sub(r'[إأآ]', 'ا', s).replace('ى', 'ي').replace('ة', 'ه')
    s = re.sub(r'[^\w\s]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def arabic_of(title):
    t = (title or '').strip()
    m = re.search(r'\(([^()]*)\)\s*$', t)
    if m and AR.search(m.group(1)):
        return m.group(1).strip()
    return t


def page_titles(repo):
    """{(book, chapter, slug): printed title}, from the page file or the manifest."""
    titles = {}
    files = collections.defaultdict(list)
    for p in glob.glob(os.path.join(repo, "content", "*", "*.md")):
        files[os.path.basename(os.path.dirname(p))].append(p)
    manifest_path = os.path.join(repo, MANIFEST)
    sections = {}
    if os.path.exists(manifest_path):
        for s in json.load(open(manifest_path, encoding='utf-8'))['sections']:
            sections[(s['book'], s['chapter'], s['slug'])] = s.get('title') or ''
    for key, title in sections.items():
        book, chapter, slug = key
        found = None
        for c in (os.path.join(repo, 'content', book, '%s--%s.md' % (chapter, slug)),
                  os.path.join(repo, 'content', book, '%s--index.md' % chapter),
                  os.path.join(repo, 'content', book, '%s.md' % chapter)):
            if os.path.exists(c):
                found = c
                break
        if not found:
            for p in files.get(book, []):
                if os.path.basename(p)[:-3].endswith('--' + slug):
                    found = p
                    break
        if found:
            raw = open(found, encoding='utf-8').read()
            m = re.search(r'^title:\s*"?(.*?)"?\s*$', raw[:800], re.M)
            if m:
                title = m.group(1)
        titles[key] = title
    return titles


def shape_of(label, arabic, full=None):
    tail = label.split('·', 1)[1].strip() if '·' in label else label.strip()
    a, b = norm(tail), norm(arabic)
    # The page's words are its whole printed title: "English (Arabic)" is one title, so a
    # label that carries all of it agrees with the page even though it carries more than
    # the Arabic half.
    if a == b or (full and a == norm(full)):
        return 'same', tail
    if '·' not in label:
        return 'label is a section marker, not a title', tail
    if AR.search(tail) and not AR.search(arabic):
        return 'label is Arabic, the page prints Latin', tail
    if LAT.search(tail) and AR.search(arabic) and not LAT.search(arabic):
        return 'label keeps a Latin name the page translates', tail
    if b.startswith(a + ' ') or b.startswith(a + ':'):
        return 'page title carries a subtitle the label drops', tail
    if a.startswith(b + ' '):
        return 'label adds words the page does not print', tail
    if a in b or b in a:
        return 'one is a shorter form of the other', tail
    return 'different words', tail


def load_baseline(path):
    rows = {}
    if not os.path.exists(path):
        return rows
    for line in open(path, encoding='utf-8'):
        if line.startswith('#') or not line.strip():
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2:
            rows[parts[0]] = parts[1]
    return rows


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--repo", default=REPO)
    ap.add_argument("--update-baseline", action="store_true",
                    help="write the exceptions found now; only ever shrinks the list")
    args = ap.parse_args(argv)
    repo = args.repo
    vmap = json.load(open(os.path.join(repo, MAP), encoding='utf-8'))['videos']
    titles = page_titles(repo)
    baseline = load_baseline(os.path.join(repo, BASELINE))

    counts = collections.Counter()
    failing = []
    seen = set()
    for key in sorted(vmap):
        parts = [x for x in key.split('/') if x]
        if len(parts) < 4:
            continue
        title = titles.get((parts[1], parts[2], parts[3]))
        if not title:
            continue
        shape, tail = shape_of(vmap[key].get('label') or '', arabic_of(title), title)
        counts[shape] += 1
        if shape == 'same':
            continue
        seen.add(key)
        if key in baseline:
            continue
        failing.append((key, shape, tail, arabic_of(title)))

    stale = []
    for k, recorded in baseline.items():
        if k not in vmap:
            stale.append(k)
            continue
        parts = [x for x in k.split('/') if x]
        title = titles.get((parts[1], parts[2], parts[3])) if len(parts) >= 4 else None
        if not title:
            continue
        shape, _ = shape_of(vmap[k].get('label') or '', arabic_of(title), title)
        if shape == 'same':
            stale.append(k)

    print('row labels: %d row(s)' % len(vmap))
    for shape, n in counts.most_common():
        print('  %-46s %4d' % (shape, n))
    if args.update_baseline:
        keep = {k: s for k, s in baseline.items() if k in seen and s in BLESSED}
        for key, shape, tail, arabic in failing:
            if shape in BLESSED:
                keep[key] = shape
        path = os.path.join(repo, BASELINE)
        head = []
        if os.path.exists(path):
            for line in open(path, encoding='utf-8'):
                if not line.startswith('#'):
                    break
                head.append(line.rstrip('\n'))
        with open(path, 'w', encoding='utf-8') as fh:
            if head:
                fh.write('\n'.join(head) + '\n')
            for k in sorted(keep):
                fh.write('%s\t%s\n' % (k, keep[k]))
        print('baseline written with %d row(s)' % len(keep))
        return 0
    if failing:
        print()
        print('%d row label(s) disagree with their page and are not in %s:'
              % (len(failing), BASELINE))
        for key, shape, tail, arabic in failing:
            print('  %s\n    label %r\n    page  %r\n    shape %s' % (key, tail, arabic, shape))
    if stale:
        print()
        print('%d stale baseline row(s): the label now matches its page, or the row is gone'
              % len(stale))
        for k in stale[:20]:
            print('  ', k)
    if failing or stale:
        return 1
    print('row-label check: 0 new disagreement(s), %d known exception(s)' % len(baseline))
    return 0


if __name__ == '__main__':
    sys.exit(main())
