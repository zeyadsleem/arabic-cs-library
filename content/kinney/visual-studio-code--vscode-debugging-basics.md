---
title: "Debugging Basics (أساسيات التصحيح)"
lang: ar
source: "https://stevekinney.com/courses/visual-studio-code/vscode-debugging-basics"
---

> **مستودع المثال**
>
> سنعبث ببعض الأمثلة في [هذا المستودع](https://github.com/stevekinney/vscode-examples).

يوفّر Visual Studio Code بضع طرق لتصحيح شيفرتك.

- يمكنك ضبط **breakpoints (نقاط التوقّف)** على أسطر الشيفرة التي تريد أن يتوقّف التنفيذ عندها.
- وأثناء التوقّف، يمكنك فحص **المتغيّرات** و**call stacks (مكدّسات الاستدعاء)** و**تقييم التعبيرات** لترى ما يجري.
- ويمكنك **التنقّل في الشيفرة** سطرًا بسطر (**Step Over** و**Step Into** الدوال و**Step Out**) لتتابع مسار المنطق.
- ويمكنك حتى تغيير المتغيّرات أثناء التشغيل لاختبار سيناريوهات مختلفة.

وهناك مجموعة من القوالب التي يوفّرها Visual Studio Code لتبدأ العمل سريعًا.

![إعداد تهيئة التشغيل](/images/kinney/642f8d223e160b1d.webp)

## Together (معًا)

سنتنقّل في مثال `maths` في [هذا المستودع].

## Exercise: Debugging an Express Application (تمرين: تصحيح تطبيق Express)

أعدّ ملف `launch.json`. وإليك مثالًا لملف `launch.json` *بالغ البساطة*.

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Program",
      "skipFiles": ["<node_internals>/**"],
      "args": ["${workspaceFolder}/index.js"]
    }
  ]
}
```
