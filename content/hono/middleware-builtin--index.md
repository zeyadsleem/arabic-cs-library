---
title: "Basic Auth Middleware (البرمجية الوسيطة Basic Auth)"
book: hono
chapter: middleware-builtin
slug: index
order: 28
source: https://hono.dev/docs/middleware/builtin/basic-auth
lang: ar
---

يمكن لهذه البرمجية الوسيطة (middleware) تطبيق المصادقة الأساسية (Basic authentication) على مسار محدد.
تنفيذ المصادقة الأساسية (Basic authentication) مع Cloudflare Workers أو منصات أخرى أكثر تعقيدًا مما يبدو، لكن مع هذه البرمجية الوسيطة، يصبح الأمر سهلاً للغاية.

لمزيد من المعلومات حول كيفية عمل مخطط المصادقة الأساسية (Basic auth) داخليًا، راجع [وثائق MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Authentication#basic_authentication_scheme).

## Import {#import}

```ts
import { Hono } from 'hono'
import { basicAuth } from 'hono/basic-auth'
```

## Usage (الاستخدام) {#usage}

```ts
const app = new Hono()

app.use(
  '/auth/*',
  basicAuth({
    username: 'hono',
    password: 'acoolproject',
  })
)

app.get('/auth/page', (c) => {
  return c.text('You are authorized')
})
```

للاقتصار على مسار + طريقة محددة:

```ts
const app = new Hono()

app.get('/auth/page', (c) => {
  return c.text('Viewing page')
})

app.delete(
  '/auth/page',
  basicAuth({ username: 'hono', password: 'acoolproject' }),
  (c) => {
    return c.text('Page deleted')
  }
)
```

إذا أردت التحقق من المستخدم بنفسك، فحدِّد `verifyUser` خيار؛ إرجاع `true` يعني أنه مقبول.

```ts
const app = new Hono()

app.use(
  basicAuth({
    verifyUser: (username, password, c) => {
      return (
        username === 'dynamic-user' && password === 'hono-password'
      )
    },
  })
)
```

## Options (الخيارات) {#options}

### <Badge type="danger" text="required" /> username: `string` (<Badge type="danger" text="required" /> اسم المستخدم: `string`) {#username-string}

اسم المستخدم للمستخدم الذي يقوم بالمصادقة.

### <Badge type="danger" text="required" /> password: `string` (<Badge type="danger" text="required" /> كلمة المرور: `string`) {#password-string}

قيمة كلمة المرور الخاصة باسم المستخدم المُقدَّم للمصادقة ضده.

### <Badge type="info" text="optional" /> realm: `string` {#realm-string}

اسم نطاق المجال (realm)، كجزء من ترويسة التحدي WWW-Authenticate المرتجعة. الافتراضي هو `"Secure Area"`.  
اعرف المزيد: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/WWW-Authenticate#directives

### <Badge type="info" text="optional" /> `hashFunction`: `Function` {#hashfunction-function}

دالة للتعامل مع التجزئة (hashing) للمقارنة الآمنة لكلمات المرور.

### <Badge type="info" text="optional" /> `verifyUser`: `(username: string, password: string, c: Context) => boolean | Promise<boolean>` {#verifyuser-username-string-password-string-c-context-boolean-promise}

الدالة للتحقق من المستخدم.

### <Badge type="info" text="optional" /> invalidUserMessage: `string | object | MessageFunction` {#invalidusermessage-string-object-messagefunction}

`MessageFunction` هو `(c: Context) => string | object | Promise<string | object>`. الرسالة المخصّصة إذا كان المستخدم غير صالح.

### <Badge type="info" text="optional" /> `onAuthSuccess`: `(c: Context, username: string) => void | Promise<void>` {#onauthsuccess-c-context-username-string-void-promise}

دالة استدعاء (callback) تُستدعى بعد المصادقة الناجحة. يتيح لك هذا تعيين متغيرات السياق أو تنفيذ تأثيرات جانبية دون إعادة تحليل ترويسة Authorization.

```ts
app.use(
  '/auth/*',
  basicAuth({
    username: 'hono',
    password: 'acoolproject',
    onAuthSuccess: (c, username) => {
      c.set('username', username)
    },
  })
)

app.get('/auth/page', (c) => {
  const username = c.get('username')
  return c.text(`Hello, ${username}!`)
})
```

## More Options (مزيد من الخيارات) {#more-options}

### <Badge type="info" text="optional" /> ...users: `{ username: string, password: string }[]` {#users-username-string-password-string-}

## Recipes (وصفات) {#recipes}

### Defining Multiple Users (تعريف مستخدمين متعددين) {#defining-multiple-users}

تتيح لك هذه البرمجية الوسيطة أيضًا تمرير معاملات عشوائية تحتوي على كائنات تحدد المزيد `username` و `password` أزواج.

```ts
app.use(
  '/auth/*',
  basicAuth(
    {
      username: 'hono',
      password: 'acoolproject',
      // Define other params in the first object
      realm: 'www.example.com',
    },
    {
      username: 'hono-admin',
      password: 'super-secure',
      // Cannot redefine other params here
    },
    {
      username: 'hono-user-1',
      password: 'a-secret',
      // Or here
    }
  )
)
```

أو بترميز صلب أقل:

```ts
import { users } from '../config/users'

app.use(
  '/auth/*',
  basicAuth(
    {
      realm: 'www.example.com',
      ...users[0],
    },
    ...users.slice(1)
  )
)
```
