---
title: "Settings for Managing Files (إعدادات إدارة الملفات)"
lang: ar
source: "https://stevekinney.com/courses/visual-studio-code/vscode-settings-for-managing-files"
---

تتيح لك فئة الإعدادات **Files and Workspaces** ضبط طريقة تعامل Visual Studio Code مع الملفات والمجلدات ومساحات العمل، ما يبسّط إدارة المشاريع وربط أنواع الملفات.

## `files.associations`

يمكنك ربط امتدادات الملفات بأوضاع لغات محدّدة. وهذا بالغ الأهمية في تلوين الصياغة وIntelliSense والميزات الخاصة بكل لغة.

```json
"files.associations": {
	"*.module.css": "css",
	"*.component.ts": "typescriptreact"
}
```

ويمكنك أيضًا تجاوز اكتشاف اللغة لملفات محدّدة باستخدام أنماط glob:

```json
"files.associations": {
	"**/*.conf": "ini" // Treat all .conf files as INI files
}
```

## `files.exclude`

حدّد أنماط الملفات التي تريد استثناءها من مستكشف الملفات والبحث وأمر «Go to File». ويفيد ذلك في إخفاء مخلفات البناء ومجلدات الاعتمادات (مثل `node_modules`) والملفات المؤقتة.

```json
"files.exclude": {
    "**/.git": true,
    "**/node_modules": true,
    "**/build": true,
    "**/dist": true
}
```

من المنطقي أكثر على الأرجح أن يكون هذا إعدادًا لمساحة العمل، لأن معظم المتّهمين المعتادين مُدرجون افتراضيًا بالفعل.

## Setting a Default Language for Empty Files: `files.defaultLanguage` (ضبط لغة افتراضية للملفات الفارغة: `files.defaultLanguage`)

يتيح لك `files.defaultLanguage` ضبط وضع اللغة الافتراضي للملفات الجديدة أو الملفات التي ليس لها امتداد معروف.

وحسب المشروع، أضبط هذا عادةً على `markdown` أو `typescript`.

## Auto Save (`files.autoSave`) (الحفظ التلقائي (`files.autoSave`))

للحفاظ على سير عمل سلس دون قلق دائم على حفظ عملك، فكّر في تمكين `files.autoSave`. يحفظ هذا الإعداد تغييراتك تلقائيًا إما بعد مهلة محدّدة، وإما عند انتقال التركيز بعيدًا عن المحرّر. وهذا يضمن أن عملك محدّث دائمًا، ويساعد على منع فقدان البيانات دون قصد.

```json
"files.autoSave": "afterDelay",
"files.autoSaveDelay": 1000
```

> **يفيد الحفظ التلقائي بوجه خاص في جلسات البرمجة الطويلة، إذ يبقي تغييراتك آمنة دون مقاطعة تركيزك.**

## Trim Trailing Whitespace : `files.trimTrailingWhitespace` (قصّ المسافات البيضاء في نهاية الأسطر : `files.trimTrailingWhitespace`)

الشيفرة النظيفة أسهل صيانةً ومراجعة. وبتمكين `files.trimTrailingWhitespace`، يزيل Visual Studio Code تلقائيًا أي مسافات زائدة في نهاية الأسطر كلما حفظت ملفًا. ولا يحسّن ذلك جمال شيفرتك فحسب، بل يساعد أيضًا على منع فروق غير ضرورية في التحكّم في الإصدارات.

```json
"files.trimTrailingWhitespace": true
```

> **الملف الأنظف لا يبدو أفضل فحسب، بل يقلّل أيضًا الضوضاء في سجل الإيداعات، فيصبح مراجعة الشيفرة أكثر سلاسة.**

## Insert Final Newline: `files.insertFinalNewline` (إدراج سطر جديد نهائي: `files.insertFinalNewline`)

تشترط بعض معايير البرمجة أن تنتهي الملفات بمحرف سطر جديد. ومع إعداد `files.insertFinalNewline`، يضيف VS Code تلقائيًا سطرًا جديدًا في نهاية الملف عند الحفظ. ويساعد هذا التعديل الصغير على تفادي تحذيرات أدوات فحص الشيفرة، ويضمن الاتساق في قاعدتك البرمجية.

```json
"files.insertFinalNewline": true
```

> **إضافة سطر جديد نهائي ممارسة بسيطة تسهم في تنسيق شيفرة أنظف وتعاون أفضل بين بيئات تطوير متنوعة.**
