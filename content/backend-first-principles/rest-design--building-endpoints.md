---
title: "Building endpoints and their responses (بناء المسارات وشكل الاستجابة)"
lang: ar
source: "https://www.youtube.com/watch?v=RG6q57DwV8Y&t=3420s"
---

## Bound the actions first (احصر الأفعال أولًا)

قبل أن تكتب مسارًا، اسرد الأفعال التي يحتاجها الناس على المورد: إنشاء، وجلب الكل، وجلب واحد، وتعديل، وحذف. ثم اكتب لكل فعل مساره. وليكن واضحًا أنك تصمّم الواجهة، أي العقد الذي سيتعامل به غيرك، لا طريقة تنفيذك الداخلية.

## The same path, different actions (نفس المسار، أفعال مختلفة)

لاحظ أن مسار المجموعة نفسه يحمل فعلين: `GET` عليه يعيد القائمة، و`POST` عليه ينشئ موردًا. والفرق في الفعل، لا في المسار. ومسارات المورد الواحد تأخذ معرّفه في آخرها.

```http
GET    /organizations
POST   /organizations
GET    /organizations/:id
PATCH  /organizations/:id
DELETE /organizations/:id
```

## The shape of the response (شكل الاستجابة)

الإنشاء الناجح يعيد `201`، ومعها المورد كما صار في القاعدة، بمعرّفه وتاريخ إنشائه. والقائمة لا تعيد مصفوفة عارية، بل غلافًا فيه البيانات وعددها الكلي والصفحة وعدد الصفحات.

![عرض المؤلف لطلب إنشاء منظمة في أداة استدعاء الواجهة، والاستجابة تحمل رمز 201 والمورد الجديد](/images/backend-first-principles/rest-design--building-endpoints--create.jpg)

```json
{
  "data": [],
  "total": 0,
  "page": 1,
  "totalPages": 0
}
```

وهذا الغلاف ليس تزيّنًا: العميل يحتاج أن يعرف كم بقي، وأي صفحة يقرأ الآن، قبل أن يرسم شاشة الترقيم.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=RG6q57DwV8Y&t=3420s)
- [قواعد تسمية الموارد في REST](https://restfulapi.net/resource-naming/)
- [مواصفة HTTP الدلالية، RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html)
