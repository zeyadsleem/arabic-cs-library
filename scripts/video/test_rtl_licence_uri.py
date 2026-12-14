# -*- coding: utf-8 -*-
"""A licence URI on an Arabic card must not have its punctuation migrate.

The closing card's licence line is set in a right-to-left paragraph. A bare Latin
URL in that line is reordered by the bidi algorithm and a URI ending in a slash
renders with the slash in front, which names a different address than the one the
licence grants. The card note therefore isolates every URL left-to-right.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import qc  # noqa: E402

LRI, PDI = "\u2066", "\u2069"


def test_uri_is_isolated():
    note = qc.card_note("b", "كتاب — Author (CC BY-SA 3.0) · creativecommons.org/licenses/by-sa/3.0/",
                        {"b": {"marker_required": "(CC BY-SA 3.0)"}})
    assert LRI + "creativecommons.org/licenses/by-sa/3.0/" + PDI in note, note
    assert not note.startswith("/"), note


def test_full_url_is_isolated_too():
    note = qc.card_note("b", "Author · https://example.org/a/b", {"b": {"marker_required": ""}})
    assert LRI + "https://example.org/a/b" + PDI in note, note


def test_line_without_a_url_is_untouched():
    note = qc.card_note("b", "كتاب — Author (CC BY-SA 3.0)", {"b": {"marker_required": "(CC BY-SA 3.0)"}})
    assert LRI not in note and PDI not in note, note


if __name__ == "__main__":
    test_uri_is_isolated()
    test_full_url_is_isolated_too()
    test_line_without_a_url_is_untouched()
    print("ok")
