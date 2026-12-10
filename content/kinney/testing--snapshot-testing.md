---
title: "Snapshot Testing (اختبار اللقطات)"
lang: ar
source: "https://stevekinney.com/courses/testing/snapshot-testing"
---

**snapshot testing (اختبار اللقطات)** تقنية قوية في اختبار البرمجيات تلتقط مخرجات قطعة من الشيفرة وتقارنها بلقطة مرجعية مخزّنة إلى جانب الاختبار. إذا تغيرت المخرجات، يفشل الاختبار، منبّهًا المطورين إلى تغييرات غير متوقعة في قاعدة الشيفرة.

يستكشف هذا المقال كيفية تنفيذ اختبار اللقطات باستخدام Vitest، إطار اختبار وحدات سريع لتطبيقات JavaScript الحديثة. سنناقش أفضل الممارسات والفوائد والمزالق المحتملة، بما يساعدك على فهم متى تستخدم اللقطات بفعالية.

## What is Snapshot Testing? (ما هو اختبار اللقطات؟)

يتضمن اختبار اللقطات حفظ مخرجات دالة أو مكوّن ومقارنتها بـ«لقطة» محفوظة في تشغيلات الاختبار اللاحقة. إنه مفيد بشكل خاص لاختبار المخرجات المعقدة أو الكبيرة، مثل الكائنات المتسلسلة أو بنى HTML أو استجابات واجهات برمجة التطبيقات.

## How Does Snapshot Testing Work in Vitest? (كيف يعمل اختبار اللقطات في Vitest؟)

يوفر Vitest دعمًا مدمجًا لاختبار اللقطات. عندما تشغّل اختبارًا يتضمن `expect(value).toMatchSnapshot()`، سيقوم Vitest بما يلي:

1. توليد ملف لقطة (إن لم يكن موجودًا) يحتوي القيمة المتسلسلة.
2. في التشغيلات اللاحقة، مقارنة القيمة الحالية باللقطة المحفوظة.
3. الإبلاغ عن أي اختلافات كإخفاقات اختبار.

## Setting Up Snapshot Testing (إعداد اختبار اللقطات)

**مثال أساسي:**

```javascript
// formatter.js
export function formatUser(user) {
  return `User: ${user.name}, Age: ${user.age}`;
}
```

**اختبار مع لقطة:**

```javascript
// formatter.test.js
import { test, expect } from 'vitest';
import { formatUser } from './formatter';

test('formats user information correctly', () => {
  const user = { name: 'Alice', age: 30 };
  const formattedUser = formatUser(user);
  expect(formattedUser).toMatchSnapshot();
});
```

**الشرح:**

- في المرة الأولى التي يعمل فيها الاختبار، ينشئ Vitest ملف لقطة يحتوي مخرجات `formatUser(user)`.
- في التشغيلات اللاحقة، يقارن Vitest المخرجات باللقطة.
- إذا تغيرت المخرجات، يفشل الاختبار.

## Updating Snapshots (تحديث اللقطات)

عند إجراء تغييرات مقصودة على المخرجات، يمكنك تحديث اللقطات:

- شغّل `vitest -u` أو `vitest --update` لتحديث كل اللقطات.
- بدلًا من ذلك، حدّث اللقطات تفاعليًا عند المطالبة.

## Best Practices for Snapshot Testing (أفضل الممارسات لاختبار اللقطات)

### Keep Snapshots Readable (أبقِ اللقطات قابلة للقراءة)

تأكد من أن ملفات اللقطات مقروءة للبشر:

- تجنب التقاط بيانات غير ضرورية.
- نسّق الكائنات المعقدة للوضوح.

مثال:

```javascript
expect(JSON.stringify(largeObject, null, 2)).toMatchSnapshot();
```

### Use Descriptive Test Names (استخدم أسماء اختبارات وصفية)

تساعد أسماء الاختبارات الواضحة في تحديد أي لقطة تقابل أي اختبار.

```javascript
test('formats user information with full details', () => {
  // Test code
});
```

### Review Snapshots During Code Reviews (راجع اللقطات أثناء مراجعات الشيفرة)

تعامل مع تحديثات اللقطات بالتدقيق نفسه الذي تعامل به تغييرات الشيفرة:

- تحقق من أن التغييرات مقصودة.
- تأكد من التحقيق في التغييرات غير المتوقعة.

### Limit Snapshot Size (حدّ من حجم اللقطة)

اللقطات الكبيرة أصعب في المراجعة والصيانة:

- تجنب أخذ لقطات لكائنات أو استجابات كبيرة بأكملها.
- ركّز على الأجزاء ذات الصلة من المخرجات.

### Combine with Other Assertions (ادمجها مع تحققات أخرى)

استخدم اللقطات إلى جانب تحققات صريحة للقيم الحرجة:

```javascript
expect(user.name).toBe('Alice');
expect(formattedUser).toMatchSnapshot();
```

## When Are Snapshots Beneficial? (متى تكون اللقطات مفيدة؟)

### Rapid Feedback on UI Changes (تغذية راجعة سريعة على تغييرات واجهة المستخدم)

- **use case (حالة الاستخدام)**: اختبار HTML متسلسل أو مخرجات قوالب.
- **benefit (الفائدة)**: يكتشف بسرعة التغييرات غير المقصودة في المخرجات المصيّرة.

### Testing Serializations (اختبار التسلسل)

- **use case (حالة الاستخدام)**: ضمان تسلسل الكائنات بشكل متسق.
- **benefit (الفائدة)**: يلتقط التغييرات في منطق التسلسل التي قد تؤثر في تخزين البيانات أو نقلها.

### Complex Outputs (مخرجات معقدة)

- **use case (حالة الاستخدام)**: دوال تعيد بنى بيانات معقدة.
- **benefit (الفائدة)**: يبسّط الاختبار بتجنب العديد من التحققات الصريحة.

## Potential Pitfalls of Snapshot Testing (المزالق المحتملة لاختبار اللقطات)

### Brittle Snapshots (لقطات هشة)

**المشكلة**: قد تصبح اللقطات هشة إذا التقطت تغييرات غير ذات صلة، ما يؤدي إلى تحديثات غير ضرورية متكررة.

**الحل**:

- أبقِ اللقطات مركّزة على مخرجات مستقرة.
- استبعد البيانات الديناميكية مثل الطوابع الزمنية أو المعرّفات.

مثال:

```javascript
const user = { name: 'Alice', id: 12345, createdAt: new Date() };
expect(user).toMatchSnapshot({
  id: expect.any(Number),
  createdAt: expect.any(Date),
});
```

### Over-reliance on Snapshots (الاعتماد المفرط على اللقطات)

**المشكلة**: الاعتماد على اللقطات وحدها قد يؤدي إلى تفويت أخطاء إذا لم تُراجع تغييرات اللقطة بعناية.

**الحل**:

- استخدم اللقطات مكمّلًا للتحققات الصريحة، لا بديلًا عنها.
- راجع تغييرات اللقطات بانتظام أثناء مراجعات الشيفرة.

### Large and Unwieldy Snapshots (لقطات كبيرة وعصية على الإدارة)

**المشكلة**: اللقطات الكبيرة صعبة القراءة والصيانة، ما يقلل فعاليتها.

**الحل**:

- حدّ من حجم اللقطات.
- قسّم الاختبارات لتركّز على أجزاء محددة من المخرجات.

### Ignoring Snapshot Failures (تجاهل إخفاقات اللقطات)

**المشكلة**: قد يصبح المطورون غير مبالين بإخفاقات اللقطات ويحدّثونها دون تحقيق مناسب.

**الحل**:

- شجّع ثقافة الفحص الدقيق لتغييرات اللقطات.
- حدّث اللقطات فقط عندما تكون التغييرات مقصودة ومفهومة.

## Strategies to Manage Brittle Snapshots (استراتيجيات لإدارة اللقطات الهشة)

### Use Inline Snapshots (استخدم اللقطات المضمّنة)

يدعم Vitest اللقطات المضمّنة، التي تخزّن اللقطة داخل ملف الاختبار.

```javascript
test('formats user information correctly', () => {
  const user = { name: 'Alice', age: 30 };
  const formattedUser = formatUser(user);
  expect(formattedUser).toMatchInlineSnapshot(`"User: Alice, Age: 30"`);
});
```

**الفوائد**:

- مراجعة وصيانة اللقطات الصغيرة أسهل.
- يقلل الحاجة إلى التنقل بين ملفات الاختبار واللقطات.

### Customize Snapshot Serialization (تخصيص تسلسل اللقطات)

نفّذ مسلسلات مخصصة (custom serializers) للتحكم في كيفية تسلسل الكائنات في اللقطات.

```javascript
import { expect } from 'vitest';

expect.addSnapshotSerializer({
  test: (val) => val instanceof Date,
  serialize: (val) => val.toISOString(),
});
```

**الفوائد**:

- يوفر تسلسلًا متسقًا لأنواع بيانات معقدة أو مخصصة.
- يقلل الضوضاء في اللقطات الناتجة عن بيانات غير ذات صلة.

### Use Property Matchers (استخدم مطابقات الخصائص)

استخدم مطابقات مثل `expect.any()` لتجاهل الخصائص الديناميكية.

```javascript
expect(response).toMatchSnapshot({
  id: expect.any(Number),
  timestamp: expect.any(String),
});
```

**الفوائد**:

- يركّز اللقطة على البيانات ذات الصلة.
- يمنع إخفاقات اللقطة بسبب تقلب متوقع.

## Examples in Practice (أمثلة عملية)

### Testing API Responses (اختبار استجابات واجهة برمجة التطبيقات)

```javascript
// apiClient.js
export async function fetchData() {
  const response = await fetch('/api/data');
  return response.json();
}
```

**اختبار مع لقطة:**

```javascript
// apiClient.test.js
import { test, expect } from 'vitest';
import { fetchData } from './apiClient';

test('fetches data correctly', async () => {
  const data = await fetchData();
  expect(data).toMatchSnapshot({
    id: expect.any(Number),
    createdAt: expect.any(String),
  });
});
```

**الشرح**:

- تُطابق الخصائص الديناميكية مثل `id` و`createdAt` باستخدام `expect.any()`.
- تركّز اللقطة على البنية والمحتوى الثابت.

### Testing Generated Markup (اختبار الترميز المولّد)

```javascript
// template.js
export function renderList(items) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
}
```

**اختبار مع لقطة:**

```javascript
// template.test.js
import { test, expect } from 'vitest';
import { renderList } from './template';

test('renders list correctly', () => {
  const items = ['Apple', 'Banana', 'Cherry'];
  const html = renderList(items);
  expect(html).toMatchSnapshot();
});
```

**الشرح**:

- يلتقط HTML المصيّر للقائمة.
- يكتشف بسرعة التغييرات في منطق تصيير القالب.

## Conclusion (الخلاصة) {#conclusion}

اختبار اللقطات مع Vitest أداة قيّمة للتحقق من المخرجات المعقدة بأقل جهد. بفهم متى تستخدم اللقطات وكيف تدير هشاشتها المحتملة، يمكنك تحسين فعالية مجموعة اختباراتك دون المساس بقابلية الصيانة.
