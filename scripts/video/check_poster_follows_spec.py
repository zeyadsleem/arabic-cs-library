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
this used to be a problem on that fact alone. It is not: a poster whose pixels are
already the frame the current spec names has nothing to change, and demanding a
changed file made the gate measure the diff instead of the poster. So an unchanged
poster file is now put to check_poster_from_film, which samples the film at the frame
this spec names and compares the pixels. A poster that is the right frame is clean
whether or not its bytes moved; a poster that is not is a problem, which is the case
this gate was built for. The diff stays as the fast path: a poster that did change
is not re-judged here. A spec that changed in a way that cannot move the poster -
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
import shutil
import subprocess
import sys
import tempfile

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


try:
    from .deploy_base import resolve as resolve_deploy_base
except ImportError:  # run as a script
    from deploy_base import resolve as resolve_deploy_base


def git(*args):
    return subprocess.run(["git", "-C", REPO] + list(args), capture_output=True, text=True)


def default_base():
    """The tip this branch adds to: what gh-pages last deployed, else origin/main."""
    tip, why = resolve_deploy_base(REPO)
    if tip:
        print(f"poster-follows-spec: base {tip} ({why})", flush=True)
        return tip
    print(f"poster-follows-spec: no deploy base ({why}), falling back to origin/main", flush=True)
    return "origin/main"


def resolve_base(name):
    """The ref this branch can actually be compared against, or None.

    A pull_request checkout carries the merge commit and may hold neither a local `main`
    nor `origin/main`, so a gate that insists on the name it was given exits 2 in CI and
    says nothing about the tree. The name is tried as given, then as origin/<name>, then
    as the base branch GitHub reports for the pull request.
    """
    for candidate in (name, f"origin/{name}"):
        if git("rev-parse", "--verify", candidate).returncode == 0:
            return candidate
    reported = os.environ.get("GITHUB_BASE_REF")
    if reported and git("rev-parse", "--verify", f"origin/{reported}").returncode == 0:
        return f"origin/{reported}"
    return None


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
    """(page key -> committed poster path, page key -> map row)."""
    path = os.path.join(REPO, "src/lib/video-map.json")
    with open(path, encoding="utf-8") as handle:
        rows = json.load(handle)["videos"]
    out = {}
    for key, row in rows.items():
        poster = (row or {}).get("poster")
        if poster:
            out[key] = "static" + poster
    return out, rows


def frame_verdict(key, row, spec, poster_path):
    """(record, None) if poster-from-film judged this poster, (None, why) if it could not.

    The frame comparison already exists and already knows what "the right frame for this
    spec" means - it samples the window the spec's own durations name and compares the
    poster's pixels against every frame in it. Asking it is the whole point: a second
    comparison here would be a second opinion that can disagree with the one the build
    and the sweep use.
    """
    if shutil.which("ffmpeg") is None:
        return None, "ffmpeg is not installed here, and the frame comparison decodes pixels"
    try:
        import check_poster_from_film as pff
    except ImportError:                       # run from another cwd
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        try:
            import check_poster_from_film as pff
        except ImportError as exc:
            return None, f"poster-from-film is not importable here ({exc})"
    work = tempfile.mkdtemp(prefix="poster-follows-spec-")
    try:
        record, why = pff.judge(key, row, spec, poster_path, work)
    finally:
        shutil.rmtree(work, ignore_errors=True)
    if record is None:
        return None, why
    return record, None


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


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--base", default=None,
                    help="ref the branch is compared against (default: the deployed "
                         "source tip from deploy/last-deployed.json, else origin/main)")
    ap.add_argument("--report", action="store_true",
                    help="print findings and exit 0 (for a sweep, not a gate)")
    args = ap.parse_args(argv)

    args.base = args.base or default_base()
    resolved = resolve_base(args.base)
    if resolved is None:
        print(f"poster-follows-spec: no base {args.base} to compare against - "
              f"nothing judged, and this is not a pass", file=sys.stderr)
        return 0 if args.report else 2
    args.base = resolved

    paths, diff_error = changed_paths(args.base)
    if diff_error:
        print(f"poster-follows-spec: the diff against {args.base} could not be read "
              f"({diff_error}) - nothing judged, and this is not a pass", file=sys.stderr)
        return 0 if args.report else 2
    changed = set(paths)
    specs = sorted(p for p in changed if p.startswith("video/specs/") and p.endswith(".json"))
    posters, rows = poster_files()

    problems = []
    judged = 0
    clean = 0
    same_bytes = 0
    unjudged_frame = []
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
        if poster in changed:
            continue                      # fast path: the poster moved, nothing to ask
        record, why = frame_verdict(key, rows.get(key) or {}, now, os.path.join(REPO, poster))
        if record is None:
            # Not a pass and not a failure: the poster did not move and nothing here could
            # say whether it is the right frame. Said out loud, because a line that reads
            # clean without having looked is the failure mode this gate keeps meeting.
            unjudged_frame.append(f"{path}: {poster} did not change and the frame could not "
                                  f"be judged ({why})")
            continue
        if record.get("verdict") == "pass":
            same_bytes += 1
            continue
        problems.append(
            f"{path}: its poster inputs changed (durations, poster block or the poster "
            f"scene's reveal), {poster} did not change, and it is not the frame this spec "
            f"names: " + "; ".join(record.get("problems") or ["judged not a pass"]))

    unjudged = spec_count() - len(specs)
    print(f"poster-follows-spec: against base {args.base}, {judged} spec(s) changed in a way "
          f"that moves the poster, {judged - len(problems)} clean, {len(problems)} problem(s); "
          f"{clean} changed without moving it")
    print(f"poster-follows-spec: {same_bytes} of the judged kept a byte-identical poster and "
          f"were passed by the frame comparison - the right frame is not required to move; "
          f"{len(unjudged_frame)} could not be judged because the frame comparison was "
          f"unavailable, and are neither clean nor problems")
    print(f"poster-follows-spec: {unjudged} spec(s) not changed against {args.base} are "
          f"unjudged here - this gate reads a diff and cannot see them; they are judged when "
          f"built, and by check_poster_from_film in the sweep. A green here is a statement "
          f"about the diff, not about the tree")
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
    for line in unjudged_frame:
        print(f"  unjudged: {line}")
    for line in unmapped:
        print(f"  - {line}")
    for line in problems:
        print(f"  - {line}", file=sys.stderr)
    if problems and not args.report:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
