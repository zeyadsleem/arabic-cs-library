"""One way to turn a spec's provenance.page into the video-map row it should carry.

This exists because there were two. The gate looked a spec up by provenance.page -
`/book/<book>/<chapter>/<slug>/` - and the queue that decided which films were still
to be built built its key from the spec's file name, `/book/<spec id>/`. On the night
of 17 December that made five published films come back from the queue looking
unpublished, and it is the class of error that scales: at eight films a batch it is
eight rows wired to pages nobody asked about.

So both call this. A spec names a page as a content file path
(`content/<book>/<chapter>--<section>.md`) or, for a section with no chapter file, as
`content/<book>/<section>.md`; either becomes the route the site serves.
"""
import json
import os
import re

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VIDEO_MAP = os.path.join(REPO, "src", "lib", "video-map.json")

_PAGE_MD = re.compile(r"^content(?:-src)?/([^/]+)/([^/]+)--([^/]+)\.md$")
_PAGE_FLAT = re.compile(r"^content(?:-src)?/([^/]+)/([^/]+)\.md$")


def page_key(page):
    """The route a spec's provenance.page names, or None when it names no page."""
    m = _PAGE_MD.match(page or "")
    if m:
        return "/book/%s/%s/%s/" % (m.group(1), m.group(2), m.group(3))
    m = _PAGE_FLAT.match(page or "")
    if m:
        return "/book/%s/%s/index/" % (m.group(1), m.group(2))
    return None


def load_rows(path=None):
    """The map's videos object; empty when the file cannot be read."""
    try:
        return json.load(open(path or VIDEO_MAP, encoding="utf-8"))["videos"]
    except (OSError, ValueError, KeyError):
        return {}


def row_for_page(page, rows):
    """The row this page carries, or None. `rows` is load_rows()."""
    key = page_key(page)
    return None if key is None else rows.get(key)
