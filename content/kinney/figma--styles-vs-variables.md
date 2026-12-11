---
title: "Styles Versus Variables (الأنماط مقابل المتغيّرات)"
lang: ar
source: "https://stevekinney.com/courses/figma/styles-vs-variables"
---

إذا كنت تفكّر بينك وبين نفسك في احتمال وجود بعض التداخل بين **variables (المتغيّرات)** و[الأنماط](https://stevekinney.com/courses/figma/styles) في Figma، فأنت بالتأكيد في صحبة جيدة.

- تتيح لك variables تعريف مخرجات CSS في وضع المطوّر.
- يمكن استخدام variables — وخصوصًا متغيّرات الأرقام — لتعريف خصائص قابلة لإعادة الاستخدام مثل عروض الحدود.
- تدعم variables الأوضاع. أما **styles (الأنماط)** فلا.
- لا يمكن للمتغيّرات تخزين سوى قيمة واحدة، بينما يمكن للأنماط تخزين مجموعات من القيم.
- حتى وقت كتابة هذا النص، لا يمكنك تخزين أشياء مثل التدرّجات أو قيم الصور في variables — بل عليك استخدام styles. **ملاحظة**: دعم التدرّجات والصور [قادم قريبًا](https://help.figma.com/hc/en-us/articles/4406787442711-Figma-beta-features#Coming_soon).
- حتى وقت كتابة هذا النص، لا يمكنك فعل الكثير بـ[الخطوط](https://stevekinney.com/courses/figma/typography) فيما يتعلق بـ variables. ولهذا ستحتاج إلى استخدام styles. كما أن [دعم الخطوط قادم قريبًا](https://help.figma.com/hc/en-us/articles/4406787442711-Figma-beta-features#Coming_soon) أيضًا.
- يمكن تحديد نطاق variables. أما styles فلا.

أميل إلى تفضيل variables على styles، لكنني أعترف أنني أشكّ أحيانًا وأتساءل إن كانت styles فكرة أفضل.

**يمكن بناء styles فوق variables، لكن لا يمكن بناء variables فوق styles.** وفي أشياء مثل الألوان، يمكنك تركيب styles من variables. لذا، ليس بالضرورة أن يكون النهجان متعارضين.
