---
title: "How Tests Work (كيف تعمل الاختبارات)"
lang: ar
source: "https://stevekinney.com/courses/testing/how-tests-work"
---

> **قاعدة ستيف الأولى في الاختبار**
>
> لا تنجح اختباراتك لأن شيفرتك تعمل. بل تنجح اختباراتك لأن الشيفرة لا *تعمل بشكل خاطئ*.

ينجح الاختبار لسبب واحد: **لأنه لم يفشل**.

يبدو هذا تافهًا، لكنه سيكون مهمًا لاحقًا، لذا سأقولها مرارًا وتكرارًا: لا وجود لشيء اسمه اختبار ناجح. هناك *فقط* اختبارات لم تفشل. إنه تمييز دقيق لكنه مهم.

هذا أحد الأسباب الكبيرة التي تجعل الناس يحاولون إقناعك بـ[التطوير المدفوع بالاختبارات](https://stevekinney.com/courses/testing/test-driven-development). الفكرة الأساسية هي أنه إذا استطعت البدء باختبار فاشل ثم جعلته ينجح، فيمكنك أن تكون *واثقًا جدًا* بأنك لا تواجه نتيجة إيجابية كاذبة.

إذا فكّرنا في كيفية عمل **test suite (مجموعة الاختبارات)**، فهي شيء يشغّل شيفرتك ويتتبّع المرات التي رُمي فيها خطأ. فالـ`expect` الذي لم يحصل على ما يتوقّعه يرمي خطأً، وهذا يُفشل اختبارك. وإذا نجح اختبارك، فليس ذلك لأن هناك شيئًا صحيحًا في جوهر شيفرتك. بل ببساطة لا يوجد فيها شيء *خاطئ* في جوهرها.

من الواضح أن هذا الاختبار سيفشل.

```javascript
it('should fail', () => {
  expect(true).toBe(false);
});
```

ومن المثير للاهتمام أن هذا الاختبار سيفشل *أيضًا*.

```javascript
it('should fail', () => {
  throw new Error('Throwing is failing.');
});
```

وفي الوقت نفسه، سينجح هذا الاختبار.

```javascript
it('should pass', () => {
  const four = 2 + 2;
  console.log(four);
});
```

ما يمكننا استنتاجه—بعيدًا عن أنني أخطأت في كتابة ذلك في الاختبار الثاني—هو أن الاختبار يفشل عندما يُرمى خطأ. وهذا يعني أنه لو أصابنا *ملل شديد*، *لأمكننا* كتابة نسخة ساذجة جدًا من `expect` تفتقد الكثير من مزايا النسخة التي يوفّرها Vitest أو Jest أو أيًا كان.

```javascript
const expect = (a) => {
  return {
    toBe(b) {
      if (a !== b) {
        throw new Error(`Expected: ${a}, but got ${b}`);
      }
    },
  };
};
```

لحسن الحظ، لسنا بحاجة إلى ذلك. فكل **test runner (مُشغّل الاختبارات)** تحت الشمس تقريبًا يأتي مع **assertion library (مكتبة تحقّق)** أو **expectation library (مكتبة توقّع)**. والوحيد الذي يمكنني التفكير فيه، [Mocha](https://mochajs.org/)، له شقيق هو [Chai](https://www.chaijs.com/). ونظرًا لأسمائهما، يُفترض المرء أنهما مصمّمان للاستخدام معًا.

في الواقع، مكتبة التحقّق في Vitest *هي* Chai كما ترى [هنا](https://github.com/vitest-dev/vitest/blob/1800167e4608327f335bc136f41543403486cfef/packages/vitest/package.json#L160).

## Insist that a Test Fails (الإصرار على فشل الاختبار)

لا أستخدم هذا أبدًا، لكنني متأكد من أن له سببًا للوجود، وربما يكون مفيدًا لك. يمكنك التصريح صراحةً بأنك تريد أن يفشل الاختبار.

```javascript
test.fails('works with "test" as well', () => {
  expect(true).toBe(false);
});
```

إن أردت أن أقدّم لك تبريرًا لسبب ومتى تستخدم هذا، فهذا أفضل ما لديّ. ستنجح اختباراتك **لسبب واحد**: *لم يفشل أي من تحقّقاتك*. هذا بالتصميم، فلا فائدة من الشكوى منه.

هناك مأزق بالطبع؛ هل نجح اختبارك لأن:

- كل تحقّقاتك نجحت،
- أم لأن *أيًا* منها لم يفشل؟

كل ما يفعله test runner *فعليًا* هو تشغيل شيفرتك وتتبّع كل مرة يُرمى فيها خطأ. والاختبار الفاشل يرمي خطأً. إذن يستنتج المنطق أنه إن لم يُرمَ أي خطأ، فقد نجح الاختبار.

## Some Additional Nuances (بعض الفروق الدقيقة الإضافية)

يبدو هذا واضحًا إلى أن نتذكّر الشيء الوحيد—إلى جانب DOM—الذي يجعل *كل شيء* في JavaScript صعبًا: **asynchrony (اللاتزامن)**. وهذا خطير بشكل خاص مع الشيفرة غير المتزامنة.

```javascript
it('it will pass, unfortunately', () => {
  setTimeout(() => {
    expect('This should fail.').toBe('Totally not the same.');
  }, 1000);
});
```

إنه لا يفشل لأن الشيفرة غير المتزامنة صعبة. لكن إذا أضفنا تعليقًا يتضمّن التوقّع المحدّد بفشله، فيمكننا *على الأقل* الحصول على بعض التغذية الراجعة.

```javascript
test.fails('works with "test" as well', () => {
  setTimeout(() => {
    expect('This should fail.').toBe('Totally not the same.');
  }, 1000);
});
```

سنتحدّث أكثر عن هذا في قسم [اختبار الشيفرة غير المتزامنة](https://stevekinney.com/courses/testing/testing-asynchronous-code)، لكن إذا أعادت شيفرتك **promise (الوعد)**، فسينتظر Vitest حتى يُحلّ ذلك الوعد.

```typescript
test('works with "test" as well', () => {
  return new Promise((done) => {
    setTimeout(() => {
      expect('This should fail.').not.toBe('Totally not the same.');

      done(null);
    }, 500);
  });
});
```

## Expect Expectation (توقّع التوقّع)

إذا *أردت حقًا* التأكّد من أن اختباراتك لا تنجح لمجرد أنها لا تفشل، فيمكنك توقّع وجود تحقّق واحد أو أكثر في اختبارك.

```typescript
expect.hasAssertions();
```

بدلًا من ذلك، يمكنك توقّع عدد محدّد من التحقّقات.

```typescript
expect.assertions(1);
```

سيأتي هذا مفيدًا عندما نتحدّث عن [اختبار الشيفرة غير المتزامنة](https://stevekinney.com/courses/testing/testing-asynchronous-code)، لكن أولًا لنعمّق قليلًا في [ما بعد المساواة الصارمة](https://stevekinney.com/courses/testing/beyond-strict-equality).
