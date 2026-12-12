---
title: "Asymmetric Matchers (المطابقات غير المتماثلة)"
lang: ar
source: "https://stevekinney.com/courses/testing/asymmetric-matchers"
---

لماذا تُسمى **asymmetric matchers (المطابقات غير المتماثلة)**؟ لا أعرف. لكن هذه تسمية [توثيق Jest لها](https://jestjs.io/docs/expect#asymmetric-matchers)، لذا سأسميها كذلك. (توثيق Vitest لا يسميها شيئًا بعينه.)

إليك رأيان من آرائي *الكثيرة* الحارة حول الاختبار:

- الاختبارات موجودة فقط لتمنحنا الثقة بأننا نستطيع إجراء تغييرات في قاعدة شيفرتنا — كبيرة أو صغيرة — دون كسر الأشياء عن غير قصد.
- الاختبارات التي تكون أكثر إزعاجًا مما هي مفيدة ستؤدي بك وبفريقك إلى حذفها و/أو التخلي عن الاختبار.

قال وينستون تشرشل إن «الكمال عدو التقدم». وهذا صحيح إلى حد ما في اختباراتنا. اختباراتنا موجودة لتمنحنا الثقة بأننا نستطيع تغيير شيفرتنا. فإذا صارت جامدة جدًا (أو **brittle (هشة)**)، تميل إلى إبطائنا أكثر مما تسرّعنا.

ثانيًا، عندما يفشل اختبار، سيكون من الجميل أن يكون الفشل مركّزًا بالليزر على ما ذهب خطأ. قد يكسر تغيير صغير مجموعة اختبارات كاملة. وقد يكون ذلك عشرات أو حتى مئات الاختبارات. حظًا موفقًا في تتبع الجاني بدقة.

تأمل لحظة صنف `Person` هذا من `examples/characters/person.js`:

```javascript
import { v4 as id } from 'uuid';

export class Person {
  constructor(firstName, lastName) {
    this.id = 'person-' + id();
    this.firstName = firstName;
    this.lastName = lastName;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
}
```

تولّد مكتبة [`uuid`](https://npm.im/uuid) معرّفًا عشوائيًا في كل مرة. صحيح، ثمة طرق للالتفاف على هذا — **mocking (المحاكاة)** وما شابه، وسنتحدث عنها لاحقًا. لكن عمومًا، لا يهمنا المعرّف `id` حقًا.

لنفترض أننا نهتم فقط بأنهم رائعون وأن لديهم اسمًا أول واسمًا أخير من نوع نصي. (أعلم أن لدينا TypeScript، لكنني أحاول توضيح فكرة هنا.)

هذا الاختبار حسن النية سيفشل:

```javascript
it('should create a person with a first name and last name', () => {
  const person = new Person('Grace', 'Hopper');
  expect(person).toEqual({ firstName: 'Grace', lastName: 'Hopper' });
});
```

![يفشل الاختبار بسبب معرّف عشوائي.](/images/kinney/49f19940ace6abae.webp)

لا يهمنا حقًا ما هو `id`، لكن ربما نريد التأكد من وجود `id` وأنه نصي.

```javascript
it('should create a person with a first name and last name', () => {
  const person = new Person('Grace', 'Hopper');
  expect(person).toEqual({
    id: expect.any(String),
    firstName: 'Grace',
    lastName: 'Hopper',
  });
});
```

يمكننا حتى التأكد من أن النص يطابق نمطًا معينًا.

```javascript
it('should create a person with a first name and last name', () => {
  const person = new Person('Grace', 'Hopper');
  expect(person).toEqual({
    id: expect.stringMatching(/^person-/),
    firstName: 'Grace',
    lastName: 'Hopper',
  });
});
```

## Put Another Way (بطريقة أخرى)

تخيّل المطابقات غير المتماثلة كذاك الصديق المرتاح لفكرة «قريب بما يكفي». وعلى خلاف المطابقات العادية (التي تتوقع **exact match (تطابقًا تامًا)**)، تتيح لك المطابقات غير المتماثلة تحديد الأجزاء التي **تهمك** وتجاهل الباقي. إنها أقل صرامة وأكثر تسامحًا — وأحيانًا يكون ذلك بالضبط ما تحتاجه.

إليك الأمر الكبير: المطابقات غير المتماثلة تهتم بجانب واحد فقط من المقارنة. فهي لا تقارن القيمة الفعلية بنتيجة متوقعة محددة؛ بل تقول: «حسنًا، سأتحقق فقط مما إذا كان هذا يستوفي شروطي، ولا يلزم أن يطابق الشيء كله تمامًا».

## Just Match What Matters with `expect.objectContaining` (طابق ما يهم فقط باستخدام `expect.objectContaining`)

لديك كائن ضخم يعيد كل أنواع البيانات الإضافية، لكنك تهتم بخصائص قليلة فقط؟ ممتاز، `objectContaining` صديقك.

```javascript
const strongestAvenger = {
  name: 'Thor Odinson',
  age: 1500,
  weapon: 'Stormbreaker',
  occupation: 'God of Thunder',
};

expect(strongestAvenger).toEqual(
  expect.objectContaining({
    name: 'Thor Odinson',
    weapon: 'Stormbreaker',
  }),
);
```

رغم أن الكائن الأصلي يحوي `age` و`occupation`، فإننا نهتم فقط باسمه وسلاحه المفضل. يتيح لنا استدعاء `objectContaining` أن نكون محددين بشأن الأجزاء المهمة ونتجاهل الباقي (لأنه، بصراحة، كم شخصية نحتاج على الشاشة، أليس كذلك؟).

> **تمرين**
>
> هل يمكنك **refactor (إعادة الهيكلة)** اختبار منشئ الشخص للتأكد فقط من أن لديه الاسم الأول والأخير الصحيحين باستخدام `expect.objectContaining`؟

## Let’s Not Sweat Every Item: `expect.arrayContaining` (لا نقلق على كل عنصر: `expect.arrayContaining`)

فبعد إطلاق ميزة جديدة مباشرة، لا تعيد واجهة API لديك ما توقعته بالضبط. ربما انزلق حقل جديد عشوائيًا إلى الموضع الثاني. حسنًا، `arrayContaining` كأنه يقول: «مرحبًا، لا تقلق، ما دامت أشياؤك المهمة موجودة في مكان ما».

```javascript
const avengers = ['Iron Man', 'Captain America', 'Hulk', 'Black Widow'];

expect(avengers).toEqual(expect.arrayContaining(['Hulk', 'Captain America']));
```

لاحظ أننا لا نطابق التسلسل الدقيق ولا كل منتقم في تلك القائمة. نحن فقط نتأكد من ظهور Cap وHulk في مكان ما. إنه اختبار من نوع «ما داموا مدعوين إلى الحفلة».

## Searching for That Needle in a Hay Stack: `expect.stringMatching` (البحث عن الإبرة في كومة القش: `expect.stringMatching`)

هل صادفت نصًا مثل رسالة خطأ أو بعض مدخلات المستخدم حيث لا تعرف الصياغة الدقيقة، لكنك واثق إلى حد كبير من انتمائه؟ مرحبًا بك في `stringMatching`. باستخدام **regular expressions (التعبيرات النمطية)** (نعم، تلك *الشعوذة* المحبوبة لدى المطورين والمخيفة لدى الصيّانين مستقبلًا)، يمكنك التحقق مما إذا كانت رسالة السجل أو نص المخرجات لديك تستوفي الفحص العام.

```javascript
const logMessage = 'User admin123 successfully logged in at 12:30 AM';

expect(logMessage).toEqual(expect.stringMatching(/admin\d+/));
```

لا يهمنا إن كان `admin123` أو `admin456` أو `adminGoPats`. ما دام `admin` متبوعًا ببعض الأرقام، فلا بأس. مثالي لتلك السجلات غير المتوقعة. التعبيرات النمطية تنقذ الموقف.

## When to Use Asymmetric Matchers (متى تستخدم المطابقات غير المتماثلة)

إذن متى تستخدمها؟ إليك النصيحة الاحترافية: عندما **لا تهم التطابقات التامة**. تريد استخدام المطابقات غير المتماثلة عندما:

- تريد مرونة مع بيانات الاختبار.
- تتعامل مع حقول غير متوقعة قد تتغير رتبتها، أو تحوي قيمًا إضافية، أو محتوى متغيرًا.
- تهتم بجزء محدد فقط من استجابة صاخبة لولا ذلك.

لنكن صادقين، كمطورين، نعيش في عالم تتغير فيه واجهات API، وتلتقط فيه بنى الكائنات حقولًا عشوائية، ولا يبدو أن المصفوفات تستقر على سلوك طويل الأمد. الحفاظ على نجاح اختباراتك دون التضحية بالشمولية هو المفتاح.

## When *Not* to Use Them (متى *لا* تستخدمها)

استخدم المطابقات غير المتماثلة باعتدال. فقد تكون منحدرًا زلقًا. لا تريد أن ينتهي بك الأمر بكل اختبار مرن لدرجة أنه بلا معنى عمليًا. احتفظ بهذه المطابقات للحالات التي لا يقدم فيها التطابق التام قيمة كبيرة ويكتفي بملء اختباراتك بالفوضى.

إن كنت تهتم بكل خاصية وقيمة، فامضِ واستخدم `toEqual` أو `toBe` كمطابق عادي. لكن عندما تكون الحوض كله كريه الرائحة ولا يهمك إلا أن الصنبور يعمل، فـ **المطابقات غير المتماثلة** هي الطريق.

## A More Practical Example (مثال أكثر عملية)

وهذا سحر المطابقات غير المتماثلة. الآن، انطلق واكتب اختبارات تتنفس! أبقِها محددة بشأن ما يهم، لكن ليس لدرجة أن تفشل اختباراتك بسبب ارتداء قلنسوة بلون خاطئ.

هذا كله جيد ومفيد مع أمثلة صغيرة سهلة الفهم، لكن لنلقِ نظرة سريعة على [مثال](https://stevekinney.com/courses/testing/asymmetric-matching-example).
