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


def test_note_does_not_stack_isolates():
    """A note that already carries the pair comes back the same, not one level deeper."""
    lic = {"b": {"marker_required": "(CC BY-SA 3.0)", "licence_id": "CC BY-SA 3.0"}}
    note = "كتاب — Author (CC BY-SA 3.0) · creativecommons.org/licenses/by-sa/3.0"
    once = qc.card_note("b", note, lic)
    twice = qc.card_note("b", once, lic)
    assert twice == once, (once, twice)
    assert twice.count(LRI) == once.count(LRI) == 1, repr(twice)


def test_a_nested_pair_collapses_to_one():
    note = "Author · " + LRI + LRI + "example.org/a" + PDI + PDI
    out = qc.card_note("b", note, {"b": {"marker_required": ""}})
    assert out.count(LRI) == 1 and out.count(PDI) == 1, repr(out)
    assert LRI + "example.org/a" + PDI in out, repr(out)


def test_the_marker_isolate_survives_a_second_pass():
    """Unwrapping a URL must not touch the isolate the licence marker needs."""
    lic = {"b": {"marker_required": "(CC BY-SA 3.0)", "licence_id": "CC BY-SA 3.0"}}
    once = qc.card_note("b", "كتاب — Author", lic)
    assert LRI + "(CC BY-SA 3.0)" + PDI in once, repr(once)
    twice = qc.card_note("b", once, lic)
    assert LRI + "(CC BY-SA 3.0)" + PDI in twice, repr(twice)


if __name__ == "__main__":
    test_uri_is_isolated()
    test_full_url_is_isolated_too()
    test_line_without_a_url_is_untouched()
    test_note_does_not_stack_isolates()
    test_a_nested_pair_collapses_to_one()
    test_the_marker_isolate_survives_a_second_pass()
    print("ok")
