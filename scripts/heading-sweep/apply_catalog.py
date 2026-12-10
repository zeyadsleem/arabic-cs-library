"""Bilingual heading pass for a course whose pages live in a JSON catalogue.

Some courses keep their Arabic pages as catalogue entries rather than as files under
`content/`: `content-src/better-auth-translations.json` holds one `{title, body}` per page,
keyed by the page key, and `scripts/build-better-auth.mjs` writes `content/<course>/` from
it. Editing `content/` there is lost on the next build, so the pass runs on the catalogue.

    python3 scripts/heading-sweep/apply_catalog.py better-auth \
        content-src/better-auth-translations.json content-src/better-auth [--write]

Each entry's English counterpart is `<src-dir>/<key>.md`. Pairing, chrome stripping and
flagging are the same code the file-based pass uses; a heading with no counterpart in the
source is left alone and reported.
"""
import json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bilingual import strip_markers, strip_type, ARA, md_headings  # noqa: E402
from align2 import walk, STRUCTURAL_AR  # noqa: E402
from apply import clean_en, clean_ar  # noqa: E402


def headings_of_text(text):
    """Same shape as bilingual.md_headings, for a body held in memory."""
    out = []
    fence = None
    for i, line in enumerate(text.split('\n'), 1):
        s = line.rstrip()
        m = re.match(r'^\s*(`{3,}|~{3,})', s)
        if m:
            if fence is None:
                fence = m.group(1)[0]
            elif s.strip().startswith(fence * 3):
                fence = None
            continue
        if fence:
            continue
        m = re.match(r'^(#{1,6})\s+(.*?)\s*$', s)
        if m:
            out.append({'line': i, 'level': len(m.group(1)), 'text': m.group(2)})
    return out


URL_SUFFIX = re.compile(r'\s*\(\s*(?:/|https?://)[^)]*\)\s*$')


def strip_url_suffix(text):
    """A source heading often ends with its own link target, e.g.
    'Installation (/docs/installation)'. That is not part of the heading."""
    return URL_SUFFIX.sub('', text).strip()


def convert_page(lines, ar, en):
    converted = 0
    flagged = []
    structural = 0
    for kind, x, y in walk(ar, en):
        if x is None:
            continue
        a = ar[x]
        body, marks = strip_markers(a['text'])
        if not ARA.search(body) or body.strip().rstrip('.:') in STRUCTURAL_AR:
            structural += 1
            continue
        if kind == 'ar_only' or y is None:
            flagged.append(a['text'][:90])
            continue
        enx = strip_url_suffix(clean_en(en[y]['text']))
        if not enx:
            structural += 1
            continue
        new = '#' * a['level'] + ' ' + enx + ' (' + clean_ar(body, enx) + ')'
        if marks:
            new += ' ' + ' '.join(marks)
        lines[a['line'] - 1] = new
        converted += 1
    for h in ar:
        stripped = strip_url_suffix(lines[h['line'] - 1])
        if stripped != lines[h['line'] - 1]:
            lines[h['line'] - 1] = stripped
    return converted, flagged, structural


def main():
    course, catalog_path, src_dir = sys.argv[1], sys.argv[2], sys.argv[3]
    write = '--write' in sys.argv
    cat = json.load(open(catalog_path, encoding='utf-8'))
    total = {'converted': 0, 'flagged': 0, 'titles': 0, 'pages': 0}
    report = []
    for key, entry in cat.items():
        src = os.path.join(src_dir, key + '.md')
        if not os.path.exists(src):
            report.append({'key': key, 'note': 'no source'})
            continue
        en = md_headings(src)
        body = entry.get('body', '')
        ar = headings_of_text(body)
        lines = body.split('\n')
        converted, flagged, _ = convert_page(lines, ar, en)
        entry['body'] = '\n'.join(lines)
        title = strip_url_suffix(entry.get('title', ''))
        entry['title'] = title
        if en and ARA.search(title):
            en_title = strip_url_suffix(clean_en(en[0]['text']))
            if en_title and not ARA.search(en_title):
                entry['title'] = '%s (%s)' % (en_title, title.strip())
                total['titles'] += 1
        total['converted'] += converted
        total['flagged'] += len(flagged)
        total['pages'] += 1
        if flagged:
            report.append({'key': key, 'flagged': flagged})
    print(json.dumps(dict(course=course, **total), ensure_ascii=False))
    for r in report:
        print(' ', r['key'], r.get('flagged', r.get('note')))
    if write:
        json.dump(cat, open(catalog_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
        print('written', catalog_path)


main()
