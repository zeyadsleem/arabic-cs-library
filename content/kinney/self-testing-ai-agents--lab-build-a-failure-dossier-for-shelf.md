---
title: "Lab (مختبر: بناء ملفّ فشل لـShelf)"
lang: ar
source: "https://stevekinney.com/courses/self-testing-ai-agents/lab-build-a-failure-dossier-for-shelf"
---

مختبر قصير. أضف بنية ملفّ الفشل إلى Shelf من جديد، وافهم لماذا كل قطعة موجودة، ثم اكسر اختبارًا وراقب الحلقة تُغلَق.

حين تُوصَّل البنية، يكتب Shelf الآثار تحت `playwright-report/test-results/`، وتقرير HTML إلى `playwright-report/html/`، وتقرير JSON إلى `playwright-report/report.json`، والملخّص بصيغة ماركداون إلى `playwright-report/dossier.md`. وأبسط طريقة مضبوطة لإجبار فشل على مجموعة الاختبارات الدنيا الحالية هي تغيير تحقّق واحد في `tests/smoke.spec.ts`، ثم تشغيل `npm run test`، ومشاهدة مواصفة الدخان تحمرّ، ثم تشغيل `npm run dossier`، وقراءة الماركداون المولّد، ثم الرجوع وإعادة التشغيل حتى يخضرّ.

> **في النسخة الانطلاقية الحالية**
>
> لا تتضمّن نسخة Shelf الانطلاقية طبقة ملفّ الفشل. هذا المختبر هو مكان إضافة إعدادات أثر Playwright، وغلاف التجهيزة الذي يمرّر الطرفية، وسكربت ملفّ الفشل، وأمر `npm run dossier`، وملاحظة `CLAUDE.md` المطابقة.

## 1. The config (التهيئة) — `playwright.config.ts`

افتح `playwright.config.ts`. واعثر على مفاتيح `outputDir` و`use` و`reporter`. تبدو هكذا:

```typescript
outputDir: 'playwright-report/test-results',
use: {
  trace: 'retain-on-failure',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
},
reporter: [
  ['html', { open: 'never', outputFolder: 'playwright-report/html' }],
  ['json', { outputFile: 'playwright-report/report.json' }],
  ['list'],
],
```

مُبلِّغ JSON هو الحامل للثقل — فسكربت ملفّ الفشل يقرأه. ومُبلِّغ HTML هو ما ينظر إليه البشر. ومُبلِّغ list هو ما يتدفّق إلى الطرفية أثناء تشغيل المجموعة.

**سؤال:** لماذا `retain-on-failure` بدلًا من `on`؟ (الجواب: `on` يحتفظ بالتتبّعات ولقطات الشاشة والفيديوهات لكل اختبار، ناجحًا كان أو فاشلًا. وعلى مجموعة من 38 اختبارًا، يضيف ذلك مئات الميغابايتات من الآثار لتشغيلات لا تحتاجها. أما `retain-on-failure` فيُبقي الحلقة رخيصة حين تكون خضراء، وكريمة حين تكون حمراء.)

## 2. Terminal pass-throughs (مُمرِّرات الطرفية) — `tests/fixtures.ts`

أنشئ `tests/fixtures.ts`. تجهيزة `page` الموسّعة تشترك في `page.on('console', ...)` و`page.on('requestfailed', ...)`، وتمرّر الأخطاء إلى stderr في عملية Node مع بادئة `[browser error]` أو `[network error]`.

لاحظ المرشّح الخاص بـ`ERR_ABORTED`. فذلك الرمز يُطلق كلما انتقل Playwright بعيدًا عن صفحة في منتصف طلب، وهذا يحدث باستمرار في مجموعة اختبارات. وبدون المرشّح تصبح الطرفية غير مقروءة.

**سؤال:** لماذا التمرير إلى stderr بدلًا من التجميع في مصفوفة وتفريغها في النهاية؟ (الجواب: التدفّق إلى stderr يعني أن الخطأ يستقرّ في تقرير Playwright تحت الاختبار الذي جاء منه، ويلتقطه مُبلِّغ list في الزمن الحقيقي. أما التفريغ في نهاية التشغيل فيُفقد الصلة بين الخطأ والاختبار الذي سبّبه.)

## 3. The dossier script (سكربت ملفّ الفشل) — `scripts/summarize-failure-dossier.ts`

أنشئ `scripts/summarize-failure-dossier.ts`. نحو 200 سطر في النسخة المكتملة. امشِ على الأقسام الستة:

- **الأسطر 16–64: تصريحات الأنواع.** `PlaywrightReport → PlaywrightSuite → PlaywrightSpec → PlaywrightTest → PlaywrightResult → PlaywrightAttachment`. هذه تحاكي الشكل الذي يصدره مُبلِّغ JSON في Playwright. وهي موجودة كأنواع صريحة بدلًا من `any` كي يبقى المشي عبر `suites → specs → tests → results` صادقًا حين تنحرف مخططات التقرير.
- **الأسطر 66–76: `collectSpecs` و`pickAttachment`.** تسطيح عودي لشجرة المجموعات المتداخلة، إضافةً إلى منتقي مرفقات عام. كلاهما مساعدان صغيران يحتاجهما المشي.
- **الأسطر 78–97: `pickFailureScreenshot`.** هذا هو الجزء الواعي بالانحدار البصري. فحين يفشل تحقّق `toHaveScreenshot`، يحتفظ Playwright بثلاث صور: `expected` (الأساس)، و`actual` (التصيير الجديد)، و`diff` (فرق البكسلات). والسكربت المشحون يفضّل `diff`، ثم `actual`، ثم أي مرفق صورة. أما رسم الدرس في [ملفات الفشل](https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build) فيغفل هذا — فالمراجع يريد الفرق دائمًا، لا الأساس، وشحن النسخة الأبسط يقود إلى ملفّ فشل يربط الصورة الخطأ في حالات الفشل البصري.
- **الأسطر 99–137: `buildFailureList`.** المشي. كرّر على كل مواصفة، وكل اختبار داخلها، وكل نتيجة داخل ذلك. وتجاوز كل ما ليس `failed` أو `timedOut`. ولكل فشل، اسحب رسالة الخطأ بثلاث درجات من الاحتياط (`result.error?.message ?? result.errors?.[0]?.message ?? 'Unknown error'`)، ومسار لقطة الشاشة، ومسار التتبّع، ومسار الفيديو.
- **الأسطر 139–178: `renderDossier`.** تصيير الماركداون. والسطر الحاسم هو `reproduceCommand`: في مستودع له مشاريع Playwright مسمّاة ينبغي أن يُصيَّر شيء مثل `npx playwright test --project=${failure.projectName} ${failure.file} -g ${JSON.stringify(failure.title)}`. وفي النسخة الانطلاقية الدنيا، حيث قد تكون ما زلت تستخدم مشروعًا واحدًا بلا اسم، تبقى القطع المهمة نفسها: الملف مع العنوان المبحوث عنه، وعلم المشروع فقط حين يوجد. وبدون تلك القطع، يعيد أمر «إعادة الإنتاج» تشغيل قدر كبير جدًا من المجموعة.
- **الأسطر 180–200: `main`.** اقرأ التقرير، وابنِ القائمة، وتأكّد من وجود مجلد المخرجات، واكتب الماركداون، واطبع ملخّصًا إلى stderr. والملخّص يذهب إلى stderr (لا stdout) كي يستطيع سكربت مستدعٍ توجيه الماركداون إلى مكان ما دون خلط أسطر السجل.

**سؤال:** لماذا يُبقي `buildFailureList` القيمة `'timedOut'` في مجموعة الحالات الفاشلة؟ (الجواب: المهلة فشل، والمهلة تترك خلفها الآثار نفسها التي يتركها الفشل العادي. وإغفالها يعني أن ملفّ الفشل يُسقط المهل بصمت، وهذا أسوأ أنواع الثغرات — «الاختبارات نجحت» بينما هي في الحقيقة علقت.)

## 4. The named command (الأمر المسمّى) — `package.json`

افتح `package.json` وأضف `"dossier": "tsx scripts/summarize-failure-dossier.ts"`. لاحظ أنه لا سلسلة `&&` — فسكربت ملفّ الفشل يعمل عند الطلب، لا بعد كل تشغيل اختبارات. وهذا مقصود: معظم تشغيلات الاختبارات خضراء، وكتابة ملفّ فشل فارغ كل مرة تضيف ضجيجًا بلا إشارة. والوكيل يستدعي `npm run dossier` فقط حين يحتاج النظر إلى فشل.

## 5. CLAUDE.md — reproduction instructions (تعليمات إعادة الإنتاج)

افتح `CLAUDE.md`. اعثر على قسم «When a test fails». إنه يسمّي `npm run dossier` ويشير إلى `playwright-report/dossier.md`. هذا هو المدخل كله — ثلاثة أسطر من الماركداون، لكنها حاملة للثقل. فبدونها، سينظر الوكيل إلى اختبار فاشل ويمرّر مخرجات الطرفية بدلًا من قراءة الملف المنظّم.

![تقرير Playwright بصيغة HTML مستخدمًا كباب أمامي لملفّ الفشل](/images/kinney/da9e47276d7154c2.webp)

## Acceptance criteria (معايير القبول)

تكون قد انتهيت حين تستطيع الإجابة عن كل من هذه دون أن تنظر:

- لماذا تستخدم التهيئة `retain-on-failure` بدلًا من `on`؟
- لماذا يرشّح مُمرِّر الطرفية `ERR_ABORTED`؟
- لماذا يمرّر المُمرِّر إلى stderr بدلًا من التفريغ في النهاية؟
- لماذا يفضّل `pickFailureScreenshot` قيمة `diff` على `actual` على أي صورة؟
- لماذا يعامل `buildFailureList` القيمة `'timedOut'` معاملة `'failed'`؟
- ما القطع الثلاث التي يصلها `reproduceCommand` في سلسلة، ولماذا الثلاث جميعًا؟
- لماذا `npm run dossier` أمر عند الطلب بدلًا من شيء يُسلسَل بعد `npm run test`؟

وفحص ميكانيكي واحد:

- كسرت اختبارًا، وشغّلت المجموعة، وشغّلت `npm run dossier`، وفتحت `playwright-report/dossier.md` لترى الفشل مدرجًا مع رابط لقطة شاشة وأمر إعادة إنتاج. ثم رجعت وأعدت التشغيل حتى اخضرّ.

## Testing the loop end to end (اختبار الحلقة من طرف إلى طرف)

الآن الجزء الصعب. تحقّق أن الحلقة تعمل فعلًا بأن تعطي الوكيل اختبارًا فاشلًا ولا شيء غيره.

1. أدخل خللًا خفيًّا في Shelf تلتقطه مواصفة الدخان الحالية. مثال: افتح `src/routes/+page.svelte` وغيّر حفنة أحرف في عنوان `PageHeader` (قل من `Build a shelf that remembers what you actually read` إلى `Build a shelf that remembers every book you open`) حتى تحمرّ `tests/smoke.spec.ts` عند تحقّق `getByRole('heading', { name: /Build a shelf that remembers what you actually read/i })`.
2. شغّل `npx playwright test tests/smoke.spec.ts`. ينبغي أن يفشل لأن نص العنوان لم يعد يطابق التعبير النمطي.
3. شغّل `npm run dossier`. وافتح `playwright-report/dossier.md` لتتأكّد من التقاط الفشل.
4. افتح Claude Code. وقل: *«اقرأ `playwright-report/dossier.md`. شخّص الفشل. اقترح إصلاحًا. طبّقه.»*
5. لا تعطِ الوكيل أي سياق آخر. لا تذكر أي سطر عدّلت. دعه يكتشفه من ملفّ الفشل ومن الشيفرة.

### End-to-end acceptance criteria (معايير القبول من طرف إلى طرف)

- يقرأ الوكيل ملفّ الفشل دون أن يُطلب منه النظر إلى مكان آخر.
- يعيد الوكيل إنتاج الفشل محليًا باستخدام أمر إعادة الإنتاج من ملفّ الفشل.
- يحدّد الوكيل العنوان غير المطابق في الصفحة الرئيسية (أو أي مواصفة كسرتها).
- يطبّق الوكيل الإصلاح ويعيد تشغيل الاختبار.
- ينجح الاختبار.
- لم تحتج إلى تقديم سياق إضافي أثناء المحادثة.

وإن علق الوكيل، فملفّ الفشل كان ينقصه شيء. اكتشف ما كان ينقصه وأضفه. الثغرات الشائعة: سياق غير كافٍ في رسالة الخطأ، ولقطة شاشة لا تُظهر حالة الواجهة ذات الصلة، وأمر إعادة إنتاج لا يعزل الفشل، وسجلات طرفية غير مضمّنة. كرّر حتى يستطيع الوكيل تصحيح خلل مزروع دون مساعدتك.

## Extra goals (أهداف إضافية)

- وسّع ملفّ الفشل ليتضمّن أول 20 سطرًا من سجل أفعال التتبّع لكل فشل (يمكن تحليل JSON التتبّع في Playwright لاستخراج ذلك).
- أضف قسم «تاريخ git الحديث» إلى ملفّ الفشل — آخر 5 إيداعات وملخّصاتها — كي يكون لدى الوكيل سياق لما تغيّر حديثًا.
- اكتب صيغة ملفّ فشل ثانية، `dossier.json`، كي تستطيع الأدوات استهلاكه برمجيًا.
- أضف ملخّص ملفّ الفشل إلى سكربت Playwright كي يعمل دائمًا بعد تشغيل اختبارات فاشل. وفي النسخة الانطلاقية الحالية قد يكون ذلك `"test": "playwright test || (npm run dossier && exit 1)"`.

## The one thing to remember (الشيء الوحيد الذي يجب تذكّره)

في اللحظة التي تستطيع فيها تسليم الوكيل ملفًا واحدًا وقول «شخّص هذا»، تكون قد أتمتت النصف الأول من تصحيح الأخطاء. وكل ما بعد ذلك تكرار، والتكرار هو ما يتفوّق فيه الوكلاء. ملفّ الفشل هو الجسر بين «فشل اختبار» و«يستطيع الوكيل إصلاحه بلا إشراف».

## Further reading (قراءات إضافية)

- [الحل](https://stevekinney.com/courses/self-testing-ai-agents/build-a-failure-dossier-for-shelf-solution)
- [ملفات الفشل: ما يحتاجه الوكلاء فعلًا من بناء أحمر](https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build)
- [الرأي الثاني](https://stevekinney.com/courses/self-testing-ai-agents/the-second-opinion)
