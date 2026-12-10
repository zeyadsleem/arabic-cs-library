---
title: "Claude Code وسكربتات Bash"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-and-bash-scripts"
---

في أول مرة يشغّل فيها **agent (الوكيل)** **wrong shell command (أمر صدفة خاطئًا)** بثقة، تتعلم لماذا يحتاج **terminal output (مخرَج الطرفية)** إلى أن يكون **evidence (دليلًا)** لا **vibes (انطباعًا)**.

يستطيع [Claude Code](https://code.claude.com/docs/en/overview) تشغيل **shell commands (أوامر الصدفة)**، ويستطيع المستخدمون تشغيل أوامر bash داخل الـ session. واعتبارًا من [Claude Code 2.1.186](https://code.claude.com/docs/en/changelog)، فإن الأوامر المُدخَلة بـ `!` تُطلق **Claude response (استجابة من Claude)** افتراضيًا إلا إذا ضُبط [`respondToBashCommands`](https://code.claude.com/docs/en/settings) على `false`.

وهذا يجعل الـ terminal output جزءًا من الـ **conversation (المحادثة)**. فتعامل معه كـevidence.

## Prefer repository scripts (فضّل سكربتات المستودع)

اطلب من Claude تشغيل **documented scripts (السكربتات الموثّقة)** بدلًا من **ad hoc command chains (سلاسل أوامر مرتجلة)**:

```
Run the targeted test command from package.json. If it fails, report the command
and failure before editing files.
```

**Good scripts (السكربتات الجيدة)** **repeatable (قابلة للتكرار)**. أما **long one-off shell pipelines (خطوط أنابيب الصدفة الطويلة ذات الاستخدام الواحد)** فمراجعتها أصعب، والخطأ فيها أسهل.

## Make commands bounded (اجعل الأوامر محدودة)

تجنّب الأوامر التي قد **hang (تتوقف)** بلا نهاية، أو تكتب إلى **production (الإنتاج)**، أو تغيّر **broad state (حالة واسعة)**. وللـ**investigation (التحقيق)**، فضّل:

```bash
rg "expired token" src tests
git status --short
bun test src/lib/server/invitations.test.ts
```

وللـ**dangerous operations (العمليات الخطيرة)**، اشترط **explicit explanation (شرحًا صريحًا)** قبل التنفيذ:

```
Before running any command that deletes files, changes branches, or writes to an
external service, explain the command and wait for approval.
```

## Turn repeated shell work into scripts (حوّل عمل الصدفة المتكرر إلى سكربتات)

إذا صار **command sequence (تسلسل أوامر)** جزءًا من الـ workflow، فأودعه **script (سكربتًا)** باسم واضح. عندئذٍ تستطيع الـ rules والـ skills والـ hooks والبشر أن تنادي الشيء نفسه.

الـ agents بارعون في **reasoning (الاستدلال)** على command output. ومع ذلك يجب أن تبقى **build systems (أنظمة البناء)** مملوكة للـ repository.
