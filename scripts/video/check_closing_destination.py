#!/usr/bin/env python3
"""Every closing card sends the reader somewhere else.

The census that found six films ending without a closing card also found a card that
exists and does not conform: hono/getting-started/basic's pointed back at the chapter
index the page already sits under. "A card at the end" is not the property; a card that
names a page the reader has not just finished is.

Three ways a destination fails:

  none      the card names no page at all, so it is a credit line with no way onward
  itself    it names the page it ends, which is a loop
  parent    it names the chapter index above the page, which is the way back, not on

Read from the specs, so it costs nothing and needs no frame: the licence gates already
read every closing card's credit, and this is the third question - where it points.
"""

import argparse
import glob
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def page_key(provenance_page):
    p = provenance_page or ""
    if p.startswith("content/"):
        p = p[8:]
    if p.endswith(".md"):
        p = p[:-3]
    return "/book/" + p.replace("--", "/").strip("/") + "/"


def destination_problems(page, url):
    """Why a closing card's destination is not a way onward, or []."""
    url = (url or "").strip()
    if not url:
        return ["names no page"]
    if url.rstrip("/") == page.rstrip("/"):
        return ["names the page it ends"]
    parts = page.strip("/").split("/")
    if len(parts) >= 4:
        # The chapter index above a section is either the bare parent or its index/ -
        # hono/getting-started/basic sits under hono/getting-started/index/, and a card
        # aimed there is the way back, not on.
        above = "/" + "/".join(parts[:-1]) + "/"
        for parent in (above, above + "index/"):
            if url.rstrip("/") == parent.rstrip("/"):
                return ["names the chapter index above the page (%s)" % parent]
    return []


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--specs", default=os.path.join(REPO, "video", "specs"))
    args = ap.parse_args(argv)
    cards, bad = 0, []
    for path in sorted(glob.glob(os.path.join(args.specs, "**", "*.json"), recursive=True)):
        try:
            with open(path, encoding="utf-8") as fh:
                spec = json.load(fh)
        except ValueError as exc:
            print("cannot read %s: %s" % (path, exc))
            bad.append((path, "", ["unreadable spec"]))
            continue
        page = page_key((spec.get("provenance") or {}).get("page"))
        for scene in spec.get("scenes") or []:
            if scene.get("template") != "closing":
                continue
            cards += 1
            why = destination_problems(page, scene.get("url"))
            if why:
                bad.append((os.path.relpath(path, REPO), page, why))
    print("closing cards read: %d; destinations that are not a way onward: %d" % (cards, len(bad)))
    for path, page, why in bad:
        print("  %-58s %-46s %s" % (path, page, why[0]))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
