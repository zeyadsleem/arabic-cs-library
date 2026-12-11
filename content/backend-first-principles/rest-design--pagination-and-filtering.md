---
title: "Pagination, sorting, filtering and custom actions (الترقيم والترتيب والتصفية)"
lang: ar
source: "https://www.youtube.com/watch?v=RG6q57DwV8Y&t=4600s"
---

## Do not send everything again (لا تعيد كل شيء)

قاعدة يعرضها المؤلف: كل واجهة قائمة تُرقّم، إلا أن يكون لديك سبب وجيه. فإن لم يمرّر العميل حدًّا، فاجعل للخادم حدًّا افتراضيًا، عشرة أو عشرين. ولا تترك القرار للعميل في كل مرة.

## Ordering has a default too (الترتيب أيضًا له افتراضي)

كذلك الترتيب: إن لم يطلب العميل ترتيبًا، فليكن للخادم ترتيبه الطبيعي، كالأحدث أولًا. ثم تفتح له معاملين: الحقل الذي يرتّب عليه، والاتجاه صاعدًا أو هابطًا.

```http
GET /organizations?page=2&limit=20&sortBy=name&sortOrder=asc
```

![عرض المؤلف لطلب قائمة المنظمات، والاستجابة تحمل البيانات مع العدد الكلي والصفحة وعدد الصفحات](/images/backend-first-principles/rest-design--pagination-and-filtering--list.jpg)

## Filtering and partial updates (التصفية والتعديل الجزئي)

ثم تأتي التصفية: أن يطلب العميل الحالات النشطة فقط، أو الحالات النشطة والمعلّقة. وهي معاملات إضافية على القائمة نفسها، لا مسار جديد.

وإذا أراد العميل تعديل حقلين، فلا ترسل له `PUT` لاستبدال المورد كله، بل `PATCH` على مسار المورد بمعرّفه. التعديل الجزئي فعل مختلف، ويجب أن يظهر في الفعل لا في نيّة العميل.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=RG6q57DwV8Y&t=4600s)
- [قواعد تسمية الموارد في REST](https://restfulapi.net/resource-naming/)
- [مواصفة HTTP الدلالية، RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html)
