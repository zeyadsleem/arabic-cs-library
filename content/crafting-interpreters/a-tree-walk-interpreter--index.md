---
title: "A Tree-Walk Interpreter (مفسّر تجوّل الشجرة)"
lang: ar
source: https://craftinginterpreters.com/
author: "Robert Nystrom"
license: "CC BY-NC-ND 4.0"
---

بهذا الجزء، نبدأ jlox، وهو أوّل **interpreter (المفسّر)** من بين الاثنين. لغات البرمجة موضوعٌ هائل يحتوي كمًّا
هائلًا من الـ **concepts (المفاهيم)** و**terminology (المصطلحات)** التي يجب أن تحشرها في ذهنك دفعةً واحدة. ونظريّة لغات
البرمجة تتطلّب درجةً من الصرامة الذهنية لم تحتج إلى استدعائها على الأرجح منذ امتحان
**calculus (التكامل اللانهائي)** الأخير. (ولحسن الحظ، ليس في هذا الكتاب نظريّة
كثيرة.)

يتطلّب تنفيذ مفسّر بعض الحيل المعمارية و**design patterns (أنماط التصميم)** التي ليست شائعة في أنواع
التطبيقات الأخرى، لذا سنعتاد أيضًا على الجانب الهندسي من الأمور. ومع كل ذلك، سنُبقي
الشيفرة التي نضطر لكتابتها بسيطة قدر الإمكان.

في أقل من ألفَي سطر من code Java نظيف، سنبني interpreter كاملًا لـLox ينفّذ كل ميزة من
ميزات اللغة، تمامًا كما حدّدناها. تعمل الفصول الأولى من الأمام إلى الخلف عبر مراحل
الـ interpreter -- [scanning][]، و[parsing][]، و[evaluating code][]. وبعد ذلك، نضيف ميزات
اللغة واحدةً تلو الأخرى، فنحوّل آلة حاسبة بسيطة إلى لغة برمجة نصّية مكتملة.

[scanning]: /book/crafting-interpreters/scanning/index
[parsing]: /book/crafting-interpreters/parsing-expressions/index
[evaluating code]: /book/crafting-interpreters/evaluating-expressions/index
