---
title: "Dynamic Programming (البرمجة الديناميكية)"
book: hello-algo
chapter: chapter_dynamic_programming
slug: index
order: 97
lang: ar
---
![البرمجة الديناميكية](/images/hello-algo/chapter_dynamic_programming--chapter_dynamic_programming.jpg)

<div class="note">

تصبّ الجداول في الأنهار، وتصبّ الأنهار في البحر.

تجمع البرمجة الديناميكية حلول المسائل الصغيرة في حل المسألة الكبيرة، فتقودنا خطوةً بخطوة إلى الضفة الأخرى من حلّ المسائل.

</div>

## From Small Answers to a Large One (من حلول صغيرة إلى حلّ كبير)

**dynamic programming (البرمجة الديناميكية)** تجمع حلول مسائل صغيرة في حلّ مسألة كبيرة. وتفكيك المسألة إلى مسائل فرعية أسلوب عام، لكن البرمجة الديناميكية تختلف عن التقسيم والتغلب وعن التتبّع الرجعي في ما تؤكّد عليه.

## Deriving the Solution (كيف يُبنى الحل)

يبدأ الفصل من مثال كلاسيكي: يعرض حلّه بالتتبّع الرجعي الشامل أولًا، ثم يلاحظ ما فيه من مسائل فرعية متداخلة تُحسب أكثر من مرة، فيستخرج منها حلًّا أكثر كفاءة. ثم يعرض **characteristics of dynamic programming problems (خصائص مسائل البرمجة الديناميكية)**، و**dynamic programming problem-solving approach (منهج حل مسائل البرمجة الديناميكية)**: الخطوات التي يُتّبع بها الحل.

ثم يطبّق المنهج على **0-1 knapsack problem (مشكلة الحقيبة 0-1)** و**unbounded knapsack problem (مشكلة الحقيبة غير المحدودة)**، وعلى **edit distance problem (مشكلة مسافة التحرير)**، أي أقلّ عدد تعديلات يحوّل بها نصّ نصًّا آخر، وهي مسألة تُستعمل في استرجاع المعلومات وفي معالجة اللغة الطبيعية لقياس تشابه تسلسلين.

## What This Chapter Covers (ما يغطّيه هذا الفصل)

- **Introduction to dynamic programming (مقدمة في البرمجة الديناميكية)**: من الحل الشامل إلى الحل الاقتصادي.
- **Characteristics of dynamic programming problems (خصائص مسائل البرمجة الديناميكية)**: ما يجعل مسألةً مسألة برمجة ديناميكية.
- **Dynamic programming problem-solving approach (منهج حل مسائل البرمجة الديناميكية)**: خطوات الحل بالترتيب.
- **0-1 knapsack and unbounded knapsack**: صورتان للمسألة نفسها.
- **Edit distance problem (مشكلة مسافة التحرير)**: تطبيق على النصوص.
