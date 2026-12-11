---
title: "Frontend API contract benefits (عقد الواجهة كما يراه العميل)"
lang: ar
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=286s"
---

## A client built on the contract (عميل مبنيّ على العقد)

```ts
export const useApiClient = ({ isBlob = false }: { isBlob?: boolean } = {}) => {
  const { getToken } = useAuth();

  return initClient(apiContract, {
    baseUrl: "",
    baseHeaders: {
      "Content-Type": "application/json",
    },
    api: async ({ path, method, headers, body }) => {
      const token = await getToken();
```

هذا هو قلب الفكرة. `initClient(apiContract, ...)` تُنشئ عميلًا كاملًا من العقد نفسه: كل مسار في العقد يصير دالة في العميل، بأنواع مدخلاته ومخرجاته.

ثلاثة أجزاء في الإعداد:

**`baseUrl`** فارغ، لأنّ كل مسار في العقد يحمل عنوانه. لو تغيّر العنوان، تغيّر في مكان واحد: العقد.

**`baseHeaders`** تعيّن `application/json` افتراضيًا، لأنّ معظم بيانات هذه الواجهة JSON. والاستثناء واضح في العميل: `isBlob` للتنزيل.

**`api`** هي الدالة التي تنفّذ الطلب فعلًا. وهنا يظهر الرمز: `const token = await getToken()` من Clerk قبل كل طلب، ثم `Authorization: Bearer`. لا يكتب أي مكوّن في الواجهة كود مصادقة، ولا يعرف أحد من أين يأتي الرمز.

## What this means in practice (ما يعنيه هذا عمليًا)

لو تغيّر حقل في `CreateTodoPayload` في العقد، فالواجهة الأمامية لا تُبنى. هذا هو الفرق بين عقد يُكتب في وثيقة وعقد يُنفَّذ في المُصرِّف: الأول يُنسى، والثاني يمنع البناء.

وهذا سبب وجود العقد في حزمة مستقلة داخل المستودع (`packages/openapi`) بدلًا من تعريفه في الخلفية وحدها: كل من الخلفية والواجهة يستورد نفس الملف.

## References (المراجع)

- [فيديو الفصل: عقد الواجهة كما يراه العميل](https://www.youtube.com/watch?v=wdoIff5GjFc&t=286s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Frontend API contract benefits» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
