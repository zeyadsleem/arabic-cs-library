---
title: "Where Fixtures Actually Help (أين تساعد التجهيزات فعلًا)"
lang: ar
source: "https://stevekinney.com/courses/self-testing-ai-agents/where-fixtures-actually-help"
---

حين تتعلّم معظم الفرق [`test.extend`](https://playwright.dev/docs/test-fixtures)، تكون تعرف *كيف* تكتب **fixture (التجهيزة)**، وما زالت لا تعرف *أين* تستخدمها. وهكذا ينتهي بك الأمر بملف **fixtures (التجهيزات)** مليء بأسطر مفردة مُمجَّدة، وحالة غامضة، وثلاث دوال مساعدة مختلفة كلها تنتقل إلى الصفحة نفسها. لقد فعلت هذا. يبدو مرتبًا تمامًا إلى أن تبدأ المجموعة بالكذب عليك.

كان [درس الـ fixtures](https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped) السابق عن النطاق والتفكيك. هذا الدرس عن الرائحة. تحديدًا: أي أنواع المشكلات تحلّها الـ fixture جيدًا في تطبيق حقيقي، وأي أنواع تحلّها بسوء، وكيف تتعرّف على الفرق قبل أن يتحوّل ملف تجهيزاتك إلى درج خردة.

## The question a fixture should answer (السؤال الذي ينبغي أن تجيب عنه التجهيزة)

الـ fixture الجيدة تجيب عن أحد أربعة أسئلة:

- من يجسّده هذا الاختبار؟
- بأي حالة يبدأ التطبيق؟
- أي رؤية إضافية يحتاجها الاختبار؟
- أي بيئة يحتاج المتصفح أن يصدّقها؟

إن لم يجب إعدادك عن أحد تلك الأسئلة، فالأرجح أنه ليس fixture. الأرجح أنه دالة مساعدة، أو طريقة **page object (كائن صفحة)**، أو سكربت زرع، أو مجرد سطر شيفرة ينبغي أن يبقى في الاختبار.

> **اختبار رائحة معقول**
>
> إن ظل الاسم يظهر في توقيعات الاختبارات عبر ملفات متعددة، فقد يستحق ذلك الاسم أن يصبح fixture. وإن ظهر مرة واحدة فقط، فأبقِه محليًا.

## Actor fixtures (تجهيزات الفاعل)

هذه أوضح فئة fixtures، وهي أيضًا الأسرع في دفع الإيجار. فكثيرًا ما تحتاج الاختبارات إلى التصرّف كـ*نوع* محدد من المستخدمين: قارئ مُوثَّق، أو عميل API إداري، أو سياق متصفح مجهول، أو عميل مميز مع أعلام ميزات مفعّلة.

هذه أرض الـ fixtures لأن الشيء المشترك ليس «الخطوات» بل *الهوية*. يفترض هذا المثال أنك اتبعت أصلًا مختبر [المصادقة بحالة التخزين](https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication) ولديك ملف `user.json` على القرص — ونسخة Shelf الانطلاقية الجديدة لا تشحنه:

```typescript
import { test as base } from '@playwright/test';

type ReaderFixtures = {
  authenticatedReaderPage: import('@playwright/test').Page;
};

export const test = base.extend<ReaderFixtures>({
  authenticatedReaderPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'playwright/.authentication/user.json',
    });

    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});
```

الجزء المهم ليس أن الـ fixture تفتح صفحة. الجزء المهم أن الـ fixture تمنح الاختبار *متصفحًا على شكل قارئ*. وحين يظهر ذلك المفهوم في خمس أو ست مواصفات، تصبح الـ fixture أرخص من تكرار إعداد السياق في كل مكان.

وهنا أيضًا تتألّق fixtures [`APIRequestContext`](https://playwright.dev/docs/api/class-apirequestcontext). فإن كان اختبارك يحتاج فاعلًا إداريًا على الجانب بينما يبقى المتصفح مسجّلًا كقارئ، فالـ fixture التي تسلّمك عميل API مُوثَّقًا هي أنظف نسخة من النمط. و[درس APIRequestContext](https://stevekinney.com/courses/self-testing-ai-agents/api-request-context-beyond-storage-state) هو أساسًا هذه الفكرة ممطوطة إلى سير عمل كامل.

## State fixtures (تجهيزات الحالة)

توجد fixture الحالة لتجيب: *في أي عالم يبدأ هذا الاختبار؟* رف مزروع. سلة فارغة. حساب باشتراك منتهٍ. كتاب مُقيَّم أصلًا. علم ميزة مفعّل أصلًا.

هنا أرى أكبر قلّة استخدام. فالفرق تمدّ يدها إلى الـ fixtures حين تريد صفحة مُوثَّقة، لا حين تريد **deterministic state (حالة حتمية)**. وهذا مقلوب. فالمصادقة رفاهية. والحالة الحتمية بقاء.

أبسط نسخة كاملة تبدو هكذا:

```typescript
import { test as base } from '@playwright/test';

type StateFixtures = {
  seededShelf: void;
};

export const test = base.extend<StateFixtures>({
  seededShelf: async ({ request }, use) => {
    await resetShelfContent();
    await use();
    await resetShelfContent();
  },
});
```

الاختبار الذي يستهلكها لا يهمّه *كيف* زُرع الرف. يهمّه أن يبدأ الرف من مكان معروف، ويترك للاختبار التالي غرفة نظيفة خلفه. وهذا عقد fixture مثالي.

حيث تصبح هذه مفيدة بشكل خاص في تطبيق حقيقي:

- إعادة ضبط قاعدة البيانات قبل كل اختبار يغيّر حالة التطبيق
- زرع حالة أعمال محددة، مثل قارئ كتبه متأخرة أو فريق له فاتورة فاشلة واحدة
- تركيب أعلام ميزات أو إسنادات تجارب يقرأها التطبيق عند الإقلاع
- تثبيت ساعة أو لغة ثابتة كي تتوقف التواريخ النسبية عن الانزياح بين التشغيلات
- التحميل المسبق لبدائل اختبار لجهات خارجية، مثل نقطة نهاية webhook وهمية أو معالج تحليلات جاهز

الخطأ الشائع أن تجعل الـ fixture محددة أكثر من اللازم. فـ`readerWithTwoUnreadBooksAndOneDraftReview` ليس تجريدًا قابلًا لإعادة الاستخدام. أما `seededReader` و`seededShelf` فالأرجح أنهما كذلك. ضع تفصيل النطاق في دالة الزرع المساعدة، لا في اسم fixture من سبع كلمات.

## Instrumentation fixtures (تجهيزات القياس)

بعض الـ fixtures موجودة لأن الاختبار يحتاج *رؤية* أكثر، لا إعدادًا أكثر. وfixture `page` المتجاوَزة في [Shelf](https://github.com/stevekinney/shelf-life) هي المثال الذي أعود إليه لأنها مملّة بالطريقة الصحيحة تمامًا: فهي تمرّر أخطاء وحدة تحكّم المتصفح وطلبات الشبكة الفاشلة كي يراها المشغّل وتقرير HTML وملف تشخيص الفشل جميعًا.

ذلك النمط يتوسّع أفضل مما يظن الناس.

من fixtures القياس المفيدة:

- `page` مغلّفة تمرّر خرج `console.error` إلى stderr
- `page` أو `context` مغلّفة تسجّل الطلبات الفاشلة مع الطريقة وURL ونص الخطأ
- fixture `request` تسجّل نداءات API الرئيسية من أجل ملفات تشخيص الفشل
- fixture صفحة تركّب مراقبات خاصة بالاختبار لعلامات الأداء أو أخطاء جانب العميل
- fixture ترفق عناصر إضافية بـ`testInfo`، مثل حالة التطبيق المسلسلة عند الفشل

هذا من استخداماتي المفضلة للتجهيزات لأنه ينقل التشخيص خارج جسم الاختبار. فتبقى المواصفة تتحدث عن السلوك. وتجعل الـ fixture العناصر أفضل بهدوء.

[واجهة TestInfo](https://playwright.dev/docs/api/class-testinfo) هي السبب في أن هذه الفئة أقوى من «سجّل أشياء أكثر».

- `testInfo.outputPath()` يمنحك موقع ملف مؤقت آمنًا لكل اختبار
- `testInfo.snapshotPath()` يحلّ المكان الذي ينبغي أن تعيش فيه لقطة
- `testInfo.attach()` ينسخ الملفات إلى عنصر مرئي للمبلّغ
- `testInfo.retry` يخبرك بأي محاولة أنت الآن
- `testInfo.setTimeout()` يتيح للاختبار الجاري شراء وقت إضافي عن قصد

هذا بالضبط نوع الأشياء التي تنتمي إلى الـ fixtures لا إلى جسم الاختبار. إن أردت التسجيل الإضافي المكلف عند **retry (إعادة المحاولة)** فقط، فـ`testInfo.retry` هو المفتاح. وإن احتاجت دالة إعداد مساعدة وقتًا أطول لأنها تُقلع خدمة محلية، فـ`testInfo.setTimeout()` هو المكان الصادق لقول ذلك. وإن أردت ملف JSON لحالة التطبيق مُفرَّغًا عند الفشل، فـ`outputPath()` مع `attach()` هو الشكل.

## Environment fixtures (تجهيزات البيئة)

أحيانًا لا يحاول الاختبار تغيير حالة التطبيق على الخادم إطلاقًا. بل يحاول تغيير ما *يصدّقه المتصفح*. منطقة زمنية مختلفة. أذونات مختلفة. دعم الحافظة. حركة مقلّلة. اتصال مقابل عدم اتصال. واجهات API تجريبية لا يدعمها المتصفح مباشرة.

ذلك الإعداد ينتمي أيضًا إلى الـ fixtures حين يكون مشتركًا وقابلًا للتكرار:

```typescript
mobileReaderContext: async ({ browser }, use) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    colorScheme: 'light',
    timezoneId: 'America/Denver',
  });

  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await use(context);
  await context.close();
},
```

النموذج الذهني هنا بسيط: إن كان سياق المتصفح يحتاج إلى تشكيل بطريقة معينة قبل إقلاع التطبيق، فذلك التشكيل مرشح جيد لـfixture.

يتعمّق درس [**mocking (المحاكاة)** واجهات API في المتصفح](https://stevekinney.com/courses/self-testing-ai-agents/mocking-browser-apis) الجديد في الواجهات التي لا يصمّمها Playwright مباشرة. والنسخة القصيرة أن الـ fixtures بيت جيد لـ[`browserContext.addInitScript()`](https://playwright.dev/docs/api/class-browsercontext#browser-context-add-init-script) وإعداد الأذونات لأن كليهما يحتاج إلى الحدوث *قبل* الملاحة.

## Boundary fixtures (تجهيزات الحدود)

تجلس هذه الفئة تمامًا عند **seam (الدرز)** بين تطبيقك وشيء خارجه: API، أو مزوّد مصادقة، أو عامل خلفي، أو بوابة دفع، أو فهرس بحث. ولا تريد fixture هنا دائمًا. لكن حين يظهر الـ seam نفسه في كثير من الاختبارات، تستطيع fixture أن تمنع المجموعة من التمدّد جانبيًا.

أمثلة:

- عميل API إداري مُوثَّق يزرع الحالة عبر HTTP بدلًا من نقرات الواجهة
- fixture mocking مسارات تحظر طلبات التحليلات أو الصور لكل اختبار في ملف
- fixture توجّه التطبيق إلى خادم بريد وهمي محلي أو مستقبل webhook
- fixture تُقلع سياق متصفح بجلسة مصادقة ملتقطة

هنا يبدأ التركيب بالشعور بالقوة. fixture تمنحك المتصفح المُوثَّق. وأخرى تمنحك حالة الواجهة الخلفية المزروعة. وثالثة تضيف التشخيص. وجسم الاختبار يطلب فقط العالم الذي يحتاجه ثم يمضي في شأنه.

## Things that should stay out of fixtures (أشياء ينبغي أن تبقى خارج التجهيزات)

والآن الجزء الممتع: الأشياء التي يظل الناس يحاولون تهريبها إلى `fixtures.ts`.

لا تصنع fixture من أجل:

- ملاحة لمرة واحدة مثل `page.goto('/settings')`
- تأكيدات مثل «افتح الصفحة وتحقق من ظهور العنوان»
- ثوابت صغيرة يستخدمها ملف اختبار واحد
- بواني بيانات خالصة لا تحتاج دورة حياة Playwright أو تفكيكًا
- دوال منطق أعمال مساعدة تستطيع العمل تمامًا خارج مشغّل الاختبارات
- طرق كائنات الصفحة متنكّرة في أزياء بنية تحتية مزيفة

إن كانت الشيفرة مجرد خطوات، فأبقِها خطوات. فالـ fixtures ليست «شيفرة مشتركة». الـ fixtures شيفرة مشتركة تحتاج رسم **dependencies (الاعتماديات)** ودورة حياة التفكيك في Playwright. وهذه مجموعة أصغر بكثير.

## A practical decision tree (شجرة قرار عملية)

حين أتردّد، هذا هو التسلسل الذي أستخدمه:

1. هل يظهر هذا الإعداد في اختبارات أو ملفات متعددة؟
2. هل يحتاج إلى العمل قبل أن يبدأ جسم الاختبار؟
3. هل يحتاج إلى تفكيك بعد انتهاء جسم الاختبار؟
4. هل ينتج شيئًا سيطلبه الاختبار *بالاسم*؟

إن كان الجواب نعم على طول الطريق، فالأرجح أني أريد fixture.

إن انكسر الجواب عند الخطوة 1، فهي شيفرة مساعدة محلية.

إن انكسر الجواب عند الخطوة 3، فقد تبقى دالة مساعدة أو سكربت زرع بدلًا من fixture.

إن انكسر الجواب عند الخطوة 4، فالأرجح أني أحاول إخفاء سلوك بدلًا من كشف تبعية مفيدة.

## The agent rules (قواعد الوكيل)

```markdown
## Choosing fixtures

- Use a fixture when the shared concern is actor identity, deterministic
  starting state, browser environment, or diagnostics instrumentation.
- Name fixtures after what they provide (`seededShelf`, `adminRequest`,
  `authenticatedReaderPage`), not after the implementation steps.
- If the setup is used once, keep it in the test or move it to a helper.
- If the setup mutates state, the fixture owns teardown after `await use(...)`.
- Prefer composing two small fixtures over building one giant fixture that
  hides half the test's world behind a vague name.
- When a fixture exists for diagnostics, use `testInfo` on purpose:
  `outputPath`, `snapshotPath`, `attach`, `retry`, and `setTimeout`
  are the tools, not ad-hoc temp-file math.
```

## The thing to remember (الشيء الذي يجب تذكّره)

الـ fixtures ليست المكان الذي تذهب إليه الشيفرة المشتركة. الـ fixtures هي المكان الذي تذهب إليه *dependencies الاختبار* المشتركة. الفاعل، والحالة، والبيئة، والتشخيص. تلك هي الدلاء الأربع. ابقَ داخلها تجعل الـ fixtures المجموعة أصغر وأوضح وأكثر حتمية. وتِه خارجها فتحصل على مقبرة دوال مساعدة بأخطاء تفكيك.

## Additional reading (قراءات إضافية)

- [الـ fixtures: على مستوى العامل، وعلى مستوى الاختبار، والفخّ بينهما](https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped)
- [APIRequestContext: ما بعد حالة التخزين](https://stevekinney.com/courses/self-testing-ai-agents/api-request-context-beyond-storage-state)
- [الحالة الحتمية وعزل الاختبار](https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation)
- [mocking واجهات API في المتصفح](https://stevekinney.com/courses/self-testing-ai-agents/mocking-browser-apis)
