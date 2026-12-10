"""DP alignment of Arabic headings to English source headings."""
import re
import difflib

ARA = re.compile('[\u0600-\u06FF]')
LAT = re.compile('[A-Za-z]')


def norm_slug(s):
    return re.sub(r'[^a-z0-9]', '', s.lower())


def norm_words(t):
    t = re.sub(r'[^a-z0-9 ]+', ' ', t.lower())
    return ' '.join(t.split())


def similarity(a, b):
    a, b = norm_words(a), norm_words(b)
    if not a or not b:
        return 0.0
    return difflib.SequenceMatcher(None, a, b).ratio()


def lat_tokens(t):
    return set(w.lower() for w in re.findall(r'[A-Za-z][A-Za-z0-9.\-]*', t)
               if len(w) > 1)


def score(ar, en):
    """ar: dict(level, core, anchor, gloss); en: (level, text)."""
    s = 0.0
    if ar['level'] == en[0]:
        s += 2.0
    else:
        s -= 0.5
    if ar['anchor']:
        a = norm_slug(re.sub(r'[{}#.]', '', ar['anchor']))
        if a and a == norm_slug(en[1]):
            s += 8.0
    if ar['gloss']:
        sim = similarity(ar['gloss'], en[1])
        if sim >= 0.6:
            s += 5.0 * sim
        elif sim < 0.25:
            s -= 1.0
    # Latin technical tokens carried by the Arabic heading are strong evidence
    lt = lat_tokens(ar['core'])
    if lt:
        et = lat_tokens(en[1])
        if lt & et:
            s += 3.0 * len(lt & et)
        else:
            s -= 0.5
    # a tiny preference for pairing over skipping keeps ties in order
    return s + 0.01


def align_dp(ars, ens, gap=-1.5):
    n, m = len(ars), len(ens)
    NEG = -1e9
    dp = [[NEG] * (m + 1) for _ in range(n + 1)]
    bt = [[None] * (m + 1) for _ in range(n + 1)]
    dp[0][0] = 0.0
    for i in range(n + 1):
        for j in range(m + 1):
            if dp[i][j] == NEG:
                continue
            cur = dp[i][j]
            if i < n and j < m:
                v = cur + score(ars[i], ens[j])
                if v > dp[i + 1][j + 1]:
                    dp[i + 1][j + 1] = v
                    bt[i + 1][j + 1] = 'diag'
            if i < n:
                v = cur + gap
                if v > dp[i + 1][j]:
                    dp[i + 1][j] = v
                    bt[i + 1][j] = 'up'
            if j < m:
                v = cur + gap
                if v > dp[i][j + 1]:
                    dp[i][j + 1] = v
                    bt[i][j + 1] = 'left'
    pairs = []
    i, j = n, m
    while i > 0 or j > 0:
        step = bt[i][j]
        if step == 'diag':
            pairs.append((i - 1, j - 1))
            i -= 1
            j -= 1
        elif step == 'up':
            i -= 1
        else:
            j -= 1
    pairs.reverse()
    paired_ar = set(p[0] for p in pairs)
    unmatched = [k for k in range(n) if k not in paired_ar]
    return pairs, unmatched
