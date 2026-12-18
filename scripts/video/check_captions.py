#!/usr/bin/env python3
"""Fail when a film's caption is an identifier instead of a sentence.

The caption under a film is the line a reader reads. A wiring tool that cannot find
the page's title has to write something, and the cheapest something is the key it was
handed: the row's own slug, or <chapter>--<slug>. The fallback is invisible downstream -
the map is valid JSON, every gate about bytes and objects passes, and the page ships
with foundations--module-03 under the player where Arabic belongs. A reader cannot tell
that apart from a page nobody finished.

The rule the captions follow, and the reason a wrong number is as bad as a slug: an ordinal
belongs in a caption only when the book's own reading order gives a fixed point for every film
in it - one film per step, in the order the pages are read. Where that does not hold, the caption
is the title alone. A number borrowed from a neighbouring page, or carried over from a source
course the book does not otherwise follow, is worse than no number, because it reads as counted.

In mathematics-for-cs the part is the section's position in the chapter's structure file - index
is الجزء الأول, great-expectations is الجزء الخامس - and not the ordinal of the film within the
chapter. A film header that counts films and a caption that counts sections can disagree about
which part a film is, and the caption is the one that names the page.

So this gate refuses a caption that is a name rather than words: one equal to the page's
slug, to <chapter>--<slug>, or to the film's own file name, one that carries a -- key at
all, and one that is a bare lowercase identifier with no space in it. An empty caption is
left alone: a film without a caption is a separate question, and several rows answer it
by leaving the field out.

Usage:
  python3 scripts/video/check_captions.py
"""
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VIDEO_MAP = os.path.join(REPO, "src", "lib", "video-map.json")

BARE_IDENTIFIER = re.compile(r"[a-z0-9][a-z0-9._-]*\Z")


def names_of(page_key, entry):
    parts = [p for p in page_key.strip("/").split("/") if p]
    slug = parts[-1] if parts else ""
    chapter = parts[-2] if len(parts) > 1 else ""
    film = os.path.basename(entry.get("src") or "").rsplit(".", 1)[0]
    return slug, chapter, film


def why_identifier(page_key, entry):
    """The reason this caption is a name, or None when it reads as words."""
    label = (entry.get("label") or "").strip()
    if not label:
        return None
    slug, chapter, film = names_of(page_key, entry)
    if label == slug:
        return "the page's own slug"
    if label == "%s--%s" % (chapter, slug):
        return "the page's chapter--slug key"
    if film and label == film:
        return "the film's file name"
    if "--" in label:
        return "a key, not a caption"
    if BARE_IDENTIFIER.match(label):
        return "a bare identifier with no space in it"
    return None


def main():
    videos = json.load(open(VIDEO_MAP, encoding="utf-8"))["videos"]
    problems = []
    for page_key in sorted(videos):
        why = why_identifier(page_key, videos[page_key])
        if why:
            problems.append((page_key, videos[page_key].get("label"), why))
    for page_key, label, why in problems:
        print("%s: the caption is %s - %s" % (page_key, why, label))
    # Two different things were printing as "caption": the label a page prints under
    # its video, and the subtitle track beside the film. On 18 Dec that produced a
    # line reading "531 row(s), 531 with a caption" directly above a list of four rows
    # with no track, and a reader had to reconcile two numbers that were counting
    # different fields. They are named separately now.
    labelled = sum(1 for e in videos.values() if (e.get("label") or "").strip())
    tracked = sum(1 for e in videos.values() if (e.get("captions") or "").strip())
    print("%d problem(s); %d row(s): %d with a printed label, %d with a subtitle track, "
          "%d without" % (len(problems), len(videos), labelled, tracked, len(videos) - tracked))
    # "Caption" in this gate means the label printed under the video, not the subtitle
    # track, so a row can be captioned here and still have no .vtt beside its film. That
    # is a coverage hole rather than a fault in any one row, so it is counted and named
    # without failing: eight rows had no track on 18 Dec while this gate read 503 of 503,
    # and a number nobody prints is a number nobody acts on.
    untracked = sorted(k for k, e in videos.items() if not (e.get("captions") or "").strip())
    if untracked:
        print("  no caption track (informational, not a failure): %d row(s)" % len(untracked))
        for key in untracked:
            print("    %s" % key)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
