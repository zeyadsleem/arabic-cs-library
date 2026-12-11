---
title: "Objects and Arrays (الكائنات والمصفوفات والقيم المنطقية)"
lang: ar
source: "https://www.youtube.com/watch?v=H2T21r5wu3g&t=1842s"
---

## What we will learn (ماذا سنتعلّم؟)

كل ما بنيناه حتى الآن حقول مسطّحة: سلسلة نصّية واحدة يقابلها `input` واحد. لكن الاستمارة الحقيقية نادرًا ما تكون مسطّحة؛ فيها عنوان بريد كائن مستقلّ بذاته، وقائمة مهارات لا تعرف طولها قبل أن يملأها المستخدم، وموافقة على الشروط لا تحتمل إلا نعم أو لا. هذا الدرس يوسّع الاستمارة في الاتجاهات الثلاثة، ويكشف الفكرة الواحدة التي تربطها: `name` في `form.Field` ليس اسمًا حرًّا، بل مسار داخل القيم الافتراضية، ونوع هذا المسار هو ما يمنحك الإكمال التلقائي ويمنعك من كتابة حقل غير موجود.

سنبني حقل `address.street` المتداخل، ومصفوفة `skills` من كائنات نضيف إليها ونحذف منها ونعدّل مستوى كل عنصر، وحقل `acceptTerms` المنطقي بمربّع اختيار. وفي كل مرة ستجد أنّ ما تضيفه من شيفرة قليل، وأنّ العمل الحقيقي يقوم به نوع القيم الافتراضية.

## The explanation (الشرح)

### A field name is a path, not a label (اسم الحقل مسار، لا عنوان)

`form.Field` لا يطلب منك تسجيل الحقول مسبقًا، بل يطلب الاسم وحده. فحين يقع الحقل داخل كائن، لا تحتاج إلى حقل أب يحمل الكائن ثم حقل ابن داخله؛ تكتب المسار كاملًا وتفصل مستوياته بالنقاط. في استمارتنا `address` كائن من أربع سلاسل نصّية، وللوصول إلى `street` منه نكتب `address.street`:

```tsx
        <form.Field name="address.street">
          {(field) => (
            <div className="mb-4">
              <input
                className="bg-black text-white border border-white p-2 w-full"
                placeholder="Street"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </div>
          )}
        </form.Field>
```

لاحظ ثلاث نقاط. الأولى أنّ المقتطف لا يختلف في شيء عن حقل `firstName`: دالة تصيير، و`value` مربوط بـ`field.state.value`، و`handleChange` يكتب ما يكتبه المستخدم. النقاط في الاسم هي الفرق الوحيد، وهي التي تجعل `handleChange` يعدّل `address.street` داخل الكائن بدل أن ينشئ مفتاحًا جديدًا في أعلى القيم. الثانية أنّ `name` هنا ليس نصًّا حرًّا: TypeScript يشتقّ المسارات الممكنة من نوع القيم الافتراضية، فيقترح عليك `address.city` و`address.zipCode` ويرفض `adress.street` أو `address.stret`. الثالثة أنّ الكتابة بالمسار لا تُنشئ بنية موازية؛ البنية موجودة أصلًا في `defaultValues`، والحقل يقرأ منها ويكتب فيها. لذلك حين تكتب في هذا الحقل سترى التغيير داخل كائن `address` في الكتلة التي تطبع القيم أسفل الاستمارة.

### The `defaultValues` type is what makes this work (نوع `defaultValues` هو ما يجعل هذا يعمل)

المسارات لا تُشتقّ من فراغ، بل من نوع القيم الافتراضية. في هذا الفرع تُعلَن واجهة `RegisterForm` صراحةً، وفيها نوع المصفوفة كاملًا:

```tsx
  skills: Array<{
    name: string;
    id: string;
    level: "beginner" | "intermediate" | "expert";
  }>;
```

ثم تُعلَّن القيم الافتراضية بهذا النوع: `const defaultValues: RegisterForm`. هذا السطر هو ما يجعل بقية الدرس ممكنًا. لو تركت TypeScript يستنتج النوع وحده، لوسّع `level` من اتحاد ثلاث قيم إلى `string` عام، لأنّ القيمة الأولى `"beginner"` تُستنتج كنصّ عادي. حينها يقبل `pushValue` أيّ نصّ في المستوى، ويختفي التحقّق الذي يمنعك من كتابة مستوى غير موجود. النوع الصريح يحفظ أيضًا `age: number | undefined`، ويحفظ شكل عنصر المصفوفة، فيعرف الحقل الفرعي أنّ قيمته واحدة من ثلاث قيم لا أكثر.

أما القيم نفسها فتبدأ بثلاث مهارات جاهزة:

```tsx
  skills: [
    {
      name: "HTML",
      id: crypto.randomUUID(),
      level: "beginner",
    },
    {
      name: "CSS",
      id: crypto.randomUUID(),
      level: "beginner",
    },
    {
      name: "JavaScript",
      id: crypto.randomUUID(),
      level: "beginner",
    },
  ],
```

المعرّف هنا لا تحتاجه الاستمارة في شيء؛ فهي تتعامل مع المصفوفة بترتيبها لا بمعرّفاتها. لكنه ضروري لـReact حين نرسم الصفوف، لأنّه يعطي كل صفّ هوية ثابتة تبقى معه حتى لو تغيّر موضعه في المصفوفة. و`crypto.randomUUID()` يولّد معرّفًا فريدًا في المتصفّح دون أي مكتبة إضافية.

### `mode="array"` unlocks the array functions (`mode="array"` يفتح دوال المصفوفة)

حقل عادي يحمل قيمة ويغيّرها، وهذا لا يكفي لمصفوفة تريد إضافة صفوف وحذفها. لهذا يعلن الحقل عن طبيعته بالخيار `mode`:

```tsx
        <form.Field name="skills" mode="array">
          {(field) => {
            return (
              <div>
                Skills
                <div>
                  {field.state.value.map((skill, index) => (
```

هذا الخيار ليس تزيينًا: بدونه يبقى `field` حقلًا عاديًا لا يملك `pushValue` ولا `removeValue`، فإذا حاولت استدعاء أحدهما رفض TypeScript الشيفرة قبل أن تعمل. أما معه فيصبح `field.state.value` مصفوفة كاملة، ويمنحك كائن الحقل دوالًّا جاهزة للتعامل مع عناصرها، ونحن نستعمل منها اثنتين في هذا الدرس. ولاحظ أنّ القيمة تُقرأ من `field.state.value` مباشرة، ثم تُمرَّر على `map`؛ فكل ضغطة على زرّ الإضافة أو الحذف تغيّر المصفوفة، فيُعاد تصيير هذا الموضع وحده.

### The skill row: a sub-field and an index (صفّ المهارة: حقل فرعي وفهرس)

كل عنصر في المصفوفة كائن له `name` و`id` و`level`. نريد عرض الاسم، ووضع قائمة منسدلة تغيّر المستوى، وزرّ يحذف الصفّ. الاسم يُعرض كنصّ، أما المستوى فيحتاج حقلًا خاصًّا به داخل الصفّ:

```tsx
                    <div
                      key={skill.id}
                      className="flex items-center mb-2 gap-2"
                    >
                      <span>{skill.name}</span>
                      <form.Field name={`skills[${index}].level`}>
                        {(subField) => (
                          <select
                            className="bg-black text-white border border-white p-2 w-full"
                            value={subField.state.value}
                            onBlur={subField.handleBlur}
                            onChange={(e) => {
                              subField.handleChange(e.target.value as any);
                            }}
                          >
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="expert">Expert</option>
                          </select>
                        )}
                      </form.Field>
                      <button
                        className="bg-red-700 text-white p-1 ms-2"
                        onClick={() => field.removeValue(index)}
                      >
                        X
                      </button>
                    </div>
                  ))}
```

تأمّل الاسم: `` `skills[${index}].level` ``. القوسان المعقوفان هنا ليسا جزءًا من الصيغة، بل هما موضع إدخال قيمة في قالب نصّي؛ فالصفّ الأول يصير اسمه `skills[0].level`، والثاني `skills[1].level`. والقوسان المربّعان يعبّران عن فهرس مصفوفة، أما النقطة فتعبر عن خاصية كائن؛ ولهذا يختلف الشكل عن `address.street` الذي لا فهرس فيه. لو ثبّتنا الصفر لكانت كل القوائم المنسدلة تكتب في المهارة الأولى وحدها، ولهذا نأخذ `index` من `map` نفسها. وسمّينا كائن الحقل هنا `subField` تمييزًا له عن الحقل الأب، لكنه حقل كامل: له `state.value` و`handleChange` و`handleBlur` تمامًا كأي حقل آخر.

أما `key={skill.id}` فهي التي تربط الصفّ بهويته. لو استعملنا `index` مفتاحًا لكان الحذف من وسط القائمة كارثة صامتة: React يعيد استخدام العناصر بحسب موضعها، فيبقى مربّع الاختيار في مكانه بينما ينتقل الاسم إلى صفّ آخر. المعرّف الثابت يمنع هذا كله.

وزرّ الحذف لا يحتاج أكثر من سطر: `field.removeValue(index)`. الفهرس الذي حصلنا عليه من `map` هو نفسه الذي يطلبه `removeValue`، فتُحذف المهارة المعروضة في ذلك الصفّ بالذات، وتُعاد القائمة بلا هذا العنصر.

وفي `handleChange` تجد `e.target.value as any`. السبب أنّ عنصر `select` في HTML يعطي نصًّا عاديًّا، بينما نوع الحقل هو اتحاد ثلاث قيم محدّدة، فيرفض TypeScript النصّ العام. الصبّ هنا يسكت الفحص؛ والبديل الأنظف أن تتحقّق من القيمة قبل تمريرها، لكنّ الدرس يكتفي بالصبّ لأنّ الخيارات مكتوبة بيدك في الوسوم نفسها.

### Adding a new row (إضافة صفّ جديد)

بقي الطرف الآخر من المصفوفة: زرّ يضيف عنصرًا. الدالة المسؤولة هي `pushValue`، وتأخذ القيمة الجديدة كاملة:

```tsx
                <button
                  className="bg-yellow-700 text-black p-2"
                  onClick={() => {
                    field.pushValue({
                      name: `New Skill ${field.state.value.length + 1}`,
                      id: crypto.randomUUID(),
                      level: "beginner",
                    });
                  }}
                >
                  Add Skill
                </button>
```

القيمة هنا كائن كامل لا نصّ؛ وهذا طبيعي لأنّ عناصر مصفوفتنا كائنات، ولو مرّرت نصًّا لرفضه النوع. والاسم مبنيّ على طول المصفوفة الحالي زائد واحد، فلا يتكرّر العنوان ما دمت تضيف صفوفًا متتالية. والمستوى يبدأ `beginner`، ثم يغيّره المستخدم من القائمة المنسدلة؛ وفي تطبيق حقيقي قد تأتي هذه القيمة من الخادم، أما هنا فبيانات وهمية تكفي لإثبات السلوك.

### The boolean value: a checkbox (القيمة المنطقية: مربّع اختيار)

بقي نوع ثالث من القيم: `acceptTerms` وهي قيمة منطقية. الحقل يُعرَّف كأي حقل آخر، لكن عنصر الإدخال يختلف:

```tsx
        <form.Field name="acceptTerms">
          {(field) => {
            return (
              <div className="mb-4 mt-4">
                <label className="flex items-center gap-2">
                  <input
                    className="bg-black text-white border border-white p-2"
                    type="checkbox"
                    checked={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.checked)}
                  />
                  Accept Terms
                </label>
              </div>
            );
          }}
        </form.Field>
```

الفرق كلّه في سطرين. الأول أنّ مربّع الاختيار لا يقرأ `value` بل `checked`؛ فالقيمة المنطقية `false` لا تُعرض في `value` بأي شكل مفيد، بينما `checked` هي التي تضع العلامة أو تزيلها، وهي التي تجعل المربّع يعكس حالة الاستمارة بعد أيّ تغيير خارجي. والثاني أنّ `handleChange` يتلقّى `e.target.checked` لا `e.target.value`؛ لأنّ `value` في مربّع الاختيار سلسلة ثابتة هي `"on"` ما لم تغيّرها، فلو مرّرتها لدخلت سلسلة نصّية إلى حقل نوعه منطقي، ولفسدت القيمة في الكتلة السفلية. أما `checked` فهي `true` أو `false` بالفعل. بهذين السطرين يصبح الحقل متزامنًا مع بقية الاستمارة، وترى `acceptTerms` تنقلب من `false` إلى `true` والعكس في الطباعة أسفل الصفحة.

## The result (النتيجة)

![استمارة التسجيل بعد إضافة الحقول المتداخلة والمصفوفة ومربّع الاختيار: حقل الاسم الأول، وحقل `Street`، وقائمة مهارات فيها خمسة صفوف لكل منها قائمة مستوى وزرّ حذف، ثم زرّ `Add Skill`، ثم `Accept Terms` محدّدًا وزرّ `Submit`، وأسفلها كتلة القيم بصيغة `JSON`](/images/tanstack-form/form--objects-and-arrays--skills.png)

في الصورة نرى الاستمارة كما صارت بعد الدرس. في الأعلى حقل `First Name` فارغ، وتحته حقل `Street`، ولاحظ أنّ حقل الاسم الأخير غائب لأنّه لا يظهر إلا بعد كتابة الاسم الأول، وهو سلوك الدرس السابق. ثم قسم `Skills` وفيه خمسة صفوف: `HTML` و`CSS` و`JavaScript` من القيم الافتراضية، و`New Skill 4` و`New Skill 5` أُضيفا بالزرّ. كل صفّ يحمل قائمة منسدلة على `Beginner` وزرّ حذف أحمر، وفي أسفل القائمة زرّ `Add Skill`، ثم `Accept Terms` محدّدًا، ثم زرّ `Submit`.

وتحتلّ الكتلة السفلية نصف الصفحة تقريبًا، وهي أهمّ ما في اللقطة: كائن `values` كاملًا كما تعرفه الاستمارة. فيه `address` كائنًا متداخلًا بمفاتيحه الأربعة، و`skills` مصفوفة من خمسة كائنات، لكل كائن `name` و`id` فريد و`level`، و`acceptTerms` بقيمة `true`. هذه الكتلة هي الدليل على أنّ ما كتبناه في الحقول المتداخلة والمصفوفة وصل إلى مكانه الصحيح، لا إلى أعلى الكائن.

## Try it yourself (جرّب بنفسك)

1. غيّر `skills` في القيم الافتراضية إلى مصفوفة فارغة `[]`، ثم أضف مهارة بالزرّ. راقب الكتلة السفلية: المصفوفة تبدأ فارغة وتنمو عنصرًا واحدًا في كل ضغطة.
2. أضف حقلًا لـ`address.city` تحت حقل `street` بالطريقة نفسها، وتأكّد أنّ القيمة تظهر داخل كائن `address` في الكتلة السفلية لا خارجه.
3. أضف مستوى رابعًا إلى واجهة `RegisterForm` وإلى وسوم `option` معًا، ثم احذفه من الواجهة وحدها ولاحظ الخطأ الذي يظهر عند `handleChange`. هذا هو النوع نفسه الذي حمى الحقل سابقًا.
4. استبدل `key={skill.id}` بالفهرس `key={index}`، ثم احذف الصفّ الأول وراقب أيّ صفّ يتغيّر في الشاشة. ستفسّر لك النتيجة لماذا نحتاج معرّفًا ثابتًا.
5. احذف `mode="array"` من حقل `skills` وحاول استدعاء `pushValue`. سيمنعك TypeScript قبل أن يعمل التطبيق؛ أعد الخيار وتأكّد من عودة الزرّ إلى العمل.

## References (المراجع)

- [فيديو الدرس: Objects & Arrays](https://www.youtube.com/watch?v=H2T21r5wu3g&t=1842s)
- [شيفرة الدرس: فرع objects-arrays-booleans](https://github.com/alialaa/tanstack-form-course/tree/objects-arrays-booleans)
- [التوثيق الرسمي: المصفوفات في TanStack Form](https://tanstack.com/form/latest/docs/framework/react/guides/arrays)
- [التوثيق الرسمي: نظرة عامة على TanStack Form](https://tanstack.com/form/latest/docs/framework/react/overview)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن درس «Objects & Arrays» في دورة TanStack Form التي يقدّمها علي علاء؛ والشيفرة فيه من فرع المستودع الأصلي، والروابط تشير إلى المصدر الرسمي.
