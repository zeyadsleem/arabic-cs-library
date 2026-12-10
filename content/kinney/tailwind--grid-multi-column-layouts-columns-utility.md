---
title: "Multi-Column Layouts (التخطيطات متعددة الأعمدة)"
lang: ar
source: "https://stevekinney.com/courses/tailwind/grid-multi-column-layouts-columns-utility"
---

تُعدّ **multi-column layouts (التخطيطات متعددة الأعمدة)** في CSS مفيدة للمحتوى الغنيّ بالنص مثل المقالات. وتوزّع خاصية `columns` في CSS المحتوى على عدد محدّد من الـ **columns (الأعمدة)** أو على columns بعرض أدنى. ويقدّم Tailwind CSS **utilities (أدوات)** تُطابِق هذه الخاصية.

## Defining Multi-column Layouts (تعريف التخطيطات متعددة الأعمدة)

utilities الـ Tailwind الخاصة بخاصية `columns` في CSS تنشئ حاويات متعددة الـ columns. ويمكنك تحديد عدد الـ columns أو عرض الـ column المثالي.

### Setting the Number of Columns (ضبط عدد الأعمدة)

استخدم utilities الـ `columns-<number>` لعدد ثابت من الـ columns. فمثلًا، يقسم `columns-3` المحتوى إلى ثلاثة columns. ويحسب المتصفح عرض الـ column ليملأ الحاوية.

*ضبط عدد الأعمدة — المثال 1 — [افتح المثال](https://stevekinney.com/generated/playgrounds/7038114c98a3d142f3c399bdb81e94ecdfd0d5af8942f35d53498b00645e7e28.html)*

```html
<div class="columns-3 gap-4 rounded-lg bg-gray-100 p-4">
  <p class="mb-4 rounded bg-blue-200 p-3">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
    labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
    laboris nisi ut aliquip ex ea commodo consequat.
  </p>
  <p class="mb-4 rounded bg-red-200 p-3">
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
    mollit anim id est laborum.
  </p>
  <p class="mb-4 rounded bg-green-200 p-3">
    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
    laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto
    beatae vitae dicta sunt explicabo.
  </p>
  <p class="mb-4 rounded bg-yellow-200 p-3">
    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
    consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
  </p>
</div>
```

وهذا مفيد لتصميم متّسق عبر أحجام الشاشات.

### Setting the Width of Columns (ضبط عرض الأعمدة)

على العكس من ذلك، حدّد عرض الـ column المثالي، فينشئ المتصفح بقدر ما يتّسع من columns بهذا العرض التقريبي. وتقدّم Tailwind utilities مثل `columns-xs` إلى `columns-7xl` تقابل عروضًا مُعرَّفة مسبقًا (فمثلًا `columns-sm` هو `24rem`).

*ضبط عرض الأعمدة — المثال 2 — [افتح المثال](https://stevekinney.com/generated/playgrounds/1b73d273441fda95204dfc46596b07d03f05d6b74e394b9aa68b779b4d50394f.html)*

```html
<div class="columns-sm gap-4 rounded-lg bg-gray-100 p-4">
  <p class="mb-4 rounded bg-blue-200 p-3">
    This content flows into columns roughly 24rem wide. The number of columns adjusts based on
    container width.
  </p>
  <p class="mb-4 rounded bg-red-200 p-3">
    Wider containers get more columns. Narrower containers may reduce column count to maintain
    minimum width.
  </p>
  <p class="mb-4 rounded bg-green-200 p-3">
    Each paragraph represents content that will flow naturally across the available columns,
    creating a balanced layout.
  </p>
</div>
```

الـ columns القائمة على العرض مناسبة للتصاميم المستجيبة التي يحدّد فيها المحتوى عدد الـ columns.

### Controlling the Gap Between Columns (التحكم في الـ gap بين الـ columns)

تضيف المتصفحات **gap (فاصلًا)** افتراضيًا صغيرًا بين الـ columns. وتحكّم في ذلك بـ utilities `gap-*` إلى جانب `columns-*`.

*التحكم في الفاصل بين الأعمدة — المثال 3 — [افتح المثال](https://stevekinney.com/generated/playgrounds/2577a180fb3061d3df5775cfc199d941880430fc393b13774548f315baeff600.html)*

```html
<div class="columns-2 gap-8 rounded-lg bg-gray-100 p-4">
  <p class="mb-4 rounded bg-blue-200 p-3">Content for the first column with a larger gap.</p>
  <p class="mb-4 rounded bg-red-200 p-3">Content for the second column.</p>
  <p class="mb-4 rounded bg-green-200 p-3">
    Additional content that will flow across columns naturally.
  </p>
</div>
```

تطبّق utilities الـ `gap-*` خاصية `column-gap`. وفي multi-column layouts، تتحكّم utilities `gap` أو `gap-x` في `column-gap`.

## Flexibility with Arbitrary Values (المرونة مع القيم العشوائية)

تتيح صيغة **arbitrary values (القيم العشوائية)** في Tailwind أي قيمة CSS في أصناف الـ utilities. وهذا مفيد إذا لم تناسب قيم `columns` المُعرَّفة مسبقًا، أو مع قيم ديناميكية مثل CSS **variables (متغيّرات)**.

### Arbitrary Column Count (عدد columns عشوائي)

حدّد عدد columns مخصّصًا عبر `columns-[<number>]`.

*عدد أعمدة عشوائي — المثال 4 — [افتح المثال](https://stevekinney.com/generated/playgrounds/c3bb218fdcffcbecb5c35666913cb50e84a32988c8b0f0dff28b6f027c2d809f.html)*

```html
<div class="columns-[5] gap-4 rounded-lg bg-gray-100 p-4">
  <div class="mb-4 rounded bg-blue-200 p-3">Column content 1</div>
  <div class="mb-4 rounded bg-red-200 p-3">Column content 2</div>
  <div class="mb-4 rounded bg-green-200 p-3">Column content 3</div>
  <div class="mb-4 rounded bg-yellow-200 p-3">Column content 4</div>
  <div class="mb-4 rounded bg-purple-200 p-3">Column content 5</div>
</div>
```

### Arbitrary Column Width (عرض column عشوائي)

حدّد عرض column مخصّصًا عبر `columns-[<value>]`، حيث `<value>` أي طول في CSS.

*عرض عمود عشوائي — المثال 5 — [افتح المثال](https://stevekinney.com/generated/playgrounds/45508072518e388dfd318ced9b1b4efa06d484568fd5c83b98e594547a78217d.html)*

```html
<div class="columns-[300px] gap-4 rounded-lg bg-gray-100 p-4">
  <div class="mb-4 rounded bg-blue-200 p-3">Content flows into columns ~300px wide</div>
  <div class="mb-4 rounded bg-red-200 p-3">Each column will be approximately 300 pixels wide</div>
  <div class="mb-4 rounded bg-green-200 p-3">
    The number of columns adjusts based on container width
  </div>
</div>
```

### Using CSS Variables with Arbitrary Values (استخدام متغيّرات CSS مع القيم العشوائية)

```css
:root {
  --article-column-width: 20rem;
  --another-width-var: 18rem;
}
```

أشِر إلى CSS variables عبر `columns-[var(--my-column-width)]` أو عبر اختصار **custom property (خاصية مخصّصة)** `columns-(<custom-property>)`.

*استخدام متغيّرات CSS مع القيم العشوائية — المثال 6 — [افتح المثال](https://stevekinney.com/generated/playgrounds/c6fb806f8a87d101a1e34c44939a3c054b05c0112682b204ba77302fd9a0fa69.html)[CSS](#playground-css-column-vars)*

```html
<div class="mb-4 columns-[var(--article-column-width)] gap-4 rounded-lg bg-gray-100 p-4">
  <div class="mb-4 rounded bg-blue-200 p-3">Column width controlled by a CSS variable</div>
  <div class="mb-4 rounded bg-red-200 p-3">
    Dynamic column sizing based on CSS custom properties
  </div>
</div>

<div class="columns-(--another-width-var) gap-4 rounded-lg bg-gray-100 p-4">
  <div class="mb-4 rounded bg-green-200 p-3">Another way to use a CSS variable</div>
  <div class="mb-4 rounded bg-yellow-200 p-3">Shorthand syntax for custom properties</div>
</div>
```

يتيح ذلك تحكمًا متقدّمًا، مثل ضبط عروض الـ columns بناءً على قيم السمة.

## Responsive Multi-column Layouts (تخطيطات متعددة الأعمدة مستجيبة)

تعمل قدرات التصميم المستجيب في Tailwind مع utilities الـ multi-column عبر الصيغ الخاصة بـ **breakpoints (نقاط التوقف)** المحدّدة.

طبّق utilities `columns-*` مختلفة عند الـ breakpoints المختلفة.

*التخطيطات متعددة الأعمدة المستجيبة — المثال 7 — [افتح المثال](https://stevekinney.com/generated/playgrounds/21eebe3e49cc7ed1708fefbd8e44fd90b8513a50d042c9610274c53a5bdb5d8e.html)*

```html
<div class="columns-1 gap-4 rounded-lg bg-gray-100 p-4 sm:columns-2 md:columns-3 lg:columns-4">
  <!-- 1 column on small, 2 on medium, 3 on large, 4 on extra large screens -->
  <p class="mb-4 rounded bg-blue-200 p-3">This article layout adjusts columns by screen size.</p>
  <p class="mb-4 rounded bg-red-200 p-3">Single column on small mobile devices for readability.</p>
  <p class="mb-4 rounded bg-green-200 p-3">Transitions to multiple columns as screen widens.</p>
  <p class="mb-4 rounded bg-yellow-200 p-3">Ensures optimal reading experience across devices.</p>
  <p class="mb-4 rounded bg-purple-200 p-3">Content flows naturally across available columns.</p>
</div>
```

يبيّن هذا المثال عمودًا واحدًا يبدأ بالجوال أولًا، ويُستبدل عند الـ breakpoints `sm` و`md` و`lg`.

## Customizing Multi-column Settings (تخصيص إعدادات الـ multi-column)

تستخدم Tailwind تهيئة قائمة على CSS أولًا عبر التوجيه `@theme`. خصّص عروض الـ columns المُعرَّفة مسبقًا (`columns-xs` إلى `columns-7xl`) أو أضف عروضًا جديدة بتعريف CSS variables داخل `@theme`. وهذه تُطابِق نطاق `--container-*`.

```css
/* In your main CSS file */
@import 'tailwindcss';

@theme {
  /* Extend default container widths */
  --container-8xl: 90rem; /* New larger width */

  /* Override default container widths */
  --container-sm: 20rem; /* Make 'sm' columns narrower */

  /* Define a custom column width */
  --article-column-width: 350px;
}
```

ستصبح utility الـ `columns-8xl` الجديدة متاحة، وسيستخدم `columns-sm` القيمة المحدّثة. واستخدم `--article-column-width` مع `columns-[var(--article-column-width)]`.

استبدل القيم الافتراضية أو عطّلها بضبطها على `initial` داخل `@theme`.

## Tailwind 4 Enhancements (تحسينات Tailwind 4)

تستفيد utilities الـ multi-column من تحسينات Tailwind 4:

- يقدّم محرّك Oxide المبنيّ على Rust عمليات بناء أسرع.
- يجعل اكتشاف المحتوى بلا إعداد العملية أكثر بساطة.
- التهيئة القائمة على CSS أولًا عبر `@theme` أكثر أصالة.

- arbitrary values لـ CSS variables تستخدم أحيانًا صيغة `-(...)`، مع بقاء `[<value>]` هي الأساسية.

## Conclusion (الخاتمة) {#conclusion}

يبسّط Tailwind CSS multi-column layouts المستجيبة عبر utilities `columns` و`gap`. وهو يدعم الـ columns الثابتة أو القائمة على العرض والتعديلات المستجيبة. وتوفّر arbitrary values والتهيئة القائمة على CSS أولًا في Tailwind 4 مرونة إضافية.
