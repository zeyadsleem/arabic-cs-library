# Internet Archive item-ingest diagnostic

Date: 2026-12-14
Scope: `arabic-cs-library-videos` and the test item `arabic-cs-library-videos-2`.

## Findings

- The explicit upload target was `arabic-cs-library-videos`; the client call passed that literal identifier to `get_item(...)`, and the S3 URL was `https://s3.us.archive.org/arabic-cs-library-videos/<key>`. It was not assembled from a default, environment variable, or config value.
- The primary item had 1,274 files, 346 MP4s, and about 1.54 GB at the check. A new unique 26-byte throwaway key uploaded to it returned S3 HTTP 200 with an empty body, but it remained absent from item metadata and its public URL returned 404 after checks through about 70 seconds.
- A second item, `arabic-cs-library-videos-2`, was created under the same account. The same 26-byte probe uploaded there with HTTP 200 in 1.72 seconds. At +2 seconds metadata omitted it and the public GET returned 404; at +22 seconds metadata still omitted it and the public GET returned 403 HTML; at +63 seconds metadata still omitted it, while the public GET returned HTTP 200 and all 26 bytes, with SHA-256 `a5e53fee98b2d6278a90f2381bb1ea98fec83d9286f082d6887abdb1805c8b5f`.
- The second-item test proves that a successful public fetch can precede the metadata file listing. It does not establish that the first item's issue is a hard cap: the primary item remained unverified at the time of comparison, and both items have short observations only. Do not call an upload landed until the public GET returns 200 with the exact expected byte count and checksum, with the corresponding Range check when required.
- One previously tested staged file, `use-the-index-luke--sql-where-clause-functions.mp4`, eventually appeared in primary-item metadata at 3,099,443 bytes and its public GET returned HTTP 200 with 3,099,443 bytes and the expected SHA-256. This is direct evidence that an accepted write can become visible after a delay. The throwaway probe on the second item provides another delayed-public-fetch example.
- Replacement behavior was confirmed separately on `mit-6100l--lecture-01--index.mp4`: the pipeline reported uploading the 6:01 build at 12:15 EET, replacing the prior 4:08 build. Archive.org took about seven minutes to complete the replacement, and the public URL served an error page during that transition. The current name now serves the 6:01 file (8,681,939 bytes); the 4:08 copy was not recovered. This is evidence that a successful write to an existing key can replace its served bytes after a delayed, temporarily failing transition, not evidence that the old bytes remain recoverable.

## Limits and structure

The Archive.org Help Center's “Uploading – Tips” says item pages currently have a 1 TB size limit, and recommends no more than 1,000 files or 500 GB. “Uploading – Troubleshooting” recommends fewer than 10,000 files, notes the API can support up to 250,000, and says exceeding the recommendation can cause trouble. The primary item was above the 1,000-file recommendation but far below the documented size and 10,000-file threshold. The published guidance does not document a 1,274-file hard cap.

The Developer Portal describes an item as one logical group represented by one details page, backed by a directory that may contain subdirectories; it recommends keeping items under 100 GB and 10,000 files as a rule of thumb. It does not document that this library's player can consume an arbitrary second item as a unified source. The library owner separately confirmed that the site's source gate accepts Archive URLs under `arabic-cs-library-videos` or identifiers beginning `arabic-cs-library-videos-`, and rows store a full URL, so `arabic-cs-library-videos-2` passes the current gate. Player behavior for mixing sources should still be validated by the pipeline before bulk relocation.

No evidence from these tests supports “a metadata rewrite is required before visibility.” Official IA docs say S3 PUT files are staged and ingested via the content-management system and that this may take time. The two-item test shows the public file can become fetchable before metadata lists it. Whether metadata catches up later on the primary item remains a separate check.

## Process rule

1. Before writing, read the exact destination item's metadata and confirm the key is absent or is an explicitly authorized replacement.
2. A replacement goes up under a new `-v2` name and the map row is repointed to it; the old
   object stays where it is, unreferenced. Never overwrite the bytes behind a name a row already
   serves: a reader holding that URL gets different content with no sign anything changed, which
   is a silent delete from their side. One live target per row is what this incident established,
   and a new name plus a repoint keeps it without touching the old bytes. Do a replacement only
   when the archive owner has explicitly asked for it, and check both items' listings and every
   row before choosing the name - a name that exists with no row behind it is not free.
   (Corrected 16 Dec: this step said a replacement must reuse the row's exact filename, which
   contradicted the `-v2` convention the library actually uses and the append-only case below.
   The convention is right and this line was stale.)
3. Upload one file only.
4. Do not infer success from the PUT response, a queued task, or metadata alone. Replacements may take about seven minutes to finish, and the public URL may return an error page during that transition; do not treat that interim response as proof the old or new bytes are final.
5. Fetch the exact public URL back. Require HTTP 200 and exact byte count; compare SHA-256 to the local file. When applicable, also require a Range request to return HTTP 206 with the correct byte count.
6. If the fetch-back fails, report “not landed” with the response, and do not retry blindly. For a 503 `total_tasks_queued exceeds global_limit`, respect a long cooldown.
7. If GET succeeds while metadata is still absent, preserve that as distinct state: public bytes may be serving ahead of the catalog listing. Recheck metadata later without re-uploading the same key.
8. A row is written by the tool that measured the file, never by hand. On 14 Dec a row's sha256 was typed into the map as twelve characters instead of sixty-four while a revert was being made by hand; it was caught before it landed, but a short hash either fails the archive gate or, worse, matches loosely on the one row where the hash was the whole question. The truncated hash entered the tree through a human retype, not a script, which is the argument for the tool writing the row it measured. Copy a hash, never retype it.
9. Match a delivered file by its sha256, never by its name or a glob on its name. There can be up to four
   generations of the same clip name on disk at once, and a glob silently returns whichever sorts first. On
   14 Dec a filename match picked a later generation of seven of twelve delivered clips and the manifest was
   then accused of being wrong; matching strictly by sha256 found all twelve, byte-exact. A glob is not a match.

9. A hash in a message is pasted from the map or from a `sha256sum` line in full. Never continue one from a prefix, and never rebuild one from memory. On 14 Dec, reporting five verified rows, the pipeline owner had only the first twelve characters of lecture-08's hash in view and typed the remaining fifty-two; the result was a descending pattern that no file can produce. The download, the hash and the duration had all been real, and the bundle was written by the script that measured them, so every row was correct and only the report was wrong. That distinction is exactly why this is worth a rule: the same reflex one step over writes the invented value into the map, and then the download-and-hash discipline is checking a number against itself. `npm run check:video` now also runs `scripts/check-hashes.mjs`, which fails on any row whose sha256 is not 64 lowercase hex characters and on any hash that appears on two rows.

## The 403 and the missing metadata line are the same window

A name can be listed in the item's metadata and still return 403 to a plain GET while the
item is being modified, and a name can serve before it is listed. Both are the ingest window
seen from two directions, and the next person hits the 403 first, so neither is evidence that
an upload failed. On 14 Dec a kinney clip's first fetch-back returned 403; the retry a minute
later downloaded, hashed and measured clean. Read a 403 as "not yet", re-read after a few
minutes, and keep the rule that a first 404 or 403 is never a reason to re-upload.

## A page's url is that page's own slug, and index is only a chapter landing page

A page's address is /book/<book>/<chapter>/<slug>/ where the slug is the page's own, and
index is the slug of a chapter's landing page only. Of the 2,860 sections in the manifest,
1,911 are not index, so /index/ is the exception rather than the form. The two shapes sit
side by side inside one book, which is what makes a pattern-built link dangerous: mooc
part-13 carries both 1-pygame/ and index/, so a link built from the chapter pattern lands
on the landing page instead of the lesson, and /book/mooc/part-13/1-pygame/index/ answers
404 because the page's slug is 1-pygame. Read the slug from
src/lib/generated/sections/<book>__<chapter>--<slug>.json, which is where it is recorded,
and never assemble a page url from a pattern. (main, 14 Dec 14:11, after two days of
pattern-built links would have shipped dead)

## devops-roadmap's ordinals are not in book order

Its labels were assigned as videos were published, not as the book reads: getting-started carries
الحادي والعشرون on the book's first page, devsecops is الثامن عشر, platform التاسع عشر and cloud
العشرون, though the book runs devops, devsecops, cloud, sre, platform. Seven pages arrived in one
afternoon, which would have printed two numbering systems at once, so those seven carry their
page's own printed name with no ordinal, and the older labels stay untouched. The book needs either
one renumber pass in reading order or its ordinals dropped; that is the owner's decision.
(main, 14 Dec 14:20)

## use-the-index-luke is held, so one page carries a video and no row

The whole book is parked until its owner answers the licence question: the site grants no reuse
licence, so an Arabic translation of it may not be publishable at all. That is why
`/book/use-the-index-luke/sql-clustering/index/` has a served, hash-verified clip and no row. The
omission is deliberate, not an oversight, and nothing about that page is broken. Do not wire it,
do not re-upload it, and do not read a missing row there as a fault until the book is released.
(main, 14 Dec 14:19)

## A page's own printed name is the authority for its label

Where a page prints its own name, that string wins over anyone's memory of it and over a tidier
spelling: learning-plan's title line reads خطّة التعلّم, so the row carries that and not خطة.
(main, 14 Dec 14:20)

## A name on item 1 with no row pointing at it is not a free name

A plain name that already exists on item 1 is taken even when no row points at it. Reusing it
overwrites a stored object that the item history will not bring back, and it leaves a future
reader with a file that looks like the served one and is not. Check both items for the exact name
before every upload, and treat "no row points at it" as no evidence that the name is free.

Five names are in exactly that state today, from the morning ingest that ran before this rule:
`ostep--threads-dialogue--index.mp4`, `ostep--dialogue-persistence--index.mp4`,
`ostep--file-journaling--index.mp4`, `ostep--file-lfs--index.mp4`, `ostep--dist-intro--index.mp4`.
All five sit on item 1 with no row pointing at them. The served files for those pages are the
`-v2` pair uploaded beside them, and the rows name the `-v2` names. Leave the item-1 objects
alone; they are evidence of what was ingested, not the served file.

The state is not rare: of the 347 mp4 names on item 1, 79 have no row pointing at them, because
most of those pages are now served from item 2 under a `-v2` name. Read the map, never the item
listing, to learn what a page serves.
(main, 14 Dec 14:27; item counts read from the item-1 and item-2 metadata the same minute)

## A row is not written until its own URL answers with video

A row write is not finished when the JSON is saved. It is finished when a fetch of that row's own
`src` comes back as video bytes with a readable duration. A name in the map is not evidence the
object exists, and a 200 is not evidence either: archive.org answers a missing name with an HTML
error page and a 200 status.

The trap that caught a survey on 14 Dec: a `-v2` name lives on item 2, and fetching that same name
against item 1 returns 404 with a 137,966-byte HTML page. Two rows were reported broken on that
page and both were fine; their item-2 URLs answered with the exact bytes and sha256 their rows
record. So check the item the name belongs to before reading a 404 as a defect, and compare the
downloaded sha256 against the row before touching it.
(main, 14 Dec 14:43)

## A name built from a pattern is a guess, and it can answer with a web page

The item listing is the only authority for a name. A name assembled from a pattern sometimes returns
the 137,966-byte HTML error page instead of a 404, so a guessed name looks like a broken object
rather than a name that never existed.

Both traps in one day came from this. A survey built `ostep--threads-sema--index-v2.mp4` against
item 1 and read the HTML page as a missing file; the file was on item 2. And
`use-the-index-luke--sql-clustering--index.mp4` was guessed for a clip whose real name is
`use-the-index-luke--sql-clustering-15384f69.mp4`, hash suffix and all, also on item 2.

So: find the name in the item listing, never build it. Then fetch it and check you got video bytes
with a duration before reading anything into a failure.
(main, 14 Dec 16:02)

## A name burned by a file that was held

`ostep--cpu-sched-multi--index-v2.mp4` sits on item 2 and no row may ever point at it. The upload
went out at 16:47:34; the hold arrived at 16:48:18, so it had already landed. The file is bad: its
closing card says Chapter 11 while its closing narration still says Chapter 13, so it contradicts
itself where the file it replaces was at least consistently wrong.

Item 2 is append-only, so the name is spent. The replacement must carry a different name, and the
check before every upload is now two-part: does this name appear in either item's listing, and does
any row point at it? A name that exists with no row behind it is not free.

## Sources

- Internet Archive Help Center, Uploading – Tips: https://help.archive.org/help/uploading-tips/
- Internet Archive Help Center, Uploading – Troubleshooting: https://help.archive.org/help/uploading-troubleshooting/
- Internet Archive Developer Portal, Items: https://archive.org/developers/items.html
- Internet Archive Developer Portal, IAS3 API: https://archive.org/developers/ias3.html
