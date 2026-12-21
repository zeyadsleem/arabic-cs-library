#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The stream half of the film stamp: the hashes, the settings strings, and the reader.

Why this exists. A rebuild with the same narration and the same encoder settings produces
the same bytes - measured on the same input twice, md5 equal, including the raise pass.
That determinism is what lets a card-only repair claim it did not touch the audio. It is
also what makes a silent change possible: change the bitrate or the loudness target and
every film rebuilt afterwards carries different audio, and no gate can notice, because a
film is only ever compared to itself. So the film carries the hash of its own audio
stream, taken from the delivered file, plus the settings that produced it.

The picture is the same story one level up: the card is the input and the picture is the
output, so a change to crf, preset or the keyframe interval moves every picture rebuilt
afterwards while the card hash stays identical. The film carries that hash too.

Every test here builds a real one-second film and reads the real container. A stamp test
that never opens an mp4 proves nothing about mp4.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import assemble  # noqa: E402
import build  # noqa: E402
import check_film_stamp  # noqa: E402

SECONDS = 1.2


def ff(cmd):
    res = subprocess.run(cmd, capture_output=True)
    if res.returncode != 0:
        raise AssertionError("ffmpeg failed: %s\n%s"
                             % (" ".join(cmd), res.stderr.decode("utf-8", "replace")[-800:]))
    return res


class StampAudio(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dir = tempfile.mkdtemp(prefix="stamp-audio-")
        cls.seg = os.path.join(cls.dir, "seg.mp4")
        ff(["ffmpeg", "-y", "-v", "error", "-f", "lavfi",
            "-i", "color=c=0xefe7d8:s=320x180:d=%s:r=30" % SECONDS,
            "-c:v", "libx264", "-pix_fmt", "yuv420p", cls.seg])
        cls.wav = os.path.join(cls.dir, "a.wav")
        ff(["ffmpeg", "-y", "-v", "error", "-f", "lavfi",
            "-i", "sine=frequency=440:duration=%s:sample_rate=48000" % SECONDS,
            "-c:a", "pcm_s16le", cls.wav])
        # A spec whose closing card is what the film's stamp will name, so the reader has
        # something to agree with and a disagreement can only come from the audio.
        cls.spec = os.path.join(cls.dir, "spec.json")
        with open(cls.spec, "w", encoding="utf-8") as fh:
            json.dump({"scenes": [{"template": "closing", "url": "/book/x/index/",
                                   "head": "x"}]}, fh)
        cls.comment = build.card_stamp(json.load(open(cls.spec, encoding="utf-8")),
                                       cls.spec)["comment"]

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.dir, ignore_errors=True)

    def mux(self, name, kbps=96, true_peak=-2.0):
        out = os.path.join(self.dir, name)
        if os.path.exists(out):
            os.remove(out)
        assemble.concat_and_mux([self.seg], self.wav, out, self.dir, SECONDS,
                                audio_kbps=kbps, true_peak=true_peak,
                                metadata={"comment": self.comment})
        return out

    def stamped(self, name, kbps=96, true_peak=-2.0):
        film = self.mux(name, kbps, true_peak)
        assemble.stamp_delivered(film, self.comment, audio_kbps=kbps, true_peak=true_peak)
        return film

    def test_stamp_names_the_hash_of_the_delivered_stream(self):
        film = self.stamped("one.mp4")
        stamp = check_film_stamp.parse_stamp(check_film_stamp.tags_of(film)["comment"])
        self.assertIsNotNone(stamp, "the completed stamp does not parse back")
        self.assertEqual(stamp["audio"], assemble.audio_stream_sha256(film),
                         "the stamp's audio hash is not the hash of the stream it ships")
        self.assertEqual(stamp["enc"], "aac96k/48k/I-16/TP-2/LRA11/lim2")
        self.assertEqual(stamp["card"], self.comment.split("card=")[1].split()[0])

    def test_the_copy_that_stamps_leaves_the_audio_alone(self):
        film = self.mux("two.mp4")
        before = assemble.audio_stream_sha256(film)
        assemble.stamp_delivered(film, self.comment)
        self.assertEqual(before, assemble.audio_stream_sha256(film),
                         "stamping re-encoded the audio, so the hash describes a file "
                         "that no longer exists")

    def test_two_muxes_of_one_input_carry_the_same_audio(self):
        a = assemble.audio_stream_sha256(self.mux("a.mp4"))
        b = assemble.audio_stream_sha256(self.mux("b.mp4"))
        self.assertEqual(a, b, "the mux is not deterministic, so no audio hash can mean "
                               "anything across builds")

    def test_the_settings_string_follows_the_arguments(self):
        self.assertIn("aac64k", assemble.mux_audio_settings(64, -1.5))
        self.assertIn("TP-1.5", assemble.mux_audio_settings(64, -1.5))
        film = self.stamped("quiet.mp4", kbps=64, true_peak=-1.5)
        stamp = check_film_stamp.parse_stamp(check_film_stamp.tags_of(film)["comment"])
        self.assertEqual(stamp["enc"], "aac64k/48k/I-16/TP-1.5/LRA11/lim2",
                         "the stamp does not record the settings the mux actually used")

    def read(self, film):
        res = subprocess.run([sys.executable, os.path.join(HERE, "check_film_stamp.py"),
                              "--film", film, "--spec", self.spec],
                             capture_output=True, text=True)
        return res.returncode, res.stdout

    def test_reader_passes_a_film_whose_audio_is_its_own(self):
        code, out = self.read(self.stamped("ok.mp4"))
        self.assertEqual(code, 0, out)
        self.assertIn("audio ok", out)

    def test_reader_flags_audio_that_moved_under_an_unchanged_card(self):
        film = self.stamped("moved.mp4")
        # Same picture, same stamp, same card - only the audio is re-encoded at another
        # bitrate. This is the silent change the field exists to catch, and a reader that
        # passes it is a reader that compares nothing.
        moved = os.path.join(self.dir, "moved-32k.mp4")
        ff(["ffmpeg", "-y", "-v", "error", "-i", film, "-map", "0:v", "-c", "copy",
            "-map", "0:a", "-c:a", "aac", "-b:a", "32k", "-ar", "48000",
            "-metadata", "comment=%s" % check_film_stamp.tags_of(film)["comment"], moved])
        code, out = self.read(moved)
        self.assertEqual(code, 1, "a film whose audio moved was passed:\n" + out)
        self.assertIn("audio differs", out)
        self.assertIn("FAIL audio:", out)
        self.assertIn("card ok", out)

    def test_stamp_names_the_hash_of_the_delivered_picture(self):
        film = self.stamped("pic.mp4")
        stamp = check_film_stamp.parse_stamp(check_film_stamp.tags_of(film)["comment"])
        self.assertEqual(stamp["video"], assemble.video_stream_sha256(film),
                         "the stamp's picture hash is not the hash of the stream it ships")
        self.assertEqual(stamp["venc"],
                         "h264veryfast/crf18/yuv420p/30fps/"
                         "keyint=250:min-keyint=25:scenecut=40")

    def test_the_copy_that_stamps_leaves_the_picture_alone(self):
        film = self.mux("pic-two.mp4")
        before = assemble.video_stream_sha256(film)
        assemble.stamp_delivered(film, self.comment)
        self.assertEqual(before, assemble.video_stream_sha256(film),
                         "stamping re-encoded the picture")

    def test_the_picture_settings_string_follows_the_arguments(self):
        self.assertIn("crf23", assemble.mux_video_settings(crf=23))

    def test_reader_flags_a_picture_that_moved_under_an_unchanged_card(self):
        film = self.stamped("pic-ok.mp4")
        # A second segment encoded at a different crf: same card, same narration, same
        # audio bytes, different picture. Nothing but the picture hash can see it.
        other = os.path.join(self.dir, "seg-40.mp4")
        ff(["ffmpeg", "-y", "-v", "error", "-f", "lavfi",
            "-i", "color=c=0xefe7d8:s=320x180:d=%s:r=30" % SECONDS,
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "40",
            "-pix_fmt", "yuv420p", other])
        moved = os.path.join(self.dir, "pic-moved.mp4")
        assemble.concat_and_mux([other], self.wav, moved, self.dir, SECONDS,
                                metadata={"comment": check_film_stamp.tags_of(film)["comment"]})
        code, out = self.read(moved)
        self.assertEqual(code, 1, "a film whose picture moved was passed:\n" + out)
        self.assertIn("video: film carries", out)
        self.assertIn("audio ok", out)

    def test_reader_says_uncompared_when_the_stamp_predates_the_field(self):
        film = self.mux("old.mp4")
        code, out = self.read(film)
        self.assertEqual(code, 0, out)
        self.assertIn("audio uncompared", out)


if __name__ == "__main__":
    unittest.main()


# The runner may have no ffmpeg; say so with a count rather than failing or vanishing.
from deps_guard import guard as _guard
_guard(__name__, ["ffmpeg"], globals())
