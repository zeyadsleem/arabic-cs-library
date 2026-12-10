---
title: "Filtering Tests (ترشيح الاختبارات)"
lang: ar
source: "https://stevekinney.com/courses/testing/filtering-tests"
---

يمنحك Vitest مجموعة من الطرق المثيرة لتشغيل *بعض* اختباراتك فقط. لنتناول بعضًا من أكثرها شيوعًا.

## Filtering by File Name (الترشيح حسب اسم الملف)

إن مرّرت وسيطًا إلى Vitest، فسيُرشّح اختباراتك ولن يحاول مطابقة سوى التي تحمل ذلك الاسم.

```bash
npx vitest arithmetic
```

سيشغّل هذا `src/close-enough.test.js`، ولن يشغّل أي اختبار آخر.

## Filtering by Test Name (الترشيح حسب اسم الاختبار)

يمكنك أيضًا استخدام الخيار `--testNamePattern <pattern>` (أو `-t` اختصارًا) لترشيح الاختبارات حسب اسمها. يكون هذا مفيدًا عندما تريد الترشيح حسب الاسم الذي أطلقته على الاختبار باستخدام `it` أو `test` داخل ملف، بدلًا من اسم الملف الذي يحتوي على الاختبار.

## Filtering by Folder or Directory (الترشيح حسب المجلد أو الدليل)

يحدّد العلم `--dir` في Vitest الدليل الذي تريد أن يبحث فيه Vitest عن الاختبارات.

```bash
vitest --dir ./packages/api
```

فبتمرير مسار دليل كوسيط إلى العلم `--dir`، سيمضي Vitest في البحث عوديًا عن ملفات الاختبار داخل ذلك الدليل ودليله الفرعية. يتيح لك ذلك تحديد دليل معيّن لتشغيل الاختبارات منه بسهولة، بدلًا من تشغيل الاختبارات من المشروع بأكمله.

## Filtering at the Individual Test Level (الترشيح على مستوى الاختبار الواحد)

أحيانًا لا نريد أن تُشغّل جميع اختباراتنا. وأحيانًا نريد أن تُشغّل اختبارات معيّنة فقط.

- `test.skip`: تجاوز هذا الاختبار في الوقت الحالي.
- `test.only`: شغّل هذا الاختبار فقط وأي اختبار آخر يستخدم `.only`.
- `test.todo`: ملاحظة لنفسي—ما زلت بحاجة إلى كتابة هذا الاختبار.
- `test.fails`: أجل، أعرف أن هذا الاختبار يفشل. لا تُفجّر بقية تشغيل الاختبارات، من فضلك.

## Only Run Certain Tests (تشغيل اختبارات معيّنة فقط)

يمكنك استخدام `.only` إن أردت تشغيل *بعض* اختباراتك فقط.

```typescript
it.only('should work', () => {
  expect(true).toBe(true);
});

test('works with "test" as well', () => {
  expect(true).not.toBe(false);
});
```

## Skip Certain Tests (تجاوز اختبارات معيّنة)

بدلًا من ذلك، يمكنك `skip` الاختبارات التي لا تريد تشغيلها الآن.

```typescript
import { it, expect, test } from 'vitest';

it('should work', () => {
  expect(true).toBe(true);
});

test.skip('works with "test" as well', () => {
  expect(true).not.toBe(false);
});
```

بدلًا من ذلك، يمكنك استخدام `todo` للدلالة على أنك تريد تجاوز هذا الاختبار الآن، *لكن* السبب أنك تنوي كتابة تنفيذ له… في نهاية المطاف.

```typescript
it('should work', () => {
	expect(true).toBe(true);
});

test.todo('works with "test" as well', () => {
	expect(true).not to be false);
});
```

## Conditionally Run Tests (تشغيل الاختبارات شرطيًا)

رأيت بعضًا من هذه سابقًا (أول اثنين فحسب)، لكنني سأشير إليها تحسّبًا لأن تكون فوّتها:

- `test.skipIf`: تجاوز هذا الاختبار فقط إن أعطيتك قيمة صادقة.
- `test.runIf`: شغّل هذا الاختبار فقط إن أعطيتك قيمة صادقة.
- `test.concurrent`: شغّل هذا الاختبار بالتوازي مع أي اختبار آخر يستخدم `.concurrent`. سنتناول هذا في [تشغيل الاختبارات بالتوازي](https://stevekinney.com/courses/testing/parallelizing-tests).
- `test.each`: أريد توليد مجموعة من الاختبارات. سنتناول هذا في [توليد الاختبارات](https://stevekinney.com/courses/testing/parameterizing-tests).

## Examples (أمثلة)

```typescript
test.runIf(process.env.NODE_ENV === 'development')(
  'it should run in development',

  () => {
    expect(process.env.NODE_ENV).toBe('development');
  },
);
```

```typescript
test.skipIf(process.env.NODE_ENV !== 'test')('it should run in test', () => {
  expect(process.env.NODE_ENV).toBe('test');
});
```

## Dynamically Filter Tests (ترشيح الاختبارات ديناميكيًا)

عندما يراقب Vitest (أو Jest، في هذا الشأن) التغييرات، يمكنك الضغط على المفتاح **h** لفتح بعض الخيارات:

- اضغط **a** لإعادة تشغيل كل الاختبارات
- اضغط **f** لإعادة تشغيل الاختبارات الفاشلة فقط
- اضغط **u** لتحديث لقطة الحالة
- اضغط **p** للترشيح حسب اسم ملف
- اضغط **t** للترشيح حسب نمط تعبير نمطي لاسم اختبار
- اضغط **q** للخروج

قد يكون الترشيح حسب اسم الاختبار مفيدًا جدًا إن كنت مثلي ولا تثق بنفسك في تذكّر إزالة تعليقات `skip` و`only`. (رغم أننا سنتحدث أكثر عن هذا لاحقًا.)

## Filter Tests By Filename When Starting Up (ترشيح الاختبارات حسب اسم الملف عند البدء)

```typescript
npm test foo
```

سيشغّل هذا `foo.test.ts`، و*ليس* `bar.test.ts`.

## `vitest related`

سيشغّل هذا الاختبارات المرتبطة بأي ملف تمرّره. (فهو أشبه بمرشّح لكنه يضيف بعضًا آخر إلى الخليط.)

## `vitest --changed`

يشغّل الاختبارات المرتبطة بالملفات التي تغيّرت. بشكل افتراضي، يكون هذا مقابل أي ملفات غير مُودعة. لكن يمكنك أيضًا فعل أشياء رائعة مثل `--changed HEAD~1` أو إعطائه اسم فرع للمقارنة به أو إيداع بعينه.
