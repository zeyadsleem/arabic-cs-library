#!/usr/bin/env python3
"""Count archive videos that no page serves, and pages that name no archive video.

There are two places a video is wired to a page: `src/lib/video-map.json` for a
section page, and `content/library.json` under a book's `video` for a book-level
card (the SICP overview is the first of those). Counting only the map said the
SICP overview was unwired for as long as it had been playing on its landing
page, which is worse than having no count: it teaches us to distrust the number
that is supposed to be the audit.

So both sources are read here, and the count is proved against the archive's own
file listing rather than against a ledger. Usage:

    python3 scripts/video/coverage.py [--list] [--json]

Exit status is 0 unless the archive listing cannot be fetched. This reports; it
does not block a build, for the same reason map_vs_archive.py does not: the
archive lags the pipeline's queue while a batch uploads.
"""
import argparse
import json
import os
import sys
import urllib.request

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MAP = os.path.join(REPO, "src", "lib", "video-map.json")
LIBRARY = os.path.join(REPO, "content", "library.json")
ARCHIVE = "arabic-cs-library-videos"
ITEM_URL = "https://archive.org/metadata/" + ARCHIVE


def asset_name(url):
    """The mp4's name on the archive, from the src a reader actually downloads."""
    if not url:
        return None
    tail = url.split("/")[-1].split("?")[0]
    return tail or None


def map_sources():
    videos = json.load(open(MAP, encoding="utf-8")).get("videos", {})
    out = {}
    for page, row in videos.items():
        name = asset_name(row.get("src"))
        if name:
            out.setdefault(name, []).append(("section", page))
    return out


def book_sources():
    library = json.load(open(LIBRARY, encoding="utf-8"))
    out = {}
    for book in library.get("books", []):
        video = book.get("video")
        if not isinstance(video, dict):
            continue
        name = asset_name(video.get("src"))
        if name:
            out.setdefault(name, []).append(("book", book.get("id")))
    return out


def archive_names():
    with urllib.request.urlopen(ITEM_URL, timeout=60) as fh:
        meta = json.load(fh)
    return {f["name"] for f in meta["files"] if f["name"].endswith(".mp4")}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--list", action="store_true", help="print every unwired name")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    wired = {}
    for source in (map_sources(), book_sources()):
        for name, refs in source.items():
            wired.setdefault(name, []).extend(refs)

    try:
        on_archive = archive_names()
    except Exception as exc:  # network, metadata shape
        print("coverage: cannot read the archive listing: %s" % exc, file=sys.stderr)
        return 1

    unwired = sorted(on_archive - set(wired))
    missing = sorted(set(wired) - on_archive)
    section_only = sum(1 for refs in wired.values() if all(k == "section" for k, _ in refs))
    book_only = sum(1 for refs in wired.values() if all(k == "book" for k, _ in refs))

    if args.json:
        print(json.dumps({"archive_mp4": len(on_archive), "wired": len(wired),
                          "wired_section": section_only, "wired_book": book_only,
                          "unwired": unwired, "named_but_absent": missing},
                         ensure_ascii=False, indent=2))
        return 0

    print("archive: %d mp4(s) | wired: %d (%d by a section row, %d only by a book card) "
          "| unwired: %d | named by a page but absent: %d"
          % (len(on_archive), len(wired), section_only, book_only, len(unwired), len(missing)))
    if args.list:
        for name in unwired:
            print("  unwired:", name)
    for name in missing:
        print("  named but not on the archive:", name, wired[name])
    return 0


if __name__ == "__main__":
    sys.exit(main())
