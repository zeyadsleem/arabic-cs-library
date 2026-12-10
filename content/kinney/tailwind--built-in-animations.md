---
title: "Built-In Animations (الحركات المدمجة)"
lang: ar
source: "https://stevekinney.com/courses/tailwind/built-in-animations"
---

تضيف تحويلات CSS (الدوران، والتحجيم، والإمالة، والإزاحة) حضورًا بصريًا لواجهات المستخدم. ويوفّر Tailwind CSS **utilities (أصنافًا مساعدة)** لهذه الخصائص، فتسمح لك بتطبيقها مباشرةً داخل HTML.

## Core Transform Properties (خصائص التحويل الأساسية)

فهم خصائص CSS هذه هو مفتاح استخدام التحويلات:

### The `transform` Property (الخاصية `transform`)

تطبّق هذه الخاصية دوال التحويل (مثل `rotate()`، `scale()`). وتضبطها utilities الـ Tailwind، وغالبًا باستخدام متغيّرات CSS لدمج عدة تأثيرات.

### The `transform-origin` Property (الخاصية `transform-origin`)

تنشأ التحويلات من مركز العنصر افتراضيًا. وتغيّر `transform-origin` هذه النقطة. ويوفّر Tailwind utilities للتحكّم فيها.

### The `transform-style` Property (الخاصية `transform-style`)

في التحويلات ثلاثية الأبعاد، تحدّد `transform-style` على عنصر أب ما إذا كانت العناصر الفرعية في فضاء ثلاثي الأبعاد (`preserve-3d`) أم مسطّحة (`flat`). ويوفّر Tailwind utilities لذلك.

### The `perspective` Property (الخاصية `perspective`)

للتأثيرات ثلاثية الأبعاد، تضبط `perspective` على عنصر أب منظورًا لعناصره الفرعية، فتؤثّر في العمق المُدرَك. ويملك Tailwind أصنافًا مساعِدة لذلك.

### The `perspective-origin` Property (الخاصية `perspective-origin`)

تضبط `perspective-origin` نقطة التلاشي لتأثير `perspective`، وتكون في الوسط افتراضيًا. وتضبطها utilities الـ Tailwind.

## Tailwind’s Transform Utilities (أصناف Tailwind المساعِدة للتحويل)

يوفّر Tailwind utilities لمختلف عمليات التحويل، تُدمج كثيرًا باستخدام متغيّرات CSS.

### Enabling Transforms (تفعيل التحويلات)

تطبيق أي utility تحويل (مثل `translate-x-*`، `rotate-*`) يضبط تلقائيًا متغيّرات CSS الضرورية والخاصية `transform`.

### Translating Elements (إزاحة العناصر)

الإزاحة تنقل عنصرًا على محور ما.

#### 2D Translation (الإزاحة ثنائية الأبعاد)

- `translate-x-<number>`: حركة أفقية.
- `translate-y-<number>`: حركة رأسية.
- `translate-<number>`: حركة أفقية ورأسية متساوية.

استخدم قيم مقياس المسافات (مثل `translate-4`)، أو نسبًا مئوية (مثل `translate-1/2`)، أو قيمًا سالبة (مثل `-translate-x-2`)، أو قيمًا مخصّصة (`translate-x-[10px]`).

#### 3D Translation (الإزاحة ثلاثية الأبعاد)

- `translate-z-<number>`: تتحرّك على محور Z. وتحتاج عادةً إلى `transform-3d` على العنصر الأب.

### Rotating Elements (تدوير العناصر)

الدوران يُدير عنصرًا.

#### 2D Rotation (الدوران ثنائي الأبعاد)

- `rotate-<number>`: يدوّر في المستوى ثنائي الأبعاد (بالدرجات). والقيم السالبة تدوّر عكس عقارب الساعة (مثل `-rotate-45`). والقيم المخصّصة: `rotate-[10deg]`.

#### 3D Rotation (الدوران ثلاثي الأبعاد)

- `rotate-x-<number>`: يدور حول محور X.
- `rotate-y-<number>`: يدور حول محور Y.
- `rotate-z-<number>`: يدور حول محور Z.

اجمعها لدورات ثلاثية الأبعاد معقّدة. والقيم المخصّصة: `rotate-x-[20deg]`.

### Scaling Elements (تحجيم العناصر)

التحجيم يغيّر حجم العنصر.

#### 2D Scaling (التحجيم ثنائي الأبعاد)

- `scale-x-<number>`: يحجّم أفقيًا.
- `scale-y-<number>`: يحجّم رأسيًا.
- `scale-<number>`: يحجّم بالتساوي.

القيم نسب مئوية (مثل `scale-75` لـ 75%). والقيم السالبة تعكس (مثل `-scale-x-100`). والقيم المخصّصة: `scale-[1.5]`.

#### 3D Scaling (التحجيم ثلاثي الأبعاد)

- `scale-z-<number>`: يحجّم على محور Z.

### Skewing Elements (إمال العناصر)

الإمالة تُميل عنصرًا.

- `skew-x-<number>`: يميل أفقيًا.
- `skew-y-<number>`: يميل رأسيًا.
- `skew-<number>`: يميل على المحورين.

القيم درجات (مثل `skew-6`). والقيم السالبة: `-skew-y-3`. والقيم المخصّصة: `skew-x-[10deg]`.

## Setting the Transform Origin (ضبط نقطة أصل التحويل)

غيّر نقطة الأصل الافتراضية في الوسط باستخدام utilities الـ `origin-*`:

- `origin-center`، `origin-top`، `origin-top-right`، `origin-right`، `origin-bottom-right`، `origin-bottom`، `origin-bottom-left`، `origin-left`، `origin-top-left`.

القيم المخصّصة: `origin-[25%_75%]`.

## Working with 3D Transforms (العمل مع التحويلات ثلاثية الأبعاد)

يدعم Tailwind التحويلات ثلاثية الأبعاد عبر utilities `transform-style` و`perspective` و`perspective-origin`، إضافةً إلى دوال التحويل ثلاثية الأبعاد.

- `transform-3d`: يضبط `transform-style: preserve-3d;` على الأب من أجل العناصر الفرعية ثلاثية الأبعاد.
- `transform-flat`: يضبط `transform-style: flat;`.
- `perspective-<value>`: يضبط `perspective` على الأب (مثل `perspective-normal`، أو قيمة مخصّصة).
- `perspective-origin-<position>`: يضبط `perspective-origin` (مثل `perspective-origin-top`، أو قيمة مخصّصة).
- `translate-z-<number>`، `rotate-x-<number>`، `rotate-y-<number>`، `rotate-z-<number>`، `scale-z-<number>`: تحويلات ثلاثية الأبعاد بعينها.

## Combining Transforms (دمج التحويلات)

اجمع utilities التحويل بسهولة (مثل `translate-x-4 rotate-45 scale-110`). ويستخدم Tailwind متغيّرات CSS (`--tw-translate-x`، `--tw-rotate`) بحيث تُطبَّق عدة تحويلات في الوقت نفسه.

## Conditional Transforms (التحويلات الشرطية)

طَبِّق التحويلات بشكل شرطي عبر المُبدّلات.

### Responsive Variants (مُبدّلات الاستجابة)

استخدم بادئات الاستجابة (`md:`، `lg:`) أو مُبدّلات استعلامات الحاوية (`@md:`) للتحويلات الخاصة بنقاط توقّف بعينها (مثل `md:rotate-90`).

### State Variants (مُبدّلات الحالة)

استخدم مُبدّلات الحالة (`hover:`، `focus:`، `group-hover:`) للتحويلات المبنية على التفاعل (مثل `hover:scale-110`).

### Other Variants (مُبدّلات أخرى)

طَبِّق التحويلات بحسب الوضع الداكن (`dark:`)، أو تفضيل الحركة (`motion-reduce:`)، أو سمات البيانات (`data-[state=active]:`).

## Customizing Transforms (تخصيص التحويلات)

خصّص utilities التحويل في Tailwind 4 باستخدام التوجيه `@theme` داخل CSS.

### Customizing Theme Values (تخصيص قيم السمة)

عرّف قيمًا مخصّصة للدوران والتحجيم وغيرها في `@theme`.

```css
@import 'tailwindcss';

@theme {
  --perspective-custom: 2000px;
  --transform-origin-fancy: top left;
}
```

يتيح هذا utilities مثل `perspective-custom` و`origin-fancy`.
استخدم `@theme inline` للقيم التي تشير إلى متغيّرات أخرى.

### Using Arbitrary Values (استخدام القيم التعسّفية)

للقيم أحادية الاستخدام، استخدم الأقواس المربّعة: `rotate-[30deg]`، `scale-[1.7]`، `translate-y-[50px]`، `perspective-[100px]`، `origin-[25%_75%]`. وفي Tailwind 4، أشِر إلى متغيّرات CSS مثل `w-(--sidebar-width)`.

### Using Theme Variables in Custom CSS (استخدام متغيّرات السمة في CSS المخصّص)

تُتاح قيم السمة المخصّصة كمتغيّرات CSS (مثل `--perspective-custom`) لاستخدامها في CSS الخاص بك.

```css
.custom-element {
  transform-origin: var(--transform-origin-fancy);
}
```

## Performance Optimization (تحسين الأداء)

أداء تحويلات CSS جيد عادةً. أمّا في المشكلات المحدّدة:

- `transform-gpu`: قد يُجبر التسريع العتادي (`translateZ(0)`).
- `transform-cpu`: يرجع إلى التصيير على المعالج.

استخدم هذه بحذر. ويمكن لـ`will-change-transform` أن يلتفت انتباه المتصفحات إلى التغييرات القادمة.

## Removing Transforms (إزالة التحويلات)

استخدم `transform-none` لإزالة التحويلات، وهو أمر مفيد للتغييرات الاستجابة.

وإتقانك لـ utilities Tailwind المساعدة للتحويل يتيح لك تأثيرات بصرية ديناميكية مباشرةً داخل HTML.
