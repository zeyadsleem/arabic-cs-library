---
title: "Visual Studio Code Tasks (مهام Visual Studio Code)"
lang: ar
source: "https://stevekinney.com/courses/visual-studio-code/vscode-tasks"
---

`tasks.json` ملف تهيئة في Visual Studio Code يعرّف **tasks (المهام المخصّصة)** يمكنك تشغيلها من المحرّر. فبدلًا من كتابة أوامر البناء أو الاختبار نفسها يدويًا في الطرفية (أواه، من يريد إجهادًا متكرّرًا؟)، يمكنك النقر على زر، أو الضغط على اختصار، أو ترك Visual Studio Code يشغّل هذه المهام تلقائيًا.

ويقع داخل مجلد `.vscode`، عادةً في:

```bash
.vscode/tasks.json
```

وفي [مساحات العمل متعددة الجذور](https://stevekinney.com/courses/visual-studio-code/multi-root-workspaces)، يمكن لكل مجلد أن يحتفظ بملف `tasks.json` الخاص به، أو يمكنك ضبط ملف مهام شامل واحد لمساحة عملك.

## Why Use Tasks in Visual Studio Code? (لماذا تستخدم المهام في Visual Studio Code؟)

1. **الاتساق**: يمكن لكل أعضاء الفريق مشاركة الأوامر والمعاملات نفسها، فلا يستطيع أحد أن يقول: «لكنها تعمل على جهازي…»
2. **السرعة**: مع المهام، ما عليك إلا الضغط على مجموعة مفاتيح (`Ctrl+Shift+B` على Windows/Linux أو `Cmd+Shift+B` على macOS افتراضيًا) أو اختيار مهمة من لوحة الأوامر لتشغيل كل شيء من سكربتات البناء إلى أوامر Docker.
3. **الأتمتة**: اربط المهام لتبني وتختبر وتفحص وتنشر دفعة واحدة.
4. **التكامل**: تنسجم المهام جيدًا مع التصحيح ومطابِقات المشكلات في Visual Studio Code (كشف الأخطاء المدمج في شيفرتك).

## Basic Structure (البنية الأساسية)

وإليك مثالًا مبسّطًا لملف `tasks.json`:

```json
{
  // See https://code.visualstudio.com/docs/editor/tasks
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Build the project",
      "type": "shell",
      "command": "npm run build",
      "problemMatcher": "$tsc",
      "group": {
        "kind": "build",
        "isDefault": true,
      },
    },
  ],
}
```

### Tasting Notes (ملاحظات توضيحية)

- **version**: يجب أن يكون `"2.0.0"` في كل الاستخدامات الحديثة.
- **tasks**: مصفوفة من الكائنات، يصف كل منها مهمة محدّدة.
- **label**: اسم مقروء يظهر عند تشغيل المهام في Visual Studio Code.
- **type**: غالبًا `shell` (ينفّذ في صدفة نظام تشغيلك) أو `process` (يشغّل عملية فرعية).
- **command**: الأمر الفعلي الذي سيُنفَّذ (`npm run build` و `gulp` و `make` وغيرها).
- **problemMatcher**: يخبر Visual Studio Code كيف يحلّل أخطاء المصرّف أو الاختبارات أو أداة فحص الشيفرة وتحذيراتها. ويطابق `$tsc` مخرجات مصرّف TypeScript، و `$eslint-stylish` مخرجات ESLint، وهكذا.
- **group**: يمكن تجميع المهام تحت `"build"` أو `"test"` أو مجموعات مخصّصة.

## Common Task Types (أنواع المهام الشائعة)

### Shell Tasks (مهام الصدفة)

السيناريو الأكثر شيوعًا: تشغيل سكربت أو أمر في صدفة نظامك. وهو ممتاز للبناءات والاختبارات السريعة.

```json
{
  "label": "Shell Task Example",
  "type": "shell",
  "command": "echo Hello from the shell!"
}
```

### Process Tasks (مهام العمليات)

يشغّل الأمر كعملية فرعية دون توسّعات الصدفة المعتادة. وقد تحتاج إلى تحديد `command` و `args` بشكل أكثر صراحةً:

```json
{
  "label": "Process Task Example",
  "type": "process",
  "command": "node",
  "args": ["app.js"]
}
```

### Gulp, Grunt, MSBuild, and Make (مهام أدوات البناء Gulp وGrunt وMSBuild وMake)

يستطيع Visual Studio Code اكتشاف بعض المهام تلقائيًا من تعريفات مشروع gulp أو grunt أو MSBuild. ومع ذلك، يمكنك تعريفها يدويًا في tasks.json إن أردت تحكّمًا أكبر أو أسلوبًا مخصّصًا.

> **لا أستطيع الإجابة عن أي أسئلة حول Gulp أو Grunt أو MSBuild أو Make**
>
> لا أستخدم أيًا من هذه الأدوات، على الأقل في هذه الأيام، ولا أستطيع الحديث عنها.
