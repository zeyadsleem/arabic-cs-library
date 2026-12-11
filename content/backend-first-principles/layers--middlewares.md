---
title: "Middlewares and why their order matters (البرمجيات الوسيطة: دوالّ بين المراحل)"
lang: ar
source: "https://www.youtube.com/watch?v=hyc-7w3pee8&t=1660s"
---

## Functions in the middle (دوالّ في المنتصف)

بين نقطة الدخول والمعالج، وبين المعالج والاستجابة، تقف دوالّ تُنفّذ في المنتصف. ومن هنا اسمها: وسيطة. وهي دالّة كالمعالج، تستقبل الطلب والاستجابة، لكنها تملك قدرة إضافية: أن تُمرّر الطلب إلى ما بعدها، أو توقفه وتعيد استجابة بنفسها.

```js
function authMiddleware(req, res, next) {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ error: "missing token" });
  }
  req.user = verify(token);
  next();
}
```

![رسم المؤلف لخط الوسائط: دوالّ متتابعة، وبينها مطابقة المسار، ثم المعالج فالخدمة فالمستودع](/images/backend-first-principles/layers--middlewares--pipeline.jpg)

## A chain, not a step (سلسلة لا خطوة)

الوسائط سلسلة، لا خطوة واحدة: كل واحدة تستدعي التالية، ويمكنها أن تعمل قبل الاستدعاء وبعده. فيصير التسجيل في أولها، والمصادقة في وسطها، والتحقق من الصلاحيات قرب النهاية، والاستجابة تعود مارّة بهم في الاتجاه المعاكس.

## When to write middleware (متى تكتب وسيطة)

حين يتكرر عمل واحد في أكثر من مسار: تسجيل، أو حدّ للطلبات، أو قراءة رمز، أو إضافة رأس إلى كل استجابة. أما ما يخصّ مسارًا واحدًا فيبقى في معالجه.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=hyc-7w3pee8&t=1660s)
- [تعريف البرمجيات الوسيطة على موقع MDN](https://developer.mozilla.org/en-US/docs/Glossary/Middleware)
- [نمط المستودع عند مارتن فاولر](https://martinfowler.com/eaaCatalog/repository.html)
