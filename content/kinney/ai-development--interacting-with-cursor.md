---
title: "التفاعل مع Cursor"
lang: ar
source: "https://stevekinney.com/courses/ai-development/interacting-with-cursor"
---

يمنحك [Cursor](https://cursor.com/) عدة **interaction surfaces (أسطح تفاعل)**. وهي ليست **skins (واجهات)** مختلفة لـ**prompt (الطلب)** نفسه، بل لكل منها **blast radius (نطاق تأثير)** مختلف.

## Inline edit (التحرير المضمّن)

استخدم الـ inline edit لإجراء **surgical changes (تغييرات دقيقة)** على شيفرة محدّدة. حدّد الشيفرة المعنية، واضغط `Cmd+K` أو `Ctrl+K`، واطلب التغيير الذي تريده. هذه هي الأداة الصحيحة عندما يروي الملف المحيط القصة بالفعل.

الـ **inline prompts (الطلبات المضمّنة)** الجيدة ضيقة النطاق:

```
Convert this function to return a discriminated union.
Do not change the call sites.
```

وإذا احتاج الـ prompt الـ **repository search (البحث في المستودع)** أو الـ tests أو عدة files، فانتقل إلى الـ agent.

## Chat (المحادثة)

الـ chat مفيدة لـ**questions (الأسئلة)** و**debugging (تصحيح الأخطاء)** و**design discussion (النقاش التصميمي)**. ويستطيع Cursor استخدام الـ **open files (الملفات المفتوحة)**، والـ **selected code (الشيفرة المحدّدة)**، والـ **mentioned files (الملفات المذكورة)**، و**documentation references (مراجع التوثيق)**، والصور، و**web context (سياق الويب)**. واطلب **citations (الاستشهادات)** عندما تحتاج إلى فهم مصدر الإجابة.

```
Explain how authentication is wired in this project.
Use file references and do not propose changes yet.
```

استخدم الـ chat عندما تكون أفضل خطوة تالية هي الفهم. واستخدم الـ agent عندما تكون أفضل خطوة تالية هي تغيير الشيفرة.

## Agent mode (وضع الوكيل)

يُفتح الـ agent mode من الـ **side pane (اللوحة الجانبية)** بـ `Cmd+I` أو `Ctrl+I`. ويستطيع البحث في الـ repository، وقراءة الـ files، وتعديل الـ files، وتشغيل **shell commands (أوامر الصدفة)**، واستخدام **configured MCP tools (أدوات MCP المضبوطة)**، وفتح **browser (متصفح)**، وطرح **clarifying questions (أسئلة توضيحية)** بينما يواصل العمل الذي يستطيع أداءه بالفعل.

امنح الـ agent **verifiable finish line (خط نهاية قابلًا للتحقق)**:

```
Add validation for invalid invite tokens.
Write the failing test first, implement the fix, then run the targeted test and
the repository lint command. Stop if either command fails for an unrelated reason.
```

ينشئ Cursor **checkpoints (نقاط استعادة)** أثناء عمل الـ agent، فيمكنك فحص **bad turn (دور سيّئ)** أو التراجع عنه. والـ checkpoints **recovery feature (ميزة تعافٍ)**، وليست بديلًا عن مراجعة الـ **diffs (الفروقات)**.

## Plan and ask modes (وضعا الخطة والسؤال)

**Plan mode (وضع الخطة)** للبحث قبل التعديلات، و**Ask mode (وضع السؤال)** للإجابات دون إجراء. استخدم Plan mode عندما يكون للـ prompt عدة **reasonable designs (تصاميم معقولة)**، أو **unknown files (ملفات مجهولة)**، أو **security implications (آثار أمنية)**.

**plan request (طلب الخطة)** المفيد يسمّي الـ **decision (القرار)** الذي تحتاجه:

```
Plan the smallest change that adds Slack notifications to failed imports.
Compare the two likely implementation paths and list the files each path touches.
Do not edit files.
```

## Cloud and terminal workflows (سير العمل السحابي والطرفي)

تعمل **Cloud Agents (الوكلاء السحابيون)** في **isolated cloud environments (بيئات سحابية معزولة)**، وهم مفيدون للمهام التي يمكن أن تستمر بعيدًا عن حاسوبك المحمول. وتشغّل الـ **automations (الأتمتات)** الـ Cloud Agents وفق **schedules (جداول)** و**events (أحداث)**. وتفيد **command line interface (واجهة سطر الأوامر)** `agent` في **terminal-native review (المراجعة الأصلية للطرفية)**، والـ **scripts (النصوص البرمجية)**، و**remote sessions (الجلسات البعيدة)**.

هذه الـ surfaces قوية لأنها تستطيع التصرّف بينما لا تحدّق في المحرّر. وهذا أيضًا هو الخطر. وفي العمل السحابي أو الطرفي، اجعل الـ **permissions (الصلاحيات)** والـ **verification commands (أوامر التحقق)** و**failure signals (إشارات الفشل)** صريحة في الـ prompt.
