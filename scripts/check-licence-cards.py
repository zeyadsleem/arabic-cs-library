#!/usr/bin/env python3
"""Gate over the closing cards' licence line, read as the card prints it.

The card is what a reader sees, so this gate renders every closing note through
`qc.card_note` - the function the pipeline itself uses - instead of reading the spec's
prose. That distinction is the whole point of the rewrite: `required_credit` holds the
string a card prints, so comparing it against a spec's raw note measures two different
things, which is how this gate came to report 358 failing cards while no card was
missing its credit.

The licence is not one question but four, and each is asked on its own so a card cannot
pass one by satisfying another:

  credit       the book's `required_credit` appears in the printed line.
  attribution  the printed line names the source or its author, and is not a licence
               marker with nothing behind it.
  marker       the printed line carries what the book's terms require, and nothing the
               terms do not: a CC book its licence marker, an MIT or BSD book its marker
               and no link, a reserved book its own reservation and never the no-licence
               line, a copyright-notice book nothing but the credit, a silent book the
               no-licence marker and no licence claim.
  uri          a Creative Commons book's printed line carries that licence's deed URI,
               because CC BY-SA 4.0 Section 3(a)(1)(C) requires "the text of, or the URI
               or hyperlink to, this Public License", and the URI resolves to a page that
               names the same licence. A non-CC licence is not asked for one: MIT
               requires the copyright and permission notice and nothing more.

The uri assertion measures the line the card prints - qc.card_note's output, the same
string the pipeline renders - not the spec's note field on its own. The expected URI
comes from video/licence-deeds.tsv, a committed table of deeds that were fetched and
seen to name their licence on the date recorded there, so the verdict is the same on
any machine with the network unplugged. Refreshing that table is a separate, deliberate
run of scripts/verify-licence-deeds.py; the gate never fetches anything.

Which family a book is in comes from `terms_family` in video/licences.tsv, written from
the source with the string and the date beside it in `terms_family_evidence`. The
inference below - from licence_id and the wording of `licence_as_stated` - is only a
disagreement detector: where the two differ the row is printed for a person, and an
empty cell means nobody has read that source yet rather than that it is clean.

A card that fails is a finding unless `video/licence-exceptions.tsv` records that card
and that assertion, with the reason. Exceptions are card-level on purpose: a book-level
exemption for mathematics-for-cs would exempt 83 cards to forgive 46. The file is also
self-retiring - an exception whose card no longer fails is itself a finding, so a stale
reason cannot outlive the thing it excused.
"""
import csv
import glob
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
TABLE = os.path.join(REPO, 'video', 'licences.tsv')
DEEDS = os.path.join(REPO, 'video', 'licence-deeds.tsv')
EXCEPTIONS = os.path.join(REPO, 'video', 'licence-exceptions.tsv')
OUT = os.path.join(HERE, 'licence-cards.tsv')
BUDGET = os.path.join(REPO, 'video', 'licence-wave-budget.tsv')
# Cards that fail because the spec claims a page that is not served. A re-cut cannot
# clear these, so they are kept apart from the wave budget and reported as spec debt.
DEBT = os.path.join(REPO, 'video', 'licence-spec-debt.tsv')
MANIFEST = os.path.join(REPO, 'src', 'lib', 'generated', 'manifest.json')

for flag in ('--repo', '--out'):
    if flag in sys.argv:
        value = sys.argv[sys.argv.index(flag) + 1]
        if flag == '--repo':
            REPO = value
            TABLE = os.path.join(REPO, 'video', 'licences.tsv')
            EXCEPTIONS = os.path.join(REPO, 'video', 'licence-exceptions.tsv')
            MANIFEST = os.path.join(REPO, 'src', 'lib', 'generated', 'manifest.json')
        else:
            OUT = value

sys.path.insert(0, REPO)
from scripts.video import qc  # noqa: E402

MARKER = re.compile(r'\((CC[^)·]{0,60}|MIT|BSD[^)·]{0,40}|CC0[^)·]{0,40}|Apache[^)·]{0,30})(?:\s*·[^)]*)?\)')
URI = re.compile(r'(?<![\w/])((?:https?://)?(?:creativecommons\.org|opensource\.org|'
                 r'github\.com|gitlab\.com)/[^\s()·]+)')
NOLICENCE = 'المصدر لا يذكر ترخيصًا'
TRANSLATION = ('ترجمة عربية', 'الترجمة العربية', 'مترجمة إلى العربية')
RESERVED_WORDS = ('all rights reserved', 'all righs reserved', 'keeps copyright',
                  'rights not expressly granted', 'rights are reserved',
                  'ملكية خاصة', 'كل الحقوق محفوظة', 'جميع الحقوق محفوظة', 'حقوق محفوظة')
RESERVED_PHRASES = ('كل الحقوق محفوظة', 'جميع الحقوق محفوظة', 'ملكية خاصة', 'حقوق محفوظة')
CC_DEED = {
    'CC BY 4.0': ('by/4.0', 'Attribution 4.0'),
    'CC BY 3.0': ('by/3.0', 'Attribution 3.0'),
    'CC BY-SA 4.0': ('by-sa/4.0', 'Attribution-ShareAlike 4.0'),
    'CC BY-SA 3.0': ('by-sa/3.0', 'Attribution-ShareAlike 3.0'),
    'CC BY-NC 4.0': ('by-nc/4.0', 'Attribution-NonCommercial 4.0'),
    'CC BY-NC-SA 4.0': ('by-nc-sa/4.0', 'Attribution-NonCommercial-ShareAlike 4.0'),
    'CC BY-NC-SA 3.0': ('by-nc-sa/3.0', 'Attribution-NonCommercial-ShareAlike 3.0'),
    'CC BY-NC-ND 4.0': ('by-nc-nd/4.0', 'Attribution-NonCommercial-NoDerivatives 4.0'),
    'CC BY 2.5 CA': ('by/2.5/ca', 'Attribution 2.5 Canada'),
}
ND = ('crafting-interpreters', 'hpbn', 'game-programming-patterns', 'introtcs',
      'network-security', 'ocaml-cs3110')
BIDI = dict.fromkeys(map(ord, '\u2066\u2067\u2068\u2069\u200e\u200f'
                              '\u202a\u202b\u202c\u202d\u202e'), None)


def split_required_credit(required):
    """("credit", "reservation") for a required_credit written as "credit (reservation)".

    The parenthetical is the source's reserved statement, and the card may print it in a
    different place from the credit itself: use-the-index-luke's row carries both, and its
    cards put the credit in the byline slot and the reservation in the note.
    """
    text = (required or '').strip()
    m = re.match(r'^(.*?)\s*\(([^()]*)\)\s*$', text)
    if not m or not m.group(1).strip():
        return text, None
    return m.group(1).strip(), m.group(2).strip()


def card_key(text):
    """norm() with the renderer's ' · ' read as whitespace.

    The card joins the credit, a book's rights group and the translation sentence with
    " · ", while required_credit in video/licences.tsv carries the same content without
    that separator. Comparing the raw strings failed every card of a book whose row puts
    its rights group in parentheses - 27 use-the-index-luke cards - on the separator
    alone, and the wave budget then hid them.
    """
    return norm(text).replace(' · ', ' ')


def norm(text):
    # Arabic punctuation attaches to the word before it and is followed by one space. The
    # registry rows are hand-written and go-tasker's carries "Sriniously ؛ الترجمة" while
    # the composed credit writes "Sriniously؛ الترجمة" (qc.tight_arabic_punct, 20 Dec 2026),
    # so the spacing before the punctuation is compared away on both sides.
    out = ' '.join((text or '').translate(BIDI).split())
    out = re.sub(r'\s+([\u061b\u060c\u061f])', r'\1', out)
    return re.sub(r'([\u061b\u060c\u061f])(?=\S)', r'\1 ', out)


def short_uri(url):
    return re.sub(r'^https?://', '', (url or '').strip()).rstrip('/')


def head():
    try:
        return subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], cwd=REPO,
                              capture_output=True, text=True).stdout.strip()
    except OSError:
        return '?'


def segments(text):
    """Split a house credit line on ' · ', keeping parenthesised groups whole."""
    out, buf, depth, i, text = [], [], 0, 0, text or ''
    while i < len(text):
        ch = text[i]
        if ch == '(':
            depth += 1
        elif ch == ')':
            depth = max(0, depth - 1)
        if depth == 0 and text[i:i + 3] == ' · ':
            out.append(''.join(buf))
            buf = []
            i += 3
            continue
        buf.append(ch)
        i += 1
    out.append(''.join(buf))
    return [s.strip() for s in out if s.strip()]


def strip_credit(text):
    """A credit line with licence markers, deed URIs, translation statements and the
    no-licence marker taken out: what is left is the attribution."""
    out = []
    for seg in segments(text):
        seg = MARKER.sub('', seg)
        seg = URI.sub('', seg)
        seg = seg.replace(NOLICENCE, '')
        for word in TRANSLATION:
            seg = seg.replace(word, '')
        seg = seg.replace('()', '').strip(' ·—,،')
        if seg:
            out.append(seg)
    return norm(' · '.join(out))


def markers_in(text):
    return [m.group(1) for m in MARKER.finditer(text or '')]


def uris_in(text):
    return [m.group(1) for m in URI.finditer(text or '')]


def surnames(source_authors):
    source_authors = re.sub(r'\([^)]*\)', '', source_authors or '')
    out = []
    for name in re.split(r',| and | & |؛|;', source_authors):
        words = [w for w in name.split() if w]
        if words:
            out.append(words[-1])
    return out


QUOTED = re.compile(r'"[^"]*"|\u201c[^\u201d]*\u201d|\u00ab[^\u00bb]*\u00bb')


def unquoted(text):
    """The row's own words, with anything it is quoting set aside.

    A keyword inside a quotation is the source's sentence, not the row's classification:
    ostep's preface says the book "is not copyrighted ... - it is!", and reading the word
    copyrighted out of that sentence called the row copyright-notice against a column
    written reserved. The row's own words are what the inference is allowed to use.
    """
    return QUOTED.sub(' ', text or '')


def family_of(rule, quoted=False):
    """The family the row's own words point at, as a check on the column."""
    licence_id = (rule.get('licence_id') or '').strip()
    silent = (rule.get('source_states_no_licence') or '').strip().lower() == 'yes'
    stated = (rule.get('licence_as_stated') or '').lower()
    if not quoted:
        stated = unquoted(stated)
    if licence_id.startswith('CC'):
        return 'cc'
    if licence_id.upper().startswith('MIT'):
        return 'mit'
    if licence_id.upper().startswith('BSD'):
        return 'bsd'
    if silent and any(w in stated for w in RESERVED_WORDS):
        return 'reserved'
    if silent and ('©' in stated or 'copyright' in stated):
        return 'copyright-notice'
    if silent:
        return 'silent'
    return 'other'


def load_deeds(path=DEEDS):
    """licence_id -> the deed row recorded in video/licence-deeds.tsv.

    The table is evidence, not configuration: each row says which URI was fetched for
    that licence id and the date it was last seen to name that licence. A licence id
    with no row here is a finding, because a card printing a URI nobody verified is
    the defect this gate exists to catch.
    """
    rows = {}
    if not os.path.exists(path):
        return rows
    for row in csv.DictReader(open(path, encoding='utf-8'), delimiter='\t'):
        key = (row.get('licence_id') or '').strip()
        if key:
            rows[key] = row
    return rows


def with_codepoints(text, limit=600):
    """The line as it will read in a failure: ASCII as itself, anything else as U+XXXX."""
    out = []
    for ch in (text or '')[:limit]:
        if 32 <= ord(ch) < 127:
            out.append(ch)
        else:
            out.append('[U+%04X]' % ord(ch))
    return ''.join(out)


MAP = os.path.join(REPO, 'src', 'lib', 'video-map.json')


def served_page_cards(licences):
    """page path -> the note its closing card prints, for the card that ships there.

    The reserved check needs the card a named page actually shows, so the page is
    resolved the way the per-video gate resolves it: a spec claims a page through
    provenance.page, by its own stem, book-qualified as well as bare, and a bare
    "index" stem claims nothing.
    """
    try:
        videos = json.load(open(MAP, encoding='utf-8'))['videos']
    except (OSError, ValueError, KeyError):
        return {}
    claims = {}
    for path in sorted(glob.glob(os.path.join(REPO, 'video/specs/**/*.json'), recursive=True)):
        spec = json.load(open(path, encoding='utf-8'))
        prov = spec.get('provenance') or {}
        if prov.get('reconstructed') == 'closing-card only':
            continue
        page = prov.get('page') or ''
        if not page:
            continue
        stem = os.path.basename(page).rsplit('.', 1)[0]
        if stem == 'index':
            continue
        book = (spec.get('book') or '').strip()
        for key in ([book + '/' + stem] if book else []) + [stem]:
            claims.setdefault(key, []).append(spec)
    out = {}
    for site in videos:
        parts = [p for p in site.split('/') if p]
        if len(parts) < 4 or parts[0] != 'book':
            continue
        book, chapter, slug = parts[1], parts[2], parts[3]
        keys = ['%s--%s' % (chapter, slug)] + ([chapter] if slug == 'index' else [])
        spec = None
        for key in keys:
            cands = claims.get('%s/%s' % (book, key)) or [
                c for c in claims.get(key, []) if not (c.get('book') or '').strip()]
            for cand in cands:
                if [x for x in cand.get('scenes') or [] if x.get('template') == 'closing']:
                    spec = cand
                    break
            if spec:
                break
        if not spec:
            continue
        closing = [x for x in spec.get('scenes') or [] if x.get('template') == 'closing']
        out[site] = norm(qc.card_note(book, closing[-1].get('note') or '', licences))
    return out


def main():
    licences = {}
    for row in csv.DictReader(open(TABLE, encoding='utf-8'), delimiter='\t'):
        licences[row['book_slug']] = row
    manifest = json.load(open(MANIFEST, encoding='utf-8'))
    uris = {b['id']: short_uri(b.get('licenseUrl')) for b in manifest.get('books') or []}

    exceptions = {}
    if os.path.exists(EXCEPTIONS):
        for row in csv.DictReader(open(EXCEPTIONS, encoding='utf-8'), delimiter='\t'):
            exceptions[(row['book'], row['card_id'], row['assertion'])] = row

    # The wave budget: cards already known to predate the fix and owed a re-cut. A card
    # here is reported, not counted as a finding, so the gate stays green on debt it
    # already knows about; a card here that stops failing is a finding, so the list can
    # only fall by re-cutting, never by forgetting.
    budget = {}
    if os.path.exists(BUDGET):
        for row in csv.DictReader(open(BUDGET, encoding='utf-8'), delimiter='\t'):
            budget[(row['book'], row['card_id'])] = row

    try:
        served = set(json.load(open(MAP, encoding='utf-8'))['videos'])
    except (OSError, ValueError, KeyError):
        served = set()

    debt = {}
    if os.path.exists(DEBT):
        for row in csv.DictReader(open(DEBT, encoding='utf-8'), delimiter='\t'):
            debt[(row['book'], row['card_id'])] = row

    cards = []
    card_site = {}
    for path in sorted(glob.glob(os.path.join(REPO, 'video/specs/**/*.json'), recursive=True)):
        spec = json.load(open(path, encoding='utf-8'))
        book = spec.get('book')
        # The page this spec's card would ship on, so a spec-debt row can be checked
        # against the world instead of against whether the card happens to fail.
        page = (spec.get('provenance') or {}).get('page') or ''
        stem = os.path.basename(page).rsplit('.', 1)[0]
        site = None
        if page.startswith('content/') and '--' in stem:
            chapter, slug = stem.split('--', 1)
            site = '/book/%s/%s/%s/' % (book, chapter, slug)
        for scene in spec.get('scenes') or []:
            if scene.get('template') != 'closing':
                continue
            # The card's other words, so the credit check reads the line the viewer
            # sees rather than the note alone. A closing card composes three things:
            # the byline slot above the path, the path, and the note that qc.card_note
            # builds. Two use-the-index-luke cards carry the credit in the byline
            # slot, and reading the note alone reported the credit missing while the
            # frame printed it - the gate was reading one of the card's three lines.
            rest = norm(' '.join(str(scene.get(k) or '') for k in ('byline', 'title', 'url')))
            cards.append((book, scene.get('id') or '?', norm(scene.get('note')), path, rest))
            card_site[(book, scene.get('id') or '?')] = site

    deeds = load_deeds()
    findings = []
    holes = []
    info = []
    budgeted = set()
    budget_unseen = []
    owed = set()
    by_book = {}
    families = {}
    disagreements = []
    failing = set()

    for book, card_id, note, path, rest in cards:
        rule = licences.get(book) or {}
        state = by_book.setdefault(book, {'cards': 0, 'credit': 0, 'uri': 0,
                                          'attribution': 0, 'marker': 0, 'excepted': 0})
        state['cards'] += 1
        if not rule:
            findings.append([book, card_id, 'NO-RULE',
                             'the book has no row in video/licences.tsv'])
            continue
        printed = norm(' '.join(filter(None, (qc.card_note(book, note, licences), rest))))
        required = norm(rule.get('required_credit'))
        if not required:
            holes.append((book, card_id))
            continue

        column = (rule.get('terms_family') or '').strip()
        inferred = family_of(rule)
        family = column or inferred
        families.setdefault(book, (family, column or 'inferred'))
        if column and column != inferred and book not in {d[0] for d in disagreements}:
            # If the inference moves when quotations are put back, the difference came
            # from a quoted sentence and is not evidence against the column.
            if family_of(rule, quoted=True) == inferred:
                disagreements.append((book, column, inferred))

        licence_id = (rule.get('licence_id') or '').strip()
        misses = []

        # A card states its licence once. The id appears twice when a book's credit
        # carries a compound bracket - "(CC BY-NC-ND 4.0 for the text / MIT for the
        # code)" - and a marker is appended on top of it: the reader then sees the same
        # licence twice and the sentence's id no longer says what it means about the
        # code. The composer suppresses the marker for such a credit, so a duplicate
        # here is stored text that predates that rule. Found on 21 Dec by reading
        # eleven crafting-interpreters frames: 61 specs across two books carried it and
        # this check passed every one of them.
        #
        # A URI carries the licence's own short name - opensource.org/licenses/MIT - so
        # the id inside a URL is not a second statement of the licence. Counting it
        # would fail every MIT book that prints a URI, which is a false positive of the
        # kind that teaches people to skip a check.
        prose = re.sub(r"\S*/\S*", " ", printed)
        if licence_id and prose.count(licence_id) > 1:
            misses.append(('marker', 'the card states %r %d times; a credit that already '
                            'carries its licence must not be given a marker as well'
                            % (licence_id, prose.count(licence_id))))

        # 1. credit - the row's own credit string, as the card prints it.
        #
        # Two cards in the tree print the credit in the byline slot and the reservation in
        # the note, so the required string's two halves are on the card but not adjacent -
        # the path sits between them. Reading the note alone called the credit missing; now
        # the card's byline, title and path are read with it, and a credit whose required
        # form is "credit (reservation)" is satisfied when both halves are present, since
        # the card composes them in that order across three lines and the viewer reads all
        # three. The reservation is checked as its own rule further down either way.
        if card_key(required) not in card_key(printed):
            credit_part, reservation = split_required_credit(required)
            halves = (card_key(credit_part) in card_key(printed)
                      and (reservation is None or card_key(reservation) in card_key(printed)))
            if not halves:
                misses.append(('credit', 'the printed line does not carry the required credit %r'
                               % required))

        # 2. attribution - a line that names the source, not a bare marker.
        attribution = strip_credit(printed)
        if not attribution or len(attribution.split()) < 2:
            misses.append(('attribution',
                           'the printed line carries no attribution, only a licence statement'))
        else:
            author_names = surnames(rule.get('source_authors'))
            title = norm(rule.get('source_title'))
            forms = [required] if strip_credit(required) else []
            matches = (any(strip_credit(f) and strip_credit(f) in attribution for f in forms)
                       or any(n and n in printed for n in author_names)
                       or (title and title in printed))
            if not matches:
                info.append([book, card_id, 'ATTRIBUTION-FORM',
                             'attribution present but not in the row\'s form: %r' % attribution])

        # 3. marker - what this family's terms require, and nothing they do not.
        have = markers_in(printed)
        if family == 'silent':
            if NOLICENCE not in printed:
                misses.append(('marker', 'the source states no licence and the card does not say so'))
            claimed = have + [u for u in uris_in(printed)
                              if 'creativecommons.org' in u or 'opensource.org' in u]
            if claimed:
                misses.append(('marker', 'the card claims %r on a book whose source states no licence'
                               % (claimed[0],)))
        elif family in ('reserved', 'copyright-notice'):
            if NOLICENCE in printed:
                misses.append(('marker', 'the source states its rights; the card says it states no licence'))
            claimed = have + [u for u in uris_in(printed)
                              if 'creativecommons.org' in u or 'opensource.org' in u]
            if claimed:
                misses.append(('marker', 'the card claims %r on a book that grants no licence'
                               % (claimed[0],)))
            row_reserved = [p for p in RESERVED_PHRASES if p in required]
            if family == 'reserved' and row_reserved and not any(p in printed for p in row_reserved):
                misses.append(('marker', 'the row carries %r and the card does not print it'
                               % (row_reserved[0],)))
        else:
            want = (rule.get('marker_required') or '').strip('()')
            if want and not any(want == h or want in h for h in have):
                misses.append(('marker', 'the card does not carry the licence marker %r' % want))
            wrong = [h for h in have if want and h != want and want not in h and h not in want]
            if wrong:
                misses.append(('marker', 'the card prints %r where the row says %r'
                               % (wrong[0], want)))

        # 4. uri - a CC book's card prints the deed the committed table records for it.
        #    Two findings, two names: a card printing no URI at all, and a licence id
        #    whose URI nobody has verified. Neither is the other, and neither is called
        #    no-uri, because a count under a heading that names a different fault is how
        #    seven cards once looked like seven missing URIs.
        if family == 'cc':
            found = uris_in(printed)
            deed = deeds.get(licence_id) or {}
            want = (deed.get('uri') or '').strip()
            if not found:
                misses.append(('uri', 'no-uri-in-line: a %s book whose card prints no licence URI'
                               % licence_id))
            elif not want:
                misses.append(('uri', 'uri-unverified: %s has no row in video/licence-deeds.tsv, '
                               'so nobody has verified the URI its cards print; run '
                               'scripts/verify-licence-deeds.py and commit the row'
                               % licence_id))
            elif want not in found[0]:
                misses.append(('uri', 'wrong-deed: the card prints %r where the table records %r '
                               'for %s' % (found[0], want, licence_id)))

        if book in ND and not any(word in printed for word in TRANSLATION):
            misses.append(('marker', 'an ND book whose card does not say it is a translation'))

        for assertion, detail in misses:
            failing.add((book, card_id, assertion))
            if (book, card_id, assertion) in exceptions:
                state['excepted'] += 1
                continue
            if (book, card_id) in budget:
                budgeted.add((book, card_id))
                continue
            if (book, card_id) in debt:
                owed.add((book, card_id))
                continue
            state[assertion] += 1
            label = {'no-uri-in-line': 'NO-URI-IN-LINE',
                     'uri-unverified': 'URI-UNVERIFIED',
                     'wrong-deed': 'WRONG-DEED'}.get(detail.split(':', 1)[0],
                                                     'NO-' + assertion.upper())
            findings.append([book, card_id, label,
                             '%s | printed: %s' % (detail, with_codepoints(printed))])

    for (book, card_id, assertion), row in sorted(exceptions.items()):
        if (book, card_id, assertion) not in failing:
            findings.append([book, card_id, 'STALE-EXCEPTION',
                             'recorded as %r but the card no longer fails %s'
                             % (row.get('reason', ''), assertion)])
    # A budget row this gate no longer fails is not a row to take out. The budget records
    # films owed a re-cut: their cards were built before the renderer added a book's terms
    # group, so the frame the archive serves lacks it even though the spec renders it now.
    # This gate reads the rendered line and cannot see a film's pixels, so "the card no
    # longer fails here" is not evidence that the debt is paid - and deleting the row would
    # erase the only record of it. Printed on every run, with the row's reason, so the debt
    # stays visible instead of going quiet the moment this gate stopped failing it.
    for (book, card_id), row in sorted(budget.items()):
        if (book, card_id) not in budgeted:
            budget_unseen.append((book, card_id, row.get('reason', '')))
    # A spec-debt row says the card's page is not served, and that is a fact about the map,
    # not about whether the card fails. Judging it by the failure meant the row went "stale"
    # the moment the credit comparison stopped failing on the renderer's separator, which
    # said nothing about the page. The claim is checked here instead: still absent from the
    # map, the row holds and is printed; present in the map, the row is stale and is a
    # finding, because the spec's page is served now and the debt is paid.
    debt_unseen = []
    for (book, card_id), row in sorted(debt.items()):
        if (book, card_id) in owed:
            continue
        site = card_site.get((book, card_id))
        if site and site not in served:
            debt_unseen.append((book, card_id, site))
        else:
            findings.append([book, card_id, 'STALE-DEBT',
                             'recorded as spec debt, but its page %s is served now - the '
                             'spec claims a page the map carries, so the debt is paid'
                             % (site or '(no page recorded)')])

    # Where the reserved statement belongs is a column, not a rule of the gate: the row
    # says either "every card" or the pages it is printed on, with the evidence beside it.
    # The check asserts what the row says and nothing more, so a ruling that puts the
    # statement on one page cannot be overruled by the check.
    page_cards = served_page_cards(licences)
    reserved_gaps = []
    for book, (family, _) in sorted(families.items()):
        if family != 'reserved':
            continue
        rule = licences.get(book) or {}
        scope = (rule.get('reserved_scope') or '').strip()
        required = norm(rule.get('required_credit'))
        if not scope:
            reserved_gaps.append((book, 'unscoped',
                                  'the row does not say where the reserved statement belongs'))
            continue
        if scope.lower() == 'every card':
            if not any(p in required for p in RESERVED_PHRASES):
                reserved_gaps.append((book, 'every card',
                                      'the row says every card prints it, and required_credit carries no reserved statement'))
            continue
        for page in [p.strip() for p in scope.split(',') if p.strip()]:
            note = page_cards.get(page)
            if note is None:
                reserved_gaps.append((book, page, 'the row names this page but no closing card ships there'))
            elif not any(p in note for p in RESERVED_PHRASES):
                reserved_gaps.append((book, page, 'the card on this page prints no reserved statement'))

    with open(OUT, 'w', encoding='utf-8', newline='') as fh:
        w = csv.writer(fh, delimiter='\t', quoting=csv.QUOTE_MINIMAL, lineterminator='\n')
        w.writerow(['book', 'card_id', 'state', 'detail'])
        for row in findings + info:
            w.writerow(row)

    hole_books = sorted({b for b, _ in holes})
    print('head %s | %d closing card(s) over %d book(s)' % (head(), len(cards), len(by_book)))
    print('cards rendered through qc.card_note: %d | recorded exceptions: %d'
          % (len(cards), len(exceptions)))
    print('books with no required_credit (a hole in the table, not a pass): %d %s'
          % (len(hole_books), ', '.join(hole_books) if hole_books else ''))
    print('terms family per book: %d cc, %d mit, %d bsd, %d reserved, %d copyright-notice, '
          '%d silent, %d other, %d unread'
          % tuple([sum(1 for f, src in families.values() if f == k)
                   for k in ('cc', 'mit', 'bsd', 'reserved', 'copyright-notice', 'silent',
                             'other')]
                  + [sum(1 for _, src in families.values() if src == 'inferred')]))
    for book, s in sorted(by_book.items(), key=lambda kv: -(kv[1]['credit'] + kv[1]['uri']
                                                            + kv[1]['attribution'] + kv[1]['marker'])):
        bad = s['credit'] + s['uri'] + s['attribution'] + s['marker']
        if bad:
            print('  %-28s cards %3d  no-credit %3d  uri %3d  no-attrib %3d  no-marker %3d  excepted %3d'
                  % (book, s['cards'], s['credit'], s['uri'], s['attribution'], s['marker'],
                     s['excepted']))
    if debt_unseen:
        print('%d spec-debt card(s) still have no served page, so the row holds and the card '
              'is not a finding:' % len(debt_unseen))
        for book, card_id, site in debt_unseen:
            print('  DEBT-NO-PAGE %s/%s - %s' % (book, card_id, site))
    if budget_unseen:
        print('%d budget row(s) this gate no longer fails, because the card renders correctly '
              'now. They record films owed a re-cut, which this gate cannot see - they stay '
              'until the films are re-cut:' % len(budget_unseen))
        for book, card_id, reason in budget_unseen:
            print('  BUDGET-UNSEEN %s/%s - %s' % (book, card_id, reason[:110]))
    if budgeted:
        print('%d card(s) in the wave budget, re-cut owed and not findings: %d book(s)'
              % (len(budgeted), len({b for b, _ in budgeted})))
        for book in sorted({b for b, _ in budgeted}):
            print('  BUDGET %-24s %d card(s)' % (book, len([1 for b, _ in budgeted if b == book])))
    if owed:
        print('%d card(s) of spec debt, no served page and not findings: %d book(s)'
              % (len(owed), len({b for b, _ in owed})))
        for book in sorted({b for b, _ in owed}):
            print('  DEBT %-26s %d card(s)' % (book, len([1 for b, _ in owed if b == book])))
    if reserved_gaps:
        print('reserved books whose reserved statement is missing where the table says it belongs '
              '(a table gap, not a card failure): %d' % len(reserved_gaps))
        for book, where, why in reserved_gaps:
            print('  RESERVED-GAP %-22s %-34s %s' % (book, where, why))
    if disagreements:
        print('rows where the column and the inference disagree, for a person to read: %d' % len(disagreements))
        for book, col, inf in disagreements:
            print('  DISAGREE %-24s column %-18s inference %s' % (book, col, inf))
    if info:
        print('informational, not failures: %d card(s) whose attribution is present but not '
              'in the row\'s form' % len(info))
    bad = sorted({(r[0], r[1]) for r in findings})
    print('the uri column counts two different findings: a card printing no URI, and a card '
          'whose licence id has no verified row in video/licence-deeds.tsv')
    if findings:
        print('first findings, with the printed line as the card composes it '
              '(non-ASCII shown as U+XXXX; every finding is in the tsv):')
        for row in findings[:5]:
            print('  %-16s %-42s %s' % (row[2], row[0] + '/' + row[1], row[3]))
    print('cards failing: %d of %d (%d finding(s)) | see %s'
          % (len(bad), len(cards), len(findings), OUT))
    return 1 if (findings or holes or reserved_gaps) else 0


if __name__ == '__main__':
    sys.exit(main())
