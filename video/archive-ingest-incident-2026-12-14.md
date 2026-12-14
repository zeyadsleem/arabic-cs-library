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
2. A replacement must target only the exact filename already used by the existing row. Never change the filename or create a second/new target as part of a replacement. Do a replacement only when the archive owner has explicitly asked for it.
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

The book's labels were assigned as videos were published, not as the book reads: getting-started
carries الحادي والعشرون on the book's first page, devsecops is الثامن عشر, platform التاسع عشر
and cloud العشرون, though the book runs devops, devsecops, cloud, sre, platform. New pages
appended in page order today (learning-plan 22, scenario-questions 23, devops 24, sre 25,
dataops 26, mlops 27, aiops 28) make that visible rather than causing it. The book needs either
one renumber pass in reading order or its ordinals dropped from the labels; that is the owner's
decision, recorded here so the next person does not read the sequence as a rule. (main, 14 Dec 14:17)

## Sources

- Internet Archive Help Center, Uploading – Tips: https://help.archive.org/help/uploading-tips/
- Internet Archive Help Center, Uploading – Troubleshooting: https://help.archive.org/help/uploading-troubleshooting/
- Internet Archive Developer Portal, Items: https://archive.org/developers/items.html
- Internet Archive Developer Portal, IAS3 API: https://archive.org/developers/ias3.html
