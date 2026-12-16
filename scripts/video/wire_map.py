#!/usr/bin/env python3
"""Add the worklist's films to the video map, one row per page.

Dry run by default: prints the rows it would add and changes nothing. --write
applies them. A row is only written for a film whose object is confirmed present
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
"""
import csv, glob, json, os, sys

MAP = "src/lib/video-map.json"
ITEMS = ["arabic-cs-library-videos", "arabic-cs-library-videos-2"]
CACHE = "/tmp/files-{item}.json"


def archive_index():
    """{file name: (item, size)} from cached metadata for each archive item."""
    idx = {}
    for item in ITEMS:
        path = CACHE.format(item=item)
        if not os.path.exists(path):
            continue
        doc = json.load(open(path, encoding="utf-8"))
        files = doc.get("result", doc)
        if isinstance(files, dict):
            files = files.get("files", files)
        for f in files:
            idx[f["name"]] = (item, int(f.get("size") or 0))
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
    if "--" in label or label == row.get("chapter") or label == row.get("page_key", "").strip("/").split("/")[-1]:
        return None, "the caption is a key, not a sentence: %r" % label
    if not any("\u0600" <= c <= "\u06ff" for c in label):
        return None, "the caption has no Arabic letters: %r" % label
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
    seconds = int(round(float(seconds)))
    return f"{seconds // 60}:{seconds % 60:02d}"


def main(argv):
    if len(argv) < 2:
        sys.exit(__doc__)
    write = "--write" in argv
    rows = list(csv.DictReader(open(argv[1], encoding="utf-8"), delimiter="\t"))
    vmap = json.load(open(MAP, encoding="utf-8"))
    videos = vmap["videos"]
    idx = archive_index()
    added = 0
    for r in rows:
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
        item, size = hit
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
            entry["repointed"] = "2026-12-16"
        state = "update" if key in videos else "add"
        videos[key] = entry
        added += 1
        print(f"{state} {key}  {entry['duration']}  {entry['label'][:50]}")
    print(f"{added} row(s) {'written' if write else 'would be written (dry run)'}")
    if write:
        repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
        dangling = list(dangling_paths(videos, repo))
        if dangling:
            print(f"refusing to write: {len(dangling)} path(s) the map names do not resolve under static/")
            for where, target in dangling:
                print(f"  {where}  ->  {target}")
            print("place the missing files, or fix the row, then run again. Nothing was written.")
            return 2
        json.dump(vmap, open(MAP, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        print("map written")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
