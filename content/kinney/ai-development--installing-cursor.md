---
title: "التثبيت والإعداد"
lang: ar
source: "https://stevekinney.com/courses/ai-development/installing-cursor"
---

لا يزال أسهل شرح لـ [Cursor](https://cursor.com/) أنه **code editor (محرّر شيفرة)** له **agent (وكيل)** مدمج في سير العمل. والتحديث المهم هو أن المحرّر لم يعد المنتج بأكمله. فـ Cursor الحالي يتضمّن أيضًا **cloud agents (وكلاء سحابيين)**، و**automations (أتمتات)**، و**subagents (وكلاء فرعيين)**، و**hooks (خطّافات)**، و**skills (مهارات)**، وBugbot، و**Security Agents (وكلاء أمن)**، و**terminal interface (واجهة طرفية)**.

ابدأ بـ**desktop application (تطبيق سطح المكتب)** لأن **feedback loop (حلقة التغذية الراجعة)** اليومية تكون أقوى هناك.

## Install the desktop application (ثبّت تطبيق سطح المكتب)

نزّل Cursor من [cursor.com](https://cursor.com/). وأثناء الـ **onboarding (التهيئة الأولية)**، يستطيع Cursor استيراد الـ **extensions (الإضافات)** والـ **settings (الإعدادات)** والـ **keybindings (اختصارات لوحة المفاتيح)** والـ **themes (السمات)** من [Visual Studio Code](https://code.visualstudio.com/). وهذه الـ **migration (الهجرة)** مفيدة لأن Cursor مألوف بما يكفي بحيث لا ينبغي أن يكون المحرّر هو الشيء الجديد الذي تتعلّمه، بل سير عمل الـ agent.

بعد التثبيت، تحقّق من هذه الـ settings قبل أن تسلّمه **repository (مستودعًا)** حقيقيًا:

- فعّل [**Privacy Mode (وضع الخصوصية)**](https://cursor.com/help/security-and-privacy/privacy) إذا كان الـ repository يحتوي على **proprietary code (شيفرة مملوكة)**.
- قرّر ما إذا كانت الـ **model requests (طلبات النموذج)** يمكنها استخدام نماذج **premium (مميّزة)** أو نماذج [Max Mode](https://cursor.com/docs/models-and-pricing).
- أضف **User Rules (قواعد المستخدم)** فقط للتفضيلات التي ينبغي أن تلازمك عبر كل repository.
- أبقِ الـ **repository-specific rules (القواعد الخاصة بالمستودع)** في `.cursor/rules/*.mdc`.
- اضبط [**MCP servers (خوادم MCP)**](https://modelcontextprotocol.io/) الموثوقة في `.cursor/mcp.json` أو `~/.cursor/mcp.json`.

**rule of thumb (القاعدة المبدئية)** بسيطة: **personal defaults (الإعدادات الشخصية الافتراضية)** توضع في **user settings (إعدادات المستخدم)**، و**repository behavior (سلوك المستودع)** يوضع في الـ repository، وينبغي أن تكون الـ **external tools (الأدوات الخارجية)** صريحة بما يكفي ليستطيع **teammate (أحد أعضاء الفريق)** تدقيقها.

## Install the command line interface (ثبّت واجهة سطر الأوامر)

يشحن Cursor أيضًا **terminal agent (وكيلًا للطرفية)**. ثبّته بـ**official installer (المثبّت الرسمي)**:

```bash
curl https://cursor.com/install -fsS | bash
```

على Windows، استخدم PowerShell:

```powershell
irm 'https://cursor.com/install?win32=true' | iex
```

الأمر هو `agent` وليس `cursor`. شغّل `agent` داخل repository لـ**interactive session (جلسة تفاعلية)**، أو استخدم **print mode (وضع الطباعة)** للـ automation:

```bash
agent -p "Review the staged changes for correctness."
```

يتطلّب **file modification (تعديل الملفات)** من [**print mode (وضع الطباعة)**](https://cursor.com/docs/cli/headless) **flag (علامة)** صريحة مثل `--force` أو `--yolo`، وهو اسم صادق على الأقل بشأن **life choice (القرار المصيري)** الذي تتّخذه. عامل ذلك كـ**permission decision (قرار صلاحيات)** حقيقي، لا كـ**convenience switch (مفتاح راحة)**.

## First project setup (إعداد المشروع الأول)

لمستودع جادّ، أنشئ الـ **project-level files (الملفات على مستوى المشروع)** قبل أن تطلب من الـ agent تعديل الشيفرة:

```
.cursor/
  rules/
    architecture.mdc
    testing.mdc
  mcp.json
```

أضف الـ skills فقط عندما يحتاج سير عمل إلى **structure (بنية)** أكبر مما تستطيع **rule (قاعدة)** توفيره:

```
.cursor/
  skills/
    release-checklist/
      SKILL.md
```

إذا كان الـ repository يحتوي بالفعل على [`AGENTS.md`](https://agents.md/)، فسيقرؤه Cursor كـ**instruction source (مصدر تعليمات)**. وما زلت أفضّل وضع **Cursor-specific behavior (السلوك الخاص بـ Cursor)** في ملفات Cursor ليعرف القارئ أي أداة تملك أي **instruction (تعليمة)**.

## Verification checklist (قائمة التحقق)

قبل أن تثق بـ**setup (إعداد)** جديد، اطلب من Cursor إجراء **read-only orientation (جولة تعريفية للقراءة فقط)**:

```
Read this repository and summarize the build, test, lint, and release commands.
Do not edit files. Cite the files you used.
```

ثم قارن إجابته بـ**repository scripts (نصوص المستودع)**. وإذا اختلق **commands (أوامر)**، <!-- EXC(a): verb slot, noun term --> فأصلح الـ rules أو الـ context قبل أن تستخدم **Agent mode (وضع الوكيل)** لإجراء تغييرات.
