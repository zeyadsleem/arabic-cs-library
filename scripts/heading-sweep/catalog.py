"""Make hono / better-auth headings bilingual in their translation catalogues.

The generators key every translated string by the SHA-256 of its trimmed English
text, so the pairing is exact and needs no alignment: take each heading in the
English source, look its hash up in the catalogue, and rewrite the value as
`English (عربي)`.
"""
import hashlib, json, re, sys, glob, os

ARA = re.compile('[' + chr(0x600) + '-' + chr(0x6FF) + ']')
FENCE = re.compile(r'^ {0,3}(`{3,}|~{3,})')


def headings(path):
    out = []
    fence = None
    for line in open(path, encoding='utf-8'):
        s = line.rstrip('\n')
        m = FENCE.match(s)
        if m:
            if fence is None:
                fence = m.group(1)[0]
            elif s.strip().startswith(fence * 3):
                fence = None
            continue
        if fence:
            continue
        m = re.match(r'^#{1,6}\s+(.*?)\s*$', s)
        if m:
            out.append(m.group(1))
    return out


def main():
    course, src_dir, cat_path = sys.argv[1], sys.argv[2], sys.argv[3]
    cat = json.load(open(cat_path, encoding='utf-8'))
    seen = set()
    changed = 0
    missing = 0
    for f in sorted(glob.glob(os.path.join(src_dir, '*.md'))):
        for h in headings(f):
            t = h.strip()
            if t in seen:
                continue
            seen.add(t)
            key = hashlib.sha256(t.encode('utf-8')).hexdigest()
            ar = cat.get(key)
            if ar is None:
                missing += 1
                continue
            if not ARA.search(ar) or ARA.search(re.sub(r'\([^)]*\)', '', t)):
                continue
            if ar.strip().startswith(t):
                continue
            new = '%s (%s)' % (t, ar.strip())
            if cat[key] != new:
                cat[key] = new
                changed += 1
    json.dump(cat, open(cat_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print(json.dumps({'course': course, 'headings': len(seen), 'changed': changed,
                      'no_translation': missing}, ensure_ascii=False))


main()
