---
title: "قوالب Grid المعقّدة"
lang: ar
source: "https://stevekinney.com/courses/tailwind/complex-grid-templates"
---

يوفّر Tailwind CSS **utilities (أدوات)** لتخطيطات **grid (الشبكة)**، تتحكّم في بنية الـ grid وفي وضع العناصر. وتعريف **grid template (قالب الشبكة)** (الأعمدة والصفوف) هو المفتاح.

## Specifying Grid Structures (تحديد بنى الـ grid)

تقابل utilities الـ Tailwind خاصيتي CSS `grid-template-columns` و`grid-template-rows` لتعريف **grid tracks (مسارات الشبكة)** (الأعمدة والصفوف).

### Defining Columns (تعريف الـ columns)

استخدم utilities الـ `grid-cols-*` للـ **columns (الأعمدة)**. فعدد ثابت من الـ columns المتساوية يعني `grid-cols-2` (عمودان) أو `grid-cols-4` (أربعة أعمدة). وهذا يُنتج CSS من الشكل `grid-template-columns: repeat(<number>, minmax(0, 1fr));`، فتُنشئ columns مرنة لا تنكمش تحت الصفر.

استخدم `grid-cols-none` لإزالة تعريفات الـ columns (`grid-template-columns: none;`).

### Defining Rows (تعريف الـ rows)

استخدم utilities الـ `grid-rows-*` للـ **rows (الصفوف)**، على نحو مشابه للـ columns. فتُنشئ `grid-rows-2` أو `grid-rows-4` عددًا ثابتًا من الـ rows المتساوية، وتُنتج `grid-template-rows: repeat(<number>, minmax(0, 1fr));`.

استخدم `grid-rows-none` لإزالة تعريفات الـ rows (`grid-template-rows: none;`).

### Implementing Subgrids (تطبيق الـ subgrids)

للـ grids المتداخلة، يدعم Tailwind الـ **subgrids (الشبكات الفرعية)**. فتجعل `grid-cols-subgrid` الـ grid المتداخلة تتبنّى مسارات columns أبيها (`grid-template-columns: subgrid`). وعلى نحو مماثل، تتبنّى `grid-rows-subgrid` مسارات rows الأب (`grid-template-rows: subgrid`).

### Advanced Template Definitions (تعاريف القوالب المتقدّمة)

للتحكّم الدقيق، يوفّر Tailwind خيارات لقوالب grid المعقّدة عبر **arbitrary values (القيم التعسّفية)** و**custom properties (الخصائص المخصّصة)** في CSS.

#### Using Arbitrary Values (استخدام الـ arbitrary values)

عرّف قوالب grid بـ arbitrary values داخل HTML باستخدام الأقواس المربّعة: `grid-cols-[<value>]` للأعمدة و`grid-rows-[<value>]` للصفوف. ويمكن أن تكون `<value>` أي CSS صالح لـ `grid-template-columns` أو `grid-template-rows` على التوالي. وهذا يسمح بمزج الوحدات (px وrem وfr)، أو **named lines (سطور مسمّاة)** في الـ grid، أو دوال مثل `repeat()` و`minmax()` و`fit-content()`.

مثال: `grid-cols-[200px_1fr]` لشريط جانبي ثابت ومحتوى مرن، أو `grid-template-columns: [sidebar-start] 1fr [sidebar-end content-start] 2fr [content-end];` لـ named lines.

#### Using Custom Properties (استخدام الـ custom properties)

عرّف قوالب grid معقّدة عبر الـ custom properties في CSS (المتغيّرات) وأشِر إليها في أصناف Tailwind: `grid-cols-(<custom-property>)` للأعمدة و`grid-rows-(<custom-property>)` للصفوف. فتُدار تعريفات grid المعقّدة في CSS وتُطبَّق عبر Tailwind.

عرّف الـ custom properties في CSS لديك (مثلًا في `@theme` أو `:root`) وطبّقها عبر `grid-cols-(...)` أو `grid-rows-(...)`.

## Responsive Grid Templates (قوالب grid متجاوبة)

طبّق utilities قالب grid بشكل مشروط بحسب عرض نافذة العرض باستخدام **responsive variants (المتغيّرات المتجاوبة)** (`md:` و`lg:`).

مثال: ابدأ بتخطيط بعمود واحد، ثم انتقل إلى تعدّد الـ columns عند الـ **breakpoints (نقاط التوقّف)** الأكبر. فـ `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` ينشئ عمودًا واحدًا افتراضيًا، وعمودين على الشاشات المتوسطة، وثلاثة أعمدة على الشاشات الكبيرة.

وهذا ينطبق على جميع utilities قالب grid، بما فيها تلك ذات الـ arbitrary values أو الـ custom properties، ما يسمح ببنى grid معقّدة مختلفة عند الـ breakpoints المختلفة.

وبعد تعريف قالب grid، ضع العناصر وحدّد مقاساتها عبر utilities مثل `col-span-*` و`row-span-*` و`col-start-*` وغيرها، وتحكّم في **gaps (المسافات)** عبر `gap-*`. وتعمل هذه الأدوات ضمن قالب grid المعرَّف.
