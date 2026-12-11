# Heading exceptions

Pages whose heading is not in the `English (عربي)` shape, one line each with the
reason. The terminology standard asks for that shape everywhere; these are the
places a pass decided against it, so a later agent sees a decision rather than an
omission and does not "fix" it by pairing a heading with English that does not
belong to it.

## go-tour

The tour is generated: `src/lib/tour/translations/<module>.json` holds the
Arabic and `scripts/build-go-tour.mjs` reads it, so a heading here is fixed in
that JSON, not in `content/`.

Eleven slides are a title and a single sentence. A heading there would be most
of the page, and the English half would double its length without teaching the
reader anything the sentence does not, so the pass left the Arabic heading alone.

| page | heading | why it stays Arabic-only |
| --- | --- | --- |
| welcome/2 | الجولة بلغتك | single-sentence slide |
| flowcontrol/2 | حلقة for — متابعة | single-sentence slide |
| flowcontrol/3 | for هي «while» في Go | single-sentence slide |
| flowcontrol/4 | إلى الأبد | single-sentence slide |
| flowcontrol/5 | تعليمة if | single-sentence slide |
| moretypes/2 | البنى | single-sentence slide |
| moretypes/3 | حقول البنية | single-sentence slide |
| moretypes/14 | شرائح من الشرائح | single-sentence slide |
| moretypes/20 | القيم الحرفية للخرائط | single-sentence slide |
| moretypes/21 | القيم الحرفية للخرائط، تتمّة | single-sentence slide |
| methods/22 | تمرين: القرّاء | single-sentence slide |

One page's source heading is a closing line rather than a lesson name, so there
is no lesson name to pair it with and the pass left the Arabic as it stands.

| page | heading | why it stays Arabic-only |
| --- | --- | --- |
| concurrency/11 | إلى أين تتجه بعد ذلك... | source h2 is "Where to Go from here...", a closing fragment, not a lesson name |
