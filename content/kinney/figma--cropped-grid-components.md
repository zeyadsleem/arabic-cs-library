---
title: "Cropped Grid Components (مكوّنات الشبكة المقصوصة)"
lang: ar
source: "https://stevekinney.com/courses/figma/cropped-grid-components"
---

كما تعلّمنا مع [المكوّنات](https://stevekinney.com/courses/figma/components) وتعمّقنا قليلًا في [مكوّنات حجز المكان](https://stevekinney.com/courses/figma/placeholder-components)، لا يمكن للمكوّنات أن تستقبل أبناءً مُدرَجين في فتحات، لكن يمكننا إجراء استبدال واحد لواحد. لكن ماذا لو أردنا تبديل أكثر من مكوّن واحد؟ من الحيّل التي يمكننا استخدامها ما يُسمّى **مكوّنات الشبكة المقصوصة**.

> **باختصار**
>
> الخلاصة أن مكوّن الشبكة المقصوصة مجرّد مكوّن يحمل أكثر من نسخة من المكوّن نفسه، ثم نجعله بحجم يكفي فقط لعرض العدد الذي نحتاجه، مع **قصّ** الباقي.
>
> نعم، يبدو حيلة، لكنه [أمر معتمد رسميًا](https://www.figma.com/best-practices/component-architecture/#setting-up-the-cropped-grid-components). أنا لا أضع القواعد هنا.

سنُعِدّ إطارًا ليكون مكوّن قائمة المهام لدينا. ثم نملؤه بعناصر أكثر — في هذه الحالة، مكوّن **Checklist Item** الذي أنشأناه في [القسم السابق](https://stevekinney.com/courses/figma/building-a-checkbox-component) — مما نحتاجه.

1. أنشئ إطارًا فارغًا.
2. اسحب مكوّن **Checklist Item** واحدًا إلى داخله.
3. كرّره عدة مرات.
4. اضبط القيود بحيث يتحرّك مع أعلى الإطار الأب ثم مع وسطه.
