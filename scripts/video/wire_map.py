#!/usr/bin/env python3
"""Add the worklist's films to the video map, one row per page.

Dry run by default: prints the rows it would add and changes nothing. --write
applies them. The archive metadata each row is checked against is fetched on demand
and cached per item, so the tool works on a machine that has never run it; when the
metadata cannot be fetched it says so and exits 2, because a write tool that could
not look must not report success. A row is only written for a film whose object is confirmed present
at the archive, because the map's src is what a reader's player loads and a row
without a file is a 404 on a live page.

usage: python3 wire_map.py <worklist.tsv> [--write]

The media paths are built from the page key, not the chapter, because a chapter
with more than one film has more than one caption and poster: ch22's index film
and its section film are ch22--index.ar.vtt and ch22--sec-linear-recurrences.ar.vtt,
not ch22.ar.vtt twice. Before --write touches the map, every path the map names
must resolve to a non-empty file under static/; if one does not, the tool refuses
to write and names it. Fail closed: a map written with a dangling caption renders
as a page with no captions and no poster, and nothing downstream has failed on it
until a reader notices.

A row is only ever moved forward, and a proposal older than what the page already
carries is not a fault: the row is right and the worklist row is stale. The tool
says "already wired to something newer", counts it, prints the count once, and
leaves the map alone - nothing to fix, nothing to ask a human about. On 17 Dec the
worklist named the plain originals for four pages whose map rows already carried
the newer -lufs1 loudness-normalised objects, three days younger; without this the
tool repointed all four backwards and the site would have served the quiet files
again with every gate green. The age comes from the archive's own mtime, not from
the worklist row, because the row is what is in question.

A stale row is a worklist defect and never a map defect: do not "fix" the map to
agree with it. The marker follows the change too - "repointed" is set only when the
src actually moves, because a marker on a row the tool did not touch is a claim the
next reader has to disprove.
"""
import csv, glob, json, os, subprocess, sys

MAP = "src/lib/video-map.json"
ITEMS = ["arabic-cs-library-videos", "arabic-cs-library-videos-2"]
CACHE = "/tmp/files-{item}.json"


def refresh_cache(item, timeout=45):
    """Fetch one item's file metadata on demand and cache it. True when it worked.

    The cache used to be a precondition nobody stated: on a machine without
    /tmp/files-<item>.json every row printed "skip (no archive metadata cached)",
    the run wrote nothing and exited 0 - a green run that judged nothing, which
    reads exactly like a run that found nothing to do. So the tool now fetches what
    it needs, per item, and remembers it; and when it cannot, it says so and fails.
    """
    path = CACHE.format(item=item)
    url = "https://archive.org/metadata/%s/files" % item
    tmp = path + ".tmp"
    try:
        res = subprocess.run(["curl", "-sS", "--max-time", str(timeout), "-o", tmp, url],
                             capture_output=True)
    except OSError as exc:
        print(f"archive metadata for {item} could not be fetched: {exc}")
        return False
    if res.returncode != 0 or not os.path.exists(tmp) or os.path.getsize(tmp) < 100:
        print(f"archive metadata for {item} could not be fetched: curl said {res.returncode}")
        if os.path.exists(tmp):
            os.unlink(tmp)
        return False
    os.replace(tmp, path)
    return True


def archive_index():
    """{file name: (item, size)} from each item's metadata, fetched if not cached."""
    idx = {}
    for item in ITEMS:
        path = CACHE.format(item=item)
        if not os.path.exists(path) and not refresh_cache(item):
            continue
        doc = json.load(open(path, encoding="utf-8"))
        files = doc.get("result", doc)
        if isinstance(files, dict):
            files = files.get("files", files)
        for f in files:
            idx[f["name"]] = (item, int(f.get("size") or 0), int(f.get("mtime") or 0))
    return idx


def chapter_label(book, chapter):
    """No caption is invented here.

    A caption is editorial: the Arabic line a reader sees under the film. This tool used
    to fall back to the chapter key when the structure file had no match, which put
    foundations--module-03 under a player. A key is not a caption, so the row must now
    carry one and the tool refuses the row when it does not.
    """
    return None


def caption_of(row):
    """The row's own caption, or a refusal. Never a key, never a guess."""
    label = (row.get("label") or "").strip()
    if not label:
        return None, "no caption in the row"
    # A closing card's byline is phrased for the film that comes before the page:
    # "القسم التالي · إضافة ACPX لبيئة التشغيل" tells a reader what comes next, not
    # what this film is. Seven openclaw rows went in carrying that shape because the
    # byline was copied straight from the card. A row label describes the page the
    # row points at, so a transition is refused here rather than corrected later on
    # a page a reader is looking at. The byline stays on the card, inside the film,
    # where pointing forward is its job.
    for transition in ("القسم التالي", "الفصل التالي", "التالي"):
        if label.startswith(transition):
            return None, "the label is a transition, not a title: %r" % label
    if "--" in label or label == row.get("chapter") or label == row.get("page_key", "").strip("/").split("/")[-1]:
        return None, "the caption is a key, not a sentence: %r" % label
    if not any("\u0600" <= c <= "\u06ff" for c in label):
        return None, "the caption has no Arabic letters: %r" % label
    # A book that numbers its films numbers every one of them, so a bare title on such
    # a book is the same fault as a byline: it names the film but not its place in the
    # series. Whether a book numbers is read from the map itself - the share of its rows
    # that open with an ordinal - rather than from a list kept here, because a hand-kept
    # list is the fault one level up and it drifts the first time a book starts numbering.
    if row.get("_book_numbers") and not label.startswith("الفيديو "):
        return None, ("the book numbers its films and this label carries no ordinal: %r"
                      % label)
    return label, None


def media_stem(row, repo):
    """The stem whose caption and poster actually exist for this page.

    Two shapes are in use and neither is universal: mathematics-for-cs names the
    media by page (ch22-recurrences--index.ar.vtt), effective-go by chapter
    (embedding.ar.vtt). The tool asks the disk rather than assuming, tries the page
    stem first because it is the one that survives a second film in the chapter,
    and returns None when neither resolves.
    """
    parts = row["page_key"].strip("/").split("/")
    if len(parts) < 4:
        return None
    book, chapter, section = parts[1], parts[2], parts[3]
    page_stem = f"{chapter}--index" if section == "index" else f"{chapter}--{section}"
    for stem in (page_stem, chapter):
        poster = os.path.join(repo, "static", "media", book, f"{stem}-poster.jpg")
        caps = os.path.join(repo, "static", "media", book, f"{stem}.ar.vtt")
        if os.path.exists(poster) and os.path.getsize(poster) and os.path.exists(caps) and os.path.getsize(caps):
            return stem
    return None


def dangling_paths(node, repo, path=""):
    """Every string in the map that starts with a slash must be a file under static/."""
    if isinstance(node, dict):
        for k, v in node.items():
            yield from dangling_paths(v, repo, f"{path}/{k}")
    elif isinstance(node, list):
        for i, v in enumerate(node):
            yield from dangling_paths(v, repo, f"{path}[{i}]")
    elif isinstance(node, str) and node.startswith("/"):
        target = os.path.join(repo, "static", node.lstrip("/"))
        if not os.path.exists(target) or os.path.getsize(target) == 0:
            yield path, node


def mmss(seconds):
    """The second the film ends in, never the nearest one.

    A 154.9-second film ends during second 154, so the row reads 2:34 and not 2:35.
    The map is already written this way - of the 415 rows whose archive length could
    be read, floor reproduces 409 and round reproduces 226 - so rounding here made
    the writer disagree with the tree it writes and check_archive_matches_map call
    the bytes of rows it had just written wrong.
    """
    seconds = int(float(seconds))
    return f"{seconds // 60}:{seconds % 60:02d}"


def main(argv):
    if len(argv) < 2:
        sys.exit(__doc__)
    write = "--write" in argv
    rows = list(csv.DictReader(open(argv[1], encoding="utf-8"), delimiter="\t"))
    vmap = json.load(open(MAP, encoding="utf-8"))
    videos = vmap["videos"]
    idx = archive_index()
    if not idx:
        print("0 rows could be checked: archive metadata unavailable for %s. Nothing was "
              "read, so nothing is known about any row." % ", ".join(ITEMS))
        return 2
    added = 0
    stale = []
    checked = 0
    # Which books number their films, read from the map rather than declared: a book
    # whose rows overwhelmingly open with "الفيديو <ordinal>" numbers them, and a new
    # row on such a book must carry one too. python-ai, figma and kinney number; most
    # of the library does not, and the share is what tells them apart without a list.
    numbered_books = set()
    by_book = {}
    for key, row in videos.items():
        parts = key.strip("/").split("/")
        if len(parts) < 2:
            continue
        book = parts[1]
        by_book.setdefault(book, [0, 0])
        by_book[book][0] += 1
        if (row.get("label") or "").startswith("الفيديو "):
            by_book[book][1] += 1
    for book, (total, with_ordinal) in by_book.items():
        if total >= 5 and with_ordinal / total >= 0.8:
            numbered_books.add(book)
    for r in rows:
        r["_book_numbers"] = r.get("book") in numbered_books
        if r["gated"] != "yes":
            print(f"skip (not gated): {r['file_name']}")
            continue
        key = r["page_key"]
        hit = idx.get(r["file_name"])
        if not idx:
            print(f"skip (no archive metadata cached): {r['file_name']}")
            continue
        if not hit:
            print(f"skip (not at the archive yet): {r['file_name']}")
            continue
        item, size, mtime = hit
        checked += 1
        if size and int(r["bytes"]) != size:
            print(f"skip (archive object is a different encode: {size} B vs {r['bytes']} B): {r['file_name']}")
            continue
        label, refusal = caption_of(r)
        if refusal:
            print(f"refuse ({refusal}): {r['file_name']}")
            continue
        repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
        stem = media_stem(r, repo)
        if not stem:
            print(f"refuse (no caption and poster under static/media for this page): {r['file_name']}")
            continue
        old = videos.get(key) or {}
        entry = {
            "label": label,
            "src": f"https://archive.org/download/{item}/{r['file_name']}",
            "poster": f"/media/{r['book']}/{stem}-poster.jpg",
            "captions": f"/media/{r['book']}/{stem}.ar.vtt",
            "duration": mmss(r["duration_s"]),
            "bytes": int(r["bytes"]),
            "sha256": r["sha256"],
            "added": old.get("added") or r.get("added") or "2026-12-16",
        }
        if old:
            # A row is only ever moved forward. The worklist names the file it
            # uploaded, and a worklist row can be older than the object the map
            # already carries: on 17 Dec this tool repointed four rows from the
            # newer -lufs1 loudness-normalised objects back to the plain originals
            # three days older, and the map would have served the quiet files
            # again with nothing failing. Age comes from the archive's own mtime,
            # not from the row, because the row is what is in question.
            was = (old.get("src") or "").rsplit("/", 1)[-1]
            if was and was != r["file_name"] and was in idx:
                was_mtime = idx[was][2]
                if mtime and was_mtime and mtime < was_mtime:
                    # The row is right and the proposal is old. Nothing is broken,
                    # nothing needs a human, and the map is left alone. Counted,
                    # because the number is how a worklist that stopped proposing
                    # stale objects would be noticed.
                    stale.append((key, r["file_name"], mtime, was, was_mtime))
                    print(f"already wired to something newer {key}  "
                          f"({was} is {was_mtime - mtime}s newer than {r['file_name']})")
                    continue
            if old.get("src") == entry["src"] and all(
                    old.get(k) == entry[k] for k in ("label", "poster", "captions",
                                                     "duration", "bytes", "sha256")):
                # Nothing to do, and nothing to mark: a marker on a row the tool
                # did not change is a lie the next reader has to disprove.
                print(f"already wired {key}")
                continue
            if old.get("src") != entry["src"]:
                entry["repointed"] = "2026-12-16"
        state = "update" if key in videos else "add"
        videos[key] = entry
        added += 1
        print(f"{state} {key}  {entry['duration']}  {entry['label'][:50]}")
    if stale:
        print(f"{len(stale)} row(s) already wired to something newer, left alone.")
    # Two zeros that look alike and mean opposite things: a run that checked every
    # row and found nothing to write, and a run that could not check anything.
    print(f"{checked} row(s) checked, {added} needed writing"
          f"{'' if write else ' (dry run)'}")
    if write:
        repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
        dangling = list(dangling_paths(videos, repo))
        if dangling:
            print(f"refusing to write: {len(dangling)} path(s) the map names do not resolve under static/")
            for where, target in dangling:
                print(f"  {where}  ->  {target}")
            print("place the missing files, or fix the row, then run again. Nothing was written.")
            return 2
        if not added:
            # A run that changed nothing must leave the file alone: a rewrite that
            # only drops the trailing newline is a diff someone has to read and
            # dismiss before they can see the change that matters.
            print("map unchanged")
            return 0
        raw = open(MAP, encoding="utf-8").read()
        with open(MAP, "w", encoding="utf-8") as fh:
            json.dump(vmap, fh, ensure_ascii=False, indent=2)
            if raw.endswith("\n"):
                fh.write("\n")
        print("map written")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
