---
title: "Frontend server launch (تشغيل الواجهة الأمامية)"
lang: ar
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=96s"
---

## One run for several servers (تشغيل واحد لعدّة خوادم)

المستودع يحتوي تطبيقين وحزمًا مشتركة، ولكل منها عملية تطوير. الأمر الواحد الذي يشغّلها كلها يبنيها بالتوازي: خادم البريد، وخادم عقد OpenAPI، وخادم مخطّطات zod، ثم خادم الواجهة الأمامية على Vite.

هذا هو إعداد خادم التطوير:

```ts
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    "process.env": process.env,
  },
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@tasker/openapi": path.resolve(__dirname, "../../packages/openapi/src"),
      "@tasker/zod": path.resolve(__dirname, "../../packages/zod/src"),
    },
  },
});
```

ثلاثة أسطر تستحقّ القراءة:

**`port: 3000`** منفذ التطوير، ولا علاقة له بمنفذ الإنتاج.

**الاسم المستعار `@`** يشير إلى `src`، فتصير الاستيرادات `@/api/hooks` بدل سلاسل `../../..`. هذا ليس تجميلًا: نقل ملف يبقى بحاجة إلى تعديل مساراته في كل مكان إن لم يوجد اسم مستعار.

**الأسماء المستعارة للحزم المشتركة** `@tasker/openapi` و`@tasker/zod` تشير إلى مجلّدات المصدر لا إلى نسخ مبنية. أي تعديل في العقد يظهر في الواجهة فورًا بلا خطوة بناء وسيطة.

## Why Vite? (لماذا Vite؟)

لأنّ دورة التطوير هنا تحديث فوري: تغيير في مكوّن يظهر في المتصفّح بلا إعادة بناء المشروع كلّه. و Tailwind يأتي كمكوّن إضافي في القائمة نفسها، فالتنسيقات تُبنى بلا ملف CSS يدوي.

## References (المراجع)

- [فيديو الفصل: تشغيل الواجهة الأمامية](https://www.youtube.com/watch?v=wdoIff5GjFc&t=96s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Frontend server launch» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
