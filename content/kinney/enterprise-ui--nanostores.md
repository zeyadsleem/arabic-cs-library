---
title: "Nanostores (Nanostores: إدارة حالة محايدة تجاه الأطر)"
lang: ar
source: "https://stevekinney.com/courses/enterprise-ui/nanostores"
---

[Nanostores](https://github.com/nanostores/nanostores) مكتبة إدارة حالة صغيرة إلى حد يكاد لا يكون لها وجود. فالحزمة الأساسية أقل من 1 كيلوبايت. ولا تعتمد على أي إطار، ولا مكوّنات مزوّد، ولا أغلفة سياق، ولا إعداد نمطي. تنشئ مخزنًا، وتقرأ منه، وتكتب فيه، وتشترك في تغييراته. هذا هو نموذج البرمجة كله.

وهذه البساطة هي المقصد كله. في عالم قد تكون فيه واجهتك الأمامية React في موضع، وVue في آخر، ومكوّن ويب خامل في ثالث—أو حيث تحتاج وحدات اتحاد الوحدات البعيدة إلى مشاركة الحالة عبر بناءات منفصلة—فمكتبة حالة *لا يعنيها* إطارك قيّمة فعلًا. وNanostores لا يعنيها. فهي كائنات JavaScript عادية بآلية اشتراك، وكل ما عدا ذلك ربط رقيق يلائم تلك الاشتراكات مع أي إطار تستخدمه.

## The core primitives (العناصر الأساسية)

لدى Nanostores أربعة أنواع مخازن رئيسية. وكل واحد منها حاوية تفاعلية بـ`.get()` و`.set()` (أو `.setKey()`) و`.subscribe()` و`.listen()`. والفروق في ما تحمله وكيف تُشعر المشتركين.

### `atom`

يحمل **الذرّة (atom)** قيمة واحدة. أي قيمة—سلسلة، أو رقمًا، أو قيمة منطقية، أو كائنًا، أو `null`. ونداء `.set()` يستبدل القيمة ويُشعر كل المشتركين.

```typescript
import { atom } from 'nanostores';

const counter = atom(0);

counter.get(); // 0
counter.set(1); // notifies subscribers
counter.get(); // 1
```

والذرّات الخيار الصحيح للحالة البسيطة ذات القيمة الواحدة: كائن مستخدم، أو رمز مصادقة، أو تفضيل سمة، أو علم تحميل. وإن كنت تمتد إلى `useState` في React لكنك تحتاج القيمة مشتركة عبر المكوّنات دون تمرير خصائص أو سياق، فالذرّة هي مكافئ ذلك في Nanostores.

والاشتراك في ذرّة:

```typescript
const unsubscribe = counter.subscribe((value) => {
  console.log('Counter is now:', value);
});

// Later
unsubscribe();
```

وينادي `.subscribe()` النداء الراجع فورًا بالقيمة الحالية، ثم مجددًا عند كل تغيير. أما `.listen()` فمثله لكنه يتخطى النداء الأول—لا يعمل إلا عند التغييرات. وهذا الفرق مهم عندما توصل واجهة تحتاج القيمة الحالية عند التثبّت مقابل تأثيرات جانبية ينبغي أن تعمل عند التحديثات فقط.

### `map`

تحمل **الخريطة (map)** كائنًا بمفتاح وقيمة وتتيح لك تحديث مفاتيح فردية دون استبدال الكائن كامل.

```typescript
import { map } from 'nanostores';

const profile = map({
  name: 'Grace Hopper',
  role: 'admin',
  theme: 'dark',
});

profile.get(); // { name: 'Grace Hopper', role: 'admin', theme: 'dark' }
profile.setKey('theme', 'light'); // notifies subscribers, only 'theme' changed
```

و`.setKey()` هي الجزء المهم. فلو استخدمت ذرّة تحمل كائنًا، فكل `.set()` ستستبدل الكائن كامل وتُشعر المشتركين بغض النظر عن المفتاح الذي تغيّر. أما الخريطة فأذكى—فهي تتبّع التغييرات على مستوى المفتاح وتستطيع إشعار المشتركين بالمفتاح الذي عُدّل. وتستطيع **framework bindings (روابط الأطر)** استخدام ذلك لتجنب إعادات تصيير غير ضرورية.

والخرائط الخيار الصحيح للحالة المُهيكلة بحقول قابلة للتحديث باستقلال: ملفات المستخدمين، وحالة النماذج، وكائنات الإعدادات، وأعلام الميزات.

### `deepMap`

تمتد **الخريطة العميقة (deep map)** على الخريطة بدعم المسارات المتداخلة.

```typescript
import { deepMap } from 'nanostores';

const settings = deepMap({
  notifications: {
    email: true,
    push: false,
  },
  display: {
    fontSize: 14,
  },
});

settings.setKey('notifications.push', true);
settings.get().notifications.push; // true
```

تستخدم الخرائط العميقة مسارات بترميز نقطي للتحديثات المتداخلة. وهي مفيدة للحالة المُهيكلة بعمق حيث تريد تحديث ورقة دون استبدال الشجرة كاملة. ومع ذلك، إن كانت حالتك متداخلة لدرجة تحتاج فيها `deepMap`، ففكّر هل التداخل هو المشكلة الحقيقية. فالذرّات المسطّحة أو الخرائط المتعددة غالبًا أوضح.

### `computed`

**store (المخزن)** **المحسوب (computed)** يستنبط قيمته من مخزن واحد أو أكثر. ويعيد الحساب عندما يتغيّر أي اعتماد.

```typescript
import { atom, computed } from 'nanostores';

const firstName = atom('Grace');
const lastName = atom('Hopper');

const fullName = computed([firstName, lastName], (first, last) => {
  return `${first} ${last}`;
});

fullName.get(); // 'Grace Hopper'

firstName.set('Ada');
fullName.get(); // 'Ada Hopper'
```

stores المحسوبة للقراءة فقط—لا تستطيع نداء `.set()` عليها. وهي تتحدّث تلقائيًا عندما تتغيّر مدخلاتها. وهذا مكافئ Nanostores للحالة المستنبطة، أو المحدّدات، أو الحسابات المخزّنة مؤقتًا في مكتبات أخرى.

ويمكنك الاعتماد على أي تركيب من الذرّات والخرائط وـ stores المحسوبة الأخرى. ويُحلّ رسم الاعتمادات بكسل—فـ store المحسوب لا يعيد الحساب إلا عندما يكون أحدهم مشتركًا فيه فعليًا. وإن لم يكن أحد يستمع، يتخطى العمل.

## How stores work under the hood (كيف تعمل المخازن في الداخل)

الذرّة بنية بيانات صغيرة بشكل ملحوظ. وإن أزلت معالجة الحالات الحدّية وخُطّافات **lifecycle (دورة الحياة)**، فالتمثيل كله قيمة، و`Set` من دوال الاستماع، وبضعة توابع تقرأ وتكتب وتُشعر. شيء مثل هذا تقريبًا:

```typescript
function atom(initialValue) {
  let value = initialValue;
  const listeners = new Set();

  return {
    get() {
      return value;
    },
    set(newValue) {
      value = newValue;
      for (const fn of listeners) fn(value);
    },
    subscribe(fn) {
      listeners.add(fn);
      fn(value); // call immediately with current value
      return () => listeners.delete(fn);
    },
    listen(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
```

هذه هي الفكرة كلها. فـ`.set()` تستبدل القيمة وتمرّ على مجموعة المستمعين. و`.subscribe()` تضيف نداءً راجعًا وتناديه فورًا بالقيمة الحالية وتعيد دالة تزيله. و`.listen()` مطابقة لكنها تتخطى النداء الأولي. ويضيف تمثيل Nanostores الحقيقي خُطّافات دورة حياة وتجميعًا وبعض فحوص الأمان، لكن الشكل أعلاه هو الآلة الجوهرية التي تعمل بها.

وـ stores المحسوبة ذرّات تشترك في مخازن أخرى. وعندما تعمل أي تبعية، يعيد store المحسوب حساب قيمته—وإن تغيّرت فعلًا—يُشعر مشتركيه.

```typescript
function computed(dependencies, derive) {
  const store = atom(derive(...dependencies.map((d) => d.get())));

  for (const dep of dependencies) {
    dep.listen(() => {
      store.set(derive(...dependencies.map((d) => d.get())));
    });
  }

  return { get: store.get, subscribe: store.subscribe, listen: store.listen };
}
```

والتمثيل الحقيقي أكسل من هذا—فـ store المحسوب لا يشترك في تبعياته إلا عندما يشترك أحدهم في *ه*. وإن لم يكن أحد يستمع إلى store المحسوب، فلا توجد اشتراكات التبعيات، ولا يحدث أي إعادة حساب. وهذا التقييم الكسول هو ما يجعل تعريف كثير من stores المحسوبة آمنًا دون القلق من عمل مهدور.

وتستخدم الخرائط مجموعة المستمعين نفسها، لكن `.setKey()` تضمّ معلومات عن *أي* مفتاح تغيّر عند إشعار المشتركين. وهذا ما يتيح لـ framework bindings مثل `@nanostores/react` تخطي إعادات **re-renders (إعادات تصيير)** للمكوّنات التي تعتمد على مفتاح واحد فقط في خريطة. أما ذرّة تحمل كائنًا فستعمل عند كل `.set()` بغض النظر عما تغيّر—والخريطة أذكى لأنها تمنح المشتركين معلومات تكفي ليقرّروا هل يهمّهم الأمر.

كما أن عدد المشتركين هو ما يقود نموذج lifecycle في القسم التالي. فعندما تنتقل مجموعة المستمعين من فارغة إلى غير فارغة، يعمل `onMount`. وعندما يلغي آخر مستمع اشتراكه وتفرغ المجموعة مجددًا، تعمل دالة التنظيف. ونظام lifecycle كله ليس إلا عدّادًا على `Set`.

والآن بعد أن رأيت أن الآلة ليست إلا نداءات راجعة في مجموعة، تبدأ framework bindings في الظهور ببساطة تافهة تقريبًا—لأنها كذلك.

## Framework bindings (روابط الأطر)

Nanostores نفسها JavaScript خالص. وـ framework bindings حزم منفصلة تحوّل اشتراكات stores إلى حالة تفاعلية معتادة في كل إطار.

### React

```typescript
import { useStore } from '@nanostores/react';
import { counter } from './stores';

function Counter() {
  const count = useStore(counter);
  return <button onClick={() => counter.set(count + 1)}>{count}</button>;
}
```

يشترك `useStore` في store عند التثبّت، ويلغي الاشتراك عند الفصل، ويعيد تصيير المكوّن عند كل تغيير. ويعيد القيمة الحالية. هذا كل شيء—بلا مزوّد، وبلا سياق، وبلا `useSelector`. فـ store يُستورد مباشرةً، والخُطّاف يتولّى دورة حياة الاشتراك.

### Vue

```typescript
import { useStore } from '@nanostores/vue';
import { counter } from './stores';

const count = useStore(counter);
```

النمط نفسه، وإطار مختلف. يعيد `useStore` مرجع `ref` في Vue يتتبّع قيمة store.

### Svelte

Svelte أسهل الحالات لأن صيغة `$` التفاعلية فيه تعمل مع أي كائن له تابع `.subscribe()`—وهو ما توفّره Nanostores أصلًا. فلا حاجة إلى حزمة ربط.

```svelte
<script>
  import { counter } from './stores';
</script>

<button on:click={() => counter.set($counter + 1)}>
  {$counter}
</button>
```

تصيغة `$counter` تشترك تلقائيًا وتلغي الاشتراك تلقائيًا. وقد صُمّمت Nanostores مع مراعاة هذا التوافق—فعقد `.subscribe()` يطابق عقد store في Svelte تمامًا.

### Angular

```typescript
import { NanostoresService } from '@nicobachner/nanostores-angular';
import { counter } from './stores';

@Component({
  template: `<button (click)="increment()">{{ count$ | async }}</button>`,
})
export class CounterComponent {
  count$ = this.nanostores.useStore(counter);
  constructor(private nanostores: NanostoresService) {}

  increment() {
    counter.set(counter.get() + 1);
  }
}
```

يعيد ربط Angular مرصدًا (Observable)، ما يعني أنه يعمل مع أنبوب `async` وكشف التغييرات في Angular. والربط الذي يصونه المجتمع أقل رسمية من ربطَي React وVue، لكن النمط واحد.

### Vanilla JavaScript (JavaScript الخامل)

لا حاجة إلى ربط. اشترك مباشرةً فقط.

```typescript
import { counter } from './stores';

const display = document.getElementById('count');

counter.subscribe((value) => {
  display.textContent = String(value);
});
```

وهذا مفيد لمكوّنات الويب، أو شيفرة jQuery القديمة، أو أي سياق لا يوجد فيه ربط إطار. فـ store لا يعرف ولا يهمّه من يستهلكه.

## Why framework-agnostic matters (لماذا يهمّ الحياد تجاه الأطر)

معظم مكتبات الحالة مرتبطة بإطار. فـRedux يفترض React (أو على الأقل نموذج اشتراك شبيهًا بـReact). وPinia يفترض Vue. ومخازن Svelte تفترض صيغة `$` في Svelte. وهذا جيد عندما يكون تطبيقك كله إطارًا واحدًا، لكنه يصير مشكلة حقيقية في ثلاث حالات.

**واجهات أمامية دقيقة بأطر مختلطة.** إن كان الهيكل المضيف React وإحدى الوحدات البعيدة Vue، فأي مكتبة حالة خاصة بـReact لا نفع لها في التواصل عبر الحدود. أما Nanostores فتعمل في الاثنين لأن جوهرها JavaScript خالص وكل جانب يستخدم ربط إطاره.

**الترحيلات التدريجية.** إن كنت تُخنق تطبيقًا قديمًا من إطار إلى آخر، فالحالة المشتركة بين الشيفرة القديمة والجديدة مشكلة حقيقية. ويتيح مخزن محايد تجاه الأطر للجانبين قراءة الحالة نفسها والكتابة فيها أثناء الترحيل، دون صيانة نظامَي حالة متوازيين.

**مكوّنات الويب والعناصر المخصّصة.** لا إطار لمكوّنات الويب. إنها مجرد أصناف تمتد `HTMLElement`. وـ store المحايد تجاه الأطر هو خيار إدارة الحالة الوحيد الذي يعمل داخل مكوّن ويب *و* في مكوّنات الأطر التي تستهلكه.

وNanostores ليست الخيار المحايد الوحيد تجاه الأطر—فيمكنك استخدام `EventTarget` عادي، أو `BehaviorSubject` من RxJS، أو حتى كائن JavaScript مشترك باشتراكات يدوية. لكن Nanostores تمنحك واجهة برمجية نظيفة، ومخازن محسوبة، وتتبّع تغييرات على مستوى المفتاح، وروابط أطر مصانة في حزمة صغيرة تكاد لا تُسجَّل في حزمتك.

## Lifecycle and memory (دورة الحياة والذاكرة)

لدى Nanostores مفهوم يسمى **أحداث lifecycle** يتحكم في متى تبدأ stores عملًا مكلفًا ومتى تتوقف. فالنداء الراجع `onMount` في store يعمل عند ظهور أول مشترك، وتعمل دالة التنظيف عند اختفاء آخر مشترك.

```typescript
import { atom, onMount } from 'nanostores';

const currentTime = atom<string>('');

onMount(currentTime, () => {
  const interval = setInterval(() => {
    currentTime.set(new Date().toISOString());
  }, 1000);

  return () => clearInterval(interval);
});
```

فالمؤقّت لا يعمل إلا عندما يكون هناك مشترك فعلي في `currentTime`. وإن فُصل كل مكوّن يستخدمه، يتوقف المؤقّت. وعند ظهور مشترك جديد، يبدأ مجددًا. وهذا مكافئ Nanostores للتهيئة الكسولة—فالتأثيرات الجانبية المكلفة في store لا تعمل إلا عندما يستمع أحد.

ونموذج lifecycle هذا مفيد خصوصًا للمخازن التي تجلب بيانات، أو تفتح اتصالات WebSocket، أو تُعدّ استطلاعًا دوريًا. فيبدأ العمل عند أول اشتراك ويُنظّف عند آخر إلغاء اشتراك، ما يمنع تسريبات الموارد دون الحاجة إلى إدارة دورة حياة يدوية.

## Nanostores in a federation context (Nanostores في سياق الاتحاد) {#nanostores-in-a-federation-context}

هنا تكسب Nanostores مكانها في دورة واجهات المؤسسات. ففي [تمرين التركيب وقت التشغيل](https://stevekinney.com/courses/enterprise-ui/runtime-composition-exercise)، استخدمنا Nanostores لحلّ مشكلة لم يستطع سياق React حلها: مشاركة حالة المصادقة بين هيكل مضيف ووحدة بعيدة اتحادية.

وسبب نجاح ذلك أن مخازن Nanostores كائنات JavaScript عادية. فالذرّة التي تنشئها `atom(initialValue)` ليست إلا كائنًا بـ`.get()` و`.set()` و`.subscribe()`. ولا تعتمد على مُوفِّق React، ولا نظام تفاعل Vue، ولا أي دواخل إطار. وإن كان لجزأين من الشيفرة—مهما كانت طريقة بنائهما أو حزمهما—مرجع إلى كائن الذرّة نفسه، فبوسعهما قراءة الحالة المشتركة والكتابة فيها عبره.

والاستدراك في كلمة «نفسه». ففي إعداد اتحاد الوحدات، تعني «نفسه» أن الوحدة التي تنشئ الذرّة يجب أن تكون اعتمادًا مشتركًا من نوع النسخة الوحيدة. فإن كانت `@pulse/shared` هي التي تنشئ الذرّة وكان المضيف والوحدة البعيدة يستوردن من `@pulse/shared`، فعلى وقت تشغيل **federation (الاتحاد)** أن يضمن حصول الجانبين على *نسخة الوحدة نفسها*. وهذا ما يفعله `singleton: true` في إعداد `shared`. وبدونه، يقيّم كل جانب الوحدة باستقلال، وينشئ ذرّته الخاصة، فتصير الذرّتان كائنين غير مرتبطين صادف أن لهما القيمة الأولية نفسها.

```typescript
// shared/src/auth-store.ts
import { atom } from 'nanostores';

export const authStore = atom({
  user: null,
  isAuthenticated: false,
  token: null,
});
```

```typescript
// host writes
import { authStore } from '@pulse/shared';
authStore.set({ user: data, isAuthenticated: true, token: 'jwt-...' });

// remote reads
import { useStore } from '@nanostores/react';
import { authStore } from '@pulse/shared';

const auth = useStore(authStore);
```

وكذلك تحتاج `nanostores` و`@nanostores/react` كلتاهما إلى أن تكونا نسختين وحيدتين. فإن تكرّرت مكتبة stores نفسها، كانت آلية الاشتراك في نسخة غير مرئية للأخرى. فالحزم الثلاث—الحزمة المشتركة، وNanostores، وربط الإطار—تكوّن سلسلة نسخ وحيدة. واكسر أي حلقة فتتوقف الحالة عن التدفق، بصمت.

وبالنسبة إلى التواصل عبر الحدود غير المعتمد على وحدات مشتركة من نوع النسخة الوحيدة، فـ[`BroadcastChannel`](https://stevekinney.com/courses/enterprise-ui/broadcast-channel) هو البديل. فهو يقايض القراءات المتزامنة والاشتراكات التفاعلية بمراسلة محدودة النطاق بالمصدر تعمل بغض النظر عن طريقة حزم الوحدات. وتستخدم فرق كثيرة الاثنين: Nanostores للتفاعل داخل الصفحة، و`BroadcastChannel` للمزامنة بين التبويبات.

## Nanostores versus the alternatives (Nanostores مقابل البدائل)

| البديل | الاقتران بإطار | حجم الحزمة | الاستخدام عبر الحدود | المقايضة الجوهرية |
| --- | --- | --- | --- | --- |
| Nanostores | لا شيء | نحو 1 كيلوبايت | ممتاز | بلا وسيط، ولا أدوات تطوير، ولا أنماط صارمة |
| Redux / Zustand | React أولًا | متوسط–كبير | ضعيف | نظام بيئي غني لكنه مقفل على الإطار |
| Jotai / Recoil | React فقط | صغير–متوسط | ضعيف | تكامل مع Suspense لكن بلا استخدام عبر الأطر |
| `BehaviorSubject` من RxJS | لا شيء | كبير (RxJS) | جيد | صندوق أدوات تفاعلي كامل لكنه ثقيل لحالة بسيطة |
| `EventTarget` عادي | لا شيء | صفر | جيد | بلا مخازن محسوبة، وبلا روابط أطر، واصنعه بنفسك |

**مقابل Redux/Zustand**: كلاهما React أولًا. فلRedux وسيط وتنقيح سفر عبر الزمن ونظام بيئي ضخم. وZustand أصغر وأبسط لكنه خاص بـReact. أما Nanostores فصغيرهما كثيرًا ويعمل عبر الأطر، لكنه لا يملك وسيطًا ولا أدوات تطوير ولا الأنماط الصارمة (إجراءات، ومخفّضات، وشرائح) التي يوفّرها Redux. فإن احتجت تلك الأنماط، فNanostores ليس بديلًا. وإن احتجت قابلية النقل عبر الأطر، فلا يستطيع Redux وZustand توفيرها.

**مقابل Jotai/Recoil**: ذرّات Jotai متشابهة مفهوميًا مع ذرّات Nanostores، لكن Jotai مندمج بعمق مع ميزات React المتزامنة وSuspense. أما ذرّات Nanostores فأبسط—بلا سلوك خاص بـReact، وبلا تكامل مع Suspense، وبلا مزوّد مطلوب. وJotai الخيار الأفضل للحالة المستنبطة المعقّدة الخاصة بـReact. وNanostores الخيار الأفضل عندما قد لا يكون المستهلك React.

**مقابل `BehaviorSubject` من RxJS**: `BehaviorSubject` مشابه وظيفيًا لذرّة Nanostores—فهو يحمل قيمة حالية ويُشعر المشتركين عند التغيير. ويمنحك RxJS معاملات (operators) وخطوط أنابيب وصندوق أدوات البرمجة التفاعلية كاملًا. أما Nanostores فيمنحك واجهة برمجية أبسط بكثير بحزمة أصغر بكثير. وإن كنت تستخدم RxJS أصلًا، فيعمل `BehaviorSubject` بشكل جيد كحالة عبر الحدود. وإن لم تكن، فإضافة RxJS لإدارة الحالة وحدها آلة ثقيلة.

**مقابل `EventTarget` العادي**: يمكنك بناء نمط الاشتراك نفسه بـ`new EventTarget()` و`CustomEvent`. وهو يعمل، وبلا أي اعتمادات. والعيب أنك تعيد تنفيذ `.get()` و`.set()` وـ stores المحسوبة وتتبّع التغييرات على مستوى المفتاح وـ framework bindings بنفسك. أما Nanostores فهي نسخة «أحدهم فعل ذلك بشكل صحيح سابقًا».

## When Nanostores is the right call (متى يكون Nanostores الخيار الصحيح)

استخدم Nanostores عندما تحتاج حالة تفاعلية مشتركة عبر حدود الأطر، أو حدود اتحاد الوحدات، أو حدود الترحيل. واستخدمها عندما تكون الحالة أبسط من أن يكون نمط Redux عبئًا عليها. واستخدمها عندما يهمّ حجم الحزمة ولا يمكنك تبرير مكتبة حالة أكبر لقيم مشتركة قليلة.

ولا تستخدم Nanostores عندما تحتاج وسيطًا، أو أدوات تطوير، أو تنقيح سفر عبر الزمن، أو الأنماط البنيوية التي يوفّرها Redux أو Zustand. ولا تستخدمها كبديل كامل عن إدارة الحالة الأصلية في الإطار داخل تطبيق بإطار واحد—فـ`useState` و`useReducer` في React كافيتان تمامًا للحالة المحلية بالمكوّن، وإضافة مكتبة لذلك مجرد إضافة مكتبة.

والمنطقة المثلى هي الحالة المشتركة العابرة للحدود المحايدة تجاه الأطر في معماريات لا تصحّ فيها افتراضات «إطار واحد، وحزمة واحدة، ومساحة ذاكرة واحدة». وهذه بالضبط الحالة التي يُنشئها اتحاد الوحدات—ولهذا تستمر Nanostores في الظهور في أحاديث الواجهات الأمامية الدقيقة.
