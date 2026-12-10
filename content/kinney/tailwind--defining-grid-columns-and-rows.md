---
title: "Defining Grid Columns and Rows (تعريف أعمدة Grid وصفوفه)"
lang: ar
source: "https://stevekinney.com/courses/tailwind/defining-grid-columns-and-rows"
---

تعريف بنية grid، بما فيها الأعمدة والصفوف، أمر أساسي في التخطيطات المعقّدة. ويوفّر Tailwind CSS أدوات تفعل ذلك مباشرةً في ترميزك.

## Defining grid columns (تعريف أعمدة Grid)

يوفّر Tailwind أدوات لتحديد أعمدة grid، ما يسمح بعدد ثابت من الأعمدة المتساوية الحجم أو ببِن أكثر تعقيدًا.

### A fixed number of columns (تحديد عدد ثابت من الأعمدة)

تُنشئ أداة `grid-cols-<number>` (مثل `grid-cols-2` و`grid-cols-4`) شبكة بعدد الأعمدة المحدّد. وتتشارك هذه الأعمدة المساحة المتاحة بالتساوي باستخدام `minmax(0, 1fr)`.

### Removing grid columns (إزالة أعمدة Grid)

لإزالة أعمدة grid، مثلًا عند نقطة توقّف للحصول على تخطيط مكدّس، استخدم `grid-cols-none`. وهذه تضبط `grid-template-columns` على `none`.

### Applying subgrid (تطبيق Subgrid)

تتيح أداة `grid-cols-subgrid` لعنصر grid أن يتبنّى مسارات أعمدة شبكة أبيه. وهذا مفيد لمحاذاة عناصر grid المتداخلة مع البنية الأم.

### Using custom column values (استخدام قيم أعمدة مخصّصة)

لتعريفات أعمدة متقدّمة لا تغطيها الأدوات الافتراضية، استخدم القيم التعسّفية مع `grid-cols-[<value>]`. وهذه تضبط `grid-template-columns` على أي قيمة CSS صالحة (مثل `grid-cols-[200px_1fr_200px]`). ويمكنك أيضًا استخدام متغيّرات CSS: `grid-cols-(<custom-property>)`، وهي تضبط الخاصية على `var(<custom-property>)`. وهذا مفيد لمسارات الأعمدة المخصّصة المعرَّفة في سمتك.

### Responsive grid columns (أعمدة Grid المتجاوبة)

يمكن تطبيق أدوات أعمدة grid بشكل مشروط عند نقاط توقّف مختلفة (مثل `md:grid-cols-3`) أو باستخدام متغيّرات استعلامات الحاوية (مثل `@md:grid-cols-3`) لتغيير عدد الأعمدة بحسب حجم نافذة العرض أو الحاوية.

## Defining grid rows (تعريف صفوف Grid)

وكما في الأعمدة، يوفّر Tailwind أدوات لتحديد صفوف grid.

### A fixed number of rows (تحديد عدد ثابت من الصفوف)

استخدم `grid-rows-<number>` (مثل `grid-rows-2`) لإنشاء شبكة بعدد محدّد من الصفوف. وتتشارك هذه الصفوف المساحة المتاحة بالتساوي باستخدام `minmax(0, 1fr)`.

### Removing grid rows (إزالة صفوف Grid)

تُزيل أداة `grid-rows-none` صفوف grid بضبط `grid-template-rows` على `none`.

### Applying subgrid (تطبيق Subgrid)

تتيح `grid-rows-subgrid` لعنصر grid أن يتبنّى مسارات صفوف شبكة أبيه، على نحو مشابه لـ `grid-cols-subgrid`.

### Using custom row values (استخدام قيم صفوف مخصّصة)

استخدم `grid-rows-[<value>]` لتعريفات صفوف محدّدة. ويمكن الإشارة إلى متغيّرات CSS عبر `grid-rows-(<custom-property>)`.

### Responsive grid rows (صفوف Grid المتجاوبة)

أدوات صفوف grid متجاوبة، ويمكن دمجها مع متغيّرات نقاط التوقّف (مثل `md:grid-rows-2`) ومتغيّرات استعلامات الحاوية (مثل `@md:grid-rows-2`).

## Implicit tracks (المسارات الضمنية)

يمكن لـ CSS Grid أن ينشئ أعمدة أو صفوفًا تلقائيًا للعناصر التي لم تُوضَع صراحةً. ويوفّر Tailwind أدوات للتحكّم في مقاس هذه المسارات المنشأة ضمنيًا.

### Controlling implicit columns (التحكّم في الأعمدة الضمنية)

استخدم أدوات `grid-auto-columns` (`auto-cols-auto` و`auto-cols-min` و`auto-cols-max` و`auto-cols-fr`) للتحكّم في مقاس الأعمدة المنشأة ضمنيًا. فمثلًا، تضبط `auto-cols-min` مقاس العمود الضمني على `min-content`. وتُدعم أيضًا القيم التعسّفية `auto-cols-[<value>]` ومتغيّرات CSS `auto-cols-(<custom-property>)`.

### Controlling implicit rows (التحكّم في الصفوف الضمنية)

وبالمثل، تتحكّم أدوات `grid-auto-rows` (`auto-rows-auto` و`auto-rows-min` و`auto-rows-max` و`auto-rows-fr`) في مقاس الصفوف المنشأة ضمنيًا. وتضبط `auto-rows-max` مقاس الصف الضمني على `max-content`. وتُدعم القيم المخصّصة عبر `auto-rows-[<value>]` و`auto-rows-(<custom-property>)`.

## Auto placement in grid (الوضع التلقائي في Grid)

تتحكّم خاصية `grid-auto-flow` في كيفية وضع العناصر تلقائيًا. ويوفّر Tailwind أدوات لذلك.

استخدم `grid-flow-row` (افتراضي) لملء الصفوف، مع إضافة صفوف جديدة عند الحاجة. واستخدم `grid-flow-col` لملء الأعمدة، مع إضافة أعمدة جديدة عند الحاجة. وتحاول `grid-flow-dense` ملء الفجوات المبكرة في الشبكة، وقد تُخلّ بالترتيب البصري لكنها تُحسّن استغلال المساحة. تُدمج مع الكلمات المفتاحية الاتجاهية باستخدام `grid-flow-row-dense` أو `grid-flow-col-dense`.

## Customizing grid templates (تخصيص قوالب Grid)

في Tailwind، خصّص قوالب grid باستخدام متغيّرات CSS وتوجيه `@theme` في ملف CSS الرئيسي. عرّف متغيّرات `--grid-template-columns-*` و`--grid-template-rows-*` داخل كتلة `@theme`.

مثال:

```css
@import 'tailwindcss';

@theme {
  --grid-template-columns-layout: 200px 1fr 200px;
  --grid-template-rows-header: auto;
}
```

وتتحوّل هذه إلى أصناف أدوات مثل `grid-cols-layout` و`grid-rows-header`. وإضافة متغيّرات جديدة تشبه `extend` في الإصدارات السابقة. ولتجاوز القيم الافتراضية، امسح مساحة الأسماء (مثل `--grid-template-columns-*: initial`) قبل تعريف قيمك المخصّصة. وللبدء دون قيم افتراضية، استورد `tailwindcss/preflight` و`tailwindcss/utilities` مباشرةً.

قيم السمة، ومنها قوالب grid، متاحة كمتغيّرات CSS أصلية، يمكن استخدامها في القيم التعسّفية عبر `var()` أو في CSS مخصّص. وعند تعريف متغيّرات سمة تشير إلى متغيّرات أخرى، استخدم خيار `inline` مع `@theme`.

يقدّم هذا النهج القائم على CSS طريقة أصلية لتعيين رموز التصميم واستخدامها.
