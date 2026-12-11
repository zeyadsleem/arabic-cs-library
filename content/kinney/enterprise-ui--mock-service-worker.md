---
title: "Mock Service Worker (Mock Service Worker: طبقة سلوك الشبكة)"
lang: ar
source: "https://stevekinney.com/courses/enterprise-ui/mock-service-worker"
---

Mock Service Worker — ويُختصر عادةً إلى MSW — أسهل ما يُفهم به أنه طبقة سلوك شبكي. فأنت لا تُبدّل `fetch`، ولا تعدّل Axios، ولا تعلّم React Query خادمًا خلفيًا مزيفًا. بل تصف كيف ينبغي أن تتصرّف **network (الشبكة)**، ويواصل التطبيق إجراء طلبات حقيقية. ويعترضها MSW عند الحدّ الذي يلتقي فيه تطبيقك بـ network، لا عند موضع النداء الذي صادف أن أصدر مكتب ما **request (الطلب)** منه.

يعمل MSW في **browser (المتصفح)** وفي Node.js، ويدعم محاكاة HTTP وGraphQL وWebSocket، و[الوثائق الحالية](https://mswjs.io/docs/) تتمحور حول واجهة v2: `http` و`HttpResponse` و`setupWorker` و`setupServer`. وكان MSW 2.0 إعادة الضبط الكبرى للواجهة البرمجية ويشترط Node 18 أو أحدث.

> **تحذير**
>
> ما زال قدر كبير من محتوى MSW القديم ينتشر باستخدام `rest.get()` و`res(ctx.json())`. وإن رأيت ذلك الأسلوب، فأنت تقرأ [مواد من حقبة v1](https://v1.mswjs.io/docs/api/rest). أما MSW الحالي فيستخدم معالجات طلبات `http.*` و`HttpResponse`. فالدروس القديمة تتوالد أسرع من عادات الصيانة الجيدة.

## What MSW is actually doing (ما الذي يفعله MSW فعلًا)

في browser، يسجّل MSW عامل خدمة حقيقيًا ويعترض requests على مستوى network. ولأنه يقف *أسفل* عميل طلباتك، تعمل المحاكاة نفسها سواء استخدم التطبيق `fetch` الأصلي أو Axios أو Apollo أو React Query أو شيئًا آخر تمامًا. و[الوثائق الرسمية](https://mswjs.io/docs/integrations/browser/) تصف ذلك بأنه محايد تجاه العميل—فأنت لا تغيّر شيئًا في شيفرة التطبيق لمجرد محاكاة الواجهة البرمجية.

وفي Node.js لا يوجد عامل خدمة، لذا يستخدم MSW [`setupServer()`](https://mswjs.io/docs/api/setup-server/) من `msw/node` لاعتراض الحركة الصادرة داخل العملية الحالية. ورغم الاسم، فهو لا ينشئ خادم HTTP. فتكامل Node يعمل بزيادة الوحدات الأصلية المُصدِرة للطلبات مثل `http` و`https`، ووُجد كي تعيد استخدام المعالجات نفسها التي كتبتها للمتصفح.

وهذا هو السبب الجوهري في أن MSW يبدو أفضل من تبديل عميل requests في قواعد الشيفرة الأكبر. فتصير المحاكاة مصدر حقيقة مستقلًا لسلوك network يمكن إعادة استخدامه في التطوير المحلي، والتنقيح، واختبارات التكامل، وStorybook، والعروض التوضيحية—بدل إعادة تنفيذه منفصلًا في كل أداة.

## The mental model (النموذج الذهني)

معالجات requests هي عقد واجهتك البرمجية المُحاكاة. و`setupWorker()` و`setupServer()` مهايئات بيئة. والتجاوزات **runtime (وقت التشغيل)** انحرافات لكل اختبار أو لكل جلسة عن العقد الافتراضي. و[وثائق MSW نفسها توصي](https://mswjs.io/docs/) بالتفكير من حيث وصف network مرة واحدة وإعادة استخدام ذلك الوصف في كل مكان.

وللمعالج جزءان. فـ**المُسند** (predicate) يقرّر أي requests تطابق. و**المُحلِّل** (resolver) يقرّر ما يُفعل بـ request المطابق. و[فضاء الأسماء `http`](https://mswjs.io/docs/api/http/) هو نقطة الدخول الرئيسية لعمل على نمط REST، وهو يحاكي توابع HTTP—`get` و`post` و`put` و`delete`:

```typescript
// src/mocks/handlers.ts
import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('https://api.example.com/users/:id', ({ params }) => {
    return HttpResponse.json({
      id: params.id,
      firstName: 'Ada',
      lastName: 'Lovelace',
    });
  }),

  http.post('https://api.example.com/login', async ({ request }) => {
    const body = (await request.clone().json()) as { email?: string };

    if (!body.email) {
      return new HttpResponse('Missing email', { status: 400 });
    }

    return HttpResponse.json({ ok: true });
  }),
];
```

تُقرأ المعالجات كتعريفات مسارات. ومعاملات المسار متاحة كـ`params`. ووسيط `request` هو `Request` عادي من Fetch، فتقرأ JSON والنص وبيانات النماذج والكائنات الثنائية والدفق بالطريقة نفسها التي تقرؤها بها في أي مكان آخر على منصة الويب. وإن كنت تنوي تمرير request عبره أو إعادة تشغيله، فانسخه قبل قراءة جسمه كي لا تستهلك الدفق مرتين.

وللردود، يتيح لك MSW إعادة `Response` عادي من Fetch، لكن الوثائق توصي بـ[`HttpResponse`](https://mswjs.io/docs/api/http-response/) لأنه بديل جاهز بإمكانيات أفضل وميزات شبيهة بالخادم—معالجة كوكيز الاستجابة مثلًا—لا يعرضها `Response` العادي جيدًا في المحاكاة.

## Browser setup (إعداد المتصفح)

لإعداد browser جزء متحرك إضافي ينساه الناس ثم يلومون القمر: سكربت العامل نفسه. فإن كان تطبيقك يستخدم MSW في browser، فعليه استضافة `mockServiceWorker.js` وخدمته. و[أمر الواجهة البرمجية الرسمي](https://mswjs.io/docs/integrations/browser/) ينسخ العامل إلى مجلد أصولك العام:

```bash
npm i -D msw
npx msw init public --save
```

ثم أنشئ نقطة تكامل متصفح بـ`setupWorker()` وابدأها أثناء إقلاع التطبيق:

```typescript
// src/mocks/browser.ts
import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);
```

```typescript
// src/main.ts
import { worker } from './mocks/browser';

await worker.start();
```

و[`worker.start()`](https://mswjs.io/docs/api/setup-worker/start/) غير متزامن لأن عامل الخدمة يجب أن يُسجَّل ويُنشَّط. والوثائق صريحة: انتظره بـ`await` لتجنب حالات التسابق بين إقلاع التطبيق واعتراض requests. وهو يبحث افتراضيًا عن سكربت العامل في `/mockServiceWorker.js`، ويهمّ مسار التسجيل لأن عامل الخدمة لا يستطيع التحكم إلا في الصفحات الواقعة في مستواه وأدناه—ولهذا يكون التسجيل في الجذر هو الخيار الصحيح عادةً.

## Node setup (إعداد Node)

إعداد Node أبسط لأنه لا يوجد ملف عامل. عرّف المعالجات نفسها، وأنشئ تكامل خادم بـ`setupServer()` من `msw/node`، وتمكينه في عملية Node التي تعمل فيها اختباراتك. و[الوثائق توصي](https://mswjs.io/docs/integrations/node/) بذلك في أبكر وقت ممكن كي تتأثر كل requests الصادرة.

```typescript
// src/mocks/node.ts
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);
```

```typescript
// vitest.setup.ts
import { beforeAll, afterEach, afterAll } from 'vitest';
import { server } from './src/mocks/node';

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'error' });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});
```

ودورة الحياة تلك ليست طقسًا اعتباطيًا. فـ[وثائق تكامل Node](https://mswjs.io/docs/integrations/node/) تذكر الخطوات الثلاث الحاسمة: تمكين الاعتراض قبل الاختبارات، وإعادة ضبط تجاوزات runtime بين الاختبارات، واستعادة سلوك requests الأصلي بعد انتهاء المجموعة. و`server.listen()` متزامن—بخلاف `worker.start()`—لأنه لا يوجد عامل متصفح يُسجَّل.

ويمكن مشاركة قائمة المعالجات نفسها بين browser وNode، لكن المشاركة ليست سحرًا. فإن وصل معالج إلى واجهات خاصة بـ browser مثل `location` أو `localStorage`، فلن توجد في Node إلا إن وفرتها بدائل أو اخترت بيئة اختبار توفّرها. أبقِ المعالجات مركّزة على منطق request والاستجابة بدل مهمات بيئية جانبية.

## How request matching works (كيف يعمل مطابقة الطلبات)

إن [مطابقة الطلبات](https://mswjs.io/docs/http/intercepting-requests/) في MSW شبيهة بالمسارات عن قصد. فيمكن أن يكون المُسند عنوانًا نسبيًا، أو عنوانًا مطلقًا، أو تعبيرًا نمطيًا، أو دالة مُسند مخصّصة. وتدعم مُسندات النصوص الرموز البديلة ومعاملات المسارات المسماة مثل `:id`، والمطابقة تعمل بـ`path-to-regexp`—فتشعرها مألوفة إن عملت بـExpress أو أي موجّه خادم آخر.

وتهمّ بعض القواعد عمليًا:

- تُحلّ العناوين النسبية مقابل المستند الحالي في browser، وهو مناسب هناك لكنه دقيق في Node لأن Node لا يملك `location`.
- معاملات الاستعلام *ليست* جزءًا من مُسند المسار. لا تُدرجها. فهي تُجرَّد للمطابقة—واقرأها من عنوان request داخل المُحلِّل بدلًا من ذلك.
- وعندما تحتاج شيئًا أكثر تخصيصًا، يمكن أن يكون المُسند دالة تعيد قيمة منطقية.

وذلك التصميم يدفعك إلى نمذجة الموارد كما تفعل الخوادم، لا كما تفعله الاختبارات غالبًا. فأنت لا تطابق «نداء الجلب من `users.ts`»، بل تطابق `GET /users/:id`. وذلك عقد أصح، ويعمّر أطول من ربط محاكاتك بأي تجريد عميل تعلّق به الفريق في ذلك الربع.

## Handling responses (معالجة الاستجابات)

أكثر ما يفعله المُحلِّل شيوعًا هو إعادة استجابة مُحاكاة. ويعامل MSW تلك الاستجابة ككائن معياري للويب، فتستخدم محاكاتك الأشكال والدلالات نفسها التي تستخدمها شيفرة network الحقيقية. لكن الاستجابات المُحاكاة ليست الخيار الوحيد—فيمكن [تمرير الطلب إلى الشبكة الحقيقية](https://mswjs.io/docs/api/passthrough/)، أو أن يجمع المُحلِّل بيانات حيّة وأخرى مُحاكاة عند الحاجة.

`passthrough()` و`bypass()` هما الواجهتان التي يخلط الناس بينهما. فـ<strong>`passthrough()`</strong> تقول «دع هذا request المعترَض يكمل إلى network الحقيقية كما هو»—وهي لا تنشئ طلبًا إضافيًا. أما **`bypass()`** فتُجري طلبًا *إضافيًا* خارج خوارزمية الاعتراض في MSW، ما يجعلها مفيدة لترقيع الاستجابات عندما تريد جلب الاستجابة الحقيقية ثم تعديلها قبل إعادة نتيجة معزّزة بالمحاكاة.

```typescript
import { http, HttpResponse, passthrough, bypass } from 'msw';

export const handlers = [
  http.get('/feature-flags', ({ request }) => {
    if (request.headers.has('x-use-live-flags')) {
      return passthrough();
    }

    return HttpResponse.json({ checkoutV2: true });
  }),

  http.get('/user', async ({ request }) => {
    const realUser = await fetch(bypass(request)).then((res) => res.json());

    return HttpResponse.json({
      ...realUser,
      role: 'admin',
    });
  }),
];
```

`passthrough()` للواقع الشرطي. و`bypass()` لـ«نادِ الواقع من داخل المحاكاة ورقّع الجواب». والبشر يحبون إعطاء واجهتين متصلتين أسماء شبه متطابقة، فها نحن هنا.

## Runtime overrides (تجاوزات وقت التشغيل)

ينبغي أن تصف قائمة المعالجات الافتراضية المسار السعيد. و[وثائق أفضل الممارسات](https://mswjs.io/docs/best-practices/structuring-handlers/) في MSW توصي بوحدة `handlers` عليا واحدة لذلك السلوك الأساسي، ثم [تجاوزات وقت التشغيل](https://mswjs.io/docs/best-practices/network-behavior-overrides/) للحالات الخاصة—أخطاء 401، وأخطاء 500، والحالات الفارغة، أو حالات حدّية فردية في اختبارات بعينها.

و`.use()` تُقدّم معالجات جديدة فتصبح لها الأولوية على المعالجات الأولية. وهذا ما يجعل تجاوزات كل اختبار تعمل بنظافة. فأنت لا تستبدل الواجهة البرمجية المُحاكاة كاملة—بل تحجب مسارًا واحدًا مؤقتًا. ويدعم MSW أيضًا تجاوزات لمرة واحدة عبر `{ once: true }`، وهي تستنفد نفسها بعد أول تطابق:

```typescript
import { http, HttpResponse } from 'msw';
import { server } from './mocks/node';

server.use(
  http.get('https://api.example.com/users/:id', () => new HttpResponse(null, { status: 500 }), {
    once: true,
  }),
);
```

و[`resetHandlers()`](https://mswjs.io/docs/api/setup-server/reset-handlers/) تزيل تجاوزات runtime وتعيدك إلى مجموعة المعالجات الأولية. وإن مرّرت قائمة معالجات جديدة إلى `resetHandlers()`، فهي تستبدل المجموعة الأولية تمامًا. و`restoreHandlers()` تعيد تسليح معالجات لمرة واحدة مستنفدة كي تطابق مجددًا. وهذه القواعد تستحق التذكّر لأنها الفرق بين اختبارات معزولة وكارثة التلوث بطيئة الحركة المعتادة.

## Testing philosophy (فلسفة الاختبار)

لـ MSW فلسفة اختبار صارمة جدًا، وهي الصحيحة. فـ[الوثائق توصي صراحةً](https://mswjs.io/docs/best-practices/avoid-request-assertions/) بتجنب تأكيدات requests مثل «هل نادينا هذا العنوان»، أو «هل أرسلنا هذا الجسم»، أو «هل عمل المعالج X». فتلك تأكيدات على تفاصيل التنفيذ. إنها تختبر *كيف* كُتبت شيفرتك صدفةً بدل *ما* السلوك المرئي للمستخدم.

والنمط الأفضل: تحقّق من صحة request داخل المعالج ودع التطبيق يتفاعل مع الاستجابة الناتجة. فإن كان طلب تسجيل الدخول يفتقد حقل `email`، يعيد المعالج الخطأ 400. ويؤكّد اختبارك أن الواجهة تعرض خطأً، أو تعطّل الإرسال، أو تعيد المحاولة—أي السلوك الحقيقي المهم. وهذا يبقي عقد network واقعيًا ويجعل requests المعطوبة تفشل بالطريقة نفسها التي ستفشل بها أمام خادم خلفي حقيقي.

وللحركة غير المعالَجة، اضبط `onUnhandledRequest: 'error'` في الاختبارات كي تفشل requests المجهولة بصوت عالٍ بدل أن تنزلق بهدوء إلى network الحقيقية. وللحالات الحدّية التي لا أثر مرئي للمنتج فيها—التحليلات، والمراقبة، والقياس عن بعد الذي لا ينتظر ردًا—استخدم [واجهة أحداث دورة الحياة](https://mswjs.io/docs/runbook/) لمراقبة requests والاستجابات مباشرةً:

```typescript
server.events.on('request:start', ({ request }) => {
  console.log('Outgoing request:', request.method, request.url);
});
```

وواجهة الأحداث تلك هي أيضًا أول ما يوصي به [دليل التنقيح](https://mswjs.io/docs/runbook/) الرسمي عندما يبدو أن MSW لا يعمل. فإن لم يعمل `request:start`، فالمشكلة في الإعداد. وإن كان يعمل *لكن* يطابق المعالج الخطأ، فالمشكلة في وصف شبكتك. وهذا وحده سيوفر عليك كثيرًا من الشتم بلا طائل.

## Beyond REST (ما هو أبعد من REST)

MSW ليس مجرد محاكي مسارات HTTP. فوثائقه الحالية تغطّي [دعم GraphQL](https://mswjs.io/docs/api/graphql/) من الدرجة الأولى عبر فضاء الأسماء `graphql`، الذي يتعامل مع الاستعلامات والتغييرات مباشرةً. (اشتراكات GraphQL غير مدعومة هناك بعد.)

ولدى MSW أيضًا [دعم WebSocket](https://mswjs.io/docs/websocket/) من الدرجة الأولى عبر فضاء الأسماء `ws`. ونموذج WebSocket معياري المنحى أيضًا—فتعمل مع أحداث الاتصال والرسائل وفق نموذج WebSocket من WHATWG، وتستطيع اعتراض أحداث العميل الصادرة وأحداث الخادم الواردة معًا. وهذا يجعل MSW مفيدًا لأبعد من شاشات CRUD، وهو أمر منعش في عالم كل «دليل ويب كامل» فيه يعني سرًا تطبيق مهام مع هوية تجارية.

## Where people get into trouble (أين يقع الناس في المشكلات)

**browser**: أكثر المشكلات شيوعًا أخطاء إعداد مملة. فملف العامل مفقود، أو يُخدم من موضع خاطئ، أو يُسجَّل في نطاق لا يغطّي الصفحة التي تجري requests. وعدم انتظار `worker.start()` ينشئ حالات تسابق تهرب فيها requests المبكرة قبل تفعيل المحاكاة.

**Node**: تفشل المعالجات المشتركة التي تعتمد على عموميات browser، وافتراضات العناوين النسبية لا تنتقل لأن Node بلا موضع مستند، و[صفحة القيود](https://mswjs.io/docs/api/setup-server/) تحذّر من أن requests المُجراة عبر مسارات `net.connect()` أو `net.createConnection()` المباشرة—بما فيها بعض عملاء Undici—غير مرئية لـMSW. فـ«محايد تجاه العميل» صحيح في الحالة العادية، لكن Node ما زال فيه حواف حادّة يفلت عبرها بعض العملاء الأدنى مستوى من الاعتراض.

**Jest**: [الأسئلة الشائعة الرسمية](https://mswjs.io/docs/faq/) تقول إن أخطاءً مثل `Request is not defined` أو `Response is not defined` أو `TextEncoder is not defined` تأتي غالبًا من استبدال `jest-environment-jsdom` لوحدات Node المدمجة ببدائل تكسر التوافق. وتوصي الوثائق بـ`jest-fixed-jsdom` بدلًا منه.

## Structuring an MSW setup (هيكلة إعداد MSW)

أبقِه مملًا عن قصد:

```
src/
  mocks/
    handlers/
      user.ts
      auth.ts
      checkout.ts
      index.ts
    browser.ts
    node.ts
```

ملفات معالجات مجمّعة حسب النطاق، مع `index.ts` يجمعها في تصدير `handlers` واحد. وهذا يطابق [إرشاد](https://mswjs.io/docs/best-practices/structuring-handlers/) MSW بالحفاظ على وصف شبكة أساسي للمسار السعيد وتجميع المعالجات حسب منطقة المنتج بدل إلقاء كل شيء في ملف عملاق واحد. ويبقى `browser.ts` و`node.ts` مهايئَي بيئة رقيقين. وتستخدم الاختبارات تجاوزات runtime بدل تفرّع مجموعة المعالجات الرئيسية.

وبمجرد أن يُرتّب على هذا النحو، يتوقف MSW عن الإحساس بأنه صمغ اختبارات ويبدأ في الإحساس بأنه بنية تحتية—من النوع الممتع فعلًا في صيانته، وهو أمر مريب بلا شك.

---

## TL;DR (الخلاصة السريعة)

### Network-level interception (الاعتراض على مستوى الشبكة)

> يعترض MSW عند حدّ network، لا عند موضع النداء.

- يعمل مع `fetch` وAxios وApollo وReact Query—وكل ما يجري طلبات HTTP.
- **browser:** يعترض عامل الخدمة requests الصادرة. ويتطلب `mockServiceWorker.js` في أصولك العامة.
- **Node:** اعتراض لوحدات أصلية. بلا ملف عامل، وبلا بدائل.
- المعالجات نفسها تعمل في البيئتين. اكتب مرة، واستخدم في الاختبارات وStorybook والتطوير المحلي.

---

### Handler anatomy (تشريح المعالج)

> جزءان: مُسند (أي requests تطابق) ومُحلِّل (ما يُعاد).

```typescript
import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('/api/users/:id', ({ params }) => {
    return HttpResponse.json({ id: params.id, name: 'Ada Lovelace' });
  }),

  http.post('/api/users', async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json(body, { status: 201 });
  }),
];
```

- مطابقة على نمط المسارات بمعاملات مسار ودعم التعبيرات النمطية والرموز البديلة.
- يستقبل المُحلِّلون كائن `request` كاملًا—اقرأ الترويسات والجسم والكوكيز.

---

### Runtime overrides (تجاوزات وقت التشغيل)

> المعالجات الأساسية تحدّد المسار السعيد. وتجاوزات كل اختبار تتولّى الاستثناءات.

```typescript
it('shows an error when the API fails', async () => {
  server.use(
    http.get('/api/users/:id', () => {
      return new HttpResponse(null, { status: 500 });
    }),
  );
  // ...assert the error UI appears
});
```

- `server.use()` تقدّم معالجات لمدة **testing (الاختبار)**.
- `server.resetHandlers()` في `afterEach` تعيد المعالجات الأساسية.
- أضف `{ once: true }` لتجاوزات لمرة واحدة تُزال تلقائيًا.
- تجنّب التأكيد *على أن* طلبًا جرى. أكّد *السلوك المرئي للمستخدم* الناتج عنه.
