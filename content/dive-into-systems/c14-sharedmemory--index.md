---
title: "14. Leveraging Shared Memory in the Multicore Era (14. استغلال الذاكرة المشتركة في عصر تعدد الأنوية)"
lang: ar
source: https://diveintosystems.org/book/C14-SharedMemory/index.html
---

*تغيّر العالم.*

*أشعر به في السيليكا.*

*أشعر به في الترانزستور.*

*أراه في الـ core.*

~ مع الاعتذار إلى Galadriel (*سيد الخواتم: رفقة الخاتم*)

حتى الآن، ركّزت مناقشتنا للمعمارية على عالم أحادي المعالج خالص. لكن العالم تغيّر. فمعالجات اليوم تملك **cores** متعددة، أي وحدات حساب. ونناقش في هذا الفصل المعماريات متعددة الـ cores، وكيفية استغلالها لتسريع execution الـ programs.

**ملاحظة — المعالجات ووحدات المعالجة المركزية والـ cores**

> في مواضع كثيرة من هذا الفصل، يُستخدم المصطلحان *معالج* و*وحدة معالجة مركزية* بالتبادل. وعلى المستوى الأساسي، **المعالج** أي دائرة تجري بعض الحساب على data خارجية. وبناءً على هذا التعريف، فإن **CPU (وحدة المعالجة المركزية)** مثال على معالج. ويُشار إلى معالج أو وحدة معالجة مركزية بعدة cores حسابية بـ**معالج متعدد الـ cores** أو **وحدة معالجة مركزية متعددة الـ cores**. أما **الـ core** فوحدة حساب تحتوي كثيرًا من المكوّنات التي تتألف منها وحدة المعالجة المركزية الكلاسيكية: وحدة حساب ومنطق، و registers، وقليل من **memory (الذاكرة)** المؤقتة. ومع أن *الـ core* تختلف عن المعالج، فليس غريبًا رؤية هذه المصطلحات مستخدمة بالتبادل في الأدبيات (خصوصًا إذا كانت الأدبيات قد نشأت في وقت كانت فيه المعالجات متعددة الأنوية ما زالت تُعدّ جديدة).

في عام 1965، قدّر مؤسس Intel، Gordon Moore، أن عدد الترانزستورات في الدارة المتكاملة سيتضاعف كل سنة. وقد نُقّح تنبؤه، المعروف الآن بـ**قانون Moore**، لاحقًا ليصبح تضاعف عدد الترانزستورات كل *سنتين*. ومع أن المفاتيح الإلكترونية تطوّرت من ترانزستور Bardeen إلى ترانزستورات الشرائح الصغيرة المستخدمة حاليًا في الحواسيب الحديثة، ظل قانون Moore صحيحًا على مدى الخمسين سنة الماضية. لكن مطلع الألفية شهد اصطدام تصميم المعالجات بعدة جدران أداء حرجة:

- **جدار الـ memory**: لم تواكب التحسينات في تقنية الـ memory التحسينات في سرعة الساعة، فصارت الـ memory عنق زجاجة للأداء. ونتيجة لذلك، لم يعد التسريع المستمر لـ execution وحدة المعالجة المركزية يحسّن أداء النظام الكلي.
- **جدار الطاقة**: تؤدي زيادة عدد الترانزستورات في المعالج بالضرورة إلى زيادة حرارته واستهلاكه للطاقة، ما يزيد بدوره الكلفة اللازمة لتغذية النظام وتبريده. ومع انتشار الأنظمة متعددة الـ cores، صارت الطاقة الشغل الشاغل المهيمن في تصميم أنظمة الحاسوب.

دفع جدارا الطاقة والـ memory معماريي الحواسيب إلى تغيير طريقة تصميمهم للمعالجات. فبدلًا من إضافة مزيد من الترانزستورات لزيادة سرعة execution وحدة المعالجة المركزية لتدفق instructions واحد، بدأ المعماريون بإضافة عدة **cores حسابية** إلى وحدة المعالجة المركزية. والـ cores الحسابية وحدات معالجة مبسّطة تحتوي ترانزستورات أقل من وحدات المعالجة المركزية التقليدية وتكون عمومًا أسهل في الإنشاء. ويسمح دمج عدة cores في وحدة معالجة مركزية واحدة بـ execution *عدة* تدفقات مستقلة من الـ instructions دفعة واحدة.

**تحذير — cores أكثر لا تعني أفضل**

> قد يغريك افتراض أن جميع الـ cores متساوية وأن الحاسوب كلما زاد عدد أنويته كان أفضل. وهذا ليس صحيحًا بالضرورة! فمثلًا، تحتوي cores **graphics processing unit (وحدة معالجة الرسوميات، GPU)** ترانزستورات أقل حتى من cores المعالج، وهي متخصصة في مهام معينة تتعلق بالمتجهات. وقد تملك وحدة معالجة رسوميات نموذجية 5,000 core GPU أو أكثر. لكن cores GPU محدودة في أنواع الـ processes التي تستطيع تنفيذها، وليست مناسبة دائمًا للحوسبة عامة الغرض مثل core المعالج. وتُعرف الحوسبة باستخدام وحدات معالجة الرسوميات بـالحوسبة **manycore (متعددة الأنوية بكثافة)**. ونركّز في هذا الفصل على الحوسبة **multicore (متعددة الأنوية)**. انظر [الفصل 15](https://diveintosystems.org/book/C15-Parallel/gpu.html#_GPUs) لمناقشة الحوسبة متعددة الـ cores بكثافة.

### Taking a Closer Look: How Many Cores? (نظرة أقرب: كم عدد الأنوية؟)

تملك جميع أنظمة الحاسوب الحديثة تقريبًا cores متعددة، بما في ذلك الأجهزة الصغيرة مثل [Raspberry Pi](https://www.raspberrypi.org/). وتحديد عدد الـ cores في النظام جوهري لقياس أداء الـ programs متعددة الـ cores قياسًا دقيقًا. وفي حواسيب Linux وmacOS، يقدّم الأمر `lscpu` ملخصًا لمعمارية النظام. وفي المثال التالي، نعرض مخرجات الأمر `lscpu` عند تشغيله على آلة نموذجية (حُذفت بعض المخرجات لإبراز السمات الرئيسية):

```bash
$ lscpu

Architecture:          x86_64
CPU op-mode(s):        32-bit, 64-bit
Byte Order:            Little Endian
CPU(s):                8
On-line CPU(s) list:   0-7
Thread(s) per core:    2
Core(s) per socket:    4
Socket(s):             1
Model name:            Intel(R) Core(TM) i7-3770 CPU @ 3.40GHz
CPU MHz:               1607.562
CPU max MHz:           3900.0000
CPU min MHz:           1600.0000
L1d cache:             32K
L1i cache:             32K
L2 cache:              256K
L3 cache:              8192K
...
```

يقدّم الأمر `lscpu` كثيرًا من المعلومات المفيدة، منها أنواع المعالجات وسرعة الـ core وعدد الـ cores. ولحساب عدد الـ cores **الفيزيائية** (أو الفعلية) في نظام، اضرب عدد المقابس في عدد الـ cores لكل مقبس. وتُظهر مخرجات `lscpu` النموذجية أعلاه أن للنظام مقبسًا واحدًا فيه أربع cores لكل مقبس، أي أربع cores فيزيائية إجمالًا.

تعدد الـ threads الفائق

للوهلة الأولى، قد يبدو أن النظام في المثال السابق يملك ثمانية cores إجمالًا. فهذا ما يبدو أن حقل "CPU(s)" يعنيه. لكن ذلك الحقل يدل فعلًا على عدد الـ cores **الفائقة الـ threads** (المنطقية)، لا عدد الـ cores الفيزيائية. ويتيح تعدد الـ threads الفائق، أو تعدد الـ threads المتزامن (SMT)، المعالجة الكفؤة لـ threads متعددة على core واحدة. ومع أن تعدد الـ threads الفائق قد يقلل زمن التشغيل الكلي لـ program، فإن الأداء على الـ cores الفائقة الـ threads لا يتوسع بالمعدل نفسه الذي يتوسع به على الـ cores الفيزيائية. لكن إذا خملت مهمة ما (مثلًا بسبب [خطر تحكم](https://diveintosystems.org/book/C5-Arch/pipelining_advanced.html#_pipelining_hazards_control_hazards))، تستطيع مهمة أخرى استخدام الـ core. وباختصار، أُدخل تعدد الـ threads الفائق لتحسين *throughput الـ processes* (التي تقيس عدد العمليات التي تكتمل في وحدة زمنية معينة) بدلًا من *تسريع الـ process* (الذي يقيس مقدار التحسن في زمن تشغيل عملية فردية). وسيركّز كثير من مناقشتنا للأداء في الفصل القادم على التسريع.

cores الأداء وcores الكفاءة

في بعض المعماريات الأحدث (مثل معالجات Intel من الجيل الثاني عشر وما بعده)، يعطي ضرب عدد المقابس في أعداد الـ cores وthreads العتاد عددًا مختلفًا (أصغر عادةً) من المعروض في حقل "CPU(s)". فما الذي يجري؟ تكمن الإجابة في المعماريات غير المتجانسة الجديدة التي تطوّرها شركات تصنيع الشرائح. فمثلًا، بدءًا من معالجاتها من الجيل الثاني عشر، قدّمت Intel معمارية تتألف من مزيج من cores «الأداء» (**P-cores**) وcores «الكفاءة» (**E-cores**). وهدف هذا التصميم الهجين تفويض المهام الخلفية الأصغر إلى cores E الأصغر قليلة الاستهلاك للطاقة، وتحرير cores P الأكبر كثيفة الاستهلاك للمهام الحسابية. ويقود مبدأ مشابه تصميم معمارية big.LITTLE المتنقلة الأسبق التي قدّمتها Arm. وفي المعماريات غير المتجانسة، تُظهر المخرجات الافتراضية لـ `lscpu` cores P المتاحة فقط؛ ويمكن عادةً حساب عدد cores E بطرح عدد cores P من إجمالي الـ cores المعروض في حقل "CPU(s)". واستدعاء الأمر `lscpu` بعلميه `--all` و`--extended` سيعرض خريطة كاملة لـ cores P وE في النظام، حيث يمكن تمييز core E بسرعات معالجها الأدنى.

أُنشئت معظم اللغات الشائعة التي يعرفها المبرمجون اليوم قبل عصر تعدد الـ cores. ونتيجة لذلك، لا تستطيع لغات كثيرة استخدام المعالجات متعددة الـ cores *ضمنيًا* (أو تلقائيًا) لتسريع execution **program (البرنامج)**. بل يجب على المبرمجين كتابة برمجيات تحديدًا للاستفادة من الـ cores المتعددة في النظام.

### 14.1.1. The Impact of Multicore Systems on Process Execution (14.1.1. أثر الأنظمة متعددة الأنوية في تنفيذ العمليات) {#_the_impact_of_multicore_systems_on_process_execution}

تذكّر أن [**الـ process**](https://diveintosystems.org/book/C13-OS/processes.html#_processes) يمكن التفكير فيها كتجريد لـ program عامل. وتنفّذ كل process في فضاء عنوانها الافتراضي الخاص. ويجدول نظام التشغيل الـ processes للـ execution على المعالج؛ ويحدث **تبديل السياق** عندما يغيّر المعالج الـ process التي ينفّذها حاليًا.

ويوضح [الشكل 1](#FigConcurrency1) كيف يمكن لخمس processes نموذجية أن تنفّذ على معالج أحادي الـ core.

![مثال على التزامن مع خمس processes](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-0-concurrency_1.webp){#FigConcurrency1} الشكل 1. تسلسل زمني للـ execution لخمس processes بينما تتشارك core معالجة مركزية واحدة

المحور الأفقي هو الزمن، وتستغرق كل شريحة زمنية وحدة زمن واحدة. ويمثّل المربع وقت استخدام الـ process للمعالج أحادي الـ core. لنفترض أن كل process تنفّذ شريحة زمنية كاملة قبل حدوث تبديل السياق. فالـ process 1 تستخدم المعالج خلال الخطوتين الزمنيتين T1 وT3.

في هذا المثال، ترتيب execution الـ processes هو P1، P2، P1، P2، P4، P2، P3، P4، P5، P3، P5. ونستغرق لحظة هنا للتمييز بين مقياسين للزمن. فـ**CPU time (زمن المعالج)** يقيس مقدار الوقت الذي تستغرقه الـ process في الـ execution على المعالج. وفي المقابل، يقيس **wall-clock time (الزمن الحائطي)** مقدار الوقت الذي يتصور فيه الإنسان أن الـ process استغرقته لتكتمل. وكثيرًا ما يكون الزمن الحائطي أطول بكثير من زمن المعالج بسبب تبديلات السياق. فمثلًا، يحتاج زمن المعالج لـ process 1 إلى وحدتي زمن، بينما زمنها الحائطي ثلاث وحدات زمن.

وعندما يتداخل زمن الـ execution الكلي لـ process مع أخرى، تكون الـ processes عاملة **بالتزامن** مع بعضها. وقد استخدمت أنظمة التشغيل التزامن في عصر الـ core الواحدة لإعطاء وهم بأن الحاسوب يستطيع execution أشياء كثيرة دفعة واحدة (مثلًا، يمكن أن يكون لديك برنامج آلة حاسبة ومتصفح ويب ومستند معالجة نصوص مفتوحة كلها في الوقت نفسه). وفي الحقيقة، كل process تنفّذ تتابعيًا، ويحدد نظام التشغيل [ترتيب execution الـ processes واكتمالها](https://diveintosystems.org/book/C13-OS/processes.html#_multiprogramming_and_context_switching) (وهو ترتيب يختلف غالبًا في التشغيلات اللاحقة).

وبالعودة إلى المثال، لاحظ أن الـ process 1 والـ process 2 تعملان بالتزامن مع بعضهما، لأن تنفيذهما يتداخل عند النقاط الزمنية T2-T4. وبالمثل، تعمل الـ process 2 بالتزامن مع الـ process 4، لأن تنفيذهما يتداخل عند النقاط T4-T6. وفي المقابل، *لا* تعمل الـ process 2 بالتزامن مع الـ process 3، لأنه لا تداخل بين تنفيذهما؛ فالـ process 3 تبدأ العمل فقط عند الزمن T7، بينما تكتمل الـ process 2 عند الزمن T6.

وتتيح وحدة المعالجة المركزية متعددة الـ cores لنظام التشغيل جدولة process مختلفة لكل core متاحة، ما يتيح للـ processes الـ execution *في الوقت نفسه*. ويُشار إلى الـ execution المتزامن لـ instructions من processes تعمل على cores متعددة بـ**parallel execution (التنفيذ المتوازي)**. ويعرض [الشكل 2](#FigConcurrency2) كيف يمكن لعملياتنا المثال أن تنفّذ على نظام ثنائي الـ cores.

![مثال على التوازي مع نواتين](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-1-concurrency_2.webp){#FigConcurrency2} الشكل 2. تسلسل زمني للـ execution لخمس processes، ممتد ليشمل نواتَي معالجة مركزية (إحداهما باللون الأزرق الداكن والأخرى بالأخضر الفاتح).

في هذا المثال، تُلوَّن نواتا المعالج بلونين مختلفين. لنفترض أن ترتيب execution الـ processes هو مرة أخرى P1، P2، P1، P2، P4، P2، P3، P4، P5، P3، P5. ويتيح وجود cores متعددة لبعض الـ processes الـ execution *مبكرًا*. فمثلًا، خلال الوحدة الزمنية T1، تنفّذ الـ core الأولى الـ process 1 بينما تنفّذ الـ core الثانية الـ process 2. وعند الزمن T2، تنفّذ الـ core الأولى الـ process 2 بينما تنفّذ الثانية الـ process 1. وبذلك تكمل الـ process 1 تنفيذها بعد الزمن T2، بينما تكمل الـ process 2 تنفيذها عند الزمن T3.

لاحظ أن الـ execution المتوازي لـ processes متعددة يزيد فقط عدد الـ processes التي تنفّذ في أي لحظة. وفي [الشكل 2](#FigConcurrency2)، تكمل جميع الـ processes الـ execution بحلول الوحدة الزمنية T7. لكن كل process فردية ما زالت تحتاج المقدار نفسه من زمن المعالج لتكتمل كما يظهر في [الشكل 1](#FigConcurrency1). فمثلًا، تحتاج الـ process 2 ثلاث وحدات زمن سواء نُفّذت على نظام أحادي الـ core أم متعدد الـ cores (أي أن *زمن معالجها* يبقى كما هو). ويزيد المعالج متعدد الـ cores **throughput** execution الـ processes، أي عدد الـ processes التي يمكن أن تكتمل في فترة زمنية معينة. وبذلك، بينما يبقى زمن المعالج لـ process فردية دون تغيير، قد ينخفض زمنها الحائطي.

### 14.1.2. Expediting Process Execution with Threads (14.1.2. تعجيل تنفيذ العمليات بالخيوط) {#_expediting_process_execution_with_threads}

من طرق تسريع execution process واحدة تفكيكها إلى تدفقات execution مستقلة خفيفة تُسمى **threads (الخيوط)**. ويعرض [الشكل 3](#FigProcess) كيف يتغير فضاء **address (العنوان)** الافتراضي للـ process عندما تصبح متعددة الـ threads بخيطين. ومع أن لكل thread تخصيصه الخاص لمساحة مكدّس النداء، فإن جميع الـ threads *تتشارك* data الـ program وتعليماته والكومة المخصصة للـ process متعددة الـ threads.

![process بخيطين](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-2-multithread-vas.webp){#FigProcess} الشكل 3. مقارنة فضاء الـ address الافتراضي لـ process أحادية الـ thread وprocess متعددة الـ threads بخيطين

ويجدول نظام التشغيل الـ threads بالطريقة نفسها التي يجدول بها الـ processes. وعلى معالج متعدد الـ cores، يستطيع نظام التشغيل تسريع execution program متعدد الـ threads بجدولة خيوطه المختلفة للعمل على cores منفصلة. ويساوي الحد الأقصى لعدد الـ threads التي يمكن أن تنفّذ على التوازي عدد الـ cores الفيزيائية في النظام. وإذا تجاوز عدد الـ threads عدد الـ cores الفيزيائية، وجب على الـ threads الباقية انتظار دورها للـ execution (على غرار طريقة تنفيذ العمليات على نواة واحدة).

#### An Example: Scalar Multiplication (مثال: الضرب القياسي) {#_an_example_scalar_multiplication}

وكمثال أولي على كيفية استخدام تعدد الـ threads لتسريع تطبيق، فكّر في مسألة إجراء ضرب قياسي لمصفوفة `array` في عدد صحيح ما `s`. وفي الضرب القياسي، يُقاس كل عنصر في المصفوفة بضربه في `s`.

وتطبيق تتابعي لـ function الضرب القياسي كما يلي:

```c
void scalar_multiply(int * array, long length, int s) {
    int i;
    for (i = 0; i < length; i++) {
      array[i] = array[i] * s;
    }
}
```

لنفترض أن `array` يحتوي *N* عنصرًا إجمالًا. ولإنشاء نسخة متعددة الـ threads من هذا التطبيق بـ*t* من الـ threads، يلزم:

1. إنشاء *t* threads.
2. إسناد كل thread مجموعة جزئية من مصفوفة الإدخال (أي *N*/*t* عنصرًا).
3. تكليف كل thread بضرب العناصر في مجموعته الجزئية من المصفوفة في `s`.

لنفترض أن التطبيق التتابعي لـ `scalar_multiply` يستغرق 60 ثانية لضرب مصفوفة إدخال من 100 مليون عنصر. ولبناء نسخة تنفّذ بـ*t*= 4 threads، نُسند إلى كل thread ربع مصفوفة الإدخال الكلية (25 مليون عنصر).

ويعرض [الشكل 4](#singleCPU) ما يحدث عند تشغيل أربعة threads على core واحدة. وكما سبق، يُترك ترتيب الـ execution لنظام التشغيل. وفي هذا السيناريو، افترض أن ترتيب execution الـ threads هو الـ thread 1، الـ thread 3، الـ thread 2، الـ thread 4. وعلى معالج أحادي الـ core (تمثله المربعات)، ينفّذ كل thread تتابعيًا. وبذلك، ستستغرق الـ process متعددة الـ threads العاملة على core واحدة 60 ثانية أيضًا (وربما أطول قليلًا بسبب كلفة إنشاء الخيوط).

![process متعددة الـ threads على core واحدة](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-3-single-core-thread.webp){#singleCPU} الشكل 4. تشغيل أربعة threads على معالج أحادي الـ core

والآن لنفترض أننا نشغّل عمليتنا متعددة الـ threads على نظام ثنائي الـ cores. ويعرض [الشكل 5](#doubleCPU) النتيجة. ومرة أخرى، افترض *t* = 4 threads، وأن ترتيب execution الـ threads هو الـ thread 1، الـ thread 3، الـ thread 2، الـ thread 4. ونواتانا تمثلهما مربعات مظللة. ولأن النظام ثنائي الـ cores، ينفّذ الخيطان 1 و3 على التوازي خلال الخطوة الزمنية T1. ثم ينفّذ الخيطان 2 و4 على التوازي خلال الخطوة الزمنية T2. وبذلك، صارت الـ process متعددة الـ threads التي كانت تستغرق 60 ثانية تعمل في 30 ثانية.

![process متعددة الـ threads على نواتين](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-4-dual-core-thread.webp){#doubleCPU} الشكل 5. تشغيل أربعة threads على معالج ثنائي الـ core

وأخيرًا، لنفترض أن الـ process متعددة الـ threads (*t* = 4) تُشغَّل على معالج رباعي الـ cores. ويعرض [الشكل 6](#quadCPU) أحد تسلسلات الـ execution هذه. وتظلَّل كل core من الـ cores الأربع في [الشكل 6](#quadCPU) بلون مختلف. وعلى النظام رباعي الـ cores، ينفّذ كل thread على التوازي خلال الشريحة الزمنية T1. وبذلك، على معالج رباعي الـ cores، صارت الـ process متعددة الـ threads التي كانت تستغرق 60 ثانية تعمل في 15 ثانية.

![process متعددة الـ threads على أربع نوى](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-5-quad-core-thread.webp){#quadCPU} الشكل 6. تشغيل أربعة threads على معالج رباعي الـ core

وبصفة عامة، إذا طابق عدد الـ threads عدد الـ cores (*c*) وجدول نظام التشغيل كل thread للعمل على core منفصلة على التوازي، فمن المفترض أن تعمل الـ process متعددة الـ threads في نحو 1/*c* من الزمن. وهذا التسريع الخطي مثالي، لكنه لا يُلاحظ كثيرًا في الواقع العملي. فمثلًا، إذا كانت هناك processes أخرى كثيرة (أو عمليات متعددة الخيوط) تنتظر استخدام المعالج، فستتنافس كلها على العدد المحدود من الـ cores، ما يؤدي إلى **resource contention (تنازع الموارد)** بين الـ processes. وإذا تجاوز عدد الـ threads المحددة عدد cores المعالج، وجب على كل thread انتظار دوره للعمل. وسنستكشف عوامل أخرى كثيرًا ما تمنع التسريع الخطي [لاحقًا في هذا الفصل](https://diveintosystems.org/book/C14-SharedMemory/performance.html#_measuring_the_performance_of_parallel_programs).

نفحص في هذا القسم مكتبة الـ threads الشائعة POSIX، أي **Pthreads**. وPOSIX اختصار لـ Portable Operating System Interface. وهو معيار من IEEE يحدد شكل أنظمة UNIX وسلوكها وإحساسها. وتتوافر واجهة برمجة threads POSIX على جميع أنظمة التشغيل الشبيهة بـ UNIX تقريبًا، وكل منها يستوفي المعيار بكامله أو بدرجة كبيرة. لذلك، إذا كتبت code متوازية باستخدام threads POSIX على آلة Linux، فستعمل بالتأكيد على آلات Linux أخرى، ويُرجَّح أن تعمل على آلات تشغّل macOS أو variables UNIX أخرى.

لنبدأ بتحليل program Pthreads نموذجي لـ«Hello World» ([hellothreads.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/hellothreads.c)). وللإيجاز، استبعدنا معالجة الأخطاء من القائمة، مع أن [النسخة القابلة للتنزيل](https://diveintosystems.org/book/C14-SharedMemory/_attachments/hellothreads.c) تحتوي معالجة أخطاء نموذجية.

```c
#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>

/* The "thread function" passed to pthread_create.  Each thread executes this
 * function and terminates when it returns from this function. */
void *HelloWorld(void *id) {

    /* We know the argument is a pointer to a long, so we cast it from a
     * generic (void *) to a (long *). */
    long *myid = (long *) id;

    printf("Hello world! I am thread %ld\n", *myid);

    return NULL; // We don't need our threads to return anything.
}

int main(int argc, char **argv) {
    int i;
    int nthreads; //number of threads
    pthread_t *thread_array; //pointer to future thread array
    long *thread_ids;

    // Read the number of threads to create from the command line.
    if (argc !=2) {
        fprintf(stderr, "usage: %s <n>\n", argv[0]);
        fprintf(stderr, "where <n> is the number of threads\n");
        return 1;
    }
    nthreads = strtol(argv[1], NULL, 10);

    // Allocate space for thread structs and identifiers.
    thread_array = malloc(nthreads * sizeof(pthread_t));
    thread_ids = malloc(nthreads * sizeof(long));

    // Assign each thread an ID and create all the threads.
    for (i = 0; i < nthreads; i++) {
        thread_ids[i] = i;
        pthread_create(&thread_array[i], NULL, HelloWorld, &thread_ids[i]);
    }

    /* Join all the threads. Main will pause in this loop until all threads
     * have returned from the thread function. */
    for (i = 0; i < nthreads; i++) {
        pthread_join(thread_array[i], NULL);
    }

    free(thread_array);
    free(thread_ids);

    return 0;
}
```

لنفحص هذا الـ program في مكوّنات أصغر.

- لاحظ تضمين ملف الترويسة `pthread.h` الذي يعرّف أنواع `pthread` ودوالها.
- بعد ذلك، تعرّف الـ function `HelloWorld` **function الـ thread** التي نمرّرها لاحقًا إلى `pthread_create`. و function الـ thread مماثلة لـ function `main` بالنسبة إلى thread عامل (منشأ) — فيبدأ الـ thread تنفيذه عند بداية function خيطه وينتهي عند وصوله إلى نهايتها. وينفّذ كل thread function الـ thread باستخدام حالة تنفيذه الخاصة (أي ذاكرة مكدّسه وقيم سجلاته الخاصة). لاحظ أيضًا أن function الـ thread من النوع `void*`. وتحديد [**pointer مجهول**](https://diveintosystems.org/book/C2-C_depth/advanced_voidstar.html#_c_voidstar_recasting_) في هذا السياق يتيح للمبرمجين كتابة functions threads تتعامل مع وسائط وقيم إرجاع من أنواع مختلفة.
- وأخيرًا، في الـ function `main`، يهيّئ الـ thread الرئيسي حالة الـ program قبل إنشاء threads العمل وضمّها.

### 14.2.1. Creating and Joining Threads (14.2.1. إنشاء الخيوط وضمّها) {#_creating_and_joining_threads}

يبدأ الـ program أولًا كـ process أحادية الـ thread. وأثناء تنفيذه الـ function `main`، يقرأ عدد الـ threads المراد إنشاؤها، ويخصص memory لمصفوفتين: `thread_array` و`thread_ids`. وتحتوي المصفوفة `thread_array` مجموعة addresses كل thread مُنشأ. وتخزّن المصفوفة `thread_ids` مجموعة الوسائط التي تُمرَّر إلى كل thread. وفي هذا المثال، يُمرَّر إلى كل thread address رتبته (أو معرّفه، الممثَّل بـ `thread_ids[i]`).

وبعد تخصيص جميع الـ variables الأولية وتهيئتها، ينفّذ الـ thread الرئيسي خطوتي تعدد الـ threads الرئيستين:

- خطوة **الإنشاء**، وفيها يولّد الـ thread الرئيسي thread عمل واحدًا أو أكثر. وبعد توليده، يعمل كل thread عمل داخل سياق تنفيذه الخاص بالتزامن مع الـ threads والـ processes الأخرى في النظام.
- خطوة **join (الضم)**، وفيها ينتظر الـ thread الرئيسي اكتمال جميع threads العمل قبل المتابعة كـ process أحادية الـ thread. وضم thread انتهى يحرّر سياق execution الـ thread وموارده. ومحاولة ضم thread *لم* ينتهِ تحجب المستدعي حتى ينتهي الـ thread، على غرار دلالات [function wait للـ processes](https://diveintosystems.org/book/C13-OS/processes.html#_exit_and_wait).

وتوفّر مكتبة Pthreads function `pthread_create` لإنشاء الـ threads و function `pthread_join` لضمّها. وتوقيع الـ function `pthread_create` كما يلي:

```c
pthread_create(pthread_t *thread, const pthread_attr_t *attr,
               void *(*thread_function)(void *), void *thread_args)
```

وتأخذ الـ function مؤشرًا إلى بنية thread (من النوع `pthread_t`)، ومؤشرًا إلى بنية سمات (تُضبط عادةً على `NULL`)، واسم الـ function التي ينبغي أن ينفّذها الـ thread، ومصفوفة الوسائط التي ستُمرَّر إلى function الـ thread عند بدئه.

ويستدعي program Hello World الـ function `pthread_create` في الـ function `main` بالشكل:

```c
pthread_create(&thread_array[i], NULL, HelloWorld, &thread_ids[i]);
```

وهنا:

- يحتوي `&thread_array[i]` address الـ thread *i*. وتخصص الـ function `pthread_create` كائن thread `pthread_t` وتخزّن عنوانه في هذا الموقع، ما يتيح للمبرمج الإشارة إلى الـ thread لاحقًا (مثلًا عند ضمّه).
- يحدد `NULL` أنه ينبغي إنشاء الـ thread بسمات افتراضية. وفي معظم الـ programs، من الآمن ترك هذا المُعامِل الثاني `NULL`.
- يسمّي `HelloWorld` function الـ thread التي ينبغي أن ينفّذها الـ thread المنشأ. وتتصرف هذه الـ function مثل function «main» للخيط. وبالنسبة إلى function thread اعتباطية (مثل `function`)، يجب أن يطابق نموذجها الشكل `void * function(void *)`.
- يحدد `&thread_ids[i]` address الوسائط التي ستُمرَّر إلى الـ thread *i*. وفي هذه الحالة، يحتوي `thread_ids[i]` عددًا واحدًا من النوع `long` يمثل معرّف الـ thread. ولأن المُعامِل الأخير لـ `pthread_create` يجب أن يكون مؤشرًا، نمرّر *address* معرّف الـ thread.

ولتوليد عدة threads تنفّذ function الـ thread `HelloWorld`، يُسند الـ program إلى كل thread معرّفًا فريدًا وينشئ كل thread داخل loop `for`:

```c
for (i = 0; i < nthreads; i++) {
    thread_ids[i] = i;
    pthread_create(&thread_array[i], NULL, HelloWorld, &thread_ids[i]);
}
```

ويجدول نظام التشغيل execution كل thread مُنشأ؛ ولا يستطيع المستخدم افتراض أي شيء عن ترتيب execution الـ threads.

وتوقف function `pthread_join` execution مستدعيها حتى ينتهي الـ thread الذي تشير إليه. وتوقيعها:

```c
pthread_join(pthread_t thread, void **return_val)
```

تأخذ `pthread_join` مدخلًا بنية `pthread_t` تدل على الـ thread الذي ستنتظره، ومُعامِل pointer اختياريًا يحدد أين تُخزَّن value إرجاع الـ thread.

ويستدعي program Hello World الـ function `pthread_join` في `main` بالشكل:

```c
pthread_join(thread_array[t], NULL);
```

يدل هذا السطر على أن على الـ thread الرئيسي انتظار انتهاء الـ thread `t`. وتمرير `NULL` مُعامِلًا ثانيًا يدل على أن الـ program لا يستخدم value إرجاع الـ thread.

وفي الـ program السابق، يستدعي `main` الـ function `pthread_join` في loop لأن *جميع* threads العمل تحتاج إلى الانتهاء قبل أن تتابع الـ function `main` تنظيف الـ memory وإنهاء الـ process:

```c
for (i = 0; i < nthreads; i++) {
    pthread_join(thread_array[i], NULL);
}
```

### 14.2.2. The Thread Function (14.2.2. دالة الخيط) {#_the_thread_function}

في الـ program السابق، يطبع كل thread مُنشأ `Hello world! I am thread n`، حيث `n` معرّف الـ thread الفريد. وبعد أن يطبع الـ thread رسالته، ينتهي. لنلقِ نظرة أقرب على الـ function `HelloWorld`:

```c
void *HelloWorld(void *id) {
    long *myid = (long*)id;

    printf("Hello world! I am thread %ld\n", *myid);

    return NULL;
}
```

تذكّر أن `pthread_create` تمرّر الوسائط إلى function الـ thread عبر المُعامِل `thread_args`. وفي الـ function `pthread_create` في `main`، حدد program Hello World أن هذا المُعامِل هو في الواقع معرّف الـ thread. لاحظ أن المُعامِل في `HelloWorld` يجب أن يُعلَن كـ pointer عام أو [pointer مجهول (`void *`)](https://diveintosystems.org/book/C2-C_depth/advanced_voidstar.html#_c_voidstar_recasting_). وتستخدم مكتبة Pthreads `void *` لجعل `pthread_create` أكثر عمومية بعدم فرض type مُعامِل. وبالنسبة إلى المبرمج، يكون `void *` غير مريح قليلًا لأنه يجب إعادة صبه قبل استخدامه. وهنا *نعرف* أن المُعامِل من النوع `long *` لأن ذلك ما مرّرناه إلى `pthread_create` في `main`. ولذلك يمكننا صب الـ value بأمان كـ `long *` وإلغاء الإشارة عن الـ pointer للوصول إلى value `long`. وتتبع programs متوازية كثيرة هذه البنية.

وعلى غرار مُعامِل function الـ thread، تتجنّب مكتبة Pthreads فرض type إرجاع function الـ thread بتحديد `void *` آخر — فالمبرمج حر في إعادة أي pointer من function الـ thread. وإذا احتاج الـ program إلى الوصول إلى value إرجاع الـ thread، فيمكنه استرجاعها عبر المُعامِل الثاني لـ `pthread_join`. وفي مثالنا، لا حاجة للخيط إلى إعادة value، فيعيد ببساطة pointer `NULL`.

### 14.2.3. Running the Code (14.2.3. تشغيل الشيفرة) {#_running_the_code}

يوضح الأمر التالي كيفية استخدام GCC لتصريف [hellothreads.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/hellothreads.c). ويتطلب بناء تطبيق Pthreads تمرير علم الربط `-pthread` إلى GCC لضمان إتاحة functions Pthreads وأنواعها:

```bash
$ gcc -o hellothreads hellothreads.c -pthread
```

وينتج عن تشغيل الـ program من دون وسيطة سطر أوامر رسالة استخدام:

```bash
$ ./hellothreads
usage: ./hellothreads <n>
where <n> is the number of threads
```

وينتج عن تشغيل الـ program بأربعة threads المخرجات التالية:

```bash
$ ./hellothreads 4
Hello world! I am thread 1
Hello world! I am thread 2
Hello world! I am thread 3
Hello world! I am thread 0
```

لاحظ أن كل thread يطبع رقم معرّفه الفريد. وفي هذا التشغيل، تظهر مخرجات الـ thread 1 أولًا، ثم الـ threads 2 و3 و0. وإذا شغّلنا الـ program مرة أخرى، فقد نرى المخرجات معروضة بترتيب مختلف:

```bash
$ ./hellothreads 4
Hello world! I am thread 0
Hello world! I am thread 1
Hello world! I am thread 2
Hello world! I am thread 3
```

تذكّر أن مجدول نظام التشغيل هو الذي يحدد ترتيب execution الـ threads. ومن منظور المستخدم، الترتيب *عشوائي فعليًا* لأنه يتأثر بعوامل كثيرة تتفاوت خارج سيطرته (مثل موارد النظام المتاحة، أو تلقّي النظام مدخلات، أو جدولة نظام التشغيل). ولأن جميع الـ threads تعمل بالتزامن مع بعضها وكل thread ينفّذ نداءً إلى `printf` (التي تطبع إلى `stdout`)، فإن أول thread يطبع إلى `stdout` ستظهر مخرجاته أولًا. وقد تؤدي التشغيلات اللاحقة (أو لا تؤدي) إلى مخرجات مختلفة.

**تحذير — ترتيب execution الـ threads**

> ينبغي *ألا* تفترض أبدًا أي شيء عن ترتيب execution الـ threads. وإذا كانت صحة برنامجك تتطلب عمل الـ threads بترتيب معين، فيجب أن تضيف [**تزامنًا**](https://diveintosystems.org/book/C14-SharedMemory/synchronization.html#_synchronizing_threads) إلى برنامجك لمنع الـ threads من العمل عندما لا ينبغي لها ذلك.

### 14.2.4. Revisiting Scalar Multiplication (14.2.4. إعادة النظر في الضرب القياسي) {#_revisiting_scalar_multiplication}

لنستكشف كيفية إنشاء تطبيق متعدد الـ threads لـ program [الضرب القياسي](https://diveintosystems.org/book/C14-SharedMemory/multicore.html#_an_example_scalar_multiplication) من القسم السابق. تذكّر أن استراتيجيتنا العامة لجعل `scalar_multiply` متوازية هي:

1. إنشاء threads متعددة،
2. إسناد كل thread مجموعة جزئية من مصفوفة الإدخال،
3. تكليف كل thread بضرب العناصر في مجموعته الجزئية من المصفوفة في `s`.

وفيما يلي function thread تنجز هذه المهمة. لاحظ أننا نقلنا `array` و`length` و`s` إلى النطاق العام للـ program.

```c
long *array; //allocated in main
long length; //set in main (1 billion)
long nthreads; //number of threads
long s; //scalar

void *scalar_multiply(void *id) {
    long *myid = (long *) id;
    int i;

    //assign each thread its own chunk of elements to process
    long chunk = length / nthreads;
    long start = *myid * chunk;
    long end  = start + chunk;
    if (*myid == nthreads - 1) {
        end = length;
    }

    //perform scalar multiplication on assigned chunk
    for (i = start; i < end; i++) {
        array[i] *= s;
    }

    return NULL;
}
```

لنفصّل ذلك إلى أجزاء. تذكّر أن الخطوة الأولى هي إسناد مكوّن من المصفوفة إلى كل thread. وتنجز الأسطر التالية هذه المهمة:

```c
long chunk = length / nthreads;
long start = *myid * chunk;
long end  = start + chunk;
```

يخزّن الـ variable `chunk` عدد العناصر المسندة إلى كل thread. ولضمان حصول كل thread على كمية عمل متقاربة تقريبًا، نضبط حجم القطعة أولًا على عدد العناصر مقسومًا على عدد الـ threads، أو `length / nthreads`.

بعد ذلك، نُسند إلى كل thread مجالًا مميزًا من العناصر لمعالجته. ويحسب كل thread فهرسي `start` و`end` لمجاله باستخدام حجم `chunk` ومعرّف خيطه الفريد.

فمثلًا، مع أربعة threads (بمعرّفات <span dir="ltr">0-3</span>) تعمل على مصفوفة من 100 مليون عنصر، يكون كل thread مسؤولًا عن معالجة `chunk` من 25 مليون عنصر. وإدراج معرّف الـ thread يُسند إلى كل thread مجموعة جزئية فريدة من الإدخال.

ويعالج السطران التاليان حالة عدم قابلية `length` للقسمة على عدد الـ threads بالتساوي:

```c
if (*myid == nthreads - 1) {
    end = length;
}
```

لنفترض أننا حددنا ثلاثة threads بدلًا من أربعة. سيكون حجم القطعة الاسمي 33,333,333 عنصرًا، فيتبقى عنصر واحد غير محسوب. وستسند الـ code في المثال السابق العنصر المتبقي إلى الـ thread الأخير.

**ملاحظة — إنشاء إدخال متوازن**

> code التقطيع المعروضة للتو غير مثالية. فعندما لا يقسم عدد الـ threads الإدخال بالتساوي، يُسند الباقي إلى الـ thread الأخير. فكّر في تشغيل نموذجي تكون فيه المصفوفة من 100 عنصر ويُحدَّد 12 خيطًا. سيكون حجم القطعة الاسمي 8 والباقي 4. ومع code المثال، سيكون لكل من الـ threads الأحد عشر الأولى 8 عناصر مسندة، بينما يُسند إلى الـ thread الأخير 12 عنصرًا. ونتيجة لذلك، ينفّذ الـ thread الأخير عملًا أكثر بنسبة 50% من الـ threads الأخرى. وربما تكون الطريقة الأفضل لتقطيع هذا المثال أن يعالج كل من الـ threads الأربعة الأولى 9 عناصر، بينما يعالج كل من الـ threads الثمانية الأخيرة 8 عناصر. وسينتج عن ذلك **load balancing (موازنة حمل)** أفضل للإدخال بين الـ threads.

وبعد حساب فهرسي `start` و`end` المحليين المناسبين، يصبح كل thread جاهزًا لإجراء الضرب القياسي على مكوّنه من المصفوفة. وينجز الجزء الأخير من function `scalar_multiply` ذلك:

```c
for (i = start; i < end; i++) {
    array[i] *= s;
}
```

### 14.2.5. Improving Scalar Multiplication: Multiple Arguments (14.2.5. تحسين الضرب القياسي: وسائط متعددة) {#_improving_scalar_multiplication_multiple_arguments}

من أوجه الضعف الرئيسية في التطبيق السابق الاستخدام الواسع للـ variables العامة. وقد أظهرت مناقشتنا الأصلية لـ[الـ variables العامة](https://diveintosystems.org/book/C2-C_depth/scope_memory.html#_parts_of_program_memory_and_scope) أنه مع فائدتها، ينبغي تجنّب الـ variables العامة عمومًا في C. ولتقليل عدد الـ variables العامة في الـ program، يتمثل أحد الحلول في تعريف بنية `t_arg` كما يلي في النطاق العام:

```c
struct t_arg {
    int *array; // pointer to shared array
    long length; // num elements in array
    long s; //scaling factor
    long numthreads; // total number of threads
    long id; //  logical thread id
};
```

وستخصص دالتنا main، إضافةً إلى تخصيص `array` وضبط الـ variables المحلية `length` و`nthreads` و`s` (عامل القياس لدينا)، مصفوفة من registers `t_arg`:

```c
long nthreads = strtol(argv[1], NULL, 10); //get number of threads
long length = strtol(argv[2], NULL, 10); //get length of array
long s = strtol( argv[3], NULL, 10 ); //get scaling factor

int *array = malloc(length*sizeof(int));

//allocate space for thread structs and identifiers
pthread_t *thread_array = malloc(nthreads * sizeof(pthread_t));
struct t_arg *thread_args = malloc(nthreads * sizeof(struct t_arg));

//Populate thread arguments for all the threads
for (i = 0; i < nthreads; i++){
    thread_args[i].array = array;
    thread_args[i].length = length;
    thread_args[i].s = s;
    thread_args[i].numthreads = nthreads;
    thread_args[i].id = i;
}
```

لاحقًا في `main`، عند استدعاء `pthread_create`، تُمرَّر بنية `t_args` المرتبطة بالـ thread كوسيطة:

```c
for (i = 0; i < nthreads; i++){
    pthread_create(&thread_array[i], NULL, scalar_multiply, &thread_args[i]);
}
```

وأخيرًا، ستبدو دالتنا `scalar_multiply` كما يلي:

```c
void * scalar_multiply(void* args) {
    //cast to a struct t_arg from void*
    struct t_arg * myargs = (struct t_arg *) args;

    //extract all variables from struct
    long myid =  myargs->id;
    long length = myargs->length;
    long s = myargs->s;
    long nthreads = myargs->numthreads;
    int * ap = myargs->array; //pointer to array in main

    //code as before
    long chunk = length/nthreads;
    long start = myid * chunk;
    long end  = start + chunk;
    if (myid == nthreads-1) {
        end = length;
    }

    int i;
    for (i = start; i < end; i++) {
        ap[i] *= s;
    }

    return NULL;
}
```

وexecution هذا الـ program تنفيذًا كاملًا تمرين نتركه للقارئ. يرجى ملاحظة أن معالجة الأخطاء حُذفت للإيجاز.

في الأمثلة التي نظرنا إليها حتى الآن، ينفّذ كل thread من دون تشارك data مع أي threads أخرى. وفي program الضرب القياسي، مثلًا، يكون كل عنصر في المصفوفة مستقلًا تمامًا عن جميع العناصر الأخرى، فلا حاجة إلى تشارك الـ threads data.

غير أن قدرة الـ thread على تشارك الـ data مع الـ threads الأخرى بسهولة من سماته الرئيسية. تذكّر أن جميع threads الـ process متعددة الـ threads تتشارك الكومة المشتركة للـ process. وفي هذا القسم، ندرس آليات تشارك الـ data والحماية المتاحة للـ threads بالتفصيل.

يشير **thread synchronization (تزامن الخيوط)** إلى إجبار الـ threads على الـ execution بترتيب معين. ومع أن تزامن الـ threads قد يضيف إلى زمن تشغيل الـ program، فإنه ضروري غالبًا لضمان صحة الـ program. ونناقش في هذا القسم أساسًا كيف تساعد بنية تزامن واحدة (وهي *قفل التبادل المتبادل*) في ضمان صحة program ذي threads. ونختم القسم بمناقشة بعض بنى التزامن الشائعة الأخرى: *السيمافورات* و*الحواجز* و*variables الشرط*.

### CountSort

لندرس مثالًا أعقد قليلًا يُسمى CountSort. وخوارزمية CountSort خوارزمية ترتيب خطية بسيطة (O(*N*)) لترتيب مجال صغير معروف من *R* value، حيث *R* أصغر بكثير من *N*. ولتوضيح كيفية عمل CountSort، فكّر في مصفوفة `A` من 15 عنصرًا، تحتوي جميعها قيمًا عشوائية بين 0 و9 (10 قيم ممكنة):

```
A = [9, 0, 2, 7, 9, 0, 1, 4, 2, 2, 4, 5, 0, 9, 1]
```

وبالنسبة إلى مصفوفة معينة، يعمل CountSort كما يلي:

1. يحصي تكرار كل value في المصفوفة.
2. يكتب فوق المصفوفة الأصلية بذكر كل value بحسب تكرارها.

وبعد الخطوة 1، يُوضع تكرار كل value في مصفوفة `counts` بطول 10، حيث value `counts[i]` هي تكرار الـ value *i* في المصفوفة `A`. فمثلًا، بما أن هناك ثلاثة عناصر قيمتها 2 في المصفوفة `A`، فإن `counts[2]` تساوي 3.

وتبدو مصفوفة `counts` المقابلة للمثال السابق كما يلي:

```
counts = [3, 2, 3, 0, 2, 1, 0, 1, 0, 3]
```

لاحظ أن مجموع جميع عناصر مصفوفة `counts` يساوي طول `A`، أي 15.

وتستخدم الخطوة 2 مصفوفة `counts` للكتابة فوق `A`، مستخدمةً أعداد التكرار لتحديد مجموعة الفهارس في `A` التي تخزّن كل value متعاقبة بترتيب مفروز. ولأن مصفوفة `counts` تدل على وجود ثلاثة عناصر قيمتها 0 وعنصرين قيمتهما 1 في المصفوفة `A`، ستكون العناصر الثلاثة الأولى من المصفوفة النهائية 0، والعنصران التاليان 1.

وبعد تشغيل الخطوة 2، تبدو المصفوفة النهائية كما يلي:

```
A = [0, 0, 0, 1, 1, 2, 2, 2, 4, 4, 5, 7, 9, 9, 9]
```

وفيما يلي تطبيق تتابعي لخوارزمية CountSort، مع تمييز دالتي `count` (الخطوة 1) و`overwrite` (الخطوة 2) بوضوح. وللإيجاز، لا نعيد إدراج الـ program كاملًا هنا، لكن يمكنك تنزيل الـ code المصدرية ([countSort.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countSort.c)).

```c
#define MAX 10 //the maximum value of an element. (10 means 0-9)

/*step 1:
 * compute the frequency of all the elements in the input array and store
 * the associated counts of each element in array counts. The elements in the
 * counts array are initialized to zero prior to the call to this function.
*/
void countElems(int *counts, int *array_A, long length) {
    int val, i;
    for (i = 0; i < length; i++) {
      val = array_A[i]; //read the value at index i
      counts[val] = counts[val] + 1; //update corresponding location in counts
    }
}

/* step 2:
 * overwrite the input array (array_A) using the frequencies stored in the
 *  array counts
*/
void writeArray(int *counts, int *array_A) {
    int i, j = 0, amt;

    for (i = 0; i < MAX; i++) { //iterate over the counts array
        amt = counts[i]; //capture frequency of element i
        while (amt > 0) { //while all values aren't written
            array_A[j] = i; //replace value at index j of array_A with i
            j++; //go to next position in array_A
            amt--; //decrease the amount written by 1
        }
    }
}

/* main function:
 * gets array length from command line args, allocates a random array of that
 * size, allocates the counts array, the executes step 1 of the CountSort
 * algorithm (countsElem) followed by step 2 (writeArray).
*/
int main( int argc, char **argv ) {
    //code ommitted for brevity -- download source to view full file

    srand(10); //use of static seed ensures the output is the same every run

    long length = strtol( argv[1], NULL, 10 );
    int verbose = atoi(argv[2]);

    //generate random array of elements of specified length
    int *array = malloc(length * sizeof(int));
    genRandomArray(array, length);

    //print unsorted array (commented out)
    //printArray(array, length);

    //allocate counts array and initializes all elements to zero.
    int counts[MAX] = {0};

    countElems(counts, array, length); //calls step 1
    writeArray(counts, array); //calls step2

    //print sorted array (commented out)
    //printArray(array, length);

    free(array); //free memory

    return 0;
}
```

وينتج عن تشغيل هذا الـ program على مصفوفة بحجم 15 المخرجات التالية:

```bash
$ ./countSort 15 1
array before sort:
5 8 8 5 8 7 5 1 7 7 3 3 8 3 4
result after sort:
1 3 3 3 4 5 5 5 7 7 7 8 8 8 8
```

والمُعامِل الثاني لهذا الـ program هو علم *الإسهاب* (verbose) الذي يدل على ما إذا كان الـ program يطبع مخرجات. وهذا خيار مفيد للمصفوفات الأكبر التي قد نريد تشغيل الـ program عليها من دون بالضرورة طباعة المخرجات.

### Parallelizing countElems: An Initial Attempt (جعل countElems متوازية: محاولة أولية)

يتألف CountSort من خطوتين رئيسيتين، تستفيد كل منهما من جعلها متوازية. وفي ما تبقى من الفصل، نركّز أساسًا على جعل الخطوة 1، أي الـ function `countElems`، متوازية. وتُترك موازاة الـ function `writeArray` تمرينًا للقارئ.

ويوضح مقطع الـ code التالي محاولة أولى لإنشاء function `countElems` بـ threads. وقد حُذفت أجزاء من الـ code (تحليل الوسائط ومعالجة الأخطاء) في هذا المثال للإيجاز، لكن الـ code المصدرية الكاملة يمكن تنزيلها من هنا ([countElems_p.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countElems_p.c)). وفي الـ code التالية، يحاول كل thread إحصاء تكرار عناصر المصفوفة في مكوّنه المسند من المصفوفة العامة ويحدّث مصفوفة عدّ عامة بالأعداد المكتشفة:

```c
/*parallel version of step 1 (first cut) of CountSort algorithm:
 * extracts arguments from args value
 * calculates the portion of the array that thread is responsible for counting
 * computes the frequency of all the elements in assigned component and stores
 * the associated counts of each element in counts array
*/
void *countElems( void *args ) {
    struct t_arg * myargs = (struct t_arg *)args;
    //extract arguments (omitted for brevity)
    int *array = myargs->ap;
    long *counts = myargs->countp;
    //... (get nthreads, length, myid)

    //assign work to the thread
    long chunk = length / nthreads; //nominal chunk size
    long start = myid * chunk;
    long end = (myid + 1) * chunk;
    long val;
    if (myid == nthreads-1) {
        end = length;
    }

    long i;
    //heart of the program
    for (i = start; i < end; i++) {
        val = array[i];
        counts[val] = counts[val] + 1;
    }

    return NULL;
}
```

وتبدو الـ function `main` شبه مطابقة لبرامجنا النموذجية السابقة:

```c
int main(int argc, char **argv) {

    if (argc != 4) {
        //print out usage info (ommitted for brevity)
        return 1;
    }

    srand(10); //static seed to assist in correctness check

    //parse command line arguments
    long t;
    long length = strtol(argv[1], NULL, 10);
    int verbose = atoi(argv[2]);
    long nthreads = strtol(argv[3], NULL, 10);

    //generate random array of elements of specified length
    int *array = malloc(length * sizeof(int));
    genRandomArray(array, length);

    //specify counts array and initialize all elements to zero
    long counts[MAX] = {0};

    //allocate threads and args array
    pthread_t *thread_array; //pointer to future thread array
    thread_array = malloc(nthreads * sizeof(pthread_t)); //allocate the array
    struct t_arg *thread_args = malloc( nthreads * sizeof(struct t_arg) );

    //fill thread array with parameters
    for (t = 0; t < nthreads; t++) {
        //ommitted for brevity...
    }

    for (t = 0; t < nthreads; t++) {
        pthread_create(&thread_array[t], NULL, countElems, &thread_args[t]);
    }

    for (t = 0; t < nthreads; t++) {
        pthread_join(thread_array[t], NULL);
    }

    free(thread_array);
    free(array);

    if (verbose) {
        printf("Counts array:\n");
        printCounts(counts);
    }
    return 0;
}
```

ولأغراض قابلية إعادة الإنتاج، تُهيَّأ مولّد الأعداد العشوائية بـ value ساكنة (10) لضمان احتواء `array` (وبالتالي `counts`) دائمًا المجموعة نفسها من الأعداد. وتطبع function إضافية (`printCounts`) محتويات مصفوفة `counts` العامة. والتوقع أن تظل محتويات مصفوفة `counts` هي نفسها دائمًا، أيًا كان عدد الـ threads المستخدم. وللإيجاز، أُزيلت معالجة الأخطاء من القائمة.

وينتج عن تصريف الـ program وتشغيله بخيط واحد وخيطين وأربعة threads على 10 ملايين عنصر ما يلي:

```bash
$ gcc -o countElems_p countElems_p.c -pthread

$./countElems_p 10000000 1 1
Counts array:
999170 1001044 999908 1000431 999998 1001479 999709 997250 1000804 1000207

$./countElems_p 10000000 1 2
Counts array:
661756 661977 657828 658479 657913 659308 658561 656879 658070 657276

$./countElems_p 10000000 1 4
Counts array:
579846 580814 580122 579772 582509 582713 582518 580917 581963 581094
```

لاحظ أن النتائج المطبوعة تتغير تغيرًا كبيرًا في كل تشغيل. وعلى وجه الخصوص، تبدو متغيرة كلما غيّرنا عدد الـ threads! ولا ينبغي أن يحدث هذا، لأن استخدامنا للبذرة الساكنة يضمن المجموعة نفسها من الأعداد في كل تشغيل. وتناقض هذه النتائج إحدى القواعد الأساسية للـ programs ذات الـ threads: ينبغي أن يكون إخراج الـ program صحيحًا ومتسقًا *بغض النظر* عن عدد الـ threads المستخدم.

ولأن محاولتنا الأولى لجعل `countElems` متوازية لا تبدو ناجحة، لنغص أعمق في ما يفعله هذا الـ program ونفحص كيف يمكن إصلاحه.

### Data Races (حالات سباق البيانات)

لفهم ما يجري، لنفكّر في تشغيل نموذجي بخيطين على نواتين منفصلتين في نظام متعدد الـ cores. تذكّر أن execution أي thread يمكن أن يُستبق في أي وقت بواسطة نظام التشغيل، ما يعني أن كل thread قد ينفّذ instructions مختلفة من function معينة في أي لحظة (أو ربما التعليمة نفسها). ويعرض [الجدول 1](#ExecSequence) مسارًا ممكنًا للـ execution عبر function `countElems`. ولتوضيح ما يجري توضيحًا أفضل، ترجمنا السطر `counts[val] = counts[val] + 1` إلى التسلسل التالي من الـ instructions المكافئة:

1. **اقرأ** `counts[val]` وضعها في register.
2. **عدّل** **register (السجل)** بزيادته بمقدار واحد.
3. **اكتب** محتويات الـ register إلى `counts[val]`.

ويُعرف هذا بـ**read-modify-write (نمط القراءة-التعديل-الكتابة)**. وفي المثال المعروض في [الجدول 1](#ExecSequence)، ينفّذ كل thread على core منفصلة (الخيط 0 على النواة 0، والخيط 1 على النواة 1). ونبدأ فحص execution الـ process عند الخطوة الزمنية *i*، حيث يكون لدى كلا الخيطين `val` تساوي 1.

| الزمن | الـ thread 0 | الـ thread 1 |
| --- | --- | --- |
| *i* | اقرأ counts[1] وضعها في register الـ core 0 | …​ |
| *i+1* | زد الـ register بمقدار 1 | اقرأ counts[1] وضعها في register الـ core 1 |
| *i+2* | اكتب فوق counts[1] محتويات الـ register | زد الـ register بمقدار 1 |
| *i+3* | …​ | اكتب فوق counts[1] محتويات الـ register |

لنفترض أن `counts[1]` كانت تحتوي الـ value 60 قبل تسلسل الـ execution في [الجدول 1](#ExecSequence). وفي الخطوة الزمنية *i*، يقرأ الـ thread 0 الـ value `counts[1]` ويضع الـ value 60 في register الـ core 0. وفي الخطوة الزمنية *i+1*، بينما يزيد الـ thread 0 register الـ core 0 بمقدار واحد، تُقرأ الـ value *الحالية* في `counts[1]` (وهي 60) إلى register الـ core 1 بواسطة الـ thread 1. وفي الخطوة الزمنية *i+2*، يحدّث الـ thread 0 الـ value `counts[1]` إلى 61 بينما يزيد الـ thread 1 الـ value المخزَّنة في سجله المحلي (60) بمقدار واحد. والنتيجة النهائية أن الـ value `counts[1]` يُكتب فوقها في الخطوة الزمنية *i+3* بواسطة الـ thread 1 بالـ value 61، لا 62 كما كنا نتوقع! ويؤدي هذا إلى أن `counts[1]` «تفقد» زيادة! {#ExecSequence}

ونشير إلى السيناريو الذي يحاول فيه خيطان الكتابة إلى موقع الـ memory نفسه بـ**data race (حالة سباق البيانات)**. وبصفة أعم، تشير **race condition (حالة السباق)** إلى أي سيناريو يعطي فيه الـ execution المتزامن لعمليتين نتيجة غير صحيحة. لاحظ أن القراءة المتزامنة لموقع `counts[1]` *لا* تشكّل في حد ذاتها حالة سباق، لأن الـ values يمكن قراءتها عمومًا من الـ memory وحدها من دون مشكلة. وقد كان الجمع بين هذه الخطوة والكتابات في `counts[1]` هو ما سبب النتيجة غير الصحيحة. ونمط القراءة-التعديل-الكتابة هذا مصدر شائع لنوع معين من حالات السباق يُسمى **حالة سباق الـ data** في معظم الـ programs ذات الـ threads. وفي مناقشتنا لحالات السباق وكيفية إصلاحها، نركّز على حالات سباق الـ data.

**ملاحظة — الـ processes الذرية**

> تُعرَّف الـ process بأنها **atomic (ذرية)** إذا رأى thread أنها تنفّذ من دون انقطاع (وبعبارة أخرى، كإجراء «كل شيء أو لا شيء»). وفي بعض المكتبات، تُستخدم كلمة مفتاحية أو type لتحديد أن كتلة حساب يجب أن تُعامل كذرية. وفي المثال السابق، السطر `counts[val] = counts[val] + 1` (حتى لو كُتب بالشكل `counts[val]++`) *ليس* ذريًا، لأن هذا السطر يقابل فعلًا عدة instructions على مستوى الآلة. ويلزم بنية تزامن مثل الاستبعاد المتبادل لضمان عدم وجود حالات سباق data. وبصفة عامة، ينبغي افتراض أن جميع الـ processes غير ذرية إلا إذا فُرض الاستبعاد المتبادل صراحةً.

تذكّر أن ليس كل تسلسلات execution الخيطين تسبب حالة سباق. فكّر في تسلسل الـ execution النموذجي للخيطين 0 و1 في [الجدول 2](#NoRaceExec).

| الزمن | الـ thread 0 | الـ thread 1 |
| --- | --- | --- |
| *i* | اقرأ counts[1] وضعها في register الـ core 0 | …​ |
| *i+1* | زد الـ register بمقدار 1 | …​ |
| *i+2* | اكتب فوق counts[1] محتويات الـ register | …​ |
| *i+3* | …​ | اقرأ counts[1] وضعها في register الـ core 1 |
| *i+4* | …​ | زد الـ register بمقدار 1 |
| *i+5* | …​ | اكتب فوق counts[1] محتويات الـ register |

في تسلسل الـ execution هذا، لا يقرأ الـ thread 1 من `counts[1]` إلا بعد أن يحدّثها الـ thread 0 بقيمته الجديدة (61). والنتيجة النهائية أن الـ thread 1 يقرأ الـ value 61 من `counts[1]` ويضعها في register الـ core 1 خلال الخطوة الزمنية *i+3*، ويكتب الـ value 62 إلى `counts[1]` في الخطوة الزمنية *i+5*. {#NoRaceExec}

ولإصلاح حالة سباق data، يجب أولًا عزل **critical section (القسم الحرج)**، أي المجموعة الجزئية من الـ code التي يجب أن تنفّذ **ذرّيًا** (بمعزل) لضمان سلوك صحيح. وفي الـ programs ذات الـ threads، تُحدَّد عادةً كتل الـ code التي تحدّث موردًا مشتركًا كأقسام حرجة.

وفي الـ function `countElems`، ينبغي وضع تحديثات مصفوفة `counts` في قسم حرج لضمان عدم فقدان values بسبب تحديث threads متعددة الموقع نفسه في الـ memory:

```c
long i;
for (i = start; i < end; i++) {
    val = array[i];
    counts[val] = counts[val] + 1; //this line needs to be protected
}
```

ولأن المشكلة الجوهرية في `countElems` هي الوصول المتزامن إلى `counts` من threads متعددة، تلزم آلية تضمن ألا ينفّذ داخل القسم الحرج إلا thread واحد في المرة. واستخدام بنية تزامن (مثل قفل التبادل المتبادل الذي يُغطّى في القسم التالي) سيجبر الـ threads على دخول القسم الحرج تتابعيًا.

*ما هو lock التبادل المتبادل؟ الجواب هناك في الخارج، وهو يبحث عنك، وسيجدك إن أردت ذلك.*

~Trinity وهي تشرح locks التبادل المتبادل لـ Neo (مع الاعتذار إلى *The Matrix*)

ولإصلاح حالة سباق الـ data، لنستخدم بنية تزامن تُعرف بقفل الاستبعاد المتبادل، أو **mutex (قفل التبادل المتبادل)**. وlocks التبادل المتبادل type من عناصر التزامن الأولية تضمن ألا يدخل وينفّذ الـ code داخل القسم الحرج إلا thread واحد في أي لحظة.

وقبل استخدام lock التبادل المتبادل، يجب على الـ program أولًا:

1. تعريف الـ lock في memory تتشاركها الـ threads (غالبًا كمتغير عام).
2. تهيئة الـ lock قبل أن تحتاج الـ threads إلى استخدامه (عادةً في الدالة `main`).

وتعرّف مكتبة Pthreads type `pthread_mutex_t` لـ locks التبادل المتبادل. ولتعريف variable lock، أضف هذا السطر:

```c
pthread_mutex_t mutex;
```

وتهيئة الـ lock باستخدام الـ function `pthread_mutex_init` التي تأخذ address lock وبنية سمات تُضبط عادةً على `NULL`:

```c
pthread_mutex_init(&mutex, NULL);
```

وعندما لا تعود الحاجة إلى الـ lock (عادةً في نهاية الدالة `main` بعد `pthread_join`)، ينبغي للـ program تحرير بنية الـ lock باستدعاء الـ function `pthread_mutex_destroy`:

```c
pthread_mutex_destroy(&mutex);
```

#### The Mutex: Locked and Loaded (قفل التبادل المتبادل: مقفل وجاهز)

الحالة الأولية لقفل التبادل المتبادل غير مقفلة، أي أنه قابل للاستخدام فورًا من أي thread. ولدخول قسم حرج، يجب على الـ thread أولًا حيازة الـ lock. ويتحقق ذلك باستدعاء الـ function `pthread_mutex_lock`. وبعد أن يحوز الـ thread الـ lock، لا يستطيع أي thread آخر دخول القسم الحرج حتى يحرّره الـ thread الحائز للقفل. وإذا استدعى thread آخر `pthread_mutex_lock` وكان الـ lock مقفلًا بالفعل، فسيُحجب الـ thread (أو ينتظر) حتى يصبح الـ lock متاحًا. تذكّر أن [*الحجب* يعني أن الـ thread لن يُجدول](https://diveintosystems.org/book/C13-OS/processes.html#_process_state) لاستخدام المعالج حتى يتحقق الشرط الذي ينتظره (أي توافر القفل).

وعند خروج الـ thread من القسم الحرج، يجب أن يستدعي الـ function `pthread_mutex_unlock` لتحرير الـ lock وجعله متاحًا لخيط آخر. وبذلك يمكن لخيط واحد على الأكثر حيازة الـ lock ودخول القسم الحرج في المرة، ما يمنع خيوطًا متعددة من *التسابق* لقراءة الـ variables المشتركة وتحديثها.

وبعد تعريف lock وتهيئته، يصبح السؤال التالي أين ينبغي وضع دالتي الـ lock وفتح الـ lock لفرض القسم الحرج فرضًا أفضل. وإليك محاولة أولية لتعزيز الـ function `countElems` بقفل تبادل متبادل (يمكن تنزيل الـ code الكاملة من [countElems_p_v2.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countElems_p_v2.c)):

```c
pthread_mutex_t mutex; //global declaration of mutex, initialized in main()

/*parallel version of step 1 of CountSort algorithm (attempt 1 with mutexes):
 * extracts arguments from args value
 * calculates component of the array that thread is responsible for counting
 * computes the frequency of all the elements in assigned component and stores
 * the associated counts of each element in counts array
*/
void *countElems( void *args ) {
    //extract arguments
    //ommitted for brevity
    int *array = myargs->ap;
    long *counts = myargs->countp;

    //assign work to the thread
    long chunk = length / nthreads; //nominal chunk size
    long start = myid * chunk;
    long end = (myid + 1) * chunk;
    long val;
    if (myid == nthreads - 1) {
        end = length;
    }
    long i;

    //heart of the program
    pthread_mutex_lock(&mutex); //acquire the mutex lock
    for (i = start; i < end; i++) {
        val = array[i];
        counts[val] = counts[val] + 1;
    }
    pthread_mutex_unlock(&mutex); //release the mutex lock

    return NULL;
}
```

وتُوضع دالتا تهيئة الـ lock وتدميره في `main` حول دالتي إنشاء الـ threads وضمّها:

```c
//code snippet from main():

pthread_mutex_init(&mutex, NULL); //initialize the mutex

for (t = 0; t < nthreads; t++) {
    pthread_create( &thread_array[t], NULL, countElems, &thread_args[t] );
}

for (t = 0; t < nthreads; t++) {
    pthread_join(thread_array[t], NULL);
}
pthread_mutex_destroy(&mutex); //destroy (free) the mutex
```

لنعد تصريف هذا الـ program الجديد ونشغّله مع تغيير عدد الـ threads:

```bash
$ ./countElems_p_v2 10000000 1 1
Counts array:
999170 1001044 999908 1000431 999998 1001479 999709 997250 1000804 1000207

$ ./countElems_p_v2 10000000 1 2
Counts array:
999170 1001044 999908 1000431 999998 1001479 999709 997250 1000804 1000207

$ ./countElems_p_v2 10000000 1 4
Counts array:
999170 1001044 999908 1000431 999998 1001479 999709 997250 1000804 1000207
```

ممتاز، صارت المخرجات *أخيرًا* متسقة بغض النظر عن عدد الـ threads المستخدم!

تذكّر أن من الأهداف الرئيسية الأخرى لتعدد الـ threads تقليل زمن تشغيل الـ program كلما زاد عدد الـ threads (وبعبارة أخرى، *تسريع* تنفيذ البرنامج). لنقِس أداء الـ function `countElems`. ومع أن استخدام أداة سطر أوامر مثل `time -p` قد يغريك، تذكّر أن استدعاء `time -p` يقيس الزمن الحائطي للـ program *كله* (بما في ذلك توليد العناصر العشوائية) *لا* تشغيل الـ function `countElems` وحدها. وفي هذه الحالة، الأفضل استخدام نداء نظام مثل `gettimeofday` يتيح للمستخدم قياس الزمن الحائطي لقسم معين من الـ code قياسًا دقيقًا. وينتج عن قياس `countElems` على 100 مليون عنصر أزمنة التشغيل التالية:

```bash
$ ./countElems_p_v2 100000000 0 1
Time for Step 1 is 0.368126 s

$ ./countElems_p_v2 100000000 0 2
Time for Step 1 is 0.438357 s

$ ./countElems_p_v2 100000000 0 4
Time for Step 1 is 0.519913 s
```

إضافة مزيد من الـ threads تجعل الـ program *أبطأ*! وهذا يناقض هدف جعل الـ programs *أسرع* بالـ threads.

ولفهم ما يجري، فكّر في مكان وضع الـ locks في الـ function `countsElems`:

```c
//code snippet from the countElems function from earlier
//the heart of the program
pthread_mutex_lock(&mutex); //acquire the mutex lock
for (i = start; i < end; i++){
    val = array[i];
    counts[val] = counts[val] + 1;
}
pthread_mutex_unlock(&mutex); //release the mutex lock
```

في هذا المثال، وضعنا الـ lock حول loop `for` *بالكامل*. ومع أن هذا الوضع يحل مشكلات الصحة، فهو قرار بالغ السوء من منظور الأداء — فالقسم الحرج يشمل الآن جسم الـ loop كله. ووضع الـ locks بهذه الطريقة يضمن ألا ينفّذ الـ loop إلا thread واحد في المرة، ما يجعل الـ program تتابعيًا فعليًا!

#### The Mutex: Reloaded (قفل التبادل المتبادل: النسخة المحمَّلة)

لنجرّب مقاربة أخرى ونضع دالتي lock الـ lock وفتحه داخل كل تكرار من تكرارات الـ loop:

```c
/*modified code snippet of countElems function:
 *locks are now placed INSIDE the for loop!
*/
//the heart of the program
for (i = start; i < end; i++) {
    val = array[i];
    pthread_mutex_lock(&m); //acquire the mutex lock
    counts[val] = counts[val] + 1;
    pthread_mutex_unlock(&m); //release the mutex lock
}
```

قد يبدو هذا في البداية حلًا أفضل لأن كل thread يستطيع دخول الـ loop على التوازي، ولا يتسلسل إلا عند وصوله إلى الـ lock. والقسم الحرج صغير جدًا، إذ يشمل السطر `counts[val] = counts[val] + 1` فقط.

لنجرِ أولًا فحص صحة على هذه النسخة من الـ program:

```bash
$ ./countElems_p_v3 10000000 1 1
Counts array:
999170 1001044 999908 1000431 999998 1001479 999709 997250 1000804 1000207

$ ./countElems_p_v3 10000000 1 2
Counts array:
999170 1001044 999908 1000431 999998 1001479 999709 997250 1000804 1000207

$ ./countElems_p_v3 10000000 1 4
Counts array:
999170 1001044 999908 1000431 999998 1001479 999709 997250 1000804 1000207
```

حتى الآن، كل شيء جيد. وتنتج هذه النسخة من الـ program أيضًا مخرجات متسقة بغض النظر عن عدد الـ threads المستخدمة.

والآن، لننظر إلى الأداء:

```bash
$ ./countElems_p_v3 100000000 0 1
Time for Step 1 is 1.92225 s

$ ./countElems_p_v3 100000000 0 2
Time for Step 1 is 10.9704 s

$ ./countElems_p_v3 100000000 0 4
Time for Step 1 is 9.13662 s
```

وينتج عن تشغيل هذه النسخة من الـ code (والمثير للعجب) زمن تشغيل *أبطأ بدرجة كبيرة*!

وتبيّن أن lock lock التبادل المتبادل وفتحه عمليتان مكلفتان. تذكّر ما غُطّي في مناقشة [تحسينات نداء الـ functions](https://diveintosystems.org/book/C12-CodeOpt/loops_functions.html#_function_inlining): استدعاء function بتكرار (وبلا داعٍ) في loop يمكن أن يكون سببًا رئيسيًا لإبطاء الـ program. وفي استخدامنا السابق لـ locks التبادل المتبادل، كان كل thread يقفل الـ lock ويفتحه مرة واحدة بالضبط. وفي الحل الحالي، يقفل كل thread الـ lock ويفتحه *n/t* مرة، حيث *n* حجم المصفوفة و*t* عدد الـ threads و*n/t* حجم مكوّن المصفوفة المسند إلى كل thread بعينه. ونتيجة لذلك، تؤدي كلفة processes الـ lock الإضافية إلى إبطاء execution الـ loop بدرجة كبيرة.

#### The Mutex: Revisited (قفل التبادل المتبادل: إعادة النظر)

إضافةً إلى حماية القسم الحرج لتحقيق سلوك صحيح، سيستخدم الحل المثالي دالتي الـ lock وفتح الـ lock بأقل قدر ممكن، ويقلل القسم الحرج إلى أصغر حجم ممكن.

يحقق التطبيق الأصلي الشرط الأول، بينما يحاول التطبيق الثاني إنجاز الثاني. وللوهلة الأولى، يبدو الشرطان غير متوافقين. فهل من طريقة لإنجاز كليهما فعلًا (وبينما نفعل ذلك، تسريع تنفيذ برنامجنا)؟

في المحاولة التالية، يحتفظ كل thread بمصفوفة عدّ خاصة *محلية* على مكدّسه. ولأن المصفوفة محلية لكل thread، يستطيع الـ thread الوصول إليها من دون lock — فلا خطر لحدوث حالة سباق على data غير مشتركة بين الـ threads. ويعالج كل thread مجموعته الجزئية المسندة من المصفوفة المشتركة ويملأ مصفوفة عدّه المحلية. وبعد إحصاء جميع الـ values ضمن مجموعته الجزئية، يقوم كل thread بما يلي:

1. يقفل الـ lock المشترك (دخول قسم حرج).
2. يضيف الـ values من مصفوفة عدّه المحلية إلى مصفوفة العدّ المشتركة.
3. يفتح الـ lock المشترك (خروج من القسم الحرج).

وتقييد كل thread بتحديث مصفوفة العدّ المشتركة مرة واحدة فقط يقلل بدرجة كبيرة تنافس الـ variables المشتركة ويقلل processes الـ lock المكلفة.

وفيما يلي دالتنا المعدّلة `countElems`. ويمكن الوصول إلى الـ code المصدرية الكاملة لهذا الـ program النهائي في ([countElems_p_v3.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countElems_p_v3.c)):

```c
/*parallel version of step 1 of CountSort algorithm (final attempt w/mutexes):
 * extracts arguments from args value
 * calculates component of the array that thread is responsible for counting
 * computes the frequency of all the elements in assigned component and stores
 * the associated counts of each element in counts array
*/
void *countElems( void *args ) {
    //extract arguments
    //ommitted for brevity
    int *array = myargs->ap;
    long *counts = myargs->countp;

    //local declaration of counts array, initializes every element to zero.
    long local_counts[MAX] = {0};

    //assign work to the thread
    long chunk = length / nthreads; //nominal chunk size
    long start = myid * chunk;
    long end = (myid + 1) * chunk;
    long val;
    if (myid == nthreads-1)
        end = length;

    long i;

    //heart of the program
    for (i = start; i < end; i++) {
        val = array[i];

        //updates local counts array
        local_counts[val] = local_counts[val] + 1;
    }

    //update to global counts array
    pthread_mutex_lock(&mutex); //acquire the mutex lock
    for (i = 0; i < MAX; i++) {
        counts[i] += local_counts[i];
    }
    pthread_mutex_unlock(&mutex); //release the mutex lock

    return NULL;
}
```

ولهذه النسخة سمات إضافية قليلة:

- وجود `local_counts`، وهي مصفوفة خاصة بنطاق كل thread (أي مخصصة على مكدّس الخيط). ومثل `counts`، تحتوي `local_counts` عناصر `MAX`، حيث `MAX` أقصى value يمكن أن يحملها أي عنصر في مصفوفة إدخالنا.
- يجري كل thread تحديثات على `local_counts` بوتيرته الخاصة، من دون أي تنافس على variables مشتركة.
- نداء واحد إلى `pthread_mutex_lock` يحمي تحديث كل thread للمصفوفة العامة `counts`، وهو تحديث يحدث مرة واحدة فقط في نهاية execution كل thread.

وبهذه الطريقة، نقلل الوقت الذي يقضيه كل thread في قسم حرج إلى تحديث مصفوفة العدّ المشتركة فقط. ومع أنه لا يستطيع دخول القسم الحرج إلا thread واحد في المرة، فالوقت الذي يقضيه كل thread فيه يتناسب مع `MAX` لا مع *n*، طول المصفوفة العامة. ولأن `MAX` أصغر بكثير من *n*، ينبغي أن نرى تحسنًا في الأداء.

لنقِس الآن أداء هذه النسخة من شيفرتنا:

```bash
$ ./countElems_p_v3 100000000 0 1
Time for Step 1 is 0.334574 s

$ ./countElems_p_v3 100000000 0 2
Time for Step 1 is 0.209347 s

$ ./countElems_p_v3 100000000 0 4
Time for Step 1 is 0.130745 s
```

يا للفرق! فبرنامجنا لا يحسب الإجابات الصحيحة فحسب، بل ينفّذ أيضًا أسرع كلما زدنا عدد الـ threads.

والدرس المستفاد هنا هو: لتقليل القسم الحرج بفعالية، استخدم variables محلية لتجميع الـ values الوسيطة. وبعد انتهاء العمل الشاق الذي يتطلب التوازي، استخدم lock تبادل متبادل لتحديث أي variable (متغيرات) مشتركة بأمان.

#### Deadlock (التجمّد)

في بعض الـ programs، تعتمد الـ threads المنتظرة على بعضها. وقد تنشأ حالة تُسمى **deadlock (التجمّد)** عند تطبيق عناصر تزامن متعددة مثل locks التبادل المتبادل تطبيقًا خاطئًا. فخيط المتجمّد يُحجب عن الـ execution بواسطة thread آخر *محجوب هو نفسه* على thread محجوب. والازدحام التام (الذي لا تستطيع فيه السيارات من جميع الاتجاهات التقدم بسبب انسدادها بسيارات أخرى) مثال واقعي شائع على التجمّد يحدث عند تقاطعات المدن المزدحمة.

ولتوضيح سيناريو تجمّد في الـ code، لنفكّر في مثال يُستخدم فيه تعدد الـ threads لـ execution تطبيق مصرفي. وتُعرَّف كل حساب مستخدم برصيد وقفل تبادل متبادل خاص به (يضمن عدم حدوث حالات سباق عند تحديث الرصيد):

```c
struct account {
    pthread_mutex_t lock;
    int balance;
};
```

لنفكّر في التطبيق الساذج التالي لـ function `Transfer` التي تنقل مالًا من حساب مصرفي إلى آخر:

```c
void *Transfer(void *args){
    //argument passing removed to increase readability
    //...

    pthread_mutex_lock(&fromAcct->lock);
    pthread_mutex_lock(&toAcct->lock);

    fromAcct->balance -= amt;
    toAcct->balance += amt;

    pthread_mutex_unlock(&fromAcct->lock);
    pthread_mutex_unlock(&toAcct->lock);

    return NULL;
}
```

لنفترض أن الخيطين 0 و1 ينفّذان بالتزامن ويمثلان المستخدمين A وB على الترتيب. ولنفكّر الآن في الوضع الذي يريد فيه A وB تحويل مال أحدهما للآخر: يريد A تحويل 20 دولارًا إلى B، بينما يريد B تحويل 40 إلى A.

وفي مسار الـ execution المميز في [الشكل 1](#deadlockFig)، ينفّذ الخيطان بالتزامن الـ function `Transfer`. فيحوز الـ thread 0 lock `acctA` بينما يحوز الـ thread 1 lock `acctB`. والآن فكّر في ما يحدث. لمواصلة الـ execution، يحتاج الـ thread 0 إلى حيازة lock `acctB` الذي يحوزه الـ thread 1. وبالمثل، يحتاج الـ thread 1 إلى حيازة lock `acctA` لمواصلة الـ execution، وهو محجوز للخيط 0. ولأن كلا الخيطين محجوبان على الآخر، فهما في تجمّد.

![خيطان مجمّدان أحدهما بالآخر](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-0-deadlock.webp){#deadlockFig} الشكل 1. مثال على التجمّد

ومع أن نظام التشغيل يوفّر بعض الحماية من التجمّد، ينبغي للمبرمجين الانتباه إلى كتابة code تزيد احتمال التجمّد. فمثلًا، كان يمكن تجنّب السيناريو السابق بإعادة ترتيب الـ locks بحيث يحيط كل زوج lock/فتح lock بعبارة تحديث الرصيد المرتبطة به فقط:

```c
void *Transfer(void *args){
    //argument passing removed to increase readability
    //...

    pthread_mutex_lock(&fromAcct->lock);
    fromAcct->balance -= amt;
    pthread_mutex_unlock(&fromAcct->lock);

    pthread_mutex_lock(&toAcct->lock);
    toAcct->balance += amt;
    pthread_mutex_unlock(&toAcct->lock);

    return NULL;
}
```

والتجمّد ليس حالة خاصة بالـ threads. فالـ processes (خصوصًا تلك التي تتواصل مع بعضها) يمكن أن تتجمد مع بعضها. وينبغي للمبرمجين الانتباه إلى عناصر التزامن الأولية التي يستخدمونها وعواقب استخدامها استخدامًا خاطئًا.

تُستخدم السيمافورات عادةً في أنظمة التشغيل والـ programs المتزامنة التي يكون الهدف فيها إدارة الوصول المتزامن إلى مجموعة موارد. وعند استخدام سيمافور، ليس الهدف *من* يملك ماذا، بل *كم* من الموارد لا يزال متاحًا. وتختلف السيمافورات عن locks التبادل المتبادل في عدة أوجه:

- لا يلزم أن تكون السيمافورات في حالة ثنائية (مقفلة أو غير مقفلة). فنوع خاص من السيمافورات يُسمى *سيمافور العدّ* يمكن أن تتراوح قيمته من 0 إلى عدد ما *r*، حيث *r* عدد الموارد الممكنة. وكلما أُنتج مورد، يزداد السيمافور. وكلما استُخدم مورد، ينقص السيمافور. وعندما تكون value سيمافور العدّ 0، فهذا يعني عدم توافر أي موارد، ويجب على أي threads أخرى تحاول حيازة مورد أن تنتظر (أي تُحجب).
- يمكن أن تكون السيمافورات مقفلة افتراضيًا.

ومع أن lock التبادل المتبادل و variables الشرط يمكنهما محاكاة وظيفة السيمافور، فقد يكون استخدام سيمافور أبسط وأكفأ في بعض الحالات. وللسيمافورات أيضًا ميزة أن *أي* thread يمكنه فتح السيمافور (خلافًا لقفل التبادل المتبادل حيث يجب أن يفتحه الخيط المستدعي).

والسيمافورات ليست جزءًا من مكتبة Pthreads، لكن هذا لا يعني أنه لا يمكنك استخدامها. وفي أنظمة Linux وmacOS، يمكن الوصول إلى عناصر السيمافور الأولية من `semaphore.h` الموجود عادةً في `/usr/include`. ولأنه لا يوجد معيار، قد تختلف نداءات الـ functions على أنظمة مختلفة. ومع ذلك، فللمكتبة السيمافور تصريحات مشابهة لتصريحات locks التبادل المتبادل:

- عرّف سيمافورًا (النوع `sem_t`، مثل `sem_t semaphore`).
- هيّئ سيمافورًا باستخدام `sem_init` (عادةً في `main`). وللـ function `sem_init` ثلاثة مُعامِلات: الأول address سيمافور، والثاني حالته الأولية (مقفل أو غير مقفل)، والمُعامِل الثالث يدل على ما إذا كان ينبغي تشارك السيمافور مع threads process (مثلًا بالقيمة 0) أو بين الـ processes (مثلًا بالقيمة 1). وهذا مفيد لأن السيمافورات تُستخدم عادةً لتزامن الـ processes. فمثلًا، تهيئة سيمافور بالنداء `sem_init(&semaphore, 1, 0)` تدل على أن سيمافورنا مقفل ابتدائيًا (المُعامِل الثاني هو 1)، وأنه سيُتشارك بين threads process مشتركة (المُعامِل الثالث هو 0). وفي المقابل، تبدأ locks التبادل المتبادل دائمًا غير مقفلة. ومن المهم ملاحظة أن الـ function المكافئة في macOS هي `sem_open`.
- دمّر سيمافورًا باستخدام `sem_destroy` (عادةً في `main`). وتأخذ هذه الـ function مؤشرًا إلى السيمافور فقط (`sem_destroy(&semaphore)`). لاحظ أن الـ function المكافئة في macOS قد تكون `sem_unlink` أو `sem_close`.
- تدل الـ function `sem_wait` على أن موردًا قيد الاستخدام، وتنقص السيمافور. وإذا كانت value السيمافور أكبر من 0 (دلالةً على توافر موارد)، تعود الـ function فورًا ويُسمح للخيط بالمتابعة. وإذا كانت value السيمافور 0 بالفعل، يُحجب الـ thread حتى يتوافر مورد (أي تصبح للسيمافور قيمة موجبة). ويبدو نداء `sem_wait` عادةً بالشكل `sem_wait(&semaphore)`.
- تدل الـ function `sem_post` على تحرير مورد، وتزيد السيمافور. وتعود هذه الـ function فورًا. وإذا كان هناك thread منتظر على السيمافور (أي كانت قيمة السيمافور 0 سابقًا)، فسيأخذ الـ thread الآخر ملكية المورد المحرَّر. ويبدو نداء `sem_post` بالشكل `sem_post(&semaphore)`.

وlocks التبادل المتبادل والسيمافورات ليست المثال الوحيد على عناصر التزامن التي يمكن استخدامها في سياق الـ programs متعددة الـ threads. وفي هذا القسم الفرعي سنناقش بإيجاز عنصرَي التزامن الحاجز و variable الشرط، وكلاهما جزء من مكتبة Pthreads.

#### Barriers (الحواجز) {#_barriers}

**barrier (الحاجز)** type من عناصر التزامن يجبر *جميع* الـ threads على الوصول إلى نقطة مشتركة في الـ execution قبل إطلاق الـ threads لمتابعة الـ execution بالتزامن. وتوفّر Pthreads عنصر تزامن أولي للحاجز. ولاستخدام حواجز Pthreads، يلزم فعل ما يلي:

- تعريف variable حاجز عام (مثل `pthread_barrier_t barrier`)
- تهيئة الحاجز في `main` (`pthread_barrier_init(&barrier)`)
- تدمير الحاجز في `main` بعد الاستخدام (`pthread_barrier_destroy(&barrier)`)
- استخدام الـ function `pthread_barrier_wait` لإنشاء نقطة تزامن.

ويعرض الـ program التالي استخدام حاجز في function تُسمى `threadEx`:

```c
void *threadEx(void *args){
    //parse args
    //...
    long myid = myargs->id;
    int nthreads = myargs->numthreads;
    int *array = myargs->array

    printf("Thread %ld starting thread work!\n", myid);
    pthread_barrier_wait(&barrier); //forced synchronization point
    printf("All threads have reached the barrier!\n");
    for (i = start; i < end; i++) {
        array[i] = array[i] * 2;
    }
    printf("Thread %ld done with work!\n", myid);

    return NULL;
}
```

في هذا المثال، لا يستطيع أي thread بدء معالجة جزئه المسند من المصفوفة حتى *يُطبع* في *كل* thread الرسالة الـ function على بدء العمل. ومن دون الحاجز، من الممكن أن يكون thread قد أنهى عمله قبل أن تطبع الـ threads الأخرى رسالتها عن بدء العمل! لاحظ أنه *ما زال* ممكنًا أن يطبع thread رسالة انتهائه من العمل قبل أن ينتهي thread آخر.

#### Condition Variables (متغيرات الشرط) {#_condition_variables}

تجبر variables الشرط خيطًا على الحجب حتى بلوغ شرط معين. ويفيد هذا العنصر في السيناريوهات التي يجب فيها بلوغ شرط قبل أن يؤدّي الـ thread عملًا ما. وفي غياب variables الشرط، سيتعين على الـ thread فحص بلوغ الشرط مرارًا بتكرار، مستهلكًا المعالج باستمرار. وتُستخدم variables الشرط دائمًا مقترنة بقفل تبادل متبادل. وفي هذا النوع من عناصر التزامن، يفرض الـ lock الاستبعاد المتبادل، بينما يضمن variable الشرط بلوغ شروط معينة قبل أن يحوز الـ thread الـ lock.

لـ variables الشرط في POSIX النوع `pthread_cond_t`. وكما في عنصرَي الـ lock والحاجز، يجب تهيئة variables الشرط قبل استخدامها وتدميرها بعده.

ولتهيئة variable شرط، استخدم الـ function `pthread_cond_init`. ولتدمير variable شرط، استخدم الـ function `pthread_cond_destroy`.

والدالتان الشائع استدعاؤهما عند استخدام variables الشرط هما `pthread_cond_wait` و`pthread_cond_signal`. وتحتاج كلتا الدالتين address lock تبادل متبادل إضافةً إلى address variable الشرط:

- تأخذ الـ function `pthread_cond_wait(&cond, &mutex)` عنواني variable شرط `cond` وقفل `mutex` كمُعامِلَيها. وتسبب حجب الـ thread المستدعي على variable الشرط `cond` حتى يشير إليه thread آخر (أو «يوقظه»).
- تسبب الـ function `pthread_cond_signal(&cond)` إلغاء حجب (أو إشعار) thread آخر منتظر على variable الشرط `cond` (بحسب أولوية الجدولة). وإذا لم تكن هناك threads محجوبة حاليًا على الشرط، فلا أثر للـ function. وخلافًا لـ `pthread_cond_wait`، يمكن استدعاء الـ function `pthread_cond_signal` من thread سواء كان يملك الـ lock الذي يُستدعى فيه `pthread_cond_wait` أم لا.

#### Condition Variable Example (مثال على متغير الشرط)

تقليديًا، تكون variables الشرط أكثر فائدة عندما تنتظر مجموعة جزئية من الـ threads مجموعة أخرى لإكمال إجراء ما. وفي المثال التالي، نستخدم خيوطًا متعددة لمحاكاة مجموعة مزارعين يجمعون البيض من مجموعة دجاجات. ويمثّل «Chicken» و«Farmer» صنفين منفصلين من الـ threads. ويمكن تنزيل الـ code الكاملة لهذا الـ program ([layeggs.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/layeggs.c)). لاحظ أن القائمة تستبعد كثيرًا من التعليقات ومعالجة الأخطاء للإيجاز.

تنشئ الـ function `main` متغيرًا مشتركًا `num_eggs` (يدل على العدد الإجمالي للبيض المتاح في أي لحظة)، و`mutex` مشتركًا (يُستخدم كلما وصل خيط إلى `num_eggs`)، و variable شرط مشتركًا `eggs`. ثم تنشئ خيطَي Chicken وخيطَي Farmer:

```c
int main(int argc, char **argv){
    //... declarations omitted for brevity

    // these will be shared by all threads via pointer fields in t_args
    int num_eggs;           // number of eggs ready to collect
    pthread_mutex_t mutex;  // mutex associated with cond variable
    pthread_cond_t  eggs;   // used to block/wake-up farmer waiting for eggs

    //... args parsing removed for brevity

    num_eggs = 0; // number of eggs ready to collect
    ret = pthread_mutex_init(&mutex, NULL); //initialize the mutex
    pthread_cond_init(&eggs, NULL); //initialize the condition variable

    //... thread_array and thread_args creation/filling omitted for brevity

    // create some chicken and farmer threads
    for (i = 0; i < (2 * nthreads); i++) {
        if ( (i % 2) == 0 ) {
            ret = pthread_create(&thread_array[i], NULL,
                                 chicken, &thread_args[i]);
        }
        else {
            ret = pthread_create(&thread_array[i], NULL,
                                 farmer, &thread_args[i] );
        }
    }

    // wait for chicken and farmer threads to exit
    for (i = 0; i < (2 * nthreads); i++)  {
        ret = pthread_join(thread_array[i], NULL);
    }

    // clean-up program state
    pthread_mutex_destroy(&mutex); //destroy the mutex
    pthread_cond_destroy(&eggs);   //destroy the cond var

    return 0;
}
```

وكل thread Chicken مسؤول عن وضع عدد معين من البيض:

```c
void *chicken(void *args ) {
    struct t_arg *myargs = (struct t_arg *)args;
    int *num_eggs, i, num;

    num_eggs = myargs->num_eggs;
    i = 0;

    // lay some eggs
    for (i = 0; i < myargs->total_eggs; i++) {
        usleep(EGGTIME); //chicken sleeps

        pthread_mutex_lock(myargs->mutex);
        *num_eggs = *num_eggs + 1;  // update number of eggs
        num = *num_eggs;
        pthread_cond_signal(myargs->eggs); // wake a sleeping farmer (squawk)
        pthread_mutex_unlock(myargs->mutex);

        printf("chicken %d created egg %d available %d\n",myargs->id,i,num);
    }
    return NULL;
}
```

لوضع بيضة، ينام thread Chicken مدة، ثم يحوز الـ lock ويحدّث العدد الإجمالي للبيض المتاح بواحد. وقبل تحرير الـ lock، «يوقظ» thread Chicken مزارعًا نائمًا (بصياحه على الأرجح). ويكرر thread Chicken الدورة حتى يضع كل البيض الذي يعتزم وضعه (`total_eggs`).

وكل thread Farmer مسؤول عن جمع `total_eggs` بيضة من مجموعة الدجاجات (لإفطاره على الأرجح):

```c
void *farmer(void *args ) {
    struct t_arg * myargs = (struct t_arg *)args;
    int *num_eggs, i, num;

    num_eggs = myargs->num_eggs;

    i = 0;

    for (i = 0; i < myargs->total_eggs; i++) {
        pthread_mutex_lock(myargs->mutex);
        while (*num_eggs == 0 ) { // no eggs to collect
            // wait for a chicken to lay an egg
            pthread_cond_wait(myargs->eggs, myargs->mutex);
        }

        // we hold mutex lock here and num_eggs > 0
        num = *num_eggs;
        *num_eggs = *num_eggs - 1;
        pthread_mutex_unlock(myargs->mutex);

        printf("farmer %d gathered egg %d available %d\n",myargs->id,i,num);
    }
    return NULL;
}
```

يحوز كل thread Farmer الـ lock قبل فحص الـ variable المشترك `num_eggs` لمعرفة ما إذا كان هناك بيض متاح (`*num_eggs == 0`). وما دام لا يوجد بيض متاح، يُحجب thread Farmer (أي يأخذ قسطًا من النوم).

وبعد أن «يستيقظ» thread Farmer بسبب إشارة من thread Chicken، يتحقق من أن بيضة لا تزال متاحة (فقد يلتقطها مزارع آخر أولًا)، وإن كان الأمر كذلك «يجمع» المزارع بيضة (منقصًا `num_eggs` بواحد) ويحرر الـ lock.

وبهذه الطريقة، يعمل Chicken وFarmer معًا لوضع/جمع البيض. وتضمن variables الشرط ألا يجمع أي thread Farmer بيضة حتى تضعها دجاجة.

#### Broadcasting (البث) {#_broadcasting}

من الـ functions الأخرى المستخدمة مع variables الشرط `pthread_cond_broadcast`، وهي مفيدة عندما تكون threads متعددة محجوبة على شرط معين. ويؤدي استدعاء `pthread_cond_broadcast(&cond)` إلى إيقاظ *جميع* الـ threads المحجوبة على الشرط `cond`. وفي المثال التالي، نوضح كيف يمكن لـ variables الشرط execution عنصر الحاجز المناقش سابقًا:

```c
// mutex (initialized in main)
pthread_mutex_t mutex;

// condition variable signifying the barrier (initialized in main)
pthread_cond_t barrier;

void *threadEx_v2(void *args){
    // parse args
    // ...

    long myid = myargs->id;
    int nthreads = myargs->numthreads;
    int *array = myargs->array

    // counter denoting the number of threads that reached the barrier
    int *n_reached = myargs->n_reached;

    // start barrier code
    pthread_mutex_lock(&mutex);
    *n_reached++;

    printf("Thread %ld starting work!\n", myid)

    // if some threads have not reached the barrier
    while (*n_reached < nthreads) {
        pthread_cond_wait(&barrier, &mutex);
    }
    // all threads have reached the barrier
    printf("all threads have reached the barrier!\n");
    pthread_cond_broadcast(&barrier);

    pthread_mutex_unlock(&mutex);
    // end barrier code

    // normal thread work
    for (i = start; i < end; i++) {
        array[i] = array[i] * 2;
    }
    printf("Thread %ld done with work!\n", myid);

    return NULL;
}
```

للـ function `threadEx_v2` الوظيفة نفسها التي لـ `threadEx`. وفي هذا المثال، يُسمى variable الشرط `barrier`. وعندما يحوز كل thread الـ lock، يزيد `n_reached`، أي عدد الـ threads التي وصلت إلى تلك النقطة. وما دام عدد الـ threads التي وصلت إلى الحاجز أقل من العدد الإجمالي للـ threads، ينتظر الـ thread على variable الشرط `barrier` والـ lock `mutex`.

لكن عندما يصل الـ thread الأخير إلى الحاجز، يستدعي `pthread_cond_broadcast(&barrier)` التي تحرّر *جميع* الـ threads الأخرى المنتظرة على variable الشرط `barrier`، فتتيح لها متابعة الـ execution.

هذا المثال مفيد لتوضيح الـ function `pthread_cond_broadcast`؛ لكن من الأفضل استخدام عنصر الحاجز الأولي في Pthreads كلما لزمت الحواجز في program.

ومن الأسئلة التي يميل الطلاب إلى طرحها: هل يمكن استبدال loop `while` حول نداء `pthread_cond_wait` في code `farmer` و`threadEx_v2` بعبارة `if`؟ في الواقع، loop `while` هذه ضرورية تمامًا لسببين رئيسيين. أولًا، قد يتغير الشرط قبل أن يصل الـ thread المستيقظ لمتابعة الـ execution. وتفرض loop `while` إعادة اختبار الشرط اختبارًا أخيرًا. وثانيًا، الـ function `pthread_cond_wait` عرضة لـ**spurious wakeups (الاستيقاظات الكاذبة)**، حيث يُوقظ thread خطأً حتى لو لم يكن الشرط متحققًا. و loop `while` في الواقع مثال على **predicate loop (حلقة محمول)** تفرض فحصًا أخيرًا لـ variable الشرط قبل تحرير الـ lock. ولذلك فإن استخدام loops المحمول ممارسة صحيحة عند استخدام variables الشرط.

حتى الآن، استخدمنا الـ function `gettimeofday` لقياس مقدار الوقت الذي تستغرقه الـ programs في الـ execution. ونناقش في هذا القسم كيفية قياس مدى أداء program متوازٍ مقارنةً بـ program تتابعي، فضلًا عن موضوعات أخرى مرتبطة بقياس أداء الـ programs المتوازية.

نغطي أولًا بعض الأساسيات المتعلقة بالأداء المتوازي:

- [التسريع](https://diveintosystems.org/book/C14-SharedMemory/performance_basics.html#_speedup)
- [الكفاءة](https://diveintosystems.org/book/C14-SharedMemory/performance_basics.html#_efficiency)
- [قانون Amdahl](https://diveintosystems.org/book/C14-SharedMemory/performance_basics.html#_amdahls_law)

ومع أن قانون Amdahl والتسريع مفهومان مهمان جدًا مرتبطان بالأداء، فإن الفهم الجيد للموضوعين التاليين سيكمل فهم القارئ للأداء:

- [قانون Gustafson-Barsis](https://diveintosystems.org/book/C14-SharedMemory/performance_advanced.html#_gustafson_barsis_law)
- [قابلية التوسع](https://diveintosystems.org/book/C14-SharedMemory/performance_advanced.html#_scalability)

وتحديدًا، يعطي قانون Gustafson-Barsis فهمًا أفضل لحدود قانون Amdahl.

#### Speedup (التسريع) {#_speedup}

لنفترض أن برنامجًا يستغرق زمن T*c* للـ execution على *c* من الـ cores. وبذلك تستغرق النسخة التتابعية من الـ program زمن T1.

ويعبَّر عن تسريع الـ program على *c* من الـ cores بالمعادلة:

![التسريع](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-0-speedup.webp)

إذا استغرق program تتابعي 60 ثانية للـ execution، بينما تستغرق نسخته المتوازية 30 ثانية على نواتين، فالتسريع المقابل هو 2. وبالمثل، إذا استغرق ذلك الـ program 15 ثانية على أربع cores، فالتسريع 4. وفي سيناريو مثالي، يكون تسريع program يعمل على *n* من الـ cores بـ*n* من الـ threads الإجمالية مساويًا *n*.

وإذا كان تسريع program أكبر من 1، فهو يدل على أن التوازي حقق بعض التحسن. وإذا كان التسريع أقل من 1، فالحل المتوازي في الواقع أبطأ من الحل التتابعي. ومن الممكن أن يكون تسريع program أكبر من *n* (مثلًا كأثر جانبي لوجود ذاكرات مؤقتة إضافية تقلل الوصول إلى الذاكرة). وتُشار إلى هذه الحالات بـ**superlinear speedup (التسريع فوق الخطي)**.

#### Efficiency (الكفاءة) {#_efficiency}

لا يأخذ التسريع عدد الـ cores في الحسبان — فهو ببساطة نسبة الزمن التتابعي إلى الزمن المتوازي. فمثلًا، إذا استغرق program تتابعي 60 ثانية، لكن برنامجًا متوازيًا استغرق 30 ثانية على أربع cores، فسيظل تسريعه 2. غير أن هذا المقياس لا يجسّد حقيقة أنه عمل على أربع cores.

ولقياس التسريع لكل core، استخدم الكفاءة:

![الكفاءة](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-1-efficiency.webp)

تتفاوت الكفاءة عادةً من 0 إلى 1. وتدل كفاءة 1 على أن الـ cores تُستخدم استخدامًا مثاليًا. وإذا كانت الكفاءة قريبة من 0، فللتوازي فائدة ضئيلة أو معدومة، إذ لا تحسّن الـ cores الإضافية الأداء. وإذا كانت الكفاءة أكبر من 1، فهي تدل على تسريع فوق خطي.

لنعد إلى المثال السابق الذي يستغرق فيه program تتابعي 60 ثانية. فإذا استغرقت النسخة المتوازية 30 ثانية على نواتين، فكفاءتها 1 (أو 100%). وإذا استغرق الـ program بدلًا من ذلك 30 ثانية على أربع cores، تهبط الكفاءة إلى 0.5 (أو 50%).

#### Parallel Performance in the Real World (الأداء المتوازي في العالم الواقعي) {#_parallel_performance_in_the_real_world}

في عالم مثالي، يكون التسريع خطيًا. فلكل وحدة حساب إضافية، ينبغي أن يحقق الـ program المتوازي مقدارًا متناسبًا من التسريع. لكن هذا السيناريو نادر الحدوث في العالم الواقعي. فمعظم الـ programs تحتوي مكوّنًا تتابعيًا ضروريًا وُجد بسبب تبعيات متأصلة في الـ code. وتُشار إلى أطول مجموعة من التبعيات في program بـ**critical path (المسار الحرج)**. وتقليل طول المسار الحرج للـ program خطوة أولى مهمة في جعله متوازيًا. ونقاط تزامن الـ threads و(بالنسبة إلى البرامج التي تعمل على عقد حسابية متعددة) الكلفة الإضافية للتواصل بين الـ processes مكوّنات أخرى في الـ code يمكن أن تحدّ من الأداء المتوازي للـ program.

**تحذير — ليست كل الـ programs مرشحة جيدة للتوازي!**

> يمكن أن يجعل طول المسار الحرج بعض الـ programs *عسيرة* التوازي تمامًا. وكمثال، فكّر في مسألة توليد عدد فيبوناتشي رقم _n_. ولأن كل عدد فيبوناتشي يعتمد على العددين السابقين له، فمن الصعب جدًا جعل هذا الـ program متوازيًا بكفاءة!

لننظر في موازاة الـ function `countElems` من خوارزمية CountSort من وقت سابق في هذا الفصل. في عالم مثالي، كنا نتوقع أن يكون تسريع الـ program خطيًا بالنسبة إلى عدد الـ cores. لكن لنقِس زمن تشغيله (وفي هذه الحالة على نظام رباعي الأنوية بثمانية خيوط منطقية):

```bash
$ ./countElems_p_v3 100000000 0 1
Time for Step 1 is 0.331831 s

$ ./countElems_p_v3 100000000 0 2
Time for Step 1 is 0.197245 s

$ ./countElems_p_v3 100000000 0 4
Time for Step 1 is 0.140642 s

$ ./countElems_p_v3 100000000 0 8
Time for Step 1 is 0.107649 s
```

ويعرض [الجدول 1](#PerformanceBenchmarks) التسريع والكفاءة لهذه التشغيلات متعددة الـ threads:

| عدد الـ threads | 2 | 4 | 8 |
| --- | --- | --- | --- |
| التسريع | 1.68 | 2.36 | 3.08 |
| الكفاءة | 0.84 | 0.59 | 0.39 |

ومع أن لدينا كفاءة 84% بنواتين، تهبط كفاءة الـ cores إلى 39% بثماني cores. لاحظ أن التسريع المثالي البالغ 8 لم يتحقق. وأحد أسباب ذلك أن الكلفة الإضافية لإسناد العمل إلى الـ threads والتحديث التتابعي لمصفوفة `counts` تبدأ بالسيطرة على الأداء عند أعداد أكبر من الـ threads. وثانيًا، يقلل تنازع الموارد بين الـ threads الثمانية (تذكّر أن هذا معالج رباعي الأنوية) كفاءة الـ cores. {#PerformanceBenchmarks}

#### Amdahl’s Law (قانون Amdahl) {#_amdahls_law}

في عام 1967، تنبأ Gene Amdahl، وهو معماري حواسيب بارز في IBM، بأن التسريع الأقصى الذي يمكن أن يحققه program حاسوبي محدود بحجم مكوّنه التتابعي الضروري (المعروف الآن بقانون Amdahl). وبصفة أعم، ينص قانون Amdahl على أنه يوجد في كل program مكوّن يمكن تسريعه (أي الجزء من البرنامج الذي يمكن تحسينه أو جعله متوازيًا، *P*)، ومكوّن *لا* يمكن تسريعه (أي الجزء من البرنامج التتابعي بطبيعته، *S*). وحتى لو انخفض الوقت اللازم لـ execution المكوّن القابل للتحسين أو التوازي *P* إلى الصفر، فسيظل المكوّن التتابعي *S* موجودًا، وسيسيطر على الأداء في نهاية الأمر. ولأن *S* و*P* كسران، لاحظ أن *S* + *P* = 1.

فكّر في program ينفّذ على core واحدة في زمن T1. عندئذٍ يستغرق الجزء التتابعي الضروري من execution الـ program زمن *S* × T1 للعمل، ويستغرق الجزء القابل للتوازي من execution الـ program (*P* = 1 - *S*) زمن *P* × T1 للعمل.

وعندما ينفّذ الـ program على *c* من الـ cores، ما زال الجزء التتابعي من الـ code يستغرق زمن *S* × T1 للعمل (مع بقاء جميع الشروط الأخرى على حالها)، لكن الجزء القابل للتوازي يمكن تقسيمه على *c* من الـ cores. وبذلك يكون التحسن الأقصى للمعالج المتوازي بـ*c* من الـ cores لـ execution المهمة نفسها هو:

![معادلة قانون Amdahl](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-2-amdahl.webp)

وكلما زاد *c*، صار زمن الـ execution على المعالج المتوازي مسيطرًا عليه بالجزء التتابعي من الـ program.

ولفهم أثر قانون Amdahl، فكّر في program 90% منه قابل للتوازي وينفّذ في 10 ثوانٍ على core واحدة. وفي معادلتنا، المكوّن القابل للتوازي (*P*) هو 0.9، بينما المكوّن التتابعي (*S*) هو 0.1. ويعرض [الجدول 2](#TabAmdahl) الزمن الكلي المقابل على *c* من الـ cores (T*c*) وفق قانون Amdahl، والتسريع المرتبط به.

| عدد الـ cores | الزمن التتابعي (ث) | الزمن المتوازي (ث) | الزمن الكلي (T*c* ث) | التسريع (مقارنةً بنواة واحدة) |
| --- | --- | --- | --- | --- |
| 1 | 1 | 9 | 10 | 1 |
| 10 | 1 | 0.9 | 1.9 | 5.26 |
| 100 | 1 | 0.09 | 1.09 | 9.17 |
| 1000 | 1 | 0.009 | 1.009 | 9.91 |

لاحظ أنه مع مرور الوقت، يبدأ المكوّن التتابعي من الـ program بالسيطرة، ويبدو أن أثر إضافة مزيد من الـ cores ضئيل أو معدوم. {#TabAmdahl}

وثمة طريقة أكثر رسمية للنظر إلى ذلك تتطلب إدماج حساب Amdahl لـ T*c* في معادلة التسريع:

![تسريع قانون Amdahl](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-3-amdahl_speed.webp)

ويُظهر أخذ نهاية هذه المعادلة أنه كلما اقترب عدد الـ cores (*c*) من اللانهاية، اقترب التسريع من 1/*S*. وفي المثال المعروض في [الجدول 2](#TabAmdahl)، يقترب التسريع من 1/0.1، أي 10.

وكمثال آخر، فكّر في program حيث *P* = 0.99. وبعبارة أخرى، 99% من الـ program قابل للتوازي. وكلما اقترب *c* من اللانهاية، بدأ الزمن التتابعي بالسيطرة على الأداء (وفي هذا المثال *S* = 0.01). وبذلك يقترب التسريع من 1/0.01، أي 100. وبعبارة أخرى، حتى بمليون core، فإن التسريع الأقصى الذي يمكن أن يحققه هذا الـ program هو 100 فقط.

لم يضع كل شيء: حدود قانون Amdahl

عند تعلّم قانون Amdahl، من المهم مراعاة *مقاصد* واضعه، Gene Amdahl. وبكلماته هو، اقترح القانون لبيان «*استمرار صلاحية مقاربة المعالج الواحد، وضعف مقاربة المعالجات المتعددة من حيث تطبيقها على المسائل الحقيقية وما يصاحبها من تفاوتات*1». وفي ورقته عام 1967، وسّع Amdahl هذا المفهوم قائلًا: «*على مدى أكثر من عقد، أكد الأنبياء أن تنظيم الحاسوب الواحد بلغ حدوده، وأن التقدم الجوهري لا يمكن أن يتحقق إلا بربط عدد كبير من الحواسيب بطريقة تتيح حلًا تعاونيًا*1».

وقد تحدّث أعمال لاحقة عن بعض الافتراضات الرئيسية التي بنى عليها Amdahl. اقرأ عن [قانون Gustafson-Barsis](https://diveintosystems.org/book/C14-SharedMemory/performance_advanced.html#_gustafson_barsis_law) لمناقشة حدود قانون Amdahl وحجة مختلفة حول كيفية التفكير في فوائد التوازي.

#### References (المراجع) {#_references}

1. جين أمهدال. «Validity of the single processor approach to achieving large scale computing capabilities»، *Proceedings of the April <span dir="ltr">18-20</span>, 1967, Spring Joint Computer Conference*. ص. 483—485. ACM. 1967.

#### Gustafson-Barsis Law (قانون Gustafson-Barsis) {#_gustafson_barsis_law}

في عام 1988، كتب John L. Gustafson، وهو عالم حاسوب وباحث في مختبرات Sandia الوطنية، ورقة بـ address "Reevaluating Amdahl’s Law1". ويُبرز Gustafson في هذه الورقة افتراضًا جوهريًا كان قد وُضع حول execution الـ program المتوازي ولا يصح دائمًا.

وتحديدًا، يعني قانون Amdahl أن عدد cores الحساب *c* والجزء القابل للتوازي من الـ program *P* مستقلان عن بعضهما. ويلاحظ Gustafson أن هذا «*لا يحدث فعليًا أبدًا تقريبًا*»1. ومع أن قياس أداء program بتغيير عدد الـ cores على مجموعة data ثابتة تمرين أكاديمي مفيد، فإنه في العالم الواقعي تُضاف cores (أو معالجات، كما بحثنا في مناقشة الذاكرة الموزعة) كلما كبرت المسألة. ويكتب Gustafson1: «*قد يكون الأكثر واقعية افتراض ثبات زمن التشغيل، لا حجم المسألة*».

وبالتالي، ووفق Gustafson، فالأدق أن نقول إن «*مقدار العمل القابل للـ execution على التوازي يتغير خطيًا مع عدد المعالجات*»1.

فكّر في program *متوازٍ* يستغرق زمن T*c* للعمل على نظام بـ*c* من الـ cores. ولتمثّل *S* الجزء التتابعي الضروري من execution الـ program الذي يستغرق زمن *S* × T*c* للعمل. وبذلك يستغرق الجزء القابل للتوازي من execution الـ program، *P* = 1 - *S*، زمن *P* × T*c* للعمل على *c* من الـ cores.

وعندما يعمل الـ program نفسه على core واحدة فقط، ما زال الجزء التتابعي من الـ code يستغرق *S* x T*c* (بافتراض بقاء جميع الشروط الأخرى على حالها). لكن الجزء القابل للتوازي (الذي كان مقسومًا على *c* من الأنوية) يجب الآن أن تنفّذه core واحدة فقط ليعمل تتابعيًا، فيستغرق زمن *P* × T*c* × *c*. وبعبارة أخرى، سيستغرق المكوّن المتوازي *c* ضعف المدة على نظام أحادي الـ core. ويترتب على ذلك أن التسريع المعياري سيكون:

![التسريع المعياري](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-0-sspeedup.webp)

وهذا يدل على أن التسريع المعياري يزداد خطيًا مع عدد وحدات الحساب.

فكّر في مثالنا السابق الذي كان 99% منه قابلًا للتوازي (أي *P* = 0.99). وبتطبيق معادلة التسريع المعياري، سيكون التسريع النظري على 100 معالج 99.01. وعلى 1,000 معالج سيكون 990.01. لاحظ أن الكفاءة تبقى ثابتة عند *P*.

وكما يستنتج Gustafson، «*ينبغي قياس التسريع بقياس المسألة إلى عدد المعالجات، لا بتثبيت حجم المسألة*»1. وتُعدّ نتيجة Gustafson جديرة بالملاحظة لأنها تُظهر إمكانية الحصول على تسريع متزايد بتحديث عدد المعالجات. وكم باحث يعمل في منشأة حوسبة فائقة وطنية، كان اهتمام Gustafson أكبر بأداء *عمل أكثر* في مقدار ثابت من الزمن. وفي عدة مجالات علمية، تؤدي القدرة على تحليل data أكثر إلى دقة أو إتقان أعلى في النتائج عادةً. وقد أظهر عمل Gustafson إمكانية الحصول على تسريعات كبيرة على أعداد كبيرة من المعالجات، وأعاد إحياء الاهتمام بالمعالجة المتوازية2.

#### Scalability (قابلية التوسع) {#_scalability}

نصف برنامجًا بـ**scalable (قابل للتوسع)** إذا رأينا أداءً متحسنًا (أو ثابتًا) كلما زدنا عدد الموارد (الأنوية والمعالجات) أو حجم المسألة. وثمة مفهومان مرتبطان هما **strong scaling (التوسع القوي)** و**weak scaling (التوسع الضعيف)**. ومن المهم ملاحظة أن «الضعيف» و«القوي» في هذا السياق لا يدلان على *جودة* قابلية توسع الـ program، بل هما مجرد طريقتين مختلفتين لقياس قابلية التوسع.

نقول إن برنامجًا **قابل للتوسع بقوة** إذا أدت زيادة عدد الـ cores/وحدات المعالجة على حجم مسألة *ثابت* إلى تحسن في الأداء. ويُظهر الـ program قابلية توسع قوية خطية إذا كان تسريعه على *n* من الـ cores مساويًا *n* أيضًا. وبالطبع، يضمن قانون Amdahl أنه بعد نقطة ما تصبح إضافة cores إضافية بلا معنى تقريبًا.

ونقول إن برنامجًا **قابل للتوسع بضعف** إذا أدت زيادة حجم الـ data بالمعدل نفسه الذي يزداد به عدد الـ cores (أي إذا كان هناك حجم بيانات ثابت لكل نواة/معالج) إلى أداء ثابت أو متحسن. ونقول إن برنامجًا يُظهر قابلية توسع ضعيفة خطية إذا رأينا تحسنًا بمقدار *n* عند زيادة العمل لكل core بـ operand *n*.

#### General Advice Regarding Measuring Performance (نصائح عامة بشأن قياس الأداء) {#_general_advice_regarding_measuring_performance}

نختم مناقشتنا للأداء ببعض الملاحظات عن القياس المرجعي والأداء على الـ cores الفائقة الـ threads.

شغّل الـ program مرات متعددة عند القياس المرجعي.

في كثير من الأمثلة المعروضة حتى الآن في هذا الكتاب، نشغّل برنامجًا مرة واحدة فقط للإحساس بزمن تشغيله. لكن هذا لا يكفي للقياسات المرجعية الرسمية. فتشغيل الـ program مرة واحدة *ليس* أبدًا مقياسًا دقيقًا لزمن تشغيله الحقيقي! فقد تؤدي تبديلات السياق والـ processes الأخرى العاملة إلى تذبذب زمن التشغيل جذريًا مؤقتًا. ولذلك من الأفضل دائمًا تشغيل الـ program عدة مرات والإبلاغ عن زمن تشغيل متوسط مع أكبر قدر ممكن من التفاصيل، بما في ذلك عدد التشغيلات وتغير القياسات الملاحظ (مثل أشرطة الخطأ والحد الأدنى والحد الأقصى والوسيط والانحراف المعياري) والظروف التي أُخذت فيها القياسات.

كن حذرًا في موضع قياس التوقيت.

تفيد الـ function `gettimeofday` في المساعدة على قياس الوقت الذي يستغرقه الـ program قياسًا دقيقًا. لكن يمكن أيضًا إساءة استخدامها. ومع أن وضع نداء `gettimeofday` حول مكوّن إنشاء الـ threads وضمّها فقط في `main` قد يغريك، فمن المهم التفكير فيما تريد قياسه بالضبط. فمثلًا، إذا قرأ program ملف data خارجيًا كجزء ضروري من تنفيذه، فيُرجَّح أن يُدرج زمن قراءة الملف في قياس الـ program.

كن منتبهًا لأثر الـ cores الفائقة الـ threads.

كما نوقش في [مقدمة هذا الفصل](https://diveintosystems.org/book/C14-SharedMemory/index.html#_taking_a_closer_look_how_many_cores) و[قسم تعدد threads العتاد](https://diveintosystems.org/book/C5-Arch/modern.html#_multicore_and_hardware_multithreading)، تستطيع الـ cores الفائقة الـ threads (المنطقية) execution threads متعددة على core واحدة. وفي نظام رباعي الـ cores بخيطين منطقيين لكل core، نقول إن في النظام ثمانية cores فائقة الـ threads. وينتج عن تشغيل program على التوازي على ثمانية cores منطقية في كثير من الحالات زمن حائطي أفضل من تشغيله على أربع cores. لكن بسبب تنازع الموارد الذي يحدث عادةً مع الـ cores الفائقة الـ threads، قد ترى انخفاضًا في كفاءة الـ cores وتسريعًا غير خطي.

احترس من تنازع الموارد.

عند القياس المرجعي، من المهم دائمًا مراعاة الـ processes والتطبيقات المتعددة الـ threads *الأخرى* العاملة على النظام. وإذا بدت نتائج أدائك غريبة بعض الشيء، فمن الجدير تشغيل `top` بسرعة لرؤية ما إذا كان هناك مستخدمون آخرون يشغّلون أيضًا مهام كثيفة الموارد على النظام نفسه. وإن كان الأمر كذلك، فحاول استخدام نظام مختلف للقياس المرجعي (أو انتظر حتى لا يكون النظام مستخدمًا بكثافة).

#### References (المراجع) {#_references}

1. جون غوستافسون. «Reevaluating Amdahl’s law». *Communications of the ACM* 31(5)، ص. 532—533. ACM. 1988.
2. كارولين كونور. «Movers and Shakers in HPC: John Gustafson». *HPC Wire*. [http://www.hpcwire.com/hpcwire/2010-10-20/movers_and_shakers_in_hpc_john_gustafson.html](http://www.hpcwire.com/hpcwire/2010-10-20/movers_and_shakers_in_hpc_john_gustafson.html)

قد يكون لذاكرات التخزين المؤقت في الأنظمة متعددة الـ cores آثار عميقة في أداء program متعدد الـ threads. لكن أولًا، لنراجع سريعًا بعض [المفاهيم الأساسية المرتبطة بتصميم الـ memory المؤقتة](https://diveintosystems.org/book/C11-MemHierarchy/caching.html#_cpu_caches):

- لا تُنقل الـ data/الـ instructions إلى الـ memory المؤقتة *منفردةً*. بل تُنقل الـ data في *كتل*، وتميل أحجام الكتل إلى الكبر في المستويات الأدنى من هرم الـ memory.
- تُنظَّم كل memory مؤقتة في سلسلة من المجموعات، ولكل مجموعة عدد من الأسطر. ويحمل كل سطر كتلة data واحدة.
- تُستخدم bits address الـ memory الفردية لتحديد أي مجموعة ووسم و offset كتلة في الـ memory المؤقتة تُكتب فيها كتلة data.
- تحدث **إصابة في الـ memory المؤقتة** عندما توجد كتلة الـ data المطلوبة في الـ memory المؤقتة. وإلا تحدث **إخفاق في الـ memory المؤقتة**، ويُجرى بحث في المستوى الأدنى التالي من هرم الـ memory (الذي قد يكون ذاكرة مؤقتة أو الذاكرة الرئيسية).
- يدل **bit الصلاحية** على ما إذا كانت الكتلة عند سطر معين في الـ memory المؤقتة آمنة للاستخدام. وإذا كان bit الصلاحية 0، فلا يمكن استخدام كتلة الـ data عند ذلك السطر (مثلًا، قد تحتوي الكتلة بيانات من عملية منتهية).
- تُكتب المعلومات في الـ memory المؤقتة/الـ memory وفق استراتيجيتين رئيسيتين. في استراتيجية **الكتابة المباشرة**، تُكتب الـ data في الـ memory المؤقتة والـ memory الرئيسية في الوقت نفسه. وفي استراتيجية **الكتابة المرتجعة**، تُكتب الـ data في الـ memory المؤقتة فقط، وتُكتب إلى المستويات الأدنى من الهرم بعد إخلاء الكتلة من الـ memory المؤقتة.

### 14.5.1. Caches on Multicore Systems (14.5.1. الذاكرات المؤقتة في الأنظمة متعددة الأنوية) {#_caches_on_multicore_systems}

[تذكّر](https://diveintosystems.org/book/C11-MemHierarchy/coherency.html#_looking_ahead_caching_on_multicore_processors) أنه في معماريات الـ memory المشتركة يمكن أن تملك كل core ذاكرتها المؤقتة الخاصة، ويمكن أن تتشارك cores متعددة memory مؤقتة مشتركة. ويعرض [الشكل 1](#FigMulticoreCache) مثالًا على وحدة معالجة مركزية ثنائية الـ cores. ومع أن كل core تملك ذاكرتها المؤقتة L1 المحلية، فإن الـ cores تتشارك memory L2 مؤقتة مشتركة.

![معالج ثنائي الـ core بذاكرتين مؤقتيتين L1 منفصلتين و memory مؤقتة L2 مشتركة](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-0-multicore-cache.webp){#FigMulticoreCache} الشكل 1. مثال على معالج ثنائي الـ cores بذاكرتين مؤقتيتين L1 منفصلتين و memory مؤقتة L2 مشتركة

قد تنفّذ threads متعددة في ملف تنفيذي واحد functions منفصلة. ومن دون استراتيجية [**تماسك الـ memory المؤقتة**](https://diveintosystems.org/book/C11-MemHierarchy/coherency.html#_cache_coherency) تضمن أن كل memory مؤقتة تحافظ على رؤية متسقة للـ memory المشتركة، يمكن تحديث الـ variables المشتركة تحديثًا غير متسق. وكمثال، فكّر في المعالج ثنائي الـ cores في [الشكل 1](#FigMulticoreCache)، حيث تكون كل core مشغولة بـ execution threads منفصلة بالتزامن. وللخيط المسند إلى الـ core 0 variable محلي `x`، وللخيط المنفّذ على الـ core 1 variable محلي `y`، ولكلا الخيطين وصول مشترك إلى variable عام `g`. ويعرض [الجدول 1](#TabCache) مسارًا ممكنًا للـ execution.

| الزمن | الـ core 0 | الـ core 1 |
| --- | --- | --- |
| 0 | g = 5 | (عمل آخر) |
| 1 | (عمل آخر) | y = g*4 |
| 2 | x += g | y += g*2 |

لنفترض أن الـ value الأولية لـ `g` هي 10، والقيمتين الأوليتين لـ `x` و`y` كلتاهما 0. ما الـ value النهائية لـ `y` في نهاية هذا التسلسل من الـ processes؟ من دون تماسك الـ memory المؤقتة، يصعب جدًا الإجابة عن هذا السؤال، بما أن هناك ثلاث values مخزَّنة لـ `g` على الأقل: واحدة في memory L1 المؤقتة للـ core 0، وواحدة في memory L1 المؤقتة للـ core 1، ونسخة منفصلة من `g` مخزَّنة في memory L2 المشتركة. {#TabCache}

![تحديث مشكلل للذاكرات المؤقتة](https://diveintosystems.org/images/dive-into-systems/c14-sharedmemory-1-mc-cache-example.webp){#FigMCCacheExample} الشكل 2. تحديث مشكلل للذاكرات المؤقتة التي لا تستخدم تماسك الـ memory المؤقتة

ويعرض [الشكل 2](#FigMCCacheExample) نتيجة خاطئة ممكنة بعد اكتمال تسلسل الـ processes في [الجدول 1](#TabCache). لنفترض أن ذاكرات L1 المؤقتة تنفّذ سياسة الكتابة المرتجعة. فعندما يكتب الـ thread المنفّذ على الـ core 0 الـ value 5 في `g`، لا يحدّث إلا value `g` في memory L1 المؤقتة للـ core 0. وتبقى value `g` في memory L1 المؤقتة للـ core 1 مساوية 10، وكذلك النسخة في memory L2 المشتركة. وحتى لو نُفّذت سياسة الكتابة المباشرة، فلا ضمان أن تُحدَّث نسخة `g` المخزَّنة في memory L1 المؤقتة للـ core 1! وفي هذه الحالة، ستكون الـ value النهائية لـ `y` هي `60`.

وتُبطل استراتيجية تماسك الـ memory المؤقتة النسخ المخزَّنة مؤقتًا للقيم المشتركة في الذاكرات المؤقتة الأخرى أو تحدّثها عندما تُجرى كتابة في الـ value المشتركة في memory مؤقتة واحدة. وبروتوكول [المعدَّلة المشتركة غير الصالحة (MSI)](https://diveintosystems.org/book/C11-MemHierarchy/coherency.html#_the_msi_protocol) (المناقش بالتفصيل في [الفصل 11.6](https://diveintosystems.org/book/C11-MemHierarchy/coherency.html#_the_msi_protocol)) مثال على بروتوكول تماسك memory مؤقتة بالإبطال.

ومن التقنيات الشائعة لـ execution MSI التجسّس. وتتجنّس **snoopy cache (الذاكرة المؤقتة المتجسّسة)** كهذه على ناقل الـ memory بحثًا عن إشارات كتابة محتملة. وإذا اكتشفت الـ memory المؤقتة المتجسّسة كتابة في كتلة memory مؤقتة مشتركة، أُبطلت سطرها الحاوي تلك الكتلة. والنتيجة النهائية أن النسخة الصالحة الوحيدة من الكتلة تكون في الـ memory المؤقتة التي كُتب فيها، بينما تُوسم *جميع النسخ الأخرى* من الكتلة في الذاكرات المؤقتة الأخرى غير صالحة.

ومن شأن استخدام بروتوكول MSI مع التجسّس أن يعطي الإسناد النهائي الصحيح للـ value `30` إلى الـ variable `y` في المثال السابق.

### 14.5.2. False Sharing (14.5.2. المشاركة الزائفة) {#_false_sharing}

يضمن تماسك الـ memory المؤقتة الصحة، لكنه قد يضر بالأداء. تذكّر أنه عندما يحدّث الـ thread `g` على الـ core 0، تُبطل الـ memory المؤقتة المتجسّسة ليس `g` فقط، بل *سطر الـ memory المؤقتة كله* الذي يقع فيه `g`.

فكّر في [محاولتنا الأولية](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countElems_p.c) لجعل الـ function `countElems` من خوارزمية CountSort متوازية. وللتيسير، أُعيد إدراج الـ function هنا:

```c
/*parallel version of step 1 (first cut) of CountSort algorithm:
 * extracts arguments from args value
 * calculates portion of the array this thread is responsible for counting
 * computes the frequency of all the elements in assigned component and stores
 * the associated counts of each element in counts array
*/
void *countElems(void *args){
    //extract arguments
    //ommitted for brevity
    int *array = myargs->ap;
    long *counts = myargs->countp;

    //assign work to the thread
    //compute chunk, start, and end
    //ommited for brevity

    long i;
    //heart of the program
    for (i = start; i < end; i++){
        val = array[i];
        counts[val] = counts[val] + 1;
    }

    return NULL;
}
```

في [مناقشتنا السابقة](https://diveintosystems.org/book/C14-SharedMemory/synchronization.html#_data_races) لهذه الـ function، أشرنا إلى كيف يمكن لحالات سباق الـ data أن تمنع امتلاء مصفوفة `counts` بالمجموعة الصحيحة من الأعداد. لنرَ ما يحدث إذا حاولنا *قياس* زمن هذه الـ function. نضيف code قياس إلى `main` باستخدام `getimeofday` بالطريقة نفسها المعروضة في [countElems_p_v3.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countElems_p_v3.c). وينتج عن القياس المرجعي للنسخة الأولية من `countElems` كما هي معروضة للتو على 100 مليون عنصر الأزمنة التالية:

```bash
$ ./countElems_p 100000000 0 1
Time for Step 1 is 0.336239 s

$ ./countElems_p 100000000 0 2
Time for Step 1 is 0.799464 s

$ ./countElems_p 100000000 0 4
Time for Step 1 is 0.767003 s
```

حتى من دون أي عناصر تزامن، فإن هذه النسخة من الـ program *تصبح أبطأ* كلما زاد عدد الـ threads!

ولفهم ما يجري، لنعد إلى مصفوفة `counts`. تحمل مصفوفة `counts` تكرار حدوث كل عدد في مصفوفة إدخالنا. ويتحدد الحد الأقصى بالـ variable `MAX`. وفي برنامجنا المثال، `MAX` مضبوط على 10. وبعبارة أخرى، تشغل مصفوفة `counts` مساحة 40 بايتًا.

تذكّر أن [تفاصيل الـ memory المؤقتة](https://diveintosystems.org/book/C11-MemHierarchy/coherency.html#_looking_ahead_caching_on_multicore_processors) في نظام Linux موجودة في الدليل `/sys/devices/system/cpu/`. ولكل core منطقية دليلها الفرعي الخاص المسمى `cpuk` حيث `k` يدل على الـ core المنطقية *kth*. ولكل دليل فرعي `cpu` بدوره أدلة `index` منفصلة تدل على الذاكرات المؤقتة المتاحة لتلك الـ core.

وتحتوي أدلة `index` ملفات فيها تفاصيل كثيرة عن الذاكرات المؤقتة لكل core منطقية. وتُعرض محتويات دليل `index0` نموذجي هنا (`index0` يقابل عادةً ذاكرة L1 المؤقتة في نظام Linux):

```bash
$ ls /sys/devices/system/cpu/cpu0/cache/index0
coherency_line_size      power            type
level                    shared_cpu_list  uevent
number_of_sets           shared_cpu_map   ways_of_associativity
physical_line_partition  size
```

ولمعرفة حجم سطر الـ memory المؤقتة L1، استخدم هذا الأمر:

```bash
$ cat /sys/devices/system/cpu/cpu0/cache/index0/coherency_line_size
64
```

وتكشف المخرجات أن حجم سطر memory L1 المؤقتة للآلة هو 64 بايتًا. وبعبارة أخرى، فإن مصفوفة `counts` البالغة 40 بايتًا تتسع *داخل سطر memory مؤقتة واحد*.

تذكّر أنه مع بروتوكولات تماسك الـ memory المؤقتة بالإبطال مثل MSI، في كل مرة يحدّث فيها program متغيرًا مشتركًا، *يُبطل سطر الـ memory المؤقتة كله في الذاكرات المؤقتة الأخرى التي تخزّن الـ variable*. لنفكّر فيما يحدث عندما ينفّذ خيطان الـ function السابقة. ويُعرض مسار execution ممكن في [الجدول 2](#TabInvalidate) (بافتراض أن كل خيط مسند إلى نواة منفصلة، وأن المتغير `x` محلي لكل خيط).

| الزمن | الـ thread 0 | الـ thread 1 |
| --- | --- | --- |
| *i* | يقرأ array[x] (1) | …​ |
| *i+1* | يزيد counts[1] (**يبطل سطر الذاكرة المؤقتة**) | يقرأ array[x] (4) |
| *i+2* | يقرأ array[x] (6) | يزيد counts[4] (**يبطل سطر الذاكرة المؤقتة**) |
| *i+3* | يزيد counts[6] (**يبطل سطر الذاكرة المؤقتة**) | يقرأ array[x] (2) |
| *i+4* | يقرأ array[x] (3) | يزيد counts[2] (**يبطل سطر الذاكرة المؤقتة**) |
| *i+5* | يزيد counts[3] (**يبطل سطر الذاكرة المؤقتة**) | …​ |

- خلال الخطوة الزمنية *i*، يقرأ الـ thread 0 الـ value عند `array[x]` في جزئه من المصفوفة، وهي 1 في هذا المثال. {#TabInvalidate}
- وخلال الخطوات الزمنية *i + 1* إلى *i + 5*، يقرأ كل thread value من `array[x]`. لاحظ أن كل thread ينظر إلى مكوّنات مختلفة من المصفوفة. وليس هذا فحسب، بل تعطي كل قراءة من `array` في تنفيذنا النموذجي قيمًا فريدة (فلا حالات سباق في هذا التسلسل التنفيذي النموذجي!). وبعد قراءة الـ value من `array[x]`، يزيد كل thread الـ value المرتبطة بها في `counts`.
- تذكّر أن مصفوفة `counts` *تتسع في سطر memory مؤقتة واحد* في memory L1 المؤقتة لدينا. ونتيجة لذلك، تُبطل كل كتابة في `counts` *السطر كله* في *كل memory L1 مؤقتة أخرى*.
- والنتيجة النهائية أنه رغم تحديث *مواقع memory مختلفة* في `counts`، فإن أي سطر memory مؤقتة يحتوي `counts` *يُبطل* مع *كل تحديث* لـ `counts`!

ويجبر الإبطال جميع ذاكرات L1 المؤقتة على تحديث السطر بنسخة «صالحة» من L2. والتكرار المتواصل لإبطال أسطر من memory L1 والكتابة فوقها مثال على **thrashing (الخبط)**، حيث تسبب التعارضات المتكررة في الـ memory المؤقتة سلسلة من الإخفاقات.

وتزيد إضافة مزيد من الـ cores المشكلة سوءًا، بما أن ذاكرات L1 مؤقتة أكثر تُبطل السطر الآن. ونتيجة لذلك، تؤدي إضافة threads إضافية إلى إبطاء زمن التشغيل، رغم أن كل thread يصل إلى عناصر مختلفة من مصفوفة `counts`! وهذا مثال على **false sharing (المشاركة الزائفة)**، أو الوهم بأن عناصر فردية يتشاركها عدة cores. وفي المثال السابق، يبدو أن جميع الـ cores تصل إلى العناصر نفسها من `counts`، حتى لو لم يكن الأمر كذلك.

### 14.5.3. Fixing False Sharing (14.5.3. إصلاح المشاركة الزائفة) {#_fixing_false_sharing}

من طرق إصلاح حالة مشاركة زائفة حشو المصفوفة (في حالتنا `counts`) بعناصر إضافية بحيث لا تتسع في سطر memory مؤقتة واحد. لكن الحشو قد يهدر الـ memory، وقد لا يزيل المشكلة من جميع المعماريات (فكّر في سيناريو تكون فيه آلتان مختلفتان بأحجام ذاكرة L1 مؤقتة مختلفة). وفي معظم الحالات، لا تستحق كتابة code تدعم أحجام ذاكرات مؤقتة مختلفة المكسب في الأداء.

والحل الأفضل أن يكتب الـ threads في *تخزين محلي* كلما أمكن. والتخزين المحلي في هذا السياق يشير إلى memory *محلية* لخيط. ويقلل الحل التالي المشاركة الزائفة باختيار إجراء تحديثات على نسخة معلنة محليًا من `counts` تُسمى `local_counts`.

لنعد إلى النسخة النهائية من دالتنا `countElems` (معادة من [countElems_p_v3.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countElems_p_v3.c)):

```c
/*parallel version of CountSort algorithm step 1 (final attempt with mutexes):
 * extracts arguments from args value
 * calculates the portion of the array this thread is responsible for counting
 * computes the frequency of all the elements in assigned component and stores
 * the associated counts of each element in counts array
*/
void *countElems( void *args ){
    //extract arguments
    //omitted for brevity
    int *array = myargs->ap;
    long *counts = myargs->countp;

    long local_counts[MAX] = {0}; //local declaration of counts array

    //assign work to the thread
    //compute chunk, start, and end values (omitted for brevity)

    long i;

    //heart of the program
    for (i = start; i < end; i++){
        val = array[i];
        local_counts[val] = local_counts[val] + 1; //update local counts array
    }

    //update to global counts array
    pthread_mutex_lock(&mutex); //acquire the mutex lock
    for (i = 0; i < MAX; i++){
        counts[i] += local_counts[i];
    }
    pthread_mutex_unlock(&mutex); //release the mutex lock

    return NULL;
}
```

واستخدام `local_counts` لتجميع التكرارات بدلًا من `counts` هو المصدر الرئيسي لتقليل المشاركة الزائفة في هذا المثال:

```c
for (i = start; i < end; i++){
    val = array[i];
    local_counts[val] = local_counts[val] + 1; //updates local counts array
}
```

ولأن تماسك الـ memory المؤقتة يهدف إلى الحفاظ على رؤية متسقة للـ memory المشتركة، فلا تُفعَّل processes الإبطال إلا على *الكتابات* في *الـ values المشتركة* في الـ memory. ولأن `local_counts` غير مشتركة بين الـ threads المختلفة، فإن الكتابة فيها لن تبطل سطر الـ memory المؤقتة المرتبط بها.

وفي المكوّن الأخير من الـ code، يفرض الـ lock الصحة بضمان ألا يحدّث مصفوفة `counts` المشتركة إلا thread واحد في المرة:

```c
//update to global counts array
pthread_mutex_lock(&mutex); //acquire the mutex lock
for (i = 0; i < MAX; i++){
    counts[i] += local_counts[i];
}
pthread_mutex_unlock(&mutex); //release the mutex lock
```

ولأن `counts` تقع على سطر memory مؤقتة واحد، فسيظل يُبطل مع كل كتابة. والفرق أن العقوبة هنا `MAX` × *t* كتابة على الأكثر مقابل *n* كتابة، حيث *n* طول مصفوفة إدخالنا و*t* عدد الـ threads المستخدمة.

حتى الآن، غطينا عناصر التزامن التي يمكن للمبرمجين استخدامها لضمان اتساق برامجهم متعددة الـ threads وصحتها بغض النظر عن عدد الـ threads المستخدم. لكن ليس من الآمن دائمًا افتراض أن functions مكتبة C القياسية يمكن استخدامها «كما هي» في سياق أي تطبيق متعدد الـ threads. فليست كل الـ functions في مكتبة C **thread safe (آمنة للخيوط)**، أو قادرة على التشغيل بواسطة threads متعددة مع ضمان نتيجة صحيحة بلا آثار جانبية غير مقصودة. ولضمان أن الـ programs التي *نكتبها* آمنة للـ threads، من المهم استخدام [عناصر التزامن الأولية](https://diveintosystems.org/book/C14-SharedMemory/synchronization.html#_synchronizing_threads) مثل locks التبادل المتبادل والحواجز لفرض اتساق الـ programs متعددة الـ threads وصحتها بغض النظر عن تغير عدد الـ threads.

وثمة مفهوم آخر وثيق الصلة بأمان الـ threads هو إعادة الدخول. فجميع الـ code الآمنة للـ threads قابلة لإعادة الدخول؛ لكن ليست كل code قابلة لإعادة الدخول آمنة للـ threads. وتكون الـ function **re-entrant (قابلة لإعادة الدخول)** إذا أمكن إعادة تنفيذها/تنفيذها جزئيًا بواسطة function من دون إحداث مشكلة. وبحكم التعريف، تضمن الـ code القابلة لإعادة الدخول أن تؤدي processes الوصول إلى الحالة العامة للـ program دائمًا إلى بقاء تلك الحالة العامة متسقة. ومع أن إعادة الدخول تُستخدم كثيرًا (استخدامًا خاطئًا) كمرادف لأمان الـ threads، فثمة حالات خاصة تكون فيها الـ code القابلة لإعادة الدخول غير آمنة للـ threads.

عند كتابة code متعددة الـ threads، تحقق من أن functions مكتبة C المستخدمة آمنة للـ threads فعلًا. لحسن الحظ، قائمة functions مكتبة C غير الآمنة للـ threads صغيرة نسبيًا. وتحتفظ The Open Group مشكورةً بـ[قائمة بالـ functions غير الآمنة للـ threads](http://pubs.opengroup.org/onlinepubs/009695399/functions/xsh_chap02_09.html).

### 14.6.1. Fixing Issues of Thread Safety (14.6.1. إصلاح مشكلات أمان الخيوط) {#_fixing_issues_of_thread_safety}

[عناصر التزامن الأولية](https://diveintosystems.org/book/C14-SharedMemory/synchronization.html#_synchronizing_threads) هي الطريقة الأكثر شيوعًا لإصلاح المشكلات المرتبطة بأمان الـ threads. لكن استخدام functions مكتبة C غير الآمنة للـ threads من دون علم قد يسبب مشكلات دقيقة. لننظر في نسخة معدّلة قليلًا من دالتنا `countsElem` تُسمى `countElemsStr`، تحاول إحصاء تكرار الأرقام في سلسلة نصية معينة، حيث يُفصل بين كل رقم ورقم بمسافات. وقد حُرّر الـ program التالي للإيجاز؛ والـ code الكاملة لهذا الـ program متاحة في: [countElemsStr.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countElemsStr.c).

```c
/* computes the frequency of all the elements in the input string and stores
 * the associated counts of each element in the array called counts. */
void countElemsStr(int *counts, char *input_str) {
    int val, i;
    char *token;
    token = strtok(input_str, " ");
    while (token != NULL) {
        val = atoi(token);
        counts[val] = counts[val] + 1;
        token = strtok(NULL, " ");
    }
}

/* main function:
 * calls countElemsStr on a static string and counts up all the digits in
 * that string. */
int main( int argc, char **argv ) {
    //lines omitted for brevity, but gets user defined length of string

    //fill string with n digits
    char *inputString = calloc(length * 2, sizeof(char));
    fillString(inputString, length * 2);

    countElemsStr(counts, inputString);

    return 0;
}
```

الـ function `countElemsStr` تستخدم الـ function `strtok` (كما نظرنا في [نقاشنا عن السلاسل](https://diveintosystems.org/book/C2-C_depth/strings.html#_strtok_strtok_r)) لتحليل كل رقم (المخزَّن في `token`) في السلسلة، قبل تحويله إلى عدد صحيح وإجراء التحديثات المرتبطة به في مصفوفة `counts`.

يُنتج تصريف وتشغيل هذا الـ program على 100,000 عنصر المخرجات التالية:

```bash
$ gcc -o countElemsStr countElemsStr.c

$ ./countElemsStr 100000 1
contents of counts array:
9963 9975 9953 10121 10058 10017 10053 9905 9915 10040
```

والآن، لننظر إلى نسخة متعددة الـ threads من `countElemsStr` (المصدر الكامل للـ program متاح [هنا](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countElemsStr_p.c)):

```c
/* parallel version of countElemsStr (First cut):
 * computes the frequency of all the elements in the input string and stores
 * the associated counts of each element in the array called counts
*/
void *countElemsStr(void *args) {
    //parse args
    struct t_arg *myargs = (struct t_arg *)args;
    //omitted for brevity

    //local variables
    int val, i;
    char *token;
    int local_counts[MAX] = {0};

    //compute local start and end values and chunk size:
    //omitted for brevity

    //tokenize values
    token = strtok(input_str + start, " ");
    while (token != NULL) {
        val = atoi(token); //convert to an int
        local_counts[val] = local_counts[val] + 1; //update associated counts
        token = strtok(NULL, " ");
    }

    pthread_mutex_lock(&mutex);
    for (i = 0; i < MAX; i++) {
        counts[i] += local_counts[i];
    }
    pthread_mutex_unlock(&mutex);

    return NULL;
}
```

في هذه النسخة من الـ program، تعالج كل thread قسمًا منفصلًا من السلسلة المرجَّة بـ`input_str`. تضمن مصفوفة `local_counts` أن تقع معظم processes الكتابة على التخزين المحلي. ويُستخدم lock التبادل المتبادل لضمان عدم كتابة خيطين اثنين إلى الـ variable المشترك `counts`.

ومع ذلك، يُنتج تصريف وتشغيل هذا الـ program النتائج التالية:

```bash
$ gcc -o countElemsStr_p countElemsStr_p.c -pthread

$ ./countElemsStr_p 100000 1 1
contents of counts array:
9963 9975 9953 10121 10058 10017 10053 9905 9915 10040

$ ./countElemsStr_p 100000 1 2
contents of counts array:
498 459 456 450 456 471 446 462 450 463

$ ./countElemsStr_p 100000 1 4
contents of counts array:
5038 4988 4985 5042 5056 5013 5025 5035 4968 5065
```

على الرغم من استخدام locks lock التبادل المتبادل حول الوصولات إلى مصفوفة `counts`، فإن نتائج التشغيلات المنفصلة تختلف جذريًا. ينشأ هذا الأمر لأن الـ function `countsElemsStr` ليست آمنة للـ threads، لأن function مكتبة السلاسل `strtok` *ليست آمنة للـ threads*! يؤكد زيارة موقع [OpenGroup](http://pubs.opengroup.org/onlinepubs/009695399/functions/xsh_chap02_09.html) أن `strtok` مدرجة في قائمة الـ functions غير الآمنة للـ threads.

ولإصلاح هذا الأمر، يكفي استبدال `strtok` بالبديل الآمن للـ threads `strtok_r`. وفي الـ function الأخيرة، يُستخدم pointer operand أخير لمساعدة الـ thread على تتبّع موقعه في السلسلة أثناء تحليلها. وإليك الـ function المصحَّحة بـ`strtok_r` (المصدر الكامل هنا ([countsElemsStr_p_v2.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countElemsStr_p_v2.c)):

```c
/* parallel version of countElemsStr (First cut):
 * computes the frequency of all the elements in the input string and stores
 * the associated counts of each element in the array called counts */
void* countElemsStr(void* args) {
    //parse arguments
    //omitted for brevity

    //local variables
    int val, i;
    char * token;
    int local_counts[MAX] = {0};
    char * saveptr; //for saving state of strtok_r

    //compute local start and end values and chunk size:
    //omitted for brevity

    //tokenize values
    token = strtok_r(input_str+start, " ", &saveptr);
    while (token != NULL) {
        val = atoi(token); //convert to an int
        local_counts[val] = local_counts[val]+1; //update associated counts
        token = strtok_r(NULL, " ", &saveptr);
    }

    pthread_mutex_lock(&mutex);
    for (i = 0; i < MAX; i++) {
        counts[i]+=local_counts[i];
    }
    pthread_mutex_unlock(&mutex);

    return NULL;
}
```

التغيير الوحيد في هذه النسخة من الـ code هو إعلان pointer الأحرف `saveptr` واستبدال جميع حالات `strtok` بـ`strtok_r`. يُنتج إعادة تشغيل الـ code بهذه التغييرات المخرجات التالية:

```bash
$ gcc -o countElemsStr_p_v2 countElemsStr_p_v2.c -pthread

$ ./countElemsStr_p_v2 100000 1 1
contents of counts array:
9963 9975 9953 10121 10058 10017 10053 9905 9915 10040

$ ./countElemsStr_p_v2 100000 1 2
contents of counts array:
9963 9975 9953 10121 10058 10017 10053 9905 9915 10040

$ ./countElemsStr_p_v2 100000 1 4
contents of counts array:
9963 9975 9953 10121 10058 10017 10053 9905 9915 10040
```

الآن يُنتج الـ program النتيجة نفسها في كل تشغيل. تضمن استخدام `saveptr` بالاشتراك مع `strtok_r` أن يكون كل thread قادرًا على تتبّع موقعه باستقلالية أثناء تحليل السلسلة.

الفكرة الأساسية من هذا القسم هي أنه ينبغي دائمًا الاطلاع على [قائمة الـ functions غير الآمنة للـ threads في C](http://pubs.opengroup.org/onlinepubs/009695399/functions/xsh_chap02_09.html) عند كتابة تطبيقات متعددة الـ threads. فهذا يمكن أن يوفّر على المبرمج كثيرًا من الألم والإحباط عند كتابة تطبيقات الـ threads وتصحيح أخطائها.

حتى الآن، قدّمنا البرمجة بالـ memory المشتركة باستخدام threads POSIX. ومع أن Pthreads ممتازة للتطبيقات البسيطة، إلا أنها تصبح صعبة الاستخدام بشكل متزايد كلما أصبحت الـ programs نفسها أكثر تعقيدًا. وتمثل threads POSIX مثالًا على **البرمجة التوازية الصريحة** للـ threads، إذ تلزم المبرمج بتحديد بدقة ما يجب أن ينفّذه كل thread ومتى يبدأ كل thread ومتى يتوقف.

مع Pthreads، قد يكون من الصعب أيضًا إضافة التوازي *تدريجيًا* إلى program تتابعي موجود. أي أنه يلزم إعادة كتابة الـ program بالكامل غالبًا لاستخدام الـ threads، وهو ما ليس مرغوبًا غالبًا عند محاولة موازاة قاعدة code كبيرة موجودة.

تنفّذ مكتبة Open Multiprocessing (OpenMP) بديلًا *ضمنيًا* لـ Pthreads. وOpenMP مدمجة في GCC وغيرها من المترجمات الشائعة مثل LLVM وClang، ويمكن استخدامها مع لغات البرمجة C وC++ وFortran. ومن ميزة أساسية لـ OpenMP أنها تمكن المبرمجين من موازاة مكوّنات code C موجودة وتتابعة بإضافة **pragmas (توجيهات)** (وهي توجيهات مترجم خاصة) إلى أجزاء من الـ code. وتبدأ التوجيهات الخاصة بـ OpenMP بـ`#pragma omp`.

التغطية التفصيلية لـ OpenMP خارج نطاق هذا الكتاب، لكننا نغطي بعض التوجيهات الشائعة، ونُظهر كيف يمكن استخدام عدة منها في سياق بعض التطبيقات النموذجية.

### 14.7.1. Common Pragmas (14.7.1. التوجيهات الشائعة (pragmas)) {#_common_pragmas}

وإليكم بعض التوجيهات الأكثر استخدامًا في programs OpenMP:

`#pragma omp parallel`

ينشئ هذا التوجيه فريقًا من الـ threads ويُكلِّف كل thread بتشغيل code نطاقه (وهي عادة نداء دالة) على كل thread. ونداء هذا التوجيه يعادل عادةً نداء زوج الدالتين `pthread_create` و`pthread_join` [الذي ناقشناه في مناقشتنا الأصلية لـ Pthreads](https://diveintosystems.org/book/C14-SharedMemory/posix.html#_creating_and_joining_threads). وقد يحتوي التوجيه على عدد من العبارات (clauses)، بما في ذلك ما يلي:

- `num_threads` يحدد عدد الـ threads المراد إنشاؤها.
- `private` قائمة من الـ variables التي ينبغي أن تكون خاصة (أو محلية) بكل thread. ويمكن أيضًا إعلان الـ variables التي ينبغي أن تكون خاصة بخيط داخل نطاق التوجيه (انظر أدناه لمثال). ويحصل كل thread على نسخته الخاصة من كل variable.
- `shared` قائمة بالـ variables التي ينبغي أن تتشاركها الـ threads. فتوجد نسخة واحدة من الـ variable تتشاركها جميع الـ threads.
- `default` يشير إلى ما إذا كان تحديد الـ variables التي ينبغي أن تكون مشتركة متروكًا للمترجم. وفي معظم الحالات، نريد استخدام `default(none)` وتحديد صراحةً أي الـ variables ينبغي أن تكون مشتركة وأيّها ينبغي أن يكون خاصًا.

`#pragma omp for`

يحدد أن ينفّذ كل thread مجموعة جزئية من تكرارات loop `for`. ومع أن جدولة الـ loops متروكة للنظام، فالافتراض عادةً هو طريقة «التقطيع» (chunking) التي ناقشناها أولًا في [مثال الضرب القياسي](https://diveintosystems.org/book/C14-SharedMemory/posix.html#_revisiting_scalar_multiplication). وهذا شكل *ثابت* من الجدولة: يحصل كل thread على كتلة مُسندة إليه، ثم يعالج التكرارات في كتلته. غير أن OpenMP يجعل الجدولة *الديناميكية* أيضًا سهلة. وفي الجدولة الديناميكية، يحصل كل thread على عدد من التكرارات، ويطلب مجموعة جديدة عند إتمام معالجة تكراراته. ويمكن ضبط سياسة الجدولة باستخدام العبارة التالية:

- `schedule(dynamic)`: يحدد أنه ينبغي استخدام شكل *ديناميكي* من الجدولة. ومع أن هذا مفيد في بعض الحالات، فإن الشكل الثابت (الافتراضي) من الجدولة عادةً أسرع.

`#pragma omp parallel for`

هذا التوجيه مزيج من التوجيهين `omp parallel` و`omp for`. وعلى عكس التوجيه `omp for`، يُنشئ التوجيه `omp parallel for` فريقًا من الـ threads أيضًا قبل إسناد مجموعة من تكرارات الـ loop إلى كل thread.

`#pragma omp critical`

يُستخدم هذا التوجيه لتحديد أن ينبغي التعامل مع code نطاقه كـ*قسم حرج* — أي أنه ينبغي لخيط واحد فقط أن ينفّذ قسم الـ code في وقت واحد لضمان سلوك صحيح.

وهناك أيضًا عدة *functions* يستطيع الـ thread الوصول إليها تفيد كثيرًا أثناء الـ execution. فمثلًا:

`omp_get_num_threads`

تُعيد عدد الـ threads في الفريق الحالي قيد الـ execution.

`omp_set_num_threads`

تضبط عدد الـ threads الذي ينبغي أن يمتلكه فريق.

`omp_get_thread_num`

تُعيد معرّف الـ thread النداء.

**تحذير — التوجيه `omp parallel for` يعمل مع loops for فقط!**

> تذكّر أن التوجيه `omp parallel for` يعمل *فقط* مع loops `for`. ولا تُدعم أنواع loops أخرى، مثل loops `while` و loops `do`-`while`.

### 14.7.2. Hello Threading: OpenMP flavored (14.7.2. مرحّبا بالتعدد الخيطي: بأسلوب OpenMP) {#_hello_threading_openmp_flavored}

لنعد إلى program «Hello World» ([hellothreads.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/hellothreads.c))، هذه المرة باستخدام OpenMP بدلًا من Pthreads:

```c
#include <stdio.h>
#include <stdlib.h>
#include <omp.h>

void HelloWorld( void ) {
    long myid = omp_get_thread_num();
    printf( "Hello world! I am thread %ld\n", myid );
}

int main( int argc, char** argv ) {
    long nthreads;

    if (argc !=2) {
        fprintf(stderr, "usage: %s <n>\n", argv[0]);
        fprintf(stderr, "where <n> is the number of threads\n");
        return 1;
    }

    nthreads = strtol( argv[1], NULL, 10 );

    #pragma omp parallel num_threads(nthreads)
        HelloWorld();

    return 0;
}
```

لاحظ أن program OpenMP *أقصر بكثير* من نسخة Pthreads. وللوصول إلى functions مكتبة OpenMP، نُضمّن ملف الترويسة `omp.h`. ينشئ التوجيه `omp parallel num_threads(nthreads)` في `main` مجموعة من الـ threads، ينادي كل thread منها الـ function `HelloWorld`. وتحدد العبارة `num_threads(nthreads)` إجمالي عدد الـ threads المراد توليدها. كما يضمّ التوجيه كل thread مُنشأ عائدًا إلى process أحادية الـ thread. وبعبارة أخرى، تُجسَّد جميع أعمال المستوى المنخفض لإنشاء الـ threads وضمّها بعيدًا عن المبرمج وتُنجَّز بتضمين توجيه واحد فقط. ولهذا السبب تُعدّ OpenMP مكتبة **تعدد threads ضمني**.

كما تجسّد OpenMP الحاجة إلى إدارة معرّفات الـ threads صراحةً. وفي سياق `HelloWorld`، تستخرج الـ function `omp_get_thread_num` المعرّف الفريد المرتبط بالـ thread الذي ينفّذها.

#### Compiling the code (تصريف الشيفرة) {#_compiling_the_code}

لنصريف وتشغيل هذا الـ program، نمرّر الخيار `-fopenmp` إلى المصرّف، ما يشير إلى أننا نصرّف باستخدام OpenMP:

```bash
$ gcc -o hello_mp hello_mp.c -fopenmp

$ ./hello_mp 4
Hello world! I am thread 2
Hello world! I am thread 3
Hello world! I am thread 0
Hello world! I am thread 1
```

وبما أن execution الـ threads قد يتغير في التشغيلات اللاحقة، تُنتج إعادة تشغيل هذا الـ program تسلسلًا مختلفًا من الرسائل:

```bash
$ ./hello_mp 4
Hello world! I am thread 3
Hello world! I am thread 2
Hello world! I am thread 1
Hello world! I am thread 0
```

هذا السلوك متسق مع [مثالنا مع Pthreads](https://diveintosystems.org/book/C14-SharedMemory/posix.html#_hello_threading_writing_your_first_multithreaded_program).

### 14.7.3. A More Complex Example: CountSort in OpenMP (14.7.3. مثال أعقد: CountSort في OpenMP) {#_a_more_complex_example_countsort_in_openmp}

من مزايا OpenMP القوية أنها تمكن المبرمجين من موازاة شيفرتهم تدريجيًا. ولرؤية ذلك عمليًا، لنوازِ خوارزمية CountSort الأعقد التي ناقشناها سابقًا في هذا الفصل (الـ code التتابعية موجودة هنا: [countSort.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countSort.c)). وتذكّر أن هذه الخوارزمية ترتيب مصفوفات تحتوي مجالًا صغيرًا من الـ values. ويبدو الـ function الرئيسية للـ program التتابعي كالتالي:

```c
int main( int argc, char **argv ) {
    //parse args (omitted for brevity)

    srand(10); //use of static seed ensures the output is the same every run

    //generate random array of elements of specified length
    //(omitted for brevity)

    //allocate counts array and initializes all elements to zero.
    int counts[MAX] = {0};

    countElems(counts, array, length); //calls step 1
    writeArray(counts, array); //calls step2

    free(array); //free memory

    return 0;
}
```

تنادي الـ function `main`، بعد إجراء بعض تحليل سطر الأوامر وتوليد مصفوفة عشوائية، الـ function `countsElems` يليها نداء الـ function `writeArray`.

#### Parallelizing CountElems Using OpenMP (موازاة CountElems باستخدام OpenMP) {#_parallelizing_countelems_using_openmp}

هناك عدة طرق لموازاة الـ program أعلاه. إحدى الطريقتين (المعروضة في المثال التالي) تستخدم التوجيه `omp parallel` في سياق الدالتين `countElems` و`writeArray`. ونتيجة لذلك، لا حاجة إلى إجراء أي تغييرات على الـ function `main`. ونسخة الـ program الكاملة متاحة هنا: [countSort_mp.c](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countSort_mp.c).

أولًا، لنفحص كيفية موازاة الـ function `countElems` باستخدام OpenMP:

```c
void countElems(int *counts, int *array, long length) {

    #pragma omp parallel default(none) shared(counts, array, length)
    {
        int val, i, local[MAX] = {0};
        #pragma omp for
        for (i = 0; i < length; i++) {
            val = array[i];
            local[val]++;
        }

       #pragma omp critical
       {
           for (i = 0; i < MAX; i++) {
               counts[i] += local[i];
           }
       }
   }
}
```

في هذه النسخة من الـ code، تُستخدم ثلاثة توجيهات:

- يشير التوجيه `#pragma omp parallel` إلى أنه ينبغي إنشاء فريق من الـ threads. يضبط السطر `omp_set_num_threads(nthreads)` في `main` الحجم الافتراضي لفريق الـ threads ليكون `nthreads`. وإذا لم تُستخدم الـ function `omp_set_num_threads`، فسيساوي عدد الـ threads المُسندة عدد الـ cores في النظام. وللتذكير، يُنشئ التوجيه `omp parallel` الـ threads ضمنيًا في بداية الكتلة ويضمّها في نهاية الكتلة. وتُستخدم الأقواس (`{}`) لتحديد النطاق. وتنشيء العبارة `shared` الـ variables `counts` و`array` و`length` مشتركة (عالمية) بين جميع الـ threads. وبذلك، تُعلن الـ variables `val` و`i` و`local[MAX]` *محلية* في كل thread.
- التوجيه التالي هو `#pragma omp for`، الذي يوازي loop `for` بتقسيم عدد التكرارات على عدد الـ threads. تحسب OpenMP كيف تُقسَّم تكرارات الـ loop بأفضل طريقة. وكما ذُكر سابقًا، تكون الاستراتيجية الافتراضية عادةً طريقة التقطيع، حيث يحصل كل thread على عدد متساوٍ تقريبًا من التكرارات لحسابها. وبذلك، يقرأ كل thread مكوّنًا من المصفوفة المشتركة `array` ويُراكم عدّاداته في مصفوفته المحلية `local`.
- يشير التوجيه `#pragma omp critical` إلى أنه ينبغي لخيط واحد بالضبط أن ينفّذ code نطاق القسم الحرج في وقت واحد. وهذا يعادل lock التبادل المتبادل الذي استُخدم في نسخة Pthreads من هذا الـ program. وهنا، يزيد كل thread من مصفوفة `counts` المشتركة واحدًا تلو الآخر.

لنحصل على فكرة عن أداء هذه الـ function بتشغيلها على 100 مليون عنصر:

```bash
$ ./countElems_mp 100000000 1
Run Time for Phase 1 is 0.249893

$ ./countElems_mp 100000000 2
Run Time for Phase 1 is 0.124462

$ ./countElems_mp 100000000 4
Run Time for Phase 1 is 0.068749
```

هذا أداء ممتاز، إذ حققت دالتنا تسريعًا قدره 2 بخيطين، وتسريعًا قدره 3.63 بأربعة threads. بل نحصل على أداء أفضل حتى من execution Pthreads!

#### The `writeArray` Function in OpenMP (الدالة `writeArray` في OpenMP) {#_the_writearray_function_in_openmp}

موازاة الـ function `writeArray` *أصعب بكثير*. وتُظهر الـ code التالية حلًا واحدًا ممكنًا:

```c
void writeArray(int *counts, int *array) {
    int i;

    //assumed the number of threads is no more than MAX
    #pragma omp parallel for schedule(dynamic)
    for (i = 0; i < MAX; i++) {
        int j = 0, amt, start = 0;
        for (j = 0; j < i; j++) {  //calculate the "true" start position
            start += counts[j];
        }

        amt = counts[i]; //the number of array positions to fill

        //overwrite amt elements with value i, starting at position start
        for (j = start; j < start + amt; j++) {
            array[j] = i;
        }
    }
}
```

قبل الموازاة، أجرينا تغييرًا على هذه الـ function، لأن [النسخة القديمة](https://diveintosystems.org/book/C14-SharedMemory/_attachments/countSort.c) من `writeArray` جعلت `j` تعتمد على التكرارات السابقة للـ loop. وفي هذه النسخة، يحسب كل thread value `start` الفريدة له بناءً على مجموع جميع العناصر السابقة في `counts`.

وعند إزالة هذه التبعية، تصبح الموازاة بسيطة إلى حد كبير. يُنشئ التوجيه `#pragma omp parallel for` فريقًا من الـ threads ويوازي loop `for` بإسناد مجموعة جزئية من تكرارات الـ loop إلى كل thread. وللتذكير، هذا التوجيه مزيج من التوجيهين `omp parallel` و`omp for` (الذين استُخدما في موازاة `countElems`).

لا تلائم طريقة التقطيع لجدولة الـ threads (كما في الدالة `countElems` أعلاه) هنا، لأن من المحتمل أن يكون لكل عنصر في `counts` تكرار جذريًا مختلف. وبذلك لن يتساوى حجم عمل الـ threads، ما يؤدي إلى إسناد عمل أكثر إلى بعض الـ threads من غيرها. ولذلك تُستخدم العبارة `schedule(dynamic)`، بحيث يُكمل كل thread التكرار المُسند إليه قبل أن يطلب تكرارًا جديدًا من مدير الـ threads.

وبما أن كل thread يكتب إلى مواقع مصفوفة متمايزة، فلا حاجة للاستبعاد المتبادل في هذه الـ function.

لاحظ كيف أن code OpenMP أنظف بكثير من execution threads POSIX. فالـ code مقروءة جدًا واحتاجت إلى تعديلات قليلة جدًا. وهذا أحد قوى **التجريد**، حيث تُخفى تفاصيل الـ execution عن المبرمج.

غير أن التنازل اللازم عن التجريد هو التحكم. يفترض المبرمج أن المترجم «ذكي» بما يكفي للعناية بتفاصيل الموازاة، وبذلك يكون أسهل في موازاة تطبيقه. غير أن المبرمج لم يعد يتخذ قرارات مفصلة عن تفاصيل تلك الموازاة. وبدون فكرة واضحة حول كيفية execution توجيهات OpenMP في الخلفية، قد يكون من الصعب تصحيح أخطاء تطبيق OpenMP أو معرفة التوجيه الأنسب لاستخدامه في وقت معين.

### 14.7.4. Learning More about OpenMP (14.7.4. معرفة المزيد عن OpenMP) {#_learning_more_about_openmp}

مناقشة أعمق لـ OpenMP تتجاوز نطاق هذا الكتاب، لكن توجد موارد مجانية مفيدة1,2 لتعلم OpenMP.

### References: (المراجع:)

1. بلايس بارني. «OpenMP». [https://hpc.llnl.gov/tuts/openMP/](https://hpc.llnl.gov/tuts/openMP/)
2. ريتشارد براون وليبي شوب. «Multicore Programming with OpenMP». *CSinParallel: Parallel Computing in the Computer Science curriculum*. [http://selkie.macalester.edu/csinparallel/modules/MulticoreProgramming/build/html/index.html](http://selkie.macalester.edu/csinparallel/modules/MulticoreProgramming/build/html/index.html)

قدّم هذا الفصل نظرة عامة على المعالجات متعددة الـ cores وكيفية البرمجة لها. وتحديدًا، غطينا مكتبة threads POSIX (أو Pthreads) وكيفية استخدامها لإنشاء programs صحيحة متعددة الـ threads تسرّع أداء program أحادي الـ thread. وتستخدم مكتبات مثل POSIX وOpenMP نموذج الاتصال بال**memory المشتركة**، إذ تتشارك الـ threads data في مساحة memory مشتركة.

### Key Takeaways (النقاط الرئيسية)

الـ threads هي الوحدة الأساسية للـ programs المتزامنة

لموازاة program تتابعي، يستخدم المبرمجون بنى خفيفة تُسمى **threads (الخيوط)**. ففي process متعددة threads بعينها، لكل thread تخصيصه الخاص لمساحة مكدّس الـ memory، لكنه يتشارك data الـ program وكومة instructions الـ process. ووكما في الـ processes، تعمل الـ threads على المعالج **بشكل عشوائي غير حتمي** (أي أن ترتيب التنفيذ يتغير بين التشغيلات، وأن إسناد كل خيط إلى أي نواة متروك لنظام التشغيل).

بنى التزامن تضمن عمل الـ programs بشكل صحيح

من نتائج الـ memory المشتركة أن تستطيع الـ threads الكتابة فوق الـ data الموجودة في الـ memory المشتركة عن غير قصد. ويمكن أن تحدث **race condition (حالة سباق)** كلما حدّثت عمليتان value مشتركة بشكل غير صحيح. وعندما تكون الـ value المشتركة data، قد تنشأ حالة سباق خاصة تُسمى **data race (حالة سباق البيانات)**. وتساعد بنى التزامن (القفل المتبادل والسيمافورات وغيرها) على ضمان صحة الـ program بضمان execution الـ threads واحدًا تلو الآخر عند تحديث الـ variables المشتركة.

انتبه عند استخدام بنى التزامن

يُحدث التزامن بطبعه نقاطًا من الحساب التتابعي في program خلاف ذلك متوازي. ومن المهم لذلك أن يكون المرء مدركًا *لكيفية* استخدام مفاهيم التزامن. ويُشار إلى مجموعة الـ processes التي يجب أن تنفَّذ ذريةً بـ**critical section (القسم الحرج)**. وإذا كان القسم الحرج كبيرًا جدًا، ستتنفّذ الـ threads تتابعيًا دون أي تحسن في زمن التشغيل. واستخدام بنى التزامن بطريقة رعوية قد يؤدي إلى مواقف مثل **التجمّد** عن غير قصد. واستراتيجية جيدة أن تستخدم الـ threads الـ variables المحلية قدر الإمكان ولا تحدّث الـ variables المشتركة إلا عند الضرورة.

ليس كل مكوّنات الـ program قابلة للموازاة

بعض الـ programs بالضرورة تحتوي مكوّنات تتابعة كبيرة يمكن أن تعيق أداء program متعدد الـ threads على cores متعددة (مثلًا، **قانون Amdahl**). وحتى عندما تكون نسبة كبيرة من الـ program قابلة للتوازي، نادرًا ما يكون التسريع خطيًا. ويشجَّع القراء أيضًا على النظر إلى مقاييس أخرى مثل الكفاءة وقابلية التوسع عند تقييم أداء برامجهم.

### Further Reading (قراءات إضافية)

يهدف هذا الفصل إلى منح القارئ نموذجًا أوليًا لمواضيع التزامن بالـ threads؛ وليس هو شاملًا بأي حال. ولمعرفة المزيد عن البرمجة بـ threads POSIX وOpenMP، راجع الدروس الممتازة عن [Pthreads](https://hpc-tutorials.llnl.gov/posix/) و[OpenMP](https://hpc.llnl.gov/tuts/openMP/) من Blaise Barney في مختبرات لورنس ليفرمور الوطنية. أما بالنسبة للأدوات الآلية لتصحيح أخطاء الـ programs المتوازية، فيُشجَّع القراء على تجربة أداتي Valgrind وهما [Helgrind](https://valgrind.org/docs/manual/hg-manual.html) و[DRD](https://valgrind.org/docs/manual/drd-manual.html).

وفي [الفصل الأخير](https://diveintosystems.org/book/C15-Parallel/index.html#_looking_ahead_other_parallel_systems_and_parallel_programming_models) من الكتاب، نعطي نظرة عامة عالية المستوى على معماريات توازية شائعة أخرى وكيفية البرمجة لها. [تابع القراءة لمعرفة المزيد](https://diveintosystems.org/book/C15-Parallel/index.html#_looking_ahead_other_parallel_systems_and_parallel_programming_models).

- [تمارين الفصل 14](https://diveintosystems.org/exercises/dive-into-systems-exercises-17.html) (قيد الإعداد)

### Additional Exercises (تمارين إضافية)

1. نفّذ program scalar_multiply بالكامل. قِس زمن شيفرتك باستخدام الـ function `gettimeofday()` و100 مليون عنصر. كيف يتغير الزمن كلما زددت عدد الـ threads؟ وماذا لو زددت عدد العناصر إلى مليار؟ 2 مليار؟
2. حسّن function الـ thread الأصلية `scalar multiply` بوضع جميع الـ operands في `struct` وتمريرها عبر main. قِس أداء هذه النسخة من الـ code. هل ثمة فرق؟ [(الحل)](https://diveintosystems.org/book/C14-SharedMemory/_attachments/scalar2.c)
3. حسّن function الـ thread `scalar_multiply` بـ execution إجراء أفضل لتوزيع الحِمل. وبعبارة أخرى، نفّذ إجراء توزيع الحِمل المذكور في الملاحظة أعلاه.
4. باستخدام ما تعلمته، حاول execution program يُجري ضرب مصفوفة في متجه. وفي ضرب المصفوفة في المتجه، يُضرب كل صف في المصفوفة في متجه معين من العناصر.
5. نفّذ نسخة متوازية من الخطوة 2 من خوارزمية CountSort. قِس أداءك.
6. حاول دمج الخطوة 1 والخطوة 2 من program CountSort في program واحد. ولفعل ذلك، ستحتاج إلى إضافة دورة أخرى من `pthread_create()` و`pthread_join()` إلى برنامجك.
7. قِس الأداء الكلي لـ program CountSort الجديد.
8. OpenMP: تفترض الـ function `writeElems()` أن المستخدم يدخل عددًا من الـ threads أقل من `MAX`. هل من طريقة لإعادة كتابة هذه الـ code بحيث تعمل بصرف النظر عن عدد الـ threads؟
