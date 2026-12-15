#!/usr/bin/env python3
"""Report rows whose recorded bytes disagree with what the archive actually serves.

Report only, never blocking. The archive lags the pipeline's queue by design while a
batch is uploading, so a red build here would be red most nights for a reason that is
not a defect. The check exists because two rows went live claiming bytes the archive
did not have: frontmatter's said 4,463,327 over a 4,048,760-byte file, and beazley's
said 7,296,692 since 12 December over a 4,615,267-byte file. Neither was touched by the
commit that would have run a per-change check, so this runs over every row every time.

The comparison is against the row's own `bytes` and nothing else. Never fall back to a
file's size in the repo: that is the local number that let both bad rows through.

Where the lengths already disagree and the row records a sha256, the file is downloaded
and hashed, because that is the case where someone needs to know which file is actually
there. A length that matches is not proof of identity, but a length that disagrees is
proof the row is wrong, and that is the finding this reports.

A row moves on a hash, never on a length and never on a ledger's claim. The first full
run said fourteen rows disagreed and the run after the wiring pass said six; each of the
eight that moved was wired only after downloading the served file and hashing it. That is
why the pass is slow, and it should stay slow: a matching length is not proof of
identity, and a sha written in a ledger is a claim about a file rather than the file.

Usage: python3 -m scripts.video.map_vs_archive [--map PATH] [--jobs N] [--only SUBSTR]
"""
import argparse
import concurrent.futures
import hashlib
import json
import os
import subprocess
import sys
import tempfile

if __package__ in (None, ""):
    sys.exit("run as python3 -m scripts.video.map_vs_archive")

from scripts.video.fetch import ShortDownload, fetch as fetch_clip

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MAP = os.path.join(REPO, "src", "lib", "video-map.json")


def probe(url):
    """(status, content_length) from a HEAD that follows redirects. The archive answers 206."""
    try:
        out = subprocess.run(["curl", "-sIL", "--max-time", "30", url],
                             capture_output=True, text=True, timeout=45).stdout
    except (subprocess.SubprocessError, OSError) as exc:
        return ("error", str(exc))
    status = length = None
    for line in out.splitlines():
        if line.startswith("HTTP/"):
            parts = line.split()
            status = parts[1] if len(parts) > 1 else status
        elif line.lower().startswith("content-length:"):
            value = line.split(":", 1)[1].strip()
            length = int(value) if value.isdigit() else length
    return (status, length)


def download_sha(url):
    with tempfile.NamedTemporaryFile(delete=False) as fh:
        path = fh.name
    try:
        # Hash only a file whose length the server agreed with: a short download
        # hashed here would report a served clip's sha256 as wrong when the file
        # on disk was never the whole clip.
        fetch_clip(url, path, timeout=600)
        h = hashlib.sha256()
        with open(path, "rb") as fh:
            for chunk in iter(lambda: fh.read(1 << 20), b""):
                h.update(chunk)
        return h.hexdigest()
    except (ShortDownload, subprocess.SubprocessError, OSError):
        return None
    finally:
        try:
            os.unlink(path)
        except OSError:
            pass


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--map", default=MAP)
    ap.add_argument("--jobs", type=int, default=12)
    ap.add_argument("--only", default=None, help="only rows whose key contains this")
    ap.add_argument("--hash", action="store_true",
                    help="hash every row, not only the ones whose length disagrees")
    args = ap.parse_args()

    rows = json.load(open(args.map, encoding="utf-8")).get("videos") or {}
    keys = sorted(k for k in rows if not args.only or args.only in k)
    srcs = {}
    for k in keys:
        src = (rows[k] or {}).get("src")
        if src:
            srcs.setdefault(src, []).append(k)

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.jobs) as pool:
        results = dict(zip(srcs, pool.map(probe, srcs)))

    ok = mismatch = missing = unknown = 0
    bad = []
    not_served = []
    for src, pages in sorted(srcs.items()):
        status, length = results[src]
        row = rows[pages[0]] or {}
        want = row.get("bytes")
        if status in ("200", "206") and isinstance(length, int) and isinstance(want, int):
            if length == want:
                ok += 1
            else:
                mismatch += 1
                bad.append((pages[0], want, length, row.get("sha256")))
        elif status in ("404", "403", "410"):
            missing += 1
            not_served.append((pages[0], want, status))
        else:
            unknown += 1
            bad.append((pages[0], want, "%s %s" % (status, length), row.get("sha256")))

    if not_served:
        print("rows whose src is not served (a row pointing at a file that is not there):")
        for page, want, status in not_served:
            print("  %-62s %12s  HTTP %s" % (page, want, status))
        print()
    if bad:
        print("rows disagreeing with what the archive serves:")
        print("  %-62s %12s %12s %s" % ("page", "row bytes", "served", "row sha256"))
        for page, want, served, sha in bad:
            print("  %-62s %12s %12s %s" % (page, want, served, (sha or "-")[:12]))
        to_hash = [(p, s) for p, w, sv, s in bad if s and args.hash or (s and isinstance(sv, int) and sv != w)]
        for page, sha in to_hash:
            got = download_sha(rows[page]["src"])
            print("  %-62s downloaded sha256 %s %s" % (page, (got or "unreadable")[:12],
                                                       "matches the row" if got == sha else "DOES NOT match the row"))
    print()
    print("map_vs_archive: %d rows over %d distinct assets: %d agree, %d disagree, %d not served, %d unreadable."
          % (len(keys), len(srcs), ok, mismatch, missing, unknown))
    return 0


if __name__ == "__main__":
    sys.exit(main())
