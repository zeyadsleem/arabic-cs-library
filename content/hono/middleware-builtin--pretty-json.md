---
title: "Pretty JSON Middleware (البرمجية الوسيطة Pretty JSON)"
book: hono
chapter: middleware-builtin
slug: pretty-json
order: 47
source: https://hono.dev/docs/middleware/builtin/pretty-json
lang: ar
---

يتيح وسيط Pretty JSON ميزة "_طباعة JSON المنسقة_" (JSON pretty print) لنص استجابة JSON.
إضافة `?pretty` إلى وسيط استعلام url، تُنسَّق سلاسل JSON بشكل جميل.

```js
// GET /
{"project":{"name":"Hono","repository":"https://github.com/honojs/hono"}}
```

سيكون:

```js
// GET /?pretty
{
  "project": {
    "name": "Hono",
    "repository": "https://github.com/honojs/hono"
  }
}
```

## Import {#import}

```ts
import { Hono } from 'hono'
import { prettyJSON } from 'hono/pretty-json'
```

## Usage (الاستخدام) {#usage}

```ts
const app = new Hono()

app.use(prettyJSON()) // With options: prettyJSON({ space: 4 })
app.get('/', (c) => {
  return c.json({ message: 'Hono!' })
})
```

## Options (الخيارات) {#options}

### <Badge type="info" text="optional" /> space: `number` {#space-number}

عدد المسافات للإزاحة. الافتراضي هو `2`.

### <Badge type="info" text="optional" /> query: `string` {#query-string}

اسم سلسلة الاستعلام (query string) للتطبيق. الافتراضي هو `pretty`.

### <Badge type="info" text="optional" /> force: `boolean` {#force-boolean}

عند الضبط على `true`، يتم دائمًا تنسيق استجابات JSON بغض النظر عن معامل الاستعلام. القيمة الافتراضية هي `false`.
