---
title: "استخدام خوادم MCP"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-mcp"
---

يتصل [Claude Code](https://code.claude.com/docs/en/mcp) بـ[**MCP servers (خوادم MCP)**](https://modelcontextprotocol.io/) للحصول على أدوات وبيانات خارجية. استخدمه عندما يحتاج الـ **agent (الوكيل)** إلى **authoritative context (سياق موثوق)** أو يجب أن يتفاعل مع نظام آخر عبر **structured interface (واجهة منظَّمة)**.

## Add and inspect servers (أضف الخوادم وافحصها)

استخدم **command line interface (واجهة سطر الأوامر)**:

```bash
claude mcp add
claude mcp list
claude mcp get
claude mcp remove
```

وللخوادم المدعومة بـ OAuth، استخدم:

```bash
claude mcp login
claude mcp logout
```

يمكن أن تسكن **project-scoped servers (الخوادم ذات النطاق المشروع)** في `.mcp.json`. استخدم **project scope (نطاق المشروع)** عندما يكون الخادم جزءًا من سير عمل المستودع. واستخدم **user scope (نطاق المستخدم)** للأدوات الشخصية.

## Prefer HTTP for new remote servers (فضّل HTTP للخوادم البعيدة الجديدة)

يدعم Claude Code **transports (ناقلات)** `stdio` و HTTP و SSE. وللخوادم البعيدة الجديدة، فضّل HTTP حيث أمكن. ويظل SSE مدعومًا للتوافق، لكن التوثيق الحالي يصفه بأنه **deprecated (مهجور)**.

## Permissions (الصلاحيات)

تعمل أدوات MCP عبر **permission model (نموذج صلاحيات)** Claude Code. أبقِ **write tools (أدوات الكتابة)** خلف **ask rules (قواعد السؤال)** إلا إذا كانت البيئة **isolated (معزولة)** والإجراء **low risk (منخفض الخطورة)**.

اطلب استخدام الأدوات المهمة صراحةً:

```
Use the GitHub MCP server only to read the pull request checks and comments.
Do not post comments or update labels.
```

## Security review (مراجعة الأمان)

قبل إضافة خادم، أجب عن:

- ما الأنظمة الخارجية التي يستطيع الوصول إليها؟
- ما **credentials (بيانات الاعتماد)** التي يتلقاها؟
- هل يستطيع الكتابة إلى أنظمة مشتركة؟
- هل يكشف السجلات أو الطلبات أو **tool arguments (وسائط الأدوات)**؟
- هل تستطيع تهيئة المشروع إضافة الخادم أو استبداله؟

MCP هو **capability boundary (حدّ قدرات)**. فعامله على هذا الأساس.
