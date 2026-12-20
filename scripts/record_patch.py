#!/usr/bin/env python3
"""The patch ledger: which patches this tree has, keyed by the patch file's sha256.

A patch is recorded when it lands, in the same commit as the landing, so the ledger
cannot drift from the tree. Two directions are supported:

    python3 scripts/record_patch.py --patch FILE   record FILE (sha256 + subject)
    python3 scripts/record_patch.py --has SHA256   exit 0 when the tree has it
    python3 scripts/record_patch.py --list         print the ledger

The row is `<sha256>\t<subject>\t<date>`, appended to video/patch-ledger.tsv. The
subject comes from the patch's own Subject line when it has one, so the row says what
the patch was rather than what someone remembered it to be.

Why this exists: three times in one night a patch was sent without anyone knowing
whether it had already landed, and each round trip cost the same question. The tree
is the only ledger that cannot lie, and this file is how the tree answers.
"""
import argparse
import datetime
import hashlib
import re
import sys
from pathlib import Path

LEDGER = Path(__file__).resolve().parents[1] / "video" / "patch-ledger.tsv"
HEADER = "sha256\tsubject\trecorded\n"


def sha256_of(path):
    h = hashlib.sha256()
    with open(path, "rb") as handle:
        for chunk in iter(lambda: handle.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def subject_of(path):
    text = open(path, encoding="utf-8", errors="replace").read(4096)
    m = re.search(r"^Subject: \[PATCH[^\]]*\] (.*)$", text, re.M)
    if m:
        return m.group(1).strip()
    first = next((l.strip() for l in text.split("\n") if l.strip()), "")
    return first[:120]


def rows():
    if not LEDGER.exists():
        return []
    return [l for l in LEDGER.read_text(encoding="utf-8").split("\n") if l and not l.startswith("sha256\t")]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--patch")
    ap.add_argument("--has")
    ap.add_argument("--list", action="store_true")
    args = ap.parse_args()
    known = rows()
    if args.has:
        hit = [r for r in known if r.split("\t")[0] == args.has]
        if hit:
            print(f"recorded: {hit[0]}")
            return 0
        print("not recorded")
        return 1
    if args.list:
        print(HEADER.rstrip())
        for r in known:
            print(r)
        return 0
    if not args.patch:
        ap.error("one of --patch, --has or --list is required")
    digest = sha256_of(args.patch)
    if any(r.split("\t")[0] == digest for r in known):
        print(f"already recorded: {digest}")
        return 0
    line = "\t".join([digest, subject_of(args.patch).replace("\t", " "),
                      datetime.date.today().isoformat()])
    LEDGER.parent.mkdir(parents=True, exist_ok=True)
    if not LEDGER.exists():
        LEDGER.write_text(HEADER, encoding="utf-8")
    with open(LEDGER, "a", encoding="utf-8") as handle:
        handle.write(line + "\n")
    print(f"recorded: {line}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
