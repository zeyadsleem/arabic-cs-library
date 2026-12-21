#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The one writer an authoring script should use for a spec file.

Two ways an authoring script damages a spec, and both are silent at the time.

The first is writing a bidi control into a note or a title. A closing card's licence
line carries U+2066 ... U+2069 around a Latin run because the card renders it; a spec
that stores the pair looks identical on screen and only shows up as a rebuild that
either reprints it or nests another pair around it. Fifty-one closing notes carried the
pair on 20 Dec from a build that wrote its in-memory spec back over the file. The build
is fixed; this is the writer that makes the same damage impossible for authors, who each
have their own script.

The second is a write that moves a field nobody meant to touch. An authoring pass that
rewrites a whole spec from an object it loaded before an edit silently reverts whatever
else changed in between - a duration the build wrote back, a licence line, a poster
moment. write_spec takes the list of fields the caller is allowed to change and refuses
if anything else moved, so a script that means to edit one scene's narration cannot
also revert another scene's duration.

head_right is the one field that legitimately carries a direction control: it holds a
Latin-escaped running head whose neutrals have to be pinned. It is not guarded, and the
docstring of bidi_violations says so, because a writer that refuses everything refuses
the one case it was built to allow.

    from scripts.video.spec_write import write_spec
    write_spec(path, spec, allowed_fields=("scenes.0.narration",))

Exit status is not used: this is a library. SpecWriteRefused carries the reason and the
fields, and a caller that wants to fail loudly prints them.
"""

from __future__ import annotations

import json
import os
import tempfile

# The whole isolate family, plus the embeddings, overrides and marks that do the same
# job by older means. A check that sees half the family is the same shape as a grep
# that cannot express the pattern: it reports clean.
BIDI = {
    "\u2066": "LRI", "\u2067": "RLI", "\u2068": "FSI", "\u2069": "PDI",
    "\u202a": "LRE", "\u202b": "RLE", "\u202c": "PDF", "\u202d": "LRO", "\u202e": "RLO",
    "\u200e": "LRM", "\u200f": "RLM",
}

# Keys whose text a reader sees as a line of the page. head_right is deliberately
# absent: a Latin-escaped running head needs its direction control.
GUARDED_KEYS = ("note", "title")


class SpecWriteRefused(Exception):
    """A write that would damage the file. .fields and .violations say which."""

    def __init__(self, message, fields=(), violations=()):
        super().__init__(message)
        self.fields = tuple(fields)
        self.violations = tuple(violations)


def _strings(obj, path=()):
    """Every string in the object with the path that reaches it."""
    if isinstance(obj, dict):
        for key, value in obj.items():
            yield from _strings(value, path + (key,))
    elif isinstance(obj, list):
        for i, value in enumerate(obj):
            yield from _strings(value, path + (i,))
    elif isinstance(obj, str):
        yield path, obj


def bidi_violations(spec):
    """[(path, [names])] for every bidi control in a guarded key.

    A key is guarded when any part of its path is note or title, so a scene's note and
    a spec's title are both caught. Everything else is allowed, head_right included.
    """
    out = []
    for path, text in _strings(spec):
        if not any(part in GUARDED_KEYS for part in path if isinstance(part, str)):
            continue
        names = sorted({BIDI[ch] for ch in text if ch in BIDI})
        if names:
            out.append((".".join(str(p) for p in path), names))
    return out


def _flat(obj, prefix=""):
    """Leaf paths and their values, so two specs can be compared field by field."""
    if isinstance(obj, dict):
        for key, value in obj.items():
            yield from _flat(value, "%s.%s" % (prefix, key) if prefix else str(key))
    elif isinstance(obj, list):
        for i, value in enumerate(obj):
            yield from _flat(value, "%s.%d" % (prefix, i) if prefix else str(i))
    else:
        yield prefix, obj


def moved_fields(old, new):
    """Dotted paths whose value differs between two specs, added and removed included."""
    a = dict(_flat(old or {}))
    b = dict(_flat(new or {}))
    return sorted(k for k in set(a) | set(b) if a.get(k) != b.get(k))


def _names(pattern, field):
    """True when pattern names field or one of its parents, segment by segment.

    A segment of `*` stands for exactly one segment at that position, so
    "scenes.*.duration" names scenes.0.duration and scenes.12.duration and nothing
    else. Without that, a caller who does not already know the scene indices has to
    diff the file to name them, which is the opposite of what a guard is for:
    declaring the intent should be cheaper than enumerating it.
    """
    p, f = pattern.split("."), field.split(".")
    if len(p) > len(f):
        return False
    return all(part == "*" or part == f[i] for i, part in enumerate(p))


def _covered(field, allowed):
    """A moved field is allowed when an allowed pattern names it, or names its parent.

    The second direction is the old rule kept: an allowed field below the moved one
    means the whole subtree moved and the caller declared a part of it.
    """
    return any(_names(a, field) or _names(field, a) for a in allowed)


def write_spec(path, spec, allowed_fields=()):
    """Write spec to path, refusing a moved field outside allowed_fields and any bidi
    control in a note or a title.

    Returns True when the file changed, False when it already held exactly this spec.
    Raises SpecWriteRefused before touching the file, and leaves the file untouched.
    """
    violations = bidi_violations(spec)
    if violations:
        raise SpecWriteRefused(
            "bidi control in a guarded field: %s" % ", ".join(
                "%s (%s)" % (p, "/".join(n)) for p, n in violations),
            violations=violations)

    original = ""
    old = {}
    if os.path.exists(path):
        with open(path, encoding="utf-8") as fh:
            original = fh.read()
        try:
            old = json.loads(original) if original.strip() else {}
        except ValueError as exc:
            raise SpecWriteRefused("%s is not valid JSON: %s" % (path, exc))

    moved = moved_fields(old, spec)
    if moved:
        unallowed = [f for f in moved if not _covered(f, tuple(allowed_fields))]
        if unallowed:
            raise SpecWriteRefused(
                "fields moved that the caller did not declare: %s" % ", ".join(unallowed),
                fields=unallowed)

    body = json.dumps(spec, ensure_ascii=False, indent=_indent(original)) + "\n"
    if body == original:
        return False
    # Written beside the file and renamed, so a reader never sees half a spec.
    directory = os.path.dirname(os.path.abspath(path))
    fd, tmp = tempfile.mkstemp(dir=directory, prefix=".spec-", suffix=".json")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(body)
        os.replace(tmp, path)
    except BaseException:
        if os.path.exists(tmp):
            os.unlink(tmp)
        raise
    return True


def _indent(original):
    """The file's own indentation, so a rewrite is a diff of what changed and nothing else."""
    return 2 if original.lstrip().startswith('{\n  "') else 1
