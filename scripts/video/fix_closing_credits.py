#!/usr/bin/env python3
"""Normalize closing-card credits so a new spec cannot fail CI for form alone.

Repeated CI failures came from closing notes that carried the right licence in
the wrong words: "Robert Nystrom (CC BY-NC-ND 4.0) · code MIT" instead of the
register's required credit, or a CC licence named with no licence URI. The
gate (check_licence_per_video.py) is right to require the canonical credit;
the fix is mechanical, so it belongs in the generator phase, not in a human
round-trip after a failure notification.

For every spec's closing scene this appends, only when missing:
  - the book's required_credit from video/licences.tsv, verbatim;
  - the creativecommons.org licence URI for CC licences.
It never removes or rewrites existing text, never invents a credit for a book
the register does not cover, and is idempotent. The gate still runs after it
and still fails on anything this cannot fix.
"""
import csv
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_licence_per_video as gate  # noqa: E402  judge exactly as the gate judges
import qc  # noqa: E402


def cc_uri(licence_id):
    m = re.match(r"CC ((?:BY|NC|ND|SA|-)+) (\d\.\d)", licence_id or "")
    if not m:
        return None
    return "creativecommons.org/licenses/%s/%s" % (m.group(1).lower(), m.group(2))


def main():
    licences = {}
    with io.open(os.path.join(ROOT, "video/licences.tsv"), encoding="utf-8") as fh:
        for row in csv.DictReader(fh, delimiter="\t"):
            licences[row["book_slug"]] = row

    changed = []
    for path in sorted(glob.glob(os.path.join(ROOT, "video/specs/**/*.json"), recursive=True)):
        try:
            spec = json.load(io.open(path, encoding="utf-8"))
        except (OSError, ValueError):
            continue
        row = licences.get(spec.get("book") or "")
        if not row:
            continue
        required = (row.get("required_credit") or "").strip()
        uri = cc_uri((row.get("licence_id") or "").strip())
        closing = [s for s in spec.get("scenes") or [] if s.get("template") == "closing"]
        if not closing:
            continue
        note = closing[-1].get("note") or ""
        rendered = gate.norm(qc.card_note(spec.get("book"), note, licences))
        additions = []
        if required and not gate.prints_credit(required, rendered):
            additions.append(required)
        if uri and not gate.licence_urls(rendered):
            additions.append(uri)
        if "ND" in (row.get("licence_id") or "") and "الترجمة" not in rendered:
            additions.append("الترجمة العربية")
        if not additions:
            continue
        new_note = note.rstrip(" ·") + " · " + " · ".join(additions) if note else " · ".join(additions)
        raw = io.open(path, encoding="utf-8").read()
        old_json = json.dumps(note, ensure_ascii=False)
        if old_json not in raw:
            print("fix_closing_credits: cannot locate note text in %s" % os.path.relpath(path, ROOT))
            continue
        io.open(path, "w", encoding="utf-8").write(
            raw.replace(old_json, json.dumps(new_note, ensure_ascii=False), 1))
        changed.append(os.path.relpath(path, ROOT))

    for path in changed:
        print("fix_closing_credits: normalized %s" % path)
    print("fix_closing_credits: %d closing note(s) normalized" % len(changed))
    return 0


if __name__ == "__main__":
    sys.exit(main())
