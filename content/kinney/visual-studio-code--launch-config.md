---
title: "launch.json (ملف launch.json)"
lang: ar
source: "https://stevekinney.com/courses/visual-studio-code/launch-config"
---

> **هل أستخدم `tasks.json` أم `launch.json` أثناء التطوير؟**
>
> إن كان هدفك **تشغيل** خادم التطوير ضمن سير عملك دون تنقيح، فاضبطه في `tasks.json`. وإن كنت بحاجة إلى **تنقيح** خادم التطوير، فأعدّ الإعدادات اللازمة في `launch.json`. وفي الحالات التي تريد فيها تشغيل الخادم ثم إرفاق المُنقّح به، يمكنك تعريف مهمة في `tasks.json` لتشغيل الخادم وإعداد مقابل في `launch.json` لإرفاق المُنقّح بالخادم قيد التشغيل.

لنستعرض معًا جميع الإعدادات التي يمكنك التجريب بها في `launch.json`.

`launch.json` ملف JSON فيه خاصيتان رئيسيتان في المستوى الأعلى:

- **`version`:** تحدّد إصدار مخطط `launch.json`. وهي عادةً `"0.2.0"`. ولا تحتاج عمومًا إلى تعديلها.
- **`configurations`:** هذه *مصفوفة* من كائنات الإعدادات. يعرّف كل كائن طريقة محدّدة لتشغيل تطبيقك أو الإرفاق به. ويمكنك أن تملك إعدادات متعدّدة لسيناريوهات مختلفة (مثل تنقيح سكربت، أو تنقيح اختبار، أو الإرفاق بعملية بعيدة).

يحتوي كل كائن إعداد داخل مصفوفة `configurations` على مجموعة خصائص تتحكّم في عملية التنقيح. وهذه تفصيلات لأهمّها:

## `type` (Required) (مطلوب)

تحدّد نوع المُنقّح المستخدَم. ويتحدّد ذلك عادةً عبر الإضافة التي ثبّتها للغة البرمجة التي تعمل بها.

- **القيم الشائعة:** `"node"`: لتنقيح Node.js. و`"python"`: لتنقيح Python (يتطلّب إضافة Python). و`"go"`: لتنقيح Go (يتطلّب إضافة Go). و`"java"`: لتنقيح Java (يتطلّب إضافة مُنقّح Java). و`"chrome"`: لتنقيح JavaScript على جهة العميل في Chrome. و`"pwa-chrome"`: إصدار أحدث من مُنقّح Chrome (مُوصى به)، و«pwa» اختصار لـ Progressive Web App. و`"pwa-node"`: مُنقّح أحدث لـ Node.js. و`"cppdbg"`: لتنقيح C/C++ (يتطلّب إضافة مُنقّح C/C++). و`"lldb"`: يستخدم مُنقّح LLDB (ويُستخدم غالبًا مع C/C++ وRust). و`"coreclr"`: لتنقيح تطبيقات .NET Core.
  - `"node"`: لتنقيح Node.js.
  - `"python"`: لتنقيح Python (يتطلّب إضافة Python).
  - `"go"`: لتنقيح Go (يتطلّب إضافة Go).
  - `"java"`: لتنقيح Java (يتطلّب إضافة مُنقّح Java).
  - `"chrome"`: لتنقيح JavaScript على جهة العميل في Chrome.
  - `"pwa-chrome"`: إصدار أحدث من مُنقّح Chrome (مُوصى به)، و«pwa» اختصار لـ Progressive Web App.
  - `"pwa-node"`: مُنقّح أحدث لـ Node.js
  - `"cppdbg"`: لتنقيح C/C++ (يتطلّب إضافة مُنقّح C/C++).
  - `"lldb"`: يستخدم مُنقّح LLDB (ويُستخدم غالبًا مع C/C++ وRust).
  - `"coreclr"`: لتنقيح تطبيقات .NET Core.

```json
"type": "node"
```

## `request` (Required) (مطلوب)

تحدّد ما إذا كان Visual Studio Code سـ*يشغّل* عملية جديدة أم *سيرفق* بعملية قائمة قيد التشغيل.

- `"launch"`: يبدأ Visual Studio Code تشغيل التطبيق في وضع التنقيح. وهذا هو الإعداد الأكثر شيوعًا.
- `"attach"`: يتّصل Visual Studio Code بعملية قيد التشغيل بالفعل. وهذا مفيد لتنقيح الخوادم، أو العمليات طويلة الأمد، أو التطبيقات التي تعمل داخل حاويات.

```json
"request": "launch" // Or "attach"
```

## `name` (Required) (مطلوب)

اسم ودّي لهذا الإعداد. ويظهر هذا الاسم في القائمة المنسدلة في عرض Debug، ليتيح لك اختيار الإعداد الذي تريد تشغيله. فاختر أسماءً وصفية!

```json
"name": "Run Main Script"
```

## `program` (Often Required for `launch`) (مطلوب غالبًا مع `launch`)

يحدّد *نقطة الدخول* لتطبيقك — أي الملف الذي ينبغي أن يشغّله Visual Studio Code عند بدء التنقيح. وهو عادةً مسار نسبي من جذر مساحة العمل.

```json
"program": "${workspaceFolder}/src/index.js"
```

**ملاحظة:** متغيّر `${workspaceFolder}` يُحلّ تلقائيًا إلى الدليل الجذر لمشروعك.

## `args` (Optional) (اختياري)

مصفوفة من الوسائط النصية التي تُمرَّر إلى تطبيقك عند تشغيله. وهي الوسائط نفسها التي كنت ستقدّمها على سطر الأوامر.

```json
"args": ["--config", "config.json", "--verbose"]
```

## `cwd` (Optional) (اختياري)

يحدّد *دليل العمل الحالي* لتطبيقك عند تشغيله. وإن لم يُحدَّد، فالقيمة الافتراضية هي `${workspaceFolder}`. وهذا مهم إذا كان تطبيقك يعتمد على مسارات نسبية للوصول إلى الملفات.

```json
"cwd": "${workspaceFolder}/data"
```

## `env` (Optional) (اختياري)

كائن يعرّف *متغيّرات البيئة* التي تُضبط لعملية تطبيقك. وهذا بالغ الأهمية لضبط سلوك تطبيقك أثناء التنقيح.

```json
"env": {
    "NODE_ENV": "development",
    "DATABASE_URL": "mongodb://localhost:27017/mydb"
}
```

## `envFile` (Optional) (اختياري)

يحدّد مسار ملف `.env` لتحميل متغيّرات البيئة من ملف.

```json
"envFile": "${workspaceFolder}/.env"
```

## `console` (Optional) (اختياري)

يحدّد أين يظهر مخرَج تطبيقك (مثل عبارات `console.log`).

- **القيم:** `"integratedTerminal"` (مُوصى به): يظهر المخرَج في الطرفية المدمجة في Visual Studio Code، وهذا يمنح أفضل تجربة، بما في ذلك دعم الألوان والإدخال التفاعلي. و`"internalConsole"`: يظهر المخرَج في وحدة تحكّم التنقيح (Debug Console) في Visual Studio Code، وهي أقل مرونة من الطرفية المدمجة. و`"externalTerminal"`: يفتح نافذة طرفية خارجية. استخدم هذا الخيار إذا كان تطبيقك يتطلّب طرفية محدّدة أو إذا واجهت مشكلات مع الطرفية المدمجة.
  - `"integratedTerminal"` (مُوصى به): يظهر المخرَج في الطرفية المدمجة في Visual Studio Code، وهذا يمنح أفضل تجربة، بما في ذلك دعم الألوان والإدخال التفاعلي.
  - `"internalConsole"`: يظهر المخرَج في وحدة تحكّم التنقيح (Debug Console) في Visual Studio Code، وهي أقل مرونة من الطرفية المدمجة.
  - `"externalTerminal"`: يفتح نافذة طرفية خارجية. استخدم هذا الخيار إذا كان تطبيقك يتطلّب طرفية محدّدة أو إذا واجهت مشكلات مع الطرفية المدمجة.

```json
"console": "integratedTerminal"
```

## `preLaunchTask` (Optional) (اختياري)

يحدّد اسم مهمة في Visual Studio Code (معرّفة في `tasks.json`) تُنفَّذ *قبل* بدء المُنقّح. وهذا مفيد جدًا لأتمتة خطوات البناء، أو ترجمة الشيفرة، أو تشغيل الخدمات التي يعتمد عليها التطبيق.

```json
"preLaunchTask": "build" // Runs the "build" task from tasks.json
```

- **ملاحظة:** يجب أن تكون لديك مهمة مقابلة معرّفة في ملف `.vscode/tasks.json`.

## `postDebugTask` (Optional) (اختياري)

يشبه `preLaunchTask`، لكنه ينفّذ مهمة *بعد* انتهاء جلسة التنقيح. ويمكن استخدامه للتنظيف، أو إيقاف الخدمات، وما إلى ذلك.

```json
"postDebugTask": "stop-server"
```

## `sourceMaps` (Optional, But *highly* Recommended for Many languages) (اختياري، لكنه *مُوصى به بشدة* مع كثير من اللغات)

يتحكّم في ما إذا كان Visual Studio Code يستخدم *خرائط المصدر* (source maps) للربط بين شيفرتك المصدرية والشيفرة التي تُنفَّذ فعليًا. وخرائط المصدر *ضرورية* لتنقيح اللغات التي تُترجَم أو تُحوَّل (مثل TypeScript، وJavaScript مع Babel، وSass، وغيرها). فعند ترجمة TypeScript إلى JavaScript، يمكن للمترجم أن يُنشئ ملف `.js.map` (وهو خريطة المصدر) إلى جانب ملف `.js`. وتخبر هذه الخريطة المُنقّح كيف يربط أسطر الشيفرة في JavaScript المترجَمة بشيفرة TypeScript الأصلية.

- `true`: تمكين دعم خرائط المصدر (وهو الافتراضي في كثير من الإعدادات).
- `false`: تعطيل دعم خرائط المصدر.

```json
"sourceMaps": true
```

## `skipFiles` (Optional) (اختياري)

مصفوفة من أنماط glob تحدّد الملفات أو المجلدات التي ينبغي أن *يتخطّاها* المُنقّح عند التقدّم سطرًا بسطر في الشيفرة. وهذا مفيد للغاية لتجنّب الدخول إلى شيفرة المكتبات (مثل وحدات Node.js الأساسية أو مكتبات الطرف الثالث).

```json
"skipFiles": [
    "<node_internals>/**",
    "${workspaceFolder}/node_modules/**"
]
```

النمط `"<node_internals>/**"` نمط خاص يطابق الملفات الداخلية في Node.js.

## `outFiles` (Optional) (اختياري)

مصفوفة من أنماط glob تخبر المُنقّح بمكان الملفات *المُولَّدة* (مثل ملفات JavaScript المترجَمة من TypeScript). ويُستخدم هذا غالبًا مع `sourceMaps`.

```json
"outFiles": ["${workspaceFolder}/dist/**/*.js"]
```

**ملاحظة:** كثيرًا ما تضبط إضافات اللغات خاصية `outFiles` تلقائيًا استنادًا إلى إعدادات مشروعك (مثل `tsconfig.json` في TypeScript).

## `runtimeExecutable` (Optional) (اختياري)

يحدّد المسار المطلق إلى ملف تنفيذي ينبغي استخدامه. فمثلًا، إذا احتجت إلى استخدام إصدار محدّد من Node.

```json
"runtimeExecutable": "/Users/me/.nvm/versions/node/v16.14.0/bin/node"
```

## `attach` Request Type (Specific Properties)** (نوع الطلب `attach` (خصائص خاصة)**)

عند استخدام `request: "attach"`، تختلف بعض الخصائص أو يتغيّر معناها:

- **`processId` (اختياري):** معرّف العملية التي تريد الإرفاق بها. ويمكنك استخدام `${command:pickProcess}` ليجعلك Visual Studio Code تختار من قائمة العمليات قيد التشغيل.
- **`port` (مطلوب غالبًا مع `attach`):** رقم المنفذ الذي تتّصل به عند الإرفاق بمُنقّح بعيد.
- **`address` (اختياري):** اسم المضيف أو عنوان IP للجهاز البعيد (للتنقيح عن بُعد).
- **`restart` (اختياري):** إذا ضُبط على `true`، سيعيد Visual Studio Code تشغيل جلسة التنقيح تلقائيًا إذا انتهت العملية المرفوع إليها.
- **`localRoot` (اختياري):** جذر المصدر المحلي للتنقيح عن بُعد. ويساعد هذا Visual Studio Code في العثور على ملفات المصدر إذا كانت المسارات على الجهاز البعيد مختلفة.
- **`remoteRoot` (اختياري):** جذر المصدر البعيد للتنقيح عن بُعد.

## Example Configurations (أمثلة على الإعدادات)

فيما يلي بعض إعدادات `launch.json` الشائعة لسيناريوهات مختلفة:

### Node.js (Launch) (تشغيل)

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "pwa-node",
      "request": "launch",
      "name": "Launch Node.js App",
      "program": "${workspaceFolder}/src/index.js",
      "console": "integratedTerminal",
      "skipFiles": ["<node_internals>/**"],
      "preLaunchTask": "build" // Assuming you have a "build" task
    }
  ]
}
```

### Node.js (Attach To Process) (الإرفاق بعملية)

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "pwa-node",
      "request": "attach",
      "name": "Attach to Process",
      "processId": "${command:pickProcess}",
      "skipFiles": ["<node_internals>/**"]
    }
  ]
}
```

### Python (Launch) (تشغيل)

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "python",
      "request": "launch",
      "name": "Run Python Script",
      "program": "${workspaceFolder}/main.py",
      "console": "integratedTerminal"
    }
  ]
}
```

## Chrome (Launch - Debugging Client-Side JavaScript) (تشغيل — تنقيح JavaScript على جهة العميل)

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "pwa-chrome",
      "request": "launch",
      "name": "Launch Chrome against localhost",
      "url": "http://localhost:8080", // URL of your web app
      "webRoot": "${workspaceFolder}/src" // Path to your web app's source files
    }
  ]
}
```

## Compound Configurations (الإعدادات المركّبة)

تتيح لك الإعدادات المركّبة تشغيل عدّة إعدادات تنقيح في آنٍ واحد. وهذا مفيد بشكل خاص في السيناريوهات المعقّدة، مثل تشغيل خادم للجهة الخلفية وتطبيق للجهة الأمامية في الوقت نفسه. وتعريف الإعداد المركّب يكون بإضافة مصفوفة `compounds` في جذر ملف `launch.json`. ويحدّد كل إعداد مركّب اسمًا ومصفوفة من الإعدادات التي تُشغَّل معًا.

```json
"compounds": [
  {
    "name": "Full Stack Debug",
    "configurations": ["Launch Node.js App", "Launch Chrome against localhost"]
  }
]
```

> **استخدم الإعدادات المركّبة لتبسيط سير عمل تنقيح العمليات المتعدّدة من دون الحاجة إلى تشغيل كل إعداد يدويًا.**

## Using Debug Variables (استخدام متغيّرات التنقيح)

يدعم Visual Studio Code مجموعة من المتغيّرات المعرّفة مسبقًا داخل `launch.json`، مثل `${workspaceFolder}` و`${file}` و`${env:VARIABLE_NAME}`. وتتيح لك هذه المتغيّرات كتابة إعدادات ديناميكية تتلاءم مع بيئتك. فمثلًا، يُحلّ `${workspaceFolder}` دائمًا إلى جذر مشروعك، مما يجعل إعدادك قابلًا للنقل بين الأجهزة المختلفة.

```json
"program": "${workspaceFolder}/src/index.js"
```

> **استفد من هذه المتغيّرات لإنشاء إعدادات تشغيل مرنة تتكيّف تلقائيًا مع تغيّرات بنية مساحة عملك.**

## Server Ready Action (إجراء جاهزية الخادم)

عند تنقيح تطبيقات الويب، يلزمك غالبًا انتظار أن يصبح خادم التطوير جاهزًا للعمل بالكامل قبل إرفاق المُنقّح. وتتيح لك خاصية `serverReadyAction` تحديد نمط تراقبه في المخرَج. وما إن يُكتشف النمط حتى يمكن لـ VS Code أن يفتح عنوان URL تلقائيًا أو يرفق المُنقّح.

```json
"serverReadyAction": {
  "action": "openExternally",
  "pattern": "listening on port ([0-9]+)",
  "uriFormat": "http://localhost:%s"
}
```

> **استخدم `serverReadyAction` لأتمتة انتظار جاهزية خادمك، مما يقلّل الخطوات اليدوية ويبسّط سير عمل التنقيح لديك.**
