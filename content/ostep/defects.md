# ostep: defects found during the terminology pass

Problems in the Arabic pages that are not terminology, so the labelling pass left them alone. Each row is a fix for whoever does the content pass.

| page | what is wrong | suggested correction |
| --- | --- | --- |
| `content/ostep/intro--index.md` | The source opens with a `THE CRUX OF THE PROBLEM: HOW TO VIRTUALIZE RESOURCES` callout (`content-src/ostep/src/intro.en.md` line 15). The Arabic page has no counterpart; it carries only the two later crux callouts. | Add the callout after the paragraph that ends "ولهذا نسمّي الـ operating system أحيانًا **virtual machine (آلة افتراضية)**", with the heading "جوهر المسألة" and the question of how resources are made virtual. |
| `content/ostep/intro--index.md` | The first aside's Arabic heading reads "استطراد: ثم جاء لينكس", but the source heading at that point is `ASIDE: THE IMPORTANCE OF UNIX`. The Arabic heading promises the Linux story, which is the subject of the *second* aside. | Retitle the Arabic heading to match the source subject (the importance of UNIX) and keep the Linux history in the second aside. |
