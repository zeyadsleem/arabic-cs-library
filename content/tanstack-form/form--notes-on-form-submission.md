---
title: "Notes on Form Submission (ملاحظات على إرسال النموذج: المدخل والمخرَج والبيانات الوصفية)"
lang: ar
source: "https://www.youtube.com/watch?v=H2T21r5wu3g&t=5347s"
---

## What we will learn (ماذا سنتعلّم؟)

بنينا في الدروس السابقة استمارة تسجيل كاملة: حقولًا، ومصفوفة مهارات، وتحققًا من الصحة على مستوى الحقل وعلى مستوى النموذج. وكان الخيار `onSubmit` حاضرًا في `useForm` منذ البداية، لكنه لم يكن يفعل شيئًا يُذكر سوى الطباعة في `console`. في هذا الدرس نتوقّف عنده ونسأل سؤالًا واحدًا: ما الذي يصل إلى دالة الإرسال بالضبط؟

الجواب ليس بديهيًا. القيمة التي تصل ليست بالضرورة الشكل الذي يريده الخادم، لأن Zod قد يُخرج شكلًا مختلفًا عمّا أدخلته فيه. وقد لا يقع الإرسال أصلًا لأن المخطط يطلب حقولًا لم نرسمها بعد، فتبقى الاستمارة عاجزة بلا رسالة ظاهرة. وقد يحمل الإرسال معلومة إضافية تقول أي زر ضغط المستخدم. هذه الملاحظات الثلاث هي مادة الدرس، وهي التي تفصل استمارة «تعمل على الشاشة» عن استمارة جاهزة للربط بخادم.

## The validation that only starts on submit (التحقق الذي لا يبدأ إلا عند الإرسال)

في الفيديو يملأ المؤلف الاستمارة ويضغط الإرسال فلا يحدث شيء: لا طباعة، ولا رسالة خطأ. السبب المباشر أن المخطط يفرض قواعد على حقول لم تُرسم بعد: `email` و`city` و`state`. فالتحقق يفشل، لكن أحدًا لا يرى الفشل.

ولفهم لماذا لا نرى الفشل، نقرأ إعدادات التحقق في `useForm`:

```tsx
    validators: {
      onDynamic: formSchema,
    },
    validationLogic: revalidateLogic({
      mode: "submit",
      modeAfterSubmission: "blur",
    }),
```

هذان السطران يحدّدان توقيت التحقق لا قواعده. القيمة `mode: "submit"` تعني أن أول تحقق لا يقع قبل الإرسال، ثم ينتقل النموذج بعد أول إرسال إلى `modeAfterSubmission: "blur"` فيتحقق عند مغادرة كل حقل. هذا التوقيت مقصود: لا تريد أن تصرخ الاستمارة في وجه المستخدم قبل أن يكتب حرفًا واحدًا. لكن ثمنه أن الأخطاء تبقى محبوسة في حالة النموذج ما دام لا يوجد حقل يعرضها. والحقول التي تشكو منها (`email` و`city` و`state`) غير موجودة في الواجهة أصلًا، فلا مكان لرسالتها.

لذلك عُدِّل المخطط ليصير متوافقًا مع ما نرسمه فعلًا:

```tsx
    email: z.email("Invalid email address.").optional(),
    password: z.string().min(6, "Password should be at least 6 characters."),
    confirmPassword: z.string(),
    address: z.object({
      street: z.string().min(5, "Street should be at least 5 characters."),
      city: z
        .string()
        .min(2, "City should be at least 2 characters.")
        .optional(),
      state: z
        .string()
        .min(2, "State should be at least 2 characters.")
        .optional(),
      zipCode: z
        .string()
        .min(5, "Zip Code should be at least 5 characters.")
        .optional(),
    }),
```

صار `email` اختياريًا، وكذلك `city` و`state` و`zipCode`، وبقي `street` وحده إلزاميًا داخل `address` لأن له حقلًا فعليًا في الاستمارة. القاعدة العملية التي يتركها هذا الموقف: مخطط التحقق عقد بين الحالة والواجهة. كل حقل إلزامي في المخطط يجب أن يقابله حقل يرسمه المستخدم، وإلا تحوّل الإرسال إلى باب مغلق بلا مقبض. وإن كنت تعرف أن بعض الحقول ستُضاف لاحقًا، فاجعلها اختيارية الآن بدل أن تعطّل النموذج كلّه.

## What reaches `onSubmit` is the input (ما يصل إلى `onSubmit` هو المدخل)

بعد أن صار النموذج قابلًا للإرسال، ننظر في دالة الإرسال نفسها:

```tsx
export default function RegisterForm() {
  const form = useForm({
    ...formOpts,
    onSubmit: ({ value, meta }) => {
      console.log(value);
      console.log(formSchema.parse(value));
      console.log(meta);
    },
    validators: {
      onDynamic: formSchema,
    },
    validationLogic: revalidateLogic({
      mode: "submit",
      modeAfterSubmission: "blur",
    }),
  });
```

`onSubmit` تُنادى بعد نجاح التحقق، وتستقبل كائنًا فيه `value` أي القيم الحالية، و`meta` أي البيانات الوصفية التي سنعود إليها. والسطران الأولان يطبعان القيم مرتين: مرة كما تحفظها حالة النموذج، ومرة بعد تمريرها على `formSchema.parse`.

الفرق بين الطباعتين هو بيت القصيد. في Zod لا يتطابق دائمًا نوع المدخل (`input`) مع نوع المخرَج (`output`): فـ`z.coerce` يحوّل نصًّا إلى رقم، و`.transform` يبني كائنًا جديدًا من الكائن الذي جرى التحقق منه. وTanStack Form يتحقق بالمخطط لكنه يحتفظ بالقيم كما كتبها المستخدم، أي بالمدخل. لذلك قد تجد في `value` مصفوفة كائنات كاملة بينما يريد خادمك مصفوفة معرّفات فقط.

جرّب المؤلف هذا عمليًا: أضاف إلى المخطط تحويلًا يستبدل `skills` بمصفوفة معرّفات عبر `data.skills.map((skill) => skill.id)`، ثم أرسل الاستمارة. الطباعة الأولى بقيت تعرض الكائنات كما هي، لأنها المدخل. والطباعة الثانية، التي تمرّ على `formSchema.parse`، هي التي أعطت مصفوفة المعرّفات.

الحصيلة قاعدة واحدة: إن احتجت مخرَج المخطط فاطلبه صراحةً داخل `onSubmit`؛ لا تنتظره من `value`. وثمن هذا الطلب أن `parse` يرمي استثناءً إذا فشل التحقق، لكن `onSubmit` لا تُنادى إلا بعد نجاح التحقق، فليس المتوقّع أن يرمي هنا. ثم أزال المؤلف التحويل بعد التجربة لأنه كان يسبب أخطاء في بقية الاستمارة، وبقيت القاعدة نفسها قائمة.

## Metadata that says which button was pressed (بيانات وصفية تقول أي زر ضُغط)

الوسيط الذي تقبله `handleSubmit` ليس حدث المتصفّح وحده، بل يمكن أن يكون كائنًا حرًّا تمرّره أنت:

```tsx
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit({ key: "value" });
        }}
      >
```

`e.preventDefault()` يمنع السلوك الافتراضي للمتصفّح، وهو إعادة تحميل الصفحة عند إرسال نموذج HTML. بدون هذا السطر يخرج التطبيق من حالته الحالية ويعود فارغًا قبل أن ترى نتيجة الطباعة. أما الوسيط `{ key: "value" }` فيصل إلى دالة الإرسال داخل `meta`، وهو ما يطبعه السطر `console.log(meta)` في المقتطف السابق.

لماذا نحتاج هذه الحيلة؟ لأن الاستمارة قد تُرسل بأكثر من نيّة. زرّ «حفظ» وزرّ «حفظ ثم رجوع» يرسلان البيانات نفسها ويختلفان في ما يجب أن يحدث بعدها: البقاء في الصفحة أو الانتقال إلى أخرى. بدون بيانات وصفية تعرف أن الإرسال وقع، لكنك لا تعرف أي زر اختار المستخدم، فتُضطر إلى تخمين النيّة من الحالة أو إلى تكرار منطق الإرسال في زرّين.

الحل أن ينقل النداء من النموذج إلى الأزرار، فيحمل كل زر نيّته معه:

```tsx
        <form.Subscribe selector={(state) => state.canSubmit}>
          {(canSubmit) => (
            <div>
              <button
                disabled={!canSubmit}
                className="bg-yellow-500 text-black p-2 mt-4 disabled:opacity-40 disabled:cursor-not-allowed"
                type="submit"
                onClick={() => form.handleSubmit({ submitAction: "save" })}
              >
                Save
              </button>
              <button
                disabled={!canSubmit}
                className="bg-yellow-500 text-black p-2 mt-4 disabled:opacity-40 disabled:cursor-not-allowed"
                type="submit"
                onClick={() => form.handleSubmit({ submitAction: "goback" })}
              >
                Save & Go back
              </button>
            </div>
          )}
        </form.Subscribe>
```

`form.Subscribe` يقرأ `canSubmit` من حالة النموذج ويعيد التصيير عند تغيّره، فيُعطَّل الزرّان ما دامت الاستمارة غير صالحة. وهذا يفسّر أيضًا لون الزرّين الباهت في الصورة أدناه: `disabled` مضاف، و`disabled:opacity-40` يخفض الشفافية. أما `onClick` فيحمل نيّة الزر: `submitAction: "save"` أو `submitAction: "goback"`.

لاحظ أن النداءين موجودين معًا في هذا الفرع: واحد داخل `onSubmit` الخاص بعنصر `form` بقيمة ثابتة، وآخر داخل `onClick` بقيمة الزر. المؤلف في الفيديو ينوي حذف الأول والاحتفاظ بالثاني، وهذا ما يستحق أن تختبره بنفسك بطباعة `meta` عند كل إرسال لترى ما يصل من كل مسار.

## The result (النتيجة)

![استمارة التسجيل بعد الدرس: أربعة حقول نصية فارغة تعرض عناوينها، وقائمة المهارات الثلاث بمربّعات اختيار المستوى، وخانة الشروط غير محدَّدة، وزرّا الحفظ باهتان، وأسفلها لوحة تعرض قيم النموذج بصيغة JSON](/images/tanstack-form/form--notes-on-form-submission--submit-errors.png)

في الصورة نرى الاستمارة كما هي قبل أي إرسال ناجح. الحقول الأربعة الظاهرة فارغة وتحمل عناوينها فقط: `First Name` و`Street` و`Password` و`Confirm Password`، ولا يظهر حقل `lastName` لأن ظهوره مشروط بأن يكون `firstName` غير فارغ. تحت قسم `Skills` ثلاثة صفوف ثابتة هي `HTML` و`CSS` و`JavaScript`، لكل صف قائمة اختيار على `Beginner` وزر أحمر لحذفه، ثم زر `Add Skill`. خانة `Accept Terms` غير محدَّدة، ولهذا يبدو زرّا `Save` و`Save & Go back` باهتين لأن `canSubmit` ما زال `false`. لا تظهر أي رسالة خطأ تحت الحقول، وهذا متوقّع: التحقق لا يبدأ إلا عند الإرسال. وأسفل الاستمارة تعرض لوحة `values` القيم الحالية كما هي في الحالة: نصوص فارغة، وكائن `address` فيه `street` وحدها، ومصفوفة المهارات الثلاث بمعرّفاتها ومستوياتها، و`acceptTerms` بقيمة `false`. بمجرد ملء الحقول الإلزامية وتحديد الشروط يتحوّل الزرّان إلى الحالة الفعّالة، ويصبح الضغط عليهما طريقًا إلى `onSubmit` وما تطبعه.

## Try it yourself (جرّب بنفسك)

1. املأ الحقول الإلزامية وحدّد `Accept Terms`، ثم اضغط `Save` وراقب `console`: ستجد القيم كاملة، ثم مخرَج `formSchema.parse`، ثم `meta` وفيه `submitAction`.
2. أزل `console.log(value)` وابقِ على `formSchema.parse(value)` وحدها، ثم قارن ما يظهر عند إضافة `.transform` إلى المخطط يحوّل `skills` إلى معرّفات.
3. اطبع `meta` من النداءين معًا، من `onSubmit` النموذج ومن `onClick` الزر، ثم احذف النداء الأول وتحقق من الفرق.
4. أضف زرًّا ثالثًا بنيّة `submitAction: "draft"`، ثم عالج القيم الثلاث داخل `onSubmit` بشرط واحد يوزّع السلوك.
5. أعد `email` إلزاميًا في المخطط دون إضافة حقل له، وأرسل الاستمارة لتتأكد أن الفشل سيعود صامتًا كما في بداية الدرس.

## References (المراجع)

- [فيديو الدرس: Notes on Form Submission](https://www.youtube.com/watch?v=H2T21r5wu3g&t=5347s)
- [شيفرة الدرس: فرع submission](https://github.com/alialaa/tanstack-form-course/tree/submission)
- [التوثيق الرسمي: معالجة الإرسال في TanStack Form](https://tanstack.com/form/latest/docs/framework/react/guides/submission-handling)
- [التوثيق الرسمي: نظرة عامة على TanStack Form](https://tanstack.com/form/latest/docs/framework/react/overview)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن درس «Notes on Form Submission» في دورة TanStack Form التي يقدّمها علي علاء؛ والشيفرة فيه من فرع المستودع الأصلي، والروابط تشير إلى المصدر الرسمي.
