---
title: "Solution (الحل)"
lang: ar
source: "https://stevekinney.com/courses/self-testing-ai-agents/add-post-deploy-smoke-checks-to-shelf-solution"
---

اختبار الدخان هو أصغر اختبار في المستودع. وهذا هو المقصود. كل شيء آخر في المجموعة يثبت أن التطبيق *يعمل*. هذا الاختبار يثبت أن التطبيق *شُحن*. بادئة Shelf لا تتضمنه، لذا فالحل هو الشيفرة التي تضيفها أثناء المختبر.

## What to add (ما يجب إضافته)

ثلاثة ملفات تحلّ في Shelf. لنستعرض كلًا منها.

### `tests/smoke/post-deploy.spec.ts`

```typescript
import { expect, test } from '@playwright/test';

const smokeBaseUrl = process.env.SMOKE_BASE_URL ?? 'http://127.0.0.1:4173';

test.use({ baseURL: smokeBaseUrl });

test('home page renders and exposes sign in', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('banner').getByRole('link', { name: 'Sign in' })).toBeVisible();
});
```

تحقّقان. هذا هو الاختبار كله. العنوان يثبت أن الصفحة صُيّرت. ورابط تسجيل الدخول يثبت أن التخطيط غير المصادَق حُمّل — وهذا يعني أن الخادم بدأ، وأن المسار تطابق، وأن القالب تُرجم. إن انكسر أي من هذه الثلاثة أثناء النشر، فهذا الاختبار يلتقطه.

رجوع `SMOKE_BASE_URL` إلى `127.0.0.1:4173` يعني أنك تستطيع تشغيله محليًا مقابل `npm run preview` دون ضبط أي شيء. في سير عمل النشر، يحقن سير العمل الرابط الحقيقي.

### `playwright.smoke.config.ts`

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/smoke',
  testMatch: /post-deploy\.spec\.ts/,
  fullyParallel: true,
  workers: 1,
  reporter: [['html', { open: 'never', outputFolder: 'playwright-report/smoke-html' }], ['list']],
  use: {
    baseURL: process.env.SMOKE_BASE_URL ?? 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
```

هذا إعداد *مخصّص*، منفصل عن `playwright.config.ts` الرئيسي. وهذا مهم. الإعداد الرئيسي يشغّل خادم ويب عبر `npm run build && npm run preview`. إعداد الدخان لا يحتوي على كتلة `webServer` إطلاقًا — إنه يتوقع أن يكون الهدف قيد التشغيل بالفعل، لأن الهدف في سير العمل الحقيقي هو رابط منشور لم يبدأه Playwright.

تسجيل الأثر عند الفشل ولقطة الشاشة عند الفشل هما مسار الأدلة. إن احمرّ اختبار الدخان بعد نشر، يخبرك تقرير Playwright بالضبط كيف بدت الصفحة عند فشلها. لا تخمين، ولا «هل يمكنك إعادة إنتاجه محليًا؟»

### `docs/post-deploy-playbook.md`

يغطي دليل التشغيل خمسة أمور:

- **رابط الهدف:** `SMOKE_BASE_URL` من البيئة، والافتراضي هو المعاينة المحلية.
- **أمر مسمّى:** `npm run test:smoke`، الذي يشغّل `playwright test --config=playwright.smoke.config.ts`.
- **ما يثبته الاختبار:** الصفحة تُحمّل، والعنوان مرئي، ورابط تسجيل الدخول موجود. هذا هو سلك التعطيل. أما التغطية الأعمق فهي مهمة مجموعة الاختبارات من طرف إلى طرف.
- **إخفاقات توقف الشحن:** فشل اختبار الدخان، أو إعادة `/login` رمز 5xx، أو ظهور استثناءات غير ملتقطة في سجلات وقت التشغيل، أو تجاوز معدل الأخطاء بعد النشر خط الأساس قبل النشر لأكثر من خمس دقائق.
- **من يقوم بالتراجع:** في الورشة، ادفع إيداع تراجع إلى `main`. في نشر حقيقي، استبدل هذا بأمر CLI المحدد أو سير العمل الذي يتراجع.

يوثّق الدليل أيضًا نافذة صحة مدتها خمس دقائق بعد كل نشر، ويشير صراحة إلى الفجوة المستضافة — ليس لدى Shelf هدف نشر حقيقي بعد، فيقول الدليل ذلك بدلًا من التظاهر.

### The `package.json` script (سكربت `package.json`)

```json
"test:smoke": "playwright test --config=playwright.smoke.config.ts"
```

سطر واحد. يستخدم الإعداد المخصّص. لا `webServer`، ولا خطوة بناء. سير العمل (أو أنت، محليًا) مسؤول عن التأكد من أن شيئًا يعمل على رابط الهدف أولًا.

## What you still need to run (ما ما زلت بحاجة إلى تشغيله)

محليًا، حلقة إثبات الحياة بسيطة: تأكد من أن خادم معاينة يعمل بالفعل على `http://127.0.0.1:4173`، ثم شغّل `npm run test:smoke`. ينبغي أن ينجح الاختبار. إن لم ينجح، فتحقق من أن خادم المعاينة يمكن الوصول إليه فعلًا وأن الصفحة الرئيسية تصيّر `<h1>` ورابط «تسجيل الدخول» (Sign in) داخل لافتة الصفحة (معلم الرأس).

```bash
SMOKE_BASE_URL=http://127.0.0.1:4173 npm run test:smoke
```

لفحص الفشل المتعمد، غيّر التحقّق مؤقتًا ليبحث عن عنوان غير موجود:

```typescript
await expect(page.getByRole('heading', { name: 'This heading does not exist' })).toBeVisible();
```

شغّل اختبار الدخان مرة أخرى. تأكد من أنه يفشل، وينتج لقطة شاشة وأثرًا في `playwright-report/smoke-html/`، ويمنحك أدلة كافية لتقول «النشر معطوب» بثقة. ثم تراجع.

## What shipped versus the gap (ما شُحن مقابل الفجوة)

**محليًا:** كل شيء يعمل من طرف إلى طرف. يعمل اختبار الدخان مقابل `npm run preview`، والدليل يوثّق مسار التراجع، والأمر المسمّى موجود. يمكنك إثبات الحلقة كاملة الآن.

**مستضافًا:** يحتاج سير عمل النشر (`.github/workflows/deploy.yml`) إلى هدف نشر حقيقي. بلا هدف، تصبح مهمة `deploy` في سير العمل عنصرًا نائبًا، ولا يجد عندها `smoke` رابطًا يطرقه. يشير الدليل إلى هذا صراحة في قسم «الفجوة المستضافة». عندما يصل هدف مستضاف، تُوصِّل `SMOKE_BASE_URL` في سير العمل كمخرج لمهمة النشر وتحذف قسم الفجوة من الدليل. حتى ذلك الحين، نسخة المعاينة المحلية صادقة بشأن ما تثبته.

## Patterns worth keeping (أنماط تستحق الاحتفاظ بها)

- **اختبارات الدخان أسلاك تعطيل، لا مجموعات انحدار.** التحقّقان ليسا كسلًا — بل انضباط. يجيب اختبار الدخان عن سؤال واحد: «هل كسر النشر أبسط شيء؟» إن احتجت تغطية أكثر، فمجموعة الاختبارات الكاملة من طرف إلى طرف هي لهذا الغرض.
- **الإعداد المخصّص يُبقي اختبار الدخان مستقلًا.** لا `webServer` يعني لا اقترانًا عرضيًا بخطوة البناء. لا يهم اختبار الدخان *كيف* وصل الهدف — بل أنه يعمل.
- **الدليل يجعل قرار إيقاف الشحن صريحًا.** عندما يفشل اختبار الدخان في الثانية صباحًا، يقول الدليل للوكيل (أو للإنسان) بالضبط ما يجب فعله. «تراجع» إجابة أفضل من «حقّق».
- **وثّق الفجوة بدلًا من إخفائها.** كتابة «ليس لدينا هدف مستضاف بعد» في الدليل أنفع من التظاهر بأن المعاينة المحلية نشر حقيقي. التوثيق الصادق شرط مسبق للأتمتة الصادقة.

## Additional reading (قراءات إضافية)

- [مختبر: إضافة فحوصات دخان بعد النشر إلى Shelf](https://stevekinney.com/courses/self-testing-ai-agents/lab-add-post-deploy-smoke-checks-to-shelf)
- [التحقّق بعد الدمج وبعد النشر](https://stevekinney.com/courses/self-testing-ai-agents/post-merge-and-post-deploy-validation)
