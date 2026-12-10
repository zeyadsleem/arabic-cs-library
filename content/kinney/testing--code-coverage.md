---
title: "Code Coverage (تغطية الشيفرة)"
lang: ar
source: "https://stevekinney.com/courses/testing/code-coverage"
---

تغطية الشيفرة مفيدة لتحديد مقدار ما تغطيه اختباراتك من شيفرتك (أو *لا* تغطيه). قد يكون ذلك مفيدًا لتحديد النقاط العمياء والحالات الطرفية المحتملة غير المغطاة بمجموعة اختباراتك.

**كلمة تحذير**: [السعي إلى تغطية 100%](https://stevekinney.com/courses/testing/you-dont-need-perfect-code-coverage) — أو الأسوأ *فرضها* — ليس أفضل استخدام لوقتك وانتباهك:

1. فكّر في مبدأ 80/20، فذلك الجزء الأخير الصغير من التغطية عادةً عمل أكثر بكثير من معظمها. وبصراحة، يمكنك الوصول إلى نقطة العوائد المتناقصة بسرعة. ربما تكون أفضل حالًا باختبار تكامل؟
2. وبالحديث عن اختبارات التكامل: من النادر أن تأخذ أي أداة تغطية شيفرة نظرة شاملة إلى تطبيقك وشيفرته. عادةً، تستطيع إخبارك بالتغطية التي يوفرها نوع واحد من الاختبارات — عادةً اختبارات وحداتك. وهذا يعني أن شيفرتك *قد* تكون مغطاة جيدًا بنوع آخر من الاختبارات — أو حتى بنظام أنواعك.

أتردد في فرض رقم محدد. إن فعلت، فأبقِه منخفضًا. بالتأكيد، سأقول إن أقل من 60% يعني أنه يحسن بك أن تولي بعض الانتباه لاختباراتك. بدلًا من ذلك، يمكنك اختيار مراقبة أن تغييرًا معينًا لا يقلل بشكل جذري من مقدار تغطية الشيفرة.

بالنسبة لي، أكبر ميزة هي المساعدة أثناء عملي على دالة أو ميزة جديدة. تتيح لي تغطية الشيفرة رؤية أين ما زلت بحاجة إلى إضافة اختبارات، وتمنحني نظرة عالية المستوى أثناء عملي على شيء جديد.

## What is Code Coverage? (ما هي تغطية الشيفرة؟)

تحدد تغطية الشيفرة كميًا مقدار الشيفرة المنفذة أثناء الاختبارات المؤتمتة. توفر رؤى حول:

- **statement coverage (تغطية العبارات)**: نسبة العبارات المنفذة.
- **branch coverage (تغطية الفروع)**: نسبة فروع تدفق التحكم المنفذة (مثل كتل `if`/`else`).
- **function coverage (تغطية الدوال)**: نسبة الدوال أو التوابع المنفذة.
- **line coverage (تغطية الأسطر)**: نسبة الأسطر المنفذة في الشيفرة المصدرية.

## Why Use Code Coverage? (لماذا تستخدم تغطية الشيفرة؟)

- **تحديد الشيفرة غير المختبَرة**: يبرز مناطق قاعدة الشيفرة غير المغطاة بالاختبارات.
- **تحسين جودة الاختبار**: يشجع على كتابة اختبارات شاملة.
- **الحفاظ على صحة الشيفرة**: يساعد في منع الانحدارات بضمان اختبار مسارات الشيفرة الحرجة.
- **مقياس للتقدم**: يعمل كمؤشر قابل للقياس على جهود الاختبار.

## Installing a Code Coverage Tool (تثبيت أداة تغطية الشيفرة)

إذا *لم* يكن لديك مُبلّغ تغطية مثبّت، فسيطلب منك Vitest تثبيت الاعتمادية.

```
> vitest exercise.test.ts --coverage

 MISSING DEP  Can not find dependency '@vitest/coverage-c8'

✔ Do you want to install @vitest/coverage-c8? … yes
```

## Running the Code Coverage Tool (تشغيل أداة تغطية الشيفرة)

يمكنك فعل ذلك عبر:

```typescript
npm test -- --coverage
npx vitest --coverage
```

من المحتمل أن تحصل على دليل `./coverage` جديد. اذهب وألقِ نظرة. يمكنك إطلاق خادم ويب سريع باستخدام:

```typescript
vite preview  --outDir coverage
```

سيتيح لك ذلك رؤية أين *لا* تُختبَر شيفرتك. (المصدر: [توثيق c8](https://github.com/bcoe/c8#ignoring-uncovered-lines-functions-and-blocks).)

## Ignoring Lines (تجاهل الأسطر)

يمكنك استبعاد أسطر من تقرير تغطيتك:

```typescript
const something = 'lol';
/* c8 ignore next */
if (process.platform === 'win32') console.info('hello world');

/* c8 ignore next 3 */
if (process.platform === 'darwin') {
  console.info('hello world');
}

/* c8 ignore start */
function dontMindMe() {
  // ...
}
/* c8 ignore stop */
```

## Configuring Your Coverage Report (تهيئة تقرير تغطيتك)

يمكنك إضافة مفتاح `coverage` إلى تهيئة `test` في `vitest.config.ts`:

```typescript
import path from 'node:path';
import { defineConfig, defaultExclude } from 'vitest/config';
import configuration from './vite.config';

export default defineConfig({
  ...configuration,
  resolve: {
    alias: {
      ...configuration?.resolve?.alias,
      test: path.resolve(__dirname, './test'),
    },
  },
  test: {
    globals: true,
    setupFiles: path.resolve(__dirname, 'test/setup.ts'),
    exclude: [...defaultExclude, '**/*.svelte**'],
    environmentMatchGlobs: [
      ['**/*.test.tsx', 'jsdom'],
      ['**/*.component.test.ts', 'jsdom'],
    ],
    coverage: {
      include: ['src/**/*'],
      exclude: [
        'test/**',
        'vite.*.ts',
        '**/*.d.ts',
        '**/*.test.{ts,tsx,js,jsx}',
        '**/*.config.*',
        '**/snapshot-tests/**',
        '**/*.solution.tsx',
        '**/coverage/**',
      ],
      all: true,
    },
  },
});
```

يمكنك رؤية كل الخيارات [هنا](https://github.com/bcoe/c8#cli-options--configuration).

الشيء الرائع هنا هو القدرة على تعيين حدود يفشل عندها بناؤك إذا نزلت تحت مقدار معين.

```json
{ "statements": 54.92, "thresholdAutoUpdate": true }
```

ستمنعك هذه الخيارات من الانخفاض على الأقل، وإذا ارتفعت، فستعين ذلك كخط الأساس الجديد.

### Interpreting Coverage Reports (تفسير تقارير التغطية)

يولّد Vitest تقارير تغطية بالتنسيقات المحددة. تشمل المبلّغات الشائعة الاستخدام:

- **نص**: يخرج ملخص التغطية إلى الطرفية.
- **HTML**: يولّد تقرير HTML تفاعليًا.
- **LCOV**: ينتج ملف `lcov.info`، وهو مفيد للتكامل مع خدمات التغطية.

#### Console Output Example (مثال مخرجات الطرفية)

```bash
---------------|---------|----------|---------|---------|-------------------
File           | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
---------------|---------|----------|---------|---------|-------------------
All files      |    85.7 |    66.66 |      80 |    85.7 |
 src           |     100 |      100 |     100 |     100 |
  math.js      |     100 |      100 |     100 |     100 |
 src/utils     |   66.66 |       50 |      50 |   66.66 |
  helper.js    |   66.66 |       50 |      50 |   66.66 | 12-14
---------------|---------|----------|---------|---------|-------------------
```

**الشرح:**

- **% Stmts**: نسبة العبارات المنفذة.
- **% Branch**: نسبة الفروع المنفذة.
- **% Funcs**: نسبة الدوال المنفذة.
- **% Lines**: نسبة الأسطر المنفذة.
- **Uncovered Line #s**: الأسطر التي لم تُنفَّذ أثناء الاختبارات.

##### HTML Report (تقرير HTML)

يُولَّد تقرير HTML في دليل `coverage` افتراضيًا. افتح `coverage/index.html` في متصفحك لعرضه.

**الميزات:**

- **تنقل تفاعلي**: تصفح تفاصيل التغطية لكل ملف.
- **شيفرة مظللة**: انظر أي الأسطر مغطاة (أخضر) وأيها غير مغطاة (أحمر).
- **مقاييس مفصلة**: يوفر معلومات تغطية سطرًا بسطر.

#### Best Practices for Code Coverage (أفضل الممارسات لتغطية الشيفرة)

##### Aim for Meaningful Coverage, Not Just High Percentages (استهدف تغطية ذات معنى، لا مجرد نسب عالية)

- **الجودة قبل الكمية**: التغطية العالية لا تضمن اختبارات جيدة. ركّز على كتابة اختبارات ذات معنى تغطي مسارات الشيفرة الحرجة.
- **تجنب التغطية لأجل التغطية**: لا تكتب اختبارات سطحية فقط لزيادة أرقام التغطية.

##### Identify and Prioritize Critical Code (حدد الشيفرة الحرجة ورتّب أولوياتها)

- **الوظائف الأساسية**: تأكد من اختبار الدوال الأساسية ومنطق العمل اختبارًا شاملًا.
- **الحالات الطرفية**: اكتب اختبارات لشروط الحدود ومسارات معالجة الأخطاء.

##### Exclude Generated or External Code (استبعد الشيفرة المولّدة أو الخارجية)

- **ملفات التهيئة**: استبعد ملفات مثل ملفات التهيئة أو الإعداد التي لا تحتاج إلى اختبار.
- **مكتبات خارجية**: استبعد `node_modules` أو أي شيفرة خارجية أخرى من التغطية.

**مثال: الاستبعاد في التهيئة**

```javascript
// vitest.config.js
export default defineConfig({
  test: {
    coverage: {
      exclude: ['node_modules', 'src/setupTests.js'],
    },
  },
});
```

#### Regularly Review Coverage Reports (راجع تقارير التغطية بانتظام)

- **حدد الفجوات**: استخدم التقارير للعثور على مناطق الشيفرة غير المختبَرة.
- **أعد هيكلة الاختبارات**: حسّن الاختبارات الحالية لتغطية الفروع أو العبارات المفقودة.

#### Integrate Coverage into Continuous Integration (CI) (ادمج التغطية في التكامل المستمر (CI))

- **أتمتة تقارير التغطية**: شغّل تحليل التغطية كجزء من خط أنابيب CI لديك.
- **عيّن حدود التغطية**: أفشل البناء إذا انخفضت التغطية تحت نسبة معينة.

**مثال: تعيين حدود التغطية**

```javascript
// vitest.config.js
export default defineConfig({
  test: {
    coverage: {
      statements: 80,
      branches: 75,
      functions: 80,
      lines: 80,
    },
  },
});
```

#### Use Coverage Badges in Documentation (استخدم شارات التغطية في التوثيق)

- **الظهور**: اعرض حالة التغطية في ملف README لمشروعك.
- **التحفيز**: يشجع المساهمين على الحفاظ على التغطية أو تحسينها.

### Common Pitfalls and How to Avoid Them (مزالق شائعة وكيفية تجنبها)

#### Misinterpreting Coverage Metrics (إساءة تفسير مقاييس التغطية)

**المشكلة**: افتراض أن تغطية 100% تعني عدم وجود أخطاء.

**الحل**:

- افهم أن مقاييس التغطية تشير إلى الشيفرة المنفذة، لا إلى ما إذا كانت الشيفرة تتصرف بشكل صحيح.
- ركّز على كتابة اختبارات ذات معنى تتحقق من السلوك الصحيح.

#### Overlooking Uncovered Branches (إغفال الفروع غير المغطاة)

**المشكلة**: غياب التغطية للفروع الشرطية.

**الحل**:

- افحص تغطية الفروع لتحديد شروط `if`/`else` غير المختبَرة.
- اكتب اختبارات تغطي مسارات منطقية مختلفة.

#### Ignoring Integration and End-to-End Tests (تجاهل اختبارات التكامل ومن طرف إلى طرف)

**المشكلة**: الاعتماد على اختبارات الوحدات وحدها للتغطية.

**الحل**:

- ضمّن اختبارات التكامل ومن طرف إلى طرف لتغطية التفاعلات بين المكوّنات.
- استخدم أدوات مثل **Playwright** لاختبار من طرف إلى طرف.

#### Including Unnecessary Files (تضمين ملفات غير ضرورية)

**المشكلة**: تتضمن تقارير التغطية ملفات ينبغي استبعادها، ما يشوّه المقاييس.

**الحل**:

- استخدم أنماط `include` و`exclude` في تهيئتك للتركيز على الملفات ذات الصلة.

#### Not Cleaning Up Before Coverage Runs (عدم التنظيف قبل تشغيلات التغطية)

**المشكلة**: تبقى بيانات تغطية قديمة، ما يسبب تقارير غير دقيقة.

**الحل**:

- تأكد من تنظيف دليل التغطية قبل توليد تقارير جديدة.
- استخدم سكربتات لأتمتة التنظيف.

### Examples in Practice (أمثلة عملية)

لننظر إلى مثالنا المبكر:

```javascript
// src/math.js
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}
```

```javascript
// tests/math.test.js
import { expect, test } from 'vitest';
import { add, subtract } from '../src/math';

test('adds numbers correctly', () => {
  expect(add(2, 3)).toBe(5);
});

test('subtracts numbers correctly', () => {
  expect(subtract(5, 3)).toBe(2);
});
```

يمكنك تشغيل الاختبارات مع علم التغطية.

```bash
npx vitest --coverage
```

- الدالتان `add` و`subtract` مغطاتان معًا.
- ينبغي أن تكون التغطية 100% للعبارات والفروع والدوال والأسطر.

#### Identifying Uncovered Code (تحديد الشيفرة غير المغطاة)

```javascript
// src/utils/helper.js
export function greet(name) {
  if (!name) {
    return 'Hello, Stranger!';
  }
  return `Hello, ${name}!`;
}
```

```javascript
// tests/helper.test.js
import { expect, test } from 'vitest';
import { greet } from '../src/utils/helper';

test('greets a named person', () => {
  expect(greet('Alice')).toBe('Hello, Alice!');
});
```

- الحالة التي لا يُمرَّر فيها `name` غير مختبَرة.
- سيعرض تقرير التغطية تغطية فروع غير كاملة.

واصل وأضف اختبارًا للفرع المفقود.

```javascript
test('greets a stranger when no name is provided', () => {
  expect(greet()).toBe('Hello, Stranger!');
});
```

### Integrating Coverage with Continuous Integration (دمج التغطية مع التكامل المستمر)

سنتحدث أكثر عن [التكامل المستمر](https://stevekinney.com/courses/testing/continuous-integration). لكنني سأترك هذا المثال عن كيفية تشغيل تقرير تغطية شيفرتك في GitHub Actions هنا للرجوع إليه.

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2
      - name: Install dependencies
        run: npm install
      - name: Run tests with coverage
        run: npx vitest --coverage
      - name: Upload coverage report
        uses: actions/upload-artifact@v2
        with:
          name: coverage-report
          path: coverage
```

- يشغّل سير العمل الاختبارات مع التغطية عند كل دفع أو طلب سحب.
- تُرفع تقارير التغطية كعناصر أثرية للمراجعة.

### Conclusion (الخلاصة) {#conclusion}

أدوات تغطية الشيفرة مفيدة جدًا لمساعدتك على رؤية أين قد تنقصك تغطية الاختبارات، لكن لا ينبغي أن تطارد تغطية 100% لأجل التغطية نفسها. من المهم أن تكون معقولًا بشأن ما هو «جيد بما يكفي».

- **فعّل التغطية**: استخدم علم `--coverage` أو هيّئها في `vitest.config.js`.
- **فسّر التقارير**: افهم تغطية العبارات والفروع والدوال والأسطر.
- **استهدف تغطية ذات معنى**: ركّز على كتابة اختبارات فعالة بدلًا من تحقيق نسب تغطية اعتباطية.
- **استخدم أدوات التغطية**: استفد من تقارير التغطية لتحديد الفجوات وتحسين الاختبارات.
- **ادمج مع CI**: أتمت تحليل التغطية في خط أنابيب التكامل المستمر لديك.
- **استبعد الملفات غير ذات الصلة**: هيّئ أنماط التضمين والاستبعاد للتركيز على الشيفرة ذات الصلة.

### Additional Resources (موارد إضافية)

- **توثيق Vitest**: [دليل التغطية في Vitest](https://vitest.dev/guide/coverage.html)
- **أداة التغطية C8**: [c8 على npm](https://www.npmjs.com/package/c8)
- **فهم مقاييس تغطية الشيفرة**: [توثيق Istanbul.js](https://istanbul.js.org/docs/advanced/coverage-object/)
