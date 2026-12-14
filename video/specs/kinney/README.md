# kinney: one video per chapter

The book has sixteen chapters and each one gets a lesson video built from its
own chapter index page (`content/kinney/<chapter>--index.md`). A chapter counts
as covered when one of its pages carries a video, which is why chapter 1 is
covered by a section page rather than by its index.

Fifteen chapters are covered. **Chapter 16 is deliberately not, and that is not a
gap.** Its page (`content/kinney/web-security--index.md`) holds one paragraph,
a link to the course repository and a link to the slides; there is no lesson
material on it to put on a card. The owner's decision, 2026-12-13: no pointer
video, because a video whose content is "go and read this" is padding the reader
can hear. If that page ever grows real content, it earns a spec and a video.

| # | chapter | label | state |
|---|---|---|---|
| 1 | ai-development | الفيديو الأول · خطّط ثم نفّذ ثم تحقّق | published (section `plan-implement-verify`) |
| 2 | ai-development-setup | الفيديو الثاني · تهيئة بيئة التطوير بالذكاء الاصطناعي | published |
| 3 | aws | الفيديو الثالث · النشر على AWS طبقةً طبقة | published |
| 4 | enterprise-ui | الفيديو الرابع · الأنظمة الأحادية والواجهات المصغّرة | published (section `monoliths-microfrontends-and-monorepos`) |
| 5 | figma | الفيديو الخامس · Figma للمطوّرين | published |
| 6 | full-stack-typescript | الفيديو السادس · TypeScript للويب الكامل | published |
| 7 | openclaw | الفيديو السابع · مساعدك الشخصي على جهازك | published |
| 8 | python-ai | الفيديو الثامن · أساسيات الذكاء الاصطناعي بلغة Python | built and gated 2026-12-13, NOT LIVE: no upload, no row |
| 9 | react-performance | الفيديو التاسع · أداء React | built and gated 2026-12-13, NOT LIVE: no upload, no row |
| 10 | react-typescript | الفيديو العاشر · React مع TypeScript | built and gated 2026-12-13, NOT LIVE: no upload, no row |
| 11 | self-testing-ai-agents | الفيديو الحادي عشر · وكلاء ذكاء اصطناعي يختبرون أنفسهم | built and gated 2026-12-13, NOT LIVE: no upload, no row |
| 12 | storybook | الفيديو الثاني عشر · بناء أنظمة التصميم في Storybook | built and gated 2026-12-13, NOT LIVE: no upload, no row |
| 13 | tailwind | الفيديو الثالث عشر · Tailwind CSS | built and gated 2026-12-13, NOT LIVE: no upload, no row |
| 14 | testing | الفيديو الرابع عشر · مدخل إلى الاختبارات | built and gated 2026-12-13, NOT LIVE: no upload, no row |
| 15 | visual-studio-code | الفيديو الخامس عشر · Visual Studio Code | built and gated 2026-12-13, NOT LIVE: no upload, no row |
| 16 | web-security | none | deliberately uncovered, see above |

Asset names are `<book>--<chapter>--<slug>.mp4`, so chapter 8 is
`kinney--python-ai--index.mp4`. Specs are the JSON files beside this note.

Two things learned building these, both of which cost a render:

- A recovered spec can carry an Arabic-only running head. `check_spec.py` does
  not catch it; the render refuses it (`head_left has no English`). Read the head
  by eye before building a spec you did not author.
- A mux killed during the audio raise leaves a finished-looking `<name>.mp4` next
  to a partial `<name>.mp4.raise.mp4`. Delete both and re-run the mux stage with
  `--resume`; the delivered file has to come from the clean pass.

## Done means wired, not built

Eight chapters of this book were built, gated green and delivered on 2026-12-13
and still had no player on any page: the videos were finished, the map had no row
for them, and `static/media` held no sidecars for them. Nothing was wrong with the
videos. The step that was skipped is `scripts/video-embed.mjs`, and it is the one
move that copies the poster and the captions into `static/media` and writes the
map entry together, so a half-done wiring is not a thing that can be inspected
afterwards.

So a chapter is finished when video-embed has run for it, `pnpm check:video` is
green, and the page loads a player. Nothing belongs in a delivered column until
the page loads a player: the eight chapters marked "built and gated" below were
delivered as files, gated green, and are invisible to a reader, which is the whole
failure this section exists to prevent. A built mp4 in a sandbox is not
finished, and neither is one uploaded to a host with no row pointing at it: eight
green videos were invisible for exactly that reason. That is the definition for
every book, not just this one.
