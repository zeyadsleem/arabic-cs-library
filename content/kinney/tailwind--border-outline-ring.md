---
title: "Borders, Outlines, and Rings (الحدود والأُطُر الخارجية والحلقات)"
lang: ar
source: "https://stevekinney.com/courses/tailwind/border-outline-ring"
---

هناك طرق *مختلفة* لرسم خطوط حول العناصر، وكلها تتصرف على نحو *مختلف* تمامًا. (بالطبع تختلف، أليس كذلك؟) لنبنِ بعض الأمثلة لنرى كيف تعمل `border` و`outline` و`ring` فعليًا في الممارسة.

## Starting with a plain button (البدء بزر بسيط)

لنبدأ بزر أساسي لنرى كيف يؤثر كل أسلوب على التخطيط.

*البدء بزر بسيط — المثال 1 — [افتح المثال](https://stevekinney.com/generated/playgrounds/b4d66028b22562890b7528af6237e16f6918d5292f34c937a61963dca2dabbe6.html)*

```html
<button class="rounded-md bg-blue-600 px-3 py-2 text-white">Button</button>
```

لا شيء مبهر هنا — مجرد زر أزرق ببعض الحشو وزوايا `rounded-md`. لنرَ الآن ما يحدث عندما نضيف أنواعًا مختلفة من «الحدود» إليه.

## Borders: a variable story (الحدود: أمر متغيّر)

لنضف حدًا باستخدام أدوات `border` في Tailwind:

*الحدود: أمر متغيّر — المثال 2 — [افتح المثال](https://stevekinney.com/generated/playgrounds/ffd7c7b15847cec6a1382dd5fd856e0930c0c89d565a0ed98184a762f68430aa.html)*

```html
<button class="rounded-md border-4 border-pink-400 bg-blue-600 px-3 py-2 text-white">
  Click me!
</button>
```

يضيف الصنف `border-4` حدًا بسماكة 4px حول الزر كله. لكن هنا بيت القصيد — ذلك الحد يجعل الزر أكبر فعلًا. صار الزر يشغل مساحة أكبر في الصفحة لأن الحدود جزء من نموذج صندوق CSS.

إن أردنا رؤية ذلك عمليًا، لنضع زرين جنبًا إلى جنب:

*الحدود: أمر متغيّر — المثال 3 — [افتح المثال](https://stevekinney.com/generated/playgrounds/e856511e1d9624d98934f0628ea53c0bad9f0f72d24a0c38a067f95720436931.html)*

```html
<div class="space-x-4 p-4">
  <button class="rounded-md bg-blue-600 px-3 py-2 text-white">No border</button>
  <button class="rounded-md border-4 border-pink-400 bg-blue-600 px-3 py-2 text-white">
    With border
  </button>
</div>
```

ستلاحظ أن الزر الثاني أكبر بوضوح — هذا هو الحد الذي يضيف إلى الحجم الكلي للعنصر. يزداد الأمر سوءًا إذا استخدمنا `hover:` لإضافة الحد.

## The layout-shift problem (مشكلة انزياح التخطيط)

يصبح فرق الحجم هذا مشكلة حقيقية عندما تريد إضافة حدود عند التحويم أو التركيز. شاهد ما يحدث:

*مشكلة انزياح التخطيط — المثال 4 — [افتح المثال](https://stevekinney.com/generated/playgrounds/1e957c2d1ca880977fac1adc68e4781bdc1b72395d4f1e63d3ec120ff623da6d.html)*

```html
<div class="space-x-4 p-4">
  <button class="rounded-md bg-blue-600 px-3 py-2 text-white">No border</button>
  <button class="rounded-md border-pink-400 bg-blue-600 px-3 py-2 text-white hover:border-4">
    With border
  </button>
</div>
```

عندما تحوّم فوق هذا الزر، يكبر فجأة ويدفع كل ما حوله. هذا ليس جيدًا لتجربة المستخدم — يبدو متعثرًا وغير احترافي.

## Outlines: a decent alternative (المحيطات: بديل محترم)

هنا يأتي دور `outline`. ترسم المحيطات خارج العنصر دون التأثير على حجمه:

*المحيطات: بديل محترم — المثال 5 — [افتح المثال](https://stevekinney.com/generated/playgrounds/7cbd02d5c0e9d184c0f80b5b4a76d9de8186ef7ad0b3b06c127be8e65daa51ba.html)*

```html
<div class="space-x-4 p-4">
  <button class="rounded-md bg-blue-600 px-3 py-2 text-white">No border</button>
  <button class="rounded-md bg-blue-600 px-3 py-2 text-white outline-pink-400 hover:outline-4">
    With border
  </button>
</div>
```

الآن عندما تحوّم، تحصل على التغذية البصرية دون أي قفز في التخطيط. أفضل بكثير! ينشئ الصنف `outline-4` محيطًا بسماكة 4px يطفو خارج الزر.

## Outlines for focus states (المحيطات لحالات التركيز)

المحيطات مثالية لإمكانية الوصول لأن قارئات الشاشة ومستخدمي لوحة المفاتيح يعتمدون على مؤشرات التركيز:

*المحيطات لحالات التركيز — المثال 6 — [افتح المثال](https://stevekinney.com/generated/playgrounds/c5da3222ad628fc2d90d8d847da33c701a951f0131fc1d37b6c252ac216ebffc.html)*

```html
<button
  class="rounded-md bg-blue-600 px-3 py-2 text-white focus:outline-2 focus:outline-offset-2 focus:outline-pink-400"
>
  Accessible button
</button>
```

يضيف الصنف `focus:outline-offset-2` فجوة بسماكة 2px بين الزر والمحيط، ما يجعله أسهل في الرؤية. هذا بالضبط نوع الأشياء التي تجعل موقعك أكثر قابلية للاستخدام للجميع.

## The outline limitation (قيد المحيطات)

> **سيبدو هذا جيدًا تمامًا في المتصفحات الحديثة.**
>
> المشكلة أدناه أُصلحت فعليًا في منتصف عام 2023 تقريبًا في جميع المتصفحات الرئيسية. لذا من غير المرجح أن ترى شيئًا معيبًا هنا.
>
> ومع ذلك، إن كنت ما زلت بحاجة إلى دعم المتصفحات القديمة، فلنتظاهر فقط أننا نرى شيئًا خطأً هنا.

لكن للمحيطات قيدًا مزعجًا واحدًا — فهي لا تحترم `border-radius` في المتصفحات القديمة. إن كان لديك عنصر دائري، فسيظل المحيط مربعًا.

*قيد المحيطات — المثال 7 — [افتح المثال](https://stevekinney.com/generated/playgrounds/65af5962b22520d945e6e5f16f331201b03e9863857af0e663ba46fcae21cb30.html)*

```html
<div class="h-16 w-16 rounded-full bg-green-500 outline-4 outline-green-700">
  <!-- Square outline on round element -->
</div>
```

## Rings: do they *exist* at all? (الحلقات: هل هي موجودة حقًا؟)

الحدود والمحيطات أشياء حقيقية™ في CSS. أما `ring`… فليست كذلك. هي *تقنيًا* مجرد ظل صندوق *يبدو* كمحيط.

*الحلقات: هل هي موجودة حقًا؟ — المثال 8 — [افتح المثال](https://stevekinney.com/generated/playgrounds/48b87d71b1a79c0f9aef95126e15703893018d10f40a788f2c3749035712b39c.html)*

```html
<div class="h-16 w-16 rounded-full bg-green-500 ring-4 ring-green-700">
  <!-- Perfect circular ring -->
</div>
```

تقدّم `ring` خيارات تخصيص أكثر للحجم واللون والعتامة. يمكنك أيضًا ضبط `ring` ليُرسم داخل العنصر باستخدام `ring-inset`.

- استخدم `outline` للتأثيرات المباشرة، خصوصًا لمؤشرات التركيز.
- استخدم `ring` عندما تحتاج إلى تحكم أكبر في مظهر الحدود، مثل العتامة والحجم واللون وما إذا كانت داخلية أم خارجية.

## How they differ from outlines (كيف تختلف عن المحيطات)

**أدوات المحيط** تستخدم خاصية `outline` الأصلية في CSS، ما ينشئ ربطًا مباشرًا بمحركات تصيير المتصفح. عند تطبيق `outline-2 outline-blue-500`، تولّد Tailwind CSS مباشرًا: `outline-width: 2px; outline-color: var(--color-blue-500)`. يقدّم هذا النهج الأصلي البساطة ومزايا الأداء.

**أدوات الحلقة**، في المقابل، تنفّذ نظام ظل صندوق متعدد الطبقات متطورًا. صنف مثل `ring-2 ring-blue-500` ينشئ خصائص CSS مخصصة تكدّس عدة ظلال: `--tw-ring-shadow: 0 0 0 2px` مع متغيّرات الألوان. تتيح هذه البنية ميزات مثل إزاحات الحلقة والحلقات الداخلية، لكنها تضيف تعقيدًا. يُحقَّق تأثير إزاحة الحلقة عبر تكديس عدة ظلال صندوق — ظل صلب واحد يطابق لون الخلفية لإنشاء مظهر الفجوة، يتبعه ظل الحلقة الفعلي.

**تدعم المتصفحات الحديثة الآن `border-radius` للمحيطات**، ما يحل المشكلة القديمة التي كانت المحيطات تظهر فيها مربعة حول العناصر المستديرة. نفّذت Firefox ذلك في أبريل 2021، وChrome في سبتمبر 2021، ولحقت Safari (أخيرًا) في مارس 2023. يزيل هذا التقدّم أحد الأسباب الرئيسية التي جعلت المطورين يفضّلون ظل الصندوق لحالات التركيز تاريخيًا.

> **كلمة عن وضع التباين العالي**
>
> يبرز أهم فرق في توافق المتصفحات في **وضع التباين العالي في Windows**. يصبح ظل الصندوق (وبالتالي أدوات الحلقة) غير مرئي تمامًا في وضع إمكانية الوصول هذا، بينما تُحفظ خصائص المحيط وتُعدَّل تلقائيًا إلى ألوان النظام. لهذا التمييز آثار عميقة على الامتثال لإمكانية الوصول.

> **باختصار**
>
> **أدوات المحيط هي الفائز الواضح لحالات الاستخدام الحرجة لإمكانية الوصول**، خصوصًا مؤشرات التركيز. فهي تعمل تلقائيًا مع وضع التباين العالي في Windows، وتحترم تفضيلات المستخدم لأنماط التركيز المخصصة، وتتوافق مع متطلبات WCAG 2.4.7 لمؤشرات التركيز المرئية.
>
> استخدم الحلقات لأغراض تزيينية فقط.

## Stacking several rings (تكديس عدة حلقات)

إليك شيئًا رائعًا — يمكنك تكديس عدة حلقات للحصول على تأثيرات أكثر تعقيدًا:

*تكديس عدة حلقات — المثال 9 — [افتح المثال](https://stevekinney.com/generated/playgrounds/6b48e0465ab7b8540aa7b6514345b23f073c781618afeb20ff312e7e4d59ecab.html)*

```html
<button
  class="rounded-md bg-purple-500 px-3 py-2 text-white ring-4 ring-purple-300 ring-offset-4 ring-offset-green-300"
>
  Fancy button
</button>
```

ينشئ `ring-offset-2` مسافة بين العنصر والحلقة، ويضبط `ring-offset-purple-100` لون تلك المسافة. هذا ينشئ تأثيرًا طبقًا يبدو مصقولًا حقًا.

تمنحك الحلقات تحكمًا دقيقًا في الألوان والعتامة:

*تكديس عدة حلقات — المثال 10 — [افتح المثال](https://stevekinney.com/generated/playgrounds/6139bc4b1b3ddfd2077ce2eab65322662bd1948bbae1840daea16c5d01fa04a8.html)*

```html
<button class="rounded-md bg-red-500 px-3 py-2 text-white ring-4 ring-red-500/30">
  Semi-transparent ring
</button>
```

الجزء `/30` في نهاية `ring-red-500/30` يجعل عتامة الحلقة 30%، ما ينشئ تأثير توهج خفيف.

## When to use each one (متى تستخدم كلًّا منها)

بعد بناء كل هذه الأمثلة، إليك متى تلجأ إلى كل نهج:

### Use `border` when… (استخدم `border` عندما…)

- تحتاج إلى حدود هيكلية فعلية (مثل خلايا الجدول أو حواف البطاقات).
- يكون الحد جزءًا من التصميم، لا مجرد حالة تفاعل.
- لا تمانع أن يشغل العنصر مساحة أكبر.

### Use `outline` when… (استخدم `outline` عندما…)

- تحتاج إلى تصحيح سريع (ضع `outline` على كل شيء لرؤية التخطيطات).
- تبني حالات تركيز لعناصر غير مستديرة بـ `rounded-md` — وتستهدف متصفحات ما قبل منتصف 2023.
- تريد شيئًا لن يؤثر على التخطيط قطعًا.

### Use `ring` when… (استخدم `ring` عندما…)

- تحتاج إلى تكديس عدة تأثيرات بصرية.
