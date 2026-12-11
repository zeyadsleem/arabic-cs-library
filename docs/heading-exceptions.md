# Heading exceptions

One line per heading or page title that ships without its English half, with the
reason. Every other heading and page title in a course reads `English (عربي)`,
with the English taken from the book's own source.

## frontend-architecture

- Module titles (`الأساسيات`, `فهم المشكلة`, `التصميم`, `التنفيذ`, `الختام`) in `content/frontend-architecture-structure.json` stay Arabic-only: the frozen source in `content-src/frontend-architecture/source.json` names each module only by its key (`foundations`, `understanding`, …), so there is no English module name to copy and none was reconstructed.
- `foundations--index`, `<h3 id="-join-the-discord-channel">`: the emoji appears in both halves, because the Arabic half is kept whole and the English half is the source's own heading. Cosmetic duplication only; nothing was dropped from either side.
