---
title: "The handler, the service and the repository (ما يحدث داخل الخادم: دورة حياة الطلب)"
lang: ar
# name is the closing card's name for this page, for the card renderer and the gate
# only. It never reaches the title tag, the h1, a listing, the sitemap, the search
# index or an og: tag; the page keeps printing `title` everywhere it did.
name: "الوسائط وسياق الطلب"
source: "https://www.youtube.com/watch?v=hyc-7w3pee8&t=0s"
---

## A short journey many never see (رحلة قصيرة يجهلها كثيرون)

بين وصول الطلب إلى الخادم ورجوع الاستجابة تمرّ أشياء كثيرة. وقد تكلم المؤلف عن دورة الطلب خارج الخادم، في الإرسال والاستقبال، وهذا الدرس عن داخله.

يصل الطلب إلى نظام التشغيل، فيوجّهه إلى المنفذ الذي يعمل عليه خادمك. ثم إلى نقطة الدخول، ثم إلى دوال تُنفّذ بالترتيب: تسجيل، وتحليل، ومطابقة مسار، ثم المعالج الذي يستدعي الخدمة، ثم المستودع، ثم يعود كل شيء في الاتجاه المعاكس حتى الاستجابة.

![رسم المؤلف: العميل والخادم، وسهم الطلب وبروتوكول HTTP بينهما](/images/backend-first-principles/layers--index--lifecycle.jpg)

## The boundaries between stages (الحدود بين المراحل)

هذه المراحل ليست تفصيلًا داخليًا فحسب، بل حدود يمكن الوقوف عندها: نقطة دخول واحدة، ثم دوال تعبر الطلب، ثم مطابقة المسار، ثم معالج. وكل حدّ منها موضع صالح لوضع عمل مشترك بين الطلبات، أو لفحص شيء قبل أن يمضي الطلب.

## The handler, the service and the repository (المعالج والخدمة والمستودع)

المعالج يستقبل الطلب، ويأخذ منه ما يحتاج، ويتحقق ويحوّل، ثم يستدعي الخدمة. والخدمة تنفّذ منطق العمل، وتستعين بالمستودع في قاعدة البيانات. ثم يعود الناتج إلى المعالج فيصوغه في استجابة. وهذا التقسيم نفسه يعود في كل واجهة تكتبها، بأسماء مختلفة قليلًا.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=hyc-7w3pee8&t=0s)
- [نمط المستودع عند مارتن فاولر](https://martinfowler.com/eaaCatalog/repository.html)
- [تعريف البرمجيات الوسيطة على موقع MDN](https://developer.mozilla.org/en-US/docs/Glossary/Middleware)
