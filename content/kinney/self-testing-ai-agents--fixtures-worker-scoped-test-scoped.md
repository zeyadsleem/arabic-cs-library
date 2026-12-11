---
title: "Fixtures: Worker-Scoped, Test-Scoped, and the Trap Between Them (التجهيزات: على مستوى العامل، وعلى مستوى الاختبار، والفخّ بينهما)"
lang: ar
source: "https://stevekinney.com/courses/self-testing-ai-agents/fixtures-worker-scoped-test-scoped"
---

أول `test.extend` تكتبه يبدو كالسحر. خمسة اختبارات تنطوي في توقيع واحد نظيف بلا `beforeEach`، ويقصر **spec file (ملف المواصفات)**، وتشعر أنك ساحر. والخامس يبدو كقفص. الوكلاء يعشقون **fixtures (التجهيزات)** لأنها تطوي الإعداد، *ويعشقونها* أيضًا لأن **fixture (التجهيزة)** مكان رائع لإخفاء الحالة. والـ hidden state هي كيف تصبح مجموعات الاختبار بطيئة ومتذبذبة ويستحيل التفكير فيها.

فلنتحدّث إذن عمّا هي الـ fixtures فعلًا، ومتى تلجأ إليها، والخطأين المحددين الذين سيرتكبهما الوكلاء إن لم تضع قضبانًا حول هذا.

مختبر Shelf لهذا الدرس ملموس عن قصد: نقطة البداية في `tests/labs/fixtures/fixtures.ts`، والمجلد المرجعي `tests/labs/fixtures/`، وspec file الممارس هو `fixtures-lab.spec.ts`. ولا تشحن نسخة Shelf الانطلاقية إعدادًا أو سكربتًا مخصصًا للمختبر في هذه الشريحة، لذا يطلب منك المختبر عزله بنفسك بإعداد مؤقت أو أمر ضيق مكافئ. وعمليًا يعني ذلك عادةً نسخ `playwright.config.ts` الجذري إلى `playwright.lab.local.config.ts` مؤقت وحذف تجاهل `tests/labs/fixtures/**` وحده. أبقِ أسماء الملفات هذه في ذهنك وأنت تقرأ بقية الدرس، لأن المختبر يطلب منك إعادة هيكلة الشيء الحقيقي لا اختراع مثال لعبة.

## What a fixture actually is (ما هي التجهيزة فعلًا)

كل اختبار Playwright كتبته يومًا يستخدم fixtures أصلًا. `page` و`context` و`browser` و`request` — ليست متغيرات عامة يمنحك إياها الإطار. إنها *fixtures*. تفحص Playwright الوسائط التي تفكّكها دالة اختبارك، وتبحث عن تعريفات الـ fixtures المطابقة، وتشغّلها (بترتيب التبعيات، مع **teardown (التفكيك)**)، وتسلّم النتائج لاختبارك. و`test.extend` هي طريقتك لإضافة تجهيزاتك إلى ذلك النظام.

```typescript
import { test as base } from '@playwright/test';

export const test = base.extend<{ seededReader: { email: string } }>({
  seededReader: async ({}, use) => {
    await use({ email: 'alice@example.com' });
  },
});
```

هذا هو الشكل. تتلقى دالة الـ fixture *الـ fixtures الأخرى* التي تعتمد عليها (وهذه لا تعتمد على شيء، ومن هنا الـ teardown الفارغ) ونداء `use`. وأي شيء تمرّره إلى `use` هو ما يحصل عليه اختبارك حين يطلب `seededReader`. وكل ما بعد `await use(...)` هو teardown.

> **الـ teardown الفارغ**
>
> ستصرخ قاعدة `no-empty-pattern` في ESLint بشأن `async ({}, use) =>`. إما أن تعطّلها سطريًا أو تبني الـ fixture لتعتمد على `request` أو `browser` على الأقل. فشكل الكائن الفارغ هو صيغة Playwright الاصطلاحية — لا تخترع حلًا بديلًا يخفي حقيقة أنها fixture.

## Teardown is the whole point (التفكيك هو كل الفكرة)

هنا أرى الوكلاء يخطئون في هذا بانتظام. يرون إعداد الـ fixture، ويتركون تفكيكها، فينتهون بحالة تتسرّب إلى الاختبار التالي. فنداء `use` *هو* الفاصل بين الإعداد والـ teardown. وكل ما قبل `use` يعمل قبل الاختبار. وكل ما بعده يعمل بعده.

```typescript
seededShelf: async ({ request }, use) => {
  await resetShelfContent();
  await use(request);
  await resetShelfContent(); // teardown: leaves the server clean
};
```

`resetShelfContent` الثاني هو ما سينساه الوكيل. وهذه هي طريقة الفشل التي تكلفك يومًا: الاختبار التالي يرث أي حالة تركها هذا الاختبار. فيبدو العرَض كتذبذب. والسبب نصف teardown ناقص. والإصلاح أربعة أحرف: كلمة `await` في سطر لم يكن موجودًا.

ونسخة «الـ await المفقود» أسوأ. فإذا كان الـ teardown موجودًا لكنه غير مُنتظَر، حسبت Playwright أن الـ fixture انتهت ومضت. فيتسابق الـ teardown مع إعداد الاختبار التالي، فتحصل على فساد حالة لا يظهر إلا تحت الحمل. انتظر تفكيكك بـ `await` دائمًا. دائمًا.

## Fixture composition is where it clicks (تركيب التجهيزات هو حيث يترسّخ النموذج الذهني)

تستطيع fixture أن تعتمد على fixture أخرى. هذا كل شيء. هذه هي الميزة. يبدو صغيرًا، وهو أنفع شيء واحد في المنظومة كلها:

```typescript
authenticatedRequest: async ({ playwright }, use) => {
  const context = await playwright.request.newContext({
    storageState: 'playwright/.authentication/user.json',
  });
  await use(context);
  await context.dispose();
};
```

الآن أي اختبار يطلب `authenticatedRequest` يحصل على `APIRequestContext` يحمل أصلًا **session cookie (كوكي جلسة)** القارئ. لم تكن مضطرًا لتسجيل الدخول من جديد. ولم تكن مضطرًا لقراءة ملف **storage state (حالة التخزين)** بنفسك. ركّبت fixture على أخرى، فحصل المستدعي على شيء أعلى مستوى مما تمنحه Playwright جاهزًا.

هذه هي اللحظة التي يترسّخ فيها النموذج الذهني: تجهيزاتك وfixtures Playwright المدمجة لها الشكل نفسه. تستطيع البناء فوقها، و — كما يوضّح القسم التالي — تستطيع حتى استبدالها.

## Overriding built-in fixtures (تجاوز التجهيزات المدمجة)

`page` و`context` و`browser` في Playwright هي نفسها fixtures معرّفة في `test` الأساسي. تستطيع تجاوزها بـ `test.extend`، فيصبح فجأة كل ما كان صحيحًا في تجهيزاتك المخصصة صحيحًا في fixtures الإطار.

نسخة Shelf المكتملة بملفات تشخيص الفشل تفعل هذا بالضبط. فبعد مختبر ملفات التشخيص، سيتجاوز `tests/fixtures.ts` لديك `page` ليمرّر أخطاء وحدة تحكّم المتصفح وطلبات الشبكة الفاشلة إلى stderr، فتظهر في مبلّغ `list`، وتقرير HTML، وملف تشخيص JSON:

```typescript
export const test = base.extend({
  page: async ({ page }, use) => {
    page.on('console', (message) => {
      if (message.type() === 'error') {
        console.error(`[browser error] ${message.text()}`);
      }
    });
    await use(page);
  },
});
```

لاحظ الشكل. `page: async ({ page }, use)` — الـ fixture *مسماة* `page` و*تعتمد على* `page`. ذلك الـ `page` الثاني هو المدمج. فالـ fixture تغلّف المدمج وتسلّم نسخة مزخرفة للاختبار. وكل مواصفة تستورد `test` من هذا الملف تحصل على تمرير أخطاء وحدة التحكّم مجانًا. لا دالة غلاف. لا `beforeEach`. لا شرح في وصف الـ PR.

وإعادة التأطير التي أريدك أن تستوعبها: حين تجد نفسك تكتب دالة مساعدة تغلّف `page`، توقف. لا تحتاج إلى غلاف. تحتاج إلى تجاوز.

## Report ergonomics are part of the design (هندسة التقارير جزء من تصميم التجهيزة)

لا تشكّل الـ fixtures بيئة الاختبار وحدها. بل تشكّل أيضًا التقرير الذي يقرأه الوكيل لاحقًا.

تمنحك [وثائق الـ fixtures](https://playwright.dev/docs/test-fixtures) بضع أدوات تحكّم أنفع مما تبدو:

- `box: true` يخفي fixtures المساعدة المزعجة من التقرير
- `box: 'self'` يخفي fixture الغلاف مع إبقاء خطواتها الداخلية ظاهرة
- `title` يمنح الـ fixture اسمًا بشريًا مفيدًا في الأخطاء والتقارير

وهذا يعني أن fixture بنية تحتية قليلة الإشارة يمكن أن تبقى بعيدًا عن الطريق، بينما fixture عالية الإشارة تعرّف نفسها بوضوح بدلًا من الظهور كعصيدة إعداد مجهولة.

## Test-scoped versus worker-scoped (محدودة بالاختبار مقابل محدودة بالعامل)

> **قاعدة من سطر واحد**
>
> اجعل الـ fixture **worker-scoped (محدودة بالعامل)** فقط حين تكون البيانات *للقراءة فقط* و*مكلفة* معًا. وإلا فtest-scoped.

الـ fixtures test-scoped افتراضيًا: تعمل جديدة لكل اختبار وتتفكك بعده. وتتيح لك Playwright أيضًا تحديد نطاق الـ fixture بالعامل، أي أنها تعمل مرة واحدة لكل عامل وتُشارك بين كل اختبار ينفّذه ذلك العامل. والصيغة هي مجموعة:

```typescript
constantsFromEnv: [
  async ({}, use) => {
    const data = await loadExpensiveReadOnlyThing();
    await use(data);
  },
  { scope: 'worker' },
];
```

الفخّ: أي شيء قابل للتغيير يصبح تسرّب حالة حين ترفعه إلى **worker scope (نطاق العامل)**. فfixture «الرف المزروع» التي تعدّل قاعدة البيانات أسوأ مرشح ممكن، لأن كل اختبار في ذلك العامل يرى الحالة المعدّلة نفسها. فينجح الاختبار الأول، ويفشل الثاني لأن الأول أضاف كتابًا، وتقضي ساعة تحاول معرفة لماذا لا يصلح `test.describe.configure({ mode: 'serial' })` لذلك. (لن يصلح. فنطاق الـ fixture هو المشكلة.)

سيمدّ الوكلاء أيديهم إلى worker scope لجعل المجموعة أسرع. لا تدعهم يفعلون ذلك دون تبرير من سطر واحد: هل البيانات للقراءة فقط، وهل هي مكلفة بما يكفي لتستحق النطاق المشترك؟ إذا كان أي الجوابين لا، فهي test-scoped.

## When NOT to fixturize (متى *لا* تجعل الشيء تجهيزة)

إذا كانت مساعدة تُستخدم في اختبار واحد، فهي دالة مساعدة، لا fixture. فالـ fixtures تستحق تعقيدها بأنها تُشارك بين الاختبارات وبأنها تملك الـ teardown. والسطر الواحد الذي ينشئ ثابتًا ليس fixture. والدالة التي تستوردها في مواصفة واحدة ليست fixture. فاحتفال `test.extend` موجود للحالات التي يكون فيها *ذلك* الاحتفال أرخص من البديل.

والنمط المضاد المحدد الذي أراه أكثر من غيره: يكتب وكيل «fixture» لا تفعل شيئًا سوى نداء `page.goto('/shelf')` وتأكيد عنوان. تلك ليست fixture. ذلك سطر شيفرة. احذفه، وضع الملاحة مباشرة في الاختبار، فيتقلّص ملف تجهيزاتك بالثلث.

## The agent rules (قواعد الوكيل)

```markdown
## Playwright fixtures

- Name fixtures after what they _provide_, not what they _do_ (`seededReader`, not `setupUser`).
- Every fixture that mutates state has a teardown half after `await use(...)`, and the teardown is awaited.
- Worker-scope a fixture only when the data is read-only AND expensive enough to justify sharing it. Add a one-line comment justifying the choice.
- If a "fixture" is used in exactly one test, it's a helper function. Move it out of the fixtures file.
- Override Playwright's built-in `page`/`context`/`browser` with `test.extend` when the wrapper would otherwise be a helper. Don't reinvent a wrapper when an override already exists.
- Use fixture report ergonomics on purpose: hide noisy fixtures with
  `box`, use `box: 'self'` when only the wrapper is noise, and give
  important fixtures a human `title`.
```

## The thing to remember (الشيء الذي يجب تذكّره)

الـ fixture كائن مع teardown. الشكل سهل؛ والانضباط صعب. فإذا كتبت fixture واحدة نسيت نصفها الثاني، فالثمن اختبار متذبذب بعد ست ساعات. وإذا كتبت fixture واحدة وتركتها worker-scoped على حالة قابلة للتغيير، فالثمن ظهيرة اليوم التالي بأكملها. والقضبان أعلاه موجودة لأنني دفعت الفاتورتين.

## Additional reading (قراءات إضافية)

- [حكاية الانتظار](https://stevekinney.com/courses/self-testing-ai-agents/the-waiting-story) — حيث يُثمر انضباط الـ teardown في هذا الدرس، لأن fixture «ازرع ثم أعد الضبط» هي النسخة *الصحيحة* من «انتظر حتى يصبح التطبيق جاهزًا».
- [الحالة الحتمية وعزل الاختبار](https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation) — الدرس الذي قدّم `resetShelfContent` و`seedFreshDatabase`، وهما المساعدتان التي تركّب عليهما معظم هذه الـ fixtures.
- [اختبارات API وUI الهجينة](https://stevekinney.com/courses/self-testing-ai-agents/api-and-ui-hybrid-tests) — الدرس الذي تظهر فيه fixture `request` أول مرة كـ«شيء تستطيع نداءه في اختبار»، قبل أن يطلب منك هذا الدرس تركيبها.
