---
title: "Creating Reusable Group of Fields with Withfieldgroup Hoc (بناء مجموعة حقول قابلة لإعادة الاستعمال باستخدام `withFieldGroup`)"
lang: ar
source: "https://www.youtube.com/watch?v=H2T21r5wu3g&t=7864s"
---

## What we will learn (ماذا سنتعلّم؟)

أنقذنا `withForm` الملفّ الرئيسي من التضخّم: نقلنا قسم المهارات إلى مكوّن مستقل، فصار النموذج يعرض ترتيب أقسامه بدلًا من تفاصيلها. لكنّ هذا الحلّ له شرط لم نتحدّث عنه صراحة: القسم المنقول مرتبط بهذا النموذج وحده. تذكّر أنّنا بسطنا `...registerFormOpts` داخل `withForm`، وهذه الخيارات هي التي جعلت `form` داخله يعرف شكل بيانات نموذج التسجيل. فإن حاولت استعمال `RegisterSkills` في نموذج آخر، ستحتاج إلى تمرير نموذج التسجيل نفسه؛ وإلّا اختلف الشكل ولم يعد النوع صحيحًا.

هذا مقبول حين يكون القسم خاصًّا بنموذج واحد، لكنّه عائق حين يتكرّر القسم بين نماذج مختلفة. خذ حقلَي كلمة المرور وتأكيدها: يحتاجهما نموذج التسجيل، ويحتاجهما نموذج تغيير كلمة المرور، ويحتاجهما أي نموذج استعادة. كتابتهما في كل نموذج تعني تكرار الواجهة والتحقّق معًا، وأي تعديل على قاعدة الطول أو رسالة عدم التطابق يجب أن يُكرّر في كل موضع.

لهذا يقدّم `createFormHook` تصديرًا ثالثًا: `withFieldGroup`. هو يشبه `withForm` في الشكل، ويختلف عنه في النيّة: لا يربط القسم بنموذج معيّن، بل يصف مجموعة حقول تعرف حقولها وقواعدها، ثم تُركَّب في أي نموذج مع تحديد موقعها فيه.

## Creating the group (إنشاء المجموعة)

نضعها خارج مجلد النموذج، في `src/components/form/PasswordFields.tsx`، لأنّها لم تعد ملكًا لنموذج التسجيل:

```tsx
import { withFieldGroup } from "@/hooks/form";
import * as z from "zod";

export const passwordsSchema = z
  .object({
    password: z.string().min(6, "Password should be at least 6 characters."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // Optional: specifies where the error should appear
  });

const defaultValues: z.infer<typeof passwordsSchema> = {
  password: "",
  confirmPassword: "",
};

export const PasswordFields = withFieldGroup({
  defaultValues,
  render: function Render({ group }) {
    return (
      <>
        <group.AppField name="password">
          {(field) => {
            return (
              <field.TextInput
                label="Password"
                id="password"
                type="password"
                description="Your password (must be at least 8 characters long)"
              />
            );
          }}
        </group.AppField>

        <group.AppField name="confirmPassword">
          {(field) => {
            return (
              <field.TextInput
                label="Confirm Password"
                id="confirmPassword"
                type="password"
                description="Confirm your password."
              />
            );
          }}
        </group.AppField>
      </>
    );
  },
});
```

قارن هذا الكائن بما مرّرناه إلى `withForm` في الدرس الماضي. هناك بسطنا خيارات نموذج قائم؛ وهنا نمرّر `defaultValues` خاصّة بالمجموعة. هذا الفرق هو كل شيء: `withFieldGroup` لا يعرف نموذجًا بعينه، فيحتاج أن يعرف شكل بياناته من نفسه. ومن هنا يستمدّ أنواعه، فيصير `name="password"` مقبولًا و`name="passwrod"` مرفوضًا.

ثم يأتي `render`، ويأخذ هذه المرّة `group` بدل `form`. الكائن `group` يشبه النموذج في ما يخصّ الحقول: له `AppField` و`Field`، فتكتب بداخله كما تكتب في النموذج تمامًا. لاحظ أنّنا استعملنا `group.AppField` لا `form.AppField`؛ السبب أنّ هذا الملفّ لا يملك نموذجًا، بل يملك وصفًا لحقول ستُلحق بنموذج ما وقت التركيب.

واخترنا إرجاع جزء مجرّد (`<>`) بدل عنصر حاوية، فالمجموعة لا تفرض على النموذج المستضيف أي تخطيط. الحاوية الحقيقية موجودة في النموذج (`FieldGroup`)، والمجموعة تضيف حقولها داخلها. هذا التفصيل الصغير يُبقي المجموعة قابلة للتركيب في أي مكان دون أن تُفسد التباعد بين الحقول.

## The validation lives in the group (التحقّق يسكن المجموعة)

لاحظ أنّ الملفّ يُصدّر `passwordsSchema` وليس النوع فقط. هذا قرار جوهري، ويُفهم بمقارنة ما كان يحدث قبل النقل.

في السابق كان التحقّق في `registerFormSchema`: قاعدة الطول، و`refine` الذي يقارن الكلمتين. فحين نستعمل الحقلين في نموذج آخر، نضطرّ إلى إعادة كتابة القاعدتين هناك، لأنّ التحقّق يعيش على مستوى النموذج لا على مستوى الحقول. والنتيجة أنّ نموذجين قد يتفقان في الشكل ويختلفان في القاعدة بلا أن ينتبه أحد.

بعد النقل صار التحقّق في مكان واحد مع الحقول التي يخصّها. وأمّا النموذج المستضيف فيوسّع قاعدته بدل أن يعيد كتابتها:

```tsx
    skills: z.array(
      z.object({
        name: z.string(),
        id: z.string(),
        level: z.enum(["beginner", "intermediate", "expert"]),
      })
    ),
  })
  .and(passwordsSchema);
```

`and` هنا تعني الجمع بين قاعدتين: حقول النموذج، ثم حقول كلمة المرور بقاعدتها. فالنتيجة كائن واحد فيه `firstName` و`skills` و`password` و`confirmPassword`، ومعها شرط التطابق. ولهذا بقي `defaultValues` في الملفّ نفسه يحتوي `password` و`confirmPassword`، لأنّ نوعه مشتقّ من القاعدة المجموعة. ومن استعمل `zod` من قبل يعرف أنّ `and` تقابل التقاطع، وأنّ البديل `.extend(...)` يعمل أيضًا حين تكون القاعدة كائنًا لا يحتوي `refine`.

## Putting the group into the form (تركيب المجموعة في النموذج)

في ملفّ النموذج يُضاف الاستيراد، ثم يُوضع المكوّن في الموضع الذي كان يحتوي الحقلين:

```tsx
            <PasswordFields
              form={form}
              fields={{
                password: "password",
                confirmPassword: "confirmPassword",
              }}
            />
```

هاتان الخاصيتان هما عقد التركيب. `form` هي النموذج المستضيف، وهي التي تجعل الحقول تكتب في حالته. أمّا `fields` فهي الخريطة التي تربط اسم الحقل داخل المجموعة بمساره الكامل في بيانات النموذج.

ولماذا نحتاج خريطة أصلًا ما دامت الأسماء متطابقة هنا؟ لأنّها قد لا تتطابق. تخيّل نموذجًا يخزّن كلمة المرور داخل كائن فرعي، فيكون المسار `passwordsData.password`. في هذه الحالة تكتب `fields={{ password: "passwordsData.password", confirmPassword: "passwordsData.confirmPassword" }}` فتعمل المجموعة كما هي بلا تعديل حرف. ولو كانت أسماء الحقول داخل المجموعة مختلفة لَكَتبت المفتاح باسمها الداخلي والقيمة بمسارها في النموذج. الخريطة إذن ليست حشوًا: هي التي تفصل «ما تعرفه المجموعة عن نفسها» عن «أين تسكن في هذا النموذج بالذات».

وإن احتاجت المجموعة إلى شيء من مستوى النموذج — مثل الاشتراك في `canSubmit` لتعطيل زرّ داخلها — فالمسار موجود عبر `group.form`. تقرأ منه `group.form.store` وتشترك بـ`useStore` كما تفعل في أي مكوّن آخر، لأنّ `group.form` هو النموذج الحقيقي المستضيف لا نسخة منه. وهذا أيضًا دليل على أنّ المجموعة ليست نموذجًا مصغّرًا: لا حالة خاصّة بها، ولا `useAppForm` داخلها.

## So what is the difference between the two tools? (ما الفرق بين الأداتين إذن؟)

الخلاصة في جملة واحدة: `withForm` تقول «هذا قسم من نموذجي»، و`withFieldGroup` تقول «هذه حقول أعرفها، ضعني في نموذجك أينما شئت».

| السؤال | `withForm` | `withFieldGroup` |
|---|---|---|
| ما الذي يُمرَّر؟ | خيارات النموذج المستضيف | `defaultValues` خاصّة بالمجموعة |
| ما الذي يصل إلى `render`؟ | `form` | `group` |
| هل يعمل في نموذج آخر؟ | لا، إلّا بنموذج مطابق | نعم، مع خريطة `fields` |
| أين التحقّق؟ | على مستوى النموذج | داخل المجموعة، ويُوسَّع بـ`and` |
| متى تختاره؟ | قسم كبير خاص بنموذج واحد | حقول متكرّرة بين نماذج |

وقد يجتمع الاثنان في مشروع واحد بلا تعارض: المهارات بوصفها قسمًا من نموذج التسجيل، وكلمة المرور بوصفها مجموعة قابلة للنقل.

## The result (النتيجة)

![نموذج التسجيل بعد نقل حقلي كلمة المرور إلى مجموعة قابلة لإعادة الاستخدام: كلمتا مرور مختلفتان دون رسالة خطأ ظاهرة، ثم قسم المهارات ببطاقاته الثلاث وزر الإضافة، ثم زرّا الحفظ](/images/tanstack-form/form--creating-reusable-group-of-fields-with-withfieldgroup-hoc--password-mismatch.png)

اللقطة أُخذت بعد كتابة كلمة مرور من سبعة محارف وتأكيد من ستّة، أي حالتين مختلفتين. ومع ذلك لا تظهر رسالة خطأ تحت أيّ من الحقلين، وهذا متوقّع: النموذج يستعمل `revalidateLogic({ mode: "submit" })`، أي أنّ التحقّق لا يبدأ قبل أول إرسال، فلا يُطلب من المجموعة أن تعرض خطأً لم يُحسب بعد. اختبار التطابق الحقيقي يبدأ بعد الإرسال، وحينها تُعرض الرسالة التي عرّفناها في `passwordsSchema` تحت حقل التأكيد تحديدًا، لأنّ `path` في `refine` يشير إليه.

أمّا بقية الصفحة فلم تتغيّر: حقول الاسم واسم العائلة والشارع، ثم الحقلان الجديدان في موضعهما القديم، ثم المهارات الثلاث `HTML` و`CSS` و`JavaScript` بقوائمها وأزرار الإزالة، ثم خانة الموافقة وزرّا الحفظ. الشكل نفسه، والقواعد انتقلت من النموذج إلى المجموعة.

## Try it yourself (جرّب بنفسك)

1. غيّر المسارين في خاصية `fields` إلى `account.password` و`account.confirmPassword`، وأضف الحقول إلى قاعدة النموذج داخل كائن `account`، وتحقّق من عمل التحقّق.
2. سمّ الحقلين داخل المجموعة `pass` و`confirm`، ثم اربطهما بالمسارين الأصليين عبر الخريطة دون تعديل بقية النموذج.
3. أضف إلى المجموعة اشتراكًا في `group.form.state.canSubmit`، واعرض سطرًا يقول «النموذج جاهز للإرسال» عند تحقّقه.
4. أنشئ نموذجًا صغيرًا لاستعادة كلمة المرور، وركّب فيه `PasswordFields` مع القاعدة نفسها، ولاحظ أنّك لم تكتب أي قاعدة تطابق.
5. أزل `.and(passwordsSchema)` من قاعدة النموذج، وسجّل ما يحدث في الأنواع وفي التشغيل، ثم أعدها.

## References (المراجع)

- شرح الدرس في دورة TanStack Form: [Creating Reusable Group of Fields with withFieldGroup HOC](https://www.youtube.com/watch?v=H2T21r5wu3g&t=7864s)
- شيفرة الفرع الكامل: [مستودع الدورة — الفرع `withFieldGroup`](https://github.com/alialaa/tanstack-form-course/tree/withFieldGroup)
- التوثيق الرسمي لـ`withFieldGroup` وخريطة الحقول: [تركيب النماذج والمكوّنات](https://tanstack.com/form/latest/docs/framework/react/guides/form-composition)

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن درس «Creating Reusable Group of Fields with withFieldGroup HOC» في دورة TanStack Form التي يقدّمها علي علاء؛ والشيفرة فيه من فرع المستودع الأصلي، والروابط تشير إلى المصدر الرسمي.
