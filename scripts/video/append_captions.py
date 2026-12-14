#!/usr/bin/env python3
"""Final caption files for the nineteen appended videos.

Two sources, each where it is the authority:

* the portion already in the picture. Its audio is byte-identical to the served
  cut (the append proofs carry the prefix md5s), so the served caption file's own
  timings still describe it exactly. Regenerating them from the delivered file
  only approximates: apportioning scene spans by narration length drifts a couple
  of seconds by the end of a lesson.
* the closing line, which has no cue at all. Its cue is cut from the closing
  segment's own audio: the first speech after the scene starts, to the end of the
  file, split into sentences at the pauses the recording actually has.

Every result is then run through qc_cues against the delivered duration, so a file
whose last cue falls short of the video is refused rather than shipped.
"""
import json, os, subprocess, sys, tempfile
REPO = os.environ.get("REPO", "/downloads/repo")
sys.path.insert(0, os.path.join(REPO, "scripts", "video"))
import captions as caps

def sec(t):
    h, m, s = t.split(":")
    return int(h) * 3600 + int(m) * 60 + float(s)

def stamp(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"

def parse(path):
    out = []
    for blk in open(path, encoding="utf-8").read().split("\n\n"):
        lines = [l for l in blk.strip().splitlines() if l]
        i = next((k for k, l in enumerate(lines) if "-->" in l), None)
        if i is None:
            continue
        a, b = [x.strip() for x in lines[i].split("-->")]
        out.append((sec(a), sec(b), " ".join(lines[i + 1:])))
    return out

def wav_of(path):
    fd, p = tempfile.mkstemp(suffix=".wav"); os.close(fd)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", path, "-ac", "1", "-ar", "48000", p], check=True)
    return p

def main():
    root = os.environ.get("APPENDS", "/downloads/appends")
    out_dir = os.environ.get("CAPTION_OUT", "/downloads/captions")
    os.makedirs(out_dir, exist_ok=True)
    vmap = json.load(open(os.path.join(REPO, "src/lib/video-map.json"), encoding="utf-8"))["videos"]
    by_asset = {}
    for page, row in vmap.items():
        by_asset[os.path.basename(row["src"])] = row
    problems = []
    for p in sorted(os.listdir(root)):
        if not p.endswith(".append.json"):
            continue
        flat = p[:-len(".append.json")]
        d = json.load(open(os.path.join(root, p), encoding="utf-8"))
        served_name = os.path.basename(d["video"])
        row = by_asset.get(served_name)
        if not row:
            problems.append(f"{flat}: no video-map row for {served_name}"); continue
        served_vtt = os.path.join(REPO, "static", row["captions"].lstrip("/"))
        if not os.path.exists(served_vtt):
            problems.append(f"{flat}: served caption file missing at {served_vtt}"); continue
        spec = json.load(open(os.path.join(root, "specs", flat + ".json"), encoding="utf-8"))
        closing = [s for s in spec["scenes"] if s.get("template") == "closing"]
        if not closing:
            problems.append(f"{flat}: no closing scene in the spec"); continue
        text = (closing[0].get("narration") or "").strip()

        cues = [c for c in parse(served_vtt) if c[0] < d["old_duration"] - 0.05]
        # the closing segment's own speech
        wav = wav_of(os.path.join(root, flat + ".mp4"))
        try:
            pauses = [(a, b) for a, b in caps.detect_silences(wav) if b > d["old_duration"]]
        finally:
            os.unlink(wav)
        start = d["old_duration"]
        lead = [(a, b) for a, b in pauses if a <= start + 1.6 and b >= start]
        if lead:
            start = max(start, lead[0][1] - 0.35)
        tail = [(a, b) for a, b in pauses if a >= start]
        new = caps.build_cues([(start, d["new_duration"], text)], tail) if text else []
        cues.extend(new)
        out = os.path.join(out_dir, flat + ".ar.vtt")
        open(out, "w", encoding="utf-8").write(caps.to_vtt(cues))
        found = caps.qc_cues(cues, d["new_duration"])
        last = max(b for _, b, _ in cues)
        print(f"{flat}: served {len(cues)-len(new)} + closing {len(new)} = {len(cues)} cues, "
              f"last {last:.3f} of {d['new_duration']:.3f}, {'pass' if not found else 'FAIL'}")
        for f in found[:4]:
            print("   !", f)
        if found:
            problems.append(flat)
    print("PROBLEMS:", problems)

if __name__ == "__main__":
    main()
