---
title: "Transforms (التحويلات)"
lang: ar
source: "https://stevekinney.com/courses/tailwind/tailwind-transform"
---

تتيح تحويلات CSS لك تدوير العناصر وتحجيمها وإمالتها وإزاحتها في الفضاء ثنائي الأبعاد أو ثلاثي الأبعاد. ويوفّر Tailwind **utilities (أصنافًا مساعدة)** تقابل هذه الخصائص مباشرةً، فيصبح تطبيق التأثيرات البصرية المعقّدة داخل ترميز HTML سريعًا وبديهيًا.

## Core Transform Properties (خصائص التحويل الأساسية)

### The `transform` Property (الخاصية `transform`)

تطبّق الخاصية `transform` دالة تحويل واحدة أو أكثر (`rotate()`، `scale()`، `translate()`، `skew()`، ونظائرها ثلاثية الأبعاد). ويستخدم Tailwind متغيّرات CSS في الخلفية للسماح بتطبيق عدة تأثيرات تحويل على عنصر واحد.

### The `transform-origin` Property (الخاصية `transform-origin`)

افتراضيًا، تُطبَّق التحويلات من مركز العنصر. والخاصية `transform-origin` تغيّر هذه النقطة. ويوفّر Tailwind utilities للتحكّم في نقطة الأصل هذه.

### The `transform-style` Property (الخاصية `transform-style`)

في التحويلات ثلاثية الأبعاد، تحدّد `transform-style` ما إذا كانت العناصر الفرعية تُموضَع في فضاء ثلاثي الأبعاد (`preserve-3d`) أم تُسطَّح إلى ثنائي الأبعاد (`flat`).

### The `perspective` Property (الخاصية `perspective`)

للتأثيرات ثلاثية الأبعاد، تؤسّس `perspective` منظورًا لعناصر العناصر الفرعية. وعند تطبيقها على عنصر أب، فإنها تحدّد بُعد مستوى z عن الناظر.

### The `perspective-origin` Property (الخاصية `perspective-origin`)

مثل `transform-origin`، تضبط `perspective-origin` نقطة التلاشي لتأثير `perspective`. وهي في الوسط افتراضيًا.

## Tailwind’s Transform Utilities (أصناف Tailwind المساعِدة للتحويل)

يوفّر Tailwind utilities لمختلف عمليات التحويل. وتعمل هذه الـ utilities معًا على عنصر واحد باستخدام متغيّرات CSS.

### Translating Elements (إزاحة العناصر)

الإزاحة تنقل عنصرًا على محور X أو Y أو Z.

#### 2D Translation (الإزاحة ثنائية الأبعاد)

- `translate-x-<number>`: تحرّك عنصرًا أفقيًا.
- `translate-y-<number>`: تحرّك عنصرًا رأسيًا.
- `translate-<number>`: تحرّك عنصرًا أفقيًا ورأسيًا بالمقدار نفسه.

استخدم قيمًا من مقياس المسافات (`translate-4`) أو نسبًا مئوية (`translate-1/2`). والقيم السالبة مدعومة (`-translate-x-2`). أمّا القيم المخصّصة فتستخدم الأقواس المربّعة (`translate-x-[10px]`).

#### 3D Translation (الإزاحة ثلاثية الأبعاد)

- `translate-z-<number>`: تحرّك عنصرًا على محور Z. وهي تتطلّب عادةً `transform-3d` على العنصر الأب.

### Rotating Elements (تدوير العناصر)

الدوران يُدير عنصرًا حول محور X أو Y أو Z.

#### 2D Rotation (الدوران ثنائي الأبعاد)

- `rotate-<number>`: يدوّر عنصرًا بدرجات محدّدة. والقيم السالبة تدوّر عكس عقارب الساعة (`-rotate-45`). والقيم المخصّصة تستخدم الأقواس المربّعة (`rotate-[10deg]`).

#### 3D Rotation (الدوران ثلاثي الأبعاد)

- `rotate-x-<number>`: يدور حول محور X.
- `rotate-y-<number>`: يدور حول محور Y.
- `rotate-z-<number>`: يدور حول محور Z.

يمكن دمج هذه الـ utilities من أجل دورات ثلاثية الأبعاد معقّدة. والقيم المخصّصة مدعومة (`rotate-x-[20deg]`).

### Scaling Elements (تحجيم العناصر)

التحجيم يغيّر حجم العنصر.

#### 2D Scaling (التحجيم ثنائي الأبعاد)

- `scale-x-<number>`: يحجّم أفقيًا.
- `scale-y-<number>`: يحجّم رأسيًا.
- `scale-<number>`: يحجّم بالتساوي على المحورين.

تمثّل القيم نسبةً مئوية من الحجم الأصلي (`scale-75` لـ 75%، و`scale-150` لـ 150%). والقيم السالبة تعكس العنصر (`-scale-x-100`). والقيم المخصّصة تستخدم الأقواس المربّعة (`scale-[1.5]`).

#### 3D Scaling (التحجيم ثلاثي الأبعاد)

- `scale-z-<number>`: يحجّم على محور Z.

### Skewing Elements (إمال العناصر)

الإمالة تُميل عنصرًا.

- `skew-x-<number>`: يميل أفقيًا.
- `skew-y-<number>`: يميل رأسيًا.
- `skew-<number>`: يميل على المحورين بالمقدار نفسه.

تمثّل القيم درجات الإمالة (`skew-6`). والقيم السالبة مدعومة (`-skew-y-3`). والقيم المخصّصة تستخدم الأقواس المربّعة (`skew-x-[10deg]`).

## Combining Transforms (دمج التحويلات)

يتيح Tailwind دمج تأثيرات التحويل بسهولة على عنصر واحد. فلا تُفرِغ utilities التحويل المتعدّدة الخاصية `transform`. بل تدير متغيّرات CSS (`--tw-translate-x`، `--tw-rotate`) كل تحويل على حدة. ثم تجمع الخاصية `transform` النهائية هذه المتغيّرات.

على سبيل المثال، `translate-x-4 rotate-45 scale-110` يطبّق التأثيرات الثلاثة في الوقت نفسه.

## Working with 3D Transforms (العمل مع التحويلات ثلاثية الأبعاد)

يوفّر Tailwind دعمًا مُعزَّزًا للتحويلات ثلاثية الأبعاد مع utilities مخصّصة لخصائص CSS مثل `transform-style` و`perspective` و`perspective-origin`.

- `transform-3d`: يضبط `transform-style: preserve-3d;` على العنصر الأب.
- `transform-flat`: يضبط `transform-style: flat;`.
- `perspective-<value>`: يضبط الخاصية `perspective` على عنصر أب. ويوفّر قيمًا جاهزة (`perspective-normal`، `perspective-distant`) أو يسمح بقيم مخصّصة.
- `perspective-origin-<position>`: يضبط الخاصية `perspective-origin`. ويغطّي المواضع الشائعة (`perspective-origin-top`، `perspective-origin-bottom-left`) أو يسمح بقيم مخصّصة.
- `translate-z-<number>`، `rotate-x-<number>`، `rotate-y-<number>`، `rotate-z-<number>`، `scale-z-<number>`: تفعّل تحويلات ثلاثية الأبعاد بعينها.

## Applying Transforms Conditionally (تطبيق التحويلات بشكل شرطي)

يمكن تطبيق utilities التحويل بشكل شرطي باستخدام **variants (المُبدّلات)**.

### Responsive Variants (مُبدّلات الاستجابة)

اجمع utilities التحويل مع بادئات الاستجابة (`md:`، `lg:`) لتطبيق التحويلات عند **breakpoints (نقاط توقّف)** محدّدة. على سبيل المثال، `md:rotate-90` يدوّر عنصرًا 90 درجة على الشاشات المتوسطة فأكبر. أمّا **container query variants (مُبدّلات استعلامات الحاوية)** (`@md:`) فتطبّق التحويلات بحسب حجم الحاوية الأم.

### State Variants (مُبدّلات الحالة)

استخدم مُبدّلات الحالة (`hover:`، `focus:`، `active:`) لتطبيق التحويلات بحسب تفاعل المستخدم. فمثلًا، `hover:scale-110` يجعل العنصر أكبر عند التحويم.

### Other Variants (مُبدّلات أخرى)

يمكن تطبيق التحويلات بحسب الوضع الداكن (`dark:`)، أو بحسب تفضيل تقليل الحركة (`motion-reduce:`، `motion-safe:`)، أو بحسب سمات بيانات محدّدة (`data-[state=active]:`).

## Customizing Transforms (تخصيص التحويلات)

### Customizing Theme Values (تخصيص قيم السمة)

خصّص القيم الافتراضية للخصائص المتعلقة بالتحويل باستخدام التوجيه `@theme`.

```css
@import 'tailwindcss';

@theme {
  --perspective-custom: 2000px; /* [!code highlight] */
  --transform-origin-fancy: top left; /* [!code highlight] */
}
```

يسمح هذا بأصناف مثل `perspective-custom` و`origin-fancy`.

وعند تخصيص قيم تشير إلى متغيّرات أخرى، استخدم `@theme inline`.

### Using Arbitrary Values (استخدام القيم التعسّفية)

لقيم التحويل أحادية الاستخدام، استخدم صيغة **arbitrary values (القيم التعسّفية)** في Tailwind مع الأقواس المربّعة.

- `rotate-[30deg]`
- `scale-[1.7]`
- `skew-x-[15deg]`
- `translate-y-[50px]`
- `perspective-[100px]`
- `origin-[25%_75%]`

### Using Theme Variables in Custom CSS (استخدام متغيّرات السمة في CSS المخصّص)

تُتاح قيم سمة التحويل المخصّصة كمتغيّرات CSS في CSS المُجمَّع (`--perspective-custom`، `--transform-origin-fancy`). أشِر إليها في CSS المخصّص أو في قيم تعسّفية أخرى، ولا سيّما مع `calc()`.

## Performance Considerations (اعتبارات الأداء)

تُحسَّن تحويلات CSS عادةً جيدًا من المتصفحات. وعند وجود مشكلات أداء محدّدة، يمكنك إجبار التسريع العتادي.

- `transform-gpu`: يُجبر التسريع العتادي (باستخدام `translateZ(0)`).
- `transform-cpu`: يرجع إلى التصيير على المعالج.

استخدم هذه الـ utilities بحذر، وفيما إذا حدّدت مشكلات أداء بعينها فقط.

## Removing Transforms (إزالة التحويلات)

أزِل التحويلات المطبَّقة سابقًا باستخدام utility الـ `transform-none`. وهذا مفيد حين تطبّق تحويلًا عند نقطة توقّف أصغر وتريد إزالته عند نقطة توقّف أكبر.
