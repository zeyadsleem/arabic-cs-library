---
title: "Strategies For Testing Conditional Logic (استراتيجيات اختبار المنطق الشرطي)"
lang: ar
source: "https://stevekinney.com/courses/testing/strategies-for-testing-conditional-logic"
---

المنطق الشرطي من الأمور التي تتسلل إليك دون أن تشعر. تبدأ بشيء بسيط: «تعامل مع هذه **edge case (الحالة الحدّية)** الواحدة فقط». وقبل أن تدرك، صار لديك من عبارات `if` أكثر مما لديك من أسطر شيفرة فعلية. وحين تسوء الأمور — وهي *ستسوء* — يكون السبب عادةً أن أحد فروع منطقك الشرطي خرج عن السيطرة.

قد يبدو اختبار هذه الشروط كفكّ كرة من الصوف المتشابك، لكن لا تقلق. لنمضِ في هذا خطوة بخطوة ونفكّكه.

## First, Know What You’re Testing (أولًا، اعرف ما تختبره)

قبل أن نكتب اختبارًا واحدًا، علينا أن نعرف ما الشروط التي نتعامل معها. لنتخيّل دالة بسيطة تحسب خصمًا بناءً على عدد العناصر التي يشتريها المستخدم. شيء كهذا:

```javascript
const calculateDiscount = (items) => {
  if (items > 10) {
    return 0.2; // 20% discount
  } else if (items > 5) {
    return 0.1; // 10% discount
  } else {
    return 0; // No discount
  }
};
```

يبدو مباشرًا، أليس كذلك؟ ثلاثة شروط مختلفة، وعلينا التأكد من تغطيتها جميعًا.

## Step 1: Identify Test Cases (الخطوة 1: حدّد حالات الاختبار)

قد يبدو هذا بديهيًا أكثر من اللازم، لكنه *بالغ* الأهمية. عليك اختبار **كل فرع**. كل شرط في `if` أو `switch` لديك (إن كنت من محبي الفخامة) يحتاج إلى حالة اختبار.

لنفكّك هذا:

1. **اختبر العناصر الأكبر من 10**: تأكد من أننا نحصل على خصم 20% الرائع ذاك عندما يتجاوز عدد العناصر 10.
2. **اختبر العناصر الأكبر من 5 والأصغر من أو تساوي 10**: هنا نتوقع خصم 10% الأكثر تواضعًا.
3. **اختبر العناصر 5 أو أقل**: عذرًا يا صديقي، لا خصم لك.

## Step 2: Write Tests for Each Condition (الخطوة 2: اكتب اختبارات لكل شرط)

لنكتب بعض الاختبارات باستخدام Vitest لنرى هذا السحر يحدث. لا حاجة إلى بدائل مُحاكاة أو بدائل هذه المرة — فقط منطق شرطي خالص.

أولًا وقبل كل شيء، لنشغّل Vitest. إن لم تكن قد فعلت ذلك بعد، رشّ قليلًا من هذا الأمر في مشروعك:

```bash
npm install vitest --save-dev
```

نحن جاهزون. الآن لنتأكد من أننا نغطي كل فرع من دالتنا.

```javascript
import { describe, it, expect } from 'vitest';
import { calculateDiscount } from './discounts'; // Assume your function lives here

describe('calculateDiscount - conditional logic tests', () => {
  it('should return a 20% discount if more than 10 items', () => {
    const discount = calculateDiscount(11);
    expect(discount).toBe(0.2);
  });

  it('should return a 10% discount if more than 5 items but less than or equal to 10', () => {
    const discount = calculateDiscount(7);
    expect(discount).toBe(0.1);
  });

  it('should return 0 discount if 5 or fewer items', () => {
    const discount = calculateDiscount(3);
    expect(discount).toBe(0);
  });
});
```

بوم. **ثلاثة اختبارات.** كل المسارات مغطاة. لم يُختبر منطقنا اختبارًا شاملًا فحسب، بل صرنا الآن نعرف تحديدًا أين ننظر عندما يسوء شيء.

## Step 3: Think About Edge Cases (الخطوة 3: فكّر في الحالات الحدّية)

كلنا *جميعًا* نعلم أنه لا شيء يخرّب بيئة الإنتاج مثل حالة حدّية. لذا لنفكّر في مواقف ليست بهذه المباشرة — مثل تلك الحدود المزعجة.

1. ماذا يحدث عند الحد *بالضبط* (أي 5 و10)؟
2. ماذا يحدث إذا كانت `items` تساوي `0`؟
3. وماذا عن الأعداد السالبة؟ هل ينبغي أن يكون ذلك ممكنًا أصلًا؟

إن كنت تريد أن تنام مرتاحًا حقًا، فلنغطِّ تلك أيضًا:

```javascript
it('should return 0 discount for exactly 5 items', () => {
  const discount = calculateDiscount(5);
  expect(discount).toBe(0);
});

it('should return 0 discount for exactly 10 items', () => {
  const discount = calculateDiscount(10);
  expect(discount).toBe(0.1);
});

it('should return 0 discount for 0 items', () => {
  const discount = calculateDiscount(0);
  expect(discount).toBe(0);
});

it('should return 0 discount for negative number of items', () => {
  const discount = calculateDiscount(-1);
  expect(discount).toBe(0);
});
```

إن كان هناك درس واحد تعلمناه في هذه الصناعة، فهو أن المستخدمين سيجدون طرقًا مبتكرة لكسر كل شيء **حرفيًا في كل مرة**، فلنستعد لذلك بينما نحن فيه.

## Step 4: Refactor with Confidence (الخطوة 4: أعد الهيكلة بثقة)

وهنا الجزء الأفضل — يمكنك الآن العبث بمنطقك بثقة. تريد تعديل حدود الخصم لاحقًا؟ تفضّل! اختباراتك تسند ظهرك. إنها توفر تلك الشبكة الأمان السحرية التي تضمن أنك لا تغيّر السلوك يمينًا ويسارًا دون أن تدري.

ربما تقرر لاحقًا: «لنمنح خصم 15% عند 10 عناصر بالضبط». يمكنك تغيير:

```javascript
if (items > 10) {
  return 0.2;
} else if (items >= 10) {
  // Adjusted!
  return 0.15; // New sweet spot
}
```

ثم أعد تشغيل اختباراتك:

```bash
npx vitest run
```

إن انكسر شيء في إعادة الهيكلة — احزر ماذا؟ ستصرخ في وجهك الاختبارات. وستعرف *بالضبط* أين تنظر.

## Conclusion: Embrace Branch Testing (الخلاصة: احتضن اختبار الفروع)

اختبار المنطق الشرطي أقل اهتمامًا بالتأكد من أن الأمور تنجح، وأكثر اهتمامًا بالتأكد من أنك تغطي كل الزوايا. كل شرط، وكل فرع، وكل حالة حدّية — كلها في اللعبة. الوصول إلى تغطية 100% ليس مجرد مقياس مظهري هنا؛ بل ضرورة. بدونه، أنت تمشي على حبل مشدود بلا شبكة.

لذا في المرة القادمة التي ترشّ فيها الشروط كما يرشّ الطاهي البهارات في طبق، تأكد من أنك تتبّل اختباراتك بالقدر المناسب. لأن لا شيء يخرّب إعادة الهيكلة أسرع من جملة `else` منسيّة.
