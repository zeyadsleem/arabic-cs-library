---
title: "أنماط البرمجة الوكيلية (Agentic Coding Patterns)"
lang: ar
source: "https://stevekinney.com/courses/ai-development-setup/agentic-coding-patterns"
---

في هذه المرحلة من الدورة، تكون قد رأيت معظم القطع: المهارات، والوكلاء الفرعيون، والخُطّافات، والحلقات، و worktrees. و**pattern (النمط)** طريقة معروفة الجودة لتركيب تلك القطع معًا لحلّ مشكلة تتكرّر. «اجعل وكيلًا ثانيًا يراجع الفرق (diff) دون أن يرى المحادثة» نمط. وكذلك «لا تدع أي مقياس جودة يتراجع أبدًا».

أحتفظ بمكتبة من نحو سبعين نمطًا، ومعظمها تنويعات على مجموعة أصغر بكثير من الأفكار. وهذه الخمسة عشر هي التي كنت سأبقيها لو لم يكن لي أن أبقي سوى خمسة عشر. اخترتها بثلاثة أسئلة: ما مدى شيوع الفشل الذي تمنعه وكلفته، وما مدى رخص تبنّيها، وهل تجعل الأنماط الأخرى تعمل بشكل أفضل؟

كل نمط يقول أيضًا متى *لا* تستخدمه، وهذا هو النصف الذي أتمنّى لو ضمّته مزيد من الكتابات. فالنمط المطبّق على المشكلة الخاطئة لا يفشل في المساعدة فحسب، بل يضيف طقوسًا، ويحرق الرموز، ويمنحك ثقة زائفة.

## The four problems (المشكلات الأربع)

تتجمّع الأنماط حسب المشكلة التي تحلّها.

| Problem (المشكلة) | Patterns (الأنماط) |
| --- | --- |
| [إثبات أنه يعمل](https://stevekinney.com/courses/ai-development-setup/patterns-for-proving-it-works) | حلقة التحقّق، وحلقة الوكيل المدفوعة بالاختبارات، وسقّاطة الاختبارات، وبوّابة الطفرات، والمراجع بسياق جديد |
| [تحديد ما يُبنى](https://stevekinney.com/courses/ai-development-setup/patterns-for-deciding-what-to-build) | ابحث، وخطّط، ونفّذ؛ والمقابلة للوصول إلى مواصفة؛ وتحديد موضع الخلل أولًا |
| [إبقاء السياق مفيدًا](https://stevekinney.com/courses/ai-development-setup/patterns-for-keeping-context-useful) | التعليمات كعقد اختبار، وملف التقدّم، والهندسة المركّبة |
| [تشغيل عمل بلا إشراف](https://stevekinney.com/courses/ai-development-setup/patterns-for-running-unattended-work) | حلقة Ralph، وقاطع الدارة، والاستقلالية المقيّدة بحاجز بشري، وسرب worktrees المتوازي |

إن كنت ستقرأ صفحة واحدة من هذه، فاقرأ الأولى. بحسب تجربتي، أكثر فشل شيوعًا هو أن يقول الوكيل إنه انتهى وهو لم ينتهِ، وتلك المجموعة هي الدفاع.

## How these relate to the rest of the course (كيف ترتبط هذه ببقية الدورة)

تحصل معظم هذه الأنماط على معالجة أعمق في مكان آخر من الدورة، ويربط كل نمط إليها حين تريد التهيئة وأنماط الفشل والمثال المشروح.

والنمط أيضًا ليس آلية. «سقّاطة الاختبارات» فكرة. أما إن كنت تفرضها بقاعدة إذن، أو [خُطّاف](https://stevekinney.com/courses/ai-development-setup/hooks)، أو فحص CI، فذلك قرار منفصل، و [سلّم الإلزام](https://stevekinney.com/courses/ai-development-setup/the-enforcement-ladder) يغطّي ذلك الاختيار. ويمكن أن يسكن النمط في [مهارة](https://stevekinney.com/courses/ai-development-setup/skills)، أو [وكيل فرعي](https://stevekinney.com/courses/ai-development-setup/subagents)، أو سكربت، ويعرض [المهارات النموذجية](https://stevekinney.com/courses/ai-development-setup/exemplar-skills) و [الوكلاء الفرعيون النموذجيون](https://stevekinney.com/courses/ai-development-setup/exemplar-subagents) نسخًا ملموسة لعدد منها.

لا تتبنَّ الخمسة عشر كلها دفعة واحدة. اختر النمط المناسب للفشل الذي تصادفه أكثر من غيره هذا الأسبوع، وأضِف التالي حين تصادف الفشل التالي.
