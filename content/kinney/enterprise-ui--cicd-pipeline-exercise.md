---
title: "Exercise 7: CI/CD Pipeline (التمرين 7: خط أنابيب CI/CD)"
lang: ar
source: "https://stevekinney.com/courses/enterprise-ui/cicd-pipeline-exercise"
---

## What you're doing (ما الذي تفعله)

لديك مستودع أحادي عامل مع فحص الأنواع والفحص الساكن وـ **tests (الاختبارات)** وتنسيق البناء عبر Turborepo. لكن لا شيء من ذلك يعمل تلقائيًا عند دفع الشيفرة. ستقوم ببناء سير عمل GitHub Actions يشغّل بوابة الجودة الكاملة عند كل دفع وطلب سحب، ويستخدم Turborepo للتخزين المؤقت، ويضيف ميزانيات أداء Lighthouse CI لالتقاط التراجعات قبل شحنها.

## Why it matters (لماذا يهم هذا)

خط أنابيب CI هو حيث تصبح قرارات المعمار قابلة للفرض. فقواعد الحدود التي هيّأتها في التمرين 6 لا تهمّ إلا إذا عملت عند كل طلب سحب. وبناءات TypeScript التزايدية من التمرين 5 لا توفّر الوقت إلا إذا خزّن CI ملفات `.tsbuildinfo` في ذاكرة مؤقتة. وـ **caching (تخزين مؤقت)** في Turborepo من التمرين 4 لا يُثمر إلا إذا شارك CI ذاكرة مؤقتة بعيدة عبر التشغيلات. بدون CI، معمارك مجرد اقتراح. ومعه، يصبح بوابة.

## Prerequisites (المتطلبات المسبقة) {#prerequisites}

- Node.js 20+
- pnpm 9+

## Setup (التهيئة)

ينبغي أن تكون مكملًا من حيث انتهى التمرين 7 (حوكمة نظام التصميم). وإن احتجت إلى اللحاق:

```bash
git checkout 07-cicd-start
pnpm install
```

افتح `.github/workflows/ci.yml` — فهو يحتوي على عنصر نائب فيه تهيئة المشغّلات وتعليق TODO.

## Create the basic workflow (إنشاء سير العمل الأساسي)

ابنِ ملف سير العمل من الصفر. افتح `.github/workflows/ci.yml` وأضف الأساس:

*.github/workflows/ci.yml*

```yaml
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
      - uses: actions/checkout@v4
        with:
          fetch-depth: 2

      - uses: pnpm/action-setup@v4
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'

      - run: pnpm install --frozen-lockfile
```

*ملاحظة:* أقل عمق استنساخ لاكتشاف التغييرات في Turborepo دون تنزيل السجل الكامل.

*ملاحظة:* يخزّن ~/.pnpm-store مؤقتًا عبر التشغيلات فلا تُنزَّل سوى **packages (الحزم)** الجديدة.

*ملاحظة:* يُفشل البناء إذا كان ملف القفل قديمًا، ما يمنع انحراف الاعتمادات.

> **ملفات القفل (lockfiles)**
>
> عندما تشغّل `pnpm install` يحلّ pnpm نطاقات الإصدارات (مثل `^18.2.0`) إلى إصدارات محددة (مثل `18.2.0`) وينزّلها ويسجّل الإصدار الدقيق وتجزئة السلامة ومسار الحلّ في `pnpm-lock.yaml`. وتقرأ عمليات التثبيت اللاحقة ملف القفل وتتخطّى الحلّ كليًا، فتُثبِّت الإصدارات نفسها بالضبط في كل مرة. ويذهب علم `--frozen-lockfile` أبعد: فهو يرفض التثبيت إذا لم يطابق ملف القفل ملف `package.json`، أي أن أحدهم أضاف أو غيّر اعتمادًا دون تشغيل `pnpm install` محليًا وإيداع النتيجة. وهذا مهم في CI لأنه بدون ملف قفل، سيحلّ `pnpm install` نطاقات الإصدارات مقابل السجلّ وقت التثبيت — وقد يُنتج إصدار تصحيحي جديد نُشر بين اختبارك المحلي وتشغيل CI إصدارات اعتماد مختلفة، فيقع الإخفاق الكلاسيكي «يعمل على جهازي».

### What each step does (ما تفعله كل خطوة)

- **`actions/checkout@v4`**: يستنسخ **repository (المستودع)**. ويجلب `fetch-depth: 2` الإيداع الحالي وأصله، وهذا كافٍ لاكتشاف تغييرات Turborepo دون تنزيل كامل سجل git.
- **`pnpm/action-setup@v4`**: يثبّت pnpm عالميًا على المشغّل. ويطابق `version: 9` الإصدار المستخدم في التطوير.
- **`actions/setup-node@v4`**: يثبّت Node.js ويخزّن مخزن pnpm مؤقتًا. ويخبر خيار `cache: "pnpm"` الإجراء بأن يخزّن `~/.pnpm-store` بين التشغيلات، فلا تنزّل عمليات التثبيت اللاحقة سوى packages الجديدة أو المتغيّرة.
- **`pnpm install --frozen-lockfile`**: يثبّت الاعتمادات من ملف القفل كما هي محددة بالضبط. ويُفشل علم `--frozen-lockfile` البناء إذا كان ملف القفل قديمًا — فيلتقط حالات أضاف فيها أحدهم اعتمادًا لكنه نسي إيداع ملف القفل المحدَّث.

> **لماذا `fetch-depth: 2`**
>
> ينزّل `fetch-depth: 0` سجل git بالكامل، وهذا بطيء في المستودعات الكبيرة. وينزّل `fetch-depth: 1` (الافتراضي) الإيداع الحالي فقط دون أصل، ما يمنع اكتشاف التغييرات القائم على git من العمل. أما `fetch-depth: 2` فهو الموضع الأمثل — فإيداع أصل واحد يكفي ليحدّد Turborepo ما تغيّر بين هذا الدفع والحالة السابقة.

### Checkpoint (نقطة تحقّق)

لديك سير عمل يثبّت الاعتمادات. وهو لا يشغّل أي فحوص بعد، لكن الأساس صحيح.

## Add Turborepo-powered quality checks (إضافة فحوص جودة مدعومة بـ Turborepo)

أضف خطوات فحص الأنواع والفحص الساكن وـ testing والبناء إلى مهمة `build` في `.github/workflows/ci.yml`. وكل خطوة تفوّض الأمر إلى Turborepo فتستفيد من caching والتنفيذ المدرك للاعتمادات:

*.github/workflows/ci.yml*

```yaml
- name: Typecheck
  run: pnpm turbo typecheck

- name: Lint
  run: pnpm turbo lint

- name: Test
  run: pnpm turbo test

- name: Build
  run: pnpm turbo build
```

تعمل هذه بالتتابع في مهمة `build`. وتستخدم كل خطوة ذاكرة Turborepo المؤقتة المحلية، فإذا كان فحص الأنواع قد بنى `@pulse/shared` بالفعل، كانت ذاكرة خطوة الفحص الساكن لتلك package دافئة.

> **لماذا تعمل هذه الخطوات بالتتابع**
>
> تعمل كل خطوة داخل المهمة على المشغّل نفسه، متشاركةً نظام الملفات. ويتولّى Turborepo التوازي *داخل* كل خطوة — فـ `turbo typecheck` يفحص أنواع كل packages المستقلة على التوازي. وجعل الأوامر الأربعة متتابعة يعني أن فشل الفحص الساكن يوقف **pipeline (خط الأنابيب)** قبل إهدار الوقت على بناء كامل. ولو أردت توازيًا حقيقيًا، لوضعت كل خطوة في مهمة منفصلة — لكنها حينئذ لن تتشارك ذاكرة Turborepo المحلية المؤقتة.

## Configure remote caching (تهيئة التخزين المؤقت البعيد)

تعيش ذاكرة Turborepo المحلية المؤقتة على نظام ملفات المشغّل وتُهمَل عند إيقافه. أما caching البعيد فيخزّن مخرجات البناء في ذاكرة مشتركة تبقى عبر تشغيلات CI.

أضف متغيّرات بيئة للتخزين المؤقت البعيد. وحدّث مهمة `build` في `.github/workflows/ci.yml`:

*.github/workflows/ci.yml*

```yaml
build:
  runs-on: ubuntu-latest
  env:
    TURBO_TOKEN: ${{ secrets.TURBO_TOKEN }}
    TURBO_TEAM: ${{ vars.TURBO_TEAM }}
  steps:
    # ... existing steps
```

*ملاحظة:* تُمكّن متغيّرات البيئة هذه caching البعيد في Turborepo عبر تشغيلات CI.

> **إعداد caching البعيد**
>
> في مشروع حقيقي، ستنشئ حساب Vercel (مزوّد ذاكرة Turborepo المؤقتة البعيدة الافتراضي)، وتربط مستودعك بـ `npx turbo login` و`npx turbo link`، وتضيف `TURBO_TOKEN` الناتج كسرّ مستودع في GitHub. و`TURBO_TEAM` هو مُعرّف فريقك في Vercel. وعندما يعمل Turborepo في CI وقد ضُبطت متغيّرات البيئة هذه، يرفع مخرجات البناء إلى الذاكرة المؤقتة البعيدة بعد كل مهمة وينزّلها في التشغيلات اللاحقة. وتشترك تشغيلتا CI تبنيان package نفسها بالمدخلات نفسها في المخرَج المخزَّن — حتى إن عملتا على جهازين مختلفين.

التغيّر في السلوك جوهري. فبدون caching البعيد، يعيد أول تشغيل CI بعد كل دفع بناء كل شيء. ومع caching البعيد، يرفع تشغيل CI الذي يبني `@pulse/shared` المخرَج. ثم ينزّل تشغيل CI التالي (على طلب سحب مختلف لم يغيّر `@pulse/shared`) المخرَج المخزَّن بدلًا من إعادة بنائه. وفي مستودع أحادي كبير، قد يقلّص هذا زمن CI بنسبة <span dir="ltr">50-80</span>%.

> **لست بحاجة إلى Vercel للتخزين المؤقت البعيد**
>
> يدعم Turborepo خلفيات ذاكرة مؤقتة بعيدة مخصّصة. فتستطيع استضافتها بنفسك باستخدام `turborepo-remote-cache` (خادم Node مفتوح المصدر مدعوم بـ S3 أو GCS أو تخزين محلي) أو استخدام مزوّدين آخرين. والبروتوكول موثّق. وفي هذه الورشة، يهمّ المفهوم أكثر من المزوّد المحدد.

## Add matrix strategy for parallel testing (إضافة استراتيجية المصفوفة للاختبار المتوازي)

عندما تنمو مجموعات tests، يصبح تشغيلها بالتتابع عنق زجاجة. أضف مهمة ثانية إلى `.github/workflows/ci.yml`—استراتيجية مصفوفة تشغّل اختبارات كل حزمة في مهمة متوازية خاصة بها:

*.github/workflows/ci.yml*

```yaml
test:
  runs-on: ubuntu-latest
  strategy:
    matrix:
      package: [analytics, users, ui, shared]
  steps:
    - uses: actions/checkout@v4
      with:
        fetch-depth: 2

    - uses: pnpm/action-setup@v4
      with:
        version: 9

    - uses: actions/setup-node@v4
      with:
        node-version: 20
        cache: 'pnpm'

    - run: pnpm install --frozen-lockfile

    - name: Test ${{ matrix.package }}
      run: pnpm turbo test --filter=@pulse/${{ matrix.package }}
```

*ملاحظة:* تُنشئ استراتيجية المصفوفة أربع مهام متوازية، واحدة لكل حزمة.

يُنشئ هذا أربع مهام متوازية — واحدة لكل حزمة في المصفوفة. وتثبّت كل مهمة الاعتمادات وتشغّل tests لحزمتها المخصَّصة فقط.

> **التوازي مقابل مشاركة الذاكرة المؤقتة**
>
> تعمل مهام المصفوفة على مشغّلات منفصلة، فلا تتشارك ذاكرة Turborepo المحلية المؤقتة. وتثبّت كل مهمة الاعتمادات باستقلالية. وبالنسبة إلى أربع حزم صغيرة، قد تفوق كلفة أربع عمليات `pnpm install` منفصلة فائدة التوازي. وتصبح استراتيجيات المصفوفة مجدية عندما تستغرق مجموعات testing الفردية دقائق لا ثوانٍ. وفي هذه الورشة، نضمّنها لعرض النمط — وفي الإنتاج، قِس قبل الالتزام بها.

> **Lighthouse**
>
> يحمّل صفحتك في بيئة Chromium مضبوطة، ويقيس مقاييس أداء حقيقية (مثل Largest Contentful Paint وCumulative Layout Shift)، ويقيّم توافق إمكانية الوصول وفق إرشادات WCAG، ويفحص أفضل ممارسات SEO، ويقدّم تقريرًا عن قدرات تطبيقات الويب التقدمية. وتحصل كل فئة على درجة من 0 إلى 100. ويلفّ Lighthouse CI (`@lhci/cli`) أداة Lighthouse لاستخدامها في خطوط التكامل المستمر: فيستطيع تشغيل خادم تطبيقك، وإجراء دورات تدقيق متعددة لتقليل التباين، والتحقق من أن الدرجات تبلغ حدودًا محددة، ورفع النتائج للتتبع التاريخي. وتشغيل Lighthouse في CI بدلًا من يدويًا يعني فحص كل طلب سحب تلقائيًا مقابل ميزانيات أدائك — فأي تراجع يضيف 500KB من JavaScript أو يسبب انزياحًا في التخطيط سيُفشل pipeline قبل وصوله إلى الإنتاج.

## Add Lighthouse CI performance budgets (إضافة ميزانيات أداء Lighthouse CI)

تلتقط ميزانيات الأداء التراجعات قبل شحنها. أضف مهمة ثالثة إلى `.github/workflows/ci.yml`—خطوة Lighthouse CI تبني لوحة المعلومات وتتحقق من مقاييس الأداء:

*.github/workflows/ci.yml*

```yaml
lighthouse:
  runs-on: ubuntu-latest
  needs: build
  steps:
    - uses: actions/checkout@v4
      with:
        fetch-depth: 2

    - uses: pnpm/action-setup@v4
      with:
        version: 9

    - uses: actions/setup-node@v4
      with:
        node-version: 20
        cache: 'pnpm'

    - run: pnpm install --frozen-lockfile

    - name: Build Dashboard
      run: pnpm turbo build --filter=@pulse/dashboard

    - name: Run Lighthouse CI
      run: |
        npm install -g @lhci/cli
        lhci autorun
```

*ملاحظة:* تنتظر هذه المهمة نجاح مهمة البناء قبل أن تعمل.

أنشئ ملف `lighthouserc.cjs` في جذر repository:

> **ملاحظة**
>
> امتداد `.cjs` مطلوب لأن ملف `package.json` الجذري يضبط `"type": "module"`، ما يعامل ملفات `.js` كـ ESM. وصيغة `module.exports` هي CommonJS، ويخبر امتداد `.cjs` بيئة Node.js باستخدام CommonJS بصرف النظر عن `"type": "module"`.

*lighthouserc.cjs*

```javascript
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'pnpm --filter @pulse/dashboard preview',
      url: ['http://localhost:4173'],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'total-byte-weight': ['error', { maxNumericValue: 200000 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
```

*ملاحظة:* تقلّل ثلاث دورات التباين في قياسات الأداء.

*ملاحظة:* يعرّف كل تحقّق ميزانية أداء تُفشل خط أنابيب CI إذا تجاوزتها.

> **ماذا يعني كل تحقّق**
>
> - `categories:performance >= 0.9` — يجب أن تكون درجة أداء Lighthouse الإجمالية 90/100 على الأقل.
> - `largest-contentful-paint <= 2500ms` — يجب أن يكون المحتوى الرئيسي مرئيًا خلال 2.5 ثانية. وهذا حدّ Google «الجيد» لـ LCP.
> - `cumulative-layout-shift <= 0.1` — لا ينبغي أن ينزاح التخطيط أكثر من 0.1 وحدة CLS. ويؤثر موضع حدّ Suspense من التمرين 3 في هذا المقياس مباشرةً.
> - `total-byte-weight <= 200KB` — يجب أن يكون إجمالي JavaScript المشحون أقل من 200KB. وهذا يلتقط تضخّم الاعتمادات العرَضي — مثل استيراد lodash كله بدلًا من دالة واحدة.

> **ميزانيات الأداء تجعل قرارات المعمار قابلة للقياس**
>
> ترتبط ميزانية CLS ارتباطًا مباشرًا بموضع حدّ Suspense من التمرين 3 — فحدود كثيرة مستقلة تسبب انزياحات في التخطيط. وتلتقط ميزانية الوزن الكلي بالبايت تضخّم الاعتمادات الذي قد يفوت الفحص الساكن المعماري من التمرين 6 (فقد تكون package اعتمادًا صالحًا لكنها كبيرة أكثر من اللازم). وتُغلق هذه الميزانيات حلقة التغذية الراجعة: فلقرارات المعمار نتائج أداء قابلة للقياس، ويفرض CI الحدود.

### Checkpoint (نقطة تحقّق)

تهيئة Lighthouse CI صالحة. وتعرّف التحقّقات ميزانيات أداء ملموسة. وتعتمد مهمة `lighthouse` على اكتمال مهمة `build` أولًا (عبر `needs: build`).

## Review the complete workflow (مراجعة سير العمل الكامل)

تشكّل المهام الثلاث مخطط اعتماد. فمهمة `build` تشغّل بوابة الجودة المتتابعة. ومهمة `test` تستخدم استراتيجية مصفوفة لتشغيل اختبارات كل حزمة على التوازي. وتعتمد مهمة `lighthouse` على اكتمال `build` أولًا.

```
flowchart TD
    Push["Push / Pull Request"]

    subgraph Build["build job"]
        direction TB
        Checkout1["Checkout + Install"]
        TC["Typecheck (turbo)"]
        Lint["Lint (turbo)"]
        Test1["Test (turbo)"]
        B["Build (turbo)"]
        Checkout1 --> TC --> Lint --> Test1 --> B
    end

    subgraph TestMatrix["test job (matrix)"]
        direction TB
        T_Analytics["Test @pulse/analytics"]
        T_Users["Test @pulse/users"]
        T_UI["Test @pulse/ui"]
        T_Shared["Test @pulse/shared"]
    end

    subgraph LH["lighthouse job"]
        direction TB
        LH_Build["Build Dashboard"]
        LH_Run["Lighthouse CI Assertions"]
        LH_Build --> LH_Run
    end

    Push --> Build
    Push --> TestMatrix
    Build -->|"needs: build"| LH
```

ينبغي أن يحتوي ملف `.github/workflows/ci.yml` النهائي على ثلاث مهام:

1. **`build`**: يثبّت الاعتمادات، ويشغّل فحص الأنواع والفحص الساكن وـ testing والبناء بـ Turborepo
2. **`test`**: استراتيجية مصفوفة تشغّل اختبارات كل حزمة على التوازي
3. **`lighthouse`**: يبني لوحة المعلومات ويتحقق من ميزانيات الأداء

يمكنك التحقق من صحة صيغة YAML محليًا:

```bash
npx yaml-lint .github/workflows/ci.yml
```

أو الصقه في محرّر سير العمل في GitHub (تبويب Actions في repository) لفحص أخطاء الصيغة.

### Checkpoint (نقطة تحقّق)

صيغة YAML لسير عمل CI صالحة. وتغطّي فحص الأنواع والفحص الساكن وـ testing والبناء وميزانيات الأداء. ويتولّى Turborepo caching داخل كل مهمة. وـ caching البعيد مهيّأ لمشاركة المخرجات عبر التشغيلات.

![نظرة عامة على سير عمل CI في GitHub Actions](/images/kinney/255f86829c46782e.webp)

![تهيئة Lighthouse CI وميزانيات الأداء](/images/kinney/6da1d3f7cffb34a1.webp)

## Solution (الحل)

إن احتجت إلى اللحاق، فالحالة المكتملة لهذا التمرين متاحة على فرع `08-testing-start`:

```bash
git checkout 08-testing-start
pnpm install
```

## Stretch goals (أهداف إضافية)

- **تعليق على طلب السحب بدرجات Lighthouse:** أضف خطوة تنشر تقرير Lighthouse كتعليق على طلب السحب باستخدام `marocchino/sticky-pull-request-comment@v2`. وهذا يمنح المراجعين بيانات الأداء جنبًا إلى جنب مع مراجعة الشيفرة.
- **testing على المتأثر فقط:** استبدل استراتيجية المصفوفة بـ `turbo test --filter=...[HEAD^1]` لاختبار packages المتأثرة بالدفع الحالي فقط. وهذا هو اكتشاف تغييرات Turborepo — فهو يقارن الإيداع الحالي بأصله ويشغّل المهام فقط للحزم التي تغيّرت ملفاتها.
- **خطوة النشر:** أضف خطوة نشر شرطية تعمل فقط عند الدفع إلى `main` (لا طلبات السحب). وانشر لوحة المعلومات المبنية إلى Vercel أو Netlify أو مزوّد استضافة ثابتة.

## What's next (ما التالي)

لديك خط أنابيب CI يفرض معمارك عند كل دفع. لكن ليست لديك اختبارات بعد. وفي التمرين التالي ستكتب اختبارات Playwright من الطرف إلى الطرف تختبر التطبيق المُركَّب، وواجهات API بديلة مُحاكاة بـ MSW، وتسجّل بيانات HAR الثابتة لإعادة تشغيل tests بشكل حتمي.
