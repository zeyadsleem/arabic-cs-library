---
title: "Design System Governance (حوكمة نظام التصميم)"
lang: ar
source: "https://stevekinney.com/courses/enterprise-ui/design-system-governance"
---

عندما تكون لديك تطبيق واحد، يصبح **design system (نظام التصميم)** لديك ببساطة… شفرتك. مكوّن `Button` مشترك، وبعض متغيرات الألوان، وربما إعداد Tailwind. لا يحتاج أحد إلى استراتيجية حوكمة لذلك.

لكن بمجرد أن تصبح لديك تطبيقات متعددة — مستودعات منفصلة، وفرق منفصلة، وخطوط نشر منفصلة — يتوقف الاتساق عن كونه تلقائيًا. كل فريق يتخذ قرارات معقولة محليًا لكنها تتباعد بمرور الوقت. وبعد ستة أشهر تجد نفسك بثلاث درجات مختلفة من الأزرق، وواجهتَي برمجة لزر واحد، وقناة Slack تُسمى `#design-system-help` لا يقرأها أحد.

النمط الذي ننظر إليه هنا هو **تعدد المستودعات مع نظام تصميم مشترك**: يقطن كل تطبيق في مستودعه الخاص بخط أنابيب وعملية إصدار خاصة به، ويتحقق الاتساق عبر مشاركة عناصر مُصدّرة بإصدارات — مكوّنات ورموز تصميم وإرشادات — لا عبر التركيب وقت التشغيل. يناسب هذا النمط المؤسسات التي تكون منتجاتها مترابطة لكنها مستقلة تشغيليًا، والتي تُفضّل فيها عقود semver على بنية تحتية مشتركة وقت التشغيل.

## Why this is harder than it sounds (لماذا هذا أصعب مما يبدو)

شكل المعمارية واضح ومباشر:

```
graph TD
  DS[Design System Repo] --> Reg[Package Registry]
  Reg --> AppA[Repo A]
  Reg --> AppB[Repo B]
  Reg --> AppC[Repo C]
  AppA --> DeployA[Deploy A]
  AppB --> DeployB[Deploy B]
  AppC --> DeployC[Deploy C]
```

تنشر design system إلى سجل حزم. وتستهلكه التطبيقات كتبعية. أنيق، أليس كذلك؟

عمليًا، الجزء الصعب ليس مخطط المعمارية. بل كل ما يحدث *بعد* رسمه:

- إعادة الهيكلة عبر المستودعات مكلفة وبطيئة في الطرح.
- تأخّر تحديث التبعيات يؤدي إلى تشظّي الإصدارات — تطبيق على v3 وآخر ما زال على v1.
- من الأصعب فرض معايير موحدة لجودة الشفرة والمعمارية على مستودعات لا تملكها.
- تتراكم الأدوات والنماذج المتكررة لأن كل فريق يبني هيكله بشكل مستقل.
- تصبح الشفرة القابلة لإعادة الاستخدام غير مرئية دون دعم منصّي متعمد.

لكن الجانب الإيجابي حقيقي: استقلالية قوية على مستوى **repository (المستودع)**، وخطوط تسليم مستقلة، واقتران منخفض وقت التشغيل، وحدود ملكية واضحة، واتساق تصميمي يتوسّع عبر عناصر مشتركة لا عبر بنية تحتية مشتركة.

## Design tokens as the shared foundation (رموز التصميم كأساس مشترك)

نقطة البداية الأقل احتكاكًا هي الرموز. رمز التصميم هو قيمة مُسمّاة — لون، أو وحدة تباعد، أو مجموعة خطوط — تمثّل قرارًا تصميميًا. انشرها كحزمة مخصصة وستستهلك كل التطبيقات المصدر نفسه للحقيقة.

```css
/* @acme/design-tokens/tokens.css */
:root {
  --acme-color-primary: #2563eb;
  --acme-color-primary-hover: #1d4ed8;
  --acme-color-danger: #dc2626;
  --acme-color-surface: #ffffff;
  --acme-color-text: #0f172a;
  --acme-color-border: #e2e8f0;

  --acme-space-1: 0.25rem;
  --acme-space-2: 0.5rem;
  --acme-space-4: 1rem;
  --acme-space-6: 1.5rem;

  --acme-font-sans: 'Inter', system-ui, sans-serif;
  --acme-text-sm: 0.875rem;
  --acme-text-base: 1rem;

  --acme-radius-sm: 0.25rem;
  --acme-radius-md: 0.375rem;
  --acme-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
}

[data-theme='dark'] {
  --acme-color-primary: #60a5fa;
  --acme-color-surface: #0f172a;
  --acme-color-text: #f1f5f9;
  --acme-color-border: #334155;
}
```

الخصائص المخصصة في CSS هي آلية التسليم الصحيحة هنا لأنها مستقلة عن أي إطار عمل. يستطيع تطبيق React، وتطبيق Svelte، وصفحة HTML ساكنة أن تستهلك ملف الرموز نفسه. ولا حاجة إلى خطوة بناء في جهة الاستهلاك.

### Multi-format token output (إخراج الرموز بصيغ متعددة)

إذا كانت مستودعاتك تحتاج إلى الرموز بصيغتي CSS وJavaScript/TypeScript معًا، فولّد كل المخرجات من مصدر واحد باستخدام **Style Dictionary**:

```javascript
// style-dictionary.config.js
module.exports = {
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'dist/',
      files: [{ destination: 'tokens.css', format: 'css/variables' }],
    },
    js: {
      transformGroup: 'js',
      buildPath: 'dist/',
      files: [{ destination: 'tokens.js', format: 'javascript/es6' }],
    },
    ts: {
      transformGroup: 'js',
      buildPath: 'dist/',
      files: [{ destination: 'tokens.d.ts', format: 'typescript/es6-declarations' }],
    },
  },
};
```

مصدر JSON واحد وثلاثة مخرجات. بلا مزامنة يدوية. وتستقرّ [صيغة مجموعة Design Tokens المجتمعية (DTCG)](https://www.designtokens.org/TR/2025.10/format/) كمعيار للتبادل، لذا إذا بدأت من الصفر ففكّر في التأليف بهذه الصيغة منذ البداية.

### Treating tokens as API (التعامل مع الرموز كواجهة برمجة)

هذا هو التحوّل الذهني المهم: *أسماء* الرموز و*أدوارها الدلالية* هي سطح واجهة برمجة التطبيقات لديك. `--acme-color-primary` عقد. وإعادة تسميته أو تغيير معناه تغيير كاسر، تمامًا كإعادة تسمية معامل دالة. انشر بيانات وصفية للحالة قابلة للقراءة آليًا (`active`, `deprecated`, `deleted`) إلى جانب رموزك حتى تستطيع الفرق المستهلكة فحص الإهمالات قبل أن تصبح أعطالًا.

## Shared components (مكوّنات مشتركة)

تمنحك الرموز اتساقًا في الألوان والتباعد. وتمنحك **components (المكوّنات)** اتساقًا في التفاعل والتخطيط. والسؤال هو كيف توصل هذه components إلى مستودعات قد تستخدم أطر عمل مختلفة.

### Web Components for portability (مكوّنات الويب لقابلية النقل)

في بيئة متعددة المستودعات تتمتع فيها الفرق باستقلالية في اختيار إطار العمل، تقلّل **مكوّنات الويب** الارتباط القسري بإطار واحد. فمكوّن مبني على Lit يعمل في React وVue وSvelte وHTML العادي:

```typescript
// @acme/ui/src/acme-button.ts
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('acme-button')
export class AcmeButton extends LitElement {
  @property() variant: 'primary' | 'secondary' | 'danger' = 'primary';
  @property({ type: Boolean }) disabled = false;

  static styles = css`
    button {
      font-family: var(--acme-font-sans);
      border-radius: var(--acme-radius-md);
      border: 1px solid transparent;
      padding: var(--acme-space-2) var(--acme-space-4);
      background: var(--acme-color-primary);
      color: #fff;
    }
    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    button.secondary {
      background: var(--acme-color-surface);
      color: var(--acme-color-text);
      border-color: var(--acme-color-border);
    }
    button.danger {
      background: var(--acme-color-danger);
    }
  `;

  render() {
    return html`
      <button class="${this.variant}" ?disabled=${this.disabled}>
        <slot></slot>
      </button>
    `;
  }
}
```

الاستهلاك مجرد HTML:

```html
<acme-button variant="primary">Save</acme-button>
<acme-button variant="danger" disabled>Delete</acme-button>
```

لاحظ كيف يستهلك component الرموز عبر الخصائص المخصصة في CSS. يعبر عقد السمة *عبر* حدود Shadow DOM دون أي ربط خاص بإطار عمل. ويمكن لفرق React استخدام مغلّفات `@lit/react` لتجنّب احتكاك التوافق مع العناصر المخصصة.

لكن المقايضة في مكوّنات الويب حقيقية: تغليف Shadow DOM يعني أن المستهلكين لا يستطيعون إعادة تصميم الأجزاء الداخلية ما لم تُعرّضها صراحةً عبر `::part()`. وهذه ميزة عندما تريد اتساقًا صارمًا، ومصدر إحباط عندما تحتاج الفرق إلى تخصيص مشروع. اعرض أسطح تنسيق محدودة ومُعتمدة ووثّقها كواجهة برمجة.

### Tailwind presets for utility-first repos (قوالب Tailwind المسبقة لمستودعات التصميم بالأدوات المساعدة)

إذا كانت مستودعاتك تستخدم Tailwind، فإن إعدادًا مسبقًا مشتركًا يحافظ على اتساق لوحة فئات الأدوات المساعدة:

```typescript
// @acme/tailwind-preset/index.ts
import type { Config } from 'tailwindcss';

export const acmePreset: Config = {
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#2563eb', hover: '#1d4ed8' },
        danger: '#dc2626',
        surface: { DEFAULT: '#ffffff', raised: '#f8fafc' },
      },
    },
  },
};
```

```typescript
// tailwind.config.ts in each repo
import { acmePreset } from '@acme/tailwind-preset';
import type { Config } from 'tailwindcss';

export default {
  presets: [acmePreset],
  prefix: 'cart-',
  content: ['./src/**/*.{ts,tsx,svelte,html}'],
} satisfies Config;
```

استخدم بادئة لكل تطبيق (`cart-`, `settings-`, `admin-`) لتفادي تعارض الفئات إذا جُمعت هذه الواجهات معًا يومًا ما.

## CSS isolation (عزل CSS)

تعارض الأنماط عبر حدود الفرق أحد أكثر مصادر الأخطاء البصرية شيوعًا في البيئات متعددة التطبيقات. وتتعامل معه استراتيجية عزل طبقية:

**وحدات CSS (CSS Modules)** للنطاق الافتراضي على مستوى التطبيق — يحصل كل مكوّن على أسماء فئات محلية النطاق دون أي كلفة وقت تشغيل:

```css
/* CartItem.module.css */
.wrapper {
  display: flex;
  gap: var(--acme-space-4);
  padding: var(--acme-space-4);
  background: var(--acme-color-surface);
  border-radius: var(--acme-radius-md);
}
```

**طبقات التتالي في CSS (cascade layers)** لترتيب حتمي — عندما توجد مصادر متعددة للأنماط (الرموز، وإعادة التصفير، وشفرة التطبيق)، تُلغي الطبقات التخمين في الأولوية:

```css
@layer tokens, reset, app;

@layer tokens {
  :root {
    --acme-color-primary: #2563eb;
  }
}

@layer reset {
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
  }
}
```

**Shadow DOM** للمكوّنات المشتركة عالية العزل — عندما يجب ألا يتأثر مكوّن إطلاقًا بالأنماط المحيطة. وهذا هو نهج مكوّنات الويب المذكور أعلاه.

يمنحك الجمع بينها نطاقًا على مستوى التطبيق، وترتيب تتالٍ متوقعًا عبر الطبقات، وتغليفًا صارمًا حيث تحتاج إليه.

## Visual regression in CI (اختبارات الانحدار البصري في CI)

ينبغي أن يشغّل كل مستودع اختبارات بصرية على مكوّناته. كما ينبغي أن تشغّل مستودعات المنصة *أيضًا* اختبارات للعرض المُركّب تتحقق مما يراه المستخدمون فعلًا عندما تظهر تطبيقات متعددة معًا.

تتولى **Chromatic** حالة component المعزول:

```json
{
  "scripts": {
    "chromatic": "chromatic --project-token=CHROMATIC_PROJECT_TOKEN"
  }
}
```

بالنسبة للعروض المُركّبة، تحتاج إلى قصة Storybook أو صفحة اختبار تُركّب شرائح تطبيق متعددة معًا:

```typescript
import { mountCart } from 'cart-mfe/mount';
import { mountHeader } from 'header-mfe/mount';
import { useEffect, useRef } from 'react';

export const ComposedDashboard = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const cartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const headerCleanup = mountHeader(headerRef.current!, {
      user: { name: 'Demo User' },
    });
    const cartCleanup = mountCart(cartRef.current!, {
      items: [{ id: '1', name: 'Item', price: 25 }],
    });
    return () => {
      headerCleanup.unmount();
      cartCleanup.unmount();
    };
  }, []);

  return (
    <div>
      <div ref={headerRef} />
      <div ref={cartRef} />
    </div>
  );
};
```

و**Playwright** لاختبار اللقطات (snapshot) للنتيجة المُركّبة:

```typescript
import { test, expect } from '@playwright/test';

test('composed view matches snapshot', async ({ page }) => {
  await page.goto('/dashboard');
  await page.waitForSelector('[data-mfe="header"]');
  await page.waitForSelector('[data-mfe="sidebar"]');
  await expect(page).toHaveScreenshot('dashboard-composed.png', {
    maxDiffPixelRatio: 0.01,
  });
});
```

## Enforcing consistency at build time (فرض الاتساق وقت البناء)

التوثيق يُتجاهل. أما قواعد الفحص (lint) فلا.

### Token enforcement with Stylelint (فرض الرموز باستخدام Stylelint)

امنع قيم الألوان المكتوبة مباشرة بفرض استخدام الرموز:

```javascript
// .stylelintrc.js
module.exports = {
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    'scale-unlimited/declaration-strict-value': [
      ['/color/', 'background-color', 'border-color'],
      {
        ignoreValues: ['transparent', 'inherit', 'currentColor', 'none'],
        disableFix: true,
        message: 'Use var(--acme-color-*) token values.',
      },
    ],
  },
};
```

### Component policy with ESLint (سياسة المكوّنات باستخدام ESLint)

امنع عناصر HTML الخام عند وجود مكوّن في design system:

```javascript
module.exports = {
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (node.name.name === 'button') {
          context.report({
            node,
            message: 'Use shared DS Button component instead of raw <button>.',
          });
        }
      },
    };
  },
};
```

تعيش هذه القواعد في حزم إعدادات فحص مشتركة يثبّتها كل مستودع. ويفرضها CI. ولا يحتاج أحد إلى تذكّر السياسة — يفشل البناء إذا خالفتها.

## The governance model (نموذج الحوكمة)

لا تنجح الأدوات التقنية إلا إذا دعمها النموذج التنظيمي. وهذا هو النمط الذي رأيته ينجح:

يملك **فريق منصة مركزي** العقود الشاملة: الرموز، ومخطط السمة والسياق، وسياسة التبعيات المشتركة، وخط أساس إمكانية الوصول، وأدوات الفرض (إعدادات الفحص، وقوالب CI، وبنية الاختبار). ويتعاملون مع design system كمنتج له خارطة طريق واتفاقيات مستوى خدمة، لا كمشروع جانبي يصونه أحدهم حين يتوفر لديه وقت.

وتملك **فرق المنتجات الاتحادية** تنفيذ ميزاتها ضمن تلك العقود. ولديها استقلالية كاملة في مستودعاتها وأطر عملها وجداول نشرها. والقيود هي أن تستهلك الرموز المشتركة، وتستخدم components المشتركة حيث توجد، وتجتاز فحوصات CI التي تفرض الحدود.

ويحلّ **مجلس حوكمة** الخلافات حول القرارات على مستوى العقود واستثناءات سياسة الإصدارات. يبدو هذا بيروقراطيًا، لكنه عمليًا اجتماع شهري يسأل فيه أحدهم «هل يمكننا كسر اسم هذا الرمز؟» فتقرر المجموعة ما إذا كانت كلفة الترحيل تستحق ذلك.

عناصر الحوكمة الجوهرية:

- **عقد سياق المنصة**: السمة، واللغة، والاتجاه، والكثافة، وتفضيلات إمكانية الوصول.
- **عقد أولوية التنسيق**: ترتيب الطبقات وسياسة التجاوز.
- **عقد مشاركة التبعيات**: ما هو مشترك، وكيف، وبأي ضمانات توافق.
- **سياسة الاستثناءات**: المالك، وتاريخ الانتهاء، ومسار المعالجة لكل استثناء.

المبدأ: لامركزية تسليم الميزات، ومركزية العقود وأدوات الفرض. وفرضها عبر CI، لا عبر وثائق السياسات وحدها.

## Versioning and migration (الإصدارات والترحيل)

ضع إصدارات *للعقود*، لا للحزم فقط. وتشمل أسطح عقودك:

- مخطط الرموز ومعناها الدلالي.
- واجهات برمجة components وأسطح التنسيق المعتمدة (أسماء `::part()`، وخُطّافات الخصائص المخصصة في CSS).
- واجهات برمجة السمة والسياق.
- مخططات الأحداث والقياس عن بُعد المستخدمة عبر التطبيقات.

استخدم semver مع إعلان واجهة برمجة عامة. واحتفظ بنوافذ توافق طويلة لعقود المنصة — ادعم الإصدار N و N-1 على الأقل حيثما أمكن. وانشر جداول زمنية للإهمال بتواريخ ومسارات ترقية، لا مجرد «هذا مهمَل، حظًا سعيدًا».

أما خط أساس أدوات الترحيل:

- **أدوات التحويل البرمجي (Codemods)** للترحيلات الميكانيكية لواجهات البرمجة والرموز (jscodeshift لـ JS/TS، وإضافات PostCSS لـ CSS).
- **قواعد الفحص** التي تُعلّم الرموز المهمَلة والأنماط المضادة مع مسارات إصلاح تلقائي.
- **أدلة ترحيل لكل معمارية**، لا مجرد سجلات تغييرات للحزم.

فريق design system في Atlassian مرجع جيد هنا — فقد استثمروا بكثافة في حوكمة الرموز القائمة على دورة الحياة مع أدوات الترحيل والفحص والتحويل البرمجي. والدرس: تنجح ترحيلات المؤسسات بالأتمتة، لا بالتوثيق وحده.

## Quality at the composed level (الجودة على المستوى المُركّب)

تتطلب جودة تجربة المستخدم الموزعة تحققًا طبقًا:

- **اختبارات العقود**: توفر الرموز، وشكل السياق، وفحوصات سياسة التبعيات.
- **اختبارات الشرائح**: سلوك component وإمكانية الوصول بمعزل عن غيره.
- **اختبارات التكامل المُركّبة**: التوجيه بين الشرائح، وترتيب التركيز، وانتشار السمة.
- **الانحدار البصري**: السمة الأساسية، والكثافة، ومتغيرات التباين.

فيما يخص إمكانية الوصول، توافق مع WCAG 2.2 وWAI-ARIA 1.2. وتعامل مع مصائد لوحة المفاتيح وعيوب فقدان التركيز كمانعات إصدار. و — وهذا الجزء الذي يغفله الناس — تحقق من إمكانية الوصول في بيئات *مُركّبة*، لا في قصص Storybook المعزولة فقط. فقد يكون مكوّن سليمًا تمامًا في إمكانية الوصول بمعزل عن غيره ومعطلًا كليًا عند تركيبه إلى جانب ثلاثة تطبيقات أخرى تتصارع كلها على التركيز.

لسلامة الإصدار، أطلق كل الإصدارات المؤثرة في العقود على أساس كناري. وقيّمها في مقابل ميزانيات صريحة للأخطاء والأداء وإمكانية الوصول. واحتفظ بأدلة تشغيل للحوادث تعطي الأولوية للتخفيف وبمسارات تراجع مُختبرة (إرجاع خريطة الاستيراد، وتعطيل الريموت، ومفتاح إيقاف علم الميزة).

## What to measure (ما ينبغي قياسه)

- **توزيع إصدارات design system** عبر التطبيقات — إلى أي حد أنت مشظّى؟
- **الزمن الوسيط للتبني** لإصدار رئيسي أو ثانوي من design system.
- **معدل العيوب عبر المستودعات** المرتبط بالتنفيذات المتباعدة.
- **الجهد الهندسي** المصروف على عمل منصّي مكرر.
- **وتيرة النشر ومعدل فشل التغييرات** (مقاييس DORA المعيارية).
- **الأداء على مستوى المسار** (TTFB، FCP، INP) لرحلات المستخدم الحرجة.

## Investment guide (دليل الاستثمار)

| الاستراتيجية | الدور | الاستثمار |
| --- | --- | --- |
| الرموز (خصائص CSS المخصصة) | عقد بصري مطلوب | منخفض |
| Style Dictionary | إخراج الرموز لعدة أهداف | متوسط |
| مكوّنات مشتركة (Lit/Web Components) | اتساق واجهة المستخدم عبر المستودعات | متوسط–مرتفع |
| إعداد Tailwind مسبق ببادئة التطبيق | توحيد المنهج القائم على الأدوات المساعدة | منخفض |
| وحدات CSS + طبقات التتالي | عزل الأنماط والتحكم في التتالي | منخفض |
| Chromatic وPlaywright | سلامة الانحدار البصري | متوسط |
| فرض الفحص (Stylelint + ESLint) | الامتثال للعقود في CI | متوسط |

## When this pattern fits (متى يناسب هذا النمط)

- التطبيقات مستقلة تشغيليًا لكن ينبغي أن تبدو وتُحَسّ متماسكة.
- تحتاج الفرق استقلالية كاملة في repository والإصدار.
- التركيب وقت التشغيل غير ضروري أو غير مرغوب.
- تستطيع المؤسسة إدامة فريق منتج لـ design system.

## When to avoid it (متى نتجنبه)

- تحتاج إلى تغييرات سلوكية منسّقة ومتكررة عبر التطبيقات.
- لا تستطيع المؤسسة صيانة فريق مخصص لـ design system. (وبدونه تتعفن العناصر المشتركة وتلتف الفرق حولها.)

## Lessons from the field (دروس من الميدان)

**IBM Carbon**: قوي في التواصل الصريح حول الترحيل والإهمال. والدرس القابل للنقل هو أن إعادة تشكيل الحزم تحتاج تواريخ ومسارات بديلة وإرشادات خاصة بكل مستهلك — لا مجرد مدخل في سجل التغييرات.

**Shopify Polaris**: خطوة استراتيجية نحو حدود مستقلة عن إطار العمل باستخدام مكوّنات الويب. والدرس هو أن حدود مكوّنات الويب قد تحسّن التبني في المؤسسات متعددة التقنيات، لكن فترات الانتقال تشظّي مصدر الحقيقة ما لم تُمركز عقود الرموز أولًا.

**نظام تصميم Atlassian**: حوكمة رموز قائمة على دورة الحياة مع أدوات ترحيل وفحص وتحويل برمجي على نطاق واسع. والدرس هو أن التحكم المركزي في المساهمات قد يخنق الإنتاجية دون مسارات توسعة واضحة لفرق المنتجات.

**GitHub Primer**: معايير عالية الجودة للمساهمات والتوثيق. والدرس هو أن الأسس المستقرة مع عمليات مراجعة صارمة تحسّن الاتساق على المدى الطويل، حتى وإن أبطأت دورة المساهمة الأولية.

النمط المشترك بين الحالات: وضوح العقود مع أدوات الترحيل مع انضباط النشر التشغيلي هي الصيغة المتينة. ولا يغني أي قدر من تلميع Figma عن هذه الأمور الثلاثة.

---

## TL;DR (الخلاصة السريعة)

*ملاحظة: تحتوي مجموعة الشرائح الحالية بالفعل على شريحة «حوكمة design system». وتوفّر الشرائح أدناه عمقًا إضافيًا لهذا القسم.*

### Governance that scales (حوكمة تتوسّع)

> القواعد بلا أدوات مجرد اقتراحات.

- **قواعد الفحص** تفرض استخدام الرموز واصطلاحات واجهة برمجة components وقت البناء.
- **اختبارات الانحدار البصري** (Chromatic، Percy) تلتقط التغييرات البصرية غير المقصودة في CI.
- **سير عمل الإهمال** — علّم الأنماط القديمة، ووفّر أدوات تحويل، وحدّد جداول الإزالة.
- **لوحات التبني** — تتبّع أي التطبيقات تستخدم أي الإصدارات. واعرف أين يتراكم الدين.

**مكدّس الحوكمة:**

1. الرموز ← تفرضها قواعد الفحص
2. components ← يفرضها الانحدار البصري + اختبارات إمكانية الوصول
3. الأنماط ← تفرضها قواعد فحص معمارية + مراجعة الشفرة
4. المساهمة ← تفرضها عملية RFC + اتفاقية مستوى خدمة على المراجعات
