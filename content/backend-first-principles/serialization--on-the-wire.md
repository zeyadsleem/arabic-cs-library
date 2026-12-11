---
title: "Serialization on the wire (التسلسل على الشبكة)"
lang: ar
source: "https://www.youtube.com/watch?v=vzg90tY3uM0&t=1014s"
---

## The request as it leaves the browser (الطلب كما يخرج من المتصفح)

يعود المؤلف إلى أداة الاعتراض نفسها، لكن بنظرة مختلفة هذه المرة: لا يهمّه الآن ما يفعله المسار، بل شكل البيانات المرسلة والمستقبلة. يطلق طلب إنشاء كتاب ويفتحه في سجل الحركة.

في الطلب: طريقة `POST` ومسار `/api/books` ورأس `Content-Type` يقول إن الجسم `JSON`، ثم جسم فيه كائن الكتاب. وفي الردّ: رمز `200` ورأس نوع المحتوى نفسه، ثم جسم فيه مصفوفة الكتب التي صارت ثلاثة.

```http
POST /api/books HTTP/1.1
Host: localhost:3001
Content-Type: application/json

{ "title": "Book 3", "author": "Author 3" }
```

```json
{
  "data": [
    { "id": 1, "title": "Book 1", "author": "Author 1" },
    { "id": 2, "title": "Book 2", "author": "Author 2" },
    { "id": 3, "title": "Book 3", "author": "Author 3" }
  ]
}
```

![طلب إنشاء كتاب وردّه في أداة الاعتراض، والجسم في الحالتين بصيغة JSON](/images/backend-first-principles/serialization--on-the-wire--json.jpg)

## What sits below the application layer is not your concern (ما تحت طبقة التطبيق ليس شأنك)

يشرح المؤلف أن البيانات بعد طبقة التطبيق تتحول إلى أطر وحزم وعنوان `IP` ثم إلى بتات وإشارات كهربائية أو ضوئية على الألياف. والنموذج الذهني الذي يكفيك كمهندس خلفية: ما تُخرجه هو `JSON` في طبقة التطبيق، وما يجري بعدها ليس مسؤوليتك.

فالتسلسل مفاهيم قليلة: أن تعرف أن الظاهرة موجودة، وأن `JSON` تخرج من العميل فيفهمها الخادم ويستخرج منها ما يحتاج، ويردّ بصيغة مماثلة يفهمها العميل. والغرض كله أن تكون البيانات مفهومة عبر المجالات واللغات.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=vzg90tY3uM0&t=1014s)
- [مقدمة إلى JSON](https://www.json.org/json-en.html)
- [موقع protobuf الرسمي](https://protobuf.dev/)
