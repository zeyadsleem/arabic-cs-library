---
title: "Playwright Projects (مشاريع Playwright)"
lang: ar
source: "https://stevekinney.com/courses/self-testing-ai-agents/playwright-projects"
---

تبدأ معظم تهيئات Playwright بالطريقة نفسها: إعداد واحد، ومتصفّح واحد، وتشغيل كل شيء. ويظلّ ذلك مجديًا إلى أن تحتاج إلى شيء يحدث *قبل* تشغيل اختباراتك — تهيئة قاعدة بيانات ببيانات أولية، أو تسجيل الدخول، أو توليد **fixtures (التجهيزات)** اختبار. عند تلك النقطة تجد نفسك تحشو منطق التهيئة داخل خطّافات `beforeAll` وتأمل أن يخرج **execution order (ترتيب التنفيذ)** سليمًا. وهو يخرج سليمًا عادةً. إلى أن لا يخرج.

[projects Playwright](https://playwright.dev/docs/test-projects) هي الآلية التي تعالج هذا. **project (المشروع)** كتلة تهيئة مسمّاة داخل `playwright.config.ts`. ولكلّ منها إعداداته الخاصة — أي متصفّح يُستخدم، وأي ملفات اختبار تُطابَق، وأي `storageState` يُحمَّل — والأهم من ذلك: أي *projects أخرى* يعتمد عليها.

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});
```

حين تشغّل `npx playwright test`، يشغّل Playwright كل project في الإعداد. وفي هذه الحالة تُشغَّل المجموعة الكاملة مرّتين — مرّة في Chromium ومرّة في Firefox. وكل project معزول: له سياق المتصفّح الخاص به، وإعداداته الخاصة، ونتائجه الخاصة في التقرير.

هذا وحده مفيد، لكن القوة الحقيقية تظهر حين تضيف `dependencies`.

## Dependencies and execution order (الاعتماديات وترتيب التنفيذ)

يمكن للمشاريع أن تعلن اعتمادها على projects أخرى. فيبني Playwright رسمًا بيانيًا للاعتماديات ويضمن الترتيب. فإذا كان الـ project B يعتمد على الـ project A، انتهى A قبل أن يبدأ B. وإذا كان B وC يعتمدان معًا على A لكن لا يعتمد أحدهما على الآخر، فإنهما يعملان بالتوازي بعد انتهاء A.

```typescript
export default defineConfig({
  projects: [
    {
      name: 'setup',
      testMatch: /global\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      dependencies: ['setup'],
    },
  ],
});
```

```
flowchart TD
  A["setup"] --> B["chromium"]
  A --> C["firefox"]

  style A fill:#e1f5ff
  style B fill:#c8e6c9
  style C fill:#c8e6c9
```

يعمل project `setup` أولًا — دائمًا. ثم يعمل `chromium` و`firefox` بالتوازي. وإذا فشل `setup`، لم يبدأ أي من مشروعي المتصفّح. هذا **graph (الرسم البياني)** موجّه غير دوري، لا سلسلة خطّافات. أنت تعلن ما يعتمد على ما، ويستنتج Playwright الباقي.

## Why this matters more than it looks (لماذا يهمّ هذا أكثر ممّا يبدو)

النمط الذي ستراه بعد قليل في [المصادقة بـstorage state](https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication) يعتمد على هذا اعتمادًا كاملًا. الفكرة هي: project واحد يسجّل الدخول ويحفظ جلسة المتصفّح في ملف، وكل project آخر يحمّل ذلك الملف فتبدأ اختباراته وقد سُجّل الدخول إليها مسبقًا. بدون **dependencies (الاعتماديات)** الـ projects، لا ضمان أن يعمل تسجيل الدخول أولًا. ومعها، يصبح الأمر بنيويًا — لا حالة تسابق تنتظر أن تقع.

لكن المصادقة ليست إلا حالة الاستخدام الأكثر شيوعًا. الـ projects أيضًا هي طريقتك إلى:

- **تشغيل مجموعات اختبار مختلفة بإعدادات مختلفة.** project `smoke` يشغّل مجموعة فرعية سريعة عند كل دفع، وproject `full` يشغّل كل شيء ليلًا.
- **حصر الاختبارات في أدوار المستخدمين.** project للمستخدمين العاديين وآخر للمشرفين، كلٌّ منهما يحمّل ملف `storageState` مختلفًا.
- **الترشيح عبر `testMatch`.** يمكن للمشروع أن يطابق فقط الملفات في مجلد محدّد، أو فقط الملفات المطابقة لـregex. وهكذا تمنع ملفات التهيئة من العمل كاختبارات عادية.

## Good setup-project use cases (حالات الاستخدام الجيدة لمشاريع التهيئة)

إذا تركنا تهيئة قاعدة البيانات جانبًا للحظة، فإن **setup projects (مشاريع التهيئة)** مناسبة كلّما احتاج جزء من المجموعة إلى شرط مسبق قابل للتكرار يجب أن يحدث داخل مشغّل Playwright بدلًا من سكربت shell ارتجالي أو `beforeAll`.

- **توليد حالة متصفّح مصادَقة.** سجّل الدخول مرّة واحدة، واحفظ `storageState`، ودع الـ projects المعتمدة تعيد استخدامه.
- **إنشاء جلسات لأدوار مستخدمين مختلفة.** ابنِ جلسات مخزّنة منفصلة للقارئ، والمشرف، والمشرف العام، والدعم، أو أي مجموعات أخرى قائمة على الأدوار.
- **التحقّق من تدفّق شرط مسبق قبل أن تبدأ بقية المجموعة.** إن كان تسجيل الدخول أو التهيئة الأولى أو التنقّل الأولي معطوبًا، فافشل سريعًا وتخطَّ الاختبارات المعتمدة.
- **التقاط آثار متصفّح قابلة لإعادة الاستخدام.** ولّد ملف HAR، أو احفظ تنزيل ملف، أو أنشئ خط أساس للتتبّع، أو سجّل أي أثر آخر ينتجه المتصفّح وتستهلكه اختبارات لاحقة.
- **تجهيز ملفات أو مجلدات مؤقتة تعتمد عليها المجموعة.** أنشئ fixtures الرفع، أو مساحات عمل مؤقتة، أو تصديرات مسوّدة، أو ملفات تهيئة وقت التشغيل التي تتوقّع الاختبارات وجودها.
- **تشغيل خدمة محلية مساندة أو التحقّق منها.** أطلق خادمًا وهميًا خفيفًا، أو مستقبِل webhook، أو مصرف SMTP مزيفًا، أو مستمع استدعاءات راجعة، وتأكّد من سلامته قبل أن تعمل الـ projects المعتمدة.
- **تثبيت حالة تطبيق غير متعلّقة بقاعدة البيانات تعيش خارج سياق المتصفّح.** أنشئ ملفات رايات الميزات، أو مهّد طبقة تخزين مؤقت، أو سخّن فهرس بحث، أو اكتب ملفات إعداد تحتاجها بيئة الاختبار.
- **إنشاء موارد اختبار خارجية ينبغي مشاركتها بين مواصفات كثيرة.** ارفع تجهيزًا إلى تخزين الكائنات، أو سجّل مستأجرًا وهميًا، أو أصدر بيانات اعتماد مؤقتة لواجهة برمجة، أو أنشئ مساحة عمل معزولة مرّة واحدة لـproject كامل.
- **إعداد توقّعات خاصة ببيئة معيّنة.** ابنِ حزمة أصول للجوال فقط، أو مجموعة لقطات خاصة بلغة معيّنة، أو أي أثر آخر يعتمد عليه أحد تنويعات الـ project.
- **تضمين تهيئة مكلفة تُنفَّذ مرّة واحدة وكان تكرارها في كل ملف هدرًا.** فإن كان العمل بطيئًا لكنه حتمي، يبقيه **setup project (مشروع التهيئة)** ظاهرًا وقابلًا للتقرير دون تكراره في كل مواصفة.

الخيط المشترك: setup project مخصّص للشروط المسبقة الحقيقية والمشتركة والتي تستحق أن تُنمذَج صراحةً كعقدة في الرسم البياني.

## `testMatch` and `testDir` (إعدادا مطابقة الملفات)

إعدادان يتحكّمان في الاختبارات التي يشغّلها الـ project.

`testMatch` regex أو نمط glob يرشّح ملفات الاختبار. فإن أردت أن يشغّل الـ project سكربت التهيئة فقط، فوجّهه إلى ذلك الملف تحديدًا:

```typescript
{
  name: 'setup',
  testMatch: /authentication\.setup\.ts/,
}
```

`testDir` يحصر الـ project في مجلد. فإن كانت اختباراتك المصادَقة تعيش تحت `tests/authenticated/`، فيمكنك توجيه الـ project إلى ذلك المجلد والاستغناء عن التعبير النمطي:

```typescript
{
  name: 'authenticated',
  testDir: 'tests/authenticated',
  dependencies: ['setup'],
}
```

كلاهما اختياري. وإن لم تضبط أيًّا منهما، شغّل الـ project كل ما يعثر عليه `testDir` و`testMatch` في المستوى الأعلى من إعداد Playwright. عمليًا، تستخدم setup projects دائمًا تقريبًا `testMatch` لعزل ملف التهيئة، بينما تستخدم projects المتصفّحات الإعدادات الافتراضية أو تحصر النطاق بالمجلد.

## Teardown projects (مشاريع التفكيك)

للاعتماديات نظير: `teardown`. فإن كان setup project ينشئ شيئًا يحتاج إلى تنظيف — قاعدة بيانات مؤقتة، أو مستخدم اختبار، أو خدمة قيد التشغيل — فيمكنك توجيهه إلى project تفكيك يعمل *بعد* انتهاء كل الـ projects المعتمدة.

التفصيل المهم الذي تتجاوزه الوثائق عادةً هو أن منطق التفكيك يعيش في ملف اختبار Playwright عادي. إنه ليس استدعاءً راجعًا خاصًا مخبَّأً في مكان آخر من الإعداد. فـ`testMatch: /global\.teardown\.ts/` تعني «شغّل الملف الذي يطابق اسمه هذا النمط كـproject تفكيك».

```typescript
export default defineConfig({
  projects: [
    {
      name: 'setup',
      testMatch: /global\.setup\.ts/,
      teardown: 'cleanup',
    },
    {
      name: 'cleanup',
      testMatch: /global\.teardown\.ts/,
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },
  ],
});
```

في مستودع حقيقي، يبدو ذلك عادةً هكذا:

```
tests/
  global.setup.ts
  global.teardown.ts
  smoke.spec.ts
  authenticated.spec.ts
```

وملف التفكيك نفسه ليس إلا اختبار Playwright صغيرًا يزيل ما أنشأته التهيئة:

```typescript
// tests/global.teardown.ts
import { test as teardown } from '@playwright/test';

teardown('remove temporary database', async () => {
  // Delete the temp database, stop the local server, remove seeded users,
  // or whatever your setup project created.
});
```

هذا هو النموذج الذهني:

- يشير `setup` إلى `global.setup.ts`
- يشير `cleanup` إلى `global.teardown.ts`
- يشغّل Playwright كليهما لأنهما ملفا اختبار عاديان محصوران بنطاق الـ project
- وصلة `teardown: 'cleanup'` هي ما يخبر Playwright متى يشغّل ملف التنظيف

```
flowchart LR
  A["setup"] --> B["chromium"]
  B --> C["cleanup"]

  style A fill:#e1f5ff
  style B fill:#c8e6c9
  style C fill:#ffe0b2
```

execution order: يعمل `setup` أولًا، ثم `chromium`، ثم `cleanup`. وإن لم تكن بحاجة إلى تنظيف — وفي المصادقة لا تحتاجه عادةً، لأن setup project يكتب فوق ملف الحالة في كل تشغيل — فتخطّه. التفكيك موجود للحالات التي تتسرّب فيها حالة متبقية بين التشغيلات.

## Good teardown-project use cases (حالات الاستخدام الجيدة لمشاريع التفكيك)

مرّة أخرى، وباستثناء تنظيف قاعدة البيانات تحديدًا، تكون **teardown projects (مشاريع التفكيك)** منطقية حين ينشئ التهيئة شيئًا خارج فقاعة كل اختبار المعتادة، ويؤدي تركه وراءه إلى تلويث التشغيل التالي أو تسريب كلفة.

- **حذف الملفات أو المجلدات المؤقتة.** أزل fixtures الرفع، أو حزم التصدير، أو مساحات العمل المسوّدة، أو ملفات الإعداد المولّدة أثناء التهيئة.
- **إيقاف الخدمات المحلية المساندة.** أوقف واجهة برمجة وهمية، أو مستمع webhook، أو مصرف SMTP، أو أي عملية مساعدة أخرى بدأت من أجل المجموعة.
- **إبطال بيانات الاعتماد أو الرموز المؤقتة.** نظّف مفاتيح واجهة البرمجة قصيرة العمر، أو منحات المصادقة، أو الروابط الموقّعة، أو رموز الوصول إلى بيئة الاختبار المعزولة التي أُنشئت للاختبار.
- **إزالة الموارد الخارجية المنشأة لهذا التشغيل.** احذف عمليات رفع الكائنات، أو قوائم انتظار الرسائل، أو صناديق البريد، أو المستأجرين، أو مساحات عمل الاختبار، أو كائنات السحابة التي لا ينبغي أن تتراكم بين التشغيلات.
- **التراجع عن تبديلات رايات الميزات أو البيئة.** أعد ضبط الرايات، أو مفاتيح الإيقاف، أو تغييرات الإعداد البعيدة التي قُلبت من أجل project اختبار متخصّص.
- **مسح ذاكرات التخزين المؤقت أو الآثار المولّدة التي قد تلوّث التشغيل التالي.** أزل الفهارس المسخّنة، أو حزم الـ fixtures المترجمة، أو مجلدات تجهيز اللقطات، أو آثار المتصفّح المنزّلة.
- **تفكيك الأنفاق أو المستمعات أو العمليات الخلفية.** أغلق أنفاق ngrok، أو خوادم الاستدعاء الراجع المحلية، أو طبقات الوسيط، أو العمليات الفرعية طويلة العمر التي بدأت في التهيئة.
- **استعادة الحالة المشتركة في الأنظمة الخارجية.** أعد بيئة اختبار معزولة لطرف ثالث إلى حالة محايدة إن كان التهيئة قد اضطر إلى إنشاء كائنات دائمة خارج تطبيقك.
- **جمع التشخيصات النهائية وأرشفتها قبل الخروج.** اززم السجلات، أو ملفات التتبّع، أو مخرجات الخدمة، أو البيانات الوصفية للعمليات المساعدة التي لا توجد إلا بعد انتهاء الـ projects المعتمدة.
- **فرض التنظيف كجزء من رسم الـ dependencies بدلًا من معرفة متوارثة.** فإن كان التشغيل لا يكون صحيحًا إلا إذا حدث التنظيف، فنمذجه بنيويًا بـ`teardown` بدلًا من الأمل في أن يعمل سكربت shell لاحقًا.

الخيط المشترك: يستحق التفكيك هذه المراسم حين تكون المجموعة قد أنشأت شيئًا دائمًا أو مشتركًا أو مكلفًا بما يكفي ليصبح «اتركه هناك فقط» علةً في نهاية المطاف.

## Project-level overrides (تجاوزات مستوى المشروع)

يمكن لكل project أن يتجاوز الإعدادات المعرّفة في `defineConfig` الأعلى. يفيد ذلك حين تحتاج مجموعات مختلفة إلى درجات تسامح مختلفة:

```typescript
export default defineConfig({
  retries: 0,
  timeout: 30_000,
  projects: [
    {
      name: 'smoke',
      testMatch: /smoke\/.+\.spec\.ts/,
      retries: 2,
      timeout: 10_000,
    },
    {
      name: 'full',
      retries: 0,
      timeout: 60_000,
    },
  ],
});
```

يحصل project `smoke` على محاولتين إعادتين ومهلة أقصر لأنه يعمل عند كل دفع وتريده سريعًا ومتسامحًا. ويحصل project `full` على صفر محاولات إعادة ومهلة أطول لأنه يعمل ليلًا وتريد أن تعرف بكل فشل. القيم في المستوى الأعلى افتراضية — تتجاوزها الـ projects، ولا تدمج معها.

## Running a single project (تشغيل مشروع واحد)

أثناء التطوير، لا تريد دائمًا تشغيل الرسم البياني كاملًا. ويتيح لك العلم `--project` استهداف project واحد:

```bash
npx playwright test --project=chromium
```

لا يزال Playwright يحترم الـ dependencies — فإن كان `chromium` يعتمد على `setup`، عمل الاثنان. لكنه يتخطّى أي project لم تسمّه ولم يكن اعتمادية للمشروع الذي سمّيته.

وإن أردت تخطّي الـ dependencies بالكامل — مثلًا لأن التهيئة عملت سلفًا وملف الحالة ما زال طازجًا — فمرّر `--no-deps`:

```bash
npx playwright test --project=chromium --no-deps
```

الآن يعمل `chromium` فقط. لا تهيئة، ولا تفكيك، ولا حلّ للاعتماديات. هذا اختصار للتكرار المحلي، لا شيء تستخدمه في التكامل المستمر.

## Mini lab: seed Shelf with a setup project (مختبر مصغّر: زرع بيانات Shelf الأولية عبر مشروع تهيئة)

يصل هذا الدرس أبلغ إذا فعل رسم الـ dependencies شيئًا حقيقيًا. وفي Shelf، أصغر نسخة قابلة للتصديق هي هذه:

- project `setup` يزرع قاعدة البيانات من `tests/data/*.json`
- project معتمد يفتح صفحة الرفّ العامة لـ`alice`
- تثبت الواجهة أن الزرع نجح

يمنحك ذلك إحساسًا عمليًا بـ:

- كيف أن setup project ليس إلا ملف اختبار Playwright عاديًا
- كيف تضمن `dependencies` execution order
- كيف يمكن لـproject أن يهيّئ حالة يستهلكها project آخر

دون أن يدفعك بعد إلى تدفّق المصادقة الكامل بـstorage state.

### Goal (الهدف)

أضف ملف تهيئة صغيرًا في `tests/database.setup.ts`:

```typescript
import { test as setup } from '@playwright/test';
import { users, books, shelfEntries } from './data';
import { createUser, deleteAllUsers } from '../src/lib/server/users';
import { createBook, deleteAllBooks } from '../src/lib/server/books';
import { createShelfEntry, deleteAllShelfEntries } from '../src/lib/server/shelf-entries';

setup('seed starter data', async () => {
  await deleteAllShelfEntries();
  await deleteAllBooks();
  await deleteAllUsers();

  const createdUsers = new Map<string, { id: string }>();
  for (const record of users) {
    const created = await createUser(record);
    createdUsers.set(record.email, created);
  }

  const createdBooks = new Map<string, { id: string }>();
  for (const record of books) {
    const created = await createBook(record);
    createdBooks.set(record.openLibraryId, created);
  }

  for (const record of shelfEntries) {
    const user = createdUsers.get(record.userEmail);
    const book = createdBooks.get(record.bookOpenLibraryId);

    if (!user || !book) {
      throw new Error('Seed fixture references a missing user or book');
    }

    await createShelfEntry({
      userId: user.id,
      bookId: book.id,
      status: record.status,
      rating: record.rating,
    });
  }
});
```

ثم أضف مواصفة معتمدة صغيرة في `tests/public-shelf.spec.ts`:

```typescript
import { expect, test } from '@playwright/test';

test('public shelf shows the seeded reader shelf', async ({ page }) => {
  await page.goto('/shelf/alice');

  await expect(page.getByRole('heading', { name: /Alice Reader's shelf/i })).toBeVisible();
  await expect(page.getByText('Station Eleven')).toBeVisible();
  await expect(page.getByText('Piranesi')).toBeVisible();
});
```

ثم اربط الـ projects في `playwright.config.ts`:

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  testIgnore: ['**/labs/fixtures/**', '**/labs/broken-traces/**'],
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: true,
  },
  use: {
    baseURL: 'http://127.0.0.1:4173',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /database\.setup\.ts/,
    },
    {
      name: 'public-shelf',
      testMatch: /(smoke|public-shelf)\.spec\.ts/,
      dependencies: ['setup'],
    },
  ],
});
```

هذا أصغر عمدًا من درس الزرع الحتمي الكامل. أنت لا تبني هنا تجريد `tests/helpers/seed.ts` النهائي. أنت تثبت الرسم البياني فقط:

- project واحد يهيّئ الحالة
- project آخر يعتمد عليه
- يقرأ التطبيق تلك الحالة عبر صفحة حقيقية

### What to run (ما الذي تشغّله)

ابدأ بالاستكشاف:

```bash
npx playwright test --list
```

ينبغي أن ترى `database.setup.ts` تحت project `setup` والمواصفات العادية تحت `public-shelf`.

ثم شغّل الـ project المعتمد وحده:

```bash
npx playwright test --project=public-shelf
```

ينبغي أن يشغّل Playwright `setup` أولًا رغم ذلك بسبب حافة الاعتمادية.

ثم شغّل الرسم البياني كاملًا:

```bash
npx playwright test
```

### What this should teach you (ما الذي ينبغي أن يعلّمك إياه هذا)

- setup projects ملفات اختبار عادية، لا استدعاءات راجعة خاصة مخفية.
- `dependencies` هي ما يمنحك الترتيب، لا التوقيت المحظوظ.
- يصبح الوثوق برسم الـ projects أسهل بكثير حين يكون الأثر ظاهرًا في التطبيق نفسه.

### Acceptance criteria (معايير القبول)

- يُظهر `npx playwright test --list` كلا المشروعين `setup` و`public-shelf`
- يطابق `setup` فقط `tests/database.setup.ts`
- يعتمد `public-shelf` على `setup`
- ينجح `npx playwright test --project=public-shelf`
- لا تنجح `tests/public-shelf.spec.ts` إلا لأن رفّ القارئ المزروع موجود

### Stretch (تمرين إضافي)

إن أردت تكرارًا إضافيًا واحدًا:

- وسّع `public-shelf.spec.ts` لتؤكّد بطاقات الملخّص (`Books on shelf`، `Currently reading`)
- أضف تنويعة `admin-setup` تزرع مستخدمًا مشرفًا، ثم وجّه projectًا ثانيًا إلى اختبارات المشرفين وحدها لاحقًا
- أعد هيكلة منطق الزرع المضمّن إلى `tests/helpers/seed.ts` بعد أن تصل إلى درس الحالة الحتمية

ذلك التمرين الأخير هو الجسر إلى الطبقة التالية من الدورة: اليوم تلمس الرسم البياني، ولاحقًا تجعل الزرع قابلًا لإعادة الاستخدام.

## What not to do (ما الذي يجب ألّا تفعله)

بضعة أنماط تبدو معقولة لكنها تسبّب الألم:

- **لا تستخدم `globalSetup` للمصادقة.** ما زال Playwright يدعم `globalSetup`/`globalTeardown` كخيارات تهيئة في المستوى الأعلى، لكنها تعمل خارج مشغّل الاختبارات. وهذا يعني لا fixtures، ولا كائنات `page` أو `request`، ولا تكاملًا مع عارض التتبّع، ولا ظهورًا في تقرير HTML. أما *project* التهيئة فيمنحك كل ذلك. وقد [انتقلت وثائق Playwright بالكامل إلى النمط القائم على الـ projects](https://playwright.dev/docs/auth) في المصادقة، وينبغي أن تنتقل أنت أيضًا.
- **تذكّر ما تخسره مع `globalSetup`.** لا خطوات اختبار. ولا ملف تتبّع مرتبط بالتهيئة نفسها. ولا graph للتجهيزات. ولا مدخل تقرير يستطيع إنسان النقر عليه. setup project مملّ على أفضل وجه ممكن لأنه يبقى داخل نموذج المشغّل نفسه الذي تتبعه بقية المجموعة.
- **لا تنشئ projectًا لكل ملف اختبار.** الـ projects مخصّصة *لحدود التهيئة* — متصفّحات مختلفة، وأدوار مختلفة، وبيئات مختلفة. فإن تقاسم ملفا اختبار المتصفّح نفسه و`storageState` نفسها، فهما ينتميان إلى الـ project نفسه. وproject لكل ملف ليس إلا طريقة معقّدة لإعادة صنع ترشيح `testMatch`.
- **لا تنسَ أن الاعتمادية الفاشلة تتخطّى توابعها.** هذه ميزة لا علة — فإن فشل تسجيل الدخول، فلا فائدة من تشغيل الاختبارات المصادَقة. لكنها تعني أيضًا أن project تهيئة متقلّبًا سيتخطّى مجموعتك كلها بصمت. فإن رأيت «لم يُشغَّل أي اختبار» في التكامل المستمر، فافحص setup project أولًا.

## The mental model (النموذج الذهني)

فكّر في الـ projects كـgraph مصغّر للبناء. لكل عقدة اسم، ومجموعة مدخلات (أي اختبارات، وأي متصفّح، وأي `storageState`)، ومجموعة حواف (dependencies). يحلّ Playwright الرسم البياني، ويشغّل الجذور أولًا، ويوازي كل ما يمكن موازاته.

إن كنت قد استخدمت مشغّلات مهام بإعلانات dependencies — Make وTurborepo وNx — فهذه الفكرة نفسها مطبّقة على تنفيذ الاختبارات. الفرق أن نسخة Playwright صغيرة بما يكفي لتسع في ملف تهيئة واحد، ومركّزة بما يكفي لأن تحتاج نادرًا إلى أكثر من ثلاثة أو أربعة projects.

## Additional reading (قراءات إضافية)

- [المصادقة بـstorage state](https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication)
- [الحالة الحتمية وعزل الاختبارات](https://stevekinney.com/courses/self-testing-ai-agents/deterministic-state-and-test-isolation)
