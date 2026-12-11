---
title: "Exercises (تمارين)"
lang: ar
source: "https://stevekinney.com/courses/visual-studio-code/vscode-emmet-exercises"
---

ليست لدينا فرص كثيرة للتطبيق العملي في هذه الدورة، فلنغتنم الفرصة المتاحة لنا.

## Guided Practice (تدريب موجّه)

جرّب هذه التمارين. وسأعطيك الإجابات في الجولة الأولى.

### Basic HTML5 Template (قالب HTML5 الأساسي)

اكتب `html:5` لتوليد هيكل HTML5 كامل.

لا زخرفة هنا، بل الأساسيات فقط. وإن لم تتقن هذا، فستظل تعيد كتابة الأساسيات إلى الأبد، أو تنسخها وتلصقها مثلنا جميعًا.

### Simple Nesting (تداخل بسيط)

أنشئ ترويسة فيها قائمة تنقّل باستخدام: `header>nav>ul>li*3`

حان وقت التداخل باحتراف. يقدّم لك هذا التحدي التسلسلات الهرمية بلطف، فاعتبره بناء شجرة عائلة صغيرة بلغة HTML.

### Sibling Multiplication with Dynamic Text (ضرب العناصر الشقيقة مع نص ديناميكي)

ولّد قائمة غير مرتّبة بعناصر مرقّمة بكتابة: `ul>li.item$*5{Item $}`

هنا يظهر دور ذلك الرمز الغامض_ *$* _وهو تذكرتك للترقيم التلقائي للأشياء، فمن لديه وقت لكتابة «Item 1» و«Item 2» وهكذا؟

### Grouping and Complex Structures (التجميع والبنى المعقّدة)

ابنِ تخطيطًا بعناصر شقيقة مجمّعة:

```css
div>(header>nav>ul>li*3)+(section>article*2)+footer
```

الآن أنت تتعامل مع مجموعات متعددة في وقت واحد. الأمر أشبه بالأوريغامي في HTML: تطوي وتجمّع وتتوسّع دون أي عناء.

### Attributes and Customization (الخصائص والتخصيص)

أنشئ روابط متعددة منسّقة بخصائص:

```css
ul>li*3>a[href="https://example.com"][title="Visit Example"]{Link $}
```

حان وقت إضافة لمسة شخصية إلى وسومك. يمزج هذا التحدي بين الخصائص والمحتوى الديناميكي ليضمن أن HTML لديك ليس وظيفيًا فحسب، بل أنيقًا أيضًا.

## Challange Time (وقت التحدي)

نعم، هذه أبسط قليلًا، لكنك تتدبّر أمرك بنفسك هذه المرة.

### Basic Paragraph (فقرة أساسية)

أنشئ اختصار Emmet يولّد عنصر `<p>` بأي نص بديل تختاره.

### Simple Unordered List (قائمة غير مرتّبة بسيطة)

اكتب اختصار Emmet يولّد قائمة غير مرتّبة (`<ul>`) بثلاثة عناصر قائمة (`<li>`) يقول كل منها «Item».

### Image Element with Attributes (عنصر صورة بخصائص)

ابنِ اختصار Emmet ينتج وسم `<img>` بخاصية src مضبوطة على «image.jpg» وخاصية alt بقيمة «Placeholder Image».

### Nested Div Structure (بنية div متداخلة)

ابتكر اختصار Emmet ينشئ عنصر `<div>` أبًا يحتوي على `<div>` ابنًا.

### Header with Navigation (ترويسة مع تنقّل)

صُغ اختصار Emmet يولّد `<header>` يحتوي على `<nav>` فيه قائمة غير مرتّبة (`<ul>`) بعنصرَي قائمة (`<li>`).

## Solutions (الحلول)

تجد الحلول [هنا](https://stevekinney.com/courses/visual-studio-code/vscode-emmet-solutions).
