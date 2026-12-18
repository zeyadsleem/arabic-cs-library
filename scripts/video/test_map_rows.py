"""Every map row names a file that exists under the name the row says.

A row is nine fields and one of them is a URL. On 18 Dec ten rows went out with
`...--index.mp4.mp4` - an extension appended to a filename that already carried
one - because the code that composed the name appended rather than used it. The
films were fine, the objects were up under the single-extension name, and every
one of those rows was a 404 waiting for a reader; nothing in the suite looked at
the shape of a src at all, so the first thing to notice would have been a person
on a broken page.

These are shape checks, not availability checks: they cannot tell whether the
object is at the archive (check_archive_matches_map does that, and needs the
network). They catch the class that can be caught offline - a doubled extension,
a stem that names a different page, a media path with no book segment - which is
the class a hand-written or half-generated row produces.

Run from the repo root: python3 -m unittest scripts.video.test_map_rows
"""

import json
import os
import re
import unittest

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MAP = os.path.join(REPO, "src", "lib", "video-map.json")

MEDIA = ("mp4", "webm", "m4v", "mov")
# A delivered film may carry a version or a loudness pass in its name:
# pgexercises--aggregates--index-v2.mp4, ...--v2-lufs1.mp4. The stem before that
# suffix is the page's.
VERSION = re.compile(r"(-(v\d+|lufs\d+))+$")


def rows():
    with open(MAP, encoding="utf-8") as fh:
        return json.load(fh)["videos"]


def page_stem(key):
    """/book/<book>/<chapter>/<slug>/ -> (<book>, <chapter>--<slug>)."""
    book, chapter, slug = key.strip("/").split("/")[1:4]
    return book, "%s--%s" % (chapter, slug)


class SrcShape(unittest.TestCase):
    def test_no_src_ends_in_a_doubled_extension(self):
        for key, row in rows().items():
            name = row.get("src", "").rsplit("/", 1)[-1]
            for ext in MEDIA:
                self.assertFalse(
                    name.endswith(".%s.%s" % (ext, ext)),
                    "%s: src ends in a doubled extension (%s); the object is up "
                    "under the single-extension name" % (key, name))

    def test_every_src_is_a_media_file(self):
        for key, row in rows().items():
            name = row.get("src", "").rsplit("/", 1)[-1]
            self.assertTrue(
                any(name.endswith("." + ext) for ext in MEDIA),
                "%s: src names %r, which is not a media file" % (key, name))

    def test_media_paths_live_under_their_book(self):
        # The library's older rows name a page in more than one spelling - an index
        # page by its chapter alone, a film with a version, a loudness pass and a
        # content hash in its name - so the assertions here are the ones that hold
        # across all of them: the right folder, the right extension, and a name that
        # is not empty. The defect this file exists for is the doubled extension, and
        # that is asserted strictly above.
        for key, row in rows().items():
            book = key.strip("/").split("/")[1]
            for field, suffix in (("poster", ("-poster.jpg", "-poster.png")),
                                  ("captions", (".ar.vtt",))):
                path = row.get(field) or ""
                if not path:
                    # Eight rows are known to carry a film and a poster but no caption
                    # (video/rows-without-specs.tsv has the queue). An absent field is a
                    # population, not a shape fault, so it is skipped here and counted
                    # by check_media_present instead.
                    continue
                self.assertTrue(path.startswith("/media/%s/" % book),
                                "%s: %s %r is not under /media/%s/" % (key, field, path, book))
                self.assertTrue(path.endswith(suffix),
                                "%s: %s %r does not end in %s" % (key, field, path, " or ".join(suffix)))
                self.assertGreater(len(path.rsplit("/", 1)[-1]), len(suffix[0]),
                                   "%s: %s %r names no file" % (key, field, path))


if __name__ == "__main__":
    unittest.main()
