# -*- coding: utf-8 -*-
"""Run build.py over a queue of lessons, and keep a record of what actually exists.

build.py makes one lesson video and says whether it passed. This drives it over a
queue and owns the things one build cannot know about:

  * a page appears once. Two queue rows for one page are one video, and the second
    row is recorded as a duplicate of the first rather than built again;
  * rights are a gate, not a note. An item is built only when its rights say
    cleared; attribution and an existing upload are not permission;
  * a failed item is one failed item. It is recorded with its error and the batch
    goes on; nothing after it is skipped and nothing before it is redone;
  * a restart resumes. Each item's build directory is reused, and an item whose
    recorded outputs still hash to what was recorded is not built again;
  * a deliverable moves into place in one rename, so an interrupted run leaves
    either the previous file or none, never half of a new one;
  * a rehearsal is not a video. build.py without narration writes status
    "no-audio"; that item is recorded as a rehearsal and is not counted done.

The record separates the things that get confused with each other: the page and
its duplicate, the rights state, the spec version, the measured timings, the
captions, the poster, the render and QC verdict, the bytes and hash, where the
deliverable is staged, and whether it is uploaded or wired into a row. Nothing
here uploads or pushes; upload.state is written as "not_uploaded" and stays that
way because no code path sets it.

    python3 scripts/video/line.py --queue q.json --out-root /tmp/line/out \
        --state-dir /tmp/line/state --limit 4
"""

from __future__ import annotations

import argparse
import datetime
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
BUILD = os.path.join(HERE, "build.py")
SCHEMA = 1

# The four files build.py leaves beside each other, plus its report. An item is
# complete when all five exist and the report says pass.
OUTPUTS = ("mp4", "vtt", "srt", "poster", "qc")

RIGHT_STATES = ("cleared", "unknown", "disputed")


def now():
    return datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat()


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def slug_for(page):
    """A filesystem name for a page, stable across runs.

    Each segment is cleaned on its own and the segments are joined with "--", the
    site's own separator, so hono/middleware-builtin--timing stays
    hono--middleware-builtin--timing and /book/x/y/ and book/x/y are one slug: the
    queue may carry either form and they are the same lesson.
    """
    parts = [p for p in (page or "").strip().strip("/").split("/") if p]
    cleaned = [re.sub(r"[^A-Za-z0-9._-]+", "-", p).strip("-") for p in parts]
    name = "--".join(p for p in cleaned if p)
    return name or "item"


def load_queue(path):
    """Rows from a JSON array, a JSONL file, or a TSV with a header.

    One reader for the three shapes an inventory arrives in, because the queue is
    assembled by whoever reconciled the pages and they should not have to convert.
    """
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    stripped = text.lstrip()
    if stripped.startswith("["):
        rows = json.loads(stripped)
    elif stripped.startswith("{"):
        rows = [json.loads(line) for line in stripped.splitlines() if line.strip()]
    else:
        lines = [ln for ln in text.splitlines() if ln.strip() and not ln.lstrip().startswith("#")]
        header = [c.strip() for c in lines[0].split("\t")]
        rows = [dict(zip(header, [c.strip() for c in ln.split("\t")]))
                for ln in lines[1:]]
    for i, row in enumerate(rows):
        # An inventory row names a job and where its film belongs; a queue row names
        # where it belongs and where its spec is. Both are accepted, so a reconciled
        # worklist can be fed in as it is.
        if not row.get("page") and row.get("intended_index_path"):
            row["page"] = row["intended_index_path"]
        if not row.get("key") and row.get("job_key"):
            row["key"] = row["job_key"]
        if not row.get("page"):
            raise SystemExit(f"queue row {i + 1} has no page: {row}")
    return rows


def load_rights(path):
    """book -> (state, basis) from a TSV, so rights live in one reviewable file."""
    table = {}
    if not path:
        return table
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            if not line.strip() or line.lstrip().startswith("#"):
                continue
            parts = [p.strip() for p in line.rstrip("\n").split("\t")]
            if len(parts) < 2:
                continue
            table[parts[0]] = (parts[1], parts[2] if len(parts) > 2 else "")
    return table


def read_json(path):
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return None


def write_json(path, obj):
    """Write a record so a crash leaves the old one or the new one, never half."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(obj, fh, ensure_ascii=False, indent=2, sort_keys=True)
        fh.write("\n")
        fh.flush()
        os.fsync(fh.fileno())
    os.replace(tmp, path)


def ledger(path, event, slug, **detail):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    row = {"at": now(), "event": event, "slug": slug}
    row.update(detail)
    with open(path, "a", encoding="utf-8") as fh:
        fh.write(json.dumps(row, ensure_ascii=False, sort_keys=True) + "\n")
        fh.flush()
        os.fsync(fh.fileno())


def tail(text):
    """The last useful line of a build's output, for a one-line record."""
    rows = [r for r in (text or "").strip().splitlines() if r.strip()]
    return rows[-1][:300] if rows else ""


def failure_line(out, err):
    """The line that says why a build failed, not the last line it happened to print.

    build.py prints the gate that failed and then its own summary; the last line
    is a provenance line and reads like a success. The gate's problem lines are
    indented with "    - ", so the record quotes one of those when there is one.
    """
    rows = [r.strip() for r in (out or "").splitlines() if r.strip()]
    for row in reversed(rows):
        if row.startswith("- ") and len(row) > 2:
            return row[:300]
    return tail(err) or tail(out) or "build failed"


def verdict(exit_code, qc_status):
    """What one build's outcome means for the item, in one place.

    Exit 0 is not enough. build.py exits 0 for a rehearsal, because the gates it
    could run passed; qc.json is the only place that says the audio gates never
    ran. Recording a rehearsal as done would put a silent mp4 in the queue's
    finished column and nobody would look at it again.
    """
    if exit_code != 0 or qc_status == "fail":
        return "failed"
    if qc_status == "no-audio":
        return "rehearsal"
    if qc_status == "pass":
        return "done"
    return "partial"


def rights_for(row, rights_table, spec):
    """The rights state of one item, and where that answer came from.

    A row that names its own state wins, because the inventory knows the page. A
    row that does not is looked up by book in the rights file. Anything else is
    unknown, and unknown is not cleared: it is refused, because an uploaded file
    or a licence line on the source page is not permission to adapt it.
    """
    state = (row.get("rights") or "").strip().lower()
    if state in RIGHT_STATES:
        return state, row.get("rights_basis") or "queue row"
    book = (spec or {}).get("book") or (row.get("page") or "").split("/")[0]
    if book in rights_table:
        state, basis = rights_table[book]
        if state.lower() in RIGHT_STATES:
            return state.lower(), basis or "rights file"
    return "unknown", "no rights row"


def item_state_path(state_dir, slug):
    return os.path.join(state_dir, "items", slug + ".json")


def output_paths(out_dir, stem):
    return {
        "mp4": os.path.join(out_dir, stem + ".mp4"),
        "vtt": os.path.join(out_dir, stem + ".ar.vtt"),
        "srt": os.path.join(out_dir, stem + ".ar.srt"),
        "poster": os.path.join(out_dir, "poster.jpg"),
        "qc": os.path.join(out_dir, "qc.json"),
    }


def hash_outputs(out_dir, stem):
    found = {}
    for name, path in output_paths(out_dir, stem).items():
        if os.path.exists(path):
            found[name] = {"path": path, "bytes": os.path.getsize(path),
                           "sha256": sha256(path)}
    return found


def same_outputs(recorded, current):
    """True when two hash sets describe the same five files and the same bytes."""
    if not recorded or set(recorded) != set(current):
        return False
    return all(recorded[k]["sha256"] == current[k]["sha256"] for k in recorded)


def summary_line(state):
    parts = [state["slug"], state["status"]]
    if state.get("measured", {}).get("duration_s"):
        parts.append("%.1fs" % state["measured"]["duration_s"])
    if state.get("outputs", {}).get("mp4"):
        parts.append("%.1f MB" % (state["outputs"]["mp4"]["bytes"] / 1e6))
    if state.get("error"):
        parts.append(state["error"].splitlines()[0][:120])
    return "  ".join(parts)


class Line:
    def __init__(self, args):
        self.args = args
        self.state_dir = os.path.abspath(args.state_dir)
        self.out_root = os.path.abspath(args.out_root)
        self.staging_root = os.path.join(self.out_root, ".staging")
        self.ledger_path = os.path.join(self.state_dir, "ledger.jsonl")
        self.rights_table = load_rights(args.rights)
        self.claim = {}          # page -> slug, for deduplication inside one run
        self.seen_this_run = set()
        self.pipeline = None
        self.results = []
        self.started = time.time()

    # ---- records -------------------------------------------------------
    def load_state(self, slug):
        return read_json(item_state_path(self.state_dir, slug))

    def save_state(self, state):
        write_json(item_state_path(self.state_dir, state["slug"]), state)

    def existing_claims(self):
        """Pages already claimed by a record on disk, so a rerun cannot duplicate."""
        items = os.path.join(self.state_dir, "items")
        for name in sorted(os.listdir(items)) if os.path.isdir(items) else []:
            if not name.endswith(".json"):
                continue
            state = read_json(os.path.join(items, name))
            if state and (state.get("key") or state.get("page")):
                self.claim.setdefault(state.get("key") or state["page"], state["slug"])

    # ---- one item ------------------------------------------------------
    def run_item(self, row):
        # The job key is the durable identity: one book division is one job, and
        # its film sits on that division's index page. The page is where the film
        # is targeted, so a later re-target does not make a second job.
        key = (row.get("key") or row["page"]).strip()
        page = row["page"]
        slug = row.get("slug") or slug_for(key)
        spec_ref = row.get("spec") or ""
        if not spec_ref and self.args.spec_root:
            spec_ref = os.path.join(self.args.spec_root, key + ".json")
        spec_path = spec_ref if os.path.isabs(spec_ref) else os.path.join(self.args.repo, spec_ref)
        spec = read_json(spec_path)
        state = self.load_state(slug) or {
            "schema": SCHEMA, "key": key, "page": page, "slug": slug, "spec": row["spec"],
            "attempts": 0, "stages": {}, "outputs": {},
            "upload": {"state": "not_uploaded"},
            "row": {"state": "not_wired"},
        }
        state["key"] = key
        state["page"] = page
        state["spec"] = row["spec"]

        # 1. one job, one video
        if key in self.seen_this_run:
            # The same page again in this queue. It stays one item; the extra row is
            # recorded on that item, so a second spec for one page is visible rather
            # than built as a second video.
            state.setdefault("duplicates", []).append(
                {"at": now(), "spec": row.get("spec"), "note": row.get("note") or ""})
            state["status"] = state.get("status") or "planned"
            self.save_state(state)
            ledger(self.ledger_path, "duplicate", slug, key=key, page=page, of=slug,
                   spec=row.get("spec"))
            reported = dict(state)
            reported["status"] = "duplicate"
            return reported
        self.seen_this_run.add(key)
        owner = self.claim.get(key)
        if owner and owner != slug:
            # A record on disk already claims this page under another name. Two
            # slugs for one page is how a page gets two videos, so the second is
            # refused and named.
            state.update(status="duplicate", duplicate_of=owner,
                         note="a row for this job is already built as %s" % owner)
            self.save_state(state)
            ledger(self.ledger_path, "duplicate", slug, key=key, page=page, of=owner)
            return state
        self.claim.setdefault(key, slug)

        # 2. rights before anything is rendered
        rights, basis = rights_for(row, self.rights_table, spec)
        if row.get("rights_state") and rights != "cleared":
            basis = "worklist rights_state %r: a lead, not clearance" % row["rights_state"]
        state["rights"] = {"state": rights, "basis": basis}
        state["spec_present"] = bool(spec)
        if rights != "cleared" and not self.args.allow_unknown_rights:
            state.update(status="blocked_rights", error=None)
            self.save_state(state)
            ledger(self.ledger_path, "blocked_rights", slug, page=page, rights=rights, basis=basis)
            return state

        # 3. the spec must be there, and its version is part of the record. A row
        # with no spec yet is the backlog, not a failure: the spec is the one thing
        # in the pipeline that cannot be generated.
        state["spec_present"] = bool(spec)
        if not spec:
            state.update(status="needs_spec", error=None,
                         note="no spec at %s" % (spec_path or "(none given)"))
            self.save_state(state)
            ledger(self.ledger_path, "needs_spec", slug, spec=spec_path)
            return state
        spec_sha = sha256(spec_path)
        state["spec_sha256"] = spec_sha
        state["spec_version"] = spec.get("version") or 1
        if self.pipeline is None:
            self.pipeline = pipeline_identity(self.args.repo)
        state["pipeline"] = self.pipeline

        stem = row.get("stem") or build_stem(spec)
        out_dir = os.path.join(self.out_root, slug)
        staging = os.path.join(self.staging_root, slug)

        # 4. an item already finished, with its bytes still on disk, is done; one
        # whose bytes have changed under its record is a conflict, and settling it
        # is not a build. Refuse before paying for one.
        if not self.args.replace and os.path.isdir(out_dir):
            current = hash_outputs(out_dir, stem)
            if (state.get("status") == "done"
                    and state.get("spec_sha256") == spec_sha
                    and same_outputs(state.get("outputs"), current)):
                state["skipped"] = "already complete, outputs match their hashes"
                ledger(self.ledger_path, "resumed_done", slug)
                return state
            if state.get("status") == "done":
                state.update(status="conflict",
                             error="%s holds different bytes than the record; refusing to "
                                   "overwrite (use --replace to move it aside)" % out_dir)
                self.save_state(state)
                ledger(self.ledger_path, "conflict", slug, out=out_dir, early=True)
                return state

        if self.args.dry_run:
            state.update(status="planned", note="dry run: nothing built")
            self.save_state(state)
            ledger(self.ledger_path, "planned", slug, page=page, rights=rights)
            return state

        # 5. build into staging, then move it into place in one rename
        os.makedirs(staging, exist_ok=True)
        audio = row.get("audio") or self.args.audio_root
        cmd = [sys.executable, BUILD, "--spec", spec_path, "--out", staging, "--resume"]
        if audio:
            cmd += ["--audio-dir", os.path.abspath(audio)]
        if row.get("stem"):
            cmd += ["--stem", row["stem"]]
        log_path = os.path.join(staging, "line-build.log")
        started = time.time()
        state["attempts"] = int(state.get("attempts") or 0) + 1
        ledger(self.ledger_path, "build_start", slug, attempt=state["attempts"], spec_sha256=spec_sha)
        try:
            proc = subprocess.run(cmd, capture_output=True, text=True,
                                  timeout=self.args.timeout, cwd=self.args.repo)
            code, out, err = proc.returncode, proc.stdout, proc.stderr
        except subprocess.TimeoutExpired as exc:
            code, out, err = 124, (exc.stdout or ""), "timed out after %ds" % self.args.timeout
        seconds = round(time.time() - started, 2)
        with open(log_path, "a", encoding="utf-8") as fh:
            fh.write("\n=== attempt %d %s exit %s %.1fs\n" % (state["attempts"], now(), code, seconds))
            fh.write(out or "")
            if err:
                fh.write("\n--- stderr\n" + err)
        state["stages"]["build"] = {"status": "ok" if code == 0 else "failed",
                                    "exit": code, "seconds": seconds, "at": now()}

        qc = read_json(os.path.join(staging, "qc.json")) or {}
        status = qc.get("status")
        outcome = verdict(code, status)
        # 6. a rehearsal is not a video, and a gate failure is not a deliverable
        if outcome == "failed":
            state.update(status="failed", seconds=seconds, error=failure_line(out, err))
            self.save_state(state)
            ledger(self.ledger_path, "failed", slug, exit=code, qc=status, seconds=seconds)
            return state
        if outcome == "rehearsal":
            state.update(status="rehearsal", seconds=seconds,
                         note="built without narration: the audio gates did not run")
            state.pop("error", None)
            self.save_state(state)
            ledger(self.ledger_path, "rehearsal", slug, seconds=seconds)
            return state
        if outcome == "partial":
            state.update(status="partial", seconds=seconds, note="qc status %r" % status)
            state.pop("error", None)
            self.save_state(state)
            ledger(self.ledger_path, "partial", slug, qc=status)
            return state

        produced = hash_outputs(staging, stem)
        missing = [n for n in OUTPUTS if n not in produced]
        if missing:
            state.update(status="failed", seconds=seconds,
                         error="build reported pass but left no %s" % ", ".join(missing))
            self.save_state(state)
            ledger(self.ledger_path, "failed", slug, missing=missing)
            return state

        # 7. into place: identical bytes are a no-op, different bytes are a conflict
        if os.path.isdir(out_dir) and not self.args.replace:
            current = hash_outputs(out_dir, stem)
            if same_outputs(produced, current):
                state.update(status="done", outputs=current, qc=qc_summary(qc),
                             measured=measurements(qc), seconds=seconds)
                state["skipped"] = "staged copy matched what is already in place"
                self.save_state(state)
                ledger(self.ledger_path, "resumed_done", slug, how="identical staging")
                return state
            state.update(status="conflict", seconds=seconds,
                         error="%s already holds different bytes; refusing to overwrite" % out_dir)
            self.save_state(state)
            ledger(self.ledger_path, "conflict", slug, out=out_dir)
            return state
        if os.path.isdir(out_dir):
            superseded = os.path.join(self.out_root, ".superseded",
                                      "%s-%s" % (slug, time.strftime("%Y%m%dT%H%M%S")))
            os.makedirs(os.path.dirname(superseded), exist_ok=True)
            os.replace(out_dir, superseded)
            ledger(self.ledger_path, "superseded", slug, moved_to=superseded)
        os.replace(staging, out_dir)
        placed = hash_outputs(out_dir, stem)
        state.update(status="done", outputs=placed, qc=qc_summary(qc),
                     measured=measurements(qc), seconds=seconds, staged_at=out_dir)
        state.pop("skipped", None)
        state.pop("error", None)
        self.save_state(state)
        # The deliverable carries its own record, so a directory on disk explains
        # itself without the state directory beside it.
        write_json(os.path.join(out_dir, "line.json"), state)
        ledger(self.ledger_path, "done", slug, sha256=placed["mp4"]["sha256"],
               seconds=seconds, out=out_dir)
        return state

    # ---- the batch -----------------------------------------------------
    def run(self):
        rows = load_queue(self.args.queue)
        if self.args.only:
            rows = [r for r in rows if slug_for(r.get("key") or r["page"]) in self.args.only
                    or r["page"] in self.args.only or r.get("key") in self.args.only]
        if self.args.limit:
            rows = rows[: self.args.limit]
        self.existing_claims()
        for row in rows:
            if self.args.verify:
                state = self.verify(slug_for(row.get("key") or row["page"]))
            else:
                state = self.run_item(row)
            self.results.append(state)
            print(summary_line(state), flush=True)
        return self.finish()

    def verify(self, slug):
        """Re-hash what is on disk and compare it with the record."""
        state = self.load_state(slug) or {"slug": slug, "status": "no record"}
        stem = build_stem(read_json(os.path.join(self.args.repo, state.get("spec", ""))) or {})
        out_dir = os.path.join(self.out_root, slug)
        current = hash_outputs(out_dir, stem) if os.path.isdir(out_dir) else {}
        if state.get("status") == "done" and same_outputs(state.get("outputs"), current):
            state["verified"] = "outputs match the record"
        else:
            state["verified"] = "drift: %s" % (
                "missing" if not current else "bytes differ from the record")
        return state

    def finish(self):
        counts = {}
        for state in self.results:
            counts[state["status"]] = counts.get(state["status"], 0) + 1
        built = [s for s in self.results if s["status"] == "done"]
        wall = round(time.time() - self.started, 1)
        summary = {
            "at": now(), "queue": self.args.queue, "items": len(self.results),
            "counts": counts, "wall_seconds": wall,
            "per_item_seconds": round(wall / len(self.results), 1) if self.results else None,
            "built_now": len([s for s in built if not s.get("skipped")]),
            "already_complete": len([s for s in built if s.get("skipped")]),
            "items_per_hour": round(3600 * len(self.results) / wall, 1) if wall else None,
            "staged_bytes": sum(s["outputs"]["mp4"]["bytes"] for s in built if s.get("outputs")),
            "not_done": {s["slug"]: s["status"] for s in self.results
                         if s["status"] not in ("done", "duplicate")},
            "specs_present": len([s for s in self.results if s.get("spec_present")]),
        }
        write_json(os.path.join(self.state_dir, "summary.json"), summary)
        print(json.dumps(summary, ensure_ascii=False, indent=2), flush=True)
        return 0 if not summary["not_done"] else 1


def build_stem(spec):
    """The name build.py will write, read the same way build.py reads it."""
    root = os.path.dirname(os.path.dirname(HERE))
    if root not in sys.path:
        sys.path.insert(0, root)
    try:
        from scripts.video import build as build_mod
        stem = build_mod.page_stem(spec or {})
        if stem:
            return stem
    except Exception:
        pass
    return ((spec or {}).get("id") or "item").split("/")[-1]


def qc_summary(qc):
    gates = qc.get("gates") or {}
    return {"verdict": qc.get("status"),
            "gates": {k: ("pass" if not v else "FAIL") for k, v in gates.items()},
            "cues": (qc.get("captions") or {}).get("cues"),
            "duration_s": qc.get("duration"),
            "bytes": qc.get("bytes"),
            "sha256": qc.get("sha256")}


def measurements(qc):
    narration = qc.get("narration") or {}
    return {"duration_s": qc.get("duration"),
            "cues": (qc.get("captions") or {}).get("cues"),
            "clips": narration.get("clips"),
            "integrated_lufs": narration.get("integrated"),
            "true_peak_dbtp": narration.get("true_peak")}


def pipeline_identity(repo):
    def git(*args):
        try:
            out = subprocess.run(["git", "-C", repo, *args], capture_output=True,
                                 text=True, timeout=30)
            return out.stdout.strip()
        except Exception:
            return ""
    return {"commit": git("rev-parse", "HEAD"),
            "dirty": bool(git("status", "--porcelain", "--untracked-files=no")),
            "build_py_sha256": sha256(BUILD)}


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--queue", required=True, help="JSON array, JSONL, or TSV with a header")
    ap.add_argument("--out-root", required=True, help="one directory per finished lesson")
    ap.add_argument("--state-dir", required=True, help="records, ledger and summary")
    ap.add_argument("--repo", default=os.path.dirname(os.path.dirname(HERE)))
    ap.add_argument("--audio-root", help="default narration directory for rows that do not name one")
    ap.add_argument("--spec-root", help="directory of <book>/<chapter>.json specs for rows that name none")
    ap.add_argument("--rights", help="TSV: book<TAB>state<TAB>basis")
    ap.add_argument("--limit", type=int, help="build at most this many rows")
    ap.add_argument("--only", action="append", help="one page or slug to run (repeatable)")
    ap.add_argument("--timeout", type=int, default=3600, help="seconds per item")
    ap.add_argument("--replace", action="store_true",
                    help="move an existing deliverable to .superseded and build again")
    ap.add_argument("--allow-unknown-rights", action="store_true",
                    help="build items whose rights are not cleared, recording that they are not")
    ap.add_argument("--dry-run", action="store_true", help="plan and record, build nothing")
    ap.add_argument("--verify", action="store_true", help="re-hash what is on disk, build nothing")
    args = ap.parse_args(argv)
    os.makedirs(args.state_dir, exist_ok=True)
    os.makedirs(args.out_root, exist_ok=True)
    return Line(args).run()


if __name__ == "__main__":
    sys.exit(main())
