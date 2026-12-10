---
title: "Review Portability Beyond Bugbot (قابلية نقل المراجعة إلى ما هو أبعد من Bugbot)"
lang: ar
source: "https://stevekinney.com/courses/self-testing-ai-agents/review-portability-beyond-bugbot"
---

يعجبني Bugbot. لكنني أيضًا لا أريد أن تنهار حلقة المراجعة لديك في اللحظة التي يستخدم فيها فريقك أداة مختلفة.

وهذا هو مقصد هذا الملحق.

تتغيّر الأسماء. أما الحلقة الكامنة فلا تتغيّر. [Cursor Bugbot](https://cursor.com/docs/bugbot) و[مراجعة الشيفرة في GitHub Copilot](https://docs.github.com/en/copilot/tutorials/optimize-code-reviews) و[المراجعة التلقائية في Codex](https://help.openai.com/en/articles/11369540-codex-in-chatgpt) كلها تقوم على الهيكل نفسه: وكيل ثانٍ يقرأ الفرق، ويترك ملاحظات، ثم يحوّل وكيل التأليف أو الإنسان الملاحظات المتكررة إلى قواعد في المنبع.

> **المتطلب السابق**
>
> ابدأ بـ[الرأي الثاني](https://stevekinney.com/courses/self-testing-ai-agents/the-second-opinion) و[ضبط Bugbot ليناسب قاعدة شيفرتك](https://stevekinney.com/courses/self-testing-ai-agents/tuning-bugbot-for-your-codebase). يفترض هذا الملحق أنك تفهم بالفعل لماذا تهمّ حلقة الرأي الثاني. والشيء الوحيد الذي يتغيّر هنا هو المساحة السطحية الخاصة بكل مورّد.

## The portable parts of the loop (الأجزاء القابلة للنقل من الحلقة)

حين أنتقل من أداة مراجعة إلى أخرى، هذه هي الأشياء التي أضع لها خريطة أولًا:

- **المُشغِّل**: متى تجري المراجعة؟
- **سطح التعليمات**: من أين يتعلّم المراجع قواعد المستودع؟
- **سياسة الملاحظات**: أي التعليقات حاجزة، وأيها استشارية؟
- **معالجة التكرار**: ماذا يحدث حين تتعثّر ثلاثة طلبات سحب متتالية في الفئة نفسها من المشكلات؟
- **قاعدة إعادة المراجعة**: كيف تعرف الأداة أن عليها النظر مرة أخرى بعد إصلاح؟

هذه هي الواجهة الحقيقية. وكل ما عدا ذلك زخرفة منتج.

## Runner models (نماذج المُشغِّلات)

بعض الأدوات تراجع تلقائيًا عند فتح طلب السحب. وبعضها يعيد المراجعة مع كل دفعة. وبعضها يحتاج إلى تعليق أو إلى إجراء صريح.

وقاعدة النقل بسيطة: **وثّق المُشغِّل في المستودع، لا في رأسك فقط.**

فإن كان المراجع لا يعمل إلا حين يكتب أحدهم عبارة سحرية، فهذا ليس اختبارًا ذاتيًا. بل طقس.

## Instruction surfaces vary more than people expect (أسطح التعليمات تتفاوت أكثر مما يتوقّع الناس)

هذا هو الجزء الذي يلسع الفرق.

قد يقرأ Bugbot الملف `.cursor/BUGBOT.md`. وقد يقرأ Copilot الملف `.github/copilot-instructions.md` إضافة إلى أي تعليمات مستودع تُظهرها عبر GitHub. وقد يعمل Codex انطلاقًا من مُوجِّه على مستوى المستودع، أو من سير عمل موصول، أو من تعليمة يدوية من نوع «راجع هذا الفرق». أما تعليقات المراجعة العادية في GitHub فليس لها ملف تعليمات مدمج على الإطلاق، ومعنى ذلك أنك تحتاج إلى دليل إرشادي في المستودع إن أردت الاتساق.

مداخل مختلفة. والمهمة واحدة: أن تمنح المراجع سياقًا كافيًا ليلتقط مشكلاتك بدل أن يختلق مشكلات جديدة.

لذا، حين تنقل الحلقة، لا تبدأ بـ«أي زر أنقر؟». ابدأ بـ«من أين يقرأ هذا المراجع القواعد؟».

## Unify the findings, not the tool (وحّد الملاحظات، لا الأداة)

أسرع طريقة لجعل أدوات المراجعة قابلة للنقل هي توحيد كيفية تفسير الملاحظات.

وأنا أحب ثلاث سلال:

- **حاجزة**: الأمان، وفقدان البيانات، وكسر المصادقة، ومشكلات الصحة
- **تحتاج حكمًا**: ملاءمة المعمارية، والتسمية، والمنطق غير الواضح، والأنماط المريبة
- **ضجيج**: ثرثرة أسلوب قليلة القيمة أو تعليقات مكرّرة لا تغيّر الرقعة

إن صنّفت الملاحظات على هذا النحو، صار المورّد أقل أهمية. فوكيل التأليف أو الإنسان يعرف الآن كيف يستجيب حتى لو جاء التعليق من منتج مختلف. وللنسخة الميكانيكية من هذا التوحيد، فإن مخطط JSON مشتركًا يُمرَّر إلى `claude -p --json-schema` أو `codex exec --output-schema` يفرض على كل أداة مراجعة الشكل الناتج نفسه — انظر [مخرجات سطر الأوامر المهيكلة كغراء للخط الأنابيب](https://stevekinney.com/courses/self-testing-ai-agents/structured-cli-output-as-pipeline-glue).

## The rule of three still applies (قاعدة الثلاثة ما زالت تنطبق)

هذا الجزء لا يتغيّر لمجرد أن الشعار تغيّر.

إن تعثّرت ثلاثة طلبات سحب في الملاحظة نفسها:

- أولًا، أضف التعليمة أو شدّدها
- بعدها، أضف قاعدة فحص ثابت أو تحققًا ساكنًا إن كانت المشكلة ميكانيكية
- وأخيرًا، أضف اختبارًا إن كانت المشكلة سلوكية

وهكذا تتوقّف ملاحظات المراجعة عن التكرار وتبدأ في أن تصبح بنية تحتية.

والمهم أن تعيش سياسة التصعيد في المستودع. وإلا فإن كل انتقال بين الأدوات يعيد الفريق إلى الحكايات الشفهية.

## A portable review matrix (مصفوفة مراجعة قابلة للنقل)

هذه هي المصفوفة التي أريدها مكتوبة فعلًا:

| السطح | المُشغِّل | مصدر القواعد | آلية إعادة المراجعة | أفضل استخدام |
| --- | --- | --- | --- | --- |
| Bugbot | تلقائي عند أي نشاط على طلب السحب | `.cursor/BUGBOT.md` إضافة إلى أعراف المستودع | ادفع إصلاحًا أو استخدم تدفّق المتابعة في الأداة | ملاحظات حادة على مستوى الفرق |
| مراجعة Copilot | إعداد سير عمل المستودع أو طلب السحب | `.github/copilot-instructions.md` إضافة إلى وثائق المستودع | ادفع إصلاحًا وأعد تشغيل المراجعة | مراجعة أصلية في GitHub بأقل احتكاك |
| مراجعة Codex | مراجعة تلقائية أو مفوّضة حسب الإعداد | مُوجِّه المستودع إضافة إلى وثائق المستودع | ادفع إصلاحًا أو أعد تشغيل سير عمل المراجعة | حلقة مراجعة وإصلاح في آن |
| مراجعة GitHub العادية | مراجعة بشرية أو مراجعة وكيل يدوية | دليل المستودع وحكم المراجع | اطلب إعادة مراجعة | الملاذ الذي يوجد دائمًا |

المقصود ليس أن هذا الجدول سيبقى كاملًا إلى الأبد. المقصود أن لديك الآن شيئًا صريحًا تنقله.

> **انحراف المنتجات**
>
> يتغيّر توفّر أدوات المراجعة المستضافة وأسعارها وخطوات إعدادها بالضبط بسرعة. أعد التحقق من وثائق المنتج الحالية قبل أن تجعل أي أداة واحدة بوابة دمج إلزامية.

## What goes in the repository (ما يوضع في المستودع)

إن أردت لهذه الحلقة أن تصمد أمام تقلّب الأدوات، فأنا أبقي ثلاثة آثار في المستودع:

- ملف التعليمات الخاص بالأداة، لأي سطح مراجعة أستخدمه فعلًا
- دليل مراجعة محايد تجاه المورّد يصف سلال الخطورة ومعالجة التكرار وقواعد التصعيد
- مكان واحد يقول كيف تعود الملاحظات المتكررة إلى قواعد الوكيل وقواعد الفحص والاختبارات

هذا يكفي ليبقى العملية قابلة للنقل حتى لو لم يبق المنتج ساكنًا.

### What the review guide looks like (كيف يبدو دليل المراجعة)

دليل المراجعة هو الأثر المحايد تجاه المورّد. ومهمته أن يصف الحلقة بمصطلحات يستطيع أي مراجع (إنسان، Bugbot، Copilot، Codex) أن يطبّقها. دليل Shelf سيعيش في `docs/review-loop-playbook.md` — وهذا الملف هو ما سينشئه المختبر — وله هذا الشكل:

```markdown
# Review loop playbook

## Finding categories

### Blocking

A finding is blocking when it matches one of these patterns:

- Any API handler reading user identity from the request body instead
  of `locals.user`.
- Any Drizzle query on user-owned data that does not scope by the
  current user.
- Any Playwright spec that uses `page.waitForTimeout` or a raw CSS
  `page.locator`.

Blocking findings must be fixed before merge.

### Judgment

A finding needs judgment when it is symptom-level — naming, error
messaging, helper extraction. Worth reading, worth considering,
not automatically required.

### Noise

A finding counts as noise when it applies to generated artifacts
(`playwright-report/`, `build/`), test snapshot PNGs, or the
allowlisted bait file you create during the static-layer lab
(`sample-config.json` in the course walkthrough). If the reviewer keeps
producing noise here, update its instruction surface.

## The rule of three

- First two occurrences: fix the PR.
- Third occurrence: add a rule to the agent instructions.
- Still recurring: add a lint rule, test assertion, or CI gate.

## Re-review path

After a fix lands, the reviewer reruns on the next push. If it stays
silent on a remaining blocking pattern, update its instructions
file.
```

قصير. صريح. ميكانيكي. الملف كله يتّسع في صفحة واحدة، وكل مراجع يتبع تصنيف السلال الثلاث نفسه بصرف النظر عن الأداة الجالسة في مقعد المراجع.

## How you know the review loop travels with you (كيف تعرف أن حلقة المراجعة تنتقل معك)

تكون لديك حلقة مراجعة قابلة للنقل عندما:

- يكون سطح مراجعة بديل واحد على الأقل موثّقًا إلى جانب Bugbot
- يعرّف المستودع الملاحظات الحاجزة والاستشارية تعريفًا صريحًا
- يكون للملاحظات المتكررة مسار متفق عليه للعودة إلى قواعد المنبع

## The one thing to remember (الشيء الوحيد الذي يجب تذكّره)

علامة روبوت المراجعة ليست هي الحلقة. الحلقة هي «عين ثانية تجد ما فات المؤلف، والملاحظات المتكررة تصبح قواعد في المستودع». اكتب *ذلك*، فيمكن أن تتغيّر الأدوات دون أن تأخذ عمليتك معها.

## Additional reading (قراءات إضافية)

- [الرأي الثاني](https://stevekinney.com/courses/self-testing-ai-agents/the-second-opinion)
- [مختبر: انقل حلقة المراجعة إلى ما هو أبعد من Bugbot](https://stevekinney.com/courses/self-testing-ai-agents/lab-port-the-review-loop-beyond-bugbot)
