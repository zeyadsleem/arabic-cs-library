# Line fixture

A three-item queue that proves the batch path in `scripts/video/line.py` without
touching a lesson, a spec in `video/specs/`, or any source material.

* `spec-a.json`, `spec-b.json` — two short lessons written for this fixture: a
  title card, one body card and a closing card each. They pass all six gates.
* `spec-broken.json` — deliberately defective: the text carries a backtick, which
  the text gate refuses. It is the failure case, and it must fail on its own
  without disturbing the items around it.
Each row's `page` is where the film is targeted; an optional `key` is the durable
job identity (one book division is one job), and the record and the duplicate
check use the key. Without a key, the page is the key.

* `queue.json` — five rows for three pages: the two good ones, the broken one, a
  second row for `fixture/line-a` (a duplicate that must not become a second
  video), and a real library spec with no rights review (which the line must
  refuse rather than build).
* `rights.tsv` — the book-level rights table the queue falls back to.
* `make_clips.py` — writes the synthetic narration. It is a steady tone after a
  short lead of silence, not speech, one file per scene named after the scene id.
  The point is to run the audio, caption and mux stages without a TTS key.

Nothing here is a lesson, nothing is published, and the closing cards point at
`https://example.invalid/` so the reachability gate treats the link as off-site
and does not call the live site.

    python3 scripts/video/fixtures/line/make_clips.py /tmp/line/audio
    python3 scripts/video/line.py --queue scripts/video/fixtures/line/queue.json \
        --rights scripts/video/fixtures/line/rights.tsv \
        --out-root /tmp/line/out --state-dir /tmp/line/state --limit 2
