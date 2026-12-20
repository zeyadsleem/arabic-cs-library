"""Every authored reveal has to finish inside its own scene, and hold before the cut.

A card's reveal is timed from the narration, so on most scenes the number lives in the
clip rather than the spec and this check cannot see it. Where the spec does carry both
a reveal and a duration, the reveal has to leave the card finished and on screen: a
reveal at or past the end means the second state never appears at all, and a reveal
within a second of the end means the card reveals and cuts in the same breath.

Two real faults found it: mit-6100l lectures 20 and 21, whose reveals were 2.3 s and
3.8 s past the end of their opening scenes, so the card's second state never appeared
in either film. The poster sampled before the reveal was the only visible symptom.

Limit, stated so nobody reads a pass as coverage: scenes whose reveal_at is 'auto' are
counted separately and are not checked here. Their reveal exists only once the clip
does, and the build's own poster and reveal checks are what cover them.
"""
import glob
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HOLD = 1.0


def main(argv=None):
    specs = sorted(glob.glob(os.path.join(REPO, "video", "specs", "**", "*.json"), recursive=True))
    checked = auto = 0
    findings = []
    for path in specs:
        try:
            doc = json.load(open(path, encoding="utf-8"))
        except Exception as exc:
            findings.append((path, 0, "unreadable spec: %s" % exc))
            continue
        for i, scene in enumerate(doc.get("scenes") or [], 1):
            rev = scene.get("reveal_at")
            dur = scene.get("duration")
            if rev in (None, "auto"):
                auto += 1
                continue
            if not isinstance(rev, (int, float)) or not isinstance(dur, (int, float)) or dur <= 0:
                continue
            checked += 1
            if rev >= dur:
                findings.append((path, i, "reveal %.1f s is at or past the end of a %.1f s scene, "
                                          "so the card's second state never appears" % (rev, dur)))
            elif rev > dur - HOLD:
                findings.append((path, i, "reveal %.1f s leaves %.1f s of a %.1f s scene: the card "
                                          "reveals and cuts in the same breath" % (rev, dur - rev, dur)))
    for path, scene, why in findings:
        rel = os.path.relpath(path, REPO)
        print("  %s scene %d: %s" % (rel, scene, why))
    print("check_reveal_hold: %d scene(s) checked, %d with an authored reveal left to the clip, "
          "%d finding(s)" % (checked, auto, len(findings)))
    return 1 if findings else 0


if __name__ == "__main__":
    sys.exit(main())
