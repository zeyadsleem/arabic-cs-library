---
title: "Invalidation, staleness and the tradeoffs (الصلاحية والتخلّص من القديم: مقايضات الذاكرة المؤقتة)"
lang: ar
source: "https://www.youtube.com/watch?v=estH64OkwxU&t=2280s"
---

## Why we do not put everything in memory (لماذا لا نضع كل شيء في الذاكرة)

الذاكرة الرئيسية سريعة، لكنها محدودة السعة وتفقد محتواها عند انقطاع الطاقة. أي أننا نقايض السعة والدوام بالسرعة. ولهذا لا تحلّ محلّ القرص: فالقرص أبطأ لكنه أكبر ويحفظ البيانات.

ولأن الأدوات التي تحفظ في الذاكرة تفقد محتواها عند التوقّف، فهي نفسها مسؤولة عن بناء نوع من الدوام على القرص، فتحمّل ما حفظته عند الإقلاع ثم تخدم من الذاكرة. والوصول والقراءة والكتابة كلها في الذاكرة، ولهذا تكون سريعة.

## Two strategies for handling memory (استراتيجيتان للتعامل مع الذاكرة)

الأولى القراءة الكسولة: لا تُحضّر شيئًا مقدّمًا. حين يطلب عميل موردًا، يفحص الخادم ذاكرته المؤقتة، فإن وجد المورد أعاده، وإن غاب جلبه من المصدر الأصلي، ثم حفظه وأعاد الجواب. والمرة التالية تُخدَم من الذاكرة مباشرة.

```js
async function getProduct(id) {
  const key = `product:${id}`;
  const cached = await cache.get(key);
  if (cached) return JSON.parse(cached);           // إصابة في الذاكرة
  const product = await db.products.findById(id);  // غياب: نقرأ من المصدر
  await cache.set(key, JSON.stringify(product), { EX: 3600 });
  return product;
}
```

الثانية الكتابة المتزامنة: كل تغيير يُكتب في المصدر وفي الذاكرة المؤقتة داخل الطلب نفسه. تكلفتها أن كل عملية كتابة تدفع الثمن مرتين، وميزتها أن الذاكرة لا تُخدّم بيانات قديمة أبدًا.

```js
async function updateProduct(id, patch) {
  const product = await db.products.update(id, patch);
  await cache.set(`product:${id}`, JSON.stringify(product), { EX: 3600 });
  return product;
}
```

## Eviction: who leaves when memory fills up (الإخلاء: من يخرج حين تمتلئ الذاكرة)

الذاكرة المؤقتة جزء لا كل، ولها سقف. وعند بلوغ السقف لا بدّ من إخراج شيء ليدخل الجديد، وهذا قرار تختاره أنت:

- بلا إخلاء: لا سياسة، فيرفض المخزن الإضافة عند الامتلاء ويعيد خطأً.
- الأقل استخدامًا حديثًا: يخرج المفتاح الأقدم في آخر وصول.
- الأقل استخدامًا تكرارًا: يخرج المفتاح الأقل عددًا في الوصول، ولو كان قريب العهد.
- المهلة الزمنية: يخرج المفتاح الأقرب إلى انتهاء صلاحيته.

![رسم المؤلف على السبورة يوضح أن الإخلاء هو باب خروج البيانات القديمة عند امتلاء الذاكرة](/images/backend-first-principles/caching--invalidation-and-tradeoffs--eviction.jpg)

```text
maxmemory 256mb
maxmemory-policy allkeys-lru
```

والفرق بين السياستين الوسطيين دقيق: الأولى تسأل «متى رآه أحد آخر مرة؟» والثانية تسأل «كم مرة رآه الناس؟». فمفتاح يُقرأ ألف مرة في الصباح ثم لا يُقرأ قد يخرج في الأولى ويبقى في الثانية.

## Expiry is a business decision, not only a technical one (الصلاحية قرار تجاري لا تقني فقط)

مدة الصلاحية تحدّد مقدار ما تقبل به من قِدَم البيانات. مدة قصيرة تعني بيانات أحدث وحملًا أكبر على المصدر، ومدة طويلة تعني حملًا أقل وخطر تقديم شيء تغيّر. والاختيار يعتمد على سرعة تغيّر البيانات في واقعك، لا على رقم يُنسخ من درس.

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=estH64OkwxU&t=2280s)
- [توثيق Redis](https://redis.io/docs/latest/)
- [سياسات الإخلاء في Redis](https://redis.io/docs/latest/develop/reference/eviction/)
- [التخزين المؤقت في HTTP من توثيق MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching)
