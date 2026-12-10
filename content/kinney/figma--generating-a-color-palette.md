---
title: "Generating a Color Palette (توليد لوحة ألوان)"
lang: ar
source: "https://stevekinney.com/courses/figma/generating-a-color-palette"
---

> **ابتكار لوحة ألوان**
>
> نظرية الألوان خارج قليلًا عن الموضوعات التي سنغطّيها اليوم، لكنني أردت أن أرشدك إلى بعض الأدوات التي أستخدمها عندما أحاول ابتكار لوحة ألوان. **إخلاء مسؤولية**: أنا مهندس و*لست* مصمّمًا.
>
> - [UIColors.app](http://uicolors.app/)
> - [Coolors](https://coolors.co/)
> - [Paletton](https://paletton.com/)

هناك تقنيتان أساسيتان — بل واحدة ونصف في الحقيقة — لإنشاء لوحة ألوان:

- خُذ بعض الرموز غير الدلالية (non-semantic tokens) ثم اشتقّ ألوانك الدلالية منها.
- تجاوز تلك الخطوة واذهب مباشرة إلى بعض الألوان الدلالية.

وعلى مدى زمني طويل بما يكفي، سينتهي بك الأمر على الأرجح إلى استخدام الكثير من الألوان المختلفة في تطبيقك، لذا من المنطقي أن تتبع المقاربة الأولى، لكنك تريد دائمًا أن تنتهي إلى شيء أقرب إلى الثانية.

> **الحجّة لصالح الألوان الدلالية**
>
> إليك **تمرين ذهني**: لنفترض أن علامة شركتك التجارية لون أحمر من نوع ما. لذا تستخدم `red` في كل أنحاء شيفرتك وتصميماتك. ثم تقرّر السلطات المؤسسية إعادة بناء العلامة أو يحدث نوع من الاندماج أو الاستحواذ. ستكون أكثر سعادة كشخص أو كفريق إذا استخدمت `brand` أو `primary` بدلًا من `red` في كل مكان. وينطبق الأمر نفسه على حالات مثل النجاح والخطأ والمعلومات والخطر.

أبدأ عادةً بالألوان الدلالية التالية:

- **المعلومات (Information)**: يُعبَّر عنها غالبًا بلون أزرق يدل على الوضوح والهدوء.
- **النجاح (Success)**: يُستخدم الأخضر عادةً، وهو يوحي بالأمان و«المضيّ قدمًا».
- **التحذير (Warning)**: البرتقالي أو الأصفر، للدلالة على الحذر دون خطر وشيك.
- **المعلومات/الإجراءات الخطرة (Dangerous Information/Actions)**: الأحمر، لأنه يشير عالميًا إلى التوقّف أو الخطأ.

## Generating Color Variables (توليد متغيّرات الألوان)

هناك *الكثير* من الأدوات لتوليد لوحة ألوان. ويعجبني حقًا [uicolors.app](https://uicolors.app/). فلديهم [إضافة رائعة حقًا لـ Figma](https://www.figma.com/community/plugin/1242548152689430610/tailwind-css-color-generator) تتيح لك توليد لوحة ألوان تتوافق مع دلالات [Tailwind](https://tailwindcss.com/). ولست مضطرًا لاستخدام Tailwind كي تستعملها. إنها بالتأكيد نقطة انطلاق جيدة للبدء.

![مولّد ألوان Tailwind CSS](/images/kinney/13998371ea9c453a.webp)

وكما ترى، تُنشئ فورًا [الأنماط](https://stevekinney.com/courses/figma/styles) و[المتغيّرات](https://stevekinney.com/courses/figma/variables) في أثناء ذلك. ويمكنك أيضًا تحديد **Generate a color guide** لإنشاء مكوّن يتيح لك رؤية لوحة ألوانك بسهولة.

## Exercise (تمرين)

لنولّد لوحة ألوان بالألوان الدلالية التالية:

- **Primary**
- **Success**
- **Information**
- **Warning**
- **Danger**

واختياريًا، يمكنك إنشاء مجموعة ألوان **Neutral** و**Secondary**. استخدم إطارًا (frame) و[التخطيط التلقائي (auto layout)](https://stevekinney.com/courses/figma/auto-layout) لإنشاء دليل أنماط لرموزك. وينبغي أن يبدو على نحو ما يلي.

![لوحة ألوان مولَّدة باستخدام وظيفة Tailwind CSS Color Generator](/images/kinney/d65a9470e22b6263.webp)

## Using Colors in Code (استخدام الألوان في الشيفرة)

يمكنك ربط هذه الألوان بـ [dev-mode](https://stevekinney.com/courses/figma/dev-mode) أو تصدير المتغيّرات، لكن يمكنك أيضًا استخدام [**UI Colors**](https://uicolors.app/) لإنشاء سمة Tailwind أو متغيّرات CSS تستخدمها في شيفرتك الفعلية.

![موقع UIColors.app](/images/kinney/85fbe4e0e0734659.webp)

النقر على **Export** يسهّل الحصول على أنماطك كشيفرة بالصيغة التي تحتاجها.

![تصدير الألوان من UIColors.app](/images/kinney/7b354fc736db8b61.webp)

وهناك أيضًا عدد من الأدوات الأخرى التي يمكنك استخدامها لإخراج متغيّراتك من Figma.

- [Token Variable Export](https://www.figma.com/community/plugin/1264267851877180830)
- [Advanced Variable Export](https://www.figma.com/community/plugin/1260472771849439434)
