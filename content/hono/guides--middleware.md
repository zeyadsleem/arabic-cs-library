---
title: "Middleware (الوسيط)"
book: hono
chapter: guides
slug: middleware
order: 72
source: https://hono.dev/docs/guides/middleware
lang: ar
---

تعمل البرمجية الوسيطة قبل/بعد نقطة النهاية `Handler`. يمكننا الحصول على `Request` قبل الإرسال أو التلاعب بـ `Response` بعد الإرسال.

## Definition of Middleware (تعريف البرمجيات الوسيطة) {#definition-of-middleware}

- المعالج - ينبغي أن يعيد `Response` كائن. سيُستدعى معالج واحد فقط.
- البرمجيات الوسيطة - ينبغي `await next()` وعدم إرجاع أي شيء لاستدعاء البرمجية الوسيطة (Middleware) التالية، **أو** إرجاع `Response` للخروج المبكر.

يمكن للمستخدم تسجيل البرمجيات الوسيطة باستخدام `app.use` أو باستخدام `app.HTTP_METHOD` بالإضافة إلى المعالجات. في هذه الميزة، من السهل تحديد المسار والطريقة (method).

```ts
// match any method, all routes
app.use(logger())

// specify path
app.use('/posts/*', cors())

// specify method and path
app.post('/posts/*', basicAuth())
```

إذا أعاد المعالج `Response`، فسيُستخدم للمستخدم النهائي وسيتوقف عن المعالجة.

```ts
app.post('/posts', (c) => c.text('Created!', 201))
```

في هذه الحالة، تتم معالجة أربعة برمجيات وسيطة (middleware) قبل الإرسال (dispatch) على النحو التالي:

```ts
logger() -> cors() -> basicAuth() -> *handler*
```

## Execution order (ترتيب التنفيذ) {#execution-order}

يتم تحديد الترتيب الذي تُنفَّذ به البرمجيات الوسيطة حسب الترتيب الذي سُجّلت به.
العملية قبل `next` من البرمجية الوسيطة (Middleware) المسجَّلة أولاً يُنفَّذ أولاً،
والعملية بعد `next` يُنفَّذ أخيرًا.
انظر أدناه.

```ts
app.use(async (_, next) => {
  console.log('middleware 1 start')
  await next()
  console.log('middleware 1 end')
})
app.use(async (_, next) => {
  console.log('middleware 2 start')
  await next()
  console.log('middleware 2 end')
})
app.use(async (_, next) => {
  console.log('middleware 3 start')
  await next()
  console.log('middleware 3 end')
})

app.get('/', (c) => {
  console.log('handler')
  return c.text('Hello!')
})
```

النتيجة كما يلي.

```
middleware 1 start
  middleware 2 start
    middleware 3 start
      handler
    middleware 3 end
  middleware 2 end
middleware 1 end
```

لاحظ أنه إذا ألقى المعالج أو أي برمجية وسيطة استثناءً (throws)، فسيلتقطه hono ويمرره إما إلى [دالة الاستدعاء app.onError() الخاصة بك](https://hono.dev/docs/api/hono#error-handling) أو تحويله تلقائيًا إلى استجابة 500 قبل إرجاعه لأعلى سلسلة البرمجيات الوسيطة. هذا يعني أن next() لن يرمي خطأً أبدًا، لذا لا حاجة لالتفافه في try/catch/finally.

## Built-in Middleware (البرمجيات الوسيطة المدمجة) {#built-in-middleware}

يمتلك Hono برمجيات وسيطة مدمجة.

```ts
import { Hono } from 'hono'
import { poweredBy } from 'hono/powered-by'
import { logger } from 'hono/logger'
import { basicAuth } from 'hono/basic-auth'

const app = new Hono()

app.use(poweredBy())
app.use(logger())

app.use(
  '/auth/*',
  basicAuth({
    username: 'hono',
    password: 'acoolproject',
  })
)
```

في Deno، من الممكن استخدام إصدار مختلف من البرمجية الوسيطة عن إصدار Hono، لكن هذا يمكن أن يؤدي إلى أخطاء.
على سبيل المثال، هذا الكود لا يعمل لأن الإصدار مختلف.

```ts
import { Hono } from 'jsr:@hono/hono@4.4.0'
import { upgradeWebSocket } from 'jsr:@hono/hono@4.4.5/deno'

const app = new Hono()

app.get(
  '/ws',
  upgradeWebSocket(() => ({
    // ...
  }))
)
```


## Custom Middleware (برمجيات وسيطة مخصصة) {#custom-middleware}

يمكنك كتابة وسيطك الخاص مباشرةً داخل `app.use()`:

```ts
// Custom logger
app.use(async (c, next) => {
  console.log(`[${c.req.method}] ${c.req.url}`)
  await next()
})

// Add a custom header
app.use('/message/*', async (c, next) => {
  await next()
  c.header('x-message', 'This is middleware!')
})

app.get('/message/hello', (c) => c.text('Hello Middleware!'))
```

ومع ذلك، تضمين البرمجية الوسيطة مباشرةً داخل `app.use()` قد يحد من قابلية إعادة استخدامه. لذلك، يمكننا فصل البرمجيات الوسيطة الخاصة بنا إلى ملفات مختلفة.

لضمان عدم فقدان تعريفات الأنواع لـ `context` و `next`، عند فصل البرمجية الوسيطة (middleware)، يمكننا استخدام [`createMiddleware()`](https://hono.dev/docs/helpers/factory#createmiddleware) من مصنع (factory) Hono. يسمح لنا هذا أيضاً بأمان الأنواع [الوصول إلى البيانات التي `set` في `Context`](https://hono.dev/docs/api/context#set-get) من المعالجات اللاحقة (downstream).

```ts
import { createMiddleware } from 'hono/factory'

const logger = createMiddleware(async (c, next) => {
  console.log(`[${c.req.method}] ${c.req.url}`)
  await next()
})
```

يمكن استخدام الأنواع العامة (generics) مع `createMiddleware`:

```ts
createMiddleware<{Bindings: Bindings}>(async (c, next) =>
```


### Modify the Response After Next (تعديل الاستجابة بعد التالي) {#modify-the-response-after-next}

بالإضافة إلى ذلك، يمكن تصميم البرمجيات الوسيطة (middleware) لتعديل الاستجابات عند الحاجة:

```ts
const stripRes = createMiddleware(async (c, next) => {
  await next()
  c.res = undefined
  c.res = new Response('New Response')
})
```

## Context access inside Middleware arguments (الوصول إلى السياق داخل البرمجية الوسيطة) {#context-access-inside-middleware-arguments}

للوصول إلى السياق (context) داخل البرمجية الوسيطة، استخدم مباشرة معامل السياق المقدم من `app.use`. راجع المثال أدناه للتوضيح.

```ts
import { cors } from 'hono/cors'

app.use('*', async (c, next) => {
  const middleware = cors({
    origin: c.env.CORS_ORIGIN,
  })
  return middleware(c, next)
})
```

### Extending the Context in Middleware (توسيع السياق في البرمجيات الوسيطة) {#extending-the-context-in-middleware}

لتوسيع السياق داخل البرمجية الوسيطة، استخدم `c.set`. يمكنك جعل هذا آمن الأنواع (type-safe) بتمرير `{ Variables: { yourVariable: YourVariableType } }` وسيط generic إلى `createMiddleware` الدالة.

```ts
import { createMiddleware } from 'hono/factory'

const echoMiddleware = createMiddleware<{
  Variables: {
    echo: (str: string) => string
  }
}>(async (c, next) => {
  c.set('echo', (str) => str)
  await next()
})

app.get('/echo', echoMiddleware, (c) => {
  return c.text(c.var.echo('Hello!'))
})
```

### Type Inference Across Chained Middleware (استنتاج الأنواع عبر البرمجيات الوسيطة المتسلسلة) {#type-inference-across-chained-middleware}

عندما تُسلسِل عدة برمجيات وسيطة باستخدام `.use()`، يجمّع Hono تلقائيًا الـ `Variables` الأنواع. يمكن لمعالجات المسارات التي تتبع سلسلة البرمجيات الوسيطة الوصول إلى جميع المتغيرات من كل برمجية وسيطة سابقة بطريقة آمنة من حيث الأنواع (type-safe):

```ts
import { createMiddleware } from 'hono/factory'

const authMiddleware = createMiddleware<{
  Variables: { user: { id: string; name: string } }
}>(async (c, next) => {
  c.set('user', { id: '123', name: 'Alice' })
  await next()
})

const dbMiddleware = createMiddleware<{
  Variables: { db: { query: (sql: string) => Promise<unknown> } }
}>(async (c, next) => {
  c.set('db', {
    query: async (sql) => {
      /* ... */
    },
  })
  await next()
})

const app = new Hono()
  .use(authMiddleware)
  .use(dbMiddleware)
  .get('/', (c) => {
    // Both `user` and `db` are available and type-safe
    const user = c.var.user // { id: string; name: string }
    const db = c.var.db // { query: (sql: string) => Promise<unknown> }
    return c.json({ user })
  })
```

يعمل هذا لأن كل `.use()` يُرجع الاستدعاء مثيل Hono جديدًا بالنوع المدمج، لذا ينمو النوع مع تسلسل البرمجيات الوسيطة. هذا يلغي الحاجة إلى التصريح يدويًا بنوع مدمج `Env` النوع مسبقًا لمعظم حالات الاستخدام.

## Third-party Middleware (برمجيات وسيطة من طرف ثالث) {#third-party-middleware}

لا تعتمد البرمجيات الوسيطة المدمجة على وحدات خارجية، لكن البرمجيات الوسيطة من طرف ثالث يمكن أن تعتمد على مكتبات خارجية. لذا معها، قد نصنع تطبيقًا أكثر تعقيدًا.

يمكننا استكشاف مجموعة متنوعة من [برمجيات وسيطة من طرف ثالث](https://hono.dev/docs/middleware/third-party).
على سبيل المثال، لدينا برمجية وسيطة خادم GraphQL ووسيطة Sentry ووسيطة مصادقة Firebase وغيرها.
