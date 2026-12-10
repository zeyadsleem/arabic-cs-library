---
title: "MCP في Claude Code وCursor"
lang: ar
source: "https://stevekinney.com/courses/ai-development/mcp-for-claude-code-and-cursor"
---

يدعم كلٌّ من [Cursor](https://cursor.com/docs/mcp) و[Claude Code](https://code.claude.com/docs/en/mcp) بروتوكول MCP، لكن **configuration (الإعداد)** و**permission models (نماذج الصلاحيات)** ليسا متطابقين.

## Configuration locations (مواضع الإعداد)

يستخدم Cursor **JSON configuration files (ملفات إعداد JSON)**:

```
.cursor/mcp.json
~/.cursor/mcp.json
```

ويستطيع Claude Code استخدام **command line interface (واجهة سطر الأوامر)** و**project configuration (إعداد المشروع)**:

```bash
claude mcp add
claude mcp list
claude mcp get
claude mcp remove
```

ويمكن أن توجد **project-scoped Claude Code servers (خوادم Claude Code الخاصة بالمشروع)** أيضًا في `.mcp.json`. فضّل **project-scoped configuration (الإعداد على نطاق المشروع)** عندما يكون الخادم جزءًا من طريقة تطوير الـ repository، وفضّل **user-scoped configuration (الإعداد على نطاق المستخدم)** للأدوات الشخصية.

## Transports (وسائل النقل)

تدعم الأداتان خوادم `stdio` المحلية والخوادم البعيدة. وللخوادم البعيدة الجديدة، فضّل HTTP حيث يتوفّر. ولا يزال Claude Code يدعم SSE، لكن **documentation (توثيقه)** يعامل SSE كـ**deprecated (مهجورة)**. فلا تصمّم **teaching material (مواد تعليمية)** جديدة حول SSE إلا إذا كنت تتناول **migration (الهجرة)** صراحةً.

## OAuth and login (OAuth وتسجيل الدخول)

يدعم Cursor بروتوكول OAuth لخوادم MCP البعيدة، بما في ذلك **Cursor callback flow (مسار استدعاء راجع خاص بـ Cursor)**. ويدعم Claude Code **OAuth flows (مسارات OAuth)** من الـ command line interface `claude mcp`، بما في ذلك `claude mcp login` و`claude mcp logout`.

يجعل OAuth الـ integration أسهل للبشر وأكثر جدّية من ناحية الأمان، إذ يستطيع الخادم الآن أن يتصرّف بـ**delegated access (وصول مفوَّض)** من المستخدم.

## Permissions (الصلاحيات)

يسأل Cursor عمومًا قبل **MCP tool calls (استدعاءات أدوات MCP)** ما لم يغيّر **run mode (وضع تشغيل)** أو **setting (إعداد)** هذا السلوك. ويوجّه Claude Code استدعاءات MCP عبر **permission system (نظام صلاحياته)**، حيث يمكن تحديد **allow, ask, and deny rules (قواعد السماح والسؤال والمنع)** حسب الأداة.

ولكلتا الأداتين، الـ **safest pattern (النمط الأكثر أمانًا)** هو:

- استخدم **read-only tools (أدوات القراءة فقط)** افتراضيًا.
- أبقِ **write tools (أدوات الكتابة)** ضيقة.
- سمِّ الخادم والأداة في الـ prompt عندما يكون الإجراء مهمًا.
- راجع **generated pull requests (طلبات السحب المُولَّدة)** أو **external changes (التغييرات الخارجية)** قبل اعتبارها **complete (منتهية)**.

## Security review checklist (قائمة تحقق المراجعة الأمنية)

قبل تمكين خادم MCP لـrepository أو فريق، أجب عن هذه الأسئلة:

- **Who maintains the server? (من يصون الخادم؟)**
- **Which secrets does it receive? (ما الأسرار التي يتلقّاها؟)**
- **Which external systems can it read or write? (ما الأنظمة الخارجية التي يمكنه قراءتها أو الكتابة فيها؟)**
- **Does it log prompts, tool arguments, or returned data? (هل يسجّل الطلبات أو وسائط الأدوات أو البيانات المُعادة؟)**
- **Can the agent use it from cloud environments? (هل يستطيع الوكيل استخدامه من بيئات سحابية؟)**
- **Can a pull request modify the configuration to add a more powerful server? (هل يستطيع طلب سحب تعديل الإعداد لإضافة خادم أقوى؟)**

MCP ليس مجرد **context (سياق)**، بل هو **capability (قدرة)**.
