---
title: "Generated clients, both directions (code-first أم design-first: أيّهما يسبق الآخر)"
lang: ar
source: "https://www.youtube.com/watch?v=CwKsU84jIWs&t=1250s"
---

## The question every team starts with (السؤال الذي يبدأ به كل فريق)

إن كان الملف عقدًا بين الشيفرة والعميل، فأيّهما يكتب أولًا؟ جوابان، وكلاهما مستعمل في الصناعة.

الـ code-first أن تكتب handlers وخدماتك كاملة، ثم يُشتقّ الملف من شيفرتك: إما من تعليقات فوق الـ handler، أو من الأنواع نفسها. والملف هنا ناتج ثانوي عن الشيفرة، لا العكس. والـ design-first، أو contract-first، أن تكتب الملف قبل التنفيذ، ثم يتبع الخادم والعميل والاختبارات ما في الملف.

## Code-first in practice (code-first في الممارسة)

صورتان للطريقة نفسها. الأولى تعليقات توضع فوق الـ handler ثم يقرأها parser فيولّد الملف. والثانية — وهي الأنظف في رأي صاحب الفيديو — أن تكتب الـ schemas في الشيفرة نفسها بكائنات، ثم تربطها بالمسارات والـ methods، ثم يولّد مولدٌ الملف من ذلك.

```ts
const contract = {
  getTask: {
    method: 'GET',
    path: '/api/tasks/:id',
    responses: { 200: TaskSchema, 404: ErrorSchema },
  },
} as const;
// openapi.json is generated from this object, never hand-written
```

والفكرة أن تعتمد على الشيفرة لا على التعليقات، لأن الشيفرة أصعب في الانحراف: من يغيّر التعليق لا يخالف شيئًا، ومن يغيّر الكائن يخالف شيئًا يُرى. وفي بايثون يفعل إطار FastAPI الشيء نفسه: يقرأ الـ handler ويولّد الملف ويخدمه.

## Design-first in practice (design-first في الممارسة)

هنا الملف أولًا، ثم تتفرّع عنه أشياء كثيرة: نسخة وهمية يبني عليها فريق الواجهة قبل أن يوجد التنفيذ، وأنواع للعميل، وواجهات للخادم، ووثيقة تفاعلية، واختبار عقد. ولهذا يقول صاحب الفيديو إنه بدأ بالـ code-first لأنه كان يضع الملف فوق شيفرة قائمة، ثم صار يبدأ كل مشروع جديد بالـ contract-first.

والسبب العملي: العقد يحرّر الفريقين من الانتظار. تتفقان على العقد، ثم يعمل الخادم والعميل بالتوازي، ولا يحتاج أحدهما أن ينتظر الآخر.

![لقطة من الفيديو تظهر مقارنة بين مسارين لتوليد الملف: تعليقات فوق handler تُقرأ بـ parser، وكائنات في الشيفرة تُقرأ بـ generator، وتحتهما ملاحظة أن الشيفرة أفضل من التعليقات وأسهل صيانة](/images/backend-first-principles/openapi--code-first-vs-design-first--generator.jpg)

## The practical judgement (الحكم العملي)

الطريقتان تصلان إلى الملف نفسه. والفرق في أيّهما يملك الحقيقة: في الـ code-first الحقيقة في الشيفرة والملف يتبعها، وفي الـ design-first الحقيقة في الملف والشيفرة تتبعه. والأهم في الحالتين أن يكون هناك مصدر واحد، لا ثلاثة كما بدأنا الفصل.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=CwKsU84jIWs&t=1250s)
- [مواصفة OpenAPI](https://spec.openapis.org/oas/latest.html)
