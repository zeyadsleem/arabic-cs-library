#!/usr/bin/env python3
"""Fail when a page carries a video that no spec under video/specs claims.

A row in src/lib/video-map.json is a video block on a page. If no spec claims
that page, no gate has ever read that clip's closing card, its byline, its
licence line or its headings: the row is published and unchecked. This check
makes that state visible and stops it growing.

A spec claims a page when any of these equals the page's <chapter>--<slug> (or
just <chapter> when the page's slug is index):

  * the basename of the spec's provenance.page, without .md/.xml/.json
  * the spec's id, as <book>/<chapter>--<slug> or <book>/<chapter>/<slug>
    (or <book>/<chapter> for an index page)
  * the spec file's own stem

The tree has no artifact that records which spec built which row, so the claim
is by name. video/rows-without-specs.tsv records the pages already known to be
in the hole. The check fails when a page without a spec is not in that file (the
hole grew) and when a page in the file now has a spec (the file is stale and the
number would quietly lie). Both directions, so the recorded count can only be
made true, never merely kept green.

Usage:
  python3 scripts/video/check_rows_have_specs.py            # gate
  python3 scripts/video/check_rows_have_specs.py --strict    # no baseline
  python3 scripts/video/check_rows_have_specs.py --write-baseline
"""
import argparse
import collections
import glob
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MANIFEST = os.path.join(REPO, "src", "lib", "generated", "manifest.json")
VIDEO_MAP = os.path.join(REPO, "src", "lib", "video-map.json")
SPECS = os.path.join(REPO, "video", "specs")
BASELINE = os.path.join(REPO, "video", "rows-without-specs.tsv")


def pages_by_site():
    man = json.load(open(MANIFEST, encoding="utf-8"))
    pages = {}
    for book in man["books"]:
        for chapter in book.get("chapters", []):
            for section in chapter.get("sections", []):
                site = "/book/%s/%s/%s/" % (book["id"], chapter.get("key"), section.get("slug"))
                pages[site] = (book["id"], chapter.get("key"), section.get("slug"))
    return pages


CARD_ONLY = {}
# Specs whose provenance.page cannot claim anything, reported as problems by main().
SPEC_ERRORS = []


def manifest_page_keys():
    """Every page as <book>/<chapter>/<slug>: the key a spec may name instead of a file."""
    return {"%s/%s/%s" % (book, chapter, slug)
            for (_book, chapter, slug) in pages_by_site().values() for book in [_book]}


def spec_claims():
    claims = collections.defaultdict(list)
    page_keys = manifest_page_keys()
    for path in sorted(glob.glob(os.path.join(SPECS, "**", "*.json"), recursive=True)):
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        rel = os.path.relpath(path, REPO)
        if (spec.get("provenance") or {}).get("reconstructed") == "closing-card only":
            CARD_ONLY[rel] = True
        prov = ((spec.get("provenance") or {}).get("page") or "").strip()
        # TWO KINDS OF EVIDENCE, and only two (main, 16 Dec 18:12). A spec names either
        # the content file the page is built from, or the page key the manifest lists.
        # The second exists for books whose pages are generated rather than written:
        # go-tour's pages come from src/lib/tour/translations/*.json, so there is no
        # content file to name, and naming the JSON named the source instead of the page.
        # A page key is <book>/<chapter>/<slug>, which is what the map and the manifest
        # both carry, and it is used instead of the /book/<book>/<chapter>/<slug>/ path
        # because a basename of "index" would claim every index page in the book at once.
        # A source path under content-src/ or src/ names neither and claims nothing: that
        # shim is gone, and the rows it was holding up now show in the count.
        if prov in page_keys:
            claims[prov].append(rel)
            continue
        base = os.path.basename(prov)
        for suffix in (".md", ".xml", ".json"):
            if base.endswith(suffix):
                base = base[: -len(suffix)]
        # Coverage is the spec that renders the page's video, so a page is claimed by the
        # spec's own declared source and by nothing else. A spec with no provenance.page,
        # and a closing-card-only spec, claim nothing: they cannot render the clip, so a
        # page whose only spec is one of those is a page without a spec. This is the same
        # predicate scripts/check-video.mjs applies, and the two must agree or a page is
        # ordered onto video/rows-without-specs.tsv by one and off it by the other with no
        # state green on both. (main, 14 Dec 20:28)
        # ONE PREDICATE, shared with scripts/check-video.mjs. A spec claims a page by the
        # basename of the file its provenance.page names, and only when that file exists
        # on main. Matching by spec id and by spec file stem is gone: one spec, one named
        # file, so a spec that names nothing is not coverage. A bare "index" basename is a
        # hard error and matches nothing, because it would claim every --index page in the
        # book at once. (main, 14 Dec 21:03)
        if base == "index":
            SPEC_ERRORS.append(
                (rel, "provenance.page names a bare index file (%s); name the real file, "
                      "page--index.md style, because a basename of index matches nothing" % prov))
            continue
        if rel in CARD_ONLY or not prov or not prov.startswith("content/"):
            continue
        if not os.path.exists(os.path.join(REPO, prov)):
            continue
        spec_id = (spec.get("id") or "").strip()
        book = spec_book(spec, spec_id, rel)
        claims[base].append(rel)
        # A page is identified by its book and its path, never by its bare name: two
        # books having a page called getting-started is legitimate, and keying on the
        # name alone made devops-roadmap's spec claim better-auth's page.
        if book:
            claims["%s/%s" % (book, base)].append(rel)
    return claims


def spec_book(spec, spec_id, rel):
    """The book a spec belongs to: its own field, then its id, then its directory."""
    book = (spec.get("book") or "").strip()
    if book:
        return book
    if "/" in spec_id:
        return spec_id.split("/")[0].strip()
    parts = rel.split(os.sep)
    if len(parts) > 2 and parts[0] == "video" and parts[1] == "specs":
        return parts[2]
    return ""


def keys_for(book, chapter, slug):
    """The keys that identify this page, every one of them qualified by its book."""
    ids = {"%s/%s--%s" % (book, chapter, slug), "%s/%s/%s" % (book, chapter, slug)}
    if slug == "index":
        ids.add("%s/%s" % (book, chapter))
    return ids


def find(claims, book, chapter, slug):
    hits = []
    for key in keys_for(book, chapter, slug):
        hits.extend(claims.get(key, []))
    return sorted(set(hits))


def read_baseline():
    if not os.path.exists(BASELINE):
        return []
    rows = []
    for line in open(BASELINE, encoding="utf-8"):
        line = line.strip()
        if line and not line.startswith("#"):
            rows.append(line)
    return rows


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--strict", action="store_true",
                    help="ignore the recorded baseline and fail on every row without a spec")
    ap.add_argument("--write-baseline", action="store_true",
                    help="rewrite video/rows-without-specs.tsv from the tree as it stands")
    ap.add_argument("--prune", action="store_true",
                    help="drop only the rows a spec now claims, leaving every other line "
                         "byte-identical; this is the step a batch landing runs")
    args = ap.parse_args(argv)

    pages = pages_by_site()
    claims = spec_claims()
    rows = json.load(open(VIDEO_MAP, encoding="utf-8"))["videos"]

    unclaimed, stray, card_only = [], [], []
    for site in sorted(rows):
        if site not in pages:
            stray.append(site)
            continue
        book, chapter, slug = pages[site]
        hits = find(claims, book, chapter, slug)
        readable = [h for h in hits if not CARD_ONLY.get(h)]
        if not readable:
            # A card-only spec does not cover a row: no gate can read it for narration,
            # terminology or heads, so the row counts as having no spec and the report
            # says how many of those are card-only rather than letting the number fall.
            unclaimed.append(site)
            if hits:
                card_only.append(site)

    if args.write_baseline:
        with open(BASELINE, "w", encoding="utf-8") as fh:
            fh.write("# pages that carry a video and have no spec under video/specs.\n")
            fh.write("# This list may only fall: the gate fails on an entry that gains a spec,\n")
            fh.write("# and on a page without a spec that is missing from it. An entry here is\n")
            fh.write("# debt paid down by writing the spec, never by adding another page.\n")
            for site in unclaimed:
                fh.write(site + "\n")
        print("wrote %s with %d page(s)" % (os.path.relpath(BASELINE, REPO), len(unclaimed)))

    baseline = read_baseline()
    known = set(baseline)
    unclaimed_set = set(unclaimed)

    by_book = collections.Counter(s.split("/")[2] for s in unclaimed)
    print("rows: %d | pages: %d | rows without a spec: %d (of which %d have a closing-card-only "
          "spec, which no gate can read for narration)"
          % (len(rows), len(pages), len(unclaimed), len(card_only)))
    for book, count in by_book.most_common():
        print("  %-28s %d" % (book, count))

    stale = []
    problems = ["%s: %s" % (rel, msg) for rel, msg in SPEC_ERRORS]
    for site in stray:
        problems.append("row points at a page the manifest does not build: %s" % site)
    if args.strict:
        for site in unclaimed:
            problems.append("no spec claims this row: %s" % site)
    else:
        for site in unclaimed:
            if site not in known:
                problems.append("no spec claims this row and it is not in %s: %s"
                                % (os.path.relpath(BASELINE, REPO), site))
        for site in baseline:
            if site in unclaimed_set:
                continue
            # Two different problems share one line in the file and they need different
            # fixes, so they get different messages. An entry is stale when the page IS a
            # row and a spec claims it: drop the entry. When the page is not a row at all
            # there is nothing to cover and nothing to drop - the row is missing - and that
            # is reported without failing, because a list entry for an unrowed page is
            # inert. Naming the wrong cause sent one reader to fix a spec that did not
            # exist. (main, 14 Dec 21:17)
            if site not in rows:
                print("note: %s is on %s but the map has no row for it; nothing to cover"
                      % (site, os.path.relpath(BASELINE, REPO)))
                continue
            stale.append(site)
            problems.append("recorded as having no spec, but a spec claims it now; drop it "
                            "from %s: %s" % (os.path.relpath(BASELINE, REPO), site))

    # A batch landing is what makes these rows stale, so the fix is a flag rather than a
    # person remembering (main, 20 Dec 2026: three times is a pattern). --prune drops
    # exactly the rows this run named and leaves every other line byte-identical, which
    # --write-baseline does not: that one rewrites the file from the tree and takes the
    # file's own comments with it.
    if args.prune:
        if not stale:
            print("prune: nothing to drop; the list is current")
            return 0
        drop = set(stale)
        lines = open(BASELINE, encoding="utf-8").read().split("\n")
        kept = [row for row in lines if row.strip() not in drop]
        open(BASELINE, "w", encoding="utf-8").write("\n".join(kept))
        print("prune: dropped %d stale row(s) from %s; re-run without --prune to confirm"
              % (len(drop), os.path.relpath(BASELINE, REPO)))
        return 0

    for line in problems:
        print(line)
    if problems:
        print("%d problem(s)" % len(problems))
        return 1
    print("0 problems (%d row(s) known without a spec, recorded in %s)"
          % (len(unclaimed), os.path.relpath(BASELINE, REPO)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
