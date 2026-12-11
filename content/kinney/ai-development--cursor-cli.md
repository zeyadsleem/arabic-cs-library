---
title: "Cursor Command Line Interface (واجهة سطر أوامر Cursor)"
lang: ar
source: "https://stevekinney.com/courses/ai-development/cursor-cli"
---

تستخدم [واجهة سطر أوامر Cursor](https://cursor.com/docs/cli/overview) الأمر `agent`. وهي مفيدة عندما تنتمي المهمة إلى الطرفية أو عندما تريد سطح وكيل قابلًا للبرمجة النصية.

## Interactive Sessions (الجلسات التفاعلية)

شغّل `agent` داخل مستودع:

```bash
agent
```

تدعم واجهة الطرفية أوضاع Agent و Plan و Ask. وتستطيع استئناف الجلسات، ومتابعة أحدث جلسة، وتسليم العمل إلى السحابة عندما تسبق طلب الوكيل بـ `&`:

```bash
& refactor the auth module
```

من أوامر الجلسة المفيدة:

```bash
agent ls
agent resume
agent --continue
```

## Print Mode (وضع الطباعة)

يشغّل [وضع الطباعة](https://cursor.com/docs/cli/headless) طلبًا ثم يخرج:

```bash
agent -p "Summarize the staged diff and list test gaps."
```

بشكل افتراضي، وضع الطباعة هو الأكثر أمانًا للعمل للقراءة فقط. وإذا سمحت بتعديل الملفات، فافعل ذلك صراحةً بالأعلام الموثّقة وداخل شجرة عمل نظيفة فقط.

## Automation Pattern (نمط الأتمتة)

استخدم وضع الطباعة لفحوص ضيقة:

```bash
agent -p "Review this diff for missing tests. Output only findings with file paths."
```

لا تبنِ أنظمة إصدار خفية من طلبات الوكيل. وإذا وجب أن تعمل خطوة دائمًا، فضعها في سكربت أو تكامل مستمر. واستخدم الوكيل للاستدلال على النتيجة.

## Local Permissions Still Matter (الصلاحيات المحلية تبقى مهمة)

تستطيع واجهة سطر الأوامر تشغيل أوامر الصدفة وتعديل الملفات. وتنطبق قواعد الموافقة نفسها كما في المحرّر: اعرف ما يُسمح للوكيل بفعله، وراجع الفرق، وشغّل أمر التحقق بنفسك قبل الشحن.
