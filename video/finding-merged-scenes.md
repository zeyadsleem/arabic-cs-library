# Finding a merged scene in a delivered clip

A scene list has to come from the clip, not from the script that built it. This is the
method and the code that read the clip's own frames, written so the same pass can run
across the archive without anyone eyeballing frames one at a time. The code is
`scripts/video/find_merged_scenes.py`; it is read-only and prints a report.

    python3 scripts/video/find_merged_scenes.py clip.mp4 [clip.mp4 ...]

## The cut test

Decode the clip at 10 fps into 192x108 grayscale and difference consecutive frames. Keep
two series: the mean move over the whole frame, and the mean move over the title band,
which is rows 0 to 48 of 108, the top 45 percent, where the header line, the kicker and
the title sit. The gate is the larger of the two. A frame pair where the gate reaches 0.9
is a candidate; candidates closer than 0.6 s are one candidate; candidates within 1 s of
either end are dropped; and a candidate counts as a cut only if the title band itself
moves at least 1.0 inside it. That last test is what keeps a reveal out of the scene list:
when items or code arrive, the lower band moves and the title holds still.

A whole-frame threshold alone is not enough, and this archive has the two cases that show
it. Lecture-03's cut from the title card to the while-loop card at 16.9 s moves the whole
frame only 0.88 while the title band moves 1.95, and lecture-15's cut at 12.5 s moves the
whole frame 0.82 against a title band of 1.85. Both sit under a 0.9 whole-frame gate, and
in both the title card was silently given the next card's seconds. Taking the max of the
two series reads both without loosening anything else.

## Fades, and where to sample inside a long scene

A cut is one or two frames of large change; a crossfade is a sustained small one. So the
script also reports every run where the gate stays between 0.12 and 0.90 for at least
0.6 s at 5 fps, and says whether the run straddles an accepted boundary. A run at a
boundary is the fade that delivered the cut. A run inside a scene is a moment where
something happened that the gate did not call a cut, and there are two possible reasons:
a reveal, or two cards merged. The numbers cannot tell those apart, because both are a
ramp. So every scene that runs at least 1.6 times the clip's median scene length gets a
frame sampled at a quarter, a half and three quarters of the way in, and those three
frames are read against the card list. The same card at all three is one scene. Two
different cards is a merge, and the fade run says where the boundary goes.

Lecture-17 is the case that makes this concrete, and it is also the case where a hand
reading went wrong. Its title card crossfades into the first section card over 8.3 to
8.9 s, moving the whole frame 1.14 at the peak and the title band 1.53, because both
cards print a large title in the same band. At 11.4 s the same section card's items and
code arrive, which moves the lower band and hardly moves the title band. A reading that
took 11.1 s as the boundary put the boundary on the reveal and gave the title card
8.4 s of another card's time; the gate above finds 8.4 s on its own. When a clip has both
a fade and a reveal inside one scene, sample before writing the duration.

## What it costs, and what a duration prefilter would miss

Measured on this book: 3.48 to 4.43 MB and 122 to 172 s of video per clip, and about 5 s
of decode for the 10 fps pass. Across 336 clips that is roughly 1.2 GB and half an hour
of CPU, which is cheap enough that the pass does not need a prefilter. ffmpeg can read
the archive URL directly (`ffmpeg -i https://archive.org/download/...`), so nothing has to
be written to disk.

A duration-outlier prefilter, where a merged scene runs about twice its neighbours, does
catch the two cases where the gate dropped a boundary between two long cards: lecture-03's
first scene came out 31.6 s against neighbours of 14.5 to 18.2, and lecture-15's came out
28.5 s against 12.6 to 20.7. It misses both cases where a short card was absorbed into a
scene of ordinary length: lecture-17's merged first scene would run 11.1 s against a
median of 11.0, and lecture-21's ran 13.3 s against a median of 14.1. It would also miss
a merge of two short cards, such as a 2.2 s title card into a 3 s card. So the prefilter
is a fair way to cut the download bill, but it is not a detector, and the fade pass costs
the same decode as the gate, so it saves nothing on CPU.
