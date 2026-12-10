---
title: "التثبيت والتهيئة"
lang: ar
source: "https://stevekinney.com/courses/ai-development/installing-claude-code"
---

[Claude Code](https://code.claude.com/docs/en/overview) هي **agentic development tool (أداة التطوير الوكيلية)** من [Anthropic](https://www.anthropic.com/). وهي تعمل في الـ terminal و**IDEs (بيئات التطوير المتكاملة)** و**desktop and web surfaces (أسطح سطح المكتب والويب)** و**automation contexts (سياقات الأتمتة)**.

**current primary install path (مسار التثبيت الأساسي الحالي)** هو الـ **native installer (المثبّت الأصلي)**. فلا تُعلّم npm كـ**default install path (مسار التثبيت الافتراضي)** لـ**new users (المستخدمين الجدد)**.

## Native installer (المثبّت الأصلي)

على macOS و Linux:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

على Windows PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

يدعم الـ native installer **auto-updates (التحديثات التلقائية)** و**release channels (قنوات الإصدار)**. وهذا هو **main reason (السبب الرئيسي)** لتفضيله على **package-manager installs (التثبيت عبر مديري الحزم)** عند **most developers (معظم المطوّرين)**.

## Package managers (مديرو الحزم)

[Homebrew](https://brew.sh/) و[WinGet](https://learn.microsoft.com/windows/package-manager/winget/) **supported alternatives (بديلان مدعومان)**:

```bash
brew install --cask claude-code
```

```powershell
winget install Anthropic.ClaudeCode
```

و**tradeoff (المقايضة)** هو **update behavior (سلوك التحديث)**. فتثبيت Homebrew و WinGet لا يستخدم **built-in auto-update path (مسار التحديث التلقائي المدمج)** في Claude Code، لذا يتولّى **package manager (مدير الحزم)** مسؤولية التحديثات.

## Windows and WSL (Windows و WSL)

يدعم Claude Code **native Windows installation (التثبيت الأصلي على Windows)**. ولا يزال **Windows Subsystem for Linux (WSL)** مفيدًا عندما يكون الـ repository و**toolchain (سلسلة الأدوات)** موجّهين إلى Linux. فاختر البيئة التي تناسب المشروع، لا البيئة التي تجعل التثبيت يبدو أقصر.

## Verify the setup (تحقّق من الإعداد)

شغّل:

```bash
claude --version
claude doctor
```

يفحص `claude doctor` **common environment and authentication problems (مشكلات البيئة والمصادقة الشائعة)**. فاستخدمه قبل **debugging (تشخيص)** فشل خاص بـrepository بعينه.

## Release channels (قنوات الإصدار)

يدعم Claude Code قناتين، **stable (المستقرة)** و**latest (الأحدث)**، عبر إعدادات مثل `autoUpdatesChannel`. ولأغراض **teaching (التعليم)** و**team onboarding (تهيئة الفريق)**، فضّل stable إلا إذا كان درس ما يعتمد صراحة على **new feature (ميزة جديدة)** من قناة latest.
