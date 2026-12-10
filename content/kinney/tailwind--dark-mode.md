---
title: "Dark Mode (الوضع الداكن)"
lang: ar
source: "https://stevekinney.com/courses/tailwind/dark-mode"
---

الوضع الداكن ميزة شائعة تقلّل إجهاد العين وتتيح للمستخدمين تخصيص تجربتهم في التصفّح. ويوفّر Tailwind CSS طريقة مرنة لتنفيذ الوضع الداكن عبر منهجه المعتمد على **utilities (الأصناف المساعدة)** ونظام **variants (المُبدّلات)**.

## Leveraging the `dark:` Variant (الاستفادة من مُبدّل `dark:`)

مُبدّل `dark:` في Tailwind هو أساس تنفيذ الوضع الداكن. فهو يتيح لك تطبيق الأنماط بشكل شرطي عندما يكون الوضع الداكن نشطًا. وافتراضيًا، يستخدم `dark:` استعلام الوسائط `prefers-color-scheme: dark`، فتُطبَّق الأنماط تلقائيًا إذا كان نظام المستخدم أو متصفّحه يفضّل نظام ألوان داكنًا.

ولاستخدامه، أضف `dark:` قبل أي utility. فمثلًا، لتغيير خلفية عنصر إلى رمادي داكن ونصّه إلى أبيض في الوضع الداكن:

*الاستفادة من مُبدّل dark: — المثال 1 — [افتح المثال](https://stevekinney.com/generated/playgrounds/e1b9b7a743a6a44a2ef89e822d9cfc7ae88469590dd503535e567813d34eb796.html)*

```html
<div class="bg-white text-gray-900 dark:bg-gray-800 dark:text-white">
  Content that adapts to light and dark mode.
</div>
```

هنا، `bg-white` و`text-gray-900` هما الأنماط الافتراضية (للوضع الفاتح)، بينما يتجاوز `dark:bg-gray-800` و`dark:text-white` هذين النمطين عندما تتطابق `prefers-color-scheme: dark`. وهذا يبقي أنماط الأوضاع المختلفة مجتمعةً مع عنصرها.

وبخلاف CSS التقليدية حيث قد يكون لصنف واحد أنماط مختلفة داخل استعلام وسائط، فإن `dark:bg-gray-800` في Tailwind *لا* يعرّف إلا للحالة الداكنة. وهذا الفصل يبسّط التفكير في الأنماط.

وتعمل مُبدّلات `dark:` مع أغلب الـ utilities: الألوان، والـ **typography (التنضيب)**، والمسافات، والحدود، والـ **transforms (التحويلات)**، والـ **filters (الفلاتر)**.

## Implementing Manual Dark Mode Toggling (تنفيذ تبديل يدوي للوضع الداكن)

توفّر تطبيقات كثيرة مبدّلًا يدويًا للوضع الداكن. ويدعم Tailwind ذلك بتتيحتك تجاوز السلوك الافتراضي لمُبدّل `dark:`.

وبدلًا من `prefers-color-scheme`، يمكنك إعداد `dark:` لاستخدام محدِّد CSS، مثل class أو **data attribute (سمة بيانات)** على عنصر في المستوى الأعلى (غالبًا `<html>`).

تجاوز مُبدّل `dark` في ملف الأنماط الرئيسي:

```css
@import 'tailwindcss';

@theme {
  /* ... other theme variables */
}

/* Override dark variant to use a class */
@custom-variant dark {
  :where(.dark)&;
}
```

أو استخدم سمة بيانات:

```css
@import 'tailwindcss';

@theme {
  /* ... other theme variables */
}

/* Override dark variant to use a data attribute */
@custom-variant dark {
  :where([data-theme="dark"])&;
}
```

والآن تُطبَّق أنماط `dark:` عندما يكون `.dark` أو `data-theme="dark"` على **ancestor (عنصر سلف)**.

ويتطلّب تنفيذ المبدّل JavaScript لإضافة الصنف أو السمة أو إزالتها على `<html>`. واحفظ تفضيل المستخدم (مثلًا في `localStorage`) ليبقى الوضع المختار ساريًا.

### Supporting System Preference Alongside Manual Toggle (دعم تفضيل النظام إلى جانب التبديل اليدوي)

لتقديم تبديل بين الفاتح والداكن وتفضيل النظام:

1. تحقّق من تفضيل محفوظ ("light" أو "dark" أو "system").
2. إن وُجد تفضيل، فطَبِّقه على `<html>` عند تحميل الصفحة.
3. إن لم يوجد تفضيل أو كان "system"، فتحقّق من `window.matchMedia('(prefers-color-scheme: dark)').matches`.
4. طَبِّق "light" أو "dark" بحسب سمة النظام.
5. استمع إلى `window.matchMedia('(prefers-color-scheme: dark)')` لتغيّرات سمة النظام. فإن كان التفضيل هو "system"، فحدّث `<html>` تبعًا لذلك.
6. حدّث منطق المبدّل لثلاث حالات، مع حفظ اختيار المستخدم.

وهذا يمنح المستخدمين تحكّمًا كاملًا مع احترام إعدادات النظام افتراضيًا.

## Dark Mode and Color Palettes (الوضع الداكن ولوحات الألوان)

تحتوي **color palette (لوحة الألوان)** الافتراضية في Tailwind على **shades (درجات)** كثيرة. وللوضع الداكن، تُستخدم عادةً خلفيات أفتح ونصوص/لمسات أغمق في الوضع الفاتح، ويُعكس ذلك في الوضع الداكن. ويبدّل مُبدّل `dark:` الدرجات بسهولة:

*الوضع الداكن ولوحات الألوان — المثال 2 — [افتح المثال](https://stevekinney.com/generated/playgrounds/51f4438a9e5c54ecdfe8b9357fa6baa3321cc7ef1a5af9337612f33b1814d6b3.html)*

```html
<div class="bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100">Content</div>
```

يدعم Tailwind ألوانًا بمدى واسع، ويعتمد افتراضيًا على OKLCH، ما يحسّن استيفاء الألوان للتدرّجات. ويمكنك انتقال خصائص مثل تدرّجات الخلفية باستخدام `@property` للخصائص المخصّصة الداخلية.

خصّص لوحة الألوان بالتوجيه `@theme`. وستعمل الألوان المخصّصة أيضًا مع `dark:`.

## Stacking Variants with `dark:` (تكديس المُبدّلات مع `dark:`)

يمكن تكديس مُبدّل `dark:` مع مُبدّلات أخرى لشروط أكثر تحديدًا، مثل تأثير تحويم في الوضع الداكن وحده، أو نمط وضع داكن عند نقطة توقّف بعينها.

*تكديس المُبدّلات مع dark: — المثال 3 — [افتح المثال](https://stevekinney.com/generated/playgrounds/2bd466c96266e1dd083f80c41cf25a3e1430302f9b4e32cdd0c6a0a542efa9b0.html)*

```html
<button
  class="bg-blue-500 text-white hover:bg-blue-600 dark:bg-purple-500 dark:text-white dark:hover:bg-purple-600 md:dark:bg-green-500 md:dark:hover:bg-green-600"
>
  Button
</button>
```

هذا الزر أزرق افتراضيًا، وأزرق أغمق عند التحويم. وفي الوضع الداكن، يكون بنفسجيًا، وبنفسجيًا أغمق عند التحويم. وعند نقطة التوقّف `md` في الوضع الداكن، يكون أخضر، وأخضر أغمق عند التحويم. ويبيّن هذا مرونة تكديس المُبدّلات.

## Related Concepts (مفاهيم ذات صلة)

يمكن لأصناف مساعِدة أخرى أن تكمّل الوضع الداكن:

- **`color-mix()`**: يستخدم Tailwind `color-mix()` لمعدِّلات العتامة، فيبسّط ضبط العتامة للألوان ومتغيّرات CSS و`currentColor`.
- **variant الـ `forced-colors`**: يطبّق **media query (استعلام الوسائط)** هذا الأنماط عند تفعيل وضع الألوان الإجبارية، وهو أمر بالغ الأهمية لإتاحة الوصول. ويتضمّن Tailwind utilities الـ `forced-color-adjust` لإدارة الألوان الإجبارية للعناصر المحدّدة.

وفهم مُبدّل `dark:` والتبديل اليدوي ودمج الوضع الداكن مع ميزات Tailwind الأخرى يتيح لك بناء تجارب وضع داكن سهلة الاستخدام.
