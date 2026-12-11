---
title: "Transforming the data before the service (التحويل: من نصّ الطلب إلى نوع العمل)"
lang: ar
source: "https://www.youtube.com/watch?v=qedj_JjjL-U&t=1309s"
---

## Query parameters are always text (معاملات الاستعلام نصوص دائمًا)

يعرض المؤلف واجهة لجلب العلامات المرجعية مع ترقيم صفحات:

```http
GET /bookmarks?page=2&limit=20
```

وهنا مفارقة: نريد `page` و`limit` عددين، لكن كل ما يصل في معاملات الاستعلام نصوص، لأن البروتوكول لا ينقل أنواعًا، بل نصوصًا في مسار الطلب.

فإن تحققنا قبل التحويل، رفضنا كل طلب: النص ليس عددًا. ولهذا يأتي التحويل قبل التحقق، أو معه: نحوّل النص إلى عدد، ثم نفحص الناتج.

```text
page  = toInt(query.page)   // "2"  -> 2
limit = toInt(query.limit)  // "20" -> 20

valid: page  >= 1 && page  <= 500
valid: limit >= 1 && limit <= 10000
```

![رسم المؤلف: دائرة التحقق بجانب المتحكم، وطلب العلامات المرجعية بمعاملَي الصفحة والحد](/images/backend-first-principles/validation--transformation--query.jpg)

## Meaningful bounds (حدود ذات معنى)

الحدود ليست زخرفًا. أن تسمح بحدّ أعلى للصفحة يمنع طلبًا يجرّ الجدول كله، وأن تسمح بحدّ أعلى للحد يمنع إغراق الخادم بكمية لا يقدر عليها. وهي أرقام تُختار من قدرة النظام، لا من فراغ.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=qedj_JjjL-U&t=1309s)
- [موقع JSON Schema الرسمي](https://json-schema.org/)
