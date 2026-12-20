#!/usr/bin/env python3
"""Which scripts present themselves as gates, and what actually runs them.

The question this answers is the one a green run invites and never answers: for a
script that says it is a check, is anything running it? A gate nobody runs is not a
weaker gate, it is a promise with nothing behind it, and the difference is invisible
in every line the gate itself prints.

So this derives the table rather than describing it. For every script under scripts/
that presents itself as a check, a gate or a build failure, it records which of the
three push chains reaches it:

  in_content / in_build / in_deploy   reached from that npm script's body, following
                                      `npm run <name>` into other npm scripts, the
                                      import graph between scripts, and the commands a
                                      shell script runs. An import counts: a script the
                                      chain's own code imports runs as part of it.
  npm_scripts                         the npm scripts whose own body names the script
  says                                the first line of its own docstring or header

Tests are excluded on both sides. A test that imports a gate is testing it, not
running it in a chain, so it is not evidence that anything runs it.

The three npm chains are what a push runs locally and at deploy. .github/workflows is
not read here, so "no" means no npm chain reaches it, not that CI never does.

Run with --write to regenerate video/gate-reachability.tsv, and with --check (what
check:library runs) to fail when the committed table no longer matches the tree. A
register that answers this question and then rots is worse than no register: the point
of a row is that a reader can trust it without re-deriving it, and the one this
replaced had gone wrong in both directions at once.
"""
import ast
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TABLE = os.path.join(REPO, "video", "gate-reachability.tsv")
SUFFIXES = (".py", ".mjs", ".js", ".sh")
CHAINS = (("in_content", "content"), ("in_build", "build"), ("in_deploy", "deploy"))
PATH_RE = re.compile(r"(?:^|[\s'\"=(])(scripts/[\w./-]+\.(?:py|mjs|js|sh))")
NPM_RUN_RE = re.compile(r"(?:npm|pnpm)\s+run\s+(?:--silent\s+)?([\w:.-]+)")
MODULE_RE = re.compile(r"-m\s+(scripts(?:\.[\w-]+)+)")
GATE_NAME_RE = re.compile(r"^(check|audit|verify|gate|guard|premerge|prepush)([-_.]|$)")
GATE_WORDS = ("gate", "check", "fail", "refuse", "exits non-zero", "must not")


def collected():
    """Every script under scripts/, tests excluded, as repo-relative paths."""
    out = []
    for dirpath, dirnames, filenames in os.walk(os.path.join(REPO, "scripts")):
        dirnames[:] = sorted(d for d in dirnames if d != "__pycache__")
        for name in sorted(filenames):
            if not name.endswith(SUFFIXES):
                continue
            if name.startswith("test_") or ".test." in name or name.startswith("."):
                continue
            out.append(os.path.relpath(os.path.join(dirpath, name), REPO))
    return sorted(out)


def source(rel):
    with open(os.path.join(REPO, rel), encoding="utf-8", errors="replace") as handle:
        return handle.read()


def first_line(rel, text):
    """The line a script uses to describe itself: docstring, else first comment."""
    if rel.endswith(".py"):
        try:
            doc = ast.get_docstring(ast.parse(text))
        except SyntaxError:
            doc = None
        if doc:
            for line in doc.strip().splitlines():
                if line.strip():
                    return line.strip()
    for line in text.splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("#!"):
            continue
        for mark in ("//", "#", "/*", "*"):
            if stripped.startswith(mark):
                claim = stripped[len(mark):].strip().rstrip("*/").strip()
                if claim:
                    return claim
                break
        else:
            break
        continue
    return "(no header comment)"


def presents(rel, text):
    stem = os.path.basename(rel).split(".")[0]
    if GATE_NAME_RE.match(stem):
        return True
    claim = first_line(rel, text).lower()
    return any(word in claim for word in GATE_WORDS)


def chain_paths(root, npm):
    """Script paths a chain body names, following npm run into other npm scripts."""
    seen, paths, stack = set(), set(), [root]
    while stack:
        name = stack.pop()
        if name in seen or name not in npm:
            continue
        seen.add(name)
        body = npm[name]
        stack.extend(m.group(1) for m in NPM_RUN_RE.finditer(body))
        paths.update(m.group(1) for m in PATH_RE.finditer(body))
        # python3 -m scripts.video.check_posters reaches the file without naming a path
        paths.update(m.group(1).replace(".", "/") + ".py" for m in MODULE_RE.finditer(body))
    return paths


def edges(rel, text, by_stem):
    """Scripts this one imports, or (for a shell script) runs as a command."""
    out = set()
    if rel.endswith(".py"):
        for m in re.finditer(r"^\s*(?:from|import)\s+([A-Za-z_]\w*)", text, re.M):
            out.update(by_stem.get(m.group(1), ()))
    elif rel.endswith(".sh"):
        for line in text.splitlines():
            stripped = line.strip()
            if not stripped or stripped.startswith("#"):
                continue
            out.update(m.group(1) for m in PATH_RE.finditer(stripped))
    else:
        for m in re.finditer(r"""(?:from|require\(|import\()\s*['"]([^'"]+)['"]""", text):
            spec = m.group(1)
            if not spec.startswith("."):
                continue
            target = os.path.normpath(os.path.join(os.path.dirname(rel), spec))
            for suffix in ("", ".mjs", ".js", ".py"):
                if os.path.exists(os.path.join(REPO, target + suffix)):
                    out.add(target + suffix)
                    break
    return out


def closure(seeds, edge_map):
    seen, stack = set(), list(seeds)
    while stack:
        path = stack.pop()
        if path in seen:
            continue
        seen.add(path)
        stack.extend(edge_map.get(path, ()))
    return seen


def derive():
    scripts = collected()
    texts = {rel: source(rel) for rel in scripts}
    with open(os.path.join(REPO, "package.json"), encoding="utf-8") as handle:
        npm = json.load(handle)["scripts"]

    by_stem = {}
    for rel in scripts:
        by_stem.setdefault(os.path.basename(rel).split(".")[0], []).append(rel)
    edge_map = {rel: edges(rel, texts[rel], by_stem) for rel in scripts}

    reached = {}
    for column, root in CHAINS:
        reached[column] = closure(chain_paths(root, npm), edge_map)

    direct = {}
    for name, body in npm.items():
        for m in PATH_RE.finditer(body):
            direct.setdefault(m.group(1), set()).add(name)

    rows = []
    for rel in scripts:
        if not presents(rel, texts[rel]):
            continue
        rows.append([
            rel,
            "yes" if rel in reached["in_content"] else "no",
            "yes" if rel in reached["in_build"] else "no",
            "yes" if rel in reached["in_deploy"] else "no",
            ",".join(sorted(direct.get(rel, ()))) or "-",
            " ".join(first_line(rel, texts[rel]).split())[:110],
        ])
    return rows, len(scripts), reached


def render(rows, total, tip):
    unreached = sum(1 for r in rows if r[1] == r[2] == r[3] == "no")
    head = [
        "# Which scripts present themselves as checks, gates or build failures, and what runs them.",
        "# Derived, not written: python3 scripts/report_gate_reachability.py --write. check:library",
        "# runs --check, so a row that no longer matches the tree is a red build, not a stale claim.",
        "#",
        "# presents: the file name starts with check/audit/verify/gate/guard/premerge/prepush, or the",
        "#           first line of its docstring/header carries one of: " + ", ".join(GATE_WORDS) + ".",
        "# in_*:     reached from that npm script's body, following `npm run <name>` into other npm",
        "#           scripts, the import graph between scripts, and the commands a .sh runs. An import",
        "#           counts as reached. A dash under npm_scripts means nothing names it directly.",
        "# scope:    %d of %d scripts under scripts/ present themselves this way; %d of those have no"
        % (len(rows), total, unreached),
        "#           chain at all. test_* and *.test.* are excluded on both sides: a test that imports",
        "#           a gate is testing it, not running it. The three npm chains are read; the workflow",
        "#           file is not, so a \"no\" means no npm chain reaches it.",
        "# generated: %s from main %s (this line is not compared by --check)" % (
            __import__("datetime").date.today().isoformat(), tip),
        "script\tin_content\tin_build\tin_deploy\tnpm_scripts\tsays",
    ]
    body = ["\t".join(row) for row in rows]
    return "\n".join(head + body) + "\n"


def table_rows(text):
    lines = [line for line in text.splitlines() if line and not line.startswith("#")]
    return lines[1:] if lines else []


def main(argv):
    argv = list(argv)
    write = "--write" in argv
    tip = os.environ.get("GATE_REACHABILITY_TIP", "unknown")
    if tip == "unknown":
        import subprocess
        try:
            tip = subprocess.run(["git", "-C", REPO, "rev-parse", "--short=12", "HEAD"],
                                 capture_output=True, text=True, check=True).stdout.strip()
        except Exception:
            tip = "unknown"
    rows, total, reached = derive()
    text = render(rows, total, tip)
    if write:
        with open(TABLE, "w", encoding="utf-8") as handle:
            handle.write(text)
        print("gate-reachability: wrote %d row(s) of %d script(s) to %s"
              % (len(rows), total, os.path.relpath(TABLE, REPO)))
        return 0
    try:
        with open(TABLE, encoding="utf-8") as handle:
            committed = table_rows(handle.read())
    except FileNotFoundError:
        print("gate-reachability: %s is missing; run python3 scripts/report_gate_reachability.py --write"
              % os.path.relpath(TABLE, REPO))
        return 1
    wanted = ["\t".join(row) for row in rows]
    if committed == wanted:
        unreached = sum(1 for r in rows if r[1] == r[2] == r[3] == "no")
        print("gate-reachability: %d gate(s) of %d script(s), %d with no chain, table is current"
              % (len(rows), total, unreached))
        return 0
    only_now = [line for line in wanted if line not in committed]
    only_then = [line for line in committed if line not in wanted]
    print("gate-reachability: %s does not match the tree - %d row(s) to add, %d to change or drop"
          % (os.path.relpath(TABLE, REPO), len(only_now), len(only_then)))
    for line in only_now[:8]:
        print("  + " + line.split("\t")[0] + "  " + line.split("\t")[1:4].__str__())
    for line in only_then[:8]:
        print("  - " + line.split("\t")[0] + "  " + line.split("\t")[1:4].__str__())
    print("  regenerate with: python3 scripts/report_gate_reachability.py --write")
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
