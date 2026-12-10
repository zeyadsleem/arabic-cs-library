---
title: "Placeholders and Variables (العناصر النائبة والمتغيّرات)"
lang: ar
source: "https://stevekinney.com/courses/visual-studio-code/placeholders-and-variables-in-vscode-snippets"
---

## Placeholder Navigation (التنقّل في العناصر النائبة)

بعد إدراج مقتطف فيه عناصر نائبة، يسهّل Visual Studio Code التنقّل بين قيم العناصر النائبة وملأها:

- **مفتاح Tab (`Tab`):** بعد إدراج المقتطف، ينتقل المؤشر تلقائيًا إلى العنصر النائب الأول (`$1`). ويؤدي الضغط على مفتاح `Tab` إلى انتقال المؤشر إلى العنصر النائب التالي (`$2`) ثم `$3` وهكذا، بالترتيب الرقمي.
- **مفتاحا Shift+Tab (`Shift+Tab`):** للتنقّل في العناصر النائبة إلى الخلف، اضغط `Shift+Tab`. وسينقل ذلك المؤشر إلى العنصر النائب السابق بالترتيب الرقمي العكسي.
- **التحرير المتزامن للعناصر النائبة المتطابقة:** إذا استخدمت رقم العنصر النائب نفسه أكثر من مرة في جسم مقتطفك (مثل `${1:variableName}` المستخدم مرتين)، فسيؤدي تحرير قيمة إحدى الحالات إلى تحديث كل الحالات الأخرى للرقم نفسه *داخل إدراج المقتطف الحالي* تلقائيًا. وهذا مفيد جدًا لإعادة تسمية المتغيّرات أو المعاملات باتساق في كتلة شيفرة كاملة.

## Variable Transformation (تحويل المتغيّرات)

تصبح متغيّرات المقتطف أقوى بإدماجها مع **transformations (التحويلات)**. وتتيح لك التحويلات تعديل قيمة متغيّر قبل إدراجه في المقتطف. وصياغة التحويلات هي:

```typescript
${variable_name/regular_expression/format_string/options}
```

ولنفصّل صياغة التحويل:

- **`variable_name`:** اسم المتغيّر الذي تريد تحويله (مثل `TM_FILENAME_BASE` و `CURRENT_YEAR`).
- **`/regular_expression/`:** تعبير نمطي للمطابقة مع قيمة المتغيّر.
- **`format_string`:** النص الذي سيحلّ محلّ النص المطابق. ويمكنك استخدام تسلسلات إفلات خاصة داخل `format_string`: `$0`: يُدرج النص المطابق كاملًا. `$1` و `$2` و … `$9`: يُدرج النص الذي التقطته مجموعة الالتقاط المقابلة في التعبير النمطي.
  - `$0`: يُدرج النص المطابق كاملًا.
  - `$1` و `$2` و … `$9`: يُدرج النص الذي التقطته مجموعة الالتقاط المقابلة في التعبير النمطي.
- **`options` (اختياري):** أعلام لتعديل سلوك مطابقة التعبير النمطي: `i`: مطابقة غير حساسة لحالة الأحرف. `g`: مطابقة شاملة (استبدال كل الحالات). `m`: وضع الأسطر المتعددة.
  - `i`: مطابقة غير حساسة لحالة الأحرف.
  - `g`: مطابقة شاملة (استبدال كل الحالات).
  - `m`: وضع الأسطر المتعددة.

### Convert Filename to Uppercase (تحويل اسم الملف إلى أحرف كبيرة)

```json
"Uppercase Filename": {
    "prefix": "upperfile",
    "body": [
        "// File: ${TM_FILENAME_BASE/^(.*)$/${1:/upcase}/}.js"
    ],
    "description": "Insert filename in uppercase"
}
```

- `TM_FILENAME_BASE`: يجلب اسم الملف دون الامتداد.
- `/^(.*)$/`: يطابق اسم الملف كاملًا (ملتقطًا في المجموعة 1).
- `/${1:/upcase}/`: يستبدل النص المطابق بالنسخة المكتوبة بأحرف كبيرة من مجموعة الالتقاط 1 (`$1`).
- `/upcase`: دالة تحويل معرّفة مسبقًا للتحويل إلى أحرف كبيرة. ومن الدوال الأخرى المعرّفة مسبقًا `/downcase` و `/capitalize`.

### Extract Year from Full Date (استخراج السنة من التاريخ الكامل)

```json
"Year from Date": {
  "prefix": "yearfromdate",
  "body": [
	  "// Year: ${CURRENT_DATE/^(\\d{4})-(\\d{2})-(\\d{2})$/$1/}"
  ],
  "description": "Extract year from current date"
}
```

- `CURRENT_DATE`: يجلب التاريخ الحالي (مثل `2025-03-07`).
- `/^(\\d{4})-(\\d{2})-(\\d{2})$/`: تعبير نمطي لمطابقة الصيغة YYYY-MM-DD، ويلتقط السنة والشهر واليوم في المجموعات 1 و 2 و 3 على الترتيب.
- `/$1/`: يستبدل النص المطابق بمجموعة الالتقاط 1 وحدها (السنة).

وتحويلات المتغيّرات قوية للغاية في تكييف المقتطفات ديناميكيًا مع سياقات مختلفة واحتياجات تنسيق مختلفة. واستكشف [توثيق Visual Studio Code لصياغة المقتطفات](https://www.google.com/search?q=https://code.visualstudio.com/docs/editor/userdefinedsnippets%23_snippet-syntax&authuser=1) لمزيد من أمثلة التحويل وخياراته المتقدّمة.

## Placeholder Options (خيارات العناصر النائبة)

يمكن تخصيص العناصر النائبة أكثر باستخدام خيارات للتحكّم في سلوكها:

- **القيم الافتراضية:** كما رأيت في `${1:array}`، يمكنك توفير قيمة افتراضية تُدرج ابتداءً. وإن لم ترغب في تغيير القيمة الافتراضية، فاضغط ببساطة `Tab` للانتقال إلى العنصر النائب التالي.
- **الخيارات (قوائم الانتقاء السريع):** تنشئ `${1|option1,option2,option3|}` قائمة منسدلة بالخيارات، كما نوقش سابقًا.
- **تحويلات العناصر النائبة (داخل العناصر النائبة):** يمكنك حتى تطبيق التحويلات *داخل* العناصر النائبة. فمثلًا، يمكنك دمج متغيّر وتحويل داخل عنصر نائب: `${1:${TM_FILENAME_BASE/^(.*)$/${1:/capitalize}/}}`. وسيحوّل ذلك اسم الملف الأساسي إلى أحرف كبيرة في بداية الكلمات ويستخدمه قيمة افتراضية للعنصر النائب الأول.
- **العنصر النائب كمُشغّل لمقتطف:** يمكنك تداخل المقتطفات واستخدام عنصر نائب كمُشغّل لمقتطف آخر. فعند وصولك إلى عنصر نائب، قد تؤدي كتابة بادئة مقتطف داخله إلى تشغيل إدراج مقتطف آخر داخل ذلك العنصر النائب. وهذا مفهوم أساسي في إنشاء المقتطفات المتداخلة (وسيُناقش في القسم التالي).

## Surrounding Text with `TM_SELECTED_TEXT` (تغليف النص بـ `TM_SELECTED_TEXT`)

تخيّل أن لديك شيفرة React وتريد لفّ JSX المحدّد سريعًا بمكوّن مخصّص. وإليك مقتطفًا مفيدًا لذلك:

```json
"Wrap with MyComponent": {
  "prefix": "wrapMyComp",
  "body": [
    "<MyComponent>",
    "  ${TM_SELECTED_TEXT}",
    "</MyComponent>"
  ],
  "description": "Wrap selected JSX with MyComponent"
}
```

إذا حدّدت شيفرة وشغّلت هذا المقتطف (`wrapMyComp`)، صار النص المحدّد متداخلًا داخل `<MyComponent>` على الفور. سهل، أليس كذلك؟

> **لكي يعمل هذا المقتطف، تأكّد من تحديد نص قبل تنشيط المقتطف. وإلا بقي المتغيّر فارغًا.**

ومثال سريع آخر، وهو تغليف تحديد باستدعاء دالة في TypeScript:

```json
"Log selected expression": {
  "prefix": "logsel",
  "body": "console.log('${TM_SELECTED_TEXT}', ${TM_SELECTED_TEXT});",
  "description": "Logs selected expression to console"
}
```

يكرّر هذا المقتطف النص المحدّد مرتين: مرة كنص (لتعرف ما سيُسجَّل)، ومرة كقيمة فعلية.

## Advanced `TM_SELECTED_TEXT` with Transformations (استخدام `TM_SELECTED_TEXT` المتقدّم مع التحويلات)

تظهر القوة الحقيقية لـ `TM_SELECTED_TEXT` عند دمجه مع دوال التحويل في Visual Studio Code. فهي تتيح لك تعديل النص المحدّد بطرق متنوّعة، وتفتح أمامك عالمًا من الاحتمالات.

### Text Case Transformations (تحويلات حالة الأحرف)

يمكنك تغيير حالة أحرف النص فورًا بتحويلات مدمجة:

```json
"Transform Selected Text": {
  "prefix": "transform",
  "body": [
    "Original: ${TM_SELECTED_TEXT}",
    "Uppercase: ${TM_SELECTED_TEXT/(.*)/${1:/upcase}/}",
    "Lowercase: ${TM_SELECTED_TEXT/(.*)/${1:/downcase}/}",
    "Title Case: ${TM_SELECTED_TEXT/(.*)/${1:/pascalcase}/}",
    "Camel Case: ${TM_SELECTED_TEXT/(.*)/${1:/camelcase}/}"
  ],
  "description": "Demonstrates various text transformations"
}
```

حدّد أي نص، وشغّل المقتطف، وسترى كل التحويلات دفعة واحدة.

### Wrap Selected Text with HTML Tags and Attributes (لفّ النص المحدّد بوسوم HTML وخصائصها)

يلفّ هذا المقتطف النص المحدّد بوسوم HTML قابلة للتخصيص:

```json
"Wrap with HTML Element": {
  "prefix": "wraphtml",
  "body": [
    "<${1:div} class=\"${2:container}\" id=\"${3:unique-id}\">",
    "  ${TM_SELECTED_TEXT}",
    "</${1:div}>"
  ],
  "description": "Wraps selected text with HTML element and attributes"
}
```

وتكمن القوة هنا في دمج النص المحدّد مع مواضع التوقّف للتخصيص. فحدّد نصًا، وشغّل المقتطف، ثم خصّص نوع العنصر وخصائصه.

### Generate Code from Selected Class Name (توليد شيفرة من اسم صنف محدّد)

يأخذ هذا المقتطف اسم صنف محدّدًا ويولّد مكوّن React كاملًا بحالة أحرف مناسبة:

```json
"React Component from Selection": {
  "prefix": "rcs",
  "body": [
    "import React from 'react';",
    "",
    "interface ${TM_SELECTED_TEXT/(.*)/${1:/pascalcase}/}Props {",
    "  ${1}",
    "}",
    "",
    "export const ${TM_SELECTED_TEXT/(.*)/${1:/pascalcase}/}: React.FC<${TM_SELECTED_TEXT/(.*)/${1:/pascalcase}/}Props> = (props) => {",
    "  return (",
    "    <div className=\"${TM_SELECTED_TEXT/(.*)/${1:/downcase}/}\">",
    "      ${2}",
    "    </div>",
    "  );",
    "};",
    ""
  ],
  "description": "Creates React component from selected text"
}
```

حدّد اسمًا بسيطًا مثل `user-profile`، وشغّل المقتطف، فيحوّله إلى اسم مكوّن بحالة أحرف مناسبة (`UserProfile`) مع استخدام أحرف صغيرة لصنف CSS.

### Route Generator from Selected Endpoint (مولّد مسارات من نقطة نهاية محدّدة)

في تطوير واجهات API، يولّد هذا المقتطف معالج مسار في Express من مسار نقطة نهاية محدّد:

```json
"Express Route from Path": {
  "prefix": "exproute",
  "body": [
    "/**",
    " * ${TM_SELECTED_TEXT} endpoint",
    " */",
    "router.${1|get,post,put,delete|}('${TM_SELECTED_TEXT}', async (req, res) => {",
    "  try {",
    "    $2",
    "    return res.status(200).json({ success: true, data: {$3} });",
    "  } catch (error) {",
    "    console.error(`Error in ${TM_SELECTED_TEXT}: ${error.message}`);",
    "    return res.status(500).json({ success: false, error: error.message });",
    "  }",
    "});"
  ],
  "description": "Create Express route handler from selected endpoint path"
}
```

حدّد مسارًا مثل `/api/users/:id`، وشغّل المقتطف، واختر طريقة HTTP، فتحصل على معالج مسار مكتمل.

## Using the `CLIPBOARD` Variable (استخدام المتغيّر `CLIPBOARD`)

يُدرج المتغيّر `CLIPBOARD` محتوى الحافظة الحالي في مقتطفك. افترض أنك نسخت اسم صنف من مكان آخر وتريد إنشاء ملف مكوّن React سريعًا:

```json
"React component from Clipboard": {
  "prefix": "rcclip",
  "body": [
    "import React from 'react';",
    "",
    "interface ${CLIPBOARD}Props {",
    "  $1",
    "}",
    "",
    "const ${CLIPBOARD}: React.FC<${CLIPBOARD}Props> = (props) => {",
    "  return (",
    "    <div>${2}</div>",
    "  );",
    "};",
    "",
    "export default ${CLIPBOARD};"
  ],
  "description": "Generates React component using clipboard content as the component name"
}
```

انسخ اسم المكوّن، وشغّل هذا المقتطف، فيظهر هيكل مكوّنك فورًا، كامل الاسم والنوع.

> **تأكّد من أن الحافظة تحتوي فعلًا ما تتوقّعه. وإلا انتهى بك الأمر إلى مكوّنات مثل `const BuyMilkReminder`، وهو طريف لكنه غير مقصود على الأرجح.**

## Final Cursor Position (موضع المؤشر النهائي)

عند اكتمال توسّع مقتطفك، يحدّد موضع التوقّف الخاص `$0` أين يستقرّ المؤشر بعد ذلك. وهذا يتيح لك التحكّم بدقة في مكان متابعة البرمجة بعد ملء كل العناصر النائبة. مثلًا:

```json
"Complete Function": {
  "prefix": "fn",
  "body": [
    "function ${1:funcName}(${2:params}) {",
    "  $0",
    "}"
  ],
  "description": "Creates a function with a final cursor position for the function body"
}
```

في هذا المقتطف، بعد ملء اسم الدالة والمعاملات، يؤدي الضغط على `Tab` إلى نقل المؤشر مباشرةً إلى موضع `$0`، لتبدأ كتابة جسم الدالة.

## Nested Snippets Trigger (تشغيل المقتطفات المتداخلة)

لسير عمل أكثر تقدمًا، يمكنك تشغيل مقتطفات متداخلة داخل عنصر نائب. فأثناء تحرير عنصر نائب، إذا كتبت بادئة مقتطف وشغّلت توسّعه، سيُدرج المقتطف الجديد داخل العنصر النائب الحالي. ويفيد ذلك بوجه خاص في توليد محتوى متكرّر أو منظّم ديناميكيًا. فمثلًا، إذا كنت تكتب مكوّنًا وتحتاج كثيرًا إلى إدراج بنية نوع خصائص محدّدة، فإن تشغيل مقتطف متداخل يبسّط تلك العملية.

> **جرّب تداخل المقتطفات لتقليل الكتابة المتكرّرة والحفاظ على بنية متّسقة، لكن كن حذرًا، فقد تجعل المقتطفات المتداخلة المعقّدة أكثر من اللازم التنقّل صعبًا بعض الشيء.**
