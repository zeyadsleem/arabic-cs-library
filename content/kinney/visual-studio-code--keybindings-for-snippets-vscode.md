---
title: "Assigning Keybindings to Snippets (إسناد اختصارات لوحة المفاتيح للمقتطفات)"
lang: ar
source: "https://stevekinney.com/courses/visual-studio-code/keybindings-for-snippets-vscode"
---

لا تقتصر اختصارات لوحة المفاتيح المخصّصة على الأوامر المدمجة، إذ يمكنك أيضًا ربط **snippets (المقتطفات)** أو **tasks (المهام المخصّصة)** أو الميزات الخاصة بإضافة معيّنة.

فمثلًا، إن أردت مقتطفًا سريعًا لمكوّن React:

```json
{
  "key": "ctrl+alt+r",
  "command": "editor.action.insertSnippet",
  "when": "editorTextFocus && editorLangId == 'typescriptreact'",
  "args": {
    "langId": "typescriptreact",
    "name": "ReactFunctionalComponent"
  }
}
```

يشغّل هذا المقتطف مقتطفًا معرّفًا مسبقًا اسمه `ReactFunctionalComponent` كلما ضغطت `Ctrl+Alt+R` في ملف TypeScript React. وهي طريقة أنيقة لتعزيز إيقاع برمجتك، خصوصًا إن كنت تُنشئ كثيرًا من الشيفرة الجاهزة المتكرّرة.

> **لا أستخدم هذه الميزة كثيرًا.**
>
> يجب أن أستخدمها، لكني قلق جدًا من أن تنفد اختصارات لوحة المفاتيح المخصّصة لأشياء أخرى™.
