---
title: "Race conditions survive a single thread (حالة السباق لا تختفي بخيط واحد)"
lang: ar
source: "https://www.youtube.com/watch?v=bs9MEYRTA30&t=4800s"
---

## The counter example (مثال العدّاد)

الخطأ الكلاسيكي: متغيّر يبدأ بصفر، ومهمّتان تزيدانه في الوقت نفسه، فينتهي الناتج إلى واحد بدل اثنين. السبب أن كل مهمّة قرأت الصفر، ثم كتبت واحدًا، فمحا الثاني أثر الأول.

والحدس يقول إن هذا من مشكلات الخيوط المتعدّدة، وإن نموذج الخيط الواحد في مأمن منه. وهذا الحدس خاطئ.

## Because a wait is a hand-off point (لأن الانتظار نقطة تسليم)

في الشيفرة غير المتزامنة، كل موضع انتظار نقطة يمكن أن تنتقل فيها السيطرة إلى مهمّة أخرى. فالمهمّة «أ» تقرأ الرصيد، ثم تنتظر، فتُنفَّذ «ب» من أولها، فتقرأ الرصيد نفسه، ثم يُكمل كلٌّ منهما على أساس قيمة قديمة.

ولهذا تظهر في الرسم عملية سحب مرّتين على رصيد مئة: كل واحدة تتحقّق من أن الرصيد يكفي، ثم تنتظر، ثم تخصم، فينتهي الرصيد سالبًا بمئة. ولا خطأ في السطر الواحد، الخطأ في المسافة بين التحقّق والخصم.

```js
// خطأ: التحقّق والخصم بينهما انتظار
async function withdraw(userId, amount) {
  const wallet = await db.wallets.find(userId);
  if (wallet.balance >= amount) {
    await db.wallets.update(userId, { balance: wallet.balance - amount });
  }
}

// صواب: الشرط والخصم في عملية واحدة داخل قاعدة البيانات
async function withdrawSafe(userId, amount) {
  const res = await db.query(
    'UPDATE wallets SET balance = balance - $1 WHERE user_id = $2 AND balance >= $1',
    [amount, userId]
  );
  if (res.rowCount === 0) throw new Error('insufficient funds');
}
```

## Where to put the protection (أين تضع الحماية)

الحماية تكون حيث تُقرأ القيمة وتُكتب في عملية لا تتجزّأ: شرط داخل جملة التحديث نفسها، أو معاملة تقفل الصفّ حتى تنتهي، أو عملية ذرّية في المخزن. أما القفل في ذاكرة العملية فلا يحمي شيئًا إن كانت عندك نسختان من الخادم.

## Warning signs (علامات تحذير)

ثلاث علامات تكشف هذا النوع قبل أن يظهر في الإنتاج: نمط «تحقّق ثم نفّذ» بينهما انتظار، وقراءة قيمة ثم كتابتها بدل تعديلها في مكانها، وعدّاد في الذاكرة تزيده طلبات متعدّدة. وإن وجدت واحدة منها فاسأل: هل يمكن أن يتسلّل طلب آخر بين السطرين؟

![رسم المؤلف على السبورة يكتب فيه رصيدًا مئة وسحبتين متداخلتين، وينتهي الرصيد سالبًا بمئة](/images/backend-first-principles/concurrency--race-conditions--balance.jpg)

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=bs9MEYRTA30&t=4800s)
- [جولة في تزامن جو](https://go.dev/tour/concurrency/1)
