---
title: "22 Profiling (ocamlprof, perf) (قياس الأداء (ocamlprof, perf))"
lang: ar
source: https://ocaml.org/manual/5.5/
---

# 22 Profiling (ocamlprof, perf) (الفصل 22: قياس الأداء (ocamlprof, perf))

يصف هذا الفصل طرقًا مختلفة لقياس تنفيذ برامج OCaml.

## 22.1 Profiling execution counts with ocamlprof (قياس أعداد التنفيذ باستعمال ocamlprof)

يصف هذا القسم كيف يمكن قياس تنفيذ برامج OCaml بتسجيل عدد مرات استدعاء الدوال، والأوقات التي تُسلَك فيها فروع الشروط. وينطبق هذا المنهج على برامج OCaml المترجمة بالمنصّة الخلفية للشيفرة البايتية وبالمنصّة الخلفية للشيفرة الأصلية على السواء.

### 22.1.1 Compiling for profiling (الترجمة من أجل قياس الأداء)

قبل قياس تنفيذ برنامج، يجب ترجمته في نمط قياس الأداء، باستعمال الواجهة الأمامية `ocamlcp` للمترجم `ocamlc` (انظر الفصل 13) أو الواجهة الأمامية `ocamloptp` للمترجم `ocamlopt` (انظر الفصل 16). وعند ترجمة الوحدات منفصلة، يجب استعمال `ocamlcp` أو `ocamloptp` عند ترجمة الوحدات (أي عند إنتاج ملفّي `.cmo` أو `.cmx`)، ويمكن أيضًا استعمالهما (وإن لم يكن ذلك لازمًا بالضرورة) عند ربطها معًا.

##### Note (ملاحظة)

إذا لم تكن للوحدة (ملف `.ml`) واجهة مقابلة (ملف `.mli`)، فإن ترجمتها بـ `ocamlcp` ستنتج ملفّات كائن (`.cmi` و`.cmo`) غير متوافقة مع تلك التي ينتجها `ocamlc`، وقد يؤدّي ذلك إلى مشكلات (إذا ظلّ ملفّ `.cmi` أو `.cmo` موجودًا) عند التبديل بين ترجمات قياس الأداء وغير قياس الأداء. ولتجنّب هذه المشكلة، ينبغي أن يكون لكل ملف `.ml` ملف `.mli`. والمشكلة نفسها قائمة مع `ocamloptp`.

##### Note (ملاحظة)

للتأكّد من إمكان ترجمة برامجك في نمط قياس الأداء، تجنّب استعمال أي معرّف يبدأ بـ `__ocaml_prof`.

يمكن التحكّم في كمّ معلومات القياس عبر الخيار `-P` في `ocamlcp` أو `ocamloptp`، يتبعه حرف واحد أو عدّة أحرف تشير إلى أجزاء البرنامج التي ينبغي قياسها:

**`a`**

كل الخيارات

**`f`**

استدعاءات الدوال: تُوضع نقطة عدّ في بداية جسم كل دالة

**`i`**

عبارة **if …then …else …**: تُوضع نقطتا عدّ في فرع **then** وفرع **else**

**`l`**

حلقات **while** و**for**: تُوضع نقطة عدّ في بداية جسم الحلقة

**`m`**

فروع **match**: تُوضع نقطة عدّ في بداية جسم كل فرع

**`t`**

فروع **try …with …**: تُوضع نقطة عدّ في بداية جسم كل فرع

فعلى سبيل المثال، تؤدّي الترجمة بـ `ocamlcp -P film` إلى قياس استدعاءات الدوال، وعبارات if…then…else…، والحلقات، ومطابقة الأنماط.

استدعاء `ocamlcp` أو `ocamloptp` بلا الخيار `-P` يعادل `-P fm`، أي أنه لا يُقاس إلا استدعاء الدوال ومطابقة الأنماط.

##### Note (ملاحظة)

للتوافق مع الإصدارات السابقة، يقبل `ocamlcp` أيضًا الخيار `-p` بالوسائط والسلوك نفسيهما اللذين للخيار `-P`.

كما يقبل الأمران `ocamlcp` و`ocamloptp` جميع خيارات المترجم المقابل `ocamlc` أو `ocamlopt`، عدا الخيار `-pp` (المعالجة المسبقة).

### 22.1.2 Profiling an execution (قياس تنفيذ برنامج)

تشغيل ملف تنفيذي جرى ترجمته بـ `ocamlcp` أو `ocamloptp` يسجّل أعداد التنفيذ للأجزاء المحدّدة من البرنامج ويحفظها في ملف يُسمّى `ocamlprof.dump` في الدليل الحالي.

وإذا كان المتغيّر البيئي `OCAMLPROF_DUMP` مضبوطًا عند خروج البرنامج، استُعملت قيمته اسمًا للملف بدلًا من `ocamlprof.dump`.

ولا يُكتب ملف التصريف إلا إذا انتهى البرنامج انتهاءً طبيعيًا (باستدعاء `exit` أو بالوصول إلى نهاية التنفيذ). ولا يُكتب إذا انتهى البرنامج باستثناء غير مُلتقَط.

وإذا وُجد ملف تصريف متوافق في الدليل الحالي، تجمّعت معلومات القياس في هذا الملف. ويتيح ذلك، مثلًا، قياس عدّة تنفيذات لبرنامج على مدخلات مختلفة. ولاحظ أن ملفّات التصريف التي تنتجها الملفّات التنفيذية للشيفرة البايتية (المترجمة بـ `ocamlcp`) متوافقة مع ملفّات التصريف التي تنتجها الملفّات التنفيذية الأصلية (المترجمة بـ `ocamloptp`).

### 22.1.3 Printing profiling information (طباعة معلومات القياس)

ينتج الأمر `ocamlprof` قائمة بالشيفرة المصدرية لوحدات البرنامج مدخلًا فيها أعداد التنفيذ على هيئة تعليقات. فمثلًا،

```text
        ocamlprof foo.ml
```

يطبع الشيفرة المصدرية لوحدة `foo`، مصحوبة بتعليقات تبيّن عدد مرات استدعاء الدوال في هذه الوحدة. وبطبيعة الحال، تكون هذه المعلومات دقيقة فقط إذا لم يُعدَّل ملف المصدر بعد ترجمته.

تعرّف `ocamlprof` الخيارات التالية:

**`-args` *filename***

يقرأ وسائط سطر أوامر إضافية منتهية بمحرف سطر جديد من *filename*.

**`-args0` *filename***

يقرأ وسائط سطر أوامر إضافية منتهية بمحرف فارغ من *filename*.

**`-f` *dumpfile***

يحدّد ملف تصريف بديلًا لمعلومات القياس التي ستُقرأ.

**`-F` *string***

يحدّد سلسلة إضافية تُخرَج مع معلومات القياس. فبشكل افتراضي، يعلّق `ocamlprof` على البرامج بتعليقات من الشكل `(* *n* *)` حيث *n* قيمة العدّاد عند نقطة قياس. ومع الخيار `-F *s*` يصير التعليق `(* *sn* *)`.

**`-impl` *filename***

يعالج الملف *filename* ملفًا للتنفيذ، حتى إذا لم تكن امتدادته `.ml`.

**`-intf` *filename***

يعالج الملف *filename* ملفًا للواجهة، حتى إذا لم تكن امتدادته `.mli`.

**`-keywords` *version+list***

يضبط الكلمات المفتاحية وفق مواصفة *version+list*.

**`-version`**

يطبع سلسلة الإصدار ثم يخرج.

**`-vnum`**

يطبع رقم الإصدار المختصر ثم يخرج.

**`-help` أو `--help`**

يعرض ملخّصًا قصيرًا للاستعمال ثم يخرج.

لا يسجّل القياس بـ `ocamlprof` إلا أعداد التنفيذ، لا الزمن الفعلي المستغرق داخل كل دالة. ولا توجد حاليًا طريقة لقياس الزمن في برامج الشيفرة البايتية التي ينتجها `ocamlc`.

## 22.2 Time profiling with Linux perf (قياس الزمن باستعمال Linux perf)

يشرح هذا القسم كيفية استعمال `perf` لقياس أداء برامج OCaml. وأحداث أداء Linux (المعروفة بـ `perf`) مجموعة أدوات لمراقبة الأداء مضمّنة في نواة Linux. وأهمّ ما يُغطّى هنا تسجيل الأحداث باستعمال `perf-record(1)`، وعرض الأحداث المسجّلة بصريًا باستعمال `perf-report(1)`. ولـ `perf` ميزات إضافية كثيرة للقياس والعرض المرئي؛ ولمزيد من التوثيق الشامل، انظر صفحة الدليل `perf(1)` أو [ويكي `perf`](https://perfwiki.github.io/main/) أو [مدوّنة برندان غريغ](https://www.brendangregg.com/perf.html).

### 22.2.1 Background (خلفية)

يُجرى قياس الزمن عادةً بأخذ عيّنات من رسم استدعاءات المعالج على فترات متقاربة، لجمع إحصاءات عن مسارات الشيفرة التي تستهلك موارد المعالج. ولمعالجة شيفرة OCaml، يحتاج `perf` إلى فهم رسم استدعاءات برنامج OCaml. ويدعم `perf` عدّة خيارات لتسجيل رسوم الاستدعاءات:

- مؤشرات الإطار (Frame Pointers)، وهي الخيار الافتراضي.

- معلومات إطار الاستدعاء (CFI) في DWARF.

- سجل الفرع الأخير في العتاد (LBR).

تعتمد رسوم الاستدعاءات المبنية على مؤشر الإطار على اصطلاح يحمل فيه سجل يُسمّى مؤشر الإطار عنوان بداية إطار المكدّس، وتُخزَّن القيم السابقة لمؤشر الإطار عند إزاحة معروفة من مؤشر الإطار الحالي. وبهذه المعلومات يمكن حساب رسم استدعاءات الدالة الحالية اعتمادًا على المكدّس الحالي وحده، وهي عملية تُسمّى فكّ المكدّس (unwinding). وعلى AMD64 يُستعمل السجل `$rbp` لتخزين مؤشر الإطار،
بينما تستعمل ARM64 السجل `$x29`.
أدخلت OCaml 5 المكدّسات غير المتجاورة في إطار تنفيذ الآثار؛ انظر [Retrofitting effect handlers onto OCaml](https://dl.acm.org/doi/10.1145/3453483.3454039) (القسم 5.5). وبسبب هذا التفصيل في التنفيذ، تعمل مؤشرات الإطار على نحو أفضل مع طبيعة النسخ في `perf`.

تستعمل رسوم الاستدعاءات المبنية على DWARF معلومات CFI في DWARF لفكّ المكدّس. لكن هذا يتفاعل تفاعلًا رديئًا مع طبيعة النسخ في `perf`، فيؤدّي غالبًا إلى رسوم استدعاءات مبتورة حيث لا يكون `perf` قد نسخ ما يكفي من المكدّس. كما ينتج ملفّات تتبّع أكبر تكون أكثر كلفة في الالتقاط والمعالجة. وأخيرًا، يقتضي تضمين معلومات تصحيح الأخطاء CFI في برنامجك، ما ينتج ملفّات تنفيذية أكبر قليلًا.

ويستعمل سجل الفرع الأخير في العتاد (LBR) طريقة يوفّرها المعالج لتسجيل رسوم الاستدعاءات. ويحدّه محدودية التوفّر (فهو موجود في بعض معالجات Intel فقط) ومحدودية عمق المكدّس (16 في Haswell و32 منذ Skylake).

ومن بين هذه الخيارات، يُوصى بمؤشرات الإطار لقياس شيفرة OCaml، ولها المزايا التالية:

- حساب فكّ المكدّس أسرع.

- بيانات التتبّع الناتجة أصغر.

- توفّر مؤشرات الإطار رسوم استدعاءات أكمل، لا سيّما عند استعمالها مع توزيعة Linux تدعمها.

- تعمل مؤشرات الإطار على نحو أفضل مع طبيعة النسخ في `perf` ومع المكدّسات غير المتجاورة في OCaml 5.

### 22.2.2 Compiling for Profiling (الترجمة من أجل قياس الأداء)

تعتمد عملية ترجمة ملف تنفيذي لقياس الزمن على إصدار OCaml. ففي إصدارات OCaml 4.14 وما قبلها، يمكن استعمال مؤشرات الإطار أو DWARF، أما في OCaml 5.0 وما بعده فيُوصى بتمكين مؤشرات الإطار.

ولتمكين مؤشرات الإطار، اضبط إعداد المترجم بـ `--enable-frame-pointers`. أو بدلًا من ذلك، يمكنك تثبيت تبديل opam مع تمكين مؤشرات الإطار كما يلي:

```text
        opam switch create <YOUR-SWITCH-NAME-HERE> ocaml-option-fp
```

دعم مؤشرات الإطار في OCaml متاح على معمارية AMD64 في Linux بدءًا من OCaml 4.12، وعلى macOS بدءًا من OCaml 5.3. ومعمارية ARM64 مدعومة في Linux وmacOS بدءًا من OCaml 5.4، بينما المعماريات الأخرى من المستوى الأول (POWER وRISC-V وs390x) غير مدعومة حاليًا.

### 22.2.3 Profiling an Execution (قياس تنفيذ برنامج)

الأمر الأساسي في `perf` لقياس الأداء هو:

```text
        perf record -F 99 --call-graph fp PROGRAM
```

يضبط الخيار `-F 99` معدّل أخذ العيّنات في `perf` عند 99 هرتز، فيقلّل توليد البيانات المفرط في التشغيلات الطويلة ويقلّل التداخل مع الأنشطة الدورية الأخرى. ويوجّه `--call-graph fp` الأمر `perf` إلى استعمال مؤشرات الإطار للحصول على رسم الاستدعاءات، ويتبعه الملفّ التنفيذي لـ OCaml الذي تريد قياسه. وينشئ هذا الأمر ملفًا اسمه `perf.data` في الدليل الحالي. وبدلًا من ذلك استعمل `--output` لاختيار اسم ملف أكثر دلالة.

يعمل الأمر `perf record` بنسخ مقطع من مكدّس الاستدعاءات عند كل عيّنة وتسجيل هذه البيانات في ملف `perf.data`. ثم يمكن معالجة هذه العيّنات بعد التسجيل باستعمال `perf report` لإعادة بناء مكدّس استدعاءات البرنامج المقيس عند كل عيّنة.

ويستعمل `perf` الرموز الموجودة في الملف التنفيذي لـ OCaml، لذا يفيد فهم مخطط تشويه الأسماء في OCaml لربط الأسماء بمواضع الشيفرة المصدرية.

يستعمل OCaml 5.3 وما بعده مخطط تشويه بالأسماء من الشكل `caml<MODULE_NAME>.<FUNCTION_NAME>_<NNN>` في Linux، حيث `NNN` عدد يُولَّد عشوائيًا. وفي macOS ومنفذ Windows MSVC (المُعاد في OCaml 5.3)، يستعمل المخطط `$` فاصلًا.
قبل OCaml 5.1.1 كان المخطط يستعمل خطّي سفلي مزدوجين فاصلًا، مثل `caml<MODULE_NAME>__<FUNCTION_NAME>_<NNN>`. وجميع الصيغ مدعومة في `perf` في Linux.

خذ البرنامج التالي:

```ocaml
(* fib.ml *)
module Compute = struct
  let rec fib n =
    if n = 0 then 0
    else if n = 1 then 1
    else fib (n-1) + fib (n-2)
end

let main () =
  let r = Compute.fib 20 in
  Printf.printf "fib(20) = %d" r

let _ = main ()
```

ينتج هذا البرنامج الاسمين `camlFib.main_274` للدالة `main` و`camlFib.fib_271` للدالة `fib` في الوحدة `Compute`.

### 22.2.4 Displaying profiling information (عرض معلومات القياس)

يلخّص الأمر `perf report` البيانات في ملف `perf.data`. والأمر الأساسي في `perf report` هو:

```text
        perf report -f --no-children -i perf.data
```

يوفّر هذا الأمر واجهة تفاعلية تنقّل فيها بين رسوم الاستدعاءات المتراكمة وتختار الدوال والخيوط للحصول على معلومات مفصّلة. وبدلًا من ذلك، يُخرج `--stdio` بيانات مشابهة في تقرير نصّي يُكتب إلى الخَرْج القياسي. ولاحظ أنه إذا ظهرت آثار المكدّس مبتورة، فقد يكون السبب أن البرمجيات لم تُترجم مع تمكين دعم مؤشرات الإطار.

خذ البرنامج التالي الذي يحسب دالة تاك:

```ocaml
let (x,y,z) =
  try
    let x = int_of_string Sys.argv.(1) in
    let y = int_of_string Sys.argv.(2) in
    let z = int_of_string Sys.argv.(3) in
    (x,y,z)
  with _ -> (18,12,6)

let rec tak x y z =
  if x > y then
    tak (tak (x-1) y z) (tak (y-1) z x) (tak (z-1) x y)
  else z

let main () =
  let r = tak x y z in
  Printf.printf "tak %d %d %d = %d\n" x y z r

let _ = main ()
```

قد يشبه تقرير `perf` لهذا البرنامج ما يلي.

```text
Samples: 809  of event 'cycles', Event count (approx.): 24701952617
  Overhead  Command     Shared Object      Symbol
-  100.00%  tak-fp.exe  tak-fp.exe         [.] Tak.tak_402
     Tak.tak_402
     Tak.tak_402
   + Tak.tak_402
     0.00%  tak-fp.exe  [kernel.kallsyms]  [k] 0xffffb9a5ff79d854
     0.00%  perf-exec   [kernel.kallsyms]  [k] 0xffffb9a5ff719c34
```

وفي برنامج أكثر تشويقًا ينفّذ حلّال سودوكو بخوارزمية التراجع لدى نورفيغ، قد يشبه الخَرْج ما يلي.

```text
Samples: 7K of event 'cycles:P', Event count (approx.): 141874642467
  Overhead  Command          Shared Object      Symbol
-   35.90%  sudoku_norvig.e  sudoku_norvig.exe  [.] Sudoku_norvig._pow_747
   - 35.29% Sudoku_norvig._pow_747
      + 17.70% Sudoku_norvig.eliminate_value_760
      + 15.74% Sudoku_norvig._pow_747
      + 1.03% Sudoku_norvig.fun_1435
     0.61% Sudoku_norvig.eliminate_value_760
-   12.99%  sudoku_norvig.e  sudoku_norvig.exe  [.] BatList.findnext_1543
   - 12.00% BatList.findnext_1543
      - 11.71% BatList.find_all_1539
         + 8.07% Sudoku_norvig.fun_1421
         + 2.73% Sudoku_norvig.eliminate_948
         + 0.90% Sudoku_norvig.assign_949
-   10.63%  sudoku_norvig.e  sudoku_norvig.exe  [.] Sudoku_norvig.eliminate_value_760
   + 8.29% Sudoku_norvig.eliminate_value_760
   + 1.93% Sudoku_norvig._pow_747
+    9.50%  sudoku_norvig.e  [kernel.kallsyms]  [k] asm_exc_nmi
+    7.24%  sudoku_norvig.e  sudoku_norvig.exe  [.] Sudoku_norvig.fun_1435
+    5.06%  sudoku_norvig.e  sudoku_norvig.exe  [.] caml_modify
+    3.10%  sudoku_norvig.e  sudoku_norvig.exe  [.] Sudoku_norvig.fun_1360
+    2.11%  sudoku_norvig.e  sudoku_norvig.exe  [.] Sudoku_norvig.eliminate_948
+    2.00%  sudoku_norvig.e  sudoku_norvig.exe  [.] Stdlib.List.iter_366
+    1.54%  sudoku_norvig.e  sudoku_norvig.exe  [.] Sudoku_norvig.fun_1421
+    1.47%  sudoku_norvig.e  sudoku_norvig.exe  [.] caml_apply2
+    1.42%  sudoku_norvig.e  sudoku_norvig.exe  [.] BatList.find_all_1539
+    1.20%  sudoku_norvig.e  sudoku_norvig.exe  [.] Sudoku_norvig.fun_1366
+    1.09%  sudoku_norvig.e  sudoku_norvig.exe  [.] Stdlib.List.fold_left_380
```

ولاحظ أن لهذا التنفيذ بوضوح بعض التحسينات الممكنة في `_pow_747`، وهي دالة عودية تحسب قوّة العدد 2، وأن أجزاء من زمن تشغيل OCaml مثل `caml_modify` حاضرة.

ويمكن أيضًا عرض بيانات القياس رسومًا لهبية (Flame Graphs) تبرز مسارات الشيفرة الأكثر تكرارًا في آثار المكدّس. والسكربتات الأصلية `stackcollapse-perf.pl` و`flamegraph.pl` تجدها في صفحة [Flame Graphs](https://www.brendangregg.com/flamegraphs.html) لبرندان غريغ، وهي تعمل كما يلي:

```text
git clone https://github.com/brendangregg/FlameGraph
cd FlameGraph

# Collect the results into perf.data
perf record -F 99 --call-graph fp PROGRAM
perf script -i perf.data | ./stackcollapse-perf.pl out.folded
flamegraph.pl out.folded > flamegraph.svg ## Create the FlameGraph svg
```

وبدلًا من ذلك، [inferno](https://github.com/jonhoo/inferno) منفذ بلغة Rust لأدوات الرسوم اللهبية، يعمل بطريقة مشابهة وهو أسرع في معالجة ملفّات `perf` الكبيرة.

```text
cargo install inferno

# Collect the results into perf.data
perf script -i perf.data | inferno-collapse-perf > stacks.folded
cat stacks.folded | inferno-flamegraph > flamegraph.svg
```

تستعمل بعض أدوات `perf` (مثل `perf-report(1)` و`perf-annotate(1)`) معلومات تصحيح الأخطاء DWARF لربط الرموز بمواضع الشيفرة المصدرية. فإن احتجت هذه الميزات، وجب أن يُترجم البرنامج وتبعياته بالخيار `-g` لتضمين معلومات تصحيح الأخطاء في الملف التنفيذي.

ويمكن أيضًا معالجة بيانات القياس الملتقَطة باستعمال `perf script` بطرق مختلفة، أو بأدوات على الإنترنت مثل [speedscope.app](https://www.speedscope.app) و[profiler.firefox.com](https://profiler.firefox.com/)، أو أي أداة أخرى تدعم بيانات بصيغة `perf`.

### 22.2.5 Conclusion (خاتمة)

لقياس الزمن في الشيفرة الأصلية، يُوصى بأدوات قياسية مثل `perf` وeBPF وDTrace أو Instruments (في macOS). وكثيرًا ما تكون الترجمة مع تمكين مؤشرات الإطار ضرورية لعمل هذه الأدوات على نحو فعّال. ولم يعد القياس بـ `gprof` مدعومًا.

وقد يؤثّر تمكين مؤشرات الإطار في الأداء على بعض المعماريات (قيس تأثيره بما يصل إلى 10% على x86_64). ويُشجَّع مستخدمو هذه الميزة على قياس تطبيقاتهم بأنفسهم لتقييم هذا التأثير.

## 22.3 Time profiling with macOS Instruments (قياس الزمن باستعمال macOS Instruments)

Instruments محلّل أداء تطبيقات وعارض مرئي يوفّره XCode في macOS. وهو يتضمّن أداة سطر أوامر `xctrace` يمكنها التقاط معلومات قياس الزمن عن برامج OCaml، كما توجد تطبيقة رسومية لتشغيل القياسات وعرضها. ولا نغطّي هنا إلا التقاط قياسات الزمن بـ `xctrace`؛ ولمزيد من المعلومات عن Instruments راجع توثيق Apple.

تنطبق المتطلّبات المسبقة نفسها لقياس الزمن بـ macOS Instruments كما في `perf` في Linux؛ راجع «خلفية» (22.2.1) من القسم السابق لشرح رسوم الاستدعاءات، واتبع الإعداد في «الترجمة من أجل قياس الأداء» (22.2.2).

والأمر الأساسي في `xctrace` لقياس الزمن هو:

```text
xcrun xctrace record --output . --template "Time Profiler" \
  --target-stdout - --launch -- PROGRAM
```

ويختار الخيار `--template "Time Profiler"` قالبًا محدّدًا مسبقًا لقياس الزمن، فينشئ ملف تتبّع بامتداد `.trace` يمكن فتحه بـ Instruments. واستعمل `--output` لاختيار اسم ملف التتبّع؛ فبشكل افتراضي ينشئ `xctrace` ملفًا جديدًا في كل تشغيل بدلًا من الكتابة على الملف الموجود.

ويمكن فتح الملف الناتج بـ Instruments لعرض القياس، وقد يمكن توليد رسوم لهبية باستعمال [inferno](https://github.com/jonhoo/inferno) أو السكربتات من [https://github.com/brendangregg/FlameGraph](https://github.com/brendangregg/FlameGraph).

##### Note (ملاحظة)

تحتاج Instruments أحيانًا إلى استحقاقات (entitlements) تُضاف إلى ملف OCaml التنفيذي قبل أن يتمكّن من قياسه. ويظهر ذلك عادةً فشلًا في إطلاق العملية أو خطأ في الأذونات. وللتحايل على هذه المشكلة، نفّذ الأمر التالي مع تعويض `PROGRAM` بالبرنامج المطلوب تتبّعه.

```text
$ codesign -s - -v -f --entitlements =(echo -n
'<?xml version="1.0" encoding="UTF-8"?>
 <!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
   "https://www.apple.com/DTDs/PropertyList-1.0.dtd"\>
 <plist version="1.0">
    <dict>
        <key>com.apple.security.get-task-allow</key>
        <true/>
    </dict>
 </plist>') PROGRAM
```

لمزيد من التفاصيل عن الاستحقاقات وcodesign راجع توثيق Apple.

## 22.4 Glossary (المعجم)

يُستعمل في هذا الفصل من الدليل المصطلح التالي.

- **رسم الاستدعاءات** سلسلة استدعاءات الدوال التي أدّت إلى الدالة الحالية (ويُسمّى أيضًا مكدّس الاستدعاءات).

- **فكّ المكدّس** عملية الصعود في مكدّس الاستدعاءات (وتُسمّى أيضًا فكّ مكدّس الاستدعاءات).

- **إطار المكدّس** الجزء من المكدّس المخصّص لاستدعاء دالة واحدة (ويُسمّى أيضًا إطار التنشيط أو سجل التنشيط أو الإطار ببساطة).
