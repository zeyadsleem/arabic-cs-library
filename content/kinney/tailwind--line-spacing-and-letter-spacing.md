---
title: "Line Spacing and Letter Spacing (تباعد الأسطر وتباعد الأحرف)"
lang: ar
source: "https://stevekinney.com/courses/tailwind/line-spacing-and-letter-spacing"
---

يتولّى Tailwind إدارة **line height (تباعد الأسطر)** و**letter spacing (تباعد الأحرف)** عبر **utilities (أصناف مساعدة)** داخل HTML لديك.

وتباعد الأسطر (`line-height` في CSS) هو المسافة الرأسية بين سطور النص، وتديرها utilities الـ `leading-*`. أمّا letter spacing (`letter-spacing` في CSS) فهو المسافة الأفقية بين المحارف، وتديرها utilities الـ `tracking-*`.

## Line Spacing (Leading) (تباعد الأسطر (Leading))

يؤثّر تباعد الأسطر في سهولة القراءة. وتضبط utilities الـ Tailwind `line-height` بقيم سمة مُعرَّفة مسبقًا.

### Setting Line Height with Font Size (ضبط ارتفاع السطر مع حجم الخط)

يجمع Tailwind بين `font-size` و`line-height` للاتّساق باستخدام `text-<size>/<number>` (مثل `text-sm/6`). و`<size>` هو حجم خط مُعرَّف مسبقًا (sm، base، lg)، و`<number>` هو `line-height` من مقياس المسافات. أمّا `text-<size>` وحدها فتطبّق `line-height` افتراضيًا.

### Setting Line Height Independently (ضبط ارتفاع السطر بشكل مستقل)

تحكّم في `line-height` عبر utilities الـ `leading-*` (مثل `leading-6`، `leading-7`). ويضبط `leading-none` قيمة `line-height` على `1`.

### Responsive Line Height (ارتفاع سطر استجابة)

طَبِّق utilities ارتفاع السطر بشكل شرطي مع **responsive variants (مُبدّلات الاستجابة)** (مثل `md:leading-relaxed`) أو مُبدّلات استعلامات الحاوية (مثل `@md:leading-relaxed`).

### Customizing the Line Height Scale (تخصيص مقياس ارتفاع السطر)

وسّع مقياس ارتفاع السطر الافتراضي أو تجاوزه في ملف CSS الرئيسي باستخدام التوجيه `@theme` مع متغيّرات `--leading-*`.

```css
@import 'tailwindcss';

@theme {
  --leading-extra-tight: 1.1;
  --leading-loose: 2;
}
```

ينشئ هذا utilities `leading-extra-tight` و`leading-loose`. وامسح القيم الافتراضية بـ`--leading-*: initial;` قبل تعريف قيم مخصّصة.

## Letter Spacing (Tracking) (تباعد الأحرف (Tracking))

يُتحكَّم في letter spacing (`letter-spacing`) عبر utilities الـ `tracking-*`.

### Setting Letter Spacing with Utilities (ضبط تباعد الأحرف بالأصناف المساعِدة)

تشمل utilities الـ `tracking-*` المُعرَّفة مسبقًا `tracking-tighter` و`tracking-tight` و`tracking-normal` و`tracking-wide` و`tracking-wider` و`tracking-widest`. ويقلّل `tracking-tight` المسافة؛ ويزيد `tracking-wide` منها. أمّا `tracking-normal` فيعيد الضبط إلى القيمة الافتراضية للمتصفح.

### Using Negative Letter Spacing (استخدام تباعد أحرف سالب)

حقق تباعد أحرف سالب عبر قيم مخصّصة في السمة. فإن تضمّن مقياسك المخصّص قيمًا سالبة، فبادِئ الصنف بشرطة (مثل `-tracking-tightest`) للمقاييس المخصّصة القائمة على الأرقام.

### Responsive Letter Spacing (تباعد أحرف استجابة)

اجعل تباعد الأحرف متجاوبًا عبر مُبدّلات نقطة التوقّف أو استعلامات الحاوية (مثل `tracking-tight md:tracking-normal`).

### Customizing the Letter Spacing Scale (تخصيص مقياس تباعد الأحرف)

خصّص مقياس `tracking-*` باستخدام التوجيه `@theme` مع متغيّرات `--tracking-*`.

```css
@import 'tailwindcss';

@theme {
  --tracking-tightest: -0.075em;
  --tracking-extra-wide: 0.2em;
}
```

ينشئ هذا utilities `tracking-tightest` و`tracking-extra-wide`. وامسح القيم الافتراضية بـ`--tracking-*: initial;`.

## Using Custom Values (استخدام القيم المخصّصة)

استخدم **arbitrary values (القيم التعسّفية)** لارتفاع السطر وتباعد الأحرف مع صيغة الأقواس المربّعة.

لارتفاع السطر: `leading-[<value>]` (مثل `leading-[1.7]`) أو `text-<size>/[<value>]`.

لتباعد الأحرف: `tracking-[<value>]` (مثل `tracking-[0.1em]`).

ويمكن استخدام متغيّرات CSS: `leading-[var(--custom-line-height)]`.

## Applying Responsive Design (تطبيق التصميم المتجاوب)

يمكن تطبيق جميع الـ utilities، بما فيها تباعد الأسطر وتباعد الأحرف، بشكل شرطي عند نقاط التوقّف (مثل `sm:`، `md:`) أو بحسب استعلامات الحاوية (مثل `@sm:`، `@md:`).

## Customizing Theme Variables (تخصيص متغيّرات السمة)

يستخدم Tailwind 4 إعدادًا يبدأ من CSS مع التوجيه `@theme`. عرّف المقاييس المخصّصة في ملف CSS الرئيسي.

وتصبح متغيّرات السمة (مثل `--leading-loose`، `--tracking-tightest`) متغيّرات CSS عادية، قابلة للاستخدام في CSS المخصّص أو الأنماط المضمَّنة. وهذا يبسّط التكامل مع الأدوات الأخرى.
