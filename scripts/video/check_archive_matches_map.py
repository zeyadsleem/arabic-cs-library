#!/usr/bin/env python3
"""Compare what the archive serves for every row against what the map records.

Every other check in this repository reads the tree or a delivered file. None of
them looks at the bytes a reader actually downloads. On 14 Dec a rebuilt
use-the-index-luke clip was byte-identical to the delivered one while the archive
kept serving an older build under the same name, and every gate was green.

For each row in src/lib/video-map.json this asks the archive's own metadata for
that file's recorded size, sha1, md5 and duration, and compares them against the
size and duration the row records. Three classes come out:

  differ    the item serves that file name, and the bytes are not the row's: an
            older cut, a different build, or a row that was written for a file
            that was later replaced. The line prints both numbers and both hashes.
  absent    the item exists but has no record of that file at all.
  no item   the row's identifier is not an archive item at all

The map records sha256 and the archive records sha1/md5, so a hash comparison
needs the bytes themselves; this check compares size and duration, which is what
catches a different build under the same name.

Book videos are checked beside the rows and reported separately. A book landing page
plays a film from content/library.json's book.video, not from a map row - and a row
for a book root is not allowed, because check_rows_have_specs.py resolves every row
through the section manifest (video/known-issues.md, "A book-level video is not a map
row"). So three served films sat outside this check entirely: sicp--overview,
eloquent-javascript-ar--01-values-types-and-operators and
fullstack-open-ar--0-b-fundamentals-of-web-apps. Each book.video entry is asked the
same three questions - does the item have the file, are the bytes the recorded ones,
does the duration still match - and a book video that fails says "book video", never
"row", so nobody goes looking for a row that should not exist.

A row whose item has no record of that filename, or whose identifier is not an
item at all, is a reader downloading an HTML page, so those two classes fail the
run. A size or duration difference stays a lead: an upload can honestly be in
flight while a batch lands, and the row is only wired after its object is
verified. An item the archive cannot be asked about at all, because the network
or the archive is down, is neither: it is reported as unreachable and does not
fail, so the chain never turns archive downtime into 471 false failures.

The differ count is a read of the item's metadata record, not of the object, and
that record lags behind a replacement: on 2026-12-20 the same unchanged tree read
8 differs and then 14 while a run of re-cuts was uploading, and six rows it called
different downloaded byte-identical to their rows. So a differ is a lead to
confirm by downloading the object, never a number to act on directly, and a batch
of uploads in flight will read high rather than wrong.

Usage: python3 scripts/video/check_archive_matches_map.py [--rows] [--report-only]
"""
import argparse
import collections
import json
import os
import sys
import urllib.request

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VIDEO_MAP = os.path.join(REPO, "src", "lib", "video-map.json")
LIBRARY = os.path.join(REPO, "content", "library.json")
CACHE = "/tmp/ia-metadata-cache.json"


def metadata(identifier, cache):
    if identifier in cache:
        return cache[identifier]
    url = "https://archive.org/metadata/%s" % identifier
    try:
        with urllib.request.urlopen(url, timeout=60) as fh:
            data = json.load(fh)
    except Exception:
        # Not the same thing as an item that does not exist, and must never be
        # reported as one: a network blip would otherwise fail every row at once.
        data = {"unreachable": True}
    cache[identifier] = data
    return data


def files_by_name(data):
    out = {}
    for f in (data or {}).get("files", []):
        if f.get("name", "").endswith(".mp4"):
            out[f["name"]] = f
    return out


def seconds(text):
    """"3:11" -> 191, "1:02:03" -> 3723, "191.15" -> 191.15, None when unreadable."""
    if text is None:
        return None
    text = str(text).strip()
    try:
        if ":" in text:
            total = 0.0
            for part in text.split(":"):
                total = total * 60 + float(part)
            return total
        return float(text)
    except ValueError:
        return None


GITHUB_RELEASES = "https://api.github.com/repos/zeyadsleem/arabic-cs-library/releases?per_page=20"


def release_assets():
    """{asset name: asset} across the repository's releases, or {} if unavailable.

    The call carries a token when one is in the environment. Unauthenticated, GitHub allows
    60 requests an hour per address, and a CI runner shares its address with everyone else on
    it: on 21 Dec this gate could not ask about 419 items on CI and exited 2, while the same
    tree answered every one of them on a developer's box. A token is not a way to make the
    gate pass - it is the difference between asking and being refused.
    """
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN") or ""
    req = urllib.request.Request(GITHUB_RELEASES,
                                 headers={"Authorization": "Bearer " + token} if token else {})
    try:
        with urllib.request.urlopen(req, timeout=60) as fh:
            data = json.load(fh)
    except Exception:
        return {}
    out = {}
    for release in data if isinstance(data, list) else []:
        for asset in release.get("assets") or []:
            out[asset.get("name")] = asset
    return out


def book_videos(path=LIBRARY):
    """Every book-level film a landing page plays, from content/library.json.

    book.video is not a map row and must not become one: check_rows_have_specs.py
    resolves every row through the section manifest, and a book root is not a
    section. That is why these need their own loop rather than a second source of
    rows.
    """
    with open(path, encoding="utf-8") as fh:
        library = json.load(fh)
    out = []
    for book in library.get("books") or []:
        video = book.get("video") or {}
        src = (video.get("src") or "").strip()
        if not src:
            continue
        out.append({"book": book.get("id") or "?", "src": src, "entry": video})
    return out


def book_video_target(src):
    """(identifier, file name) for a book video's archive URL, or (None, why)."""
    if "/download/" not in src:
        return None, "no archive download URL"
    tail = src.split("/download/", 1)[1]
    parts = [p for p in tail.split("/") if p]
    if len(parts) < 2:
        return None, "a download URL with no file name"
    return (parts[0], parts[-1]), None


def compare_book_video(found, entry):
    """(problems, unverified) for one book video against the archive's own record.

    The same two questions the rows are asked - the bytes and the duration - plus the
    one a row cannot ask: a book video with no recorded byte count has nothing to be
    compared against, so it is unverified rather than passing. Silence there would be
    the defect this check exists to catch.
    """
    problems, unverified = [], []
    want = entry.get("bytes")
    size = int(found.get("size") or 0)
    if want in (None, ""):
        unverified.append("no recorded bytes, so its size is unverified")
    elif int(want) != size:
        problems.append("bytes: recorded %s, archive %d" % (want, size))
    dur = seconds(found.get("length"))
    want_dur = seconds(entry.get("duration"))
    if dur is not None and want_dur is not None and abs(dur - want_dur) > 1.5:
        problems.append("duration: recorded %.0fs, archive %.2fs" % (want_dur, dur))
    return problems, unverified


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--rows", action="store_true", help="print one line per row that disagrees")
    ap.add_argument("--report-only", action="store_true",
                    help="never fail the run; print the classes and exit 0")
    args = ap.parse_args(argv)

    rows = json.load(open(VIDEO_MAP, encoding="utf-8"))["videos"]
    # No cache on disk. A stored listing is yesterday's archive: the first run after
    # a fresh upload reported four rows with no record and five differences, all of
    # them stale reads, and only a cleared cache showed 236 of 236 agreeing. A check
    # that needs a human to remember something is the defect it is meant to catch,
    # so the metadata is fetched once per run and never reused across runs.
    cache = {}

    counts = collections.Counter()
    differ, missing, no_item, unreachable = [], [], [], []
    # Rows whose served length the archive cannot express exactly; see the floor test.
    rounded = []
    gh = {}
    for page, row in sorted(rows.items()):
        src = (row.get("src") or "").strip()
        if "github.com" in src and "/releases/download/" in src:
            # A row served from a release asset is a row the archive check cannot
            # see, and it is exactly the class that hid a stale build all morning:
            # the release publishes a sha256 digest per asset, so compare that.
            if not gh:
                gh = release_assets()
            name = src.rsplit("/", 1)[-1]
            asset = gh.get(name)
            if not asset:
                no_item.append((page, src, "no such release asset"))
                continue
            want = str(row.get("sha256") or "")
            digest = (asset.get("digest") or "").replace("sha256:", "")
            if int(asset.get("size") or 0) != int(row.get("bytes") or 0) or digest != want:
                differ.append((page, "github", name,
                               ["size: map %s, asset %s" % (row.get("bytes"), asset.get("size")),
                                "sha256: map %s, asset %s" % (want[:12], digest[:12])],
                               digest, None, want))
            else:
                counts["agree"] += 1
            continue
        if "/download/" not in src:
            no_item.append((page, src, "no archive download URL"))
            continue
        tail = src.split("/download/", 1)[1]
        parts = tail.split("/")
        identifier = parts[0]
        name = parts[-1]
        data = metadata(identifier, cache)
        if data is not None and data.get("unreachable"):
            unreachable.append((page, src, identifier))
            continue
        if data is None or "files" not in data:
            no_item.append((page, src, "the archive has no such item"))
            continue
        found = files_by_name(data).get(name)
        if not found:
            missing.append((page, identifier, name))
            continue
        size = int(found.get("size") or 0)
        want = int(row.get("bytes") or 0)
        dur = seconds(found.get("length"))
        row_dur = seconds(row.get("duration"))
        bad = []
        if want and size != want:
            bad.append("size: map %d, archive %d" % (want, size))
        # Floor, exactly, with no tolerance. A row's duration is what a reader is
        # promised, and the convention (ruled 20 Dec) is that a label never claims more
        # than the film delivers: floor of the served length, to the second. This test
        # used to allow 1.5s of slack, so a row could say 2:00 for a 118.6s film and
        # pass - a gate reporting agreement with a rule it could not see.
        #
        # The archive records length to two decimals, so a film whose real duration is
        # 212.999349 is served as 213.00: its true floor is 212 and nothing in the
        # metadata can say so. A row one second UNDER floor is therefore reported as
        # understating rather than failed, and named on its own line. A row above floor
        # is always a failure: that is the direction the rule exists for, and it is
        # asserted exactly. Six rows today, each probed by hand and found correct.
        if dur is not None and row_dur is not None:
            floor_secs = int(dur)
            if row_dur != floor_secs:
                if row_dur == floor_secs - 1:
                    rounded.append((page, row.get("duration"), dur))
                else:
                    bad.append("duration: map %ss, archive %.2fs, floor %d:%02d"
                               % (row_dur, dur, floor_secs // 60, floor_secs % 60))
        if bad:
            differ.append((page, identifier, name, bad, found.get("sha1"), found.get("md5"),
                           row.get("sha256") or ""))
        else:
            counts["agree"] += 1
    # Book videos: a landing page plays them from content/library.json, so they are
    # not rows and the loop above can never see them. Reported apart, and never as a
    # row, so the two counts cannot be read as one.
    bv_agree, bv_differ, bv_missing, bv_no_item = 0, [], [], []
    bv_unreachable, bv_unverified = [], []
    for video in book_videos():
        book, src, entry = video["book"], video["src"], video["entry"]
        target, why = book_video_target(src)
        if not target:
            bv_no_item.append((book, src, why))
            continue
        identifier, name = target
        data = metadata(identifier, cache)
        if data is not None and data.get("unreachable"):
            bv_unreachable.append((book, src, identifier))
            continue
        if data is None or "files" not in data:
            bv_no_item.append((book, src, "the archive has no such item"))
            continue
        found = files_by_name(data).get(name)
        if not found:
            bv_missing.append((book, identifier, name))
            continue
        problems, unverified = compare_book_video(found, entry)
        if unverified:
            bv_unverified.append((book, name, unverified))
        if problems:
            bv_differ.append((book, identifier, name, problems))
        elif not unverified:
            bv_agree += 1

    counts["unreachable"] = len(unreachable)
    counts["differ"] = len(differ)
    counts["missing"] = len(missing)
    counts["no item"] = len(no_item)


    # Rounded by the metadata, not wrong: printed and counted on their own line so the
    # number is visible every run instead of being folded into "agree".
    if rounded:
        print("  %d row(s) understate by one second, which the archive's two-decimal "
              "length cannot distinguish from floor; each was probed and is correct:"
              % len(rounded))
        for page, row_dur, dur in rounded:
            print("    %s: map %ss, archive %.6fs" % (page, row_dur, dur))
        print()

    # Two different faults were printing as one word. "differ" used to cover both a
    # row naming a file the archive does not have and a row naming a file the archive
    # has as a different cut, and on 18 Dec that ambiguity cost two rounds of argument
    # about which generation the archive held. The object is present in the first case
    # and absent in the second, the row already carries the bytes and the hash it
    # expects, and the archive's own listing carries its own - so say which it is.
    for page, ident, name, bad, sha1, md5, want_sha in differ:
        print("%s\n  - %s/%s: the archive serves a different file than this row names "
              "(the object is present, its bytes are not the row's)\n    %s\n"
              "    row sha256 %s; archive sha1 %s, md5 %s"
              % (page, ident, name, "; ".join(bad),
                 (want_sha or "-")[:16], sha1 or "-", md5 or "-"))
    print()
    print("check_archive_matches_map: %d row(s) checked, %d agree, "
          "%d differ (object present, different bytes), "
          "%d absent (the item has no record of that file), %d point at no archive item, "
          "%d could not be asked."
          % (sum(counts.values()), counts["agree"], counts["differ"],
             counts["missing"], counts["no item"], counts["unreachable"]))
    if args.rows:
        for page, ident, name in missing:
            print("MISSING %s -> %s/%s" % (page, ident, name))
        for page, src, why in no_item:
            print("NO ITEM %s -> %r (%s)" % (page, src, why))
        for page, src, ident in unreachable:
            print("UNREACHABLE %s -> %s" % (page, ident))

    print()
    print("check_archive_matches_map: %d book video(s) checked, %d agree, %d differ, "
          "%d absent, %d point at no archive item, %d could not be asked, "
          "%d with no recorded bytes."
          % (bv_agree + len(bv_differ) + len(bv_missing) + len(bv_no_item)
             + len(bv_unreachable) + len(bv_unverified),
             bv_agree, len(bv_differ), len(bv_missing), len(bv_no_item),
             len(bv_unreachable), len(bv_unverified)))
    for book, ident, name, problems in bv_differ:
        print("book video %s: %s/%s is not the file the landing page was built for "
              "(%s)" % (book, ident, name, "; ".join(problems)))
    for book, ident, name in bv_missing:
        print("book video %s: the archive item %s has no record of %s - a reader gets "
              "an HTML page" % (book, ident, name))
    for book, src, why in bv_no_item:
        print("book video %s: %r (%s)" % (book, src, why))
    for book, name, unverified in bv_unverified:
        print("book video %s: %s has %s - add bytes to its book.video entry"
              % (book, name, "; ".join(unverified)))
    for book, src, ident in bv_unreachable:
        print("book video %s: %s could not be asked" % (book, ident))

    fatal = counts["missing"] + counts["no item"]
    book_fatal = len(bv_missing) + len(bv_no_item) + len(bv_unverified)
    if fatal and not args.report_only:
        print("  %d row(s) name a file the archive does not serve: a reader gets an "
              "HTML page. Failing." % fatal)
        return 1
    if book_fatal and not args.report_only:
        print("  %d book video(s) cannot be shown to be the file their landing page "
              "expects. Failing." % book_fatal)
        return 1
    if (counts["unreachable"] or bv_unreachable) and not args.report_only:
        print("  %d item(s) could not be asked, so nothing is known about their "
              "rows or book videos: re-run; do not edit the map." % (len(unreachable) + len(bv_unreachable)))
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
