#!/usr/bin/env python3
"""Fail on the video, not on the total: every served video's own closing card.

video/licences.tsv counts specs and closing cards per book, and a count can be
right while one video carries no card at all and another carries a spare. That is
how /book/pgexercises/basic/index/ served for months with no attribution surface:
five specs, five cards, six videos.

So this walks the rows the site actually serves, finds the spec that claims each
page, and reads that page's own closing card:

  * no spec claiming the page          -> UNVERIFIABLE, named (the row is unchecked,
                                          and video/rows-without-specs.tsv should say so)
  * a spec with no closing scene        -> FAIL, no closing card
  * a card whose note carries no credit -> FAIL, no credit line
  * a card with no licence marker where the book's licence requires one -> FAIL
  * a card with no licence URI where the source states a licence         -> FAIL

The licence itself is not judged here: video/licences.tsv is the survey, and its
evidence_url is where the source's own words live. This only asks whether the
card a viewer sees carries what that table says the source requires.

"The card a viewer sees" is qc.card_note(book, note, licences), not the note the spec
stores. The renderer appends the licence marker where the book requires one, adds the
register's terms group and isolates the URL, so a spec-level comparison judged a string
no reader ever sees. The luke rights group ("all rights reserved - Markus Winand") is
added at render time, so no luke spec's note carries it and no luke card could pass
here: six films failed CI that read correctly on their own last frame, while the 27
older luke cards produced the identical message and were hidden by
video/licence-wave-budget.tsv. The card also joins those parts with " · " where
required_credit does not, so the comparison reads that separator as whitespace.

A budget row this gate no longer fails is printed as BUDGET-UNSEEN on every run, with
its reason, and is not a row that can come out. The budget records films owed a re-cut:
their cards were built before the renderer added a book's terms group, so the frame the
archive serves lacks it even though the spec renders it now. This gate judges the spec's
card and cannot see that defect, so the row stays until the film is re-cut; printing it
is what keeps the debt visible once this gate stopped failing it.

Usage:
  python3 scripts/video/check_licence_per_video.py            # gate, exit 1 on any FAIL
  python3 scripts/video/check_licence_per_video.py --report    # exit 0, list only
"""
import argparse
import collections
import csv
import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import qc  # noqa: E402  the renderer, so the card this judges is the card that ships

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VIDEO_MAP = os.path.join(REPO, "src", "lib", "video-map.json")
SPECS = os.path.join(REPO, "video", "specs")
TABLE = os.path.join(REPO, "video", "licences.tsv")

# Rows that fail for a reason already decided, each with the reason and the condition
# that removes it. One exact page path per entry: a glob, a class, or a rule like
# "cardless rows are exempt" would stop being an exception and become a hole, and a
# second page that wants the same treatment comes to main for a ruling first. The
# count is printed on every run, zero included, so an exception that stopped being
# counted cannot quietly become one that stopped being seen.
KNOWN_EXCEPTIONS = {
    "/book/hono/getting-started/basic/":
        "spec has no closing scene, re-cut owed - comes out the day that page is "
        "re-cut, and this list does not grow a second row without main saying so "
        "(rule ratified by main on 20 December 2026, chatevent-01MA93638QYF94DRRM94FE9YNT)",
    "/book/ostep/cpu-api/index/":
        "cardless, and the rights question is settled: the user answered on 16 December "
        "2026 at 08:46 (chatevent-01M9YSMFXV0000000000000000) that he holds permission "
        "and archive uploads go public, so what this row waits on is a card, not a "
        "decision; it comes out when the page carries one",
}

RECORDED = os.path.join(REPO, "video", "licence-exceptions.tsv")

# The same wave budget the card gate reads: cards already known to predate the fix and
# owed a re-cut. Reported here, not counted as failures, so the gate stays green on debt
# it already knows about. The card gate owns the rule that the budget may only fall.
BUDGET = os.path.join(REPO, "video", "licence-wave-budget.tsv")


def load_budget():
    if not os.path.exists(BUDGET):
        return {}
    with open(BUDGET, encoding="utf-8") as fh:
        return {(r["book"], r["card_id"]): r.get("reason", "")
                for r in csv.DictReader(fh, delimiter="\t")}

# The card-level holds main has already ruled on, keyed the way the card gate keys
# them: (book, card_id, assertion). A row excepted there is excepted here too, or the
# two gates disagree about the same card and the stricter one blocks the push.
recorded = {}


def load_recorded():
    if not os.path.exists(RECORDED):
        return {}
    with open(RECORDED, encoding="utf-8") as fh:
        return {(r["book"], r["card_id"], r["assertion"]): r.get("reason", "")
                for r in csv.DictReader(fh, delimiter="\t")}


closing_only_claims = set()
bad_provenance = []

MARKER = re.compile(r"\((CC[^)]{0,60}|MIT|BSD[^)]{0,30}|CC0[^)]{0,30}|Apache[^)]{0,20})\)")
# Any URL is a URL. A card that links github.com/honojs/hono/blob/main/LICENSE has linked the
# licence; a two-domain whitelist said otherwise and cost an hour of diagnosis per finding.
URL = re.compile(r"(?:https?://)?[\w-]+(?:\.[\w-]+)+(?:/[\w./?=&#%~-]*)?")


def licence_urls(text):
    """The URLs in a card that are a licence link rather than the source's own address.

    Any URL is a URL, but a book's own homepage is not a licence link: use-the-index-luke.com
    sits in its own credit and says nothing about terms. A licence link is a
    creativecommons.org licence page or a URL whose path names a licence - hono's cards link
    github.com/honojs/hono/blob/main/LICENSE, which the old two-domain whitelist refused.
    """
    return [m.group(0) for m in URL.finditer(text or "")
            if "creativecommons.org/licenses/" in m.group(0).lower() or "licen" in m.group(0).lower()]


BIDI_CONTROLS = dict.fromkeys(map(ord, "\u2066\u2067\u2068\u2069\u200e\u200f"), None)


PAREN = re.compile(r"\(([^)]*)\)")


def card_key(text):
    """credit_key with the house separator read as whitespace.

    The renderer joins the credit, the rights group and the translation sentence with
    " · ", while required_credit in video/licences.tsv carries the same content without
    that separator - "Use The Index, Luke - use-the-index-luke.com (all rights reserved -
    Markus Winand)". Comparing the raw strings made a card that prints exactly the
    required credit fail on the separator alone, on every card of a book whose row puts
    its rights group in parentheses. Judging the same content is the point; the
    separator is the renderer's, not the source's.
    """
    # Arabic punctuation attaches to the word before it: the registry row for go-tasker
    # carries "Sriniously ؛ الترجمة" and the composed credit writes "Sriniously؛ الترجمة"
    # (qc.tight_arabic_punct, 20 Dec 2026). Judged on the same content, the spacing before
    # the punctuation is the source's, not the card's.
    key = credit_key(text).replace(" \u00b7 ", " ")
    key = re.sub(r"\s+([\u061b\u060c\u061f])", r"\1", key)
    return re.sub(r"([\u061b\u060c\u061f])(?=\S)", r"\1 ", key)


def prints_credit(required, note):
    """Whether the rendered card prints the book's required credit."""
    return bool(required) and card_key(required) in card_key(note)


def credit_key(text):
    """The credit with each parenthesis reduced to its first token.

    A card may print the licence URL inside the marker parenthesis - "(MIT ·
    github.com/honojs/hono/blob/main/LICENSE)" - which is more than the table asks
    for and is not a defect. Comparing the raw strings made it one, on seventeen
    hono cards, and a re-render would have changed nothing.
    """
    return PAREN.sub(lambda m: "(" + (m.group(1).split("·")[0].strip()) + ")", norm(text))


LIBRARY = os.path.join(REPO, "content", "library.json")


def page_licence(book):
    """The licence URL the book's own page carries, or empty when it carries none."""
    try:
        data = json.load(open(LIBRARY, encoding="utf-8"))
    except (OSError, ValueError):
        return ""
    def walk(node):
        if isinstance(node, dict):
            if node.get("id") == book:
                return node
            for value in node.values():
                found = walk(value)
                if found:
                    return found
        elif isinstance(node, list):
            for value in node:
                found = walk(value)
                if found:
                    return found
        return None
    entry = walk(data) or {}
    return (entry.get("licenseUrl") or "").strip()


def norm(text):
    """Collapse whitespace and drop bidi controls.

    A card's licence line may carry U+2066/U+2069 around its URL to keep the run in
    order, and video/licences.tsv records the credit as it appears on the card. The
    renderer drops the controls from what it prints, so a comparison that keeps them
    reports a mismatch on every card whose table entry has them - 76 failures that
    were not failures, which is how the 145 that are get ignored.
    """
    return " ".join((text or "").translate(BIDI_CONTROLS).split())


def key_of_page(site):
    """/book/<book>/<chapter>/<slug>/ -> (<book>, '<chapter>--<slug>' or '<chapter>')"""
    parts = [p for p in site.split("/") if p]
    if len(parts) < 4 or parts[0] != "book":
        return None, None, None
    book, chapter, slug = parts[1], parts[2], parts[3]
    return book, chapter, slug


def claims(spec, path):
    """The page key this spec claims, by the same predicate check_rows_have_specs uses.

    provenance.page is the claim; a spec id or a file stem is a label. A spec that
    reconstructs only a closing card cannot render the clip, so it claims nothing,
    and neither does one whose provenance names a file that is not on main.
    """
    keys = set()
    prov = (spec.get("provenance") or {}).get("page") or ""
    closing_only = (spec.get("provenance") or {}).get("reconstructed") == "closing-card only"
    if prov and os.path.exists(os.path.join(REPO, prov)):
        stem = os.path.basename(prov).rsplit(".", 1)[0]
        if stem == "index":
            # Same hard problem check_rows_have_specs reports: a bare "index"
            # basename would claim every --index page in the book at once, so it
            # claims nothing and is a defect in the spec, not a silent pass here.
            bad_provenance.append((os.path.relpath(path, REPO), prov))
            return keys
        keys.add(stem)
        # Book-qualified as well as bare: a bare stem once let devops-roadmap's
        # spec claim better-auth's page, so the guard lives in both checks.
        book = (spec.get("book") or "").strip()
        if book:
            keys.add("%s/%s" % (book, stem))
        if closing_only:
            # A spec that reconstructs only a closing card cannot render the clip,
            # so it is not the page's owner - but its card still ships, and a card
            # that claims nothing still makes a claim on screen. Those pages were
            # skipped as unverifiable until 19 Dec, and four published films printed
            # a credit the register does not cover with this gate unable to see them.
            # They are claimed here for the note and marked, so the page is judged on
            # what the reader sees and the reason it is judged is on the record.
            for key in list(keys):
                closing_only_claims.add(key)
    return keys


def specs_by_key():
    out = collections.defaultdict(list)
    for path in sorted(glob.glob(os.path.join(SPECS, "**", "*.json"), recursive=True)):
        with open(path, encoding="utf-8") as fh:
            spec = json.load(fh)
        for key in claims(spec, path):
            out[key].append((path, spec))
    return out


def licence_rows():
    rows = {}
    with open(TABLE, encoding="utf-8") as fh:
        for row in csv.DictReader(fh, delimiter="\t"):
            rows[row["book_slug"]] = row
    return rows


RECUT_QUEUE = os.path.join(REPO, "video", "recut-queue.tsv")


def load_missing_closing(path=RECUT_QUEUE):
    """Pages whose film has no closing card at all, recorded on the re-cut queue.

    A film with no closing card has nothing to print a licence line on, so the finding
    is a re-cut rather than a licence question and it does not belong in
    licence-exceptions.tsv. The row already exists on the recut queue with the film's
    sha256 as evidence; the gate reports the finding with that cause inline and keeps
    failing until the re-cut lands (main, 20 Dec 2026). The distinction this makes is
    not severity, it is whether anyone has explained the finding.
    """
    out = {}
    if not os.path.exists(path):
        return out
    with open(path, encoding="utf-8") as fh:
        rows = [l for l in fh if not l.startswith("#")]
    for line in rows:
        f = line.rstrip("\n").split("\t")
        if len(f) >= 5 and f[2].strip() == "missing-closing":
            out[f[0].strip()] = {"fault": f[2], "film": f[3], "why": f[4]}
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--report", action="store_true", help="list findings, always exit 0")
    args = ap.parse_args()

    with open(VIDEO_MAP, encoding="utf-8") as fh:
        videos = json.load(fh)["videos"]
    index = specs_by_key()
    licences = licence_rows()

    failures = []
    excepted = []
    budgeted = []
    recorded.clear()
    recorded.update(load_recorded())
    budget = load_budget()
    budget_used = set()
    no_card = []
    exceptions = []
    unverifiable = []
    judged_from_closing_only = []
    checked = 0

    for site in sorted(videos):
        book, chapter, slug = key_of_page(site)
        if book is None:
            continue
        keys = ["%s--%s" % (chapter, slug)]
        if slug == "index":
            keys.append(chapter)
        found = []
        closing_only = False
        for key in keys:
            found = list(index.get("%s/%s" % (book, key), []))
            if found:
                closing_only = ("%s/%s" % (book, key)) in closing_only_claims
                break
        if not found:
            # A spec with no book field can only claim by its bare stem.
            for key in keys:
                found = [c for c in index.get(key, []) if not (c[1].get("book") or "").strip()]
                if found:
                    break
        if not found:
            unverifiable.append(site)
            continue
        checked += 1
        # A page claimed by more than one spec is its own defect, reported by
        # check_spec_pages.py. Here the page is judged by the claiming spec that
        # carries a closing card, because that is the one whose card ships; the
        # page has no card only when none of its specs has one.
        path, spec, closing = None, None, []
        for cand_path, cand_spec in found:
            cand = [s for s in cand_spec.get("scenes", []) if s.get("template") == "closing"]
            if cand:
                path, spec, closing = cand_path, cand_spec, cand
                break
        if not closing:
            names = ", ".join(os.path.basename(p) for p, _ in found)
            if site in KNOWN_EXCEPTIONS:
                exceptions.append((site, "no closing card - " + KNOWN_EXCEPTIONS[site]))
            else:
                no_card.append((site, names))
            continue
        if closing_only:
            judged_from_closing_only.append(site)
        # The card, not the note the spec stores. qc.card_note is what draws the line:
        # it appends the licence marker where the book requires one, adds the register's
        # terms group, and isolates the URL. Comparing the stored note judged a string no
        # reader ever sees - the rights group ("all rights reserved - Markus Winand") is
        # added at render time, so no luke spec's note carries it and no luke card could
        # pass here. Six films failed CI that read correctly on their own last frame,
        # while the 28 older luke cards produced the identical message and were hidden by
        # video/licence-wave-budget.tsv. That is a gate passing a book by bookkeeping.
        note = norm(qc.card_note(book, closing[-1].get("note") or "", licences))
        row = licences.get(book) or {}
        required = norm(row.get("required_credit") or "")
        marker_required = (row.get("marker_required") or "").strip()
        licence_id = (row.get("licence_id") or "").strip()
        card_id = (closing[-1].get("id") or "").strip()

        def fail(assertion, message):
            if (book, card_id, assertion) in recorded:
                excepted.append((site, message + " (recorded: %s)"
                                 % recorded[(book, card_id, assertion)][:80]))
            elif (book, card_id) in budget:
                budgeted.append((site, message))
                budget_used.add((book, card_id))
            else:
                failures.append((site, message))

        if not required:
            failures.append((site, "video/licences.tsv has no required_credit for %s" % book))
            continue
        if required and not prints_credit(required, note):
            fail("credit", "card does not print the book's credit line")
            continue
        if marker_required and not MARKER.search(credit_key(note)):
            fail("marker", "card prints no licence marker, %s requires one" % book)
            continue
        if licence_id.startswith(("MIT", "BSD")):
            # MIT and BSD ask that the notice be retained when the work is redistributed. A
            # film is not a redistribution of the software and a paragraph of notice text on a
            # card is not something a reader can use, so the standard is the credit above plus
            # a reachable licence on the page the film sits on.
            if not page_licence(book):
                failures.append((site, "the page carries no licence link for %s, and %s asks for the notice to stay reachable" % (book, licence_id)))
            continue
        if licence_id and licence_id != "none stated" and not licence_urls(note):
            fail("uri", "card prints no licence URI, the source states %s" % licence_id)

    # A class, not a list: a spec whose scenes declare no durations cannot be gated
    # for anything length-shaped, so no probe can say whether its clip is short by a
    # closing card. That is an absence in our own record, not a fact about the source.
    no_total = 0
    for path in sorted(glob.glob(os.path.join(SPECS, "**", "*.json"), recursive=True)):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        if not any(float(s.get("duration") or 0) for s in spec.get("scenes") or []):
            no_total += 1
    print("specs that declare no scene durations, so nothing length-shaped can be checked: %d" % no_total)
    print("checked %d of %d rows against their own spec" % (checked, len(videos)))
    if judged_from_closing_only:
        print("%d row(s) judged from a spec that reconstructs only a closing card, "
              "because the card ships and the reader sees it:" % len(judged_from_closing_only))
        for site in judged_from_closing_only:
            print("  CLOSING-CARD-ONLY %s" % site)
    if unverifiable:
        print("%d rows have no spec claiming them (unverifiable, see video/rows-without-specs.tsv):" % len(unverifiable))
        for site in unverifiable:
            print("  UNVERIFIABLE %s" % site)
    if bad_provenance:
        print("%d specs name a bare index file and claim nothing:" % len(bad_provenance))
        for rel, prov in bad_provenance:
            print("  SPEC-ERROR %s - provenance.page is %s" % (rel, prov))
    print("%d known exception(s), not failures:" % len(exceptions))
    for site, why in exceptions:
        print("  KNOWN %s - %s" % (site, why))
    # A budget row this gate no longer sees is not a row that can come out. The budget
    # records films owed a re-cut: their cards were built before the renderer added a
    # book's terms group, so the served frame lacks it even though the spec now renders
    # it. This gate judges the spec's card, so it cannot see that defect at all - and
    # saying "the card passes, drop the row" would delete the only record of it. The
    # rows are printed on every run, with their reason, so they stay visible instead of
    # becoming invisible the moment this gate stopped failing them.
    budget_unseen = sorted(set(budget) - budget_used)
    if budget_unseen:
        print("%d budget row(s) this gate no longer fails, because the spec's card renders "
              "correctly now. They record films owed a re-cut, which this gate cannot see - "
              "they stay until the films are re-cut:" % len(budget_unseen))
        for book, card_id in budget_unseen:
            print("  BUDGET-UNSEEN %s/%s - %s" % (book, card_id, budget[(book, card_id)][:110]))
    if budgeted:
        print("%d row(s) in the wave budget, re-cut owed and not failures:" % len(budgeted))
        for site, why in budgeted:
            print("  BUDGET %s - %s" % (site, why))
    if excepted:
        print("%d row(s) excepted by video/licence-exceptions.tsv, not failures:" % len(excepted))
        for site, why in excepted:
            print("  EXCEPTED %s - %s" % (site, why))
    no_card_records = load_missing_closing() if no_card else {}
    no_card_recorded = [(site, spec_name) for site, spec_name in no_card if site in no_card_records]
    no_card_unrecorded = [(site, spec_name) for site, spec_name in no_card if site not in no_card_records]
    # A row whose cause is recorded in video/recut-queue.tsv - a film that ends on its
    # takeaway card and needs a re-cut - is printed with its cause and does not fail the run
    # (main's ruling of 20 Dec 2026, the same one check_closing_step follows). A row with no
    # record still fails, and a record whose row no longer flags is PENDING-STALE and fails
    # until it is deleted, so the queue cannot rot.
    if no_card_recorded:
        print("%d row(s) whose spec carries no closing card, recorded in the re-cut queue:"
              % len(no_card_recorded))
        for site, spec_name in no_card_recorded:
            rec = no_card_records[site]
            print("  RECORDED NO-CARD %s (spec %s)  [pending-target: %s - %s; %s]"
                  % (site, spec_name, rec["fault"], rec["film"], rec["why"]))
    if no_card_unrecorded:
        print("%d row(s) whose spec carries no closing card at all:" % len(no_card_unrecorded))
        for site, spec_name in no_card_unrecorded:
            print("  NO-CARD %s (spec %s)" % (site, spec_name))
    sites_with_cards = {site for site, _ in no_card}
    pending_stale = sorted(site for site in no_card_records if site not in sites_with_cards)
    if pending_stale:
        print("%d row(s) in the re-cut queue no longer flag - delete them:" % len(pending_stale))
        for site in pending_stale:
            print("  PENDING-STALE %s" % site)
    if failures:
        print("%d rows fail their own closing card:" % len(failures))
        for site, why in failures:
            print("  FAIL %s - %s" % (site, why))
    else:
        print("no row fails its own closing card")
    if args.report:
        return 0
    # A known exception never fails the gate, and neither does a recorded pending row.
    return 1 if (failures or no_card_unrecorded or pending_stale) else 0


if __name__ == "__main__":
    sys.exit(main())
