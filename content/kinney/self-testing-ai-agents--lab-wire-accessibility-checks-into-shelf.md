---
title: "Lab (مختبر)"
lang: ar
source: "https://stevekinney.com/courses/self-testing-ai-agents/lab-wire-accessibility-checks-into-shelf"
---

هنا تتوقف إمكانية الوصول عن كونها شعورًا طيبًا وتصبح بوابة حقيقية.

ستضيف فحصًا آليًا إلى مجموعة اختبارات Shelf من طرف إلى طرف، ثم تقرنه بـchecklist يدوية صغيرة للحالات التي لا يستطيع الفحص إثباتها. أحب هذا المختبر لأنه صغير وآلي ومفيد فورًا. وأيضًا، يميل إلى كشف مشكلات واجهة لم تكن تدرك أنك تعانيها أصلًا. مفاجأة ممتعة.

> **المتطلبات المسبقة**
>
> أكمل [إمكانية الوصول كبوابة جودة](https://stevekinney.com/courses/self-testing-ai-agents/accessibility-as-a-quality-gate) أولًا. يفترض هذا المختبر أنك مقتنع أصلًا بالفصل بين الانتهاكات الآلية والفحوصات اليدوية وحدها.

## The task (المهمة)

أضف اختبار دخان آليًا لإمكانية الوصول على مسارات Shelf الحرجة، ووثّق فحوصات لوحة المفاتيح اليدوية التي لا تستطيع الأتمتة تغطيتها.

## Step 1: install the Playwright integration (الخطوة 1: ثبّت تكامل Playwright)

ثبّت [تكامل axe-core مع Playwright](https://www.deque.com/axe/core-documentation/):

```bash
npm install -D @axe-core/playwright
```

إن كنت قد أضفت الحزمة في تمريرة سابقة، فتأكد من النسخة وامضِ. لا تُعد تثبيت العالم كله للتسلية.

## Step 2: add a dedicated accessibility spec (الخطوة 2: أضف مواصفة مخصّصة لإمكانية الوصول)

أنشئ `tests/accessibility.spec.ts`.

ابدأ بالمسارات الأعلى إشارة في Shelf:

- `/`
- `/login`
- `/playground` أو `/design-system`
- إن كنت قد بنيت مشروع المصادقة من مختبرات المصادقة السابقة، فأضف `/shelf` أيضًا

ابدأ من هذا النمط بالضبط:

```typescript
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('home page has no automated accessibility violations', async ({ page }) => {
  await page.goto('/');

  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

  expect(results.violations).toEqual([]);
});
```

أبقِ النطاق صغيرًا عمدًا في البداية. أفضل أن يكون لدي ثلاثة فحوصات إمكانية وصول مستقرة على مستوى المسار بدلًا من عشرين فحصًا صاخبًا لا يثق به أحد.

## Step 3: handle known exceptions honestly (الخطوة 3: تعامل مع الاستثناءات المعروفة بصدق)

إن أعاد الفحص انتهاكًا حقيقيًا، فأصلح الترميز.

إن صادفت استثناءً مشروعًا:

- احصره بضيق عبر `exclude` أو كتم خاص بقاعدة
- اترك تعليقًا في الشيفرة يشرح السبب
- أضف السبب نفسه إلى ملخص المهمة أو رسالة الإيداع

لا **تعطّل** فئات كبيرة من القواعد عالميًا لأن مكوّنًا واحدًا كان مزعجًا.

## Step 4: add a manual keyboard checklist (الخطوة 4: أضف قائمة تحقّق لوحة المفاتيح اليدوية)

أنشئ `docs/accessibility-smoke-checklist.md` في مستودع Shelf.

أبقها قصيرة. ثلاثة إلى خمسة فحوصات تكفي:

- هل أستطيع الوصول إلى كل عنصر تحكم تفاعلي في `/shelf` بـ `Tab` و`Shift+Tab`؟
- إذا فُتحت نافذة منبثقة، هل ينتقل التركيز إليها ويعود عند إغلاقها؟
- هل تُعرض أخطاء التحقّق نصًا، لا لونًا فقط؟
- هل أستطيع إرسال النماذج الأساسية دون لمس الفأرة؟

هذا الملف موجود كي يعرف الوكيل والبشر معًا ما *لم* يثبته الفحص الآلي.

## Step 5: make the loop easy to run (الخطوة 5: اجعل الحلقة سهلة التشغيل)

لأن بادئة Shelf المصغّرة تشغّل بالفعل كل مواصفة تحت `tests/`، يمكنك ببساطة ترك `tests/accessibility.spec.ts` في المجموعة الرئيسية وترك `npm run test` يلتقطها. إن أردت حلقة تكرار أضيق بينما تبني الثقة بها، فأضف سكربتًا صريحًا:

```json
{
  "scripts": {
    "test:accessibility": "playwright test tests/accessibility.spec.ts"
  }
}
```

المفتاح أن يكون لدى الوكيل أمر مسمّى ليشغّله. الطقوس الخفية لا تصنع حلقات جيدة.

> **يمكن لـ Shelf أن يدمج إمكانية الوصول في حلقة Playwright الرئيسية**
>
> بادئة Shelf **لا** تشحن سكربت `test:accessibility` مستقلًا. بمجرد وجود `tests/accessibility.spec.ts`، سيلتقطه `npm run test` تلقائيًا. هذا هو النمط المفضّل عندما تستقر المواصفة: بوابة واحدة، وأمر واحد، وبلا قنوات جانبية. إن كنت جديدًا على المشروع ولم تبنِ الثقة بالمواصفة بعد، فأبقِ السكربت المستقل أثناء التكرار، ثم أدمجه مرة أخرى في `npm run test` عندما يتوقف عن مفاجأتك.

## Acceptance criteria (معايير القبول)

- `@axe-core/playwright` مثبّت في مستودع Shelf
- `tests/accessibility.spec.ts` موجود
- تغطي المواصفة مسارين حرجين على الأقل من Shelf
- يفشل فحص إمكانية الوصول الاختبار عند وجود `violations`
- أي كتم محصور بضيق وموثّق في الشيفرة
- `docs/accessibility-smoke-checklist.md` موجود مع فحوصات لوحة المفاتيح اليدوية
- يوجد أمر مسمّى لتشغيل فحص إمكانية الوصول، مستقلًا أو كجزء من `npm run test`
- تشغيل مواصفة إمكانية الوصول محليًا يخرج بصفر على الحالة الخضراء الحالية

## Troubleshooting (استكشاف الأخطاء وإصلاحها)

- إن فشل الفحص بسبب مشكلات تباين أو معالم لم تتوقعها، فصدّق النتيجة أولًا وافحص الترميز ثانيًا.
- إن كانت المسارات المصادَقة معنية، فأعد استخدام تهيئة حالة التخزين من [مصادقة حالة التخزين](https://stevekinney.com/courses/self-testing-ai-agents/storage-state-authentication) بدلًا من اختراع مسار تسجيل دخول ثانٍ.
- إن كان فحص إمكانية الوصول متقلبًا، فالسبب عادةً أن المسار لم يكن مستقرًا فعلًا بعد. أصلح حكاية الانتظار قبل أن تلوم الفحص.

## Extra goals (أهداف إضافية)

- أضف اختبار دخان منفصلًا لإمكانية الوصول على مسار نظام التصميم لديك إن كان Shelf يعرض واحدًا.
- أضف سكربت npm يشغّل مواصفة إمكانية الوصول وحدها مع تذكير بقائمة التحقّق اليدوية.
- أضف خاصية ARIA سيئة عمدًا، وراقب الاختبار يفشل، ثم أصلحها حتى تثق بالحلقة.

## The one thing to remember (الشيء الوحيد الذي يجب تذكّره)

فحوصات إمكانية الوصول ليست موجودة لتشعرك بالفضيلة. إنها موجودة لتجعل الانحدارات صاخبة. أبقِ النطاق صغيرًا، والنتائج موثوقة، وقائمة التحقّق اليدوية صادقة.

## Additional reading (قراءات إضافية)

- [الحل](https://stevekinney.com/courses/self-testing-ai-agents/wire-accessibility-checks-into-shelf-solution)
- [إمكانية الوصول كبوابة جودة](https://stevekinney.com/courses/self-testing-ai-agents/accessibility-as-a-quality-gate)
- [المحددات والتدرّج الهرمي لإمكانية الوصول](https://stevekinney.com/courses/self-testing-ai-agents/locators-and-the-accessibility-hierarchy)
