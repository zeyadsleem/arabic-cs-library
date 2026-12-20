# -*- coding: utf-8 -*-
"""The bidi findings a film already carries, recorded so a rebuild is not blocked by them.

qc.gate_bidi refuses three shapes: a narration that opens on a bare waw, a waw set
against a Latin token, and a digit-colon pair. The build runs it before a card is
drawn, which is right for a spec that has no film: the defect is caught before a
voice is spent.

For a spec whose page already carries a film it is the wrong answer, and on 20
December that showed up as 294 served specs that could not be rebuilt at all. The
defect in those is in the audio, which no spec edit can reach: the recording says
the words it says, and rewriting the spec to match a rule the film predates makes
the spec describe a film that does not exist, which is worse than the waw and
invisible.

So the findings a served film already carries are recorded here by page, scene and
rule, counted per book so the number is auditable rather than a blanket allowance:

  - a finding in this file, on a spec whose page has a film row: known, counted and
    reported, and the build proceeds;
  - a finding that is not in this file, on any spec: fails, so a new one cannot
    ride in on the allowance;
  - any finding at all on a spec whose page has no film: fails, unchanged;
  - an entry whose finding is gone: reported stale, to be dropped, and not a
    failure - a fixed line is the outcome the file exists to record.

Regenerate after a batch that fixes or adds findings, and read the counts:

    python3 scripts/video/bidi_baseline.py --write
    python3 scripts/video/bidi_baseline.py
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
BASELINE = os.path.join(REPO, "video", "bidi-baseline.json")
SPECS = os.path.join(REPO, "video", "specs")

sys.path.insert(0, HERE)
import pagemap  # noqa: E402
import qc  # noqa: E402

RULES = (
    ("narration opens on a bare waw", "narration_waw"),
    ("sets a bare waw against a Latin token", "item_waw_latin"),
    ("puts a colon after a digit", "digit_colon"),
    ("Latin full stop inside an Arabic-Indic number", "ar_number_fullstop"),
)


def rule_of(problem):
    """Which rule a finding broke, so the file can be read without the message."""
    for needle, name in RULES:
        if needle in problem:
            return name
    return "other"


def key(problem):
    """The finding as the file records it: scene, rule and the offending text.

    The text is in the record because a rule alone would let a second waw in the
    same scene pass as the first, and because a reader auditing the file needs to
    see what the film actually says.
    """
    scene = problem.split(":", 1)[0].strip()
    quoted = re.search(r"'([^']*)'", problem)
    return {"scene": scene, "rule": rule_of(problem),
            "text": quoted.group(1) if quoted else problem[:80]}


def ident(entry):
    return (entry.get("scene"), entry.get("rule"), entry.get("text"))


def load(path=None):
    """The recorded findings, keyed by the page route. Empty when the file is absent."""
    try:
        with open(path or BASELINE, encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return {"specs": {}, "counts_by_book": {}}


def book_of(page_key):
    """The book a page belongs to, read off the route the site serves it at."""
    return (page_key or "").split("/")[2]


def build(rows=None, specs=SPECS):
    """The baseline a clean run of the corpus produces."""
    rows = pagemap.load_rows() if rows is None else rows
    specs_out, by_book, by_rule = {}, {}, {}
    for path in sorted(glob.glob(os.path.join(specs, "**", "*.json"), recursive=True)):
        try:
            with open(path, encoding="utf-8") as fh:
                spec = json.load(fh)
        except (OSError, ValueError):
            continue
        page = (spec.get("provenance") or {}).get("page")
        route = pagemap.page_key(page)
        if not route or not pagemap.row_for_page(page, rows):
            continue          # a spec with no film refuses its findings; nothing to record
        found = [key(p) for p in qc.gate_bidi(spec)]
        if not found:
            continue
        specs_out[route] = found
        book = book_of(route)
        by_book[book] = by_book.get(book, 0) + len(found)
        for entry in found:
            by_rule[entry["rule"]] = by_rule.get(entry["rule"], 0) + 1
    return {"measured": None, "specs": specs_out, "counts_by_book": by_book,
            "counts_by_rule": by_rule}


def judge(route, problems, baseline, has_film):
    """Split findings into the ones the film already carries and the ones it does not.

    Returns (allowed, new, stale). `stale` is the recorded entries for this spec
    that the spec no longer has.
    """
    if not has_film:
        return [], list(problems), []
    recorded = {ident(e) for e in (baseline.get("specs") or {}).get(route, [])}
    allowed, new = [], []
    for problem in problems:
        (allowed if ident(key(problem)) in recorded else new).append(problem)
    present = {ident(key(p)) for p in problems}
    stale = [e for e in (baseline.get("specs") or {}).get(route, [])
             if ident(e) not in present]
    return allowed, new, stale


def judge_spec(spec, baseline=None):
    """judge() for a spec dict, the way both the build and the checker call it."""
    page = (spec.get("provenance") or {}).get("page")
    route = pagemap.page_key(page)
    has_film = bool(route and pagemap.row_for_page(page, pagemap.load_rows()))
    return judge(route, list(qc.gate_bidi(spec)), baseline or load(), has_film)


def summarise(baseline):
    """One line a gate can print: how many findings are known, and where."""
    specs = baseline.get("specs") or {}
    total = sum(len(v) for v in specs.values())
    books = baseline.get("counts_by_book") or {}
    rules = baseline.get("counts_by_rule") or {}
    top = ", ".join("%s %d" % (b, n) for b, n in sorted(books.items(), key=lambda kv: -kv[1])[:6])
    return ("%d known bidi finding(s) across %d served spec(s) in %d book(s): %s"
            % (total, len(specs), len(books), top)), rules


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--write", action="store_true", help="rewrite the baseline file")
    args = ap.parse_args(argv)
    fresh = build()
    if args.write:
        import datetime
        fresh["measured"] = datetime.date.today().isoformat()
        with open(BASELINE, "w", encoding="utf-8") as fh:
            json.dump(fresh, fh, ensure_ascii=False, indent=1)
            fh.write("\n")
    recorded = load()
    line, rules = summarise(fresh)
    print("bidi baseline: " + line)
    print("  by rule: " + ", ".join("%s %d" % kv for kv in sorted(rules.items())))
    old = recorded.get("specs") or {}
    gone = sorted(set(old) - set(fresh["specs"]))
    added = sorted(set(fresh["specs"]) - set(old))
    if gone:
        print("  no longer carrying findings, drop from the file: %s" % ", ".join(gone[:10]))
    if added:
        print("  new since the file was written: %s" % ", ".join(added[:10]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
