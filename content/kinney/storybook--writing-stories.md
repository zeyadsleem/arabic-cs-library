---
title: "How to Write a Story (كيف تكتب قصة)"
lang: ar
source: "https://stevekinney.com/courses/storybook/writing-stories"
---

فكّر في هذا المكوّن البسيط جدًّا للزرّ. لنفترض أن هذا الملف موجود في `src/components/button.tsx`.

```typescript
import { ComponentProps } from 'react';

type ButtonProps = ComponentProps<'button'>;

export const Button = (props: ButtonProps) => {
  return <button {...props} />;
};
```

ثم سننشئ أول **story (القصة)** لنا تُسمّى — دون مفاجأة — `button.stories.tsx`.

أولًا، استورد النوعين `Meta` و`StoryObj` لتحصل على الإكمال التلقائي الرائع في **stories (القصص)** TypeScript وكذلك الأمان النوعي المسؤول.

```typescript
import type { Meta, StoryObj } from '@storybook/react';
```

ثم، لنستورد مكوّنًا. في هذه الحالة، مكوّن `Button`.

```typescript
import { Button } from './button';
```

يحتوي التصدير الافتراضي، `Meta`، على البيانات الوصفية الخاصة بـstories هذا المكوّن. ويتحكّم حقل العنوان في مكان ظهور stories في الشريط الجانبي.

```typescript
const meta: Meta<typeof Button> = {
  title: 'Button',
  component: Button,
};

export default meta;
```

كل تصدير باسم هو story. وستحتاج إلى تصدير واحد على الأقل باسم إن أردت أن ترى أي شيء.

```typescript
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  render: () => <Button>Button</Button>,
};
```

في المجموع، ينبغي أن تبدو قصتك شيئًا كهذا:

```typescript
import type { Meta, StoryObj } from '@storybook/react';

import { Button } from './button';

type Story = StoryObj<typeof Button>;

const meta: Meta<typeof Button> = {
  title: 'Button',
  component: Button,
};

export default meta;

export const Primary: Story = {
  render: () => <Button>Button</Button>,
};
```

إن شغّلت Storybook باستخدام `npm run storybook`، فسترى شيئًا مثل ما يلي:

story زرّ أساسية في Storybook. ليست شيئًا يُذكر للنظر إليه، لكنها أول story لنا، وأظن أننا كان علينا البدء من مكان ما، أليس كذلك؟

## Using `args` (استخدام `args`)

بدلًا من تصيير المكوّن نفسه، يمكنك أن تختار استخدام كائن `args` سيُستخدم كخصائص (`props`) للمكوّن المصيَّر في story. وهذا يستفيد من [صيغة story المكوّن في Storybook](https://storybook.js.org/docs/api/csf).

```typescript
export const Primary: Story = {
  args: {
    children: 'Button',
  },
};
```

ستلاحظ أن بإمكانك ضبط الخصائص (`props`) في تبويب **Controls (التحكّم)**.

![تنفيذ أساسي للتحكّم في Storybook](/images/kinney/60d2c9b175606449.webp)

## Our base button (زرّنا الأساسي)

فيما يلي النتيجة النهائية لزرّنا في هذه المرحلة:

```typescript
import type { Meta, StoryObj } from '@storybook/react';

import { Button } from './button';

type Story = StoryObj<typeof Button>;

const meta: Meta<typeof Button> = {
  title: 'Button',
  component: Button,
};

export default meta;

export const Primary: Story = {
  args: {
    children: 'Button',
  },
};
```

في الوقت الحالي، لا يفعل مكوّن `Button` لدينا شيئًا يُذكر وشكله *قبيح حقًّا*. لنُضِف شيئًا إلى الزرّ. لنُضِف بعض [الأنماط (variants)](https://stevekinney.com/courses/storybook/adding-variants) إلى story.
