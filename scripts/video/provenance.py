"""Where a rendered video came from.

A video is only as fresh as two things: the page text its cards were written
from, and the pipeline code that drew and cut it. Both move under us, so a
render records both commits at the moment it finishes, and `--check` compares
them against the working tree. Without this a delivered file cannot be told
apart from a stale one, which is exactly the question a playlist asks.
"""

import json
import os
import subprocess

# The pipeline moved from video/pipeline/ to scripts/video/ on 2026-12-12; a
# render's staleness has to follow the code, wherever it lives now.
PIPELINE_DIR = "scripts/video"


def _git(*args):
    try:
        out = subprocess.run(("git",) + args, capture_output=True, text=True)
    except OSError:
        return ""
    return out.stdout.strip() if out.returncode == 0 else ""


def _repo_root(path):
    root = _git("-C", os.path.dirname(os.path.abspath(path)), "rev-parse", "--show-toplevel")
    return root or os.getcwd()


def last_commit(path, root=None):
    """The last commit that touched `path`, or "" when it is untracked."""
    if not path:
        return ""
    return _git("-C", root or _repo_root(path), "log", "-1", "--format=%H", "--", path)


def collect(spec, spec_path, root=None):
    """The provenance block a render records. Never raises: an absent git
    checkout yields empty commits rather than failing the render."""
    root = root or _repo_root(spec_path)
    declared = spec.get("provenance") or {}
    page = declared.get("page") or ""
    return {
        "spec": os.path.relpath(os.path.abspath(spec_path), root),
        "spec_commit": last_commit(os.path.relpath(os.path.abspath(spec_path), root), root),
        "page": page,
        "page_commit": last_commit(page, root) if page else "",
        "narration_source": declared.get("narration_source", ""),
        "pipeline_commit": _git("-C", root, "rev-parse", "HEAD"),
        "pipeline_dirty": bool(_git("-C", root, "status", "--porcelain", "--", PIPELINE_DIR)),
    }


def stale(report, root=None):
    """Reasons a rendered video no longer matches the tree, empty when fresh."""
    root = root or os.getcwd()
    prov = (report or {}).get("provenance") or {}
    reasons = []
    page, page_commit = prov.get("page"), prov.get("page_commit")
    if page and page_commit:
        now = last_commit(page, root)
        if now and now != page_commit:
            reasons.append(f"page {page} moved {page_commit[:11]} -> {now[:11]}")
    elif page:
        reasons.append(f"page {page} has no recorded commit")
    pipeline_commit = prov.get("pipeline_commit")
    if pipeline_commit:
        touched = _git("-C", root, "log", "--format=%h", f"{pipeline_commit}..HEAD", "--", PIPELINE_DIR)
        if touched:
            reasons.append("pipeline moved since render: " + ", ".join(touched.split()[:6]))
    else:
        reasons.append("no pipeline commit recorded")
    return reasons


def main(argv=None):
    import argparse
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("reports", nargs="+", help="qc.json files (or directories holding one)")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)
    root = _git("rev-parse", "--show-toplevel") or os.getcwd()
    rows = []
    for path in args.reports:
        qc = os.path.join(path, "qc.json") if os.path.isdir(path) else path
        try:
            report = json.load(open(qc, encoding="utf-8"))
        except (OSError, ValueError):
            rows.append({"report": qc, "stale": ["no qc.json"]})
            continue
        rows.append({"report": qc, "stale": stale(report, root)})
    if args.json:
        print(json.dumps(rows, ensure_ascii=False, indent=2))
    else:
        for row in rows:
            name = os.path.basename(os.path.dirname(row["report"])) or row["report"]
            print(f"{name}: " + ("fresh" if not row["stale"] else "; ".join(row["stale"])))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
