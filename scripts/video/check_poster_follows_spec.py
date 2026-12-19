#!/usr/bin/env python3
"""A committed poster has to follow the spec that produces it.

The build's poster gate judges the poster it just cut from the film. It cannot see
the case that matters after a build: the spec is edited, the film
is not rebuilt, and the poster committed for that page is now the poster of a
different film. Nothing in the chain said so.

So this compares the poster inputs of every spec that changed on the branch
against the committed poster file for its page:

  * the durations of every scene, because a duration moves the reveal and the
    reveal decides where the poster is sampled;
  * the poster block itself (scene, at);
  * the poster scene's own reveal_at.

If any of those changed and the poster file did not change in the same branch,
that is a problem. A spec that changed in a way that cannot move the poster -
narration wording, a card item, a note - is not a problem, and it is counted as
judged-and-clean rather than skipped.

What is not judged, and is said out loud rather than passed: specs that did not
change on the branch. Their poster was judged when it was built and by
check_poster_from_film in the sweep; they are not re-judged here, because this
reads git, not films. The frame comparison itself needs the film, which the repo
does not carry - that happens at build time and in the sweep.
"""

import argparse
import json
import os
import subprocess
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def git(*args):
    return subprocess.run(["git", "-C", REPO] + list(args), capture_output=True, text=True)


def default_base():
    """The tip this branch adds to: the deployed source tip, else origin/main."""
    path = os.path.join(REPO, "deploy/last-deployed.json")
    try:
        with open(path, encoding="utf-8") as handle:
            tip = json.load(handle).get("source_tip")
    except (OSError, ValueError):
        tip = None
    if tip and git("rev-parse", "--verify", tip).returncode == 0:
        return tip
    return "origin/main"


def changed_paths(base):
    """The paths this branch changes against `base`, or the reason it cannot tell.

    A diff that cannot be read is not an empty diff. In a shallow checkout there is no
    merge base, so `git diff base...HEAD` exits 128 and prints nothing - and a gate that
    reads that empty stdout as "nothing changed" reports a clean branch it never looked
    at. CI did exactly that on 18 Dec: the poster gates printed no changes and went
    green on a runner whose checkout could not answer the question.
    """
    # Two dots, not three. `base...HEAD` needs a merge base, and a shallow checkout has
    # none - but it still holds both trees, so comparing the base commit to HEAD directly
    # answers the same question and answers it there. The three-dot form is tried second
    # only for the case where the two-dot form cannot read a tree, and a diff that cannot
    # be read at all is an error, never an empty change set. (CI, 18 Dec.)
    problems = []
    for spec in (f"{base} HEAD", f"{base}...HEAD"):
        res = git("diff", "--name-only", *spec.split(" "))
        if res.returncode == 0:
            return [line.strip() for line in res.stdout.splitlines() if line.strip()], None
        why = (res.stderr or "").strip().splitlines()
        problems.append(f"{spec}: {why[-1] if why else f'exited {res.returncode}'}")
    return [], "; ".join(problems)


def read_at(rev, path):
    res = git("show", f"{rev}:{path}")
    if res.returncode != 0:
        return None
    try:
        return json.loads(res.stdout)
    except ValueError:
        return None


def poster_inputs(spec):
    """Everything in a spec that decides where its poster is sampled."""
    if not isinstance(spec, dict):
        return None
    scenes = spec.get("scenes") or []
    poster = spec.get("poster") or {}
    index = poster.get("scene", 0)
    reveal = scenes[index].get("reveal_at") if index < len(scenes) else None
    return {
        "durations": [scene.get("duration") for scene in scenes],
        "poster": {"scene": index, "at": poster.get("at")},
        "reveal": reveal,
    }


def page_key(spec):
    page = (spec.get("provenance") or {}).get("page") or ""
    if not page.startswith("content/") or not page.endswith(".md"):
        return None
    rel = page[len("content/"):-len(".md")]
    book, _, stem = rel.partition("/")
    chapter, slug = stem.split("--", 1) if "--" in stem else (stem, "index")
    return f"/book/{book}/{chapter}/{slug}/"


def poster_files():
    """page key -> committed poster path, from the map."""
    path = os.path.join(REPO, "src/lib/video-map.json")
    with open(path, encoding="utf-8") as handle:
        rows = json.load(handle)["videos"]
    out = {}
    for key, row in rows.items():
        poster = (row or {}).get("poster")
        if poster:
            out[key] = "static" + poster
    return out


# The build samples a poster it derives at reveal - 0.6s. A hand-written poster.at
# that sits closer to its reveal than this leaves less room than the derivation
# itself uses, so a retime of that size crosses it without anything else changing:
# 9-7-1-ring-zn's 1.6 against a reveal of 1.336 is the case that shipped. Warned,
# never failed, because where the poster sits is a decision about the film and a
# warning is what stops the decision being made by a retime.
MARGIN_SECONDS = 1.0


def margin_risks():
    """Specs whose hand-written poster.at sits within MARGIN_SECONDS of its reveal."""
    directory = os.path.join(REPO, "video/specs")
    judged, auto, risks = 0, 0, []
    for book in sorted(os.listdir(directory)):
        book_dir = os.path.join(directory, book)
        if not os.path.isdir(book_dir):
            continue
        for name in sorted(os.listdir(book_dir)):
            if not name.endswith(".json"):
                continue
            try:
                spec = json.load(open(os.path.join(book_dir, name), encoding="utf-8"))
            except (OSError, ValueError):
                continue
            poster = spec.get("poster") or {}
            at = poster.get("at")
            if not isinstance(at, (int, float)) or isinstance(at, bool):
                continue                      # a derived poster: the build picks the moment
            scenes = spec.get("scenes") or []
            index = poster.get("scene", 0)
            reveal = scenes[index].get("reveal_at") if index < len(scenes) else None
            if not isinstance(reveal, (int, float)) or isinstance(reveal, bool):
                auto += 1                     # reveal resolved from the clip at build time
                continue
            judged += 1
            gap = round(float(reveal) - float(at), 3)
            if 0 <= gap < MARGIN_SECONDS:
                risks.append((f"{book}/{name}", float(at), float(reveal), gap))
    return judged, auto, risks


def spec_count():
    total = 0
    directory = os.path.join(REPO, "video/specs")
    for book in os.listdir(directory):
        book_dir = os.path.join(directory, book)
        if os.path.isdir(book_dir):
            total += len([name for name in os.listdir(book_dir) if name.endswith(".json")])
    return total


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--base", default=None,
                    help="ref the branch is compared against (default: the deployed "
                         "source tip from deploy/last-deployed.json, else origin/main)")
    ap.add_argument("--report", action="store_true",
                    help="print findings and exit 0 (for a sweep, not a gate)")
    args = ap.parse_args()

    args.base = args.base or default_base()
    if git("rev-parse", "--verify", args.base).returncode != 0:
        print(f"poster-follows-spec: no base {args.base} to compare against - "
              f"nothing judged, and this is not a pass", file=sys.stderr)
        return 0 if args.report else 2

    paths, diff_error = changed_paths(args.base)
    if diff_error:
        print(f"poster-follows-spec: the diff against {args.base} could not be read "
              f"({diff_error}) - nothing judged, and this is not a pass", file=sys.stderr)
        return 0 if args.report else 2
    changed = set(paths)
    specs = sorted(p for p in changed if p.startswith("video/specs/") and p.endswith(".json"))
    posters = poster_files()

    problems = []
    judged = 0
    clean = 0
    unmapped = []

    for path in specs:
        now = read_at("HEAD", path)
        before = read_at(args.base, path)
        if now is None:
            continue                      # deleted on this branch: nothing to publish
        if before is not None and poster_inputs(before) == poster_inputs(now):
            clean += 1                    # changed, but not in a way that moves the poster
            continue

        key = page_key(now)
        poster = posters.get(key)
        if not poster:
            unmapped.append(f"{path}: no row with a poster for {key or 'its page'}")
            continue
        judged += 1
        if poster not in changed:
            # Two different faults wear the same sentence, and they are not the same
            # work. A spec that did not exist at the base is new: its page already
            # serves a film made earlier, so the poster belongs to that film and the
            # page waits in the queue for its own. A spec that existed and moved is a
            # mistake: someone changed the moment and did not re-draw the poster.
            if before is None:
                problems.append(
                    f"{path}: the spec is new on this branch and {poster} was drawn for an "
                    f"earlier film of the same page, so the poster is not this spec's - a "
                    f"queue item, not a mistake: re-sample it when the film is rebuilt")
            else:
                problems.append(
                    f"{path}: its poster inputs changed (durations, poster block or the poster "
                    f"scene's reveal) but {poster} did not - an edited spec whose poster was "
                    f"not re-drawn, which is a mistake, not a queue item")

    unjudged = spec_count() - len(specs)
    print(f"poster-follows-spec: {judged} spec(s) changed in a way that moves the poster, "
          f"{judged - len(problems)} clean, {len(problems)} problem(s); "
          f"{clean} changed without moving it")
    print(f"poster-follows-spec: {unjudged} spec(s) not changed on this branch are unjudged "
          f"here - they are judged when built, and by check_poster_from_film in the sweep")
    judged_margin, auto_margin, risks = margin_risks()
    print(f"poster-follows-spec: {judged_margin} spec(s) have a hand-written poster.at and a "
          f"numeric reveal_at to measure a margin on; {auto_margin} have an auto reveal, whose "
          f"moment is only known at build time and is not measured here")
    for name, at, reveal, gap in risks:
        print(f"  risk: {name} samples its poster at {at:g}s, {gap:g}s before its reveal at "
              f"{reveal:g}s - a retime of {gap:g}s or more crosses it")
    if risks:
        print(f"poster-follows-spec: {len(risks)} poster(s) sit within {MARGIN_SECONDS:g}s of "
              f"their reveal; warned, not failed")
    for line in unmapped:
        print(f"  - {line}")
    for line in problems:
        print(f"  - {line}", file=sys.stderr)
    if problems and not args.report:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
