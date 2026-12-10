---
title: "Alternatives to Using Test Doubles (بدائل استخدام بدائل الاختبار)"
lang: ar
source: "https://stevekinney.com/courses/testing/alternatives-to-using-test-doubles"
---

ضع قبعة الخيال لثانية: أنت تكتب اختبارًا، و*يمكنك* محاكاة شيء ما، لكنه يبدو… خطأ.

[بدائل الاختبار (Test Doubles)](https://stevekinney.com/courses/testing/test-doubles) — تلك [البدائل (stubs)](https://stevekinney.com/courses/testing/stubs) و[البدائل المحاكاة (mocks)](https://stevekinney.com/courses/testing/mocks) و[الجواسيس (spies)](https://stevekinney.com/courses/testing/spies) المفيدة — قد تكون مفيدة جدًا، لكنها ليست الخيار الأفضل دائمًا. في الواقع، الإفراط في استخدامها قد يؤدي إلى اختبارات هشة. لنلقِ نظرة على بعض البدائل المتينة لاستخدام بدائل الاختبار، ولنتعلم متى قد لا نحتاج إلى أجراس صندوق محاكاة لامعة.

## Test the Real Thing (اختبر الشيء الحقيقي)

حين يكون ممكنًا، غالبًا ما تكون كتابة الاختبارات باستخدام التنفيذ الفعلي هي الطريق الصحيح. تُبقي هذه المقاربة اختباراتك راسخة في الواقع وأقل عرضة للكسر لأن بعض البدائل المحاكاة تصرفت على نحو لم تتوقعه. فبدلًا من محاولة تظاهر ما سترجعه الدالة، دعها ترجع ما ينبغي أن ترجعه فعلًا.

لننظر إلى مثال.

```javascript
function calculateTotal(cartItems) {
  return cartItems.reduce((total, item) => total + item.price, 0);
}

test('calculates correct total from cart items', () => {
  const items = [
    { name: 'Widget', price: 9.99 },
    { name: 'Gizmo', price: 12.49 },
  ];
  const total = calculateTotal(items);
  expect(total).toBe(22.48);
});
```

هنا، لا حاجة لبديل عن أي شيء، ولا حاجة لأي محاكاة، اختبر الأمر الحقيقي فقط. سلوك الدالة حتمي وبسيط. بوم. انتهى. شُحن.

## Inject Your Dependencies (حقن اعتمادياتك)

لنفترض أن دالتك تستدعي *جزءًا آخر* من شيفرتك. الإغراء هنا هو محاكاة تلك الدالة الأخرى وتجنب الآثار الجانبية الخارجية — لكن أحيانًا، ترك تلك الاعتماديات تفعل فعلها قد يمنحك نتيجة اختبار أفضل.

مثلًا، لنفترض أن لديك دالة `getUserCart` تصل إلى مخزن بيانات محلي وتستدعي `calculateTotal` داخليًا. بدلًا من محاكاة `calculateTotal`، استفد منها! فهي شيفرتك في النهاية، وإن كانت دوالك تعمل معًا بشكل جيد، فقد تعلمت عن نظامك أكثر بكثير مما لو استخدمت محاكاة جزئية.

```javascript
function getUserCart(userId, cartService) {
  const cartItems = cartService.getCartByUserId(userId);
  return calculateTotal(cartItems);
}

test('returns correct total from cart service', () => {
  const cartService = {
    getCartByUserId: (id) => [
      { name: 'Thingamajig', price: 19.99 },
      { name: 'Doodad', price: 5.99 },
    ],
  };

  const total = getUserCart(123, cartService);
  expect(total).toBe(25.98);
});
```

هنا، لا أحاكي `calculateTotal` — أريد أن أرى إن كانت تعمل كجزء من `getUserCart`. حتى مع تحكمي في `cartService` داخل الاختبار، أترك بقية الشيفرة تستخدم تنفيذها. في كثير من الحالات، ترك الاعتماديات الحقيقية تعمل بحرية يمنحك ثقة أكبر بكثير من الاعتماد على البدائل المحاكاة في كل شيء.

## Use Real Objects, Not Mocked Interfaces (استخدم كائنات حقيقية، لا واجهات محاكاة)

عند اختبار دوال ترجع كائنات معقدة، قد يكون مغريًا استبدال الاعتماديات التي نستدعيها ببدائل محاكاة. لكن انتظر! قد يكون الأفضل لك استخدام كائنات حقيقية أو مصانع لإنشاء هذه الأشياء المعقدة، خاصةً إن كانت خفيفة نسبيًا.

لنفترض أن لديك كائن `CartItem` يحمل بيانات وطريقة مرتبطة به.

```javascript
class CartItem {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getPrice() {
    return this.price;
  }
}
```

إن كنت تختبر سلوك `getPrice`، فمن المحتمل ألا تحتاج إلى محاكاته — استخدم الشيء الحقيقي فقط!

```javascript
test('calculates price of cart item correctly', () => {
  const item = new CartItem('Component A', 99.99);
  expect(item.getPrice()).toBe(99.99);
});
```

لا حاجة لمحاكاة ذلك `CartItem`؛ فهو بسيط بما يكفي وأسرع في الاستخدام المباشر.

## Self-Contained Tests (اختبارات مكتفية ذاتيًا)

أحيانًا توجد البدائل المحاكاة لترقيع اختبار مسرّب… لكن لنكن واقعيين — ربما الاختبار ليس محصورًا كما *ينبغي* أن يكون. إن كانت اختباراتك معتمدة على نفسها ومركزة، فلن تحتاج كل سقالات المحاكاة لإمساكها. قبل الوصول إلى محاكاة، اسأل نفسك: *هل ينبغي أن يعرف هذا الاختبار كل جزء آخر من النظام؟* غالبًا الجواب لا، والاختبار الأصغر يعني عدم الحاجة إلى محاكاة.

```javascript
test('correctly sums prices in cart', () => {
  const cart = [{ price: 10 }, { price: 20 }];

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  expect(total).toBe(30);
});
```

هنا، لا أحتاج إلى محاكاة أي شيء — فقط أُعدّ بياناتي، وأنفّذ إجرائي، وأتحقق من النتيجة. (لقد تحققت نيرفانا الاختبار!)

## Let Dumb Functions Do Their Thing (دع الدوال البسيطة تفعل فعلها)

بـ «الدوال البسيطة» أعني الدوال النقية أو الدوال بلا آثار جانبية. هذه أصدقاؤك أثناء الاختبار. تعطيها مدخلات، فتفعل فعلها، وتبصق النتيجة الصحيحة — دون حاجة لمحاكاة سلوكها.

```javascript
function add(a, b) {
  return a + b;
}

test('adds numbers correctly', () => {
  expect(add(2, 3)).toBe(5);
});
```

أعني، هذا أساسي لدرجة *مؤلمة* — لكننا أحيانًا نعقّد الأمور دون داعٍ بمحاكاة دوال لا تحتاج ذلك فعلًا. إن لم يكن هناك شيء آخر، فتذكر: البساطة مَلِك في الاختبارات.

## Final Thoughts (أفكار ختامية)

لا تفهمني خطأ: للمحاكاة *مكانها* (وVitest يجعل محاكاة الأشياء بـ `vi.fn()` سهلة جدًا)، لكنها مشرط لا مطرقة ثقيلة. اسأل نفسك دائمًا إن كان يمكنك اختبار التنفيذ الحقيقي أولًا. *الشيفرة الحقيقية تعني نتائج حقيقية.* إن اخترت هذا الطريق، فستكون اختباراتك أكثر موثوقية، وستقضي وقتًا أقل في القلق على تعقيدات المحاكاة، ويمكنك التركيز بالليزر على كسر شيفرتك بطرق لا يفعلها إلا المستخدمون *الحقيقيون*. أهداف متوائمة، وذهن مرتاح، واختبار نقي.
