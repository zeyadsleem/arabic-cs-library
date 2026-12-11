---
title: "10. Key Assembly Takeaways (10. خلاصات أساسية في لغة التجميع)"
lang: ar
source: https://diveintosystems.org/book/C10-asm_takeaways/index.html
---

غطّى هذا الجزء من الكتاب أساسيات **assembly (لغة التجميع)**. ومع أن معظم الناس اليوم يبرمجون بلغة عالية المستوى، فإن فهم الـ assembly يزيد قدرة المبرمج على إدراك ما تفعله برامجه والـ **compilers (المصرّفات)** بشكل أفضل. ومعرفة الـ assembly ضرورية أيضًا لكل من يصمّم البرمجيات للـ **embedded systems (الأنظمة المدمجة)** والبيئات الأخرى المحدودة الموارد، ولمن يعمل في تحليل الثغرات. وقد امتدّت فصول جزء الـ assembly في هذا الكتاب عبر 64-bit Intel assembly (x86-64)، و32-bit Intel Assembly (IA32)، و64-bit ARM assembly (ARMv8-A).

### Common features (سمات مشتركة)

أيًا كانت الـ assembly language المحددة التي يتعلمها المرء، ثمة سمات مشتركة بين *جميع* الـ assembly languages تستحق الإبراز.

The ISA defines the assembly language (تعريف لغة التجميع)

تُحدَّد الـ assembly language المحددة المتاحة على آلة ما بواسطة **instruction set architecture (معمارية مجموعة التعليمات، ISA)** لتلك الآلة. لتحديد الـ architecture الكامنة وراء آلة Linux معينة، استخدم الأمر `uname -m`.

Registers hold data (السجلات تحمل البيانات)

تعرّف كل ISA مجموعة من **registers (السجلات)** الأساسية التي يستخدمها **CPU (وحدة المعالجة المركزية)** للعمل على الـ **data (البيانات)**. بعض الـ registers **general purpose (عامة الغرض)** ويمكنها حمل أي نوع من الـ data، بينما بعضها الآخر **special purpose (خاصة الغرض)** ويحتفظ به الـ compiler عادةً لاستخدامات محددة (مثل **stack pointer (مؤشر المكدّس)**، و**base pointer (مؤشر القاعدة)**). وبينما يمكن القراءة من الـ general purpose registers والكتابة فيها، فإن بعض الـ special purpose registers للقراءة فقط (مثل **instruction pointer (مؤشّر التعليمات)**).

Instructions specify what the CPU can do (التعليمات تحدد ما يمكن للمعالج فعله)

تعرّف الـ ISA أيضًا سلسلة من **instructions (التعليمات)** التي تحدد العمليات التي يمكن للـ CPU تنفيذها. ولكل instruction **operation code (رمز عملية، opcode)** يحدد ما تفعله الـ instruction، و**operand (المعامَل عليه)** واحد أو أكثر يحدد الـ data المستخدمة. وتوثّق الـ ISA instructions محددة لنقل البيانات والعمليات الحسابية والشروط والتفرعات والوصول إلى الذاكرة. وغالبًا ما تُدمج هذه الـ instructions الأساسية لتمثيل بنى بيانات أكثر تعقيدًا مثل الـ arrays والـ **structs (البنى)** والـ **matrices (المصفوفات الرياضية)**.

The program stack holds local variables associated with a particular function (مكدّس البرنامج يحمل المتغيرات المحلية المرتبطة بدالة معينة)

يستخدم الـ compiler الـ stack (أو الـ stack memory) فضاء العنوان الافتراضي للـ **process (العملية)** لتخزين بيانات مؤقتة. وفي جميع الأنظمة الحديثة، ينمو الـ program stack نحو عناوين ذاكرة *أدنى*. ويستخدم الـ compiler الـ stack pointer والـ base pointer لتحديد **stack frame (إطار المكدّس)** الذي يعرّف منطقة المكدّس المرتبطة بدالة أو إجراء معين. ويُضاف stack frame جديد إلى الـ stack مع كل نداء دالة، ويحدد منطقة المكدّس المرتبطة بالدالة المستدعاة. ويُزال الـ stack frame المرتبط بدالة معينة من الـ stack عند عودة تلك الدالة. وعادةً يعود مؤشرا المكدّس والقاعدة إلى قيمتيهما الأصلية عند انتهاء الدالة. ومع أن هذه المسكّات الحسابية توحي بأن الـ **local variables (المتغيرات المحلية)** «تُنظَّف» من الـ stack، فإن الـ data القديمة تبقى غالبًا على شكل قيم نفايات، وهو ما قد يؤدي أحيانًا إلى سلوكيات عسيرة التصحيح. ويمكن للفاعلين الخبثاء أيضًا استخدام معرفة بمسكّات حساب الـ stack في الـ ISA لإنشاء استغلالات أمنية خطيرة، مثل **buffer overflows (فيض المكدّس)**.

Security (الأمن)

مع أن جميع الأنظمة عرضة لثغرات أمنية مثل الـ buffer overflow، فقد أتيح لمعمارية ARMv8-A الأحدث نسبيًا أن تتعلم من بعض العيوب الأمنية التي أصابت معماريات Intel الأقدم. لكن خط الدفاع الأول هو المبرمج دائمًا. وحتى مع حمايات إضافية، لا توجد ISA محصّنة ضد العيوب الأمنية المحتملة. وعند البرمجة بلغة C، ينبغي للمبرمجين استخدام **length specifiers (محدِّدات الطول)** كلما أمكن لتقليل احتمال الثغرات الأمنية الناتجة عن تجاوز الحدود (انظر [الجدول 1](#specifiersSummary)).

| بدلًا من: | استخدم: |
| --- | --- |
| `gets(buf)` | `fgets(buf, 12, stdin)` |
| `scanf("%s", buf)` | `scanf("%12s", buf)` |
| `strcpy(buf2, buf)` | `strncpy(buf2, buf, 12)` |
| `strcat(buf2, buf)` | `strncat(buf2, buf, 12)` |
| `sprintf(buf, "%d", num)` | `snprintf(buf, 12, "%d", num)` |

{#specifiersSummary}

### Further reading (قراءات إضافية)

يقدّم هذا الكتاب مجرد تذوّق لبعض أشهر الـ assembly languages المستخدمة. ولمزيد من الفهم المتعمق للـ assembly، نشجعك على الاطلاع على مواصفات معماريات الـ ISA:

- [أدلة Intel 64 و‏IA32](https://software.intel.com/en-us/articles/intel-sdm#architecture)
- [دليل مبرمج ARM Cortex-A](https://developer.arm.com/docs/den0024/a/preface)

وقد تفيد المصادر المجانية التالية أيضًا من يرغبون في تعلم الـ 32-bit assembly:

- [ملحق ويب لبرمجة IA32](http://csapp.cs.cmu.edu/3e/waside/waside-ia32.pdf) (Randal Bryant وDavid O’Hallaron)
- [تجميع ARM باثنين وثلاثين بتًا](https://azeria-labs.com/writing-arm-assembly-part-1/) (Azeria Labs)

كما تتضمن الكتب التالية مناقشات متعمقة للـ assembly؛ وهي ليست مجانية، لكنها مصادر ممتازة لمزيد من القراءة:

- أنظمة Intel: [*Computer Systems: A Programmer’s Perspective*](http://csapp.cs.cmu.edu/) (Randal Bryant وDavid O’Hallaron)
- ARMv8: [*Computer Organization and Design*](https://textbooks.elsevier.com/web/product_details.aspx?isbn=9780128017333) (David Patterson وJohn Hennessy)
