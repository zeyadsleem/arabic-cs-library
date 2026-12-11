---
title: "Approaches to HAR Recording (مقاربات تسجيل HAR)"
lang: ar
source: "https://stevekinney.com/courses/self-testing-ai-agents/approaches-to-har-recording"
---

أنت تعرف أنك تريد HAR file. فقد عرض [الدرس السابق](https://stevekinney.com/courses/self-testing-ai-agents/recording-hars-for-network-isolation) الفكرة، والآن تحتاج فعلًا إلى تسجيل واحد. ثلاث طرق لفعل ذلك، لكل منها نقطة تلاؤم مختلفة، والاختيار يتلخّص في سؤال واحد: هل لديك أصلًا اختبار يمارس نداءات الشبكة التي تحتاج إلى التقاطها؟

أستخدم الثلاث جميعًا حسب الموقف. وهذا هو الوقت الذي يستحق فيه كل منها مكانه.

## Programmatic recording inside a test (التسجيل البرمجي داخل اختبار)

هذا هو الأسلوب الذي عرضه الدرس السابق — `page.routeFromHAR` مع `update: true`. وتستخدم الأمثلة أدناه `tests/fixtures/` مجلدًا لـHAR files — وهو اصطلاح تتبنّاه هذه الدورة لا مجلد موجود أصلًا في نسخة Shelf الانطلاقية. أنشئه أول مرة تسجّل فيها:

```typescript
test('search for books', async ({ page }) => {
  await page.routeFromHAR('tests/fixtures/open-library-search.har', {
    url: '**/openlibrary.org/**',
    update: true,
  });

  await page.goto('/search');
  await page.getByLabel('Search').fill('Station Eleven');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByText('Emily St. John Mandel')).toBeVisible();
});
```

شغّل الاختبار مرة واحدة مع `update: true`، فتسجّل Playwright كل طلب مطابق على القرص. واقلب `update` إلى `false` (أو احذفه)، فتكون في **replay mode (وضع إعادة التشغيل)**. وإلى جانب `url` و`update`، تقبل [`routeFromHAR`](https://playwright.dev/docs/api/class-page#page-route-from-har) أيضًا `updateContent` (يتحكم في حفظ أجسام الاستجابات مضمّنة أو في ملفات منفصلة) و`updateMode` (`'minimal'` يسجّل فقط ما تحتاجه إعادة التشغيل — وهو الافتراضي — بينما `'full'` يحفظ بيانات HAR وصفية أوسع). والقيم الافتراضية جيدة في معظم الحالات.

### Toggling record mode with an environment variable (تبديل وضع التسجيل بمتغيّر بيئة)

إضافة `update: true` وحذفه يدويًا يعمل، لكنه مزعج — وهو من النوع الذي تنسى التراجع عنه قبل الإيداع. ولا تملك Playwright راية مدمجة لهذا (فراية `--update-snapshots` تنطبق فقط على لقطات المقارنة البصرية، لا على HAR files)، لكن **environment variable (متغيّر البيئة)** يصلك إلى هناك:

```typescript
test('search for books', async ({ page }) => {
  await page.routeFromHAR('tests/fixtures/open-library-search.har', {
    url: '**/openlibrary.org/**',
    update: !!process.env.UPDATE_HARS,
  });

  await page.goto('/search');
  await page.getByLabel('Search').fill('Station Eleven');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByText('Emily St. John Mandel')).toBeVisible();
});
```

الآن يعيد الاختبار التشغيل افتراضيًا ويسجّل حين تطلب منه ذلك:

```bash
# Record—hits the real API, writes the HAR
UPDATE_HARS=1 npx playwright test

# Replay—reads from disk, no network
npx playwright test
```

لا مزيد من تحرير ملف الاختبار لتبديل الأوضاع. فـ `!!` يحوّل متغيّر البيئة إلى قيمة منطقية — إذا كان مضبوطًا على أي قيمة، فأنت تسجّل. وإذا كان غائبًا، فأنت تعيد التشغيل.

### What happens when you re-record (ما يحدث حين تعيد التسجيل)

حين تشغّل `UPDATE_HARS=1`، تستبدل Playwright ملف الـ HAR الموجود كليًا — ولا تدمج مدخلات جديدة في الملف القديم. فالتسجيل القديم ذهب؛ والجديد يعكس ما فعله الاختبار هذه المرة. فالـ HAR لقطة لجلسة واحدة، لا تراكم لجلسات. وإذا احتجت مدخلات من سيناريوهات متعددة، فاستخدم HAR files منفصلة.

> **ملاحظة**
>
> سير عمل `UPDATE_HARS` هذا مخصّص لإعادة التسجيل *المتعمّدة* — حين تتغيّر الـ API أو يتغيّر اختبارك فتحتاج لقطة جديدة. وهو ليس لجعل اختبار فاشل ينجح بإعادة تسجيل أعمى. راجع [درس التسجيل](https://stevekinney.com/courses/self-testing-ai-agents/recording-hars-for-network-isolation) للتمييز بين التحديث المعتمد وإعادة التسجيل العابرة.

> **نصيحة**
>
> إعادات المحاولة في Playwright تعيد تشغيل الاختبار من الصفر. وفي وضع إعادة التشغيل، ترى كل إعادة محاولة استجابات HAR نفسها — حتمية بالتصميم. أما في **record mode (وضع التسجيل)**، فكل إعادة محاولة تصل إلى الـ API الحقيقي مرة أخرى وتكتب فوق الـ HAR، فتغلب تسجيل إعادة المحاولة الأخيرة.

هذا ما أستخدمه لمجموعة اختبارات Shelf، وهو أحكم حلقات التغذية الراجعة بين المقاربات الثلاث. فالتسجيل يلتقط *بالضبط* الطلبات التي يصدرها الاختبار، بالترتيب الذي يصدرها به. لا ضجيج إضافي — لا حركة إضافات، ولا طلبات preflight من أصل مختلف، ولا عمليات جلب favicon. فالـ HAR يطابق الاختبار لأن الاختبار هو من *أنتج* الـ HAR.

والجانب السلبي: تحتاج اختبارًا عاملًا أولًا. فإذا كنت تُعدّ إعادة تشغيل HAR لميزة لا اختبارات لها بعد، فأنت تكتب الاختبار *وبنية التسجيل* في الجلسة نفسها. أحيانًا يكون ذلك مقبولًا. وأحيانًا تريد التسجيل أولًا كي تكتب الاختبار مقابل محاكاة مستقرة.

**متى تلجأ إلى هذا:** لديك أصلًا اختبار ناجح يخاطب الـ API الحقيقي وتريد تجميد حركة الشبكة التي ينتجها. اكتب الاختبار، وسجّل مرة، وأعد التشغيل إلى الأبد.

## The Playwright CLI (سطر أوامر Playwright)

تشحن Playwright الراية `--save-har` في الأمرين `open` و`codegen` معًا. فلا تحتاج إلى اختبار أصلًا — تحصل على متصفح، وتتفاعل معه، وحين تغلقه تكتب Playwright الـ HAR.

أبسط نسخة:

```bash
npx playwright open --save-har=tests/fixtures/session.har https://your-app.localhost:5173
```

هذا يطلق نسخة Chromium موجّهة إلى تطبيقك. انقر هنا وهناك، وابحث عن كتاب، وأضفه إلى رفك. وحين تغلق المتصفح، تكتب Playwright كل طلب شبكة إلى `tests/fixtures/session.har`.

لكن ذلك *كل* طلب — HTML، وCSS، وJavaScript، والصور، ونداءات الـ API. وإذا كان يهمّك فقط حركة Open Library، فضيّقها بـ `--save-har-glob`:

```bash
npx playwright open \
	--save-har=tests/fixtures/open-library-search.har \
	--save-har-glob='**/openlibrary.org/**' \
	https://your-app.localhost:5173
```

الآن يحتوي الـ HAR على الطلبات المطابقة لذلك الـ glob فقط. وتتبع الصيغة [قواعد الـ glob](https://playwright.dev/docs/network#glob-url-patterns) نفسها المستخدمة في `routeFromHAR`: `*` يطابق أي شيء عدا `/`، و`**` يطابق أي شيء بما فيه `/`، والمطابقة تجري على URL الطلب الكامل.

ونسخة `codegen` هي الشيء نفسه، لكن Playwright *تولّد* أيضًا شيفرة اختبار بينما تتفاعل مع الصفحة:

```bash
npx playwright codegen \
	--save-har=tests/fixtures/open-library-search.har \
	--save-har-glob='**/openlibrary.org/**' \
	https://your-app.localhost:5173
```

فتحصل على HAR file، *و*كذلك مسوّدة أولى خشنة للاختبار الذي كان سيعيد تشغيله. وقد استخدمت هذا مرة واحدة بالضبط في الحاجة الحقيقية — عند الانضمام إلى مشروع شخص آخر ومحاولة فهم ما يرسله تطبيقهم فعلًا على السلك. إنه أداة استكشاف جيدة. ولن أستخدم شيفرة الاختبار المولّدة حرفيًا — فهي تستخدم **CSS selectors (محددات CSS)** حيث تريد `getByRole`، ولا تعرف شيئًا عن ثوابتك أو كائنات صفحاتك — لكنها توفّر وقتًا حين يكون البديل «التحديق في التطبيق والتخمين أي **endpoints (نقاط نهاية)** ينادي».

**متى تلجأ إلى هذا:** حين لا يكون لديك اختبار بعد، أو تريد تسجيل HAR لسير عمل لم تؤتمته. وشجرة القرار بسيطة: لديك اختبار ← تسجيل برمجي. لا اختبار وتريد الاستكشاف ← سطر الأوامر. تنقيح جلسة حيّة ← Chrome.

## Chrome DevTools (أدوات مطوّري كروم) {#chrome-devtools}

لا تحتاج إلى Playwright أصلًا في هذه الطريقة. افتح DevTools (F12 أو Cmd+Opt+I)، واختر تبويب Network، وتأكد من أن التسجيل نشط (الدائرة الحمراء). تفاعل مع الصفحة، ثم انقر بزر الفأرة الأيمن في أي مكان في قائمة الطلبات واختر **Save all as HAR with content**. وجزء «with content» مهم — فبدونه تحصل على بيانات وصفية للطلب/الاستجابة بلا أجسام، ولا تستطيع Playwright إعادة تشغيل الاستجابات.

تكتب Chrome [HAR file](http://www.softwareishard.com/blog/har-12-spec/) قياسيًا — الصيغة نفسها، وبنية JSON نفسها. ويستطيع [`page.routeFromHAR` في Playwright](https://playwright.dev/docs/mock#mocking-with-har-files) إعادة تشغيله، لأن HAR صيغة معيارية بصرف النظر عمّن سجّلها.

هذا هو الأسلوب الذي ألجأ إليه حين أنقّح مشكلة في الإنتاج وأريد التقاط جلسة الشبكة *بالضبط* التي أنظر إليها. فأنا أصلًا في DevTools. وتبويب Network مفتوح أصلًا. زر أيمن، حفظ، انتهينا. لا رايات سطر أوامر، ولا سقالات اختبار.

لكن ثمّة فجوة ذات معنى بين «سجّلت Chrome HAR file» و«تستطيع Playwright إعادة تشغيل HAR file هذا بنظافة في اختبار». وفيما يلي أمور قليلة يجب الحذر منها:

**الحركة الإضافية.** تسجّل Chrome *كل* شيء — طلبات الإضافات، وعمليات جلب Service Worker، وطلبات CORS `OPTIONS` الاستباقية، وأيقونات favicon، ونداءات التحليلات. وتتجاهل Playwright مدخلات HAR التي لا يطابقها أي طلب اختبار، فالمدخلات الإضافية غير ضارة. لكن المشكلة الحقيقية في الاتجاه *المعاكس*: أن يصدر اختبارك طلبًا *ليس* في الـ HAR الذي سجّلته Chrome (لأن بيئة الاختبار ترسل ترويسات مختلفة أو تسلسل معاملات الاستعلام بترتيب مختلف). تلك مدخلة ناقصة، ويفشل الاختبار بـ «request not found in HAR».

**الترويسات والكوكيز.** يحتوي HAR مسجّل بـ Chrome على كوكيز جلستك الحقيقية، ورموز مصادقتك الحقيقية، وأي ترويسات أرسلها متصفحك. وإذا أودعت الـ HAR في المستودع دون تنقيته أولًا، فقد أودعت بيانات اعتماد في نظام التحكم بالإصدارات. والأسلوب البرمجي يعاني هذه المشكلة أيضًا، لكنها أسوأ مع Chrome لأن جلسة متصفح يدوية تحمل عادةً *حالة محيطة أكثر* — إضافات متصفح تحقن ترويسات، وكوكيز تحليلات طرف أول، وأشياء لا تدرك حتى أنها تُرسَل.

**ترتيب الطلبات.** تسجّل Chrome الطلبات بالترتيب الذي انطلقت به فعلًا. وإذا أطلق تطبيقك ثلاثة نداءات API متزامنة، فقد تسجّلها Chrome بترتيب مختلف عن ترتيب إعادة تشغيل Playwright لها، تبعًا للتوقيت. و[تطابق Playwright على الـ URL والطريقة](https://playwright.dev/docs/mock#mocking-with-har-files)، لا على التسلسل، فعادةً ليست مشكلة — لكن إذا أصدر تطبيقك الطلب نفسه مرتين بحمولتين مختلفتين، فقد يهمّ الترتيب.

**متى تلجأ إلى هذا:** حين تكون أصلًا في Chrome تنقّح شيئًا وتريد التقاط الجلسة كما هي. أو حين تحتاج HAR من بيئة إنتاج لا تستطيع تشغيل Playwright فيها. وخطّط لمراجعة الملف قبل الإيداع — نقِّ **credentials (بيانات الاعتماد)**، وتوقّع بعض التنظيف إذا اختلفت بيئة الاختبار عن Chrome.

> **تحذير**
>
> لن يعمل HAR مسجّل مقابل أصل واحد (مثلًا `api.example.com`) في بيئة اختبار تصدر طلبات إلى أصل مختلف (مثلًا `localhost:5173`). فـ glob الـ `url` لا يبوّب إلا الطلبات المؤهلة لمعالجة HAR — ولا يعيد كتابة الـ URLs ولا يخفّف المطابقة. وHAR files المسجّلة في الإنتاج تعمل مع واجهات API خارجية يخاطبها الاختبار بالـ URL نفسه، لا مع طلبات تذهب إلى مضيف مختلف. وفي سيناريوهات اختلاف النطاق، تكون `page.route` مع معالج مخصص هي الأداة الصحيحة.

## A comparison (مقارنة)

|  | برمجيًا (`routeFromHAR`) | سطر أوامر Playwright (`--save-har`) | Chrome DevTools |
| --- | --- | --- | --- |
| **يحتاج اختبارًا أولًا** | نعم | لا | لا |
| **يلتقط ما يحتاجه الاختبار بالضبط** | نعم | مع `--save-har-glob` | لا — يلتقط كل شيء |
| **خطر credentials** | متوسط | متوسط | مرتفع |
| **ضجيج إضافي في الـ HAR** | أدنى | يعتمد على الـ glob | مرتفع |
| **جيد للاستكشاف** | لا | نعم | نعم |
| **جيد لتنقيح الإنتاج** | لا | لا | نعم |

## Scrubbing credentials (تنقية بيانات الاعتماد)

كل أسلوب تسجيل يلتقط بيانات اعتماد. فالتسجيل البرمجي وتسجيل سطر الأوامر يلتقطان ما يرسله مستخدم اختبارك. أما Chrome فيلتقط جلستك *الحقيقية*. وقبل إيداع أي HAR، ابحث في الـ JSON عن `authorization` و`cookie` و`set-cookie` و`token` و`session` و`api-key` و`secret`. وتختبئ credentials في ثلاثة مواضع داخل مدخلة HAR: ترويسات الطلب، وترويسات الاستجابة (`Set-Cookie`)، وأجسام الطلب أو الاستجابة (تبادلات رموز OAuth، ومفاتيح API كمعاملات استعلام).

وأكثر سير عمل أمانًا هو استخدام مستخدم اختبار مخصص ببيانات اعتماد يمكن التخلّص منها — الحساب نفسه الذي ينشئه [إعداد حالة التخزين](https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication) لديك (مثل `alice@example.com`). وإذا كان الـ HAR يحتوي جلسة ذلك المستخدم التجريبي فقط، فلا يوجد شيء حقيقي يحتاج إلى تنقية.

وحين تحتاج فعلًا إلى التنقية، استخدم سكربتًا يحلّل الـ HAR كـ JSON — لا `sed` ولا تعبيرًا نمطيًا، فهما هشّان أمام JSON المتداخل. امشِ على `entries[].request.headers` و`entries[].response.headers`، واستبدل القيم الحساسة بـ `"REDACTED"`، و**أعد دائمًا تشغيل الاختبار في وضع إعادة التشغيل بعد التنقية** للتحقق من أن الـ HAR ما زال يعمل.

> **تحذير**
>
> يستثني [درس فحص الأسرار](https://stevekinney.com/courses/self-testing-ai-agents/secret-scanning-with-gitleaks) مجلد `tests/fixtures/` من gitleaks افتراضيًا. وهذا يعني أن الماسح *لن* يلتقط credentials في HAR files المودعة. فالمراجعة اليدوية قبل الإيداع هي البوابة الوحيدة.

## My default workflow (سير عملي الافتراضي)

لمجموعة اختبارات Shelf، أستخدم التسجيل البرمجي في كل شيء. وسير العمل مباشر:

اكتب الاختبار مع فحص متغيّر البيئة `UPDATE_HARS`. شغّله مرة مع `UPDATE_HARS=1` مقابل الـ API الحقيقي. أودِع الـ HAR. شغّله مرة أخرى بلا متغيّر البيئة للتحقق من أن إعادة التشغيل تعمل. هذا كل شيء.

وألجأ إلى أسلوب سطر الأوامر حين أكتب اختبارات لميزة جديدة وأريد فهم شكل الطلب/الاستجابة قبل أن أكتب التأكيدات. سجّل جلسة يدوية، وافتح الـ HAR في محرّري، وانظر بالضبط ما تعيده الـ API، *ثم* اكتب الاختبار.

وألجأ إلى Chrome DevTools حين أحقّق في خطأ في الإنتاج وأريد أخذ جلسة الشبكة بينما ما زلت أستطيع إعادة إنتاجه. ذلك الـ HAR لن يدخل مجموعة الاختبارات مباشرة — إنه دليل. قد أستخدمه مرجعًا لكتابة تسجيل برمجي سليم لاحقًا، أو قد أحتفظ به فقط توثيقًا لشكل الخطأ.

> **نصيحة**
>
> أي أسلوب تستخدم، راجع الـ HAR قبل الإيداع. راجع قسم التنقية أعلاه لتعرف عمّا تبحث وأين تختبئ credentials.

## Additional reading (قراءات إضافية)

- [تسجيل HAR files لعزل الشبكة](https://stevekinney.com/courses/self-testing-ai-agents/recording-hars-for-network-isolation)
- [اعتراض الشبكة القائم على المسارات](https://stevekinney.com/courses/self-testing-ai-agents/route-based-network-interception)
- [الحالة الحتمية وعزل الاختبار](https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation)
- [مصادقة حالة التخزين](https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication)
- [حلقات التحقق الليلية](https://stevekinney.com/courses/self-testing-ai-agents/nightly-verification-loops)
