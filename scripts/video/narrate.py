# -*- coding: utf-8 -*-
"""Narration for one spec: the words out, the clips back in.

    python3 scripts/video/narrate.py --spec video/specs/sicp/1-1-elements.json \
        --out /tmp/vo/sicp-1-1 --engine gemini
    python3 scripts/video/narrate.py --spec ... --out ... --check

The pipeline never invents narration. Each scene in the spec carries its text;
this turns that text into one clip per scene, and refuses to hand a build a
set of clips that does not line up with the spec.

Two engines:

  gemini   Calls Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`) through the
           Gemini API and writes one 24 kHz mono WAV per scene. Needs
           GEMINI_API_KEY (or GOOGLE_API_KEY) in the environment; the voice
           and the register come from the spec's `voice` block.
  staged   Writes the per-scene text files and the manifest, and leaves the
           clips to whoever has the key. `--check` then verifies what came back.

Either way the output directory holds, per scene, `<scene id>.txt` (the exact
text to read) and `<scene id>.wav` (the clip), plus `narration.json` with the
manifest: word counts, estimated and real durations, the model, the voice.
"""

from __future__ import annotations

import argparse
import base64
import hashlib
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request

DEFAULT_MODEL = "gemini-3.8-flash-tts"
API_ROOT = "https://generativelanguage.googleapis.com/v1beta"
# Achird reads Arabic at about 1.55 words a second: the ten clips of the pilot
# lesson were 473 words in 303.8s, and the mooc and pgexercises lessons came in
# 10-12% longer than a 1.70 estimate predicted. Estimates only stage work and
# sanity-check a clip, they never time the picture, so a close number is enough.
WORDS_PER_SECOND = 1.55
AUDIO_USD_PER_SECOND = 0.000225   # $9.00 / 1M audio tokens at 25 tokens per second
TEXT_USD_PER_MTOKEN = 0.50        # through 2026-12-31; doubles on 2027-01-01


def sha256(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def duration(path):
    res = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", path], capture_output=True, text=True)
    try:
        return float(res.stdout.strip())
    except ValueError:
        return 0.0


def audio_format(path):
    res = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                          "stream=sample_rate,channels,codec_name", "-of",
                          "json", path], capture_output=True, text=True)
    try:
        stream = json.loads(res.stdout)["streams"][0]
    except (ValueError, KeyError, IndexError):
        return {}
    return stream


def plan(spec):
    """One row per scene that has narration, in scene order."""
    rows = []
    for scene in spec["scenes"]:
        text = (scene.get("narration") or "").strip()
        if not text:
            continue
        words = len(text.split())
        rows.append({
            "id": scene["id"],
            "template": scene.get("template"),
            "text": text,
            "chars": len(text),
            "words": words,
            "text_sha256": sha256(text),
            "est_seconds": round(words / WORDS_PER_SECOND, 1),
        })
    return rows


def synth_gemini(row, out_path, model, voice, style, key, timeout=180):
    """One scene -> one WAV, through the Gemini interactions endpoint.

    Unary requests come back as a complete WAV (24 kHz mono 16-bit), so the
    decoded bytes are written straight to disk with no container work.
    """
    body = {
        "model": model,
        "input": [{
            "type": "user_input",
            "content": [{
                "type": "text",
                "text": row["text"],
                "annotations": ([{"type": "speech_metadata", "style": style}]
                                if style else []),
            }],
        }],
        "response_format": {"type": "audio"},
        "generation_config": {"speech_config": [{"voice": voice}]},
    }
    req = urllib.request.Request(
        f"{API_ROOT}/interactions",
        data=json.dumps(body).encode("utf-8"),
        headers={"Content-Type": "application/json", "x-goog-api-key": key},
        method="POST")
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    data = None
    for step in payload.get("steps") or []:
        for part in step.get("content") or []:
            if part.get("data"):
                data = part["data"]
                break
        if data:
            break
    if not data:
        data = (payload.get("output_audio") or {}).get("data")
    if not data:
        raise SystemExit(f"{row['id']}: no audio in the response: "
                         f"{json.dumps(payload)[:400]}")
    with open(out_path, "wb") as fh:
        fh.write(base64.b64decode(data))
    return out_path


def check_clips(spec, out_dir, rows, strict=True):
    """Clips must be one per scene, named for the scene, and audible."""
    problems, report = [], []
    for row in rows:
        path = os.path.join(out_dir, f"{row['id']}.wav")
        if not os.path.exists(path):
            problems.append(f"{row['id']}: no clip at {path}")
            continue
        fmt = audio_format(path)
        seconds = duration(path)
        report.append({"id": row["id"], "seconds": round(seconds, 2),
                       "est_seconds": row["est_seconds"],
                       "sample_rate": fmt.get("sample_rate"),
                       "channels": fmt.get("channels")})
        if seconds <= 0.2:
            problems.append(f"{row['id']}: clip is {seconds:.2f}s")
        if fmt.get("channels") not in (1, "1"):
            problems.append(f"{row['id']}: {fmt.get('channels')} channels, narration is mono")
        # A clip that is far off its estimate usually means the wrong text was
        # read; a wide band, because speaking rate varies by scene.
        if row["est_seconds"] > 5 and not (0.6 * row["est_seconds"] <= seconds
                                           <= 1.8 * row["est_seconds"]):
            problems.append(f"{row['id']}: {seconds:.1f}s against an estimate of "
                            f"{row['est_seconds']:.1f}s, check the text")
    staged = {os.path.splitext(f)[0] for f in os.listdir(out_dir)
              if f.lower().endswith((".wav", ".mp3", ".m4a"))}
    extra = sorted(staged - {row["id"] for row in rows})
    if extra:
        problems.append("clips that match no scene: " + ", ".join(extra))
    if problems and strict:
        raise SystemExit("narration does not line up with the spec:\n  "
                         + "\n  ".join(problems))
    return problems, report


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--spec", required=True)
    ap.add_argument("--out", required=True, help="directory for the text files and clips")
    ap.add_argument("--engine", choices=("gemini", "staged"), default="staged")
    ap.add_argument("--model", default=DEFAULT_MODEL)
    ap.add_argument("--voice", help="overrides the spec's voice.name")
    ap.add_argument("--style", help="overrides the spec's voice.register")
    ap.add_argument("--check", action="store_true",
                    help="verify the clips already in --out and write the manifest")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)

    spec = json.load(open(args.spec, encoding="utf-8"))
    rows = plan(spec)
    if not rows:
        raise SystemExit(f"{args.spec} has no narration text")
    os.makedirs(args.out, exist_ok=True)

    voice_cfg = spec.get("voice") or {}
    voice = args.voice or voice_cfg.get("name") or "Achird"
    style = args.style or voice_cfg.get("register") or ""
    key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")

    for row in rows:
        with open(os.path.join(args.out, f"{row['id']}.txt"), "w", encoding="utf-8") as fh:
            fh.write(row["text"] + "\n")

    made, failures = 0, []
    if args.engine == "gemini" and not args.check:
        if not key:
            raise SystemExit(
                "GEMINI_API_KEY is not set, so nothing was synthesised.\n"
                f"The text for {len(rows)} scenes is in {args.out} as <scene id>.txt.\n"
                f"Model {args.model}, voice {voice}. Either set the key and re-run,\n"
                "or have the clips made elsewhere and run --check.")
        for row in rows:
            path = os.path.join(args.out, f"{row['id']}.wav")
            if os.path.exists(path) and duration(path) > 0.2:
                continue        # resumable: a re-run only pays for what is missing
            started = time.time()
            for attempt in (1, 2):
                try:
                    synth_gemini(row, path, args.model, voice, style, key)
                    break
                except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError) as exc:
                    code = getattr(exc, "code", None)
                    if attempt == 2 or (code and code not in (429, 500, 502, 503, 504)):
                        failures.append(f"{row['id']}: {exc}")
                        break
                    time.sleep(4 * attempt)
            if os.path.exists(path):
                made += 1
                print(f"  {row['id']}: {duration(path):.1f}s "
                      f"({time.time() - started:.1f}s of API)", flush=True)

    pending = []
    if args.engine == "staged" and not args.check:
        # Staging is not a failure: the text is the deliverable, the clips are
        # someone else's step. Say what is still missing, exit zero.
        problems, clips = [], []
        pending = [row["id"] for row in rows
                   if not os.path.exists(os.path.join(args.out, f"{row['id']}.wav"))]
    else:
        problems, clips = check_clips(spec, args.out, rows, strict=not failures)
        if failures:
            problems = failures + problems

    total = sum(c["seconds"] for c in clips)
    est = sum(row["est_seconds"] for row in rows)
    manifest = {
        "spec": args.spec,
        "spec_id": spec.get("id"),
        "engine": args.engine,
        "model": args.model if args.engine == "gemini" else None,
        "voice": voice,
        "style": style,
        "clips": clips,
        "scenes": [{k: row[k] for k in ("id", "chars", "words", "est_seconds", "text_sha256")}
                   for row in rows],
        "total_seconds": round(total, 2),
        "estimated_seconds": round(est, 1),
        "synthesised_this_run": made,
        "cost_usd_estimate": {
            "audio": round(total * AUDIO_USD_PER_SECOND, 4),
            "text": round(sum(r["chars"] for r in rows) / 4 / 1e6 * TEXT_USD_PER_MTOKEN, 5),
            "note": "output audio at $9.00 per 1M tokens, 25 tokens per second of audio, "
                    "through 2026-12-31; doubles 2027-01-01",
        },
        "pending": pending,
        "problems": problems,
    }
    with open(os.path.join(args.out, "narration.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=2)

    if args.json:
        print(json.dumps(manifest, ensure_ascii=False, indent=2))
    else:
        print(f"{spec.get('id')}: {len(rows)} scenes, {sum(r['words'] for r in rows)} words, "
              f"{total:.1f}s of narration (estimated {est:.1f}s)"
              + ("" if clips else " - no clips yet"))
        print(f"  voice {voice}, model {args.model if args.engine == 'gemini' else '(staged)'}, "
              f"~${manifest['cost_usd_estimate']['audio']:.3f} of TTS audio")
        for clip in clips:
            print(f"  {clip['id']}: {clip['seconds']:.1f}s "
                  f"(est {clip['est_seconds']:.1f}s, {clip['sample_rate']} Hz, "
                  f"{clip['channels']} ch)")
        if pending:
            print(f"  waiting on {len(pending)} clips: {', '.join(pending)}")
        for problem in problems:
            print("  -", problem)
        print(f"  manifest: {os.path.join(args.out, 'narration.json')}")
    return 0 if not problems else 1


if __name__ == "__main__":
    sys.exit(main())
