# -*- coding: utf-8 -*-
"""Check a spec's text before you render or mux anything.

    python3 scripts/video/check_spec.py video/specs/mit-6100l/lecture-08.json
    python3 scripts/video/check_spec.py video/specs/**/*.json --heads

Runs the same rules the build's render gate runs, so a defect is caught on the
spec instead of on a rendered card that then has to be thrown away:

  text    an Arabic letter glued to a Latin token, a backtick in an item, box
          drawing in a code card, two Latin phrases that would swap, a number
          range, a digit pair separated by punctuation, a '?' in a bilingual head.
          Costs nothing: no browser, no ffmpeg.
  links   a closing card that points at a page the site does not build. Read
          from src/lib/generated/manifest.json, so it needs a full clone; a spec
          checked against a bare pipeline clone skips it.
  --heads a running head that wraps to a second line. This one needs a browser,
          because wrapping depends on the fonts and the width, so it is opt-in
          and costs one Chrome run per spec.

Exit status is 1 when anything is wrong, so a worker can gate on it.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import qc        # noqa: E402
import render    # noqa: E402
import theme     # noqa: E402


MANIFEST = os.path.join("src", "lib", "generated", "manifest.json")
PAGE_URL = re.compile(r"^/book/([^/]+)/([^/]+)/([^/]+)/$")
PART_URL = re.compile(r"^/book/([^/]+)/([^/]+)/$")
BOOK_URL = re.compile(r"^/book/([^/]+)/$")


def load_sections(root="."):
    """The (book, chapter, slug) triples the site builds, or None without a manifest.

    Read from the generated manifest rather than derived from the content tree,
    because the manifest is what the site's own links and the video map are keyed
    by. None means "cannot check here", not "nothing to check".
    """
    try:
        manifest = json.load(open(os.path.join(root, MANIFEST), encoding="utf-8"))
    except (OSError, ValueError):
        return None
    pages = {(s.get("book"), s.get("chapter"), s.get("slug"))
             for s in manifest.get("sections") or []}
    books = {b.get("id") for b in manifest.get("books") or []}
    return pages, books


def _suggest(url, pages):
    """The path the writer probably meant, when a page differs by one segment."""
    part = PART_URL.match(url)
    if not part:
        return ""
    book, second = part.groups()
    for candidate in ((book, second, second), (book, second, "index"),
                      (book, "index", second)):
        if candidate in pages:
            return f"; did you mean /book/{candidate[0]}/{candidate[1]}/{candidate[2]}/?"
    page = PAGE_URL.match(url)
    if page:
        book, chapter, slug = page.groups()
        for candidate in ((book, chapter, "index"), (book, "index", slug)):
            if candidate in pages:
                return f"; did you mean /book/{candidate[0]}/{candidate[1]}/{candidate[2]}/?"
    return ""


def check_links(spec, index):
    """Every card url must name a page the site actually builds.

    A closing card's url is written by hand or assembled from the manifest's
    chapter and slug. When those two are equal ("index"/"index"), joining them
    and dropping the repeat yields /book/sql-mystery/index/, one segment short of
    the real /book/sql-mystery/index/index/. That path is a 404 on the live site,
    and nothing else in the pipeline looks at a url: the card renders, the gates
    pass, and the video ships with a dead link at the end.

    Off-site links are left alone: they belong to someone else's server.
    """
    if index is None:
        return []
    pages, books = index
    problems = []
    for scene in spec.get("scenes") or []:
        raw = (scene.get("url") or "").strip()
        if not raw or not raw.startswith("/"):
            continue
        url = raw if raw.endswith("/") else raw + "/"
        sid = scene.get("id", "?")
        page = PAGE_URL.match(url)
        if page and tuple(page.groups()) in pages:
            continue
        book_only = BOOK_URL.match(url)
        if book_only and book_only.group(1) in books:
            continue
        hint = _suggest(url, pages)
        if book_only:
            problems.append(f"{sid}: url {raw!r} names no book in the manifest")
        elif page or PART_URL.match(url):
            problems.append(
                f"{sid}: url {raw!r} names no page in the manifest{hint}")
        else:
            problems.append(
                f"{sid}: url {raw!r} is neither /book/<book>/ nor "
                f"/book/<book>/<chapter>/<slug>/{hint}")
    return problems


def check_heads(spec, workdir, name):
    """Render just the running head and count its lines."""
    html = theme.page(
        '<div class="zone"></div>', "B",
        head_left=spec.get("head_left") or theme.DEFAULT_HEAD_LEFT,
        head_right=spec.get("head_right") or theme.DEFAULT_HEAD_RIGHT)
    probe = render.render(html, os.path.join(workdir, f"{name}-head.png"), workdir,
                          f"{name}-head")
    return [f"the running head wraps to {h.get('lines')} lines -> {h.get('text')!r}"
            for h in probe.get("headLines") or []]


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("specs", nargs="+", help="one or more spec files")
    ap.add_argument("--heads", action="store_true",
                    help="also render the running head and fail if it wraps (needs Chrome)")
    args = ap.parse_args(argv)

    problems, checked = {}, 0
    index = load_sections()
    workdir = None
    for path in args.specs:
        try:
            spec = json.load(open(path, encoding="utf-8"))
        except (OSError, ValueError) as exc:
            problems[path] = [f"cannot read the spec: {exc}"]
            continue
        found = (list(qc.gate_text(spec)) + qc.gate_closing_bilingual(spec)
                 + qc.gate_closing_distinct(spec) + check_links(spec, index))
        if args.heads:
            workdir = workdir or tempfile.mkdtemp(prefix="check-spec-")
            found += check_heads(spec, workdir, os.path.basename(path).replace(".json", ""))
        checked += 1
        if found:
            problems[path] = found

    for path, found in problems.items():
        print(f"{path}")
        for line in found:
            print(f"  - {line}")
    print(f"{checked} spec(s) checked, {len(problems)} with problems")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
