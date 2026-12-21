---
title: "Multipart uploads: why one PUT is not enough (الرفع متعدد الأجزاء: لماذا لا يكفي PUT واحد)"
lang: ar
# name is the closing card's name for this page, for the card renderer and the gate
# only. It never reaches the title tag, the h1, a listing, the sitemap, the search
# index or an og: tag; the page keeps printing `title` everywhere it did.
name: "الرفع من المتصفّح مباشرةً"
source: "https://www.youtube.com/watch?v=iWrVCxexUWY&t=0s"
---

## What remains from the first part (ما بقي من الجزء الأول)

في الجزء الأول عرفنا لماذا يخرج الملف من خادمك، وكيف يُوقّع رابط رفع مباشر، وكيف تُمنع الكتابة الصامتة. والسؤال الذي بقي: ماذا يحدث بين أن يبدأ المستخدم الرفع وأن ينتهي؟

الجواب ليس خطوة واحدة، بل خطوتان: مكان يُحجز فيه الملف، ثم إعلان أن الرفع تمّ. والفصل بينهما هو ما يجعل الانقطاع في المنتصف قابلًا للتعامل.

## The author's analogy (تشبيه المؤلف)

يشبّه المؤلف الأمر بما يحدث في إدارة النسخ: عندك شغل في المجلّد، ثم تُضيفه إلى منطقة التجهيز، ثم تُثبّته. والملف بين المرحلتين موجود، لكنه ليس نهائيًّا.

كذلك الملف المرفوع: هو في الحاوية، لكن الصفّ في قاعدة البيانات ما يزال معلّقًا. والصفّ المعلّق يعني: هذا الرفع لم يكتمل بعد، فلا تعتمده ولا تعرضه.

## Why this chapter is necessary (لماذا هذا الفصل ضروري)

لأن الرفع قد ينقطع بعد أول جزء، ولأن المتصفّح قد يُغلق، ولأن العملية قد تنجح عند التخزين ويفشل الإعلان عندك. ومع صفّ معلّق تستطيع أن تعرف ما لم يكتمل، وأن تنظّفه لاحقًا.

ولو كان الرفع خطوة واحدة، لكان كل انقطاع يعني إما صفًّا بلا ملف أو ملفًّا بلا صفّ، ولا طريقة للتمييز بين «لم يبدأ» و«بدأ ولم ينته».

```text
working tree  -> staged -> committed
   upload        parts     the row flips to ready
```

![رسم المؤلف على السبورة يكتب فيه معرّف الرفع، وثلاث حالات: شغل قائم، ثم مجهّز، ثم مثبَّت، وتعليقًا يقول إن التغييرات مجهّزة لا مثبَّتة](/images/backend-first-principles/object-storage-part-2--index--upload-id.jpg)

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=iWrVCxexUWY&t=0s)
- [الرفع المتعدّد الأجزاء في توثيق أمازون](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)
