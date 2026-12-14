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
    "/book/ostep/cpu-api/index/":
        "cardless and frozen pending the user's rights decision "
        "(todo-01M9VDNE61HH8M3EF84RK8TGMF); comes out when that decision lands, whether "
        "the answer is publish with a card or pull the row",
}

bad_provenance = []

MARKER = re.compile(r"\((CC[^)]{0,60}|MIT|BSD[^)]{0,30}|CC0[^)]{0,30}|Apache[^)]{0,20})\)")
URI = re.compile(r"(creativecommons\.org/licenses/|opensource\.org/licenses/)")


def norm(text):
    return " ".join((text or "").split())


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
    if (spec.get("provenance") or {}).get("reconstructed") == "closing-card only":
        return keys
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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--report", action="store_true", help="list findings, always exit 0")
    args = ap.parse_args()

    with open(VIDEO_MAP, encoding="utf-8") as fh:
        videos = json.load(fh)["videos"]
    index = specs_by_key()
    licences = licence_rows()

    failures = []
    no_card = []
    exceptions = []
    unverifiable = []
    checked = 0

    for site in sorted(videos):
        book, chapter, slug = key_of_page(site)
        if book is None:
            continue
        keys = ["%s--%s" % (chapter, slug)]
        if slug == "index":
            keys.append(chapter)
        found = []
        for key in keys:
            found = list(index.get("%s/%s" % (book, key), []))
            if found:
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
        note = norm(closing[-1].get("note") or "")
        row = licences.get(book) or {}
        required = norm(row.get("required_credit") or "")
        marker_required = (row.get("marker_required") or "").strip()
        licence_id = (row.get("licence_id") or "").strip()
        if not required:
            failures.append((site, "video/licences.tsv has no required_credit for %s" % book))
            continue
        if required and required not in note:
            failures.append((site, "card does not print the book's credit line"))
            continue
        if marker_required and not MARKER.search(note):
            failures.append((site, "card prints no licence marker, %s requires one" % book))
            continue
        if licence_id and licence_id != "none stated" and not URI.search(note):
            failures.append((site, "card prints no licence URI, the source states %s" % licence_id))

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
    if no_card:
        print("%d rows whose spec carries no closing card at all:" % len(no_card))
        for site, spec_name in no_card:
            print("  NO-CARD %s (spec %s)" % (site, spec_name))
    if failures:
        print("%d rows fail their own closing card:" % len(failures))
        for site, why in failures:
            print("  FAIL %s - %s" % (site, why))
    else:
        print("no row fails its own closing card")
    if args.report:
        return 0
    return 1 if (failures or no_card) else 0  # a known exception never fails the gate


if __name__ == "__main__":
    sys.exit(main())
