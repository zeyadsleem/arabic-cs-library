"""Fetch a served clip, and prove the bytes on disk are the whole file.

The failure this exists to stop: a download comes down short, and the tool
behind it reads the short file and reports a property of the artefact. A
truncated mp4 makes replace_closing.py say "could not find the pause before the
closing line", which is a statement about the video and is false. A partial file
hashed by map_vs_archive says a served clip's sha256 does not match the map,
which is a statement about the clip and is false. The tool was right to refuse
both times; the diagnosis was wrong because nothing compared the bytes on disk
against what the server said it was sending.

So: ask the server how big the file is, download to a .part beside the target,
and only move it into place when the size on disk equals the size the server
declared. A disagreement deletes the file and fetches again; a second
disagreement raises ShortDownload, naming the short file, its size and the
declared size. No caller ever gets to open a file whose length was not checked.

Usage:

    from scripts.video.fetch import fetch, FetchError
    try:
        fetch(url, path)
    except FetchError as exc:          # one class: refused, short, or unreadable
        return "download failed", {"why": str(exc)}
"""

import os
import subprocess

MIN_BYTES = 100000
ATTEMPTS = 2


class FetchError(RuntimeError):
    """The film could not be got, for any reason fetch() has.

    Every way fetch() can fail to produce the file is one of these, so a caller
    catches FetchError once instead of listing the children it has happened to
    meet. That listing is how an outage became a verdict: an archive 404 arrives
    as BadStatus, and a gate whose handler named ShortDownload, KeyError and
    OSError let it out as an uncaught exception, exit 1, which the chain reads as
    "a poster at or after its reveal". A class hierarchy cannot be missing a
    member the way a tuple of what we have seen so far can.
    """

    def __init__(self, message, url=None):
        self.url = url
        super().__init__(message)


class BadStatus(FetchError):
    """The server did not offer the file at all, so there is nothing to measure."""

    def __init__(self, url, status):
        self.status = status
        super().__init__("server answered %s for %s" % (status, url), url)


class ShortDownload(FetchError):
    """The file on disk is not the file the server said it would send."""

    def __init__(self, url, path, expected, got):
        self.path = path
        self.expected = expected
        self.got = got
        super().__init__(
            "short download: %s is %d bytes on disk, the server declared %d (%s)"
            % (path, got, expected, url), url
        )


def expected_size(head_output):
    """Total size the server declared in a HEAD/GET header block, or None.

    Reads the last header block, since curl -L prints one per redirect hop. A
    body-bearing response declares Content-Length. A ranged response (archive.org
    answers HEAD with 206) declares the *part* in Content-Length and the total in
    Content-Range, so Content-Range wins when it is there: taking the part for
    the total would make every ranged fetch look complete.
    """
    blocks = []
    current = {}
    for line in (head_output or "").splitlines():
        if line.startswith("HTTP/"):
            if current:
                blocks.append(current)
            current = {}
        elif ":" in line:
            name, _, value = line.partition(":")
            current.setdefault(name.strip().lower(), value.strip())
    if current:
        blocks.append(current)
    if not blocks:
        return None
    headers = blocks[-1]
    ranged = headers.get("content-range", "")
    if "/" in ranged:
        total = ranged.rsplit("/", 1)[1].strip()
        if total.isdigit():
            return int(total)
    length = headers.get("content-length", "")
    if length.isdigit():
        return int(length)
    return None


def probe(url, timeout=45):
    """(status, declared size) from a HEAD that follows redirects."""
    try:
        out = subprocess.run(
            ["curl", "-sIL", "--max-time", "30", url],
            capture_output=True, text=True, timeout=timeout,
        ).stdout
    except (subprocess.SubprocessError, OSError):
        return (None, None)
    status = None
    for line in out.splitlines():
        if line.startswith("HTTP/"):
            parts = line.split()
            status = parts[1] if len(parts) > 1 else status
    return (status, expected_size(out))


def _download(url, path, timeout):
    if os.path.exists(path):
        os.unlink(path)
    try:
        subprocess.run(
            ["curl", "-fsSL", "--retry", "2", "--retry-all-errors",
             "--max-time", str(timeout), "-o", path, url],
            capture_output=True, timeout=timeout + 60,
        )
    except (subprocess.SubprocessError, OSError):
        return False
    return os.path.exists(path)


def fetch(url, path, attempts=ATTEMPTS, timeout=600, min_bytes=MIN_BYTES):
    """Download url to path, or raise FetchError naming why it could not.

    A filesystem that refuses the write is the same answer to the caller as a
    server that refuses the file - "I could not get the film" - so it arrives as
    the same class rather than as an OSError the caller has to know about.
    """
    try:
        return _fetch(url, path, attempts=attempts, timeout=timeout, min_bytes=min_bytes)
    except FetchError:
        raise
    except OSError as exc:
        raise FetchError("could not fetch %s to %s: %s" % (url, path, exc), url) from exc


def _fetch(url, path, attempts=ATTEMPTS, timeout=600, min_bytes=MIN_BYTES):
    """Download url to path, and refuse a file shorter than the server declared.

    Returns (path, expected) where expected is the declared size, or None when
    the server declared none. Raises ShortDownload when the size on disk does not
    match the declared size on the last attempt. The target path is only written
    when the size checks out, so a caller that catches the error never finds a
    half file sitting where a whole one should be.
    """
    status, expected = probe(url)
    if status and status.isdigit() and int(status) >= 400:
        # A missing file is not a short file, and must not be reported as one.
        raise BadStatus(url, status)
    if expected is None and status is None:
        raise ShortDownload(url, path, 0, 0)
    part = path + ".part"
    os.makedirs(os.path.dirname(os.path.abspath(path)) or ".", exist_ok=True)
    got = 0
    for _ in range(max(1, attempts)):
        if not _download(url, part, timeout):
            got = os.path.getsize(part) if os.path.exists(part) else 0
            continue
        got = os.path.getsize(part)
        if expected is None:
            if got >= min_bytes:
                os.replace(part, path)
                return (path, None)
            continue
        if got == expected:
            os.replace(part, path)
            return (path, expected)
    if os.path.exists(part):
        os.unlink(part)
    if expected is None:
        raise ShortDownload(url, path, min_bytes, got)
    raise ShortDownload(url, path, expected, got)
