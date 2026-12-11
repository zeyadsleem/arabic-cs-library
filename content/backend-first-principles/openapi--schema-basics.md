---
title: "Describing paths, schemas and required fields (وصف المسارات والـ schemas والحقول المطلوبة)"
lang: ar
source: "https://www.youtube.com/watch?v=CwKsU84jIWs&t=650s"
---

## The smallest valid file (أصغر ملف صالح)

الملف يبدأ بثلاثة حقول: `openapi` الذي يقول أي إصدار من المواصفة يتبع الملف، و`info` وفيه عنوان وإصدار، و`paths` الذي يسرد endpoints الخدمة. وفي الجذر ثلاثة حقول إلزامية هي `openapi` و`info` وواحد على الأقل من `paths` أو `components` أو `webhooks`، ثم اختياريًا `servers` و`security` و`tags`.

وانتبه إلى إصدارين مختلفين: إصدار المواصفة نفسها، وإصدار الـ API داخل `info` وهو إصدار خدمتك أنت.

## servers, then paths (servers ثم paths)

`servers` قائمة، لأن الخدمة قد تعمل على أكثر من عنوان: محلي وتجريب وإنتاج. وتكتب عنوان الأساس مرّة واحدة، ثم لا تكرّره في كل endpoint.

و`paths` خريطة مفاتيحها المسارات وكل مفتاح يبدأ بشرطة مائلة، وقيمة كل مفتاح تسمّى path item: كل ما يمكن فعله على ذلك العنوان، وفيه مدخل لكل HTTP method. والجزء المتغيّر من المسار، مثل معرّف المهمة، يُكتب بين قوسين معقوفين لأنه لا يُعرف قبل النداء.

```yaml
openapi: 3.1.1
info:
  title: Tasker
  version: 1.0.0
servers:
  - url: http://localhost:8080
paths:
  /api/tasks/{id}:
    get:
      operationId: getTask
      summary: Fetch one task by id
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: string }
```

## operation and parameters (operation وparameters)

كل method تسمّى operation، ولها `summary` سطر واحد و`description` أطول يقبل markdown، و`tags` لتجميع endpoints في الوثيقة، و`operationId` اسم فريد في الملف كله، والأفضل أن يُكتب على شكل اسم دالة، لأنه سيصير دالة فعلًا في مكتبة العميل المولّدة.

والوسائط قسمان: `parameters` وتوجد في `path` أو `query` أو `header` أو `cookie` ويحدّد موضعها الحقل `in`، و`requestBody` وهو الـ payload في POST وPUT وPATCH. ولكل parameter اسم و`required` و`schema` لشكله. ووسائط المسار مطلوبة دائمًا، لأن غيابها يجعل العنوان غير قابل للبناء.

و`requestBody` يوصف بـ`content`، وهو خريطة من media type إلى شكل الجسم: `application/json` للبيانات، و`multipart/form-data` لرفع الملفات، و`application/x-www-form-urlencoded` لنماذج HTML.

![لقطة من الفيديو تظهر رسمًا يوضّح مواضع الوسائط: في الاستعلام وفي الكوكي، ثم الـ requestBody ومعها المثال since وهو آخر رقم تسلسلي رآه العميل، ثم الرأس Last-Event-ID](/images/backend-first-principles/openapi--schema-basics--parameters-and-payload.jpg)

## responses and schema (responses والـ schema)

لكل response رمز يُكتب بين علامتي تنصيص، مع `description`، ومع `content` فيه media type و`schema`. وهكذا تعرف من الملف أن 200 تعيد شكل الحدث، وأن 404 تعيد شكل خطأ، وأن 502 تعني أن العملية نجحت لكن النشر إلى ناقل الرسائل فشل.

والـ schema هو قلب الملف: يصف نوع الحقل، ويكون نصًّا أو عددًا أو عددًا صحيحًا أو قيمة منطقية أو مصفوفة أو كائنًا أو عدمًا. وللنص طول أدنى وأقصى ونمط، أو قائمة قيم مسموحة `enum`. وللعدد حدّان. وللمصفوفة `items` لكل عنصر schema خاص. وبتركيب هذه الخصائص يُوصف أي شكل بيانات تريده.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=CwKsU84jIWs&t=650s)
- [مواصفة OpenAPI](https://spec.openapis.org/oas/latest.html)
