---
title: "Server Rendering Across Frameworks (التصيير على الخادم عبر أطر العمل)"
lang: ar
source: "https://stevekinney.com/courses/enterprise-ui/server-rendering-across-frameworks"
---

غطت [المحاضرة السابقة](https://stevekinney.com/courses/enterprise-ui/server-components-and-streaming) إجابة React عن مجموعة أسئلة يجب أن يجيب عنها كل إطار تصيير على **server (الخادم)**. أين يقع حد server/العميل؟ وكيف تنتقل البيانات من server إلى **component (المكوّن)** الذي يحتاجها؟ وكيف يصل HTML إلى المتصفح؟ وكيف تتدفق الطفرات عائدةً؟ وإجابات React — حدود وحدات RSC، ومكوّنات server غير المتزامنة، و`renderToPipeableStream` مع Suspense، ودوال server — مجموعة واحدة متماسكة من المقايضات. لكنها ليست المجموعة الوحيدة.

لكل إطار جادّ آراؤه الخاصة في هذه الأسئلة، والفروق ليست شكلية. فهي تعكس اعتقادات مختلفة فعلًا حول مكان التعقيد، ومدى صراحة الفصل بين server والعميل، وكم ينبغي أن يفعل الإطار نيابةً عنك مقابل كم ينبغي أن يبقى بعيدًا عن طريقك. وإذا كنت تعمل في معمارية مؤسسية قد تستخدم فيها فرق مختلفة مكدّسات مختلفة — أو كنت تقيّم أي مكدّس تعتمده معيارًا — فإن فهم كيف يحل كل إطار هذه المشكلات أنفع من حفظ واجهة برمجة إطار واحد.

## The shared problem set (مجموعة المشكلات المشتركة)

تتكرر أربعة أسئلة بصرف النظر عن إطار العمل:

- **أين يقع حد server/العميل؟** أي شفرة تعمل على server، وأيها تعمل في المتصفح، وكيف يفرض الإطار ذلك الفصل؟
- **كيف تُحمَّل البيانات؟** كيف يحصل component المحتاج للبيانات عليها من server دون رحلة إضافية إلى المتصفح؟
- **كيف يصل HTML؟** هل يرسل server الصفحة كاملة دفعة واحدة، أم يتدفق أجزاءً تدريجيًا كلما أصبحت البيانات متاحة؟
- **كيف تعمل الطفرات؟** عندما يرسل المستخدم نموذجًا أو يُطلق عملية كتابة، كيف يصل ذلك الطلب إلى server، وكيف تُحدَّث الواجهة بعد ذلك؟

إجابات React من المحاضرة السابقة هي النقطة المرجعية. والآن: كيف يتعامل الجميع الآخرون معها.

## Nuxt وVue

نظام التفاعلية في Vue — `ref` و`computed` و`watch` — يعمل بالطريقة نفسها على server وفي المتصفح. وهذا هو الأساس الذي يبني عليه Nuxt. فبينما اخترعت React نموذج حدود وحدات جديدًا لشفرة server، يأخذ Nuxt تفاعلية Vue القائمة ويلفّها باصطلاحات تحدد *متى* تعمل الشفرة على server مقابل المتصفح.

### Data loading (تحميل البيانات)

أساسيات تحميل البيانات في Nuxt هي [`useAsyncData`](https://nuxt.com/docs/getting-started/data-fetching) و`useFetch`. وكلتاهما تعمل على server أثناء **rendering (التصيير)** على server، وتُسلسل النتيجة في كائن حِمل (payload)، وتنقله إلى المتصفح حتى لا يعيد جلب البيانات نفسها أثناء **hydration (الترطيب)**. ويستخدم التسلسل [devalue](https://github.com/Rich-Harris/devalue)، الذي يتعامل مع Dates وMaps وSets ومراجع Vue — لا مع المجموعة الآمنة في JSON فقط.

```typescript
// In a page or component setup
const { data: posts } = await useFetch('/api/posts');
```

`useFetch` غلاف مريح حول `$fetch` (أداة HTTP في Nuxt) يولّد مفتاح ذاكرة مؤقتة من عنوان URL تلقائيًا. أما `useAsyncData` فالنسخة الأكثر مرونة — إذ تقدّم دالة المعالج ومفتاح الذاكرة المؤقتة بنفسك، وهذا مفيد عندما تأتي البيانات من عميل CMS أو استعلام قاعدة بيانات أو أي شيء ليس نداء HTTP مباشرًا.

```typescript
const { data: product } = await useAsyncData(`product-${id}`, () =>
  db.products.findUnique({ where: { id } }),
);
```

آلية الحِمل هي التفصيل المهم. و[توثيقات](https://nuxt.com/docs/getting-started/data-fetching) Nuxt صريحة: إذا أُجري نداء API على server، فتُنقل البيانات إلى المتصفح في الحِمل، ما يتجنب طلبًا مكررًا وعدم تطابق في hydration معًا. ويتلقى المتصفح البيانات المجلوبة سابقًا ولا يعيد تنفيذ الـ composable حتى التنقل التالي.

### The server/client boundary (حد الخادم/العميل)

تعيش شفرة server في Nuxt في مجلد `server/` منفصل يعمل بمحرك [Nitro](https://nuxt.com/docs/getting-started/server)، وهو محرك خادم قائم بذاته. وتعرّف الملفات في `server/api/` و`server/routes/` نقاط نهاية server — ولا تلامس حزمة المتصفح أبدًا. وهذا حد على *مستوى المجلد*، لا على مستوى التوجيه كما في `'use client'` في React.

أما المكوّنات، فلـNuxt [دعم تجريبي](https://nuxt.com/docs/guide/directory-structure/components) للتصيير على server فقط عبر لاحقة `.server.vue`. فـ component المسمّى `MyWidget.server.vue` يُصيَّر على server ولا يُرطَّب في المتصفح — مشابه مفاهيميًا لمكوّنات server في React، لكنه يستخدم نظام تفاعلية Vue بدل مخطط وحدات React. والميزة ما زالت تنضج وليس لها العمق البيئي الذي لـRSC في Next.js.

### Streaming (التدفق)

توفّر Vue 3 واجهات تدفق ([`renderToNodeStream` و`renderToWebStream`](https://vuejs.org/guide/scaling-up/ssr.html)) على مستوى المكتبة، لكن تكامل Nuxt مع rendering التدفقي على server ما زال ينضج. والسلوك الافتراضي في Nuxt 3 و4 هو تخزين الصفحة كاملة على server عبر `renderToString` قبل إرسال الاستجابة. أما التدفق — حيث يبدأ server بإرسال أجزاء HTML قبل حلّ كل البيانات — فمخطّط لدعمه الكامل في Nuxt 5 مع Nitro v3. وهذا يعني أن Nuxt ينتظر حاليًا انتهاء كل نداءات `useAsyncData` و`useFetch` قبل أن يصل أي HTML إلى المتصفح، بخلاف التدفق المدفوع بـSuspense في React أو التدفق القائم على الوعود في SvelteKit المذكور أدناه.

### Mutations (الطفرات)

لا يملك Nuxt أساسًا مدمجًا لإجراءات النماذج أو دوال server مغروسًا في نموذج المكوّنات. فالطفرات تمر عادةً عبر نداءات `$fetch` إلى مسارات API في server، أو عبر `useAsyncData` مع نداء `refresh()` بعد الطفرة. وهناك وحدة مجتمعية (`@hebilicious/form-actions-nuxt`) تضيف إجراءات نماذج على طراز SvelteKit، لكنها ليست جزءًا من الإطار الأساسي. وإذا أردت شيئًا مثل دوال server في React، فستكتب مسارات API وتستدعيها من المتصفح.

## SvelteKit

يتبنّى SvelteKit أكثر نهج مدفوع بالاصطلاحات لحد server/العميل. فبينما تستخدم React توجيهًا (`'use client'`) ويستخدم Nuxt مجلدًا (`server/`)، يستخدم SvelteKit *لواحق ملفات* داخل شجرة التوجيه. فالحد مغروس في نظام الملفات، ما يجعله صعب الخطأ وسهل التبرير.

### Data loading (تحميل البيانات)

آلية تحميل البيانات في SvelteKit هي [دالة `load`](https://svelte.dev/docs/kit/load). ولكل مسار أن يكون فيه ملفان يوفّران البيانات:

- `+page.server.ts` يعمل *حصرًا* على server. ويمكنه الوصول إلى قواعد البيانات وقراءة أسرار البيئة وفعل أي شيء خاص بـ server. ويجب أن تكون قيمته المُرجعة قابلة للتسلسل.
- `+page.ts` يعمل على server *وفي المتصفح* معًا. فعند الطلب الأول يعمل على server أثناء rendering على server. وفي التنقلات اللاحقة يعمل في المتصفح.

```typescript
// +page.server.ts — server only
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const post = await db.posts.find(params.slug);
  return { post };
};
```

ويتلقى component البيانات عبر خاصية `data`، وتتدفق الأنواع تلقائيًا من نوع إرجاع دالة `load`. بلا `useEffect`، وبلا `useAsyncData`، وبلا composable — فالبيانات متاحة عند تصيير component لأن الإطار شغّل المحمّل أولًا.

الفرق الجوهري عن React: لا حاجة إلى توجيه `'use client'` لأن اصطلاح التوجيه يتولى الفصل. فملف `.server.ts` لا يصل أبدًا إلى حزمة المتصفح. وملف `.ts` بلا لاحقة `.server` شفرة شاملة. والحد هو اسم الملف، والمجمّع يفرضه.

### Streaming (التدفق)

يتدفق SvelteKit بإرجاع وعود غير منتظَرة من دوال `load` على server. فتُصيَّر الصفحة بما هو متاح من البيانات، وتملأ الأجزاء اللاحقة الفراغ كلما حُلّت الوعود.

```typescript
// +page.server.ts
export const load: PageServerLoad = async ({ params }) => {
  return {
    post: await getPost(params.slug), // awaited — blocks the shell
    comments: getComments(params.slug), // not awaited — streams later
  };
};
```

ويستخدم component كتلة `{#await}` في Svelte للتعامل مع الوعد المتدفق:

```svelte
<article>{data.post.content}</article>

{#await data.comments}
  <p>Loading comments…</p>
{:then comments}
  <CommentList {comments} />
{/await}
```

هذا مشابه مفاهيميًا للتدفق المدفوع بـSuspense في React، لكن الآلية مختلفة. ففي React، *تُعلَّق* شجرة المكوّنات عند لقاء وعد غير محلول، ويتدفق الإطار البديل ثم المحتوى المحلول لاحقًا. أما في SvelteKit، فتتحكم دالة `load` صراحةً في ما يُنتظر (وبالتالي يعيق الهيكل) مقابل ما هو وعد (وبالتالي يتدفق). فالتحكم يعيش في طبقة البيانات، لا في شجرة المكوّنات.

وتذكر [توثيقات](https://svelte.dev/docs/kit/load) SvelteKit تحفّظين: التدفق يتطلب JavaScript في المتصفح، ولا يمكن تغيير ترويسات الاستجابة ورموز الحالة بعد بدء التدفق.

### Mutations (الطفرات)

لدى SvelteKit [إجراءات نماذج](https://svelte.dev/docs/kit/form-actions) — دوال على server تتولى إرسال النماذج مع تعزيز تدريجي مدمج.

```typescript
// +page.server.ts
import type { Actions } from './$types';

export const actions: Actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const title = data.get('title');
    await db.posts.create({ title });
    return { success: true };
  },
};
```

```svelte
<form method="POST">
  <input name="title" />
  <button>Create</button>
</form>
```

يعمل هذا النموذج بلا JavaScript. فيُرسل المتصفح طلب POST معياريًا، ويشغّل server الإجراء، وتُعيد الصفحة التحميل بالنتيجة. ومع توجيه `use:enhance` في SvelteKit، يُرسل النموذج نفسه عبر fetch بدل ذلك، ويحدّث الصفحة دون إعادة تحميل كاملة، ويتعامل مع إعادات التوجيه والأخطاء — كل ذلك دون تغيير شفرة server.

إجراءات النماذج محدودة النطاق بالمسار — فهي تعيش في `+page.server.ts` إلى جانب دالة `load`. وهذا مختلف عن دوال server في React، التي يمكن استيرادها من أي وحدة عميل. ونموذج SvelteKit أكثر تقييدًا لكنه أكثر قابلية للتوقع: فكل إجراء ينتمي إلى مسار، وبيانات كل مسار وطفراته تعيش في الملف نفسه.

### Page options (خيارات الصفحة)

يوفّر SvelteKit [تحكمًا في التصيير لكل مسار](https://svelte.dev/docs/kit/page-options) عبر ثوابت مُصدَّرة: `ssr` (هل تُصيَّر على server)، و`csr` (هل تُرطَّب)، و`prerender` (هل تُولَّد HTML ساكن وقت البناء). وضبط `csr = false` يزيل كل JavaScript من الصفحة — مفيد للمحتوى الساكن تمامًا. وتتتالى هذه الخيارات عبر التخطيطات، فيمكنك ضبط الافتراضيات على مستوى التخطيط وتجاوزها لكل صفحة.

## Astro

تغطي [محاضرة معمارية الجزر](https://stevekinney.com/courses/enterprise-ui/island-architecture) أصلًا نموذج hydration في Astro — كيف تكون مكوّنات `.astro` خاصة بـ server افتراضيًا، وكيف تُدخل توجيهات `client:` مكوّنات محددة في التفاعلية بالمتصفح، وكيف تؤجّل جزر server المحتوى المخصّص. ويركّز هذا القسم على ما لم تغطّه تلك المحاضرة: كيف يتعامل Astro مع تحميل البيانات والطفرات وخط أنابيب rendering على server.

### The boundary (الحد)

حد server/العميل في Astro هو الأبسط بين كل الأطر هنا. فمكوّن `.astro` *دائمًا* خاص بـ server. يُصيَّر إلى HTML على server، ولا يرسل JavaScript، ولا يُرطَّب أبدًا. ومكوّن React أو Vue أو Svelte مضمَّن في صفحة Astro مع توجيه `client:*` *دائمًا* يُرطَّب في المتصفح. ولا يوجد مكوّن مختلط التنفيذ ولا توجيه لتعليم شفرة server — فملفات `.astro` *هي* شفرة server.

هذه المباشرة هي المقصد. فلا تحتاج إلى التفكير في مخططات الوحدات أو حدود التسلسل لأن نوع الملف يخبرك بكل شيء. فإذا كنت تكتب `.astro` فأنت على server. وإذا كنت تضمّن مكوّن إطار عمل، فأنت تختار استراتيجية ترطيبه صراحةً.

### Data loading (تحميل البيانات)

تحمّل مكوّنات Astro البيانات مباشرةً في كتلة المقدمة (frontmatter) الخاصة بها. وللمواقع المدفوعة بالمحتوى، توفّر مجموعات محتوى Astro [`getCollection()`](https://docs.astro.build/en/guides/content-collections/) و`getEntry()` للوصول الآمن أنواعيًا إلى المحتوى المنظم:

```astro
---
import { getCollection } from 'astro:content';
const posts = await getCollection('blog', ({ data }) => !data.draft);
---

<ul>
  {posts.map(post => <li><a href={`/blog/${post.id}`}>{post.data.title}</a></li>)}
</ul>
```

أما البيانات غير المحتوائية، فتستخدم `fetch` أو تستعلم قاعدة بيانات مباشرةً في المقدمة. ولا يوجد تجريد دالة `load` — فالمقدمة *هي* شفرة server.

### Mutations (الطفرات)

إجراءات Astro، [المستقرة منذ Astro 4.15](https://docs.astro.build/en/guides/actions/)، دوال خادم آمنة أنواعيًا تعرّفها في `src/actions/index.ts`:

```typescript
import { defineAction } from 'astro:actions';
import { z } from 'astro/zod';

export const server = {
  addComment: defineAction({
    accept: 'form',
    input: z.object({
      postId: z.string(),
      body: z.string().min(1),
    }),
    handler: async (input) => {
      await db.comments.create(input);
      return { success: true };
    },
  }),
};
```

تستخدم الإجراءات Zod للتحقق من المدخلات، وتُرجع نتائج بأنواع محددة، وتعمل مع نداءات JSON وإرسال نماذج HTML معًا. فمن مكوّن عميل، تستدعي `actions.addComment({ postId, body })` وتحصل على نتيجة `{ data, error }` محددة النوع. ومن نموذج، تمرّر الإجراء كخاصية `action` في النموذج وتحصل على التعزيز التدريجي مجانًا.

الإجراءات أقرب إلى دوال server في React من أي شيء آخر في هذه القائمة. والفرق الرئيسي أنها تُعرَّف في ملف مركزي لا مضمّنة في المكوّنات، وأنها تستخدم مخططات Zod بدل الاعتماد على TypeScript وحده لأمان المدخلات.

### Server islands (جزر الخادم)

تمدّ [جزر الخادم](https://docs.astro.build/en/guides/server-islands/) النموذج بتأجيل الشذرات البطيئة أو المخصّصة المُصيَّرة على server خارج تصيير الصفحة الرئيسية. فـ component الموسوم بـ`server:defer` يُصيَّر بمعزل عن الصفحة، ويُعرض محتوى بديل حتى وصول الشذرة المؤجَّلة. ويمكن تخزين الصفحة مؤقتًا بجرأة بينما تُحمَّل الشذرات المخصّصة باستقلال.

## Qwik

يقارب Qwik مشكلة rendering على server من زاوية مختلفة جذريًا عن كل إطار آخر هنا. وقد قدّمت [محاضرة معمارية الجزر](https://stevekinney.com/courses/enterprise-ui/island-architecture) فكرته الجوهرية — **قابلية الاستئناف** — حيث [يُسلسل التطبيق حالة كافية داخل HTML](https://qwik.dev/docs/concepts/resumable/) بحيث يستطيع المتصفح الاستئناف من حيث توقف server دون إعادة تشغيل تهيئة المكوّنات. ويغطي هذا القسم كيف يتعامل Qwik City (إطار Qwik الفوقي) مع تحميل البيانات والطفرات.

### The boundary (الحد)

لا يرسم Qwik حدًا بين server والعميل كما تفعل React أو SvelteKit. بل يستخدم لاحقة `$` لوسم **حدود التسلسل** — نقاط يمكن للإطار عندها تقسيم الشفرة إلى أجزاء قابلة للتحميل الكسول.

```typescript
import { component$ } from '@builder.io/qwik';

export default component$(() => {
  return <button onClick$={() => console.log('clicked')}>Click me</button>;
});
```

تُخبر `component$` و`onClick$` مُحسِّن Qwik باستخراج تلك الدوال إلى أجزاء منفصلة قابلة للاستيراد. فلا يُنزّل الإطار شفرة معالج الحدث حتى يتفاعل المستخدم فعليًا مع العنصر. وهذا ليس «شفرة خادم مقابل شفرة عميل» — بل «شفرة تعمل الآن مقابل شفرة يمكنها الانتظار». فالحد ليس في *أين* تعمل الشفرة بل في *متى* تُحمَّل.

### Data loading (تحميل البيانات)

يستخدم Qwik City [`routeLoader$`](https://qwik.dev/docs/route-loader/) كأساسه في تحميل البيانات. فـ`routeLoader$` يعمل على server، ويسلسل نتيجته داخل HTML، ويتيحها للمكوّن دون جلب من المتصفح:

```typescript
import { routeLoader$ } from '@builder.io/qwik-city';

export const useProduct = routeLoader$(async ({ params }) => {
  return await db.products.find(params.id);
});

export default component$(() => {
  const product = useProduct();
  return <h1>{product.value.name}</h1>;
});
```

تُضمَّن البيانات في HTML كحالة مُسلسَلة، فيحصل عليها component فورًا عند الاستئناف — بلا جلب أثناء hydration، وبلا مؤشر تحميل لبيانات كانت لدى server أصلًا.

### Mutations (الطفرات)

[`routeAction$`](https://qwik.dev/docs/action/) يتولى الطفرات — دوال على server تُستثار بإرسال النماذج، مع تحقق مدمج بـZod:

```typescript
import { routeAction$, zod$, z } from '@builder.io/qwik-city';

export const useAddToCart = routeAction$(
  async (data) => {
    await db.cart.add(data.productId, data.quantity);
    return { success: true };
  },
  zod$({
    productId: z.string(),
    quantity: z.number().min(1),
  }),
);
```

تتكامل الإجراءات مع نماذج HTML لأجل التعزيز التدريجي. والنمط مشابه لإجراءات النماذج في SvelteKit وإجراءات Astro — عرّف دالة خادم، وتحقق من المدخلات، وأرجع نتيجة محددة النوع.

### Streaming (التدفق)

يستخدم Qwik `renderToStream` لتدفق HTML إلى المتصفح. فيمكن للخادم البدء بإرسال المحتوى فورًا، ولأن Qwik يسلسل حالة التطبيق داخل HTML بدل الاعتماد على hydration في المتصفح لإعادة بنائها، يصبح المحتوى المتدفق تفاعليًا بمجرد تحميل أجزاء الشفرة ذات الصلة — وقد لا يحدث ذلك أبدًا إن لم يتفاعل المستخدم مع ذلك الجزء من الصفحة.

## Angular

كانت علاقة Angular بـ rendering على server تاريخيًا أقرب إلى الإضافة الملحقة منها إلى المدمجة. فقد أضاف Angular Universal (الآن [`@angular/ssr`](https://angular.dev/guide/ssr)) قدرة rendering على server، لكن Angular صُمّم إطارًا للمتصفح أولًا. وقد قلّصت الإصدارات الأخيرة تلك الفجوة كثيرًا.

### Hydration (الترطيب)

قدّم Angular 17 [الترطيب غير الإتلافي](https://angular.dev/guide/hydration) — إذ يعيد المتصفح استخدام DOM المُصيَّر على server بدل تصييره من الصفر. فقبل الإصدار 17، كان rendering على server في Angular يصيّر HTML على server، ويرسله إلى المتصفح، ثم *يهدم* الـ DOM كاملًا ويعيد إنشاءه أثناء hydration. وكان hydration غير الإتلافي تحسينًا كبيرًا جاء بـAngular إلى ما كانت React وVue وSvelte تفعله.

وتفعّله في إقلاع التطبيق:

```typescript
import { provideClientHydration } from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [provideClientHydration()],
});
```

### Incremental hydration (الترطيب التدريجي)

أحدث إضافات Angular وأكثرها إثارةً [الترطيب التدريجي](https://angular.dev/guide/incremental-hydration) عبر كتل `@defer`. فكتلة `@defer` تخبر الإطار بإبقاء جزء من الصفحة في حالته المُصيَّرة على server وغير المُرطَّبة حتى يُستثار مُشغّل:

```html
@defer (hydrate on viewport) {
<app-comments [postId]="post.id" />
} @placeholder {
<p>Loading comments…</p>
}
```

والمُشغّلات المتاحة — `idle` و`viewport` و`interaction` و`hover` و`immediate` و`timer` — مشابهة في الجوهر لتوجيهات `client:` في Astro لكنها مدمجة في صياغة قوالب Angular. فالمحتوى المؤجَّل مُصيَّر على server ومرئي فورًا؛ ولا ينتظر المُشغّل إلا JavaScript وعمل hydration. وتُلتقط تفاعلات المستخدم قبل hydration عبر إعادة تشغيل الأحداث وتُعاد بعد اكتمال hydration.

صدر hydration التدريجي في معاينة المطوّرين في Angular 19 وانتقل إلى الاستقرار في Angular 20.

### Data loading (تحميل البيانات)

لا يملك Angular دالة `load` يوفّرها الإطار كما في SvelteKit ولا `routeLoader$` كما في Qwik. فتحميل البيانات يحدث عبر الخدمات ومحلّلات المسارات — أنماط حقن التبعيات المعيارية في Angular. لكن الإطار يوفّر آلية `TransferState` لتفادي الطلبات المكررة أثناء hydration: فـ`HttpClient` يخزّن استجابات GET وHEAD المؤداة أثناء rendering على server ويستخدمها في المتصفح تلقائيًا، فلا يعيد المتصفح جلب بيانات كان server قد جلبها. وتصف [توثيقات الترطيب](https://angular.dev/guide/hydration) ذلك بذاكرة نقل HTTP المؤقتة — وهي مفعّلة افتراضيًا عند استخدام `provideClientHydration()`.

### Mutations (الطفرات)

لا يملك Angular أساسًا مدمجًا لإجراءات النماذج أو دوال server. فالطفرات تمر عبر خدمات تنادي نقاط نهاية HTTP — النمط نفسه الذي استخدمه Angular منذ البداية. وهذا صريح لكنه يعني تحسينًا تلقائيًا أقل وبلا تعزيز تدريجي افتراضيًا. وإذا أردت نموذجًا يعمل بلا JavaScript، فأنت تبنيه بنفسك.

### The tradeoff (المقايضة)

نهج Angular أقل تدخلًا في حدود شفرة server/العميل من أي إطار آخر في هذه القائمة. فلا اصطلاح `.server.ts`، ولا توجيه `'use client'`، ولا علامة تسلسل `$`. والفصل بين server والعميل ضمني — فما تضعه في خدمة يعمل حيث يعمل Angular، وـ rendering على server إعداد نشر لا قرار معماري. وهذا موقف معقول لإطار بتاريخ Angular، لكنه يعني أنك لا تحصل على تقسيم الحزم التلقائي أو إزالة الشفرة الميتة التي توفّرها حدود أكثر تدخلًا.

## How the answers compare (كيف تتقارن الإجابات)

يجيب كل إطار عن الأسئلة الأربعة نفسها. وتكشف الإجابات أولويات مختلفة.

| السؤال | React/Next | SvelteKit | Nuxt/Vue | Astro | Qwik/Qwik City | Angular |
| --- | --- | --- | --- | --- | --- | --- |
| حد server/العميل | توجيه `'use client'` | لاحقة ملف `.server.ts` | مجلد `server/` | `.astro` = خادم دائمًا | علامات تسلسل `$` | ضمني (شأن نشر) |
| تحميل البيانات | مكوّنات خادم غير متزامنة | دوال `load` | `useAsyncData` / `useFetch` | المقدمة | `routeLoader$` | خدمات + محلّلات + `TransferState` |
| التدفق | حدود Suspense | وعود غير منتظَرة في `load` | مخزَّنة (التدفق في Nuxt 5) | وضع تصيير عند الطلب | `renderToStream` + حالة مُسلسَلة | تصيير تدفقي على server (v20+) |
| الطفرات | دوال server | إجراءات النماذج | مسارات API + `$fetch` | الإجراءات (`defineAction`) | `routeAction$` | خدمات + نقاط نهاية HTTP |
| التعزيز التدريجي | نعم | نعم (`use:enhance`) | يدوي | نعم | نعم | يدوي |

والاتجاه في كلها: نقل تحميل البيانات إلى أقرب ما يمكن من component، وإتاحة النتيجة المجلوبة من server دون إعادة جلب من المتصفح، وإرسال الأجزاء المهمة من الصفحة أولًا.

## What this means for enterprise architecture (ماذا يعني هذا لمعمارية المؤسسات)

يشكّل اختيار إطار العمل استراتيجية rendering على server لديك، وهي تشكّل بنيتك التحتية ونموذج التخزين المؤقت وخط أنابيب النشر. وفيما يلي أمور تستحق الملاحظة للفرق التي تتخذ هذه القرارات:

قد يكون للمعماريات مختلطة الأطر — الواجهات الدقيقة بمكدّسات مختلفة لكل ريموت — نماذج تصيير على server مختلفة في أجزاء مختلفة من التطبيق. وهذا مقبول ما دامت طبقة التركيب (هيكل المضيف، أو الوسيط الطرفي، أو الواجهة الخلفية للواجهة الأمامية) تستطيع التعامل مع أشكال الاستجابات المختلفة. فريموت React يستخدم RSC وريموت Vue يستخدم rendering على server في Nuxt يمكن أن يتعايشا خلف هيكل مشترك، لكن الهيكل يحتاج إلى معرفة أنه يجمّع استجابات من خطوط أنابيب تصيير مختلفة جذريًا.

والاتجاه عبر كل الأطر متقارب: قرّب تحميل البيانات من component، واجعل حدود server/العميل صريحة، ودفّق HTML تدريجيًا، وتعامل مع الطفرات كعمليات خادم من الدرجة الأولى. فالصياغة مختلفة. والاتجاه واحد. وإذا فهمت إجابات إطار واحد عن هذه الأسئلة الأربعة، استطعت قراءة إجابات أي إطار آخر ومعرفة ما تبحث عنه بالضبط.
