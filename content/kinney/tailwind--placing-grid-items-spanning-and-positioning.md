---
title: "Placing Grid Items (Spanning and Positioning) [وضع عناصر Grid (التمدّد والموضع)]"
lang: ar
source: "https://stevekinney.com/courses/tailwind/placing-grid-items-spanning-and-positioning"
---

يغطّي هذا الدليل وضع العناصر داخل grid باستخدام Tailwind CSS، مع التركيز على التمدّد والموضع.

## Placing grid items: spanning (وضع عناصر Grid: التمدّد)

بعد تعريف أعمدة grid وصفوفه (مثل `grid-cols-4` و`grid-rows-3`)، ضع العناصر بجعلها تمتدّ عبر عدة أعمدة أو صفوف.

### Spanning a fixed number of columns (التمدّد عبر عدد ثابت من الأعمدة)

استخدم `col-span-<number>` لجعل العنصر يمتدّ عبر الأعمدة (مثل `col-span-2` يمتدّ عبر عمودين). وهذه تطبّق `grid-column: span <number> / span <number>`.

استخدم `col-span-full` للتمدّد عبر كل الأعمدة (`grid-column: 1 / -1`).

### Spanning a fixed number of rows (التمدّد عبر عدد ثابت من الصفوف)

استخدم `row-span-<number>` لجعل العنصر يمتدّ عبر الصفوف (مثل `row-span-2` يمتدّ عبر صفين). وهذه تطبّق `grid-row: span <number> / span <number>`.

استخدم `row-span-full` للتمدّد عبر كل الصفوف (`grid-row: 1 / -1`).

### Spanning with custom values (التمدّد بقيم مخصّصة)

للتمدّد المخصّص، استخدم `col-span-[<value>]` و`row-span-[<value>]`. وأشِر إلى متغيّرات CSS عبر `col-span-(<custom-property>)` أو `row-span-(<custom-property>)`.

## Placing grid items: position (وضع عناصر Grid: الموضع)

ضع عناصر grid بتحديد سطور البداية أو النهاية في الشبكة.

### Start and end columns (أعمدة البداية والنهاية)

استخدم `col-start-<number>` لتحديد سطر البداية في الأعمدة (مثل `col-start-3`). واستخدم `col-end-<number>` لتحديد سطر النهاية في الأعمدة (مثل `col-end-5`). وهذه تضبط `grid-column-start` و`grid-column-end`.

استخدم `col-start-auto` و`col-end-auto` للوضع التلقائي.

### Start and end rows (صفوف البداية والنهاية)

استخدم `row-start-<number>` لتحديد سطر البداية في الصفوف (مثل `row-start-2`). واستخدم `row-end-<number>` لتحديد سطر النهاية في الصفوف (مثل `row-end-4`). وهذه تضبط `grid-row-start` و`grid-row-end`.

استخدم `row-start-auto` و`row-end-auto` للوضع التلقائي.

### Negative values in positioning (استخدام القيم السالبة في الموضع)

سبّق أدوات الموضع بشرطة للقيم السالبة (مثل `-col-start-2` و`-row-end-3`). وهذه تُترجَم إلى قيم سالبة لـ `grid-column-start` و`grid-row-end`.

### Combining span and position (الجمع بين التمدّد والموضع)

اجمع أدوات البداية/النهاية مع أدوات الامتداد (مثل `col-start-2 col-span-3` يبدأ عند سطر العمود 2 ويمتدّ عبر ثلاثة أعمدة).

### Shorthand position utilities (أدوات الموضع المختصرة)

استخدم `col-<number>` و`row-<number>` كاختصارات. وهذه تضبط `grid-column` و`grid-row` على سطر grid المحدّد (مثل `col-3` يبدأ عند سطر العمود 3 وينتهي عند 4). وتُدعم القيم السالبة (مثل `-col-2`).

### Positioning with custom values (الموضع بقيم مخصّصة)

استخدم القيم التعسّفية: `col-start-[<value>]` و`col-end-[<value>]` و`row-start-[<value>]` و`row-end-[<value>]` و`col-[<value>]` و`row-[<value>]`. وأشِر إلى متغيّرات CSS بالأقواس (مثل `row-start-(<custom-property>)`).

## Responsive grid item placement (وضع عناصر Grid المتجاوب)

جميع أدوات وضع grid متجاوبة. طبّقها بشكل مشروط عند نقاط التوقّف (`md:` و`lg:`) أو مع متغيّرات استعلامات الحاوية (`@md:`).

مثال: `col-span-1 md:col-span-3`.

يسمح Tailwind 4 باستعلامات الحاوية (`@md:`) للوضع بحسب حجم الحاوية الأم.

## Customizing grid item values (تخصيص قيم عناصر Grid)

في Tailwind 4، عرّف قيم وضع grid مخصّصة باستخدام متغيّرات CSS مع `@theme`. وأشِر إلى هذه المتغيّرات في صيغة القيم التعسّفية (مثل `col-span-(layout)` إذا كان `--grid-column-span-layout: 3` معرَّفًا).

## Interaction with auto placement (التفاعل مع الوضع التلقائي)

يتجاوز الوضع الصريح الوضع التلقائي الافتراضي. أما العناصر غير الموضوعة أو التي تنشئ مسارات ضمنية فتتبع قواعد الوضع التلقائي. تحكّم في مقاسات المسارات الضمنية عبر `grid-auto-columns` و`grid-auto-rows`، وفي التدفّق عبر `grid-auto-flow` (مثل `grid-flow-row-dense`).
