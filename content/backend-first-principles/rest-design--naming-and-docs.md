---
title: "Naming, consistency and documentation (الاتساق: أهم صفة في واجهتك)"
lang: ar
source: "https://www.youtube.com/watch?v=RG6q57DwV8Y&t=5940s"
---

## Paths that look alike because the meaning is alike (مسارات تتشابه لأن المعنى يتشابه)

حين تنتهي من المورد الأول، تنتقل إلى الثاني، فتجده يسير على النسق نفسه: اسم المجموعة جمعًا بحروف صغيرة، ثم المعرّف للمورد الواحد، ثم نفس الأفعال على نفس الأشكال. وهذا التشابه ليس كسلًا في التصميم، بل هو ما يجعل الواجهة تُتعلَّم مرة واحدة.

## Do not change field names (لا تُغيّر أسماء الحقول)

الخطأ الذي يحذر منه المؤلف: أن تسمّي الحقل في مورد `description` وفي آخر `dsc`. من يقرأ التوثيق مرة يعرف الأول، ثم يُفاجأ بالثاني في الخطأ التالي. والقاعدة أن تُبقى أسماء الحقول كما هي عبر الموارد كلها، وأن تُرتب الطلبات والاستجابات بالشكل نفسه.

![عرض المؤلف لطلب إنشاء مشروع في أداة استدعاء الواجهة: الحقول نفسها التي استعملها المورد السابق، ومعها معرّف المنظمة](/images/backend-first-principles/rest-design--naming-and-docs--consistency.jpg)

## Arrange your tools the way you arranged your interface (رتّب أدواتك كما رتّبت واجهتك)

ومن العادات العملية التي يعرضها: أن تُرتّب طلبات كل مورد في مجلد داخل أداة استدعاء الواجهة، فيصير المجلد نفسه خريطة للواجهة، ويصير استدعاء أي طلب بعد شهور أمرًا سهلًا.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=RG6q57DwV8Y&t=5940s)
- [قواعد تسمية الموارد في REST](https://restfulapi.net/resource-naming/)
- [مواصفة HTTP الدلالية، RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html)
