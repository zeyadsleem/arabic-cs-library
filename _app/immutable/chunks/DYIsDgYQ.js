const e="ocaml-manual",c="ch23",o="الربط البيني مع لغة C",d="index",n="23 Interfacing C with OCaml (الربط البيني مع لغة C)",a=[{depth:2,id:"231-overview-and-compilation-information-نظرة-عامة-ومعلومات-الترجمة",text:"23.1 Overview and compilation information (نظرة عامة ومعلومات الترجمة)"},{depth:3,id:"2311-declaring-primitives-تعريف-العمليات-الأولية",text:"23.1.1 Declaring primitives (تعريف العمليات الأوّلية)"},{depth:3,id:"2312-implementing-primitives-تنفيذ-العمليات-الأولية",text:"23.1.2 Implementing primitives (تنفيذ العمليات الأوّلية)"},{depth:3,id:"2313-statically-linking-c-code-with-ocaml-code-الربط-الساكن-لشيفرة-c-بشيفرة-ocaml",text:"23.1.3 Statically linking C code with OCaml code (الربط الساكن لشيفرة C بشيفرة OCaml)"},{depth:3,id:"2314-dynamically-linking-c-code-with-ocaml-code-الربط-الدينامي-لشيفرة-c-بشيفرة-ocaml",text:"23.1.4 Dynamically linking C code with OCaml code (الربط الدينامي لشيفرة C بشيفرة OCaml)"},{depth:3,id:"2315-choosing-between-static-linking-and-dynamic-linking-الاختيار-بين-الربط-الساكن-والربط-الدينامي",text:"23.1.5 Choosing between static linking and dynamic linking (الاختيار بين الربط الساكن والربط الدينامي)"},{depth:3,id:"2316-building-standalone-custom-runtime-systems-بناء-أنظمة-تشغيل-مخصصة-مستقلة",text:"23.1.6 Building standalone custom runtime systems (بناء أنظمة تشغيل مخصّصة مستقلة)"},{depth:2,id:"232-the-value-type-نوع-القيمة",text:"23.2 The value type (نوع القيمة)"},{depth:3,id:"2321-integer-values-قيم-الأعداد-الصحيحة",text:"23.2.1 Integer values (قيم الأعداد الصحيحة)"},{depth:3,id:"2322-blocks-الكتل",text:"23.2.2 Blocks (الكتل)"},{depth:3,id:"2323-pointers-outside-the-heap-المؤشرات-خارج-الكومة",text:"23.2.3 Pointers outside the heap (المؤشرات خارج الكومة)"},{depth:2,id:"233-representation-of-ocaml-data-types-تمثيل-أنواع-بيانات-ocaml",text:"23.3 Representation of OCaml data types (تمثيل أنواع بيانات OCaml)"},{depth:3,id:"2331-atomic-types-الأنواع-الذرية",text:"23.3.1 Atomic types (الأنواع الذرّية)"},{depth:3,id:"2332-tuples-and-records-الصفوف-والسجلات",text:"23.3.2 Tuples and records (الصفوف والسجلات)"},{depth:3,id:"2333-arrays-المصفوفات",text:"23.3.3 Arrays (المصفوفات)"},{depth:3,id:"2334-concrete-data-types-أنواع-البيانات-الملموسة",text:"23.3.4 Concrete data types (أنواع البيانات الملموسة)"},{depth:3,id:"2335-objects-الكائنات",text:"23.3.5 Objects (الكائنات)"},{depth:3,id:"2336-polymorphic-variants-المتغيرات-متعددة-الأشكال",text:"23.3.6 Polymorphic variants (المتغيّرات متعدّدة الأشكال)"},{depth:2,id:"234-operations-on-values-عمليات-على-القيم",text:"23.4 Operations on values (عمليات على القيم)"},{depth:3,id:"2341-kind-tests-فحوص-النوع",text:"23.4.1 Kind tests (فحوص النوع)"},{depth:3,id:"2342-operations-on-integers-عمليات-على-الأعداد-الصحيحة",text:"23.4.2 Operations on integers (عمليات على الأعداد الصحيحة)"},{depth:3,id:"2343-accessing-blocks-الوصول-إلى-الكتل",text:"23.4.3 Accessing blocks (الوصول إلى الكتل)"},{depth:3,id:"2344-allocating-blocks-تخصيص-الكتل",text:"23.4.4 Allocating blocks (تخصيص الكتل)"},{depth:3,id:"2345-raising-exceptions-إطلاق-الاستثناءات",text:"23.4.5 Raising exceptions (إطلاق الاستثناءات)"},{depth:2,id:"235-living-in-harmony-with-the-garbage-collector-التعايش-مع-جامع-القمامة",text:"23.5 Living in harmony with the garbage collector (التعايش مع جامع القمامة)"},{depth:3,id:"2351-simple-interface-الواجهة-البسيطة",text:"23.5.1 Simple interface (الواجهة البسيطة)"},{depth:3,id:"2352-low-level-interface-الواجهة-المنخفضة-المستوى",text:"23.5.2 Low-level interface (الواجهة المنخفضة المستوى)"},{depth:3,id:"2353-pending-actions-and-asynchronous-exceptions-الإجراءات-المعلقة-والاستثناءات-غير-المتزامنة",text:"23.5.3 Pending actions and asynchronous exceptions (الإجراءات المعلّقة والاستثناءات غير المتزامنة)"},{depth:2,id:"236-a-complete-example-مثال-كامل",text:"23.6 A complete example (مثال كامل)"},{depth:2,id:"237-advanced-topic-callbacks-from-c-to-ocaml-موضوع-متقدم-النداءات-العكسية-من-c-إلى-ocaml",text:"23.7 Advanced topic: callbacks from C to OCaml (موضوع متقدّم: النداءات العكسية من C إلى OCaml)"},{depth:3,id:"2371-applying-ocaml-closures-from-c-تطبيق-إغلاقات-ocaml-من-c",text:"23.7.1 Applying OCaml closures from C (تطبيق إغلاقات OCaml من C)"},{depth:3,id:"2372-camlresult-resource-cleanup-on-ocaml-exceptions-camlresult-تنظيف-الموارد-عند-استثناءات-ocaml",text:"23.7.2 caml_result: resource cleanup on OCaml exceptions (caml_result: تنظيف الموارد عند استثناءات OCaml)"},{depth:3,id:"2373-obtaining-or-registering-ocaml-closures-for-use-in-c-functions-الحصول-على-إغلاقات-ocaml-أو-تسجيلها-لاستعمالها-في-دوال-c",text:"23.7.3 Obtaining or registering OCaml closures for use in C functions (الحصول على إغلاقات OCaml أو تسجيلها لاستعمالها في دوال C)"},{depth:3,id:"2374-registering-ocaml-exceptions-for-use-in-c-functions-تسجيل-استثناءات-ocaml-لاستعمالها-في-دوال-c",text:"23.7.4 Registering OCaml exceptions for use in C functions (تسجيل استثناءات OCaml لاستعمالها في دوال C)"},{depth:3,id:"2375-main-program-in-c-البرنامج-الرئيسي-في-c",text:"23.7.5 Main program in C (البرنامج الرئيسي في C)"},{depth:3,id:"2376-embedding-the-ocaml-code-in-the-c-code-تضمين-شيفرة-ocaml-في-شيفرة-c",text:"23.7.6 Embedding the OCaml code in the C code (تضمين شيفرة OCaml في شيفرة C)"},{depth:2,id:"238-advanced-example-with-callbacks-مثال-متقدم-بالاستدعاءات-الراجعة",text:"23.8 Advanced example with callbacks (مثال متقدّم بالاستدعاءات الراجعة)"},{depth:2,id:"239-advanced-topic-custom-blocks-موضوع-متقدم-الكتل-المخصصة",text:"23.9 Advanced topic: custom blocks (موضوع متقدّم: الكتل المخصّصة)"},{depth:3,id:"2391-the-struct-customoperations-البنية-struct-customoperations",text:"23.9.1 The struct custom_operations (البنية struct custom_operations)"},{depth:3,id:"2392-allocating-custom-blocks-تخصيص-الكتل-المخصصة",text:"23.9.2 Allocating custom blocks (تخصيص الكتل المخصّصة)"},{depth:3,id:"2393-accessing-custom-blocks-الوصول-إلى-الكتل-المخصصة",text:"23.9.3 Accessing custom blocks (الوصول إلى الكتل المخصّصة)"},{depth:3,id:"2394-writing-custom-serialization-and-deserialization-functions-كتابة-دوال-التسلسل-وفك-التسلسل-المخصصة",text:"23.9.4 Writing custom serialization and deserialization functions (كتابة دوال التسلسل وفكّ التسلسل المخصّصة)"},{depth:3,id:"2395-choosing-identifiers-اختيار-المعرفات",text:"23.9.5 Choosing identifiers (اختيار المعرّفات)"},{depth:3,id:"2396-finalized-blocks-الكتل-المنهى",text:"23.9.6 Finalized blocks (الكتل المنهى)"},{depth:2,id:"2310-advanced-topic-bigarrays-and-the-ocaml-c-interface-موضوع-متقدم-المصفوفات-الكبيرة-والواجهة-بين-ocaml-وc",text:"23.10 Advanced topic: Bigarrays and the OCaml-C interface (موضوع متقدّم: المصفوفات الكبيرة والواجهة بين OCaml وC)"},{depth:3,id:"23101-include-file-ملف-التضمين",text:"23.10.1 Include file (ملف التضمين)"},{depth:3,id:"23102-accessing-an-ocaml-bigarray-from-c-or-fortran-الوصول-إلى-مصفوفة-كبيرة-في-ocaml-من-c-أو-fortran",text:"23.10.2 Accessing an OCaml bigarray from C or Fortran (الوصول إلى مصفوفة كبيرة في OCaml من C أو Fortran)"},{depth:3,id:"23103-wrapping-a-c-or-fortran-array-as-an-ocaml-bigarray-تغليف-مصفوفة-c-أو-fortran-في-صورة-مصفوفة-كبيرة-في-ocaml",text:"23.10.3 Wrapping a C or Fortran array as an OCaml Bigarray (تغليف مصفوفة C أو Fortran في صورة مصفوفة كبيرة في OCaml)"},{depth:2,id:"2311-advanced-topic-cheaper-c-call-موضوع-متقدم-استدعاء-c-أرخص",text:"23.11 Advanced topic: cheaper C call (موضوع متقدّم: استدعاء C أرخص)"},{depth:3,id:"23111-passing-unboxed-values-تمرير-قيم-غير-معلبة",text:"23.11.1 Passing unboxed values (تمرير قيم غير معلَّبة)"},{depth:3,id:"23112-direct-c-call-استدعاء-c-مباشر",text:"23.11.2 Direct C call (استدعاء C مباشر)"},{depth:3,id:"23113-example-calling-c-library-functions-without-indirection-مثال-استدعاء-دوال-مكتبة-c-بلا-تحويل-غير-مباشر",text:"23.11.3 Example: calling C library functions without indirection (مثال: استدعاء دوال مكتبة C بلا تحويل غير مباشر)"},{depth:2,id:"2312-advanced-topic-multithreading-موضوع-متقدم-تعدد-الخيوط",text:"23.12 Advanced topic: multithreading (موضوع متقدّم: تعدّد الخيوط)"},{depth:3,id:"23121-registering-threads-created-from-c-تسجيل-الخيوط-المنشأة-من-c",text:"23.12.1 Registering threads created from C (تسجيل الخيوط المنشأة من C)"},{depth:3,id:"23122-parallel-execution-of-long-running-c-code-with-systhreads-التنفيذ-المتوازي-لشيفرة-c-الطويلة-باستعمال-الخيوط-النظامية",text:"23.12.2 Parallel execution of long-running C code with systhreads (التنفيذ المتوازي لشيفرة C الطويلة باستعمال الخيوط النظامية)"},{depth:2,id:"2313-advanced-topic-interfacing-with-windows-unicode-apis-موضوع-متقدم-الربط-البيني-مع-واجهات-unicode-في-ويندوز",text:"23.13 Advanced topic: interfacing with Windows Unicode APIs (موضوع متقدّم: الربط البيني مع واجهات Unicode في ويندوز)"},{depth:2,id:"2314-building-mixed-cocaml-libraries-ocamlmklib-بناء-مكتبات-مختلطة-من-c-وocaml-ocamlmklib",text:"23.14 Building mixed C/OCaml libraries: ocamlmklib (بناء مكتبات مختلطة من C وOCaml: ocamlmklib)"},{depth:2,id:"2315-cautionary-words-the-internal-runtime-api-كلمة-تحذير-واجهة-نظام-التشغيل-الداخلية",text:"23.15 Cautionary words: the internal runtime API (كلمة تحذير: واجهة نظام التشغيل الداخلية)"},{depth:3,id:"23151-internal-variables-and-camlinternals-المتغيرات-الداخلية-وcamlinternals",text:"23.15.1 Internal variables and CAML_INTERNALS (المتغيّرات الداخلية وCAML_INTERNALS)"},{depth:3,id:"23152-ocaml-version-macros-ماكروات-إصدار-ocaml",text:"23.15.2 OCaml version macros (ماكروات إصدار OCaml)"}],t=`<h1><bdi>23 Interfacing C with OCaml </bdi>(الربط البيني مع لغة C)</h1>
<p>يشرح هذا الفصل كيف يمكن ربط العمليات الأوّلية التي يعرّفها المستخدم، والمكتوبة بلغة C، بشيفرة OCaml واستدعاؤها من دوال OCaml، وكيف يمكن لهذه الدوال المكتوبة بلغة C أن تعود فتنادي شيفرة OCaml.</p>
<h2 id="231-overview-and-compilation-information-نظرة-عامة-ومعلومات-الترجمة"><bdi>23.1 Overview and compilation information </bdi>(نظرة عامة ومعلومات الترجمة)</h2>
<h3 id="2311-declaring-primitives-تعريف-العمليات-الأولية"><bdi>23.1.1 Declaring primitives </bdi>(تعريف العمليات الأوّلية)</h3>
<pre><code class="language-text">definition::= ... ∣ external value-name : typexpr = external-declaration external-declaration::= string-literal [ string-literal [ string-literal ] ]
</code></pre>
<p>تُعرَّف العمليات الأوّلية التي يكتبها المستخدم في ملف تنفيذ أو في تعبير وحدة من الشكل <code>struct</code>…<code>end</code> باستعمال الكلمة المفتاحية <code>external</code>:</p>
<pre><code class="language-text">        external name : type = C-function-name
</code></pre>
<p>يعرّف هذا السطر القيمة المسماة <em>name</em> على أنها دالة من النوع <em>type</em> تُنفَّذ باستدعاء دالة C المعطاة. وعلى سبيل المثال، هكذا تُعرَّف العملية الأوّلية <code>seek_in</code> في وحدة المكتبة القياسية <code>Stdlib</code>:</p>
<pre><code class="language-text">        external seek_in : in_channel -&gt; int -&gt; unit = &quot;caml_ml_seek_in&quot;
</code></pre>
<p>العمليات الأوّلية ذات الوسائط المتعدّدة مُكَرْيَنة دائمًا. وليس من الضروري أن تحمل دالة C الاسم نفسه الذي تحمله دالة ML.</p>
<p>ويمكن تحديد الدوال الخارجية المعرَّفة بهذه الطريقة في ملفات الواجهة أو في توقيعات <code>sig</code>…<code>end</code>، إمّا كقيم عادية</p>
<pre><code class="language-text">        val name : type
</code></pre>
<p>فنُخفي بذلك تنفيذها كدوال C، وإمّا صراحةً كدوال خارجية «ظاهرة»</p>
<pre><code class="language-text">        external name : type = C-function-name
</code></pre>
<p>الصيغة الأخيرة أكفأ قليلًا، لأنها تتيح لعملاء الوحدة استدعاء دالة C مباشرة بدلًا من المرور عبر دالة OCaml المقابلة. في المقابل، لا ينبغي استعمالها في وحدات المكتبات إذا كانت لها آثار جانبية على المستوى الأعلى، لأن هذا الاستدعاء المباشر يتعارض مع خوارزمية الرابط التي تحذف الوحدات غير المستعملة من المكتبات عند الربط.</p>
<p>تُحدَّد رتبة العملية الأوّلية (أي عدد وسائطها) تلقائيًا من نوعها في OCaml في تعريف <code>external</code>، عن طريق عدّ عدد أسهم الدوال في النوع. فمثلًا رتبة <code>seek_in</code> أعلاه هي 2، وتُستدعى دالة C المسماة <code>caml_ml_seek_in</code> بوسيطين. وعلى المنوال نفسه،</p>
<pre><code class="language-text">    external seek_in_pair: in_channel * int -&gt; unit = &quot;caml_ml_seek_in_pair&quot;
</code></pre>
<p>رتبتها 1، وتتلقّى دالة C المسماة <code>caml_ml_seek_in_pair</code> وسيطًا واحدًا (هو زوج من قيم OCaml).</p>
<p>لا تُبسَّط اختصارات الأنواع عند تحديد رتبة العملية الأوّلية. فمثلًا،</p>
<pre><code class="language-text">        type int_endo = int -&gt; int
        external f : int_endo -&gt; int_endo = &quot;f&quot;
        external g : (int -&gt; int) -&gt; (int -&gt; int) = &quot;f&quot;
</code></pre>
<p>رتبة <code>f</code> هي 1، أما رتبة <code>g</code> فهي 2. وهذا يتيح للعملية الأوّلية أن تُعيد قيمة دالية (كما في مثال <code>f</code> أعلاه): يكفي أن تتذكّر تسمية نوع الإرجاع الدالي في اختصار نوع.</p>
<p>تقبل اللغة تعريفات خارجية تحمل سلسلة أو سلسلتين إضافيتين من الأعلام إلى جانب اسم دالة C. وهذه الأعلام محجوزة لتنفيذ المكتبة القياسية.</p>
<h3 id="2312-implementing-primitives-تنفيذ-العمليات-الأولية"><bdi>23.1.2 Implementing primitives </bdi>(تنفيذ العمليات الأوّلية)</h3>
<p>العمليات الأوّلية التي يكتبها المستخدم ورتبتها <em>n</em> ≤ 5 تُنفَّذ بدوال C تأخذ <em>n</em> وسيطًا من النوع <code>value</code> وتُعيد نتيجة من النوع <code>value</code>. والنوع <code>value</code> هو نوع تمثيلات قيم OCaml. وهو يرمّز كائنات من أنواع أساسية عدة (الأعداد الصحيحة، وأعداد الفاصلة العائمة، والسلاسل، …) فضلًا عن بنى بيانات OCaml. وسيُوصف النوع <code>value</code> وما يرتبط به من دوال تحويل ووحدات ماكرو بالتفصيل أدناه. فمثلًا، هذا هو تعريف دالة C التي تنفّذ العملية الأوّلية <code>In_channel.input</code>، وهي تأخذ 4 وسائط:</p>
<pre><code class="language-text">CAMLprim value input(value channel, value buffer, value offset, value length)
{
  ...
}
</code></pre>
<p>عندما تُطبَّق الدالة الأوّلية في برنامج OCaml، تُستدعى دالة C بقيم التعابير التي طُبِّقت عليها العملية الأوّلية كوسائط. وتُعاد القيمة التي تُرجعها الدالة إلى برنامج OCaml كنتيجة لتطبيق الدالة.</p>
<p>أما العمليات الأوّلية التي يكتبها المستخدم ورتبتها أكبر من 5 فينبغي تنفيذها بدالتَي C. الدالة الأولى، التي تُستعمل مع مترجم الشيفرة البايتية <code>ocamlc</code>، تتلقّى وسيطين: مؤشرًا إلى مصفوفة من قيم OCaml (قيم الوسائط)، وعددًا صحيحًا هو عدد الوسائط المقدَّمة. والدالة الأخرى، التي تُستعمل مع مترجم الشيفرة الأصلية <code>ocamlopt</code>، تأخذ وسائطها مباشرة. فمثلًا، هاتان هما دالتا C الخاصتان بالعملية الأوّلية <code>Nat.add_nat</code> ذات الوسائط السبعة:</p>
<pre><code class="language-text">CAMLprim value add_nat_native(value nat1, value ofs1, value len1,
                              value nat2, value ofs2, value len2,
                              value carry_in)
{
  ...
}
CAMLprim value add_nat_bytecode(value * argv, int argn)
{
  return add_nat_native(argv[0], argv[1], argv[2], argv[3],
                        argv[4], argv[5], argv[6]);
}
</code></pre>
<p>ويجب إعطاء اسمَي دالتَي C في تعريف العملية الأوّلية كما يلي:</p>
<pre><code class="language-text">        external name : type =
                 bytecode-C-function-name native-code-C-function-name
</code></pre>
<p>فمثلًا، في حالة <code>add_nat</code>، يكون التعريف كالتالي:</p>
<pre><code class="language-text">        external add_nat: nat -&gt; int -&gt; int -&gt; nat -&gt; int -&gt; int -&gt; int -&gt; int
                        = &quot;add_nat_bytecode&quot; &quot;add_nat_native&quot;
</code></pre>
<p>تنفيذ عملية أوّلية يكتبها المستخدم هو في الحقيقة مهمتان منفصلتان: فمن جهة، فكّ ترميز الوسائط لاستخراج قيم C من قيم OCaml المعطاة، وترميز قيمة الإرجاع على هيئة قيمة OCaml؛ ومن جهة أخرى، حساب النتيجة فعليًا انطلاقًا من الوسائط. وفيما عدا العمليات الأوّلية البسيطة جدًا، يُستحسن غالبًا أن تكون هناك دالتا C متمايزتان للقيام بهاتين المهمتين. فالدالة الأولى تنفّذ العملية الأوّلية فعليًا، فتأخذ قيم C أصلية وسائطَ وتُعيد قيمة C أصلية. والدالة الثانية، التي تُسمّى غالبًا «شيفرة الوصلة»، هي غلاف بسيط حول الدالة الأولى يحوّل وسائطها من قيم OCaml إلى قيم C، ويستدعي الدالة الأولى، ويحوّل قيمة C المُعادة إلى قيمة OCaml. فمثلًا، هذه هي شيفرة الوصلة الخاصة بالعملية الأوّلية <code>Int64.float_of_bits</code>:</p>
<pre><code class="language-text">CAMLprim value caml_int64_float_of_bits(value vi)
{
  return caml_copy_double(caml_int64_float_of_bits_unboxed(Int64_val(vi)));
}
</code></pre>
<p>(هنا <code>caml_copy_double</code> و<code>Int64_val</code> دوال تحويل ووحدات ماكرو خاصة بالنوع <code>value</code>، وستُوصف لاحقًا. أما الوحدة الماكرو <code>CAMLprim</code> فتتوسّع إلى توجيهات المترجم اللازمة لضمان تصدير الدالة وإمكانية الوصول إليها من OCaml.) والعمل الشاق تؤدّيه الدالة <code>caml_int64_float_of_bits_unboxed</code>، المعرَّفة كما يلي:</p>
<pre><code class="language-text">double caml_int64_float_of_bits_unboxed(int64_t i)
{
  ...
}
</code></pre>
<p>ولكتابة شيفرة C تتعامل مع قيم OCaml، تُوفَّر ملفات التضمين التالية:</p>
<table>
<thead>
<tr>
<th><strong>ملف التضمين</strong></th>
<th><strong>ما يوفّره</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>&lt;caml/mlvalues.h&gt;</code></td>
<td>تعريف النوع <code>value</code> ووحدات الماكرو الخاصة بالتحويل</td>
</tr>
<tr>
<td><code>&lt;caml/alloc.h&gt;</code></td>
<td>دوال التخصيص (لإنشاء كائنات OCaml بنيوية)</td>
</tr>
<tr>
<td><code>&lt;caml/memory.h&gt;</code></td>
<td>دوال ووحدات ماكرو متفرّقة متعلقة بالذاكرة (لواجهة جامع القمامة، والتعديل في المكان للبنى، وما إلى ذلك).</td>
</tr>
<tr>
<td><code>&lt;caml/fail.h&gt;</code></td>
<td>دوال إطلاق الاستثناءات (انظر القسم 23.4.5)</td>
</tr>
<tr>
<td><code>&lt;caml/callback.h&gt;</code></td>
<td>النداء العكسي من C إلى OCaml (انظر القسم 23.7).</td>
</tr>
<tr>
<td><code>&lt;caml/custom.h&gt;</code></td>
<td>عمليات على الكتل المخصّصة (انظر القسم 23.9).</td>
</tr>
<tr>
<td><code>&lt;caml/intext.h&gt;</code></td>
<td>عمليات لكتابة دوال تسلسل وإلغاء تسلسل يكتبها المستخدم للكتل المخصّصة (انظر القسم 23.9).</td>
</tr>
<tr>
<td><code>&lt;caml/threads.h&gt;</code></td>
<td>عمليات للربط البيني في وجود خيوط متعددة (انظر القسم 23.12).</td>
</tr>
</tbody>
</table>
<p>تقع هذه الملفات في الدليل الفرعي <code>caml/</code> من دليل المكتبة القياسية لـ OCaml، وهو الدليل الذي يرجعه الأمر <code>ocamlc -where</code> (وهو عادةً <code>/usr/local/lib/ocaml</code> أو <code>/usr/lib/ocaml</code>).</p>
<h3 id="2313-statically-linking-c-code-with-ocaml-code-الربط-الساكن-لشيفرة-c-بشيفرة-ocaml"><bdi>23.1.3 Statically linking C code with OCaml code </bdi>(الربط الساكن لشيفرة C بشيفرة OCaml)</h3>
<p>يتألف نظام تشغيل OCaml من ثلاثة أجزاء رئيسية: مفسّر الشيفرة البايتية، ومدير الذاكرة، ومجموعة دوال C تنفّذ العمليات الأوّلية. وقد وُضعت بعض تعليمات الشيفرة البايتية لاستدعاء دوال C هذه، وتُشار إليها بإزاحتها في جدول الدوال (جدول العمليات الأوّلية).</p>
<p>في النمط الافتراضي، يولّد رابط OCaml شيفرة بايتية لنظام التشغيل القياسي، مع مجموعة قياسية من العمليات الأوّلية. وأي إشارة إلى عملية أوّلية ليست في هذه المجموعة القياسية تؤدي إلى الخطأ «عملية C أوّلية غير متاحة». (إلا إذا كان التحميل الدينامي لمكتبات C مدعومًا – انظر القسم 23.1.4 أدناه.)</p>
<p>في نمط «نظام التشغيل المخصّص»، يمسح رابط OCaml ملفات الكائنات ويحدّد مجموعة العمليات الأوّلية المطلوبة. ثم يبني نظام تشغيل مناسبًا باستدعاء رابط الشيفرة الأصلية بـ:</p>
<ul>
<li>
<p>جدول العمليات الأوّلية المطلوبة؛</p>
</li>
<li>
<p>مكتبة توفّر مفسّر الشيفرة البايتية ومدير الذاكرة والعمليات الأوّلية القياسية؛</p>
</li>
<li>
<p>مكتبات وملفات شيفرة كائنات (ملفات <code>.o</code>) مذكورة على سطر أوامر رابط OCaml، وتوفّر تنفيذات لعمليات المستخدم الأوّلية.</p>
</li>
</ul>
<p>فتبني هذه الخطوات نظام تشغيل يحوي العمليات الأوّلية المطلوبة. ويولّد رابط OCaml شيفرة بايتية لهذا النظام المخصّص. وتُلحق الشيفرة البايتية بنهاية نظام التشغيل المخصّص، بحيث تُنفَّذ تلقائيًا عند تشغيل ملف الخَرْج (نظام التشغيل المخصّص + الشيفرة البايتية).</p>
<p>وللربط في نمط «نظام التشغيل المخصّص»، نفّذ الأمر <code>ocamlc</code> مع:</p>
<ul>
<li>
<p>الخيار <code>-custom</code>؛</p>
</li>
<li>
<p>أسماء ملفات كائنات OCaml المطلوبة (ملفات <code>.cmo</code> و<code>.cma</code>)؛</p>
</li>
<li>
<p>أسماء ملفات كائنات C والمكتبات (ملفات <code>.o</code> و<code>.a</code>) التي تنفّذ العمليات الأوّلية المطلوبة. وفي Unix وWindows، يمكن أيضًا تحديد مكتبة باسم <code>lib</code><em>name</em><code>.a</code> (أو <code>.lib</code> على التوالي) تقع في أحد أدلة المكتبة القياسية، وذلك بصيغة <code>-cclib -l</code><em>name</em>.</p>
</li>
</ul>
<p>وإذا كنت تستعمل مترجم الشيفرة الأصلية <code>ocamlopt</code>، فلا حاجة إلى العلم <code>-custom</code>، لأن طور الربط الأخير في <code>ocamlopt</code> يبني دائمًا ملفًا تنفيذيًا مستقلًا. ولبناء ملف تنفيذي مختلط بين OCaml وC، نفّذ الأمر <code>ocamlopt</code> مع:</p>
<ul>
<li>
<p>أسماء ملفات كائنات OCaml الأصلية المطلوبة (ملفات <code>.cmx</code> و<code>.cmxa</code>)؛</p>
</li>
<li>
<p>أسماء ملفات كائنات C والمكتبات (ملفات <code>.o</code> و<code>.a</code> و<code>.so</code> أو <code>.dll</code>) التي تنفّذ العمليات الأوّلية المطلوبة.</p>
</li>
</ul>
<p>وابتداءً من Objective Caml 3.00، أصبح من الممكن تسجيل خيار <code>-custom</code> فضلًا عن أسماء مكتبات C في ملف مكتبة OCaml من النوع <code>.cma</code> أو <code>.cmxa</code>. فمثلًا، اعتبر مكتبة OCaml اسمها <code>mylib.cma</code>، بُنيت من ملفَّي كائنات OCaml هما <code>a.cmo</code> و<code>b.cmo</code>، وهما يشيران إلى شيفرة C في <code>libmylib.a</code>. فإذا بُنيت المكتبة كما يلي:</p>
<pre><code class="language-text">        ocamlc -a -o mylib.cma -custom a.cmo b.cmo -cclib -lmylib
</code></pre>
<p>أمكن لمستعملي المكتبة أن يربطوا ببساطة مع <code>mylib.cma</code>:</p>
<pre><code class="language-text">        ocamlc -o myprog mylib.cma ...
</code></pre>
<p>فيضيف النظام تلقائيًا الخيارين <code>-custom</code> و<code>-cclib -lmylib</code>، محقّقًا الأثر نفسه الذي يحقّقه</p>
<pre><code class="language-text">        ocamlc -o myprog -custom a.cmo b.cmo ... -cclib -lmylib
</code></pre>
<p>والبديل هو بالطبع بناء المكتبة دون خيارات إضافية:</p>
<pre><code class="language-text">        ocamlc -a -o mylib.cma a.cmo b.cmo
</code></pre>
<p>ثم مطالبة المستعملين بتقديم الخيارين <code>-custom</code> و<code>-cclib -lmylib</code> بأنفسهم عند الربط:</p>
<pre><code class="language-text">        ocamlc -o myprog -custom mylib.cma ... -cclib -lmylib
</code></pre>
<p>غير أن البديل الأول أيسر على المستعملين النهائيين للمكتبة.</p>
<h3 id="2314-dynamically-linking-c-code-with-ocaml-code-الربط-الدينامي-لشيفرة-c-بشيفرة-ocaml"><bdi>23.1.4 Dynamically linking C code with OCaml code </bdi>(الربط الدينامي لشيفرة C بشيفرة OCaml)</h3>
<p>ابتداءً من Objective Caml 3.03، تُوفَّر بدائل للربط الساكن لشيفرة C باستعمال الخيار <code>-custom</code>. في هذا النمط، يولّد رابط OCaml ملفًا تنفيذيًا من الشيفرة البايتية الخالصة (دون نظام تشغيل مخصّص مضمَّن فيه) يسجّل ببساطة أسماء المكتبات المحمّلة ديناميًا التي تحوي شيفرة C. ثم يحمّل نظام تشغيل OCaml القياسي <code>ocamlrun</code> هذه المكتبات ديناميًا، ويحلّ الإشارات إلى العمليات الأوّلية المطلوبة، قبل تنفيذ الشيفرة البايتية.</p>
<p>هذه الإمكانية متاحة حاليًا على جميع المنصّات التي يدعمها OCaml باستثناء Cygwin 64 bits.</p>
<p>ولربط شيفرة C بشيفرة OCaml ديناميًا، يجب أولًا ترجمة شيفرة C إلى مكتبة مشتركة (في Unix) أو DLL (في Windows). ويشمل ذلك 1- ترجمة ملفات C بأعلام مترجم C المناسبة لإنتاج شيفرة مستقلة عن الموضع (عندما يتطلب نظام التشغيل ذلك)، و2- بناء مكتبة مشتركة من ملفات الكائنات الناتجة. ويجب تثبيت ملف المكتبة المشتركة أو DLL الناتج في موضع يستطيع <code>ocamlrun</code> أن يجده لاحقًا عند بدء تشغيل البرنامج (انظر القسم 15.3). وأخيرًا (الخطوة 3)، نفّذ الأمر <code>ocamlc</code> مع</p>
<ul>
<li>
<p>أسماء ملفات كائنات OCaml المطلوبة (ملفات <code>.cmo</code> و<code>.cma</code>)؛</p>
</li>
<li>
<p>أسماء مكتبات C المشتركة (ملفات <code>.so</code> أو <code>.dll</code>) التي تنفّذ العمليات الأوّلية المطلوبة. وفي Unix وWindows، يمكن أيضًا تحديد مكتبة باسم <code>dll</code><em>name</em><code>.so</code> (أو <code>.dll</code> على التوالي) تقع في أحد أدلة المكتبة القياسية، وذلك بصيغة <code>-dllib -l</code><em>name</em>.</p>
</li>
</ul>
<p>و<em>لا</em> تضبط العلم <code>-custom</code>، وإلا عدت إلى الربط الساكن كما وُصف في القسم 23.1.3. والأداة <code>ocamlmklib</code> (انظر القسم 23.14) تؤتمت الخطوتين 2 و3.</p>
<p>وكما في حالة الربط الساكن، من الممكن (ويُستحسن) تسجيل أسماء مكتبات C في أرشيف مكتبة OCaml من النوع <code>.cma</code>. اعتبر مرة أخرى مكتبة OCaml اسمها <code>mylib.cma</code>، بُنيت من ملفَّي كائنات OCaml هما <code>a.cmo</code> و<code>b.cmo</code>، وهما يشيران إلى شيفرة C في <code>dllmylib.so</code>. فإذا بُنيت المكتبة كما يلي:</p>
<pre><code class="language-text">        ocamlc -a -o mylib.cma a.cmo b.cmo -dllib -lmylib
</code></pre>
<p>أمكن لمستعملي المكتبة أن يربطوا ببساطة مع <code>mylib.cma</code>:</p>
<pre><code class="language-text">        ocamlc -o myprog mylib.cma ...
</code></pre>
<p>فيضيف النظام تلقائيًا الخيار <code>-dllib -lmylib</code>، محقّقًا الأثر نفسه الذي يحقّقه</p>
<pre><code class="language-text">        ocamlc -o myprog a.cmo b.cmo ... -dllib -lmylib
</code></pre>
<p>وبهذه الآلية، لا يحتاج مستعملو المكتبة <code>mylib.cma</code> إلى معرفة أنها تشير إلى شيفرة C، ولا إلى معرفة ما إذا كانت شيفرة C هذه يجب أن تُربط ساكنًا (باستعمال <code>-custom</code>) أو ديناميًا.</p>
<h3 id="2315-choosing-between-static-linking-and-dynamic-linking-الاختيار-بين-الربط-الساكن-والربط-الدينامي"><bdi>23.1.5 Choosing between static linking and dynamic linking </bdi>(الاختيار بين الربط الساكن والربط الدينامي)</h3>
<p>بعد وصف طريقتين مختلفتين لربط شيفرة C بشيفرة OCaml، نستعرض الآن محاسن كل منهما ومساوئها، لمساعدة مطوّري مكتبات OCaml/C المختلطة على الاختيار.</p>
<p>الميزة الأساسية للربط الدينامي هي أنه يحافظ على استقلال الملفات التنفيذية للشيفرة البايتية عن المنصّة. أي إن الملف التنفيذي للشيفرة البايتية لا يحوي شيفرة آلة، ويمكن لذلك أن يُترجم على المنصّة <em>A</em> ويُنفَّذ على منصّات أخرى <em>B</em> و<em>C</em> و…، ما دامت المكتبات المشتركة المطلوبة متاحة على جميع هذه المنصّات. في المقابل، فإن الملفات التنفيذية التي يولّدها <code>ocamlc -custom</code> لا تعمل إلا على المنصّة التي أُنشئت عليها، لأنها تحمل نظام تشغيل مخصّصًا مفصّلًا لتلك المنصّة. وفضلًا عن ذلك، ينتج عن الربط الدينامي ملفات تنفيذية أصغر.</p>
<p>وثمة ميزة أخرى للربط الدينامي، هي أن المستعملين النهائيين للمكتبة لا يحتاجون إلى مترجم C ولا إلى رابط C ولا إلى مكتبات تشغيل C مثبَّتة على أجهزتهم. وهذا ليس أمرًا ذا بال في Unix وCygwin، لكن كثيرًا من مستعملي Windows يتحرّجون من تثبيت Microsoft Visual C لمجرد القدرة على تنفيذ <code>ocamlc -custom</code>.</p>
<p>وللربط الدينامي مساوئ اثنان. الأول أن الملف التنفيذي الناتج ليس مستقلًا: فهو يحتاج إلى المكتبات المشتركة، وإلى <code>ocamlrun</code>، مثبَّتين على الجهاز الذي ينفّذ الشيفرة. فإن أردت توزيع ملف تنفيذي مستقل، فالأفضل ربطه ساكنًا باستعمال <code>ocamlc -custom -ccopt -static</code> أو <code>ocamlopt -ccopt -static</code>. كما يثير الربط الدينامي مشكلة «جحيم DLL»: إذ يجب الحرص على أن تُوجد النسخ الصحيحة من المكتبات المشتركة عند بدء التشغيل.</p>
<p>والعيب الثاني للربط الدينامي أنه يعقّد بناء المكتبة. فأعلام مترجم C ورابطه اللازمة للترجمة إلى شيفرة مستقلة عن الموضع ولبناء مكتبة مشتركة تتفاوت تفاوتًا كبيرًا بين أنظمة Unix المختلفة. كذلك، الربط الدينامي غير مدعوم على جميع أنظمة Unix، ما يستلزم حالة ارتداد إلى الربط الساكن في ملف Makefile الخاص بالمكتبة. ويحاول الأمر <code>ocamlmklib</code> (انظر القسم 23.14) إخفاء بعض هذه التبعيات النظامية.</p>
<p>وخلاصة القول: يُوصى بشدة بالربط الدينامي في المنفذ الأصلي إلى Windows، لأنه لا يطرح مشكلات قابلية نقل وهو أيسر بكثير على المستعملين النهائيين. أما في Unix، فينبغي النظر في الربط الدينامي للمكتبات الناضجة كثيرة الاستعمال، لأنه يعزّز استقلال الملفات التنفيذية للشيفرة البايتية عن المنصّة. أما المكتبات الجديدة أو قليلة الاستعمال، فالربط الساكن أبسط بكثير في إعداده على نحو قابل للنقل.</p>
<h3 id="2316-building-standalone-custom-runtime-systems-بناء-أنظمة-تشغيل-مخصصة-مستقلة"><bdi>23.1.6 Building standalone custom runtime systems </bdi>(بناء أنظمة تشغيل مخصّصة مستقلة)</h3>
<p>يُزعج أحيانًا بناء نظام تشغيل مخصّص في كل مرة تُربط فيها شيفرة OCaml بمكتبات C، كما يفعل <code>ocamlc -custom</code>. فأولًا، بناء نظام التشغيل بطيء على بعض الأنظمة (التي تكون فيها الروابط سيئة أو أنظمة الملفات البعيدة بطيئة)؛ وثانيًا، يُفقد استقلال ملفات الشيفرة البايتية عن المنصّة، ما يفرض تنفيذ ربط واحد بـ <code>ocamlc -custom</code> لكل منصّة معنيّة.</p>
<p>والبديل عن <code>ocamlc -custom</code> هو بناء نظام تشغيل مخصّص يدمج مكتبات C المطلوبة على نحو منفصل، ثم توليد ملفات تنفيذية «خالصة» من الشيفرة البايتية (لا تحوي نظام تشغيلها الخاص) يمكنها العمل على نظام التشغيل المخصّص هذا. ويتحقّق ذلك بالعلمين <code>-make-runtime</code> و<code>-use-runtime</code> في <code>ocamlc</code>. فمثلًا، لبناء نظام تشغيل مخصّص يدمج الأجزاء المكتوبة بلغة C من مكتبتَي «Unix» و«Threads»، نفّذ:</p>
<pre><code class="language-text">        ocamlc -make-runtime -o /home/me/ocamlunixrun unix.cma threads.cma
</code></pre>
<p>ولتوليد ملف تنفيذي من الشيفرة البايتية يعمل على نظام التشغيل هذا، نفّذ:</p>
<pre><code class="language-text">        ocamlc -use-runtime /home/me/ocamlunixrun -o myprog \\
                unix.cma threads.cma your .cmo and .cma files
</code></pre>
<p>وبعد ذلك يمكن تشغيل الملف التنفيذي <code>myprog</code> كالمعتاد: <code>myprog</code> <em>args</em> أو <code>/home/me/ocamlunixrun myprog</code> <em>args</em>.</p>
<p>لاحظ أنه يجب تقديم مكتبتَي الشيفرة البايتية <code>unix.cma</code> و<code>threads.cma</code> مرتين: عند بناء نظام التشغيل (حتى يعرف <code>ocamlc</code> العمليات الأوّلية المكتوبة بلغة C المطلوبة) وأيضًا عند بناء الملف التنفيذي من الشيفرة البايتية (حتى تُربط الشيفرة البايتية من <code>unix.cma</code> و<code>threads.cma</code> بالفعل).</p>
<h2 id="232-the-value-type-نوع-القيمة"><bdi>23.2 The value type </bdi>(نوع القيمة)</h2>
<p>تُمثَّل جميع كائنات OCaml بالنوع <code>value</code> في C، المعرَّف في ملف التضمين <code>&lt;caml/mlvalues.h&gt;</code>، مع وحدات ماكرو للتعامل مع قيم ذلك النوع. وكائن النوع <code>value</code> هو إمّا:</p>
<ul>
<li>
<p>عدد صحيح غير مُعلَّب؛</p>
</li>
<li>
<p>أو مؤشر إلى كتلة داخل الكومة، مخصَّصة بإحدى دوال <code>caml_alloc_*</code> الموصوفة في القسم 23.4.4.</p>
</li>
</ul>
<h3 id="2321-integer-values-قيم-الأعداد-الصحيحة"><bdi>23.2.1 Integer values </bdi>(قيم الأعداد الصحيحة)</h3>
<p>تشفّر قيم الأعداد الصحيحة أعدادًا صحيحة موقَّعة من 63 بتًا (ومن 31 بتًا على المعماريات ذات 32 بتًا). وهي غير معلَّبة (غير مخصَّصة).</p>
<h3 id="2322-blocks-الكتل"><bdi>23.2.2 Blocks </bdi>(الكتل)</h3>
<p>تُجمَع كتل الكومة ضمن القمامة، ولذلك تخضع لقيود بنيوية صارمة. وكل كتلة تحوي ترويسة تحوي حجم الكتلة (بكلمات) ووسم الكتلة. والوسم يحكم كيفية بناء محتويات الكتل. فالوسم الأصغر من <code>No_scan_tag</code> يدلّ على كتلة بنيوية تحوي قيمًا سليمة البنية، ويجتازها جامع القمامة تكراريًا. والوسم الأكبر من <code>No_scan_tag</code> أو المساوي له يدلّ على كتلة خام لا يمسح جامع القمامة محتوياتها. ولمصلحة العمليات الأوّلية المتعدّدة الأشكال على نحو مخصّص، مثل المساواة والإدخال والإخراج البنيوي، تُصنَّف الكتل البنيوية والخام أيضًا بحسب وسومها كما يلي:</p>
<table>
<thead>
<tr>
<th><strong>الوسم</strong></th>
<th><strong>محتويات الكتلة</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>من 0 إلى <code>No_scan_tag</code>−1</td>
<td>كتلة بنيوية (مصفوفة من كائنات OCaml). وكل حقل فيها قيمة من النوع <code>value</code>.</td>
</tr>
<tr>
<td><code>Closure_tag</code></td>
<td>إغلاق يمثّل قيمة دالية. الكلمة الأولى مؤشر إلى قطعة شيفرة، والكلمات الباقية قيم من النوع <code>value</code> تحوي البيئة.</td>
</tr>
<tr>
<td><code>String_tag</code></td>
<td>سلسلة محارف أو متتالية بايتية.</td>
</tr>
<tr>
<td><code>Double_tag</code></td>
<td>عدد ذو فاصلة عائمة بدقة مضاعفة.</td>
</tr>
<tr>
<td><code>Double_array_tag</code></td>
<td>مصفوفة أو سجل من أعداد ذات فاصلة عائمة بدقة مضاعفة.</td>
</tr>
<tr>
<td><code>Abstract_tag</code></td>
<td>كتلة تمثّل نوع بيانات مجرّدًا.</td>
</tr>
<tr>
<td><code>Custom_tag</code></td>
<td>كتلة تمثّل نوع بيانات مجرّدًا مع دوال إنهاء ومقارنة وتجزئة وتسلسل وإلغاء تسلسل يكتبها المستخدم.</td>
</tr>
</tbody>
</table>
<h3 id="2323-pointers-outside-the-heap-المؤشرات-خارج-الكومة"><bdi>23.2.3 Pointers outside the heap </bdi>(المؤشرات خارج الكومة)</h3>
<p>في النسخ الأقدم من OCaml، كان من الممكن استعمال مؤشرات موافقة للكلمات إلى عناوين خارج الكومة بوصفها قيم OCaml، بمجرد تحويل المؤشر إلى النوع <code>value</code>. وهذا الاستعمال لم يبق مدعومًا منذ OCaml 5.0.</p>
<p>والطريقة الصحيحة للتعامل مع مؤشرات إلى كتل خارج الكومة من OCaml هي تخزين هذه المؤشرات في كتل OCaml ذات وسم <code>Abstract_tag</code> أو <code>Custom_tag</code>، ثم استعمال الكتل بوصفها قيم OCaml.</p>
<p>وفيما يلي مثال على تغليف مؤشرات خارج الكومة من النوع <code>ty *</code> في C داخل كتل ذات وسم <code>Abstract_tag</code>. ويعطي القسم 23.6 مثالًا أكمل يستعمل كتلًا ذات وسم <code>Custom_tag</code>.</p>
<pre><code class="language-text">/* Create an OCaml value encapsulating the pointer p */
static value val_of_typtr(ty * p)
{
  value v = caml_alloc(1, Abstract_tag);
  *((ty **) Data_abstract_val(v)) = p;
  return v;
}

/* Extract the pointer encapsulated in the given OCaml value */
static ty * typtr_of_val(value v)
{
  return *((ty **) Data_abstract_val(v));
}
</code></pre>
<p>وبديلًا من ذلك، يمكن معاملة المؤشرات خارج الكومة كأعداد صحيحة «أصلية»، أي أعداد صحيحة مُعلَّبة من 32 بتًا على منصّة 32 بتًا ومن 64 بتًا على منصّة 64 بتًا.</p>
<pre><code class="language-text">/* Create an OCaml value encapsulating the pointer p */
static value val_of_typtr(ty * p)
{
  return caml_copy_nativeint((intnat) p);
}

/* Extract the pointer encapsulated in the given OCaml value */
static ty * typtr_of_val(value v)
{
  return (ty *) Nativeint_val(v);
}
</code></pre>
<p>أما المؤشرات المحاذاة لمضاعفات 2 على الأقل (أي التي يُضمن أن بتّها الأدنى صفر)، فلدينا لها تمثيل صالح آخر بوصفها عددًا صحيحًا موسومًا في OCaml.</p>
<pre><code class="language-text">/* Create an OCaml value encapsulating the pointer p */
static value val_of_typtr(ty * p)
{
  assert (((uintptr_t) p &amp; 1) == 0);  /* check correct alignment */
  return (value) p | 1;
}

/* Extract the pointer encapsulated in the given OCaml value */
static ty * typtr_of_val(value v)
{
  return (ty *) (v &amp; ~1);
}
</code></pre>
<h2 id="233-representation-of-ocaml-data-types-تمثيل-أنواع-بيانات-ocaml"><bdi>23.3 Representation of OCaml data types </bdi>(تمثيل أنواع بيانات OCaml)</h2>
<p>يصف هذا القسم كيف ترمَّز أنواع بيانات OCaml في النوع <code>value</code>.</p>
<h3 id="2331-atomic-types-الأنواع-الذرية"><bdi>23.3.1 Atomic types </bdi>(الأنواع الذرّية)</h3>
<table>
<thead>
<tr>
<th><strong>نوع OCaml</strong></th>
<th><strong>الترميز</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>int</code></td>
<td>قيم أعداد صحيحة غير معلَّبة.</td>
</tr>
<tr>
<td><code>char</code></td>
<td>قيم أعداد صحيحة غير معلَّبة (رمز ASCII).</td>
</tr>
<tr>
<td><code>float</code></td>
<td>كتل ذات وسم <code>Double_tag</code>.</td>
</tr>
<tr>
<td><code>bytes</code></td>
<td>كتل ذات وسم <code>String_tag</code>.</td>
</tr>
<tr>
<td><code>string</code></td>
<td>كتل ذات وسم <code>String_tag</code>.</td>
</tr>
<tr>
<td><code>int32</code></td>
<td>كتل ذات وسم <code>Custom_tag</code>.</td>
</tr>
<tr>
<td><code>int64</code></td>
<td>كتل ذات وسم <code>Custom_tag</code>.</td>
</tr>
<tr>
<td><code>nativeint</code></td>
<td>كتل ذات وسم <code>Custom_tag</code>.</td>
</tr>
</tbody>
</table>
<h3 id="2332-tuples-and-records-الصفوف-والسجلات"><bdi>23.3.2 Tuples and records </bdi>(الصفوف والسجلات)</h3>
<p>تُمثَّل الصفوف بمؤشرات إلى كتل ذات وسم 0.</p>
<p>وتُمثَّل السجلات أيضًا بكتل موسومة بالوسم صفر. وترتيب الوسوم في تعريف نوع السجل هو الذي يحدّد تخطيط حقول السجل: فالقيمة المرتبطة بالوسم المعرَّف أولًا تُخزَّن في الحقل 0 من الكتلة، والقيمة المرتبطة بالوسم الثاني تذهب إلى الحقل 1، وهكذا.</p>
<p>وكتحسين، تُمثَّل السجلات التي تكون جميع حقولها من النوع الساكن <code>float</code> كمصفوفات من أعداد ذات فاصلة عائمة، بوسم <code>Double_array_tag</code>. (انظر القسم التالي عن المصفوفات.)</p>
<p>وكتحسين آخر، تُمثَّل أنواع السجلات القابلة لإزالة التعلّب تمثيلًا خاصًا؛ وأنواع السجلات القابلة لإزالة التعلّب هي أنواع السجلات غير القابلة للتغيير التي لها حقل واحد فقط. ويُمثَّل النوع القابل لإزالة التعلّب بإحدى طريقتين: مُعلَّبًا أو غير مُعلَّب. أما أنواع السجلات المُعلَّبة فتُمثَّل كما وُصف أعلاه (بكتلة ذات وسم 0 أو <code>Double_array_tag</code>). وأما نوع السجل غير المُعلَّب فيُمثَّل مباشرة بقيمة حقله (أي لا توجد كتلة تمثّل السجل نفسه).</p>
<p>ويُختار التمثيل وفق ما يلي، بترتيب أولوية تنازلي:</p>
<ul>
<li>
<p>سمة (<code>[@@boxed]</code> أو <code>[@@unboxed]</code>) على تعريف النوع.</p>
</li>
<li>
<p>خيار مترجم (<code>-unboxed-types</code> أو <code>-no-unboxed-types</code>).</p>
</li>
<li>
<p>التمثيل الافتراضي. وفي النسخة الحالية من OCaml، الافتراضي هو التمثيل المُعلَّب.</p>
</li>
</ul>
<h3 id="2333-arrays-المصفوفات"><bdi>23.3.3 Arrays </bdi>(المصفوفات)</h3>
<p>تُمثَّل مصفوفات الأعداد الصحيحة والمؤشرات مثل الصفوف والسجلات، أي كمؤشرات إلى كتل موسومة بالوسم 0. ويُوصل إليها بوحدة الماكرو <code>Field</code> للقراءة وبالدالة <code>caml_modify</code> للكتابة.</p>
<p>وقيم النوع <code>floatarray</code> (كما تتعامل معها الوحدة <code>Float.Array</code>)، فضلًا عن السجلات التي لا يحوي تعريفها إلا حقولًا من نوع <code>float</code>، تستعمل تمثيلًا غير معلَّب كفؤًا: كتلًا ذات وسم <code>Double_array_tag</code> تتألف محتوياتها من قيم مضاعفة خامة ليست بحد ذاتها قيم OCaml صالحة. وينبغي الوصول إليها باستعمال وحدتَي الماكرو <code>Double_flat_field</code> و<code>Store_double_flat_field</code>.</p>
<p>وأخيرًا، قد تستعمل مصفوفات النوع <code>float array</code> التمثيل المُعلَّب أو غير المُعلَّب بحسب إعداد المترجم. وهي تستعمل حاليًا التمثيل غير المُعلَّب افتراضيًا، لكن يمكن جعلها تستعمل التمثيل المُعلَّب بتمرير العلم <code>--disable-flat-float-array</code> إلى سكربت «configure». وينبغي الوصول إليها باستعمال وحدتَي الماكرو <code>Double_array_field</code> و<code>Store_double_array_field</code>، وهما تعملان على نحو صحيح في النمطين كليهما.</p>
<h3 id="2334-concrete-data-types-أنواع-البيانات-الملموسة"><bdi>23.3.4 Concrete data types </bdi>(أنواع البيانات الملموسة)</h3>
<p>تُمثَّل الحدود المبنيّة إمّا بأعداد صحيحة غير معلَّبة (للبواني الثابتة) وإمّا بكتل يشفّر وسمها الباني (للبواني غير الثابتة). وتُرقَّم البواني الثابتة والبواني غير الثابتة لنوع ملموس معيّن ترقيمًا منفصلًا يبدأ من 0، بحسب ترتيب ظهورها في تعريف النوع الملموس. ويُمثَّل الباني الثابت بعدد صحيح غير معلَّب يساوي رقم بانيه. ويُمثَّل الباني غير الثابت المعرَّف بـ <em>n</em> وسيطًا بكتلة حجمها <em>n</em>، موسومة برقم الباني؛ وتحوي الحقول <em>n</em> وسائطه. مثال:</p>
<table>
<thead>
<tr>
<th><strong>الحد المبنيّ</strong></th>
<th><strong>التمثيل</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>()</code></td>
<td><code>Val_int(0)</code></td>
</tr>
<tr>
<td><code>false</code></td>
<td><code>Val_int(0)</code></td>
</tr>
<tr>
<td><code>true</code></td>
<td><code>Val_int(1)</code></td>
</tr>
<tr>
<td><code>[]</code></td>
<td><code>Val_int(0)</code></td>
</tr>
<tr>
<td><code>h::t</code></td>
<td>كتلة حجمها 2 ووسمها 0؛ الحقل الأول يحوي <code>h</code> والثاني <code>t</code>.</td>
</tr>
</tbody>
</table>
<p>وتسهيلًا، يعرّف الملف <code>&lt;caml/mlvalues.h&gt;</code> وحدات الماكرو <code>Val_unit</code> و<code>Val_false</code> و<code>Val_true</code> و<code>Val_emptylist</code> للإشارة إلى <code>()</code> و<code>false</code> و<code>true</code> و<code>[]</code>.</p>
<p>ويوضّح المثال التالي إسناد الأعداد الصحيحة ووسوم الكتل إلى البواني:</p>
<pre><code class="language-text">type t =
  | A             (* First constant constructor -&gt; integer &quot;Val_int(0)&quot; *)
  | B of string   (* First non-constant constructor -&gt; block with tag 0 *)
  | C             (* Second constant constructor -&gt; integer &quot;Val_int(1)&quot; *)
  | D of bool     (* Second non-constant constructor -&gt; block with tag 1 *)
  | E of t * t    (* Third non-constant constructor -&gt; block with tag 2 *)
</code></pre>
<p>وكتحسين، تُمثَّل أنواع البيانات الملموسة القابلة لإزالة التعلّب تمثيلًا خاصًا؛ ونوع البيانات الملموس يكون قابلًا لإزالة التعلّب إذا كان له بانٍ واحد بعينه، وكان لهذا الباني وسيط واحد بعينه. وتُمثَّل أنواع البيانات الملموسة القابلة لإزالة التعلّب بالطريقتين نفسهما اللتين تُمثَّل بهما أنواع السجلات القابلة لإزالة التعلّب: انظر الوصف في القسم 23.3.2.</p>
<h3 id="2335-objects-الكائنات"><bdi>23.3.5 Objects </bdi>(الكائنات)</h3>
<p>تُمثَّل الكائنات بكتل ذات وسم <code>Object_tag</code>. والحقل الأول من الكتلة يشير إلى صنف الكائن ومجموعة دواله المرتبطة به، وذلك بصيغة لا يمكن استغلالها من C بسهولة. والحقل الثاني يحوي معرّفًا فريدًا للكائن، يُستعمل في المقارنات. أما الحقول الباقية من الكائن فتحوي قيم متغيّرات النسخة الخاصة به. ومن غير الآمن الوصول مباشرة إلى متغيّرات النسخة، لأن نظام الأنواع لا يقدّم أي ضمانة بشأن متغيّرات النسخة التي يحويها كائن.</p>
<p>ويمكن استخراج دالة عمومية من كائن باستعمال دالة C المسماة <code>caml_get_public_method</code> (المعرَّفة في <code>&lt;caml/mlvalues.h&gt;</code>.) وبما أن وسوم الدوال العمومية تُجزَّأ بالطريقة نفسها التي تُجزَّأ بها وسوم المتغيّرات، وبما أن الدوال هي دوال تأخذ الذات وسيطًا أول، فإنك إن أردت تنفيذ استدعاء الدالة <code>foo#bar</code> من جهة C، فينبغي أن تستدعي:</p>
<pre><code class="language-text">  callback(caml_get_public_method(foo, caml_hash_variant(&quot;bar&quot;)), foo);
</code></pre>
<h3 id="2336-polymorphic-variants-المتغيرات-متعددة-الأشكال"><bdi>23.3.6 Polymorphic variants </bdi>(المتغيّرات متعدّدة الأشكال)</h3>
<p>مثل الحدود المبنيّة، تُمثَّل قيم المتغيّرات متعدّدة الأشكال إمّا كأعداد صحيحة (للمتغيّرات متعدّدة الأشكال بلا وسيط)، وإمّا ككتل (للمتغيّرات متعدّدة الأشكال بوسيط). وبخلاف الحدود المبنيّة، لا تُرقَّم بواني المتغيّرات بدءًا من 0، بل تُعرَّف بقيمة تجزئة (عدد صحيح في OCaml) تحسبها دالة C المسماة <code>caml_hash_variant</code> (المعرَّفة في <code>&lt;caml/mlvalues.h&gt;</code>): فقيمة التجزئة لباني متغيّر اسمه مثلًا <code>VConstr</code> هي <code>caml_hash_variant(&quot;VConstr&quot;)</code>.</p>
<p>وتُمثَّل قيمة المتغيّر <code>\`VConstr</code> بـ <code>caml_hash_variant(&quot;VConstr&quot;)</code>. أما قيمة المتغيّر <code>\`VConstr(\`*v*\`)</code> فتُمثَّل بكتلة حجمها 2 ووسمها 0، يحوي حقلها رقم 0 القيمة <code>caml_hash_variant(&quot;VConstr&quot;)</code> ويحوي حقلها رقم 1 القيمة <em>v</em>.</p>
<p>وبخلاف القيم المبنيّة، لا تُسطَّح قيم المتغيّرات متعدّدة الأشكال التي تأخذ عدة وسائط. أي إن <code>\`VConstr(\`*v*\`,\`*w*\`)</code> تُمثَّل بكتلة حجمها 2 يحوي حقلها رقم 1 تمثيل الزوج <code>(</code><em>v</em><code>,</code><em>w</em><code>)</code>، لا بكتلة حجمها 3 تحوي <em>v</em> و<em>w</em> في الحقلين 1 و2.</p>
<h2 id="234-operations-on-values-عمليات-على-القيم"><bdi>23.4 Operations on values </bdi>(عمليات على القيم)</h2>
<h3 id="2341-kind-tests-فحوص-النوع"><bdi>23.4.1 Kind tests </bdi>(فحوص النوع)</h3>
<ul>
<li>
<p><code>Is_long(</code><em>v</em><code>)</code> صحيحة إذا كانت القيمة <em>v</em> عددًا صحيحًا مباشرًا، وخاطئة فيما عدا ذلك</p>
</li>
<li>
<p><code>Is_block(</code><em>v</em><code>)</code> صحيحة إذا كانت القيمة <em>v</em> مؤشرًا إلى كتلة، وخاطئة إذا كانت عددًا صحيحًا مباشرًا.</p>
</li>
<li>
<p><code>Is_none(</code><em>v</em><code>)</code> صحيحة إذا كانت القيمة <em>v</em> هي <code>None</code>.</p>
</li>
<li>
<p><code>Is_some(</code><em>v</em><code>)</code> صحيحة إذا كانت القيمة <em>v</em> (المفترض أنها من نوع option) تقابل الباني <code>Some</code>.</p>
</li>
</ul>
<h3 id="2342-operations-on-integers-عمليات-على-الأعداد-الصحيحة"><bdi>23.4.2 Operations on integers </bdi>(عمليات على الأعداد الصحيحة)</h3>
<p>يعرّف الملف <code>&lt;caml/config.h&gt;</code> نوعًا صحيحًا في C اسمه <code>intnat</code> يمثّل أعدادًا صحيحة موقَّعة من 64 بتًا (ومن 32 بتًا على المعماريات ذات 32 بتًا). ويُستعمل هذا النوع لتمثيل العدد الصحيح الذي تشفّره قيمة <code>value</code> تقابل عددًا صحيحًا غير معلَّب، دون اقتطاع.</p>
<ul>
<li>
<p><code>Val_long(</code><em>n</em><code>)</code> ترجع القيمة التي تشفّر العدد <code>intnat</code> المسمّى <em>n</em>.</p>
</li>
<li>
<p><code>Long_val(</code><em>v</em><code>)</code> ترجع العدد <code>intnat</code> المشفَّر في القيمة <em>v</em>.</p>
</li>
<li>
<p><code>Val_int(</code><em>i</em><code>)</code> ترجع القيمة التي تشفّر العدد <code>int</code> المسمّى <em>i</em>.</p>
</li>
<li>
<p><code>Int_val(</code><em>v</em><code>)</code> ترجع العدد <code>int</code> المشفَّر في القيمة <em>v</em>. لاحظ أن هذه العملية قد ينتج عنها قيمة مقتطعة، لأن <code>int</code> عرضه 32 بتًا على المعماريات ذات 64 بتًا.</p>
</li>
<li>
<p><code>Val_bool(</code><em>x</em><code>)</code> ترجع القيمة المنطقية في OCaml الممثّلة لقيمة الصدق للعدد الصحيح <em>x</em> في C.</p>
</li>
<li>
<p><code>Bool_val(</code><em>v</em><code>)</code> ترجع 0 إذا كانت <em>v</em> هي القيمة المنطقية <code>false</code> في OCaml، و1 إذا كانت <code>true</code>.</p>
</li>
<li>
<p><code>Val_true</code> و<code>Val_false</code> تمثّلان القيمتين المنطقيتين <code>true</code> و<code>false</code> في OCaml.</p>
</li>
<li>
<p><code>Val_emptylist</code> تمثّل القائمة الفارغة.</p>
</li>
<li>
<p><code>Val_none</code> تمثّل القيمة <code>None</code> في OCaml.</p>
</li>
</ul>
<h3 id="2343-accessing-blocks-الوصول-إلى-الكتل"><bdi>23.4.3 Accessing blocks </bdi>(الوصول إلى الكتل)</h3>
<ul>
<li>
<p><code>Wosize_val(</code><em>v</em><code>)</code> ترجع حجم الكتلة <em>v</em> بالكلمات، دون احتساب الترويسة.</p>
</li>
<li>
<p><code>Tag_val(</code><em>v</em><code>)</code> ترجع وسم الكتلة <em>v</em>.</p>
</li>
<li>
<p><code>Field(</code><em>v</em><code>,</code><em>n</em><code>)</code> ترجع القيمة التي يحويها الحقل رقم <em>n</em> من الكتلة البنيوية <em>v</em>. والحقول مرقَّمة من 0 إلى <code>Wosize_val</code>(<em>v</em>)−1.</p>
</li>
<li>
<p><code>Store_field(</code><em>b</em><code>,</code><em>n</em><code>,</code><em>v</em><code>)</code> تخزّن القيمة <em>v</em> في الحقل رقم <em>n</em> من القيمة <em>b</em>، التي يجب أن تكون كتلة بنيوية.</p>
</li>
<li>
<p><code>Code_val(</code><em>v</em><code>)</code> ترجع جزء الشيفرة من الإغلاق <em>v</em>.</p>
</li>
<li>
<p><code>caml_string_length(</code><em>v</em><code>)</code> ترجع طول السلسلة أو المتتالية البايتية <em>v</em> (عدد بايتاتها).</p>
</li>
<li>
<p><code>Byte(</code><em>v</em><code>,</code><em>n</em><code>)</code> ترجع البايت رقم <em>n</em> من السلسلة أو المتتالية البايتية <em>v</em>، بنوع <code>char</code>. والبايتات مرقَّمة من 0 إلى <code>string_length</code>(<em>v</em>)−1.</p>
</li>
<li>
<p><code>Byte_u(</code><em>v</em><code>,</code><em>n</em><code>)</code> ترجع البايت رقم <em>n</em> من السلسلة أو المتتالية البايتية <em>v</em>، بنوع <code>unsigned char</code>. والبايتات مرقَّمة من 0 إلى <code>string_length</code>(<em>v</em>)−1.</p>
</li>
<li>
<p><code>String_val(</code><em>v</em><code>)</code> ترجع مؤشرًا إلى البايت الأول من السلسلة <em>v</em>، بنوع <code>const char *</code>. وهذا المؤشر سلسلة C صالحة: فهناك بايت صفري بعد البايت الأخير في السلسلة. غير أن سلاسل OCaml قد تحوي بايتات صفرية مضمَّنة، وهي تُربك الدوال المعتادة في C الخاصة بالسلاسل. والدالة <code>caml_string_is_c_safe(</code><em>v</em><code>)</code> ترجع <code>true</code> إذا كانت سلسلة OCaml المسمّاة <em>v</em> لا تحوي أي بايت صفري مضمَّن.</p>
</li>
<li>
<p><code>Bytes_val(</code><em>v</em><code>)</code> ترجع مؤشرًا إلى البايت الأول من المتتالية البايتية <em>v</em>، بنوع <code>unsigned char *</code>.</p>
</li>
<li>
<p><code>Double_val(</code><em>v</em><code>)</code> ترجع عدد الفاصلة العائمة الذي تحويه القيمة <em>v</em>، بنوع <code>double</code>.</p>
</li>
<li>
<p><code>Double_array_field(</code><em>v</em><code>,</code><em>n</em><code>)</code> ترجع العنصر رقم <em>n</em> من المصفوفة <code>float array</code> المسمّاة <em>v</em>.</p>
</li>
<li>
<p><code>Store_double_array_field(</code><em>v</em><code>,</code><em>n</em><code>,</code><em>d</em><code>)</code> تخزّن عدد الفاصلة العائمة ذا الدقة المضاعفة <em>d</em> في العنصر رقم <em>n</em> من المصفوفة <code>float array</code> المسمّاة <em>v</em>.</p>
</li>
<li>
<p><code>Double_flat_field(</code><em>v</em><code>,</code><em>n</em><code>)</code> ترجع العنصر رقم <em>n</em> من القيمة <code>floatarray</code> أو سجل العوائم <em>v</em> (كتلة غير معلَّبة موسومة بـ <code>Double_array_tag</code>).</p>
</li>
<li>
<p><code>Store_double_flat_field(</code><em>v</em><code>,</code><em>n</em><code>,</code><em>d</em><code>)</code> تخزّن عدد الفاصلة العائمة ذا الدقة المضاعفة <em>d</em> في العنصر رقم <em>n</em> من القيمة <code>floatarray</code> أو سجل العوائم <em>v</em>.</p>
</li>
<li>
<p><code>Data_custom_val(</code><em>v</em><code>)</code> ترجع مؤشرًا إلى جزء البيانات من الكتلة المخصّصة <em>v</em>. وهذا المؤشر نوعه <code>void *</code> ويجب تحويله إلى نوع البيانات التي تحويها الكتلة المخصّصة.</p>
</li>
<li>
<p><code>Int32_val(</code><em>v</em><code>)</code> ترجع العدد الصحيح ذا 32 بتًا الذي تحويه القيمة <code>int32</code> المسمّاة <em>v</em>.</p>
</li>
<li>
<p><code>Int64_val(</code><em>v</em><code>)</code> ترجع العدد الصحيح ذا 64 بتًا الذي تحويه القيمة <code>int64</code> المسمّاة <em>v</em>.</p>
</li>
<li>
<p><code>Nativeint_val(</code><em>v</em><code>)</code> ترجع العدد الصحيح الطويل الذي تحويه القيمة <code>nativeint</code> المسمّاة <em>v</em>.</p>
</li>
<li>
<p><code>caml_field_unboxed(</code><em>v</em><code>)</code> ترجع قيمة حقل القيمة <em>v</em> من أي نوع غير معلَّب (سجل أو نوع بيانات ملموس).</p>
</li>
<li>
<p><code>caml_field_boxed(</code><em>v</em><code>)</code> ترجع قيمة حقل القيمة <em>v</em> من أي نوع معلَّب (سجل أو نوع بيانات ملموس).</p>
</li>
<li>
<p><code>caml_field_unboxable(</code><em>v</em><code>)</code> تستدعي <code>caml_field_unboxed</code> أو <code>caml_field_boxed</code> بحسب التمثيل الافتراضي للأنواع القابلة لإزالة التعلّب في النسخة الحالية من OCaml.</p>
</li>
<li>
<p><code>Some_val(</code><em>v</em><code>)</code> ترجع الوسيط <em>x</em> للقيمة <em>v</em> من الشكل <code>Some(</code><em>x</em><code>)</code>.</p>
</li>
</ul>
<p>التعابير <code>Field(</code><em>v</em><code>,</code><em>n</em><code>)</code> و<code>Byte(</code><em>v</em><code>,</code><em>n</em><code>)</code> و<code>Byte_u(</code><em>v</em><code>,</code><em>n</em><code>)</code> قيم يسارية صالحة. ومن ثم يمكن الإسناد إليها، فينتج عن ذلك تعديل في المكان للقيمة <em>v</em>. ويجب أن يتمّ الإسناد المباشر إلى <code>Field(</code><em>v</em><code>,</code><em>n</em><code>)</code> بحرص لتجنّب إرباك جامع القمامة (انظر أدناه).</p>
<h3 id="2344-allocating-blocks-تخصيص-الكتل"><bdi>23.4.4 Allocating blocks </bdi>(تخصيص الكتل)</h3>
<h4><bdi>Simple interface </bdi>(الواجهة البسيطة)</h4>
<ul>
<li>
<p><code>Atom(</code><em>t</em><code>)</code> ترجع «ذرّة» (كتلة حجمها صفر) بوسم <em>t</em>. والكتل ذات الحجم صفر مخصَّصة مسبقًا خارج الكومة. ومن غير الصحيح محاولة تخصيص كتلة حجمها صفر باستعمال الدوال أدناه. فمثلًا <code>Atom(0)</code> تمثّل المصفوفة الفارغة.</p>
</li>
<li>
<p><code>caml_alloc(</code><em>n</em><code>,</code><em>t</em><code>)</code> ترجع كتلة جديدة حجمها <em>n</em> ووسمها <em>t</em>. وإذا كان <em>t</em> أصغر من <code>No_scan_tag</code>، فإن حقول الكتلة تُهيَّأ بقيمة صالحة لتلبية قيود جامع القمامة.</p>
</li>
<li>
<p><code>caml_alloc_tuple(</code><em>n</em><code>)</code> ترجع كتلة جديدة حجمها <em>n</em> كلمة، بوسم 0.</p>
</li>
<li>
<p><code>caml_alloc_string(</code><em>n</em><code>)</code> ترجع قيمة متتالية بايتية (أو سلسلة) طولها <em>n</em> بايت. وتحتوي المتتالية في البداية بايتات غير مهيَّأة.</p>
</li>
<li>
<p><code>caml_alloc_initialized_string(</code><em>n</em><code>,</code><em>p</em><code>)</code> ترجع قيمة متتالية بايتية (أو سلسلة) طولها <em>n</em> بايت. وتُهيَّأ القيمة من البايتات <em>n</em> التي تبدأ عند العنوان <em>p</em>.</p>
</li>
<li>
<p><code>caml_copy_string(</code><em>s</em><code>)</code> ترجع قيمة سلسلة أو متتالية بايتية تحوي نسخة من سلسلة C المنتهية بالبايت الصفري <em>s</em> (وهي من نوع <code>char *</code>).</p>
</li>
<li>
<p><code>caml_copy_double(</code><em>d</em><code>)</code> ترجع قيمة فاصلة عائمة مهيَّأة بالقيمة المضاعفة <em>d</em>.</p>
</li>
<li>
<p><code>caml_copy_int32(</code><em>i</em><code>)</code> و<code>caml_copy_int64(</code><em>i</em><code>)</code> و<code>caml_copy_nativeint(</code><em>i</em><code>)</code> ترجع قيمة من النوع <code>int32</code> أو <code>int64</code> أو <code>nativeint</code> في OCaml على التوالي، مهيَّأة بالعدد الصحيح <em>i</em>.</p>
</li>
<li>
<p><code>caml_alloc_array(</code><em>f</em><code>,</code><em>a</em><code>)</code> تخصّص مصفوفة من القيم، فتستدعي الدالة <em>f</em> على كل عنصر من مصفوفة الدخل <em>a</em> لتحويله إلى قيمة. والمصفوفة <em>a</em> مصفوفة مؤشرات تنتهي بالمؤشر الصفري. وتتلقّى الدالة <em>f</em> كل مؤشر وسيطًا، وترجع قيمة. وتُملأ الكتلة الموسومة بالوسم صفر التي ترجعها <code>alloc_array(</code><em>f</em><code>,</code><em>a</em><code>)</code> بالقيم التي ترجعها الاستدعاءات المتتالية للدالة <em>f</em>. (ولا يجوز استعمال هذه الدالة لبناء مصفوفة من أعداد الفاصلة العائمة.)</p>
</li>
<li>
<p><code>caml_copy_string_array(</code><em>p</em><code>)</code> تخصّص مصفوفة من السلاسل أو المتتاليات البايتية، منسوخة من المؤشر إلى مصفوفة السلاسل <em>p</em> (وهو من النوع <code>char **</code>). ويجب أن تكون <em>p</em> منتهية بـ NULL.</p>
</li>
<li>
<p><code>caml_alloc_float_array(</code><em>n</em><code>)</code> تخصّص مصفوفة من أعداد الفاصلة العائمة حجمها <em>n</em>. وتحتوي المصفوفة في البداية قيمًا غير مهيَّأة.</p>
</li>
<li>
<p><code>caml_alloc_unboxed(</code><em>v</em><code>)</code> ترجع القيمة (من أي نوع غير معلَّب) التي حقلها القيمة <em>v</em>.</p>
</li>
<li>
<p><code>caml_alloc_boxed(</code><em>v</em><code>)</code> تخصّص وترجع قيمة (من أي نوع معلَّب) حقلها القيمة <em>v</em>.</p>
</li>
<li>
<p><code>caml_alloc_unboxable(</code><em>v</em><code>)</code> تستدعي <code>caml_alloc_unboxed</code> أو <code>caml_alloc_boxed</code> بحسب التمثيل الافتراضي للأنواع القابلة لإزالة التعلّب في النسخة الحالية من OCaml.</p>
</li>
<li>
<p><code>caml_alloc_some(</code><em>v</em><code>)</code> تخصّص كتلة تمثّل <code>Some(</code><em>v</em><code>)</code>.</p>
</li>
</ul>
<h4><bdi>Low-level interface </bdi>(الواجهة المنخفضة المستوى)</h4>
<p>الدوال التالية أكفأ قليلًا من <code>caml_alloc</code>، لكنها أصعب استعمالًا بكثير.</p>
<p>من وجهة نظر دوال التخصيص، تُقسَّم الكتل بحسب حجمها إلى كتل حجمها صفر، وكتل صغيرة (حجمها أصغر من <code>Max_young_wosize</code> أو مساوٍ له)، وكتل كبيرة (حجمها أكبر من <code>Max_young_wosize</code>). والثابت <code>Max_young_wosize</code> معرَّف في ملف التضمين <code>&lt;caml/mlvalues.h&gt;</code>. وهو مضمون بأن يكون 64 (كلمة) على الأقل، بحيث يمكن افتراض أن أي كتلة حجمها الثابت أصغر من 64 أو مساوٍ له هي كتلة صغيرة. أما الكتل التي يُحسب حجمها وقت التشغيل، فيجب مقارنة حجمها بـ <code>Max_young_wosize</code> لتحديد إجراء التخصيص الصحيح.</p>
<ul>
<li>
<p><code>caml_alloc_small(</code><em>n</em><code>,</code><em>t</em><code>)</code> ترجع كتلة صغيرة جديدة حجمها <em>n</em> ≤ <code>Max_young_wosize</code> كلمة، بوسم <em>t</em>. وإذا كانت هذه الكتلة بنيوية (أي إذا كان <em>t</em> &lt; <code>No_scan_tag</code>)، فإن حقولها (التي تحوي في البداية قمامة) يجب أن تُهيَّأ بقيم مشروعة (بالإسناد المباشر إلى حقول الكتلة) قبل التخصيص التالي.</p>
</li>
<li>
<p><code>caml_alloc_shr(</code><em>n</em><code>,</code><em>t</em><code>)</code> ترجع كتلة جديدة حجمها <em>n</em>، بوسم <em>t</em>. ويمكن أن يكون حجم الكتلة أكبر من <code>Max_young_wosize</code>. (ويمكن أن يكون أصغر أيضًا، لكن في هذه الحالة يكون استدعاء <code>caml_alloc_small</code> بدلًا من <code>caml_alloc_shr</code> أكفأ.) وإذا كانت هذه الكتلة بنيوية (أي إذا كان <em>t</em> &lt; <code>No_scan_tag</code>)، فإن حقولها (التي تحوي في البداية قمامة) يجب أن تُهيَّأ بقيم مشروعة (باستعمال الدالة <code>caml_initialize</code> الموصوفة أدناه) قبل التخصيص التالي.</p>
</li>
</ul>
<h3 id="2345-raising-exceptions-إطلاق-الاستثناءات"><bdi>23.4.5 Raising exceptions </bdi>(إطلاق الاستثناءات)</h3>
<p>تُوفَّر دالتان لإطلاق استثنائين قياسيين:</p>
<ul>
<li>
<p><code>caml_failwith(</code><em>s</em><code>)</code>، حيث <em>s</em> سلسلة C منتهية بالبايت الصفري (من النوع <code>char *</code>)، تطلق الاستثناء <code>Failure</code> بوسيط <em>s</em>.</p>
</li>
<li>
<p><code>caml_invalid_argument(</code><em>s</em><code>)</code>، حيث <em>s</em> سلسلة C منتهية بالبايت الصفري (من النوع <code>char *</code>)، تطلق الاستثناء <code>Invalid_argument</code> بوسيط <em>s</em>.</p>
</li>
</ul>
<p>أما إطلاق استثناءات اعتباطية من C فأمر أدقّ: فباني الاستثناء يُخصَّص ديناميًا بواسطة برنامج OCaml، ولذلك يجب إبلاغه إلى دالة C باستعمال آلية التسجيل الموصوفة أدناه في القسم 23.7.4. وبمجرد استعادة باني الاستثناء في C، تطلق الدوال التالية الاستثناء فعليًا:</p>
<ul>
<li>
<p><code>caml_raise_constant(</code><em>id</em><code>)</code> تطلق الاستثناء <em>id</em> بلا وسيط؛</p>
</li>
<li>
<p><code>caml_raise_with_arg(</code><em>id</em><code>,</code><em>v</em><code>)</code> تطلق الاستثناء <em>id</em> بوسيط هو القيمة <em>v</em> في OCaml؛</p>
</li>
<li>
<p><code>caml_raise_with_args(</code><em>id</em><code>,</code><em>n</em><code>,</code><em>v</em><code>)</code> تطلق الاستثناء <em>id</em> بوسائط هي القيم <em>v</em><code>[0]</code>، …، <em>v</em><code>[</code><em>n</em><code>-1]</code> في OCaml؛</p>
</li>
<li>
<p><code>caml_raise_with_string(</code><em>id</em><code>,</code><em>s</em><code>)</code>، حيث <em>s</em> سلسلة C منتهية بالبايت الصفري، تطلق الاستثناء <em>id</em> بوسيط هو نسخة من سلسلة C المسمّاة <em>s</em>.</p>
</li>
</ul>
<p>وأحيانًا يلزم تنظيف الحالة وتحرير الموارد قبل إطلاق الاستثناء فعلًا إلى OCaml. وتحقيقًا لذلك، تُوفَّر دوال بديلة ترجع الاستثناء بدلًا من إطلاقه مباشرة (<code>caml_exception_failure</code> و<code>caml_exception_invalid_argument</code> وغيرهما). والنوع <code>caml_result</code> يمثّل إمّا قيمة OCaml وإمّا استثناءً؛ انظر القسم 23.7.2.</p>
<h2 id="235-living-in-harmony-with-the-garbage-collector-التعايش-مع-جامع-القمامة"><bdi>23.5 Living in harmony with the garbage collector </bdi>(التعايش مع جامع القمامة)</h2>
<p>تُستعاد الكتل غير المستعملة في الكومة تلقائيًا بواسطة جامع القمامة. ويستلزم ذلك بعض التعاون من شيفرة C التي تتعامل مع كتل مخصَّصة في الكومة.</p>
<h3 id="2351-simple-interface-الواجهة-البسيطة"><bdi>23.5.1 Simple interface </bdi>(الواجهة البسيطة)</h3>
<p>بوجه عام، يجب أن يكون كل متغيّر في شيفرة C يشير إلى قيمة OCaml مخصَّصة في الكومة معروفًا لنظام التشغيل عندما يعمل جامع القمامة، لأن الإشارات إلى أي كائنات ينقلها جامع القمامة تحتاج إلى تحديث. كما يجب أن يتابع جامع القمامة تعديلات الحقول القابلة للتغيير لأجل الصحة. وفيما يلي قواعد بسيطة لتحقيق ذلك. وفي بعض الحالات، تفرض هذه القواعد تسجيل متغيّرات قد لا تكون لازمة تقنيًا (مثلًا لأن قيمة OCaml المشار إليها مباشرة، أو لأن جامع القمامة مضمون بأن لا يُستدعى خلال عمر المتغيّر). غير أن محاولة تحسين تسجيل الجذور مصدر شائع لأخطاء السلامة، ولذلك يُوصى بشدة باتباع القواعد أدناه في معظم الحالات. فتنفيذ آلية تسجيل الجذور كفؤ ولا يؤدي عادةً إلى أي إبطاء في الأداء.</p>
<p>جميع وحدات الماكرو الموصوفة في هذا القسم معرَّفة في ملف الترويسة <code>&lt;caml/memory.h&gt;</code>.</p>
<p><strong>القاعدة 1</strong> <em>الدالة التي لها وسائط أو متغيّرات محلية من النوع <code>value</code> يجب أن تبدأ باستدعاء إحدى وحدات الماكرو <code>CAMLparam</code> وأن ترجع بـ <code>CAMLreturn</code> أو <code>CAMLreturn0</code> أو <code>CAMLreturnT</code>.</em></p>
<p>هناك ست وحدات ماكرو من نوع <code>CAMLparam</code>: من <code>CAMLparam0</code> إلى <code>CAMLparam5</code>، وهي تأخذ من صفر إلى خمس وسائط على التوالي. فإذا لم يكن لدالتك أكثر من 5 وسائط من النوع <code>value</code>، فاستعمل الوحدة المقابلة بهذه الوسائط. وإذا كان لدالتك أكثر من 5 وسائط من النوع <code>value</code>، فاستعمل <code>CAMLparam5</code> مع خمسٍ من هذه الوسائط، واستعمل استدعاءً واحدًا أو أكثر لوحدات الماكرو <code>CAMLxparam</code> للوسائط الباقية (من <code>CAMLxparam1</code> إلى <code>CAMLxparam5</code>). وإذا كان للدالة وسيط <code>x</code> هو مصفوفة من قيم <code>value</code> طولها <code>n</code>، فاستعمل <code>CAMLparamN (x, n)</code> لتعريفه (أو <code>CAMLxparamN (x, n)</code> إذا كان لديك سلفًا استدعاء لـ <code>CAMLparam</code> لوسائط أخرى).</p>
<p>ووحدات الماكرو <code>CAMLreturn</code> و<code>CAMLreturn0</code> و<code>CAMLreturnT</code> تُستعمل بدلًا من الكلمة المفتاحية <code>return</code> في C؛ وأي دالة تستعمل وحدة ماكرو <code>CAMLparam</code> عند الدخول ينبغي أن تستعمل <code>CAMLreturn</code> في جميع نقاط الخروج. والدوال المكتوبة بلغة C والمصدَّرة كدوال OCaml خارجية يجب أن ترجع <code>value</code>، وينبغي أن تستعمل <code>CAMLreturn (x)</code> بدلًا من <code>return x</code>. وقد تتعامل بعض الدوال المساعدة مع قيم OCaml ومع ذلك ترجع <code>void</code> أو نوع بيانات آخر. والإجراءات التي ترجع <code>void</code> ينبغي أن تستعمل <code>CAMLreturn0</code> صراحةً، وألا يكون لها أي إرجاع ضمني. والدوال المساعدة التي ترجع بيانات C من نوع ما <code>t</code> ينبغي أن تستعمل <code>CAMLreturnT (t, x)</code> بدلًا من <code>return x</code>.</p>
<h5><bdi>Note: </bdi>(ملاحظة:)</h5>
<p>بعض مترجمات C تعطي تحذيرات باطلة بشأن متغيّرات غير مستعملة <code>caml__dummy_xxx</code> عند كل استعمال لـ <code>CAMLparam</code> و<code>CAMLlocal</code>. وينبغي أن تتجاهلها.</p>
<p>أمثلة:</p>
<pre><code class="language-text">CAMLprim value my_external (value v1, value v2, value v3)
{
  CAMLparam3 (v1, v2, v3);
  ...
  CAMLreturn (Val_unit);
}

static void helper_procedure (value v1, value v2)
{
  CAMLparam2 (v1, v2);
  ...
  CAMLreturn0;
}

static int helper_function (value v1, value v2)
{
  CAMLparam2 (v1, v2);
  ...
  CAMLreturnT (int, 0);
}
</code></pre>
<h5><bdi>Note: </bdi>(ملاحظة:)</h5>
<p>إذا كانت دالتك عملية أوّلية لها أكثر من 5 وسائط للاستعمال مع نظام تشغيل الشيفرة البايتية، فإن وسائطها ليست من النوع <code>value</code> ولا يجوز تعريفها (فهي من النوعين <code>value *</code> و<code>int</code>).</p>
<h5><bdi>Warning: </bdi>(تحذير:)</h5>
<p>ينبغي ألا تُستعمل <code>CAMLreturn0</code> إلا للإجراءات الداخلية التي ترجع void. وينبغي أن تُستعمل <code>CAMLreturn(Val_unit)</code> للدوال التي ترجع قيمة وحدة في OCaml. أما العمليات الأوّلية (دوال C التي يمكن استدعاؤها من OCaml) فينبغي ألا ترجع void أبدًا.</p>
<p><strong>القاعدة 2</strong> <em>المتغيّرات المحلية من النوع <code>value</code> يجب أن تُعرَّف بإحدى وحدات الماكرو <code>CAMLlocal</code>. ومصفوفات قيم <code>value</code> تُعرَّف بـ <code>CAMLlocalN</code>. ويجب استعمال وحدات الماكرو هذه في بداية الدالة، لا في كتلة متداخلة. والقيم المؤقتة تكافئ المتغيّرات المحلية، لكن لا يمكن تسجيلها لدى جامع القمامة، ولذلك يجب ألا تكون قيمة مؤقتة من النوع <code>value</code> حيّة عند احتمال حدوث جمع للقمامة.</em></p>
<p>وحدات الماكرو من <code>CAMLlocal1</code> إلى <code>CAMLlocal5</code> تعرّف وتهيّئ من متغيّر محلي واحد إلى خمسة متغيّرات محلية من النوع <code>value</code>. وتُعطى أسماء المتغيّرات وسائطَ لوحدات الماكرو. أما <code>CAMLlocalN(</code><em>x</em><code>,</code><em>n</em><code>)</code> فتعريف وتهيّئ متغيّرًا محليًا من النوع <code>value [</code><em>n</em><code>]</code>. ويمكنك استعمال عدة استدعاءات لهذه الوحدات إذا كان لديك أكثر من 5 متغيّرات محلية.</p>
<p>مثال:</p>
<pre><code class="language-text">CAMLprim value bar (value v1, value v2, value v3)
{
  CAMLparam3 (v1, v2, v3);
  CAMLlocal1 (result);
  result = caml_alloc (3, 0);
  ...
  CAMLreturn (result);
}
</code></pre>
<h5><bdi>Warning: </bdi>(تحذير:)</h5>
<p>لا يمكن استدعاء <code>CAMLlocal</code> (و<code>CAMLxparam</code>) إلا <em>بعد</em> <code>CAMLparam</code>. وإذا كانت دالة تعرّف قيمًا محلية لكنها لا تأخذ وسيطًا من النوع <code>value</code>، فينبغي أن تبدأ بـ <code>CAMLparam0 ()</code>.</p>
<pre><code class="language-text">static value foo (int n)
{
  CAMLparam0 ();;
  CAMLlocal (result);
  ...
  CAMLreturn (result);
}
</code></pre>
<p><strong>القاعدة 3</strong> <em>الإسنادات إلى حقول الكتل البنيوية يجب أن تُنفَّذ بوحدة الماكرو <code>Store_field</code> (للكتل العادية)، أو وحدة الماكرو <code>Store_double_array_field</code> (لقيم <code>float array</code>)، أو <code>Store_double_flat_field</code> (لقيم <code>floatarray</code> وسجلات أعداد الفاصلة العائمة). أما الإسنادات الأخرى فيجب ألا تستعمل <code>Store_field</code> ولا <code>Store_double_array_field</code> ولا <code>Store_double_flat_field</code>.</em></p>
<p><code>Store_field (</code><em>b</em><code>,</code><em>n</em><code>,</code><em>v</em><code>)</code> تخزّن القيمة <em>v</em> في الحقل رقم <em>n</em> من القيمة <em>b</em>، التي يجب أن تكون كتلة (أي يجب أن تكون <code>Is_block(</code><em>b</em><code>)</code> صحيحة).</p>
<p>مثال:</p>
<pre><code class="language-text">CAMLprim value bar (value v1, value v2, value v3)
{
  CAMLparam3 (v1, v2, v3);
  CAMLlocal1 (result);
  result = caml_alloc (3, 0);
  Store_field (result, 0, v1);
  Store_field (result, 1, v2);
  Store_field (result, 2, v3);
  CAMLreturn (result);
}
</code></pre>
<h5><bdi>Warning: </bdi>(تحذير:)</h5>
<p>يجب أن تكون الوسيطة الأولى لـ <code>Store_field</code> و<code>Store_double_field</code> متغيّرًا معرَّفًا بـ <code>CAMLparam*</code> أو وسيطًا معرَّفًا بـ <code>CAMLlocal*</code>، لضمان ألا يبطل جمعُ القمامة الذي يستدعيه تقييم الوسائط الأخرى الوسيطةَ الأولى بعد حسابها.</p>
<h5><bdi>Use with CAMLlocalN: </bdi>(الاستعمال مع CAMLlocalN:)</h5>
<p>المصفوفات من القيم المعرَّفة باستعمال <code>CAMLlocalN</code> يجب ألا يُكتب فيها باستعمال <code>Store_field</code>. بل تُستعمل صيغة المصفوفات العادية في C.
<strong>القاعدة 4</strong> <em>المتغيّرات العامة التي تحوي قيمًا يجب تسجيلها لدى جامع القمامة باستعمال الدالة <code>caml_register_global_root</code>، باستثناء المتغيّرات العامة والمواقع التي لن تحوي أبدًا إلا أعدادًا صحيحة في OCaml (ولن تحوي مؤشرات). وينطبق الأمر نفسه على أي موقع في الذاكرة خارج كومة OCaml يحوي قيمة وليس مضمونًا أن يكون قابلًا للوصول — ما دام يحوي تلك القيمة — من متغيّر عام أو موقع آخر مسجَّل، أو متغيّر محلي معرَّف بـ <code>CAMLlocal</code>، أو وسيط دالة معرَّف بـ <code>CAMLparam</code>.</em></p>
<p>ويُسجَّل المتغيّر العام <code>v</code> باستدعاء <code>caml_register_global_root(&amp;v)</code> قبل تخزين قيمة صالحة في <code>v</code> للمرة الأولى أو بعدها بقليل؛ وعلى المنوال نفسه، يُسجَّل موقع اعتباطي <code>p</code> باستدعاء <code>caml_register_global_root(p)</code>.</p>
<p>ويجب ألا تستدعي أيًا من دوال نظام تشغيل OCaml أو وحدات ماكروها بين التسجيل وتخزين القيمة. كما يجب ألا تخزّن في المتغيّر <code>v</code> (وكذلك في الموقع <code>p</code>) أي شيء ليس قيمة صالحة.</p>
<p>ويسوّغ التسجيل أن تُحدَّث محتويات المتغيّر أو موقع الذاكرة بواسطة جامع القمامة كلما نُقلت القيمة الموجودة في ذلك المتغيّر أو الموقع داخل كومة OCaml. وفي وجود الخيوط يجب الحرص على ضمان المزامنة المناسبة مع نظام تشغيل OCaml لتفادي حالة تسابق مع جامع القمامة عند قراءة القيمة أو كتابتها. (انظر القسم 23.12.2.)</p>
<p>ويمكن إلغاء تسجيل متغيّر عام مسجَّل <code>v</code> باستدعاء <code>caml_remove_global_root(&amp;v)</code>.</p>
<p>وإذا كانت محتويات المتغيّر العام <code>v</code> نادرًا ما تُعدَّل بعد التسجيل، أمكن تحقيق أداء أفضل باستدعاء <code>caml_register_generational_global_root(&amp;v)</code> لتسجيل <code>v</code> (بعد تهيئته بقيمة صالحة، لكن قبل أي تخصيص أو استدعاء لدوال جامع القمامة)، و<code>caml_remove_generational_global_root(&amp;v)</code> لإلغاء تسجيله. وفي هذه الحالة، يجب ألا تعدّل قيمة <code>v</code> مباشرة، بل يجب أن تستعمل <code>caml_modify_generational_global_root(&amp;v,x)</code> لضبطها على <code>x</code>. ويستفيد جامع القمامة من ضمانة أن <code>v</code> لا يُعدَّل بين استدعاءات <code>caml_modify_generational_global_root</code> فيمسحه أقل تكرارًا. وهذا يحسّن الأداء إذا كانت تعديلات <code>v</code> تحدث أقل تكرارًا من عمليات الجمع الصغرى.</p>
<h5><bdi>Note: </bdi>(ملاحظة:)</h5>
<p>تستعمل وحدات ماكرو <code>CAML</code> معرّفات (متغيّرات محلية، ومعرّفات أنواع، ووسوم بنى) تبدأ بـ <code>caml__</code>. فلا تستعمل أي معرّف يبدأ بـ <code>caml__</code> في برامجك.</p>
<h3 id="2352-low-level-interface-الواجهة-المنخفضة-المستوى"><bdi>23.5.2 Low-level interface </bdi>(الواجهة المنخفضة المستوى)</h3>
<p>نعطي الآن قواعد جامع القمامة المقابلة لدالتي التخصيص المنخفضتَي المستوى <code>caml_alloc_small</code> و<code>caml_alloc_shr</code>. ويمكنك تجاهل هذه القواعد إذا اكتفيت بدالة التخصيص المبسّطة <code>caml_alloc</code>.</p>
<p><strong>القاعدة 5</strong> <em>بعد تخصيص كتلة بنيوية (كتلة وسمها أصغر من <code>No_scan_tag</code>) بالدوال المنخفضة المستوى، يجب أن تُملأ جميع حقول هذه الكتلة بقيم سليمة البنية قبل عملية التخصيص التالية. وإذا كانت الكتلة قد خُصِّصت بـ <code>caml_alloc_small</code>، فالتعبئة تُنفَّذ بالإسناد المباشر إلى حقول الكتلة، أي <code>Field(</code><em>v</em><code>,</code><em>n</em><code>) =</code> <em>v</em>ₙ. وإذا كانت الكتلة قد خُصِّصت بـ <code>caml_alloc_shr</code>، فالتعبئة تُنفَّذ عبر الدالة <code>caml_initialize</code>، أي <code>caml_initialize(&amp;Field(</code><em>v</em><code>,</code><em>n</em><code>), </code><em>v</em>ₙ<code>)</code>.</em></p>
<p>والتخصيص التالي قد يستدعي جمعًا للقمامة. ويفترض جامع القمامة أن جميع الكتل البنيوية تحوي قيمًا سليمة البنية. أما الكتل المنشأة حديثًا فتحوي بيانات عشوائية، وهي لا تمثّل عادةً قيمًا سليمة البنية.</p>
<p>وإذا كنت تحتاج فعلًا إلى التخصيص قبل أن تتلقّى الحقول قيمتها النهائية، فهيّئها أولًا بقيمة ثابتة (مثل <code>Val_unit</code>)، ثم خصّص، ثم عدّل الحقول بالقيمة الصحيحة (انظر القاعدة 6).</p>
<p><strong>القاعدة 6</strong> <em>الإسناد المباشر إلى حقل من كتلة، كما في <code>Field(</code><em>v</em><code>,</code><em>n</em><code>) =</code> <em>w</em>، آمن فقط إذا كانت <em>v</em> كتلة مخصَّصة حديثًا بـ <code>caml_alloc_small</code>؛ أي إذا لم يحدث أي تخصيص بين تخصيص <em>v</em> والإسناد إلى الحقل. وفي جميع الحالات الأخرى، لا تُسند مباشرة أبدًا. وإذا كانت الكتلة قد خُصِّصت للتوّ بـ <code>caml_alloc_shr</code>، فاستعمل <code>caml_initialize</code> لإسناد قيمة إلى حقل للمرة الأولى، أي <code>caml_initialize(&amp;Field(</code><em>v</em><code>,</code><em>n</em><code>), </code><em>w</em><code>)</code>. وفيما عدا ذلك، فأنت تحدّث حقلًا كان يحوي سلفًا قيمة سليمة البنية؛ فاستدعِ الدالة <code>caml_modify</code>، أي <code>caml_modify(&amp;Field(</code><em>v</em><code>,</code><em>n</em><code>), </code><em>w</em><code>)</code>.</em></p>
<p>ولتوضيح القواعد أعلاه، هذه دالة في C تبني وترجع قائمة تحوي العددين الصحيحين المعطيين وسيطين. نكتبها أولًا باستعمال دوال التخصيص المبسّطة:</p>
<pre><code class="language-text">value alloc_list_int(int i1, int i2)
{
  CAMLparam0 ();
  CAMLlocal2 (result, r);

  r = caml_alloc(2, 0);                   /* Allocate a cons cell */
  Store_field(r, 0, Val_int(i2));         /* car = the integer i2 */
  Store_field(r, 1, Val_emptylist);       /* cdr = the empty list [] */
  result = caml_alloc(2, 0);              /* Allocate the other cons cell */
  Store_field(result, 0, Val_int(i1));    /* car = the integer i1 */
  Store_field(result, 1, r);              /* cdr = the first cons cell */
  CAMLreturn (result);
}
</code></pre>
<p>هنا، تسجيل <code>result</code> ليس لازمًا لزومًا صارمًا، لأنه لا يحدث أي تخصيص بعد أن تتلقى قيمتها، لكن تسجيل جميع المتغيّرات المحلية من النوع <code>value</code> أيسر وأكثر أمانًا.</p>
<p>وهذه الدالة نفسها مكتوبة بدوال التخصيص المنخفضة المستوى. ونلاحظ أن خلايا cons كتل صغيرة ويمكن تخصيصها بـ <code>caml_alloc_small</code>، وملؤها بالإسناد المباشر إلى حقولها.</p>
<pre><code class="language-text">value alloc_list_int(int i1, int i2)
{
  CAMLparam0 ();
  CAMLlocal2 (result, r);

  r = caml_alloc_small(2, 0);             /* Allocate a cons cell */
  Field(r, 0) = Val_int(i2);              /* car = the integer i2 */
  Field(r, 1) = Val_emptylist;            /* cdr = the empty list [] */
  result = caml_alloc_small(2, 0);        /* Allocate the other cons cell */
  Field(result, 0) = Val_int(i1);         /* car = the integer i1 */
  Field(result, 1) = r;                   /* cdr = the first cons cell */
  CAMLreturn (result);
}
</code></pre>
<p>في المثالين أعلاه، تُبنى القائمة من الأسفل إلى الأعلى. وهذه طريقة بديلة تسير من الأعلى إلى الأسفل. وهي أقل كفاءة، لكنها توضّح استعمال <code>caml_modify</code>.</p>
<pre><code class="language-text">value alloc_list_int(int i1, int i2)
{
  CAMLparam0 ();
  CAMLlocal2 (tail, r);

  r = caml_alloc_small(2, 0);             /* Allocate a cons cell */
  Field(r, 0) = Val_int(i1);              /* car = the integer i1 */
  Field(r, 1) = Val_int(0);               /* A dummy value
  tail = caml_alloc_small(2, 0);          /* Allocate the other cons cell */
  Field(tail, 0) = Val_int(i2);           /* car = the integer i2 */
  Field(tail, 1) = Val_emptylist;         /* cdr = the empty list [] */
  caml_modify(&amp;Field(r, 1), tail);        /* cdr of the result = tail */
  CAMLreturn (r);
}
</code></pre>
<p>سيكون من غير الصحيح تنفيذ <code>Field(r, 1) = tail</code> مباشرة، لأن تخصيص <code>tail</code> حدث بعد تخصيص <code>r</code>.</p>
<h3 id="2353-pending-actions-and-asynchronous-exceptions-الإجراءات-المعلقة-والاستثناءات-غير-المتزامنة"><bdi>23.5.3 Pending actions and asynchronous exceptions </bdi>(الإجراءات المعلّقة والاستثناءات غير المتزامنة)</h3>
<p>منذ 4.10، دوال التخصيص مضمونة بأن لا تنفّذ أي شيفرة OCaml، بما في ذلك دوال الإنهاء ومعالجات الإشارات والخيوط الأخرى العاملة على النطاق نفسه. بل يُؤجَّل تنفيذها إلى نقطة آمنة لاحقة.</p>
<p>والدالة <code>caml_process_pending_actions</code> من <code>&lt;caml/signals.h&gt;</code> تنفّذ أي معالجات إشارات ودوال إنهاء معلّقة، ونداءات Memprof، والتبديل الاستباقي للخيوط النظامية، وعمليات جمع القمامة الصغرى والكبرى المطلوبة. وبوجه خاص، يمكنها إطلاق استثناءات غير متزامنة وإحداث تغييرات على كومة OCaml من النطاق نفسه. ويُوصى باستدعائها بانتظام عند نقاط آمنة داخل شيفرة C الطويلة غير الحاجبة.</p>
<p>والدالة <code>caml_process_pending_actions_res</code> ترجع الاستثناء بدلًا من إطلاقه مباشرة إلى شيفرة OCaml. ويُمثَّل ذلك بنوع C مختلف، هو <code>caml_result</code> لا <code>value</code>. ويمكن اختبار النتيجة باستعمال <code>caml_result_is_exception</code>، ثم تنفيذ بعض منطق التنظيف، وأخيرًا <code>caml_get_value_or_raise</code> التي ترجع القيمة (وهي هنا مجرد قيمة وحدة مهملة) أو تطلق الاستثناء.</p>
<pre><code class="language-text">    CAMLlocalresult(res);
    ...
    res = caml_process_pending_actions_res();
    if(caml_result_is_exception(res)) {
      ...cleanup...
      (void)caml_get_value_or_raise(res);
    }
</code></pre>
<p>ولمزيد من التفاصيل عن <code>caml_result</code>، انظر القسم 23.7.2.</p>
<h2 id="236-a-complete-example-مثال-كامل"><bdi>23.6 A complete example </bdi>(مثال كامل)</h2>
<p>يوجز هذا القسم كيف يمكن إتاحة دوال مكتبة <code>curses</code> في Unix لبرامج OCaml. أولًا، هذه هي الواجهة <code>curses.ml</code> التي تعرّف العمليات الأوّلية وأنواع البيانات الخاصة بـ <code>curses</code>:</p>
<pre><code class="language-text">(* File curses.ml -- declaration of primitives and data types *)
type window                   (* The type &quot;window&quot; remains abstract *)
external initscr: unit -&gt; window = &quot;caml_curses_initscr&quot;
external endwin: unit -&gt; unit = &quot;caml_curses_endwin&quot;
external refresh: unit -&gt; unit = &quot;caml_curses_refresh&quot;
external wrefresh : window -&gt; unit = &quot;caml_curses_wrefresh&quot;
external newwin: int -&gt; int -&gt; int -&gt; int -&gt; window = &quot;caml_curses_newwin&quot;
external addch: char -&gt; unit = &quot;caml_curses_addch&quot;
external mvwaddch: window -&gt; int -&gt; int -&gt; char -&gt; unit = &quot;caml_curses_mvwaddch&quot;
external addstr: string -&gt; unit = &quot;caml_curses_addstr&quot;
external mvwaddstr: window -&gt; int -&gt; int -&gt; string -&gt; unit
         = &quot;caml_curses_mvwaddstr&quot;
(* lots more omitted *)
</code></pre>
<p>ولترجمة هذه الواجهة:</p>
<pre><code class="language-text">        ocamlc -c curses.ml
</code></pre>
<p>ولتنفيذ هذه الدوال، لا يلزمنا إلا توفير شيفرة الوصلة؛ فالدوال الجوهرية منفَّذة سلفًا في مكتبة <code>curses</code>. وملف شيفرة الوصلة، <code>curses_stubs.c</code>، يبدو كما يلي:</p>
<pre><code class="language-text">/* File curses_stubs.c -- stub code for curses */
#include &lt;curses.h&gt;
#include &lt;caml/mlvalues.h&gt;
#include &lt;caml/memory.h&gt;
#include &lt;caml/alloc.h&gt;
#include &lt;caml/custom.h&gt;

/* Encapsulation of opaque window handles (of type WINDOW *)
   as OCaml custom blocks. */

static struct custom_operations curses_window_ops = {
  &quot;fr.inria.caml.curses_windows&quot;,
  custom_finalize_default,
  custom_compare_default,
  custom_hash_default,
  custom_serialize_default,
  custom_deserialize_default,
  custom_compare_ext_default,
  custom_fixed_length_default
};

/* Accessing the WINDOW * part of an OCaml custom block */
#define Window_val(v) (*((WINDOW **) Data_custom_val(v)))

/* Allocating an OCaml custom block to hold the given WINDOW * */
static value alloc_window(WINDOW * w)
{
  value v = caml_alloc_custom(&amp;curses_window_ops, sizeof(WINDOW *), 0, 1);
  Window_val(v) = w;
  return v;
}

CAMLprim value caml_curses_initscr(value unit)
{
  CAMLparam1 (unit);
  CAMLreturn (alloc_window(initscr()));
}

CAMLprim value caml_curses_endwin(value unit)
{
  CAMLparam1 (unit);
  endwin();
  CAMLreturn (Val_unit);
}

CAMLprim value caml_curses_refresh(value unit)
{
  CAMLparam1 (unit);
  refresh();
  CAMLreturn (Val_unit);
}

CAMLprim value caml_curses_wrefresh(value win)
{
  CAMLparam1 (win);
  wrefresh(Window_val(win));
  CAMLreturn (Val_unit);
}

CAMLprim value caml_curses_newwin(value nlines, value ncols, value x0, value y0)
{
  CAMLparam4 (nlines, ncols, x0, y0);
  CAMLreturn (alloc_window(newwin(Int_val(nlines), Int_val(ncols),
                                  Int_val(x0), Int_val(y0))));
}

CAMLprim value caml_curses_addch(value c)
{
  CAMLparam1 (c);
  addch(Int_val(c));            /* Characters are encoded like integers */
  CAMLreturn (Val_unit);
}

CAMLprim value caml_curses_mvwaddch(value win, value x, value y, value c)
{
  CAMLparam4 (win, x, y, c);
  mvwaddch(Window_val(win), Int_val(x), Int_val(y), Int_val(c));
  CAMLreturn (Val_unit);
}

CAMLprim value caml_curses_addstr(value s)
{
  CAMLparam1 (s);
  addstr(String_val(s));
  CAMLreturn (Val_unit);
}

CAMLprim value caml_curses_mvwaddstr(value win, value x, value y, value s)
{
  CAMLparam4 (win, x, y, s);
  mvwaddstr(Window_val(win), Int_val(x), Int_val(y), String_val(s));
  CAMLreturn (Val_unit);
}

/* This goes on for pages. */
</code></pre>
<p>ويمكن ترجمة الملف <code>curses_stubs.c</code> بـ:</p>
<pre><code class="language-text">        cc -c -I\`ocamlc -where\` curses_stubs.c
</code></pre>
<p>أو، أبسط من ذلك،</p>
<pre><code class="language-text">        ocamlc -c curses_stubs.c
</code></pre>
<p>(عندما يُمرَّر ملف بامتداد <code>.c</code> إلى الأمر <code>ocamlc</code>، فإنه يستدعي مترجم C على ذلك الملف ببساطة، مع الخيار <code>-I</code> الصحيح.)</p>
<p>والآن، هذا برنامج OCaml نموذجي اسمه <code>prog.ml</code> يستعمل الوحدة <code>curses</code>:</p>
<pre><code class="language-text">(* File prog.ml -- main program using curses *)
open Curses;;
let main_window = initscr () in
let small_window = newwin 10 5 20 10 in
  mvwaddstr main_window 10 2 &quot;Hello&quot;;
  mvwaddstr small_window 4 3 &quot;world&quot;;
  refresh();
  Unix.sleep 5;
  endwin()
</code></pre>
<p>ولترجمة هذا البرنامج وربطه، نفّذ:</p>
<pre><code class="language-text">       ocamlc -custom -o prog unix.cma curses.cmo prog.ml curses_stubs.o -cclib -lcurses
</code></pre>
<p>(على بعض الأجهزة، قد تحتاج إلى وضع <code>-cclib -lcurses -cclib -ltermcap</code> أو <code>-cclib -ltermcap</code> بدلًا من <code>-cclib -lcurses</code>.)</p>
<h2 id="237-advanced-topic-callbacks-from-c-to-ocaml-موضوع-متقدم-النداءات-العكسية-من-c-إلى-ocaml"><bdi>23.7 Advanced topic: callbacks from C to OCaml </bdi>(موضوع متقدّم: النداءات العكسية من C إلى OCaml)</h2>
<p>وصفنا حتى الآن كيف تُستدعى دوال C من OCaml. ونوضّح في هذا القسم كيف يمكن لدوال C أن تستدعي دوال OCaml، إمّا كنداءات عكسية (فيستدعي OCaml دالة C التي تستدعي بدورها OCaml)، وإمّا ببرنامج رئيسي مكتوب بلغة C.</p>
<h3 id="2371-applying-ocaml-closures-from-c-تطبيق-إغلاقات-ocaml-من-c"><bdi>23.7.1 Applying OCaml closures from C </bdi>(تطبيق إغلاقات OCaml من C)</h3>
<p>يمكن لدوال C أن تطبّق قيم دوال OCaml (أي الإغلاقات) على قيم OCaml. وتُوفَّر الدوال التالية لتنفيذ هذه التطبيقات:</p>
<ul>
<li>
<p><code>caml_callback(</code><em>f, a</em><code>)</code> تطبّق القيمة الدالية <em>f</em> على القيمة <em>a</em> وترجع القيمة التي ترجعها <em>f</em>.</p>
</li>
<li>
<p><code>caml_callback2(</code><em>f, a, b</em><code>)</code> تطبّق القيمة الدالية <em>f</em> (المفترض أنها دالة OCaml مكَرْيَنة بوسيطين) على <em>a</em> و<em>b</em>.</p>
</li>
<li>
<p><code>caml_callback3(</code><em>f, a, b, c</em><code>)</code> تطبّق القيمة الدالية <em>f</em> (وهي دالة OCaml مكَرْيَنة بثلاثة وسائط) على <em>a</em> و<em>b</em> و<em>c</em>.</p>
</li>
<li>
<p><code>caml_callbackN(</code><em>f, n, args</em><code>)</code> تطبّق القيمة الدالية <em>f</em> على الوسائط <em>n</em> الموجودة في مصفوفة القيم <em>args</em> في C.</p>
</li>
</ul>
<p>وإذا كانت الدالة <em>f</em> لا ترجع، بل تطلق استثناءً يفلت من نطاق التطبيق، فإن هذا الاستثناء يُنشر إلى شيفرة OCaml المحيطة التالية، متجاوزًا شيفرة C. أي إنه إذا استدعت دالة OCaml اسمها <em>f</em> دالة C اسمها <em>g</em> استدعت بدورها دالة OCaml اسمها <em>h</em> أطلقت استثناءً شاردًا، فإن تنفيذ <em>g</em> ينقطع ويُنشر الاستثناء عائدًا إلى <em>f</em>.</p>
<h3 id="2372-camlresult-resource-cleanup-on-ocaml-exceptions-camlresult-تنظيف-الموارد-عند-استثناءات-ocaml"><bdi>23.7.2 caml_result: resource cleanup on OCaml exceptions </bdi>(caml_result: تنظيف الموارد عند استثناءات OCaml)</h3>
<p>إذا أطلقت دالة OCaml المستدعاة بـ <code>caml_callback</code> (أو بـ <code>caml_process_pending_actions</code> كما ذُكر في القسم 23.5.3) استثناءً، فإن المستدعي في C يُقطع فورًا ليعود إلى أقرب معالج استثناءات في OCaml. وهذا غالبًا سلوك خاطئ إذا كان المستدعي في C يحتاج إلى تنفيذ بعض منطق تنظيف الموارد لينتهي على نحو آمن.</p>
<p>وتوفّر واجهة OCaml للأدوات الأجنبية واجهة برمجية بديلة لاستدعاء شيفرة OCaml من C ترجع قيمة من النوع <code>caml_result</code> بدلًا من <code>value</code>. وقيمة C من النوع <code>caml_result</code> هي إمّا قيمة OCaml أرجعتها دالة OCaml على نحو صحيح، وإمّا استثناء OCaml أطلقته دالة OCaml. ويستطيع المستدعي في C تنفيذ أي منطق تنظيف قبل إعادة إطلاق الاستثناء (إن وُجد) أو متابعة الحساب.</p>
<p>ويمكن التعامل مع قيم <code>caml_result</code> بالدوال ووحدات الماكرو التالية:</p>
<ul>
<li>
<p><code>value caml_get_value_or_raise(caml_result</code><em>res</em><code>)</code> (في <code>&lt;caml/fail.h&gt;</code>) ترجع القيمة التي تحويها <em>res</em> أو تعيد إطلاق الاستثناء الذي تحويه. وبوجه خاص، يمكن استعمال <code>(void)caml_get_value_or_raise(res)</code> لتجاهل نتيجة OCaml من النوع <code>unit</code> مع نشر الاستثناءات إلى المستدعي.</p>
</li>
<li>
<p><code>Result_value(value</code><em>v</em><code>)</code> (في <code>&lt;caml/mlvalues.h&gt;</code>) هي النتيجة التي تمثّل إرجاع القيمة <em>v</em>.</p>
</li>
<li>
<p><code>Result_exception(value</code><em>exn</em><code>)</code> (في <code>&lt;caml/mlvalues.h&gt;</code>) هي النتيجة التي تمثّل إطلاق الاستثناء <em>exn</em>.</p>
</li>
<li>
<p><code>int caml_result_is_exception(caml_result</code><em>res</em><code>)</code> (في <code>&lt;caml/mlvalues.h&gt;</code>) صحيحة إذا كانت <em>res</em> تمثّل استثناءً.</p>
</li>
<li>
<p>وحدة الماكرو <code>CAMLlocalresult(foo)</code> (في <code>&lt;caml/memory.h&gt;</code>) هي النظير <code>caml_result</code> لـ <code>CAMLlocal1</code>: فهي تعرّف متغيّرًا محليًا من النوع <code>caml_result</code> يتتبّع جامع القمامة في OCaml محتواه. ومثل <code>CAMLlocal1</code> تمامًا، لا يمكن استعمالها إلا بين وحدة ماكرو <code>CAMLparam</code> ووحدتي الماكرو <code>CAMLreturn</code> أو <code>CAMLreturnT</code>. ولا يوجد نظير لـ <code>CAMLlocal2</code> و<code>CAMLlocal3</code> وغيرهما، لكن يمكن استعمال الوحدة عدة مرات.</p>
</li>
</ul>
<p>وتسهيلًا، عُرِّفت <code>Result_unit</code> بأنها <code>Result_value(Val_unit)</code>.</p>
<p>واصطلاحًا، تُلحق بدوال C التي ترجع نتائج لاحقة <code>_res</code> في أسمائها، مثل <code>caml_callback2_res</code> و<code>caml_process_pending_actions_res</code>.</p>
<p>بعض الأمثلة:</p>
<pre><code class="language-text">#include &lt;caml/mlvalues.h&gt; // for the caml_result type, caml_result_is_exception
#include &lt;caml/memory.h&gt;   // CAMLlocalresult
#include &lt;caml/callback.h&gt; // caml_callback_res
#include &lt;caml/fail.h&gt;     // caml_get_value_or_raise
#include &lt;caml/alloc.h&gt;    // caml_alloc_2

/* This function calls an OCaml callback,
   and returns the value or reraises the exception. */
value logging_callback(value f, value arg) {
  CAMLparam2(f, arg);
  CAMLlocalresult(res);
  printf(&quot;Start callback.\\n&quot;);
  res = caml_callback_res(f, arg);
  printf(&quot;End callback.\\n&quot;);
  CAMLreturn (caml_get_value_or_raise(res));
}

/* This function assumes that the callback returns
   a &#x27;unit&#x27; value and ignores it -- or reraises
   its exception. It must be called by C, as it
   does not return a value, but the caller cannot
   handle exceptions as they are raised directly. */
void logging_unit_callback(value f, value arg) {
  CAMLparam2(f, arg);
  CAMLlocalresult(res);
  printf(&quot;Start unit callback.\\n&quot;);
  res = caml_callback_res(f, arg);
  printf(&quot;End callback.\\n&quot;);
  (void)caml_get_value_or_raise(res);
  CAMLreturn0;
}

/* This function calls a callback on two arguments in turn,
   and returns the pair of values;
   it does not reraise exceptions, but returns a caml_result instead, letting
   its own C caller perform its own cleanup. */
caml_result two_callbacks_res(value f, value arg1, value arg2) {
  CAMLparam3(f, arg1, arg2);
  CAMLlocalresult(res);
  CAMLlocal3(v1, v2, pair);

  res = caml_callback_res(f, arg1);
  // early exit on exception
  if (caml_result_is_exception(res))
    CAMLreturnT(caml_result, res);
  v1 = caml_get_value_or_raise(res);

  res = caml_callback_res(f, arg2);
  if (caml_result_is_exception(res))
    CAMLreturnT(caml_result, res);
  v2 = caml_get_value_or_raise(res);

  // build the pair of values, and
  // wrap it in a caml_result
  pair = caml_alloc_2(0, v1, v2);
  res = Result_value(pair);
  CAMLreturnT(caml_result, res);
}
</code></pre>
<h5><bdi>Compatibility: </bdi>(التوافق:)</h5>
<p>النوع <code>caml_result</code> متوفّر منذ OCaml 5.3. أمّا الإصدارات الأقدم من OCaml فتستعمل مفهومًا غير آمن هو «الاستثناءات المُرمَّزة» (<code>encoded exceptions</code>: لاحقة <code>_exn</code>، وعمليتا <code>Is_exception_result</code> و<code>Extract_exception</code>)، وهي من النوع <code>value</code> لكنها ليست قيم OCaml صحيحة، وقد تُسقط جامع القمامة إذا لم يستخرجها المستدعي فورًا. نوصي بشدّة باستعمال <code>caml_result</code> بدلًا منها، لفصل القيم الصحيحة عن الاستثناءات المتجسّدة بأنواع C متمايزة، لكن المقاربة الأقدم تبقى متاحة للتوافق العكسي.</p>
<h3 id="2373-obtaining-or-registering-ocaml-closures-for-use-in-c-functions-الحصول-على-إغلاقات-ocaml-أو-تسجيلها-لاستعمالها-في-دوال-c"><bdi>23.7.3 Obtaining or registering OCaml closures for use in C functions </bdi>(الحصول على إغلاقات OCaml أو تسجيلها لاستعمالها في دوال C)</h3>
<p>هناك طريقتان للحصول على قيم دوال OCaml (الإغلاقات) لتمريرها إلى دوال <code>callback</code> الموصوفة أعلاه. إحداهما تمرير دالة OCaml وسيطًا إلى عملية أوّلية. فمثلًا، إذا كان الشيفرة OCaml تحتوي التصريح</p>
<pre><code class="language-text">    external apply : (&#x27;a -&gt; &#x27;b) -&gt; &#x27;a -&gt; &#x27;b = &quot;caml_apply&quot;
</code></pre>
<p>فيمكن كتابة وصلة C المقابلة على النحو التالي:</p>
<pre><code class="language-text">    CAMLprim value caml_apply(value vf, value vx)
    {
      CAMLparam2(vf, vx);
      CAMLlocal1(vy);
      vy = caml_callback(vf, vx);
      CAMLreturn(vy);
    }
</code></pre>
<p>والاحتمال الآخر هو استعمال آلية التسجيل التي يوفّرها OCaml. تمكّن آلية التسجيل هذه شيفرة OCaml من تسجيل دوال OCaml تحت اسم عام، وشيفرة C من استرجاع الإغلاق المقابل بهذا الاسم العام.</p>
<p>في جانب OCaml، يتم التسجيل بتقييم <code>Callback.register</code> <em>n</em> <em>v</em>. هنا <em>n</em> هو الاسم العام (سلسلة اعتباطية) و<em>v</em> قيمة OCaml. فمثلًا:</p>
<pre><code class="language-text">    let f x = print_string &quot;f is applied to &quot;; print_int x; print_newline()
    let _ = Callback.register &quot;test function&quot; f
</code></pre>
<p>وفي جانب C، يُحصل على مؤشّر إلى القيمة المسجَّلة تحت الاسم <em>n</em> باستدعاء <code>caml_named_value(</code><em>n</em><code>)</code>. ثم يجب إلغاء إشارة المؤشّر المُعاد لاسترداد قيمة OCaml الفعلية. وإذا لم تكن هناك قيمة مسجَّلة تحت الاسم <em>n</em>، يُعاد المؤشّر الفارغ. فمثلًا، هذا غلاف C يستدعي دالة OCaml <code>f</code> أعلاه:</p>
<pre><code class="language-text">    void call_caml_f(int arg)
    {
        caml_callback(*caml_named_value(&quot;test function&quot;), Val_int(arg));
    }
</code></pre>
<p>المؤشّر الذي يعيده <code>caml_named_value</code> ثابت ويمكن تخزينه بأمان في متغيّر C لتفادي تكرار البحث بالاسم. أمّا القيمة التي يشير إليها فلا يمكن تغييرها من C. لكنها قد تتغيّر أثناء جمع القمامة، لذا يجب إعادة حسابها دائمًا عند موضع الاستعمال. وهذا البديل الأكثر كفاءة من <code>call_caml_f</code> أعلاه يستدعي <code>caml_named_value</code> مرّة واحدة فقط:</p>
<pre><code class="language-text">    void call_caml_f(int arg)
    {
        static const value * closure_f = NULL;
        if (closure_f == NULL) {
            /* First time around, look up by name */
            closure_f = caml_named_value(&quot;test function&quot;);
        }
        caml_callback(*closure_f, Val_int(arg));
    }
</code></pre>
<h3 id="2374-registering-ocaml-exceptions-for-use-in-c-functions-تسجيل-استثناءات-ocaml-لاستعمالها-في-دوال-c"><bdi>23.7.4 Registering OCaml exceptions for use in C functions </bdi>(تسجيل استثناءات OCaml لاستعمالها في دوال C)</h3>
<p>يمكن أيضًا استعمال آلية التسجيل الموصوفة أعلاه لنقل بواني الاستثناءات من OCaml إلى C. فشيفرة OCaml تسجّل باني الاستثناء بتقييم <code>Callback.register_exception</code> <em>n</em> <em>exn</em>، حيث <em>n</em> اسم اعتباطي و<em>exn</em> قيمة استثناء تحمل باني الاستثناء المطلوب تسجيله. فمثلًا:</p>
<pre><code class="language-text">    exception Error of string
    let _ = Callback.register_exception &quot;test exception&quot; (Error &quot;any string&quot;)
</code></pre>
<p>ثم تستطيع شيفرة C استرداد باني الاستثناء باستعمال <code>caml_named_value</code> وتمريره وسيطًا أوّلًا إلى الدوال <code>raise_constant</code> و<code>raise_with_arg</code> و<code>raise_with_string</code> (الموصوفة في القسم 23.4.5) لرفع الاستثناء فعلًا. فمثلًا، هذه دالة C ترفع الاستثناء <code>Error</code> بالوسيط المعطى:</p>
<pre><code class="language-text">    void raise_error(char * msg)
    {
        caml_raise_with_string(*caml_named_value(&quot;test exception&quot;), msg);
    }
</code></pre>
<h3 id="2375-main-program-in-c-البرنامج-الرئيسي-في-c"><bdi>23.7.5 Main program in C </bdi>(البرنامج الرئيسي في C)</h3>
<p>في التشغيل العادي، يبدأ برنامج مختلط من OCaml وC بتنفيذ شيفرة تهيئة OCaml، التي قد تنتقل بعدها إلى استدعاء دوال C. نقول إنّ البرنامج الرئيسي هو شيفرة OCaml. وفي بعض التطبيقات، يُستحسن أن تؤدّي شيفرة C دور البرنامج الرئيسي، ف تستدعي دوال OCaml عند الحاجة. ويمكن تحقيق ذلك على النحو التالي:</p>
<ul>
<li>
<p>يجب أن يوفّر الجزء المكتوب بـ C دالة <code>main</code>، فتحلّ محلّ دالة <code>main</code> الافتراضية التي يوفّرها نظام تشغيل OCaml. يبدأ التنفيذ في دالة <code>main</code> التي يعرّفها المستخدم، تمامًا كما في برنامج C عادي.</p>
</li>
<li>
<p>في مرحلة ما، يجب أن تستدعي شيفرة C الدالة <code>caml_main(argv)</code> لتهيئة شيفرة OCaml. والوسيط <code>argv</code> مصفوفة C من السلاسل (من النوع <code>char **</code>)، تنتهي بمؤشّر <code>NULL</code>، وتمثّل وسائط سطر الأوامر كما تُمرَّر وسيطًا ثانيًا إلى <code>main</code>. وستُهيَّأ مصفوفة OCaml المسماة <code>Sys.argv</code> من هذا الوسيط. وفي حالة مترجم الشيفرة البايتية، يُراجع أيضًا <code>argv[0]</code> و<code>argv[1]</code> للعثور على الملف الذي يحتوي الشيفرة البايتية.</p>
</li>
<li>
<p>يستدعي <code>caml_main</code> تهيئة نظام تشغيل OCaml، ويحمّل الشيفرة البايتية (في حالة مترجم الشيفرة البايتية)، وينفّذ شيفرة التهيئة في برنامج OCaml. وتلك الشيفرة، في العادة، تسجّل دوال الاستدعاء الراجع باستعمال <code>Callback.register</code>. وبمجرّد انتهاء شيفرة تهيئة OCaml، تعود السيطرة إلى شيفرة C التي استدعت <code>caml_main</code>.</p>
</li>
<li>
<p>بعد ذلك يمكن لشيفرة C أن تستدعي دوال OCaml بآلية الاستدعاء الراجع (انظر القسم 23.7.1).</p>
</li>
</ul>
<h3 id="2376-embedding-the-ocaml-code-in-the-c-code-تضمين-شيفرة-ocaml-في-شيفرة-c"><bdi>23.7.6 Embedding the OCaml code in the C code </bdi>(تضمين شيفرة OCaml في شيفرة C)</h3>
<p>مترجم الشيفرة البايتية في نمط نظام التشغيل المخصّص (<code>ocamlc -custom</code>) يُلحق الشيفرة البايتية عادةً بالملف التنفيذي الذي يحتوي نظام التشغيل المخصّص. ولهذا نتيجتان. الأولى أنّ خطوة الربط النهائية يجب أن ينفّذها <code>ocamlc</code>. والثانية أنّ مكتبة تشغيل OCaml يجب أن تستطيع العثور على اسم الملف التنفيذي من وسائط سطر الأوامر. وعند استعمال <code>caml_main(argv)</code> كما في القسم 23.7.5، يعني ذلك أنّ <code>argv[0]</code> أو <code>argv[1]</code> يجب أن يحتوي اسم الملف التنفيذي.</p>
<p>وثمّة بديل هو تضمين الشيفرة البايتية في شيفرة C. وقد وُضع الخياران <code>-output-obj</code> و<code>-output-complete-obj</code> في <code>ocamlc</code> لهذا الغرض. فهما يجعلان مترجم <code>ocamlc</code> يُخرج ملف كائن C (ملف <code>.o</code>، و<code>.obj</code> في ويندوز) يحتوي الشيفرة البايتية للجزء المكتوب بـ OCaml من البرنامج، إضافةً إلى دالة <code>caml_startup</code>. أمّا ملف كائن C الذي ينتجه <code>ocamlc -output-complete-obj</code> فيحتوي كذلك نظام التشغيل ومكتبات الربط التلقائي. ثم يمكن ربط ملف كائن C الذي ينتجه <code>ocamlc -output-obj</code> أو <code>ocamlc -output-complete-obj</code> بشيفرة C باستعمال مترجم C المعتاد، أو تخزينه في مكتبة C.</p>
<p>ويجب استدعاء الدالة <code>caml_startup</code> من برنامج C الرئيسي لتهيئة نظام تشغيل OCaml وتنفيذ شيفرة تهيئة OCaml. ومثل <code>caml_main</code>، تأخذ وسيطًا واحدًا هو <code>argv</code> يحتوي وسائط سطر الأوامر. وعلى خلاف <code>caml_main</code>، لا يُستعمل هذا الوسيط <code>argv</code> إلا لتهيئة <code>Sys.argv</code>، لا للعثور على اسم الملف التنفيذي.</p>
<p>وإذا نجم استثناء عن مهيّئ وحدة من المستوى الأعلى، ف إنّ <code>caml_startup</code> تستدعي معالج الاستثناءات غير الملتقَطة (أو تدخل المنقّح، إذا كان التشغيل تحت ocamldebug). ويمكن التقاط تلك الاستثناءات في شيفرة C باستعمال الدالة <code>caml_startup_exn</code> بدلًا منها وفحص النتيجة بـ <code>Is_exception_result</code> (متبوعةً بـ <code>Extract_exception</code> عند الاقتضاء).</p>
<p>ويمكن استعمال الخيارين <code>-output-obj</code> و<code>-output-complete-obj</code> للحصول على ملف مصدر C أيضًا. والأهمّ من ذلك أنّ هذين الخيارين يستطيعان إنتاج مكتبة مشتركة (ملف <code>.so</code>، و<code>.dll</code> في ويندوز) تحتوي شيفرة OCaml ونظام تشغيل OCaml وأيّ شيفرة C ساكنة أخرى تُعطى إلى <code>ocamlc</code> (<code>.o</code> و<code>.a</code>، أو <code>.obj</code> و<code>.lib</code> على الترتيب). وهذا الاستعمال للخيارين شبيه جدًّا بخطوة ربط عادية، لكنه بدلًا من إنتاج برنامج رئيسي يشغّل شيفرة OCaml تلقائيًا، ينتج مكتبة مشتركة تستطيع تشغيل شيفرة OCaml عند الطلب. والسلوكات الثلاثة الممكنة للخيارين (إنتاج مصدر C بامتداد <code>.c</code>، أو ملف كائن C بامتداد <code>.o</code>، أو مكتبة مشتركة بامتداد <code>.so</code>) تُختار حسب امتداد الملف الناتج (المعطى بـ <code>-o</code>).</p>
<p>ويدعم مترجم الشيفرة الأصلية <code>ocamlopt</code> الخيارين <code>-output-obj</code> و<code>-output-complete-obj</code> أيضًا، فيُخرج ملف كائن C أو مكتبة مشتركة تحتوي الشيفرة الأصلية لكل وحدات OCaml المذكورة في سطر الأوامر، إضافةً إلى شيفرة بدء OCaml. ويتم التهيئة باستدعاء <code>caml_startup</code> (أو <code>caml_startup_exn</code>) كما في حالة مترجم الشيفرة البايتية. والملف الذي ينتجه <code>ocamlopt -output-complete-obj</code> يحتوي كذلك نظام التشغيل ومكتبات الربط التلقائي.</p>
<p>ولخطوة الربط النهائية، إضافةً إلى ملف الكائن الذي ينتجه <code>-output-obj</code>، ستحتاج إلى توفير مكتبة تشغيل OCaml (<code>libcamlrun.a</code> للشيفرة البايتية، و<code>libasmrun.a</code> للشيفرة الأصلية)، وكل مكتبات C التي تتطلّبها مكتبات OCaml المستعملة. فمثلًا، افترض أنّ الجزء المكتوب بـ OCaml من برنامجك يستعمل مكتبة Unix. مع <code>ocamlc</code> ينبغي أن تفعل:</p>
<pre><code class="language-text">        ocamlc -output-obj -o camlcode.o unix.cma other .cmo and .cma files
        cc -o myprog C objects and libraries \\
           camlcode.o -L‘ocamlc -where‘ -lunix -lcamlrun
</code></pre>
<p>ومع <code>ocamlopt</code> ينبغي أن تفعل:</p>
<pre><code class="language-text">        ocamlopt -output-obj -o camlcode.o unix.cmxa other .cmx and .cmxa files
        cc -o myprog C objects and libraries \\
           camlcode.o -L‘ocamlc -where‘ -lunix -lasmrun
</code></pre>
<p>ولخطوة الربط النهائية، إضافةً إلى ملف الكائن الذي ينتجه <code>-output-complete-obj</code>، لن يبقى عليك إلا توفير مكتبات C التي يتطلّبها نظام تشغيل OCaml.</p>
<p>فمثلًا، افترض أنّ الجزء المكتوب بـ OCaml من برنامجك يستعمل مكتبة Unix. مع <code>ocamlc</code> ينبغي أن تفعل:</p>
<pre><code class="language-text">        ocamlc -output-complete-obj -o camlcode.o unix.cma other .cmo and .cma files
        cc -o myprog C objects and libraries \\
           camlcode.o C libraries required by the runtime, eg -lm  -ldl -lcurses -lpthread
</code></pre>
<p>ومع <code>ocamlopt</code> ينبغي أن تفعل:</p>
<pre><code class="language-text">        ocamlopt -output-complete-obj -o camlcode.o unix.cmxa other .cmx and .cmxa files
        cc -o myprog C objects and libraries \\
           camlcode.o C libraries required by the runtime, eg -lm -ldl
</code></pre>
<h5><bdi>Warning: </bdi>(تحذير:)</h5>
<p>في بعض المنافذ، تُشترط خيارات خاصة في خطوة الربط النهائية التي تربط ملف الكائن الناتج عن الخيارين <code>-output-obj</code> و<code>-output-complete-obj</code> بباقي البرنامج. وتُعرض تلك الخيارات في ملف التهيئة <code>Makefile.config</code> الذي يولّده بناء OCaml، في المتغيّر <code>OC_LDFLAGS</code>.</p>
<ul>
<li>
<p>ويندوز مع مترجم MSVC: ملفّات الكائن التي ينتجها OCaml مُترجمة بالعلم <code>/MD</code>، لذا يجب أن تُترجم كل ملفات الكائن الأخرى المربوطة معها بالعلم <code>/MD</code> أيضًا.</p>
</li>
<li>
<p>سائر الأنظمة: قد تحتاج إلى إضافة <code>-lm</code> أو <code>-ldl</code> أو كليهما، حسب نظام تشغيلك ومترجم C لديك.</p>
</li>
</ul>
<h5><bdi>Stack backtraces. </bdi>(آثار المكدّس العكسية.)</h5>
<p>حين تُضمَّن شيفرة OCaml البايتية الناتجة عن <code>ocamlc -g</code> في برنامج C، لا تُضمَّن معلومات تنقيح، فيستحيل لذلك طباعة آثار المكدّس العكسية عند الاستثناءات غير الملتقَطة. وهذا لا ينطبق حين تُضمَّن الشيفرة الأصلية الناتجة عن <code>ocamlopt -g</code> في برنامج C: فمعلومات الآثار العكسية متوفّرة، لكنّ آلية الأثر العكسي يجب تشغيلها برمجيًا. ويمكن تحقيق ذلك من جانب OCaml باستدعاء <code>Printexc.record_backtrace true</code> في تهيئة إحدى وحدات OCaml. ويمكن أيضًا تحقيقه من جانب C باستدعاء <code>caml_record_backtraces(1);</code> في شيفرة الوصل بين OCaml وC. (والدالة <code>caml_record_backtraces</code> مصرَّح بها في <code>&lt;caml/backtrace.h&gt;</code>)</p>
<h5><bdi>Unloading the runtime. </bdi>(تفريغ نظام التشغيل من الذاكرة.)</h5>
<p>إذا كانت المكتبة المشتركة الناتجة عن <code>-output-obj</code> ستُحمَّل وتُفرَّغ مرارًا في عملية واحدة، فيجب الحرص على تفريغ نظام تشغيل OCaml صراحةً، لتفادي تسرّبات متنوّعة في موارد النظام.</p>
<p>ومنذ الإصدار 4.05، يمكن استعمال الدالة <code>caml_shutdown</code> لإيقاف نظام التشغيل على نحو رشيق، وهو ما يعادل ما يلي:</p>
<ul>
<li>
<p>تشغيل الدوال المسجَّلة بـ <code>Stdlib.at_exit</code>.</p>
</li>
<li>
<p>إطلاق إنهاء الكتل المخصّصة المخصَّصة (انظر القسم 23.9). فمثلًا، تمثّل <code>Stdlib.in_channel</code> و<code>Stdlib.out_channel</code> كتلتين مخصّصتين تُغلِّفان واصفات ملفات يجب تحريرها.</p>
</li>
<li>
<p>تفريغ المكتبات المشتركة التابعة التي حمّلها نظام التشغيل، بما فيها إضافات <code>dynlink</code>.</p>
</li>
<li>
<p>تحرير كتل الذاكرة التي خصّصها نظام التشغيل بـ <code>malloc</code>. وداخل عمليات C الأوّلية، يُنصح باستعمال دوال <code>caml_stat_*</code> من <code>&lt;caml/memory.h&gt;</code> لإدارة الكتل الساكنة (أي غير المتحرّكة) من ذاكرة الكومة، لأنّ كل الكتل المخصَّصة بهذه الدوال يحرّرها <code>caml_shutdown</code> تلقائيًا. ولضمان التوافق مع وصلات C قديمة استعملت <code>caml_stat_*</code> استعمالًا خاطئًا، لا يُفعَّل هذا السلوك إلا إذا بدأ نظام التشغيل بالدالة المخصّصة <code>caml_startup_pooled</code>.</p>
</li>
</ul>
<p>ولأنّ المكتبة المشتركة قد يكون لها عدّة عملاء في الوقت نفسه، فقد جُعل <code>caml_startup</code> (و<code>caml_startup_pooled</code>) قابلًا للاستدعاء عدّة مرّات، بشرط أن يقترن كل استدعاء منها باستدعاء مقابل لـ <code>caml_shutdown</code> (على نحو متداخل). ويُفرَّغ نظام التشغيل بمجرّد ألّا تبقى استدعاءات معلّقة لـ <code>caml_startup</code>.</p>
<p>وبمجرّد تفريغ نظام التشغيل، لا يمكن تشغيله مرّة أخرى دون إعادة تحميل المكتبة المشتركة وإعادة تهيئة بياناتها الساكنة. ولذلك فإنّ هذه الميزة، في الوقت الحالي، لا تُفيد إلا في بناء مكتبات مشتركة قابلة لإعادة التحميل.</p>
<h5><bdi>Unix signal handling. </bdi>(معالجة إشارات Unix.)</h5>
<p>حسب منصّة الهدف ونظام التشغيل، قد يثبّت نظام التشغيل للشيفرة الأصلية معالجات لإشارة واحدة أو أكثر من الإشارات <code>SIGSEGV</code> و<code>SIGTRAP</code> و<code>SIGFPE</code> عند استدعاء <code>caml_startup</code>، ويعيد هذه الإشارات إلى سلوكاتها الافتراضية عند استدعاء <code>caml_shutdown</code>. وعلى البرنامج الرئيسي المكتوب بـ C ألّا يحاول معالجة هذه الإشارات بنفسه.</p>
<h2 id="238-advanced-example-with-callbacks-مثال-متقدم-بالاستدعاءات-الراجعة"><bdi>23.8 Advanced example with callbacks </bdi>(مثال متقدّم بالاستدعاءات الراجعة)</h2>
<p>يوضّح هذا القسم تسهيلات الاستدعاء الراجع الموصوفة في القسم 23.7. سنُغلِّف بعض دوال OCaml بحيث يمكن ربطها بشيفرة C واستدعاؤها من C كأيّ دالة C أخرى. والدوال المذكورة معرَّفة في المصدر OCaml التالي <code>mod.ml</code>:</p>
<pre><code class="language-text">(* File mod.ml -- some &quot;useful&quot; OCaml functions *)

let rec fib n = if n &lt; 2 then n else fib(n-1) + fib(n-2)

let format_result n = Printf.sprintf &quot;Result is: %d\\n&quot; n

(* Export those two functions to C *)

let _ = Callback.register &quot;fib&quot; fib
let _ = Callback.register &quot;format_result&quot; format_result
</code></pre>
<p>وهذه شيفرة وصلة C لاستدعاء تلك الدوال من C:</p>
<pre><code class="language-text">/* File modwrap.c -- wrappers around the OCaml functions */

#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#include &lt;caml/mlvalues.h&gt;
#include &lt;caml/callback.h&gt;

int fib(int n)
{
  static const value * fib_closure = NULL;
  if (fib_closure == NULL) fib_closure = caml_named_value(&quot;fib&quot;);
  return Int_val(caml_callback(*fib_closure, Val_int(n)));
}

char * format_result(int n)
{
  static const value * format_result_closure = NULL;
  if (format_result_closure == NULL)
    format_result_closure = caml_named_value(&quot;format_result&quot;);
  return strdup(String_val(caml_callback(*format_result_closure, Val_int(n))));
  /* We copy the C string returned by String_val to the C heap
     so that it remains valid after garbage collection. */
}
</code></pre>
<p>نترجم الآن شيفرة OCaml إلى ملف كائن C ونضعه في مكتبة C مع شيفرة الوصلة في <code>modwrap.c</code> ونظام تشغيل OCaml:</p>
<pre><code class="language-text">        ocamlc -custom -output-obj -o modcaml.o mod.ml
        ocamlc -c modwrap.c
        cp \`ocamlc -where\`/libcamlrun.a mod.a &amp;&amp; chmod +w mod.a
        ar r mod.a modcaml.o modwrap.o
</code></pre>
<p>(يمكن أيضًا استعمال <code>ocamlopt -output-obj</code> بدلًا من <code>ocamlc -custom -output-obj</code>. وفي هذه الحالة، استبدل <code>libcamlrun.a</code> (مكتبة تشغيل الشيفرة البايتية) بـ <code>libasmrun.a</code> (مكتبة تشغيل الشيفرة الأصلية).)</p>
<p>والآن يمكننا استعمال الدالتين <code>fib</code> و<code>format_result</code> في أيّ برنامج C، كأيّ دالتين C عاديتين. تذكّر فقط أن تستدعي <code>caml_startup</code> (أو <code>caml_startup_exn</code>) مرّة واحدة قبل ذلك.</p>
<pre><code class="language-text">/* File main.c -- a sample client for the OCaml functions */

#include &lt;stdio.h&gt;
#include &lt;caml/callback.h&gt;

extern int fib(int n);
extern char * format_result(int n);

int main(int argc, char ** argv)
{
  int result;

  /* Initialize OCaml code */
  caml_startup(argv);
  /* Do some computation */
  result = fib(10);
  printf(&quot;fib(10) = %s\\n&quot;, format_result(result));
  return 0;
}
</code></pre>
<p>ولبناء البرنامج كلّه، ما عليك إلا استدعاء مترجم C على النحو التالي:</p>
<pre><code class="language-text">        cc -o prog -I \`ocamlc -where\` main.c mod.a -lcurses
</code></pre>
<p>(في بعض الأجهزة، قد تحتاج إلى وضع <code>-ltermcap</code> أو <code>-lcurses -ltermcap</code> بدلًا من <code>-lcurses</code>.)</p>
<h2 id="239-advanced-topic-custom-blocks-موضوع-متقدم-الكتل-المخصصة"><bdi>23.9 Advanced topic: custom blocks </bdi>(موضوع متقدّم: الكتل المخصّصة)</h2>
<p>تبدأ الكتل ذات الوسم <code>Custom_tag</code> بمؤشّر إلى <code>struct</code> في C من النوع <code>struct custom_operations</code>، يربط دوال إنهاء ومقارنة وتجزئة وتسلسل وفكّ تسلسل يوفّرها المستخدم لهذه الكتلة.</p>
<p>وبعد هذا المؤشّر إلى العمليات المخصّصة، يمكن أن توجد بيانات اعتباطية من صفر أو واحد أو أكثر من الكلمات، يحدّد المستخدم دلالتها (فمثلًا قد تكون مجرّد مؤشّر إلى <code>struct</code> في C، أو <code>struct</code> في C نفسه). استعمل <code>Data_custom_val</code> على قيمة الكتلة للحصول على مؤشّر إلى بداية هذه البيانات الاعتباطية.</p>
<h3 id="2391-the-struct-customoperations-البنية-struct-customoperations"><bdi>23.9.1 The struct custom_operations </bdi>(البنية struct custom_operations)</h3>
<p>البنية <code>struct custom_operations</code> معرَّفة في <code>&lt;caml/custom.h&gt;</code> وتحتوي الحقول التالية:</p>
<ul>
<li>
<p><code>char *identifier</code> سلسلة محارف منتهية بالصفر، تُستعمل معرّفًا لعمليات التسلسل وفكّ التسلسل.</p>
</li>
<li>
<p><code>void (*finalize)(value v)</code> يحتوي الحقل <code>finalize</code> مؤشّرًا إلى دالة C تُستدعى حين تصبح الكتلة غير قابلة للوصول وتوشك على الاسترجاع. وتُمرَّر الكتلة وسيطًا أوّلًا إلى الدالة. ويمكن أيضًا أن يكون الحقل <code>finalize</code> مساويًا لـ <code>custom_finalize_default</code> للإشارة إلى عدم ربط أيّ دالة إنهاء بالكتلة. لاحظ التنبيه أدناه: فهناك قيود كثيرة على سلوك دوال الإنهاء هذه للكتل المخصّصة. ولمزيد من القوّة والمرونة في الإنهاء، استعمل <code>Gc.finalise</code> (انظر <code>Gc</code>).</p>
</li>
<li>
<p><code>int (*compare)(value v1, value v2)</code> يحتوي الحقل <code>compare</code> مؤشّرًا إلى دالة C تُستدعى كلّما قُورنت كتلتان مخصّصتان بمعاملات المقارنة العامة في OCaml (<code>=</code> و<code>&lt;&gt;</code> و<code>&lt;=</code> و<code>&gt;=</code> و<code>&lt;</code> و<code>&gt;</code> و<code>compare</code>). وينبغي أن تعيد دالة C القيمة 0 إذا كانت البيانات في الكتلتين متساوية بنيويًا، وعددًا صحيحًا سالبًا إذا كانت بيانات الكتلة الأولى أصغر من بيانات الثانية، وعددًا صحيحًا موجبًا إذا كانت بيانات الأولى أكبر من الثانية.</p>
</li>
</ul>
<p>ويمكن ضبط الحقل <code>compare</code> على <code>custom_compare_default</code>؛ ودالة المقارنة الافتراضية هذه ترفع <code>Failure</code> فحسب.</p>
<ul>
<li><code>int (*compare_ext)(value v1, value v2)</code> (منذ 3.12.1) يحتوي الحقل <code>compare_ext</code> مؤشّرًا إلى دالة C تُستدعى كلّما قُورنت كتلة مخصّصة وعدد صحيح غير معلَّب بمعاملات المقارنة العامة في OCaml (<code>=</code> و<code>&lt;&gt;</code> و<code>&lt;=</code> و<code>&gt;=</code> و<code>&lt;</code> و<code>&gt;</code> و<code>compare</code>). وكما في حالة الحقل <code>compare</code>، ينبغي أن تعيد دالة C القيمة 0 إذا كان الوسيطان متساويين بنيويًا، وعددًا صحيحًا سالبًا إذا كان الوسيط الأول أصغر من الثاني، وعددًا صحيحًا موجبًا إذا كان الأول أكبر من الثاني.</li>
</ul>
<p>ويمكن ضبط الحقل <code>compare_ext</code> على <code>custom_compare_ext_default</code>؛ ودالة المقارنة الافتراضية هذه ترفع <code>Failure</code> فحسب.</p>
<ul>
<li><code>intnat (*hash)(value v)</code> يحتوي الحقل <code>hash</code> مؤشّرًا إلى دالة C تُستدعى كلّما طُبِّق معامل التجزئة العام في OCaml (انظر الوحدة <code>Hashtbl</code>) على كتلة مخصّصة. ويمكن لدالة C أن تعيد عددًا صحيحًا اعتباطيًا يمثّل قيمة تجزئة البيانات في الكتلة المخصّصة المعطاة. ويجب أن تكون قيمة التجزئة متوافقة مع دالة <code>compare</code>، بمعنى أنّ بياناتين متساويتين بنيويًا (أي كتلتين مخصّصتين تعيد <code>compare</code> لهما 0) يجب أن تكون لهما قيمة التجزئة نفسها.</li>
</ul>
<p>ويمكن ضبط الحقل <code>hash</code> على <code>custom_hash_default</code>، وفي هذه الحالة تُهمَل الكتلة المخصّصة أثناء حساب التجزئة.</p>
<ul>
<li><code>void (*serialize)(value v, uintnat * bsize_32, uintnat * bsize_64)</code> يحتوي الحقل <code>serialize</code> مؤشّرًا إلى دالة C تُستدعى كلّما احتاجت الكتلة المخصّصة إلى تسلسل (تصريف) باستعمال الدالتين <code>output_value</code> أو <code>Marshal.to_...</code>. فبالنسبة إلى كتلة مخصّصة، تكتب تلك الدوال أوّلًا معرّف الكتلة (كما يعطيه الحقل <code>identifier</code>) في مجرى الخَرْج، ثم تستدعي دالة <code>serialize</code> التي يوفّرها المستخدم. وتلك الدالة مسؤولة عن كتابة البيانات في الكتلة المخصّصة، باستعمال دوال <code>serialize_...</code> المعرَّفة في <code>&lt;caml/intext.h&gt;</code> والمذكورة في القسم 23.9.4. ثم يجب على دالة <code>serialize</code> التي يوفّرها المستخدم أن تخزّن في وسيطيها <code>bsize_32</code> و<code>bsize_64</code> حجمي الجزء الخاص بالبيانات في الكتلة المخصّصة بالبايت، على معمارية 32 بت وعلى معمارية 64 بت على التوالي.</li>
</ul>
<p>ويمكن ضبط الحقل <code>serialize</code> على <code>custom_serialize_default</code>، وفي هذه الحالة يُرفع الاستثناء <code>Failure</code> عند محاولة تسلسل الكتلة المخصّصة.</p>
<ul>
<li><code>uintnat (*deserialize)(void * dst)</code> يحتوي الحقل <code>deserialize</code> مؤشّرًا إلى دالة C تُستدعى كلّما احتاجت كتلة مخصّصة ذات المعرّف <code>identifier</code> إلى فكّ تسلسل (إلغاء تصريف) باستعمال الدالتين <code>input_value</code> أو <code>Marshal.from_...</code>. وهذه الدالة التي يوفّرها المستخدم مسؤولة عن قراءة البيانات التي كتبتها عملية <code>serialize</code>، باستعمال دوال <code>deserialize_...</code> المعرَّفة في <code>&lt;caml/intext.h&gt;</code> والمذكورة في القسم 23.9.4. ثم يجب عليها إعادة بناء الجزء الخاص بالبيانات في الكتلة المخصّصة وتخزينه في المؤشّر المعطى في الوسيط <code>dst</code>. وأخيرًا، تعيد حجم الجزء الخاص بالبيانات في الكتلة المخصّصة بالبايت. ويجب أن يكون هذا الحجم مطابقًا للنتيجة <code>bsize_32</code> لعملية <code>serialize</code> إذا كانت المعمارية 32 بت، أو لـ <code>bsize_64</code> إذا كانت 64 بت.</li>
</ul>
<p>ويمكن ضبط الحقل <code>deserialize</code> على <code>custom_deserialize_default</code> للإشارة إلى أنّ فكّ التسلسل غير مدعوم. وفي هذه الحالة، لا تسجّل <code>struct custom_operations</code> عند مفكّك التسلسل باستعمال <code>register_custom_operations</code> (انظر أدناه).</p>
<ul>
<li><code>const struct custom_fixed_length* fixed_length</code> (منذ 4.08.0) يُحجز عادةً في الخَرْج المسلسَل فراغ لكتابة الحقلين <code>bsize_32</code> و<code>bsize_64</code> اللذين تعيدهما <code>serialize</code>. لكن بالنسبة إلى الكتل المخصّصة القصيرة جدًّا، قد يكون هذا الفراغ أكبر من البيانات نفسها! وكتحسين للمساحة، إذا كانت <code>serialize</code> تعيد دائمًا القيمتين نفسيهما لـ <code>bsize_32</code> و<code>bsize_64</code>، فيمكن تحديد هاتين القيمتين في البنية <code>fixed_length</code>، فلا تستهلكان مساحة في الخَرْج المسلسَل.</li>
</ul>
<p><em>تنبيه</em>: الدوال <code>finalize</code> و<code>compare</code> و<code>hash</code> و<code>serialize</code> و<code>deserialize</code> المرتبطة بوصفات الكتل المخصّصة لا يُسمح لها إلا بتفاعل محدود مع نظام تشغيل OCaml. فلا تستدعِ داخلها أيًّا من دوال التخصيص في OCaml، ولا تنفّذ أيّ استدعاء راجع إلى شيفرة OCaml أو تسمح بذلك (فمثلًا لا تستدعِ <code>caml_release_runtime_system()</code>). ولا تستعمل <code>CAMLparam</code> لتسجيل وسائط تلك الدوال، ولا <code>CAMLlocal</code> لتسجيل متغيّراتها المحلية، ولا <code>CAMLreturn</code> لإعادة النتيجة. ولا ترفع استثناءات. وللإبلاغ عن خطأ أثناء فكّ التسلسل، استعمل <code>caml_deserialize_error</code>، ويجوز لدالتي <code>serialize</code> و<code>deserialize</code> أن تستعملا بحرّية الدوال من القسم 23.9.4. وهناك قيود صارمة خصوصًا على سلوك دوال الإنهاء الخاصة بالكتل المخصّصة. فإضافةً إلى القيود أعلاه، يجب على دوال الإنهاء ألّا تصل إلى كومة OCaml، ولا تغيّر الكومة أو أيّ ذاكرة يمكن الوصول إليها من جذور جامع القمامة في OCaml. لكن لاحظ أنّ دوال <code>finalize</code> يجوز لها أن تستعمل بحرّية <code>caml_remove_global_root</code> و<code>caml_remove_generational_global_root</code>. وباختصار، إذا فعلت دالة إنهاء كتلة مخصّصة أيّ شيء بالقيمة التي تتلقّاها غير استدعاء <code>Data_custom_val</code> عليها، فمن المحتمل جدًّا أنها غير آمنة. وعند الشكّ، اختر الحذر.</p>
<h3 id="2392-allocating-custom-blocks-تخصيص-الكتل-المخصصة"><bdi>23.9.2 Allocating custom blocks </bdi>(تخصيص الكتل المخصّصة)</h3>
<p>يجب تخصيص الكتل المخصّصة عبر <code>caml_alloc_custom</code> أو <code>caml_alloc_custom_mem</code>:</p>
<p>تستدعى <code>caml_alloc_custom(</code><em>ops</em><code>,</code> <em>size</em><code>,</code> <em>used</em><code>,</code> <em>max</em><code>)</code> وتعيد كتلة مخصّصة جديدة فيها متّسع لـ <em>size</em> بايت من بيانات المستخدم، وعملياتها المرتبطة معطاة بـ <em>ops</em> (مؤشّر إلى <code>struct custom_operations</code>، يُخصَّص عادةً ساكنًا كمتغيّر عام في C).</p>
<p>ويُستعمل الوسيطان <em>used</em> و<em>max</em> للتحكّم في سرعة جمع القمامة حين يحتوي الكائن المنهى مؤشّرات إلى موارد خارج الكومة. وبوجه عام، يعدّل جامع القمامة الرئيسي التدريجي في OCaml سرعته بحسب معدّل التخصيص في البرنامج. فكلّما أسرع البرنامج في التخصيص، اشتدّ عمل جامع القمامة ليستعيد سريعًا الكتل غير القابلة للوصول ويتفادى تراكم كمّ كبير من «القمامة الطافية» (أي الكائنات غير المشار إليها التي لم يجمعها جامع القمامة بعد).</p>
<p>ويُقاس معدّل التخصيص عادةً بعدّ الحجم داخل الكومة للكتل المخصَّصة. لكن يحدث كثيرًا أن تحتوي الكائنات المنهى مؤشّرات إلى كتل ذاكرة خارج الكومة وموارد أخرى (كواصفات الملفات وصور X Windows النقطية وغيرها). وبالنسبة إلى تلك الكتل، ليس الحجم داخل الكومة مقياسًا جيدًا لكمّ الموارد التي خصّصها البرنامج.</p>
<p>والوسيطان <em>used</em> و<em>max</em> يعطيان جامع القمامة فكرة عن كمّ الموارد خارج الكومة التي تستهلكها الكتلة المنهى الجاري تخصيصها: فتعطي كمّ الموارد المخصَّصة لهذا الكائن في الوسيط <em>used</em>، وأقصى كمّ تريد رؤيته في القمامة الطافية في الوسيط <em>max</em>. والوحدات اعتباطية: فلا يهمّ جامع القمامة إلا النسبة <em>used</em> / <em>max</em>.</p>
<p>فمثلًا، إذا كنت تخصّص كتلة منهى تحمل صورة X Windows نقطية بأبعاد <em>w</em> في <em>h</em> بكسل، وكنت تفضّل ألّا يتجاوز عدد الصور غير المستعادة مليون بكسل، فحدّد <em>used</em> = <em>w</em> × <em>h</em> و<em>max</em> = 1000000.</p>
<p>وثمّة طريقة أخرى لوصف أثر الوسيطين <em>used</em> و<em>max</em> بدلالة دورات جمع القمامة الكاملة. فإذا خصّصت كثيرًا من الكتل المخصّصة بنسبة <em>used</em> / <em>max</em> = 1 / <em>N</em>، فسيقوم جامع القمامة بدورة كاملة واحدة (يفحص فيها كل كائن في الكومة ويستدعي دوال الإنهاء على غير القابلة للوصول) كلّ <em>N</em> عملية تخصيص. فمثلًا، إذا كان <em>used</em> = 1 و<em>max</em> = 1000، فسيقوم جامع القمامة بدورة كاملة كل 1000 عملية تخصيص للكتل المخصّصة على الأقل.</p>
<p>وإذا كانت كتلك المنهى لا تحتوي مؤشّرات إلى موارد خارج الكومة، أو إذا لم يكن ممّا سبق معنى كبير بالنسبة إليك، فاختر ببساطة <em>used</em> = 0 و<em>max</em> = 1. أمّا إذا وجدت لاحقًا أنّ دوال الإنهاء لا تُستدعى «بما يكفي»، ففكّر في زيادة النسبة <em>used</em> / <em>max</em>.</p>
<p>وتستدعى <code>caml_alloc_custom_mem(</code><em>ops</em><code>,</code> <em>size</em><code>,</code> <em>used</em><code>)</code> حين لا تحمل كتلتك المخصّصة إلا ذاكرة خارج الكومة (ذاكرة مخصَّصة بـ <code>malloc</code> أو <code>caml_stat_alloc</code>) ولا أيّ موارد أخرى. وينبغي أن يكون <em>used</em> عدد بايتات الذاكرة خارج الكومة التي تحملها كتلتك المخصّصة. وتعمل هذه الدالة مثل <code>caml_alloc_custom</code>، إلا أنّ الوسيط <em>max</em> يتحكّم فيه المستخدم (عبر الوسائط <code>custom_major_ratio</code> و<code>custom_minor_ratio</code> و<code>custom_minor_max_size</code>) وهو متناسب مع أحجام الكومة. وهي متاحة منذ OCaml 4.08.0.</p>
<h3 id="2393-accessing-custom-blocks-الوصول-إلى-الكتل-المخصصة"><bdi>23.9.3 Accessing custom blocks </bdi>(الوصول إلى الكتل المخصّصة)</h3>
<p>يمكن الوصول إلى الجزء الخاص بالبيانات في كتلة مخصّصة <em>v</em> عبر المؤشّر <code>Data_custom_val(</code><em>v</em><code>)</code>. وهذا المؤشّر من النوع <code>void *</code>، وينبغي تحويله إلى النوع الفعلي للبيانات المخزّنة في الكتلة المخصّصة.</p>
<p>ولا يفحص جامع القمامة محتويات الكتل المخصّصة، لذا يجب ألّا تحتوي أيّ مؤشّر إلى داخل كومة OCaml. بعبارة أخرى، لا تخزّن أبدًا قيمة OCaml من النوع <code>value</code> في كتلة مخصّصة، ولا تستعمل <code>Field</code> أو <code>Store_field</code> أو <code>caml_modify</code> للوصول إلى الجزء الخاص بالبيانات. وبالمقابل، يمكن تخزين أيّ بنية بيانات C (لا تحتوي مؤشّرات إلى الكومة) في كتلة مخصّصة.</p>
<h3 id="2394-writing-custom-serialization-and-deserialization-functions-كتابة-دوال-التسلسل-وفك-التسلسل-المخصصة"><bdi>23.9.4 Writing custom serialization and deserialization functions </bdi>(كتابة دوال التسلسل وفكّ التسلسل المخصّصة)</h3>
<p>الدوال التالية، المعرَّفة في <code>&lt;caml/intext.h&gt;</code>، توفَّر لكتابة محتويات الكتل المخصّصة وقراءتها على نحو محمول. وتتولّى تلك الدوال تحويلات ترتيب البايتات حين تُكتب البيانات مثلًا على آلة صغيرة النهاية وتُقرأ على آلة كبيرة النهاية.</p>
<table>
<thead>
<tr>
<th><strong>الدالة</strong></th>
<th><strong>الفعل</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>caml_serialize_int_1</code></td>
<td>كتابة عدد صحيح من بايت واحد</td>
</tr>
<tr>
<td><code>caml_serialize_int_2</code></td>
<td>كتابة عدد صحيح من بايتين</td>
</tr>
<tr>
<td><code>caml_serialize_int_4</code></td>
<td>كتابة عدد صحيح من 4 بايت</td>
</tr>
<tr>
<td><code>caml_serialize_int_8</code></td>
<td>كتابة عدد صحيح من 8 بايت</td>
</tr>
<tr>
<td><code>caml_serialize_float_4</code></td>
<td>كتابة عدد عائم من 4 بايت</td>
</tr>
<tr>
<td><code>caml_serialize_float_8</code></td>
<td>كتابة عدد عائم من 8 بايت</td>
</tr>
<tr>
<td><code>caml_serialize_block_1</code></td>
<td>كتابة مصفوفة من كمّيات من بايت واحد</td>
</tr>
<tr>
<td><code>caml_serialize_block_2</code></td>
<td>كتابة مصفوفة من كمّيات من بايتين</td>
</tr>
<tr>
<td><code>caml_serialize_block_4</code></td>
<td>كتابة مصفوفة من كمّيات من 4 بايت</td>
</tr>
<tr>
<td><code>caml_serialize_block_8</code></td>
<td>كتابة مصفوفة من كمّيات من 8 بايت</td>
</tr>
<tr>
<td><code>caml_deserialize_uint_1</code></td>
<td>قراءة عدد صحيح غير مؤشَّر من بايت واحد</td>
</tr>
<tr>
<td><code>caml_deserialize_sint_1</code></td>
<td>قراءة عدد صحيح مؤشَّر من بايت واحد</td>
</tr>
<tr>
<td><code>caml_deserialize_uint_2</code></td>
<td>قراءة عدد صحيح غير مؤشَّر من بايتين</td>
</tr>
<tr>
<td><code>caml_deserialize_sint_2</code></td>
<td>قراءة عدد صحيح مؤشَّر من بايتين</td>
</tr>
<tr>
<td><code>caml_deserialize_uint_4</code></td>
<td>قراءة عدد صحيح غير مؤشَّر من 4 بايت</td>
</tr>
<tr>
<td><code>caml_deserialize_sint_4</code></td>
<td>قراءة عدد صحيح مؤشَّر من 4 بايت</td>
</tr>
<tr>
<td><code>caml_deserialize_uint_8</code></td>
<td>قراءة عدد صحيح غير مؤشَّر من 8 بايت</td>
</tr>
<tr>
<td><code>caml_deserialize_sint_8</code></td>
<td>قراءة عدد صحيح مؤشَّر من 8 بايت</td>
</tr>
<tr>
<td><code>caml_deserialize_float_4</code></td>
<td>قراءة عدد عائم من 4 بايت</td>
</tr>
<tr>
<td><code>caml_deserialize_float_8</code></td>
<td>قراءة عدد عائم من 8 بايت</td>
</tr>
<tr>
<td><code>caml_deserialize_block_1</code></td>
<td>قراءة مصفوفة من كمّيات من بايت واحد</td>
</tr>
<tr>
<td><code>caml_deserialize_block_2</code></td>
<td>قراءة مصفوفة من كمّيات من بايتين</td>
</tr>
<tr>
<td><code>caml_deserialize_block_4</code></td>
<td>قراءة مصفوفة من كمّيات من 4 بايت</td>
</tr>
<tr>
<td><code>caml_deserialize_block_8</code></td>
<td>قراءة مصفوفة من كمّيات من 8 بايت</td>
</tr>
<tr>
<td><code>caml_deserialize_error</code></td>
<td>الإبلاغ عن خطأ أثناء فكّ التسلسل؛ فترفع <code>input_value</code> أو <code>Marshal.from_...</code> استثناء <code>Failure</code> بعد تنظيف بنى بياناتها الداخلية</td>
</tr>
</tbody>
</table>
<p>تُربط دوال التسلسل بالكتل المخصّصة التي تنطبق عليها. ومن الواضح أنّ دوال فكّ التسلسل لا يمكن ربطها بهذه الطريقة، لأنّ الكتلة المخصّصة غير موجودة بعد حين يبدأ فكّ التسلسل! لذا يجب تسجيل <code>struct custom_operations</code> التي تحتوي دوال فكّ التسلسل مسبقًا عند مفكّك التسلسل، باستعمال الدالة <code>register_custom_operations</code> المصرَّح بها في <code>&lt;caml/custom.h&gt;</code>. ويجري فكّ التسلسل بقراءة المعرّف من مجرى الدخل، وتخصيص كتلة مخصّصة بالحجم المحدَّد في مجرى الدخل، والبحث في كتل <code>struct custom_operation</code> المسجَّلة عن واحدة لها المعرّف نفسه، ثم استدعاء دالة <code>deserialize</code> الخاصة بها لملء الجزء الخاص بالبيانات في الكتلة المخصّصة.</p>
<h3 id="2395-choosing-identifiers-اختيار-المعرفات"><bdi>23.9.5 Choosing identifiers </bdi>(اختيار المعرّفات)</h3>
<p>يجب اختيار المعرّفات في <code>struct custom_operations</code> بعناية، لأنها يجب أن تميّز بنية البيانات تمييزًا فريدًا في عمليات التسلسل وفكّ التسلسل. وفكّر خصوصًا في تضمين رقم إصدار في المعرّف؛ فبهذا يمكن تغيير صيغة البيانات لاحقًا، مع توفير دوال فكّ تسلسل متوافقة عكسيًا.</p>
<p>والمعرّفات التي تبدأ بـ <code>_</code> (محرف الشرطة السفلية) محجوزة لنظام تشغيل OCaml؛ فلا تستعملها لبياناتك المخصّصة. ونوصي باستعمال مسار URL (مثل <code>http://mymachine.mydomain.com/mylibrary/version-number</code>) أو اسم حزمة على النمط الجاوي (مثل <code>com.mydomain.mymachine.mylibrary.version-number</code>) معرّفاتٍ، لتقليل خطر تعارض المعرّفات.</p>
<h3 id="2396-finalized-blocks-الكتل-المنهى"><bdi>23.9.6 Finalized blocks </bdi>(الكتل المنهى)</h3>
<p>تُعمّم الكتل المخصّصة الكتل المنهى التي كانت موجودة في OCaml قبل الإصدار 3.00. وللتوافق العكسي، فصيغة الكتل المخصّصة متوافقة مع صيغة الكتل المنهى، والدالة <code>caml_alloc_final</code> لا تزال متاحة لتخصيص كتلة مخصّصة بدالة إنهاء معطاة، مع دوال مقارنة وتجزئة وتسلسل افتراضية. (وعلى وجه الخصوص، يجب ألّا تصل دالة الإنهاء إلى نظام تشغيل OCaml.)</p>
<p>وتعيد <code>caml_alloc_final(</code><em>n</em><code>,</code><em>f</em><code>,</code><em>used</em><code>,</code><em>max</em><code>)</code> كتلة مخصّصة جديدة بحجم <em>n</em>+1 كلمة، بدالة إنهاء <em>f</em>. والكلمة الأولى محجوزة لتخزين العمليات المخصّصة؛ والكلمات <em>n</em> الأخرى متاحة لبياناتك. ويُستعمل الوسيطان <em>used</em> و<em>max</em> للتحكّم في سرعة جمع القمامة، كما وُصف بالنسبة إلى <code>caml_alloc_custom</code>.</p>
<h2 id="2310-advanced-topic-bigarrays-and-the-ocaml-c-interface-موضوع-متقدم-المصفوفات-الكبيرة-والواجهة-بين-ocaml-وc"><bdi>23.10 Advanced topic: Bigarrays and the OCaml-C interface </bdi>(موضوع متقدّم: المصفوفات الكبيرة والواجهة بين OCaml وC)</h2>
<p>يوضّح هذا القسم كيف يمكن لشيفرة وصلة C التي تربط شيفرة C أو Fortran بشيفرة OCaml أن تستعمل المصفوفات الكبيرة (Bigarrays).</p>
<h3 id="23101-include-file-ملف-التضمين"><bdi>23.10.1 Include file </bdi>(ملف التضمين)</h3>
<p>يجب تضمين ملف التضمين <code>&lt;caml/bigarray.h&gt;</code> في ملف وصلة C. فهو يصرّح بالدوال والثوابت والماكروات التي نناقشها أدناه.</p>
<h3 id="23102-accessing-an-ocaml-bigarray-from-c-or-fortran-الوصول-إلى-مصفوفة-كبيرة-في-ocaml-من-c-أو-fortran"><bdi>23.10.2 Accessing an OCaml bigarray from C or Fortran </bdi>(الوصول إلى مصفوفة كبيرة في OCaml من C أو Fortran)</h3>
<p>إذا كانت <em>v</em> قيمة OCaml تمثّل مصفوفة كبيرة، فإنّ التعبير <code>Caml_ba_data_val(</code><em>v</em><code>)</code> يعيد مؤشّرًا إلى الجزء الخاص بالبيانات في المصفوفة. وهذا المؤشّر من النوع <code>void *</code>، ويمكن تحويله إلى نوع C المناسب للمصفوفة (مثل <code>double []</code> أو <code>char [][10]</code> أو غير ذلك).</p>
<p>ويمكن استشارة خصائص متنوّعة للمصفوفة الكبيرة في OCaml من C على النحو التالي:</p>
<table>
<thead>
<tr>
<th><strong>تعبير C</strong></th>
<th><strong>ما يعيده</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Caml_ba_array_val(</code><em>v</em><code>)-&gt;num_dims</code></td>
<td>عدد الأبعاد</td>
</tr>
<tr>
<td><code>Caml_ba_array_val(</code><em>v</em><code>)-&gt;dim[</code><em>i</em><code>]</code></td>
<td>البُعد رقم <em>i</em></td>
</tr>
<tr>
<td><code>Caml_ba_array_val(</code><em>v</em><code>)-&gt;flags &amp; CAML_BA_KIND_MASK</code></td>
<td>نوع عناصر المصفوفة</td>
</tr>
</tbody>
</table>
<p>ونوع عناصر المصفوفة واحد من الثوابت التالية:</p>
<table>
<thead>
<tr>
<th><strong>الثابت</strong></th>
<th><strong>نوع العنصر</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>CAML_BA_FLOAT16</code></td>
<td>أعداد عائمة نصف دقيقة من 16 بت</td>
</tr>
<tr>
<td><code>CAML_BA_FLOAT32</code></td>
<td>أعداد عائمة أحادية الدقّة من 32 بت</td>
</tr>
<tr>
<td><code>CAML_BA_FLOAT64</code></td>
<td>أعداد عائمة مزدوجة الدقّة من 64 بت</td>
</tr>
<tr>
<td><code>CAML_BA_SINT8</code></td>
<td>أعداد صحيحة مؤشَّرة من 8 بت</td>
</tr>
<tr>
<td><code>CAML_BA_UINT8</code></td>
<td>أعداد صحيحة غير مؤشَّرة من 8 بت</td>
</tr>
<tr>
<td><code>CAML_BA_SINT16</code></td>
<td>أعداد صحيحة مؤشَّرة من 16 بت</td>
</tr>
<tr>
<td><code>CAML_BA_UINT16</code></td>
<td>أعداد صحيحة غير مؤشَّرة من 16 بت</td>
</tr>
<tr>
<td><code>CAML_BA_INT32</code></td>
<td>أعداد صحيحة مؤشَّرة من 32 بت</td>
</tr>
<tr>
<td><code>CAML_BA_INT64</code></td>
<td>أعداد صحيحة مؤشَّرة من 64 بت</td>
</tr>
<tr>
<td><code>CAML_BA_CAML_INT</code></td>
<td>أعداد صحيحة مؤشَّرة من 31 أو 63 بت</td>
</tr>
<tr>
<td><code>CAML_BA_NATIVE_INT</code></td>
<td>أعداد صحيحة من 32 أو 64 بت (أصلية في المنصّة)</td>
</tr>
<tr>
<td><code>CAML_BA_COMPLEX32</code></td>
<td>أعداد مركّبة أحادية الدقّة من 32 بت</td>
</tr>
<tr>
<td><code>CAML_BA_COMPLEX64</code></td>
<td>أعداد مركّبة مزدوجة الدقّة من 64 بت</td>
</tr>
<tr>
<td><code>CAML_BA_CHAR</code></td>
<td>محارف من 8 بت</td>
</tr>
</tbody>
</table>
<h5><bdi>Warning: </bdi>(تحذير:)</h5>
<p>يجب دائمًا إلغاء إشارة <code>Caml_ba_array_val(</code><em>v</em><code>)</code> فورًا وعدم تخزينه في أيّ مكان، بما في ذلك المتغيّرات المحلية. فهو يُحلّ إلى مؤشّر مشتقّ: ليس قيمة OCaml صحيحة، لكنه يشير إلى منطقة ذاكرة يديرها جامع القمامة. ولهذا السبب يجب ألّا تُخزَّن هذه القيمة في أيّ موضع ذاكرة قد يبقى حيًّا عبر عملية جمع قمامة.</p>
<p>يوضّح المثال التالي تمرير مصفوفة كبيرة ثنائية الأبعاد إلى دالة C ودالة Fortran.</p>
<pre><code class="language-text">    extern void my_c_function(double * data, int dimx, int dimy);
    extern void my_fortran_function_(double * data, int * dimx, int * dimy);

    CAMLprim value caml_stub(value bigarray)
    {
      int dimx = Caml_ba_array_val(bigarray)-&gt;dim[0];
      int dimy = Caml_ba_array_val(bigarray)-&gt;dim[1];
      /* C passes scalar parameters by value */
      my_c_function(Caml_ba_data_val(bigarray), dimx, dimy);
      /* Fortran passes all parameters by reference */
      my_fortran_function_(Caml_ba_data_val(bigarray), &amp;dimx, &amp;dimy);
      return Val_unit;
    }
</code></pre>
<h3 id="23103-wrapping-a-c-or-fortran-array-as-an-ocaml-bigarray-تغليف-مصفوفة-c-أو-fortran-في-صورة-مصفوفة-كبيرة-في-ocaml"><bdi>23.10.3 Wrapping a C or Fortran array as an OCaml Bigarray </bdi>(تغليف مصفوفة C أو Fortran في صورة مصفوفة كبيرة في OCaml)</h3>
<p>يمكن تغليف مؤشّر <em>p</em> إلى مصفوفة C أو Fortran مخصَّصة سابقًا وإعادته إلى OCaml في صورة مصفوفة كبيرة باستعمال الدالتين <code>caml_ba_alloc</code> أو <code>caml_ba_alloc_dims</code>.</p>
<ul>
<li><code>caml_ba_alloc(</code><em>kind</em> <code>|</code> <em>layout</em>, <em>numdims</em>, <em>p</em>, <em>dims</em><code>)</code></li>
</ul>
<p>تعيد مصفوفة كبيرة في OCaml تغلّف البيانات التي يشير إليها <em>p</em>. و<em>kind</em> نوع عناصر المصفوفة (أحد ثوابت <code>CAML_BA_</code> أعلاه). و<em>layout</em> هو <code>CAML_BA_C_LAYOUT</code> لمصفوفة بتخطيط C و<code>CAML_BA_FORTRAN_LAYOUT</code> لمصفوفة بتخطيط Fortran. و<em>numdims</em> عدد أبعاد المصفوفة. و<em>dims</em> مصفوفة من <em>numdims</em> عددًا صحيحًا طويلًا، تعطي أحجام المصفوفة في كل بُعد.</p>
<ul>
<li><code>caml_ba_alloc_dims(</code><em>kind</em> <code>|</code> <em>layout</em>, <em>numdims</em>, <em>p</em>, <code>(long)</code><em>dim</em>₁, <code>(long)</code><em>dim</em>₂, …, <code>(long)</code><em>dim**numdims</em><code>)</code></li>
</ul>
<p>مثل <code>caml_ba_alloc</code>، لكن أحجام المصفوفة في كل بُعد تُدرَج وسائط إضافية في استدعاء الدالة، بدلًا من تمريرها مصفوفةً.</p>
<p>يوضّح المثال التالي كيف يمكن إتاحة مصفوفات C وFortran المخصَّصة ساكنًا لـ OCaml.</p>
<pre><code class="language-text">    extern long my_c_array[100][200];
    extern float my_fortran_array_[300][400];

    CAMLprim value caml_get_c_array(value unit)
    {
      long dims[2];
      dims[0] = 100; dims[1] = 200;
      return caml_ba_alloc(CAML_BA_NATIVE_INT | CAML_BA_C_LAYOUT,
                           2, my_c_array, dims);
    }

    CAMLprim value caml_get_fortran_array(value unit)
    {
      return caml_ba_alloc_dims(CAML_BA_FLOAT32 | CAML_BA_FORTRAN_LAYOUT,
                                2, my_fortran_array_, 300L, 400L);
    }
</code></pre>
<h2 id="2311-advanced-topic-cheaper-c-call-موضوع-متقدم-استدعاء-c-أرخص"><bdi>23.11 Advanced topic: cheaper C call </bdi>(موضوع متقدّم: استدعاء C أرخص)</h2>
<p>يوضّح هذا القسم كيف نجعل استدعاء دوال C أرخص.</p>
<p><strong>ملاحظة:</strong> لا ينطبق هذا إلا على المترجم الأصلي. فكلّما استعملت إحدى هذه الطرق، وجب أن توفّر وصلة شيفرة بايتية بديلة تُهمل كل التعليقات الخاصة.</p>
<h3 id="23111-passing-unboxed-values-تمرير-قيم-غير-معلبة"><bdi>23.11.1 Passing unboxed values </bdi>(تمرير قيم غير معلَّبة)</h3>
<p>قلنا سابقًا إنّ كل كائنات OCaml تمثّلها في C القيمة من النوع <code>value</code>، وعلى المرء أن يستعمل ماكروات مثل <code>Int_val</code> لفكّ ترميز البيانات من النوع <code>value</code>. لكن يمكن أن نطلب من مترجم الشيفرة الأصلية في OCaml أن يفعل ذلك عنّا ويمرّر الوسائط غير معلَّبة إلى دالة C. وبالمثل يمكن أن نطلب من OCaml أن يتوقّع النتيجة غير معلَّبة وأن يعلّبها لنا.</p>
<p>والدافع هو أنّ إيكال التعليب إلى <code>ocamlopt</code> يمكّنه غالبًا من إلغائه كلّيًا.</p>
<p>فمثلًا، لننظر في هذا المثال:</p>
<pre><code class="language-text">external foo : float -&gt; float -&gt; float = &quot;foo&quot;

let f a b =
  let len = Array.length a in
  assert (Array.length b = len);
  let res = Array.make len 0. in
  for i = 0 to len - 1 do
    res.(i) &lt;- foo a.(i) b.(i)
  done
</code></pre>
<p>المصفوفات العائمة غير معلَّبة في OCaml، لكن دالة C <code>foo</code> تتوقّع وسيطيها عددين عائمين معلَّبين وتعيد عددًا عائمًا معلَّبًا. لذا لا يملك مترجم OCaml بدًّا من تعليب <code>a.(i)</code> و<code>b.(i)</code> وفكّ تعليب نتيجة <code>foo</code>. وينتج عن ذلك تخصيص <code>3 * len</code> قيمة عائمة مؤقّتة.</p>
<p>والآن إذا علّمنا الوسائط والنتيجة بـ <code>[@unboxed]</code>، أمكن لمترجم الشيفرة الأصلية تجنّب كل هذه التخصيصات:</p>
<pre><code class="language-text">external foo
  :  (float [@unboxed])
  -&gt; (float [@unboxed])
  -&gt; (float [@unboxed])
  = &quot;foo_byte&quot; &quot;foo&quot;
</code></pre>
<p>وفي هذه الحالة يجب أن تكون دوال C على النحو التالي:</p>
<pre><code class="language-text">CAMLprim double foo(double a, double b)
{
  ...
}

CAMLprim value foo_byte(value a, value b)
{
  return caml_copy_double(foo(Double_val(a), Double_val(b)))
}
</code></pre>
<p>وللتسهيل، حين تُعلَّم كل الوسائط والنتيجة بـ <code>[@unboxed]</code>، يمكن وضع السمة مرّة واحدة على التصريح نفسه. فيمكن أن نكتب إذن:</p>
<pre><code class="language-text">external foo : float -&gt; float -&gt; float = &quot;foo_byte&quot; &quot;foo&quot; [@@unboxed]
</code></pre>
<p>يلخّص الجدول التالي أنواع OCaml التي يمكن فكّ تعليبها، وأنواع C التي يجب استعمالها مقابلًا لها:</p>
<table>
<thead>
<tr>
<th><strong>نوع OCaml</strong></th>
<th><strong>نوع C</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>float</code></td>
<td><code>double</code></td>
</tr>
<tr>
<td><code>int32</code></td>
<td><code>int32_t</code></td>
</tr>
<tr>
<td><code>int64</code></td>
<td><code>int64_t</code></td>
</tr>
<tr>
<td><code>nativeint</code></td>
<td><code>intnat</code></td>
</tr>
</tbody>
</table>
<p>وبالمثل، يمكن تمرير أعداد صحيحة OCaml غير موسومة بين OCaml وC. ويُفعل ذلك بتعليم الوسائط و/أو النتيجة بـ <code>[@untagged]</code>:</p>
<pre><code class="language-text">external f : string -&gt; (int [@untagged]) = &quot;f_byte&quot; &quot;f&quot;
</code></pre>
<p>ويجب أن يكون نوع C المقابل <code>intnat</code>.</p>
<p><strong>ملاحظة:</strong> لا تستعمل النوع <code>int</code> في C مقابلًا لـ <code>(int [@untagged])</code>. فالفرق بينهما في الحجم كبير في الغالب.</p>
<p>ويمكن تعليم أيّ نوع فوري بـ <code>[@untagged]</code>، أي أنواع تمثّل مثل <code>int</code>. ويشمل ذلك <code>bool</code> و<code>char</code> وأيّ نوع متغيّر لا يحتوي إلا بواني ثابتة. وملاحظة: لا يشمل ذلك <code>Unix.file_descr</code>، فهو لا يمثّل عددًا صحيحًا على كل المنصّات.</p>
<h3 id="23112-direct-c-call-استدعاء-c-مباشر"><bdi>23.11.2 Direct C call </bdi>(استدعاء C مباشر)</h3>
<p>ليتسنّى تشغيل جامع القمامة في وسط دالة C، يولّد مترجم الشيفرة الأصلية في OCaml شيفرة تدبير حول استدعاءات C. وتقنيًا، يغلّف كل استدعاء C بالدالة <code>caml_c_call</code> من نظام تشغيل OCaml.</p>
<p>وبالنسبة إلى الدوال الصغيرة التي تُستدعى مرارًا، قد يكون لهذا التحويل غير المباشر أثر كبير في الأداء. لكنه غير لازم إذا علمنا أنّ دالة C لا تخصّص ولا ترفع استثناءات ولا تحرّر قفل النطاق (انظر القسم 23.12.2). ويمكن إبلاغ مترجم الشيفرة الأصلية بذلك بتعليم التصريح الخارجي بالسمة <code>[@@noalloc]</code>:</p>
<pre><code class="language-text">external bar : int -&gt; int -&gt; int = &quot;foo&quot; [@@noalloc]
</code></pre>
<p>وفي هذه الحالة يكون استدعاء <code>bar</code> من OCaml رخيصًا كاستدعاء أيّ دالة OCaml أخرى، إلا أنّ مترجم OCaml لا يستطيع تضمين دوال C…</p>
<h3 id="23113-example-calling-c-library-functions-without-indirection-مثال-استدعاء-دوال-مكتبة-c-بلا-تحويل-غير-مباشر"><bdi>23.11.3 Example: calling C library functions without indirection </bdi>(مثال: استدعاء دوال مكتبة C بلا تحويل غير مباشر)</h3>
<p>باستعمال هذه السمات، يمكن استدعاء دوال مكتبات C بلا تحويل غير مباشر. فمثلًا، تُعرَّف كثير من الدوال الرياضية بهذه الطريقة في المكتبة القياسية لـ OCaml:</p>
<pre><code class="language-text">external sqrt : float -&gt; float = &quot;caml_sqrt_float&quot; &quot;sqrt&quot;
  [@@unboxed] [@@noalloc]
(** Square root. *)

external exp : float -&gt; float = &quot;caml_exp_float&quot; &quot;exp&quot; [@@unboxed] [@@noalloc]
(** Exponential. *)

external log : float -&gt; float = &quot;caml_log_float&quot; &quot;log&quot; [@@unboxed] [@@noalloc]
(** Natural logarithm. *)
</code></pre>
<h2 id="2312-advanced-topic-multithreading-موضوع-متقدم-تعدد-الخيوط"><bdi>23.12 Advanced topic: multithreading </bdi>(موضوع متقدّم: تعدّد الخيوط)</h2>
<p>يتطلّب استعمال عدّة خيوط (تزامن بالذاكرة المشتركة) في تطبيق مختلط من OCaml وC احتياطات خاصة يوضّحها هذا القسم.</p>
<h3 id="23121-registering-threads-created-from-c-تسجيل-الخيوط-المنشأة-من-c"><bdi>23.12.1 Registering threads created from C </bdi>(تسجيل الخيوط المنشأة من C)</h3>
<p>لا يمكن الاستدعاء الراجع من C إلى OCaml إلا إذا كان الخيط المستدعي معروفًا لنظام تشغيل OCaml. والخيوط المنشأة من OCaml (عبر الدالة <code>Thread.create</code> في مكتبة الخيوط النظامية) معروفة تلقائيًا لنظام التشغيل. وإذا أنشأ التطبيق خيوطًا إضافية من C وأراد أن يستدعي منها شيفرة OCaml، وجب أن يسجّلها أوّلًا عند نظام التشغيل. والدوال التالية مصرَّح بها في ملف التضمين <code>&lt;caml/threads.h&gt;</code>.</p>
<ul>
<li>
<p><code>caml_c_thread_register()</code> تسجّل الخيط المستدعي عند نظام تشغيل OCaml. وتعيد 1 عند النجاح و0 عند الخطأ. وتسجيل خيط مسجَّل سابقًا لا يفعل شيئًا ويعيد 0.</p>
</li>
<li>
<p><code>caml_c_thread_register_in_domain(uintnat dom_unique_id)</code> تسجّل الخيط المستدعي عند نظام تشغيل OCaml في النطاق ذي المعرّف <code>dom_unique_id</code> كما يعطيه <code>Domain.self</code> و<code>Domain.get_id</code>. ويجب أن يكون النطاق قيد التشغيل عند استدعاء هذه الدالة. وتسجيل خيط مسجَّل سابقًا لا يفعل شيئًا ويعيد 0، حتى لو كان مسجَّلًا قبل ذلك في نطاق آخر. ولا يُدعم تسجيل خيط في نطاق، ثم إلغاء تسجيله، ثم تسجيله لاحقًا في نطاق مختلف.</p>
</li>
<li>
<p><code>caml_c_thread_unregister()</code> يجب استدعاؤها قبل إنهاء الخيط، لإلغاء تسجيله من نظام تشغيل OCaml. وتعيد 1 عند النجاح و0 عند الخطأ. وإذا لم يكن الخيط المستدعي مسجَّلًا سابقًا، فلا تفعل شيئًا وتعيدة 0.</p>
</li>
</ul>
<h3 id="23122-parallel-execution-of-long-running-c-code-with-systhreads-التنفيذ-المتوازي-لشيفرة-c-الطويلة-باستعمال-الخيوط-النظامية"><bdi>23.12.2 Parallel execution of long-running C code with systhreads </bdi>(التنفيذ المتوازي لشيفرة C الطويلة باستعمال الخيوط النظامية)</h3>
<p>النطاقات هي وحدة التوازي في برامج OCaml. وعند استعمال مكتبة الخيوط النظامية، قد تُربط عدّة خيوط بالنطاق نفسه. لكن في أيّ لحظة، لا يجوز أن ينفّذ إلا خيط واحد من تلك الخيوط شيفرة OCaml أو شيفرة C تستعمل نظام تشغيل OCaml، في كل نطاق. وتقنيًا، يفرض ذلك «قفل النطاق» الذي يجب أن يحمله أيّ خيط أثناء تنفيذ تلك الشيفرة داخل نطاق.</p>
<p>وحين يستدعي OCaml شيفرة C المنفّذة لعملية أوّلية، يكون قفل النطاق محمولًا، فتكون لشيفرة C سيطرة كاملة على تسهيلات نظام التشغيل. لكن لا يمكن لأيّ خيط آخر في النطاق نفسه أن ينفّذ شيفرة OCaml بالتوازي مع شيفرة C للعملية الأوّلية. انظر أيضًا الفصل 9.6 لسلوكه مع نطاقات متعدّدة.</p>
<p>وإذا استمرّت عملية C أوّلية وقتًا طويلًا أو نفّذت عمليات إدخال وإخراج قد تحجب، فيمكنها تحرير قفل النطاق صراحةً، فتمكّن خيوط OCaml الأخرى في النطاق نفسه من العمل بالتوازي مع عملياتها. ويجب على شيفرة C أن تعيد اكتساب قفل النطاق قبل العودة إلى OCaml. ويُحقَّق ذلك بالدالتين التاليتين، المصرَّح بهما في ملف التضمين <code>&lt;caml/threads.h&gt;</code>.</p>
<ul>
<li>
<p><code>caml_release_runtime_system()</code> يحرّر الخيط المستدعي قفل النطاق وموارد OCaml الأخرى، فيمكّن الخيوط الأخرى من تنفيذ شيفرة OCaml بالتوازي مع تنفيذ الخيط المستدعي.</p>
</li>
<li>
<p><code>caml_acquire_runtime_system()</code> يعيد الخيط المستدعي اكتساب قفل النطاق وموارد OCaml الأخرى. وقد يحجب حتى لا يبقى خيط آخر في النطاق نفسه يستعمل نظام تشغيل OCaml.</p>
</li>
</ul>
<p>تستطلع هاتان الدالتان الإشارات المعلّقة باستدعاء ردود راجعة غير متزامنة (القسم 23.5.3) قبل تحرير القفل وبعد اكتسابه. ولذا يمكنهما تنفيذ شيفرة OCaml اعتباطية، بما في ذلك رفع استثناء غير متزامن.</p>
<p>وبعد استدعاء <code>caml_release_runtime_system()</code> وحتى استدعاء <code>caml_acquire_runtime_system()</code>، يجب ألّا تصل شيفرة C إلى أيّ بيانات OCaml، ولا تستدعي أيّ دالة من نظام التشغيل، ولا تستدعي شيفرة OCaml. وبالتالي يجب نسخ الوسائط التي يعطيها OCaml للعملية الأوّلية إلى بنى بيانات C قبل استدعاء <code>caml_release_runtime_system()</code>، ويجب ترميز النتائج التي ستُعاد إلى OCaml كقيم OCaml بعد عودة <code>caml_acquire_runtime_system()</code>.</p>
<p>مثال: العملية الأوّلية التالية في C تستدعي <code>rmdir</code> لحذف دليل. وقد تحجب الدالة <code>rmdir</code> بعض الوقت، لذا نختار تحرير نظام تشغيل OCaml أثناء عملها.</p>
<pre><code class="language-text">#include &lt;caml/memory.h&gt;
#include &lt;caml/threads.h&gt;
#include &lt;caml/unixsupport.h&gt;

CAMLprim value stub_rmdir(value vpath)
{
  CAMLparam1(vpath);

  /* Raise Unix.Unix_error(Unix.ENOENT, ...) if the OCaml string
     contains embedded null bytes */
  caml_unix_check_path(vpath, &quot;rmdir&quot;);

  /* Copy the string argument to a C string, allocated outside the
     OCaml heap. */
  char_os *path = caml_stat_strdup_to_os(String_val(vpath));
  /* Release the OCaml run-time system */
  caml_release_runtime_system();

  /* Delete the directory */
#ifdef _WIN32
  int ret = _wrmdir(path);
#else
  int ret = rmdir(path);
#endif

  /* Free the copy of the string, which we might as well do before
     acquiring the runtime system to benefit from parallelism. */
  caml_stat_free(path);
  /* Re-acquire the OCaml run-time system */
  caml_acquire_runtime_system();

  /* Raise Unix.Unix_error(...) if rmdir failed */
  if (ret == -1) caml_uerror(&quot;rmdir&quot;, vpath);

  /* Return to OCaml */
  CAMLreturn(Val_unit);
}
</code></pre>
<p>تُقيَّم الماكرو <code>Caml_state</code> إلى متغيّر حالة النطاق، وتتحقّق في نمط التنقيح من أنّ قفل النطاق محمول. ويوضع تحقّق كهذا أيضًا في النمط العادي عند نقاط دخول أساسية في واجهة C؛ ولهذا قد يؤدّي استدعاء بعض دوال نظام التشغيل وماكرواته دون امتلاك قفل النطاق امتلاكًا صحيحًا إلى خطأ قاتل: <code>no domain lock held</code>. أمّا البديل <code>Caml_state_opt</code> فلا يجري أيّ تحقّق، بل يُقيَّم إلى <code>NULL</code> حين لا يكون قفل النطاق محمولًا. وهذا يتيح لك تحديد ما إذا كان خيط ينتمي إلى نطاق يحمل قفله حاليًا، لأغراض متنوّعة.</p>
<p>ويجب تنفيذ الاستدعاءات الراجعة من C إلى OCaml وهي تحمل قفل النطاق عند نظام تشغيل OCaml. وهذا هو الحال طبيعيًا إذا نفّذ الاستدعاء الراجع عملية C أوّلية لم تحرّر نظام التشغيل. أمّا إذا حرّرت العملية الأوّلية نظام التشغيل سابقًا، أو كان الاستدعاء الراجع يُنفَّذ من شيفرة C أخرى لم تُستدعَ من OCaml (مثل حلقة أحداث في تطبيق ذي واجهة رسومية)، فيجب اكتساب نظام التشغيل قبل الاستدعاء الراجع وتحريره بعده:</p>
<pre><code class="language-text">  caml_acquire_runtime_system();
  /* Resolve OCaml function vfun to be invoked */
  /* Build OCaml argument varg to the callback */
  vres = callback(vfun, varg);
  /* Copy relevant parts of result vres to C data structures */
  caml_release_runtime_system();
</code></pre>
<p>ملاحظة: أُدخلت الدالتان <code>acquire</code> و<code>release</code> الموصوفتان أعلاه في OCaml 3.12. وتستعمل الشيفرة الأقدم الأسماء التاريخية التالية، المصرَّح بها في <code>&lt;caml/signals.h&gt;</code>:</p>
<ul>
<li>
<p><code>caml_enter_blocking_section</code> بديلًا عن <code>caml_release_runtime_system</code></p>
</li>
<li>
<p><code>caml_leave_blocking_section</code> بديلًا عن <code>caml_acquire_runtime_system</code></p>
</li>
</ul>
<p>والإلهام في ذلك أنّ «القسم الحاجب» قطعة من شيفرة C لا تستعمل نظام تشغيل OCaml، وهي في العادة عملية إدخال وإخراج حاجبة.</p>
<h2 id="2313-advanced-topic-interfacing-with-windows-unicode-apis-موضوع-متقدم-الربط-البيني-مع-واجهات-unicode-في-ويندوز"><bdi>23.13 Advanced topic: interfacing with Windows Unicode APIs </bdi>(موضوع متقدّم: الربط البيني مع واجهات Unicode في ويندوز)</h2>
<p>يحتوي هذا القسم بعض الإرشادات العامة لكتابة وصلات C تستعمل واجهات Unicode في ويندوز.</p>
<p>ويمكن ضبط نظام OCaml في ويندوز، عند البناء، في أحد نمطين:</p>
<ul>
<li>
<p><strong>النمط القديم:</strong> يُفترض أنّ كل أسماء المسارات ومتغيّرات البيئة ووسائط سطر الأوامر وغيرها، في جانب OCaml، مرمّزة بصفحة الشيفرة ذات 8 بتات الحالية للنظام.</p>
</li>
<li>
<p><strong>نمط Unicode:</strong> يُفترض أنّ كل أسماء المسارات ومتغيّرات البيئة ووسائط سطر الأوامر وغيرها، في جانب OCaml، مرمّزة بـ UTF-8.</p>
</li>
</ul>
<p>وفي ما يلي، نقول إنّ سلسلة لها <em>ترميز OCaml</em> إذا كانت مرمّزة بـ UTF-8 في نمط Unicode، أو بصفحة الشيفرة الحالية في النمط القديم، أو كانت سلسلة اعتباطية تحت Unix. ونقول إنّ لها <em>ترميز المنصّة</em> إذا كانت مرمّزة بـ UTF-16 تحت ويندوز، أو سلسلة اعتباطية تحت Unix.</p>
<p>ومن وجهة نظر كاتب وصلات C، تحدّيان في التفاعل مع واجهات Unicode في ويندوز:</p>
<ul>
<li>
<p>تستعمل واجهة ويندوز ترميز UTF-16 لدعم Unicode. ويجري نظام التشغيل التحويلات اللازمة كي لا يتعامل مبرمج OCaml إلا مع ترميز OCaml. أمّا وصلات C التي تستدعي واجهات Unicode في ويندوز فتحتاج إلى دوال نظام تشغيل خاصة لإجراء التحويلات اللازمة على نحو متوافق.</p>
</li>
<li>
<p>عند كتابة وصلات يجب ترجمتها تحت ويندوز وUnix معًا، يجب كتابتها على نحو يسمح بالتحويلات اللازمة تحت ويندوز ويعمل أيضًا تحت Unix، حيث لا يلزم عادةً شيء خاص لدعم Unicode.</p>
</li>
</ul>
<p>نوع المحرف الأصلي في C تحت ويندوز هو <code>WCHAR</code>، بعرض بايتين، أما تحت Unix فهو <code>char</code>، بعرض بايت واحد. وقد عُرِّف نوع <code>char_os</code> في <code>&lt;caml/misc.h&gt;</code> ليدلّ على نوع المحرف الفعلي في C لكل منصّة. والسلاسل بترميز المنصّة من النوع <code>char_os *</code>.</p>
<p>وتُعرض الدوال التالية للمساعدة في كتابة وصلات C متوافقة. ولاستعمالها، تحتاج إلى تضمين <code>&lt;caml/misc.h&gt;</code> و<code>&lt;caml/osdeps.h&gt;</code> معًا.</p>
<ul>
<li><code>char_os* caml_stat_strdup_to_os(const char *)</code> تنسخ الوسيط مع التحويل من ترميز OCaml إلى ترميز المنصّة. وتُستعمل هذه الدالة عادةً لتحويل <code>char *</code> الكامن وراء سلسلة OCaml قبل تمريره إلى واجهة نظام تشغيل تأخذ وسيطًا من نوع Unicode. وتكافئ تحت Unix الدالة <code>caml_stat_strdup</code>.</li>
</ul>
<p><strong>ملاحظة:</strong> لأقصى توافق عكسي في نمط Unicode، إذا لم يكن الوسيط سلسلة UTF-8 صحيحة، ستعود هذه الدالة إلى افتراض أنه مرمّز بصفحة الشيفرة الحالية.</p>
<ul>
<li>
<p><code>char* caml_stat_strdup_of_os(const char_os *)</code> تنسخ الوسيط مع التحويل من ترميز المنصّة إلى ترميز OCaml. وهي عكس <code>caml_stat_strdup_to_os</code>. وتُستعمل هذه الدالة عادةً لتحويل سلسلة حصلت عليها من نظام التشغيل قبل تمريرها إلى شيفرة OCaml. وتكافئ تحت Unix الدالة <code>caml_stat_strdup</code>.</p>
</li>
<li>
<p><code>value caml_copy_string_of_os(char_os *)</code> تخصّص سلسلة OCaml محتواها يساوي وسيط السلسلة محوَّلًا إلى ترميز OCaml. وتكافئ هذه الدالة، في جوهرها، <code>caml_stat_strdup_of_os</code> متبوعةً بـ <code>caml_copy_string</code>، إلا أنها تتفادى تخصيص السلسلة الوسيطة التي تعيدها <code>caml_stat_strdup_of_os</code>. وتكافئ تحت Unix الدالة <code>caml_copy_string</code>.</p>
</li>
</ul>
<p><strong>ملاحظة:</strong> السلاسل التي تعيدها <code>caml_stat_strdup_to_os</code> و<code>caml_stat_strdup_of_os</code> مخصَّصة بـ <code>caml_stat_alloc</code>، لذا يجب تحريرها بـ <code>caml_stat_free</code> حين لا تبقى حاجة إليها.</p>
<h5><bdi>Example </bdi>(مثال)</h5>
<p>نريد ربط الدالة <code>getenv</code> على نحو يعمل تحت Unix وويندوز معًا. وتحت Unix لهذه الدالة النموذج الأوّلي:</p>
<pre><code class="language-text">    char *getenv(const char *);
</code></pre>
<p>أمّا نسخة Unicode تحت ويندوز فنموذجها الأوّلي:</p>
<pre><code class="language-text">    WCHAR *_wgetenv(const WCHAR *);
</code></pre>
<p>وبدلالة <code>char_os</code>، تأخذ الدالتان وسيطًا من النوع <code>char_os *</code> وتعيدان نتيجة من النوع نفسه. نبدأ باختيار التنفيذ الصحيح للدالة المراد ربطها:</p>
<pre><code class="language-text">#ifdef _WIN32
#define getenv_os _wgetenv
#else
#define getenv_os getenv
#endif
</code></pre>
<p>وباقي الربط هو نفسه في المنصّتين:</p>
<pre><code class="language-text">#include &lt;caml/mlvalues.h&gt;
#include &lt;caml/misc.h&gt;
#include &lt;caml/alloc.h&gt;
#include &lt;caml/fail.h&gt;
#include &lt;caml/osdeps.h&gt;
#include &lt;stdlib.h&gt;

CAMLprim value stub_getenv(value var_name)
{
  CAMLparam1(var_name);
  CAMLlocal1(var_value);
  char_os *var_name_os, *var_value_os;

  var_name_os = caml_stat_strdup_to_os(String_val(var_name));
  var_value_os = getenv_os(var_name_os);
  caml_stat_free(var_name_os);

  if (var_value_os == NULL)
    caml_raise_not_found();

  var_value = caml_copy_string_of_os(var_value_os);

  CAMLreturn(var_value);
}
</code></pre>
<h2 id="2314-building-mixed-cocaml-libraries-ocamlmklib-بناء-مكتبات-مختلطة-من-c-وocaml-ocamlmklib"><bdi>23.14 Building mixed C/OCaml libraries: ocamlmklib </bdi>(بناء مكتبات مختلطة من C وOCaml: ocamlmklib)</h2>
<p>يسهّل الأمر <code>ocamlmklib</code> بناء مكتبات تحتوي شيفرة OCaml وشيفرة C معًا، وتصلح للربط الساكن والربط الدينامي معًا. وهذا الأمر متاح تحت ويندوز منذ Objective Caml 3.11، وتحت أنظمة التشغيل الأخرى منذ Objective Caml 3.03.</p>
<p>ويأخذ الأمر <code>ocamlmklib</code> ثلاثة أنواع من الوسائط:</p>
<ul>
<li>
<p>ملفات مصدر OCaml وملفات كائن OCaml (<code>.cmo</code> و<code>.cmx</code> و<code>.ml</code>) التي تشكّل الجزء المكتوب بـ OCaml من المكتبة؛</p>
</li>
<li>
<p>ملفات كائن C (<code>.o</code> و<code>.a</code>، أو <code>.obj</code> و<code>.lib</code> على الترتيب) التي تشكّل الجزء المكتوب بـ C من المكتبة؛</p>
</li>
<li>
<p>مكتبات الدعم للجزء المكتوب بـ C (<code>-l</code><em>lib</em>).</p>
</li>
</ul>
<p>ويولّد الخَرْجات التالية:</p>
<ul>
<li>
<p>مكتبة شيفرة بايتية في OCaml باسم <code>.cma</code> تضمّ ملفات OCaml من نوع <code>.cmo</code> و<code>.ml</code> المعطاة وسائطَ، وتشير تلقائيًا إلى مكتبة C المولَّدة من ملفات كائن C.</p>
</li>
<li>
<p>مكتبة شيفرة أصلية في OCaml باسم <code>.cmxa</code> تضمّ ملفات OCaml من نوع <code>.cmx</code> و<code>.ml</code> المعطاة وسائطَ، وتشير تلقائيًا إلى مكتبة C المولَّدة من ملفات كائن C.</p>
</li>
<li>
<p>إذا كان الربط الدينامي مدعومًا على منصّة الهدف، مكتبة مشتركة باسم <code>.so</code> (أو <code>.dll</code> على الترتيب) مبنية من ملفات كائن C المعطاة وسائطَ، وتشير تلقائيًا إلى مكتبات الدعم.</p>
</li>
<li>
<p>مكتبة C ساكنة باسم <code>.a</code> (أو <code>.lib</code> على الترتيب) مبنية من ملفات كائن C.</p>
</li>
</ul>
<p>وإضافةً إلى ذلك، تُعرَف الخيارات التالية:</p>
<p><strong><code>-cclib</code>، <code>-ccopt</code>، <code>-I</code>، <code>-linkall</code></strong></p>
<p>تُمرَّر هذه الخيارات كما هي إلى <code>ocamlc</code> أو <code>ocamlopt</code>. انظر توثيق هذين الأمرين.</p>
<p><strong><code>-rpath</code>، <code>-R</code>، <code>-Wl,-rpath</code>، <code>-Wl,-R</code></strong></p>
<p>تُمرَّر هذه الخيارات كما هي إلى مترجم C. راجع توثيق مترجم C.</p>
<p><strong><code>-custom</code></strong></p>
<p>تفرض بناء مكتبة مربوطة ربطًا ساكنًا فقط، حتى لو كان الربط الدينامي مدعومًا.</p>
<p><strong><code>-failsafe</code></strong></p>
<p>ترجع إلى بناء مكتبة مربوطة ربطًا ساكنًا إذا حدثت مشكلة أثناء بناء المكتبة المشتركة (مثلًا إذا لم تكن بعض مكتبات الدعم متاحة مكتباتٍ مشتركة).</p>
<p><strong><code>-L</code><em>dir</em></strong></p>
<p>تضيف <em>dir</em> إلى مسار البحث عن مكتبات الدعم (<code>-l</code><em>lib</em>).</p>
<p><strong><code>-ocamlc</code> <em>cmd</em></strong></p>
<p>تستعمل <em>cmd</em> بدلًا من <code>ocamlc</code> لاستدعاء مترجم الشيفرة البايتية.</p>
<p><strong><code>-ocamlopt</code> <em>cmd</em></strong></p>
<p>تستعمل <em>cmd</em> بدلًا من <code>ocamlopt</code> لاستدعاء مترجم الشيفرة الأصلية.</p>
<p><strong><code>-o</code> <em>output</em></strong></p>
<p>تضبط اسم مكتبة OCaml المولَّدة. وسيولّد <code>ocamlmklib</code> الملف <em>output</em><code>.cma</code> و/أو الملف <em>output</em><code>.cmxa</code>. وإذا لم يُحدَّد، فالقيمة الافتراضية <code>a</code>.</p>
<p><strong><code>-oc</code> <em>outputc</em></strong></p>
<p>تضبط اسم مكتبة C المولَّدة. وسيولّد <code>ocamlmklib</code> الملف <code>lib</code><em>outputc</em><code>.so</code> (إذا كانت المكتبات المشتركة مدعومة) والملف <code>lib</code><em>outputc</em><code>.a</code>. وإذا لم يُحدَّد، فالقيمة الافتراضية اسم الخَرْج المعطى بـ <code>-o</code>.</p>
<h5><bdi>Example </bdi>(مثال)</h5>
<p>لننظر في واجهة OCaml للمكتبة القياسية <code>libz</code> في C لقراءة الملفات المضغوطة وكتابتها. افترض أنّ هذه المكتبة تقيم في <code>/usr/local/zlib</code>. وتتكوّن هذه الواجهة من جزء OCaml هو <code>zip.cmo</code>/<code>zip.cmx</code> وجزء C هو <code>zipstubs.o</code> يحتوي شيفرة الوصلة حول نقاط دخول <code>libz</code>. ويبني الأمر التالي مكتبتي OCaml باسم <code>zip.cma</code> و<code>zip.cmxa</code>، ومعهما مكتبتي C المرافقتين <code>dllzip.so</code> و<code>libzip.a</code>:</p>
<pre><code class="language-text">ocamlmklib -o zip zip.cmo zip.cmx zipstubs.o -lz -L/usr/local/zlib
</code></pre>
<p>وإذا كانت المكتبات المشتركة مدعومة، نفّذ هذا الأمر الأوامر التالية:</p>
<pre><code class="language-text">ocamlc -a -o zip.cma zip.cmo -dllib -lzip \\
        -cclib -lzip -cclib -lz -ccopt -L/usr/local/zlib
ocamlopt -a -o zip.cmxa zip.cmx -cclib -lzip \\
        -cclib -lzip -cclib -lz -ccopt -L/usr/local/zlib
gcc -shared -o dllzip.so zipstubs.o -lz -L/usr/local/zlib
ar rc libzip.a zipstubs.o
</code></pre>
<p>ملاحظة: هذا المثال على نظام Unix. وقد تختلف سطور الأوامر الدقيقة على أنظمة أخرى.</p>
<p>وإذا لم تكن المكتبات المشتركة مدعومة، نُفّذت الأوامر التالية بدلًا من ذلك:</p>
<pre><code class="language-text">ocamlc -a -custom -o zip.cma zip.cmo -cclib -lzip \\
        -cclib -lz -ccopt -L/usr/local/zlib
ocamlopt -a -o zip.cmxa zip.cmx -lzip \\
        -cclib -lz -ccopt -L/usr/local/zlib
ar rc libzip.a zipstubs.o
</code></pre>
<p>وبدلًا من بناء مكتبة الشيفرة البايتية ومكتبة الشيفرة الأصلية ومكتبتي C في الوقت نفسه، يمكن استدعاء <code>ocamlmklib</code> ثلاث مرّات لبناء كل منها على حدة. فيبني الأمر</p>
<pre><code class="language-text">ocamlmklib -o zip zip.cmo -lz -L/usr/local/zlib
</code></pre>
<p>مكتبة الشيفرة البايتية <code>zip.cma</code>، ويبني الأمر</p>
<pre><code class="language-text">ocamlmklib -o zip zip.cmx -lz -L/usr/local/zlib
</code></pre>
<p>مكتبة الشيفرة الأصلية <code>zip.cmxa</code>، ويبني الأمر</p>
<pre><code class="language-text">ocamlmklib -o zip zipstubs.o -lz -L/usr/local/zlib
</code></pre>
<p>مكتبتي C باسم <code>dllzip.so</code> و<code>libzip.a</code>. ولاحظ أنّ مكتبات الدعم (<code>-lz</code>) والخيارات المقابلة (<code>-L/usr/local/zlib</code>) يجب إعطاؤها في الاستدعاءات الثلاثة كلّها لـ <code>ocamlmklib</code>، لأنّ الحاجة إليها تقع في أوقات مختلفة بحسب ما إذا كانت المكتبات المشتركة مدعومة.</p>
<h2 id="2315-cautionary-words-the-internal-runtime-api-كلمة-تحذير-واجهة-نظام-التشغيل-الداخلية"><bdi>23.15 Cautionary words: the internal runtime API </bdi>(كلمة تحذير: واجهة نظام التشغيل الداخلية)</h2>
<p>لم تُوصف في الأقسام السابقة كل ملفات الترويسة المتاحة في الدليل <code>caml/</code>. وكل تلك الملفات غير المذكورة جزء من واجهة نظام التشغيل الداخلية، التي <em>لا</em> ضمانة لاستقرارها. وإذا كنت تحتاج فعلًا إلى الوصول إلى هذه الواجهة الداخلية، فيوفّر هذا القسم بعض الإرشادات التي قد تساعدك على كتابة شيفرة قد لا تنكسر مع كل إصدار جديد من OCaml.</p>
<h5><bdi>Note </bdi>(ملاحظة)</h5>
<p>يُشجَّع المبرمجون الذين يعتمدون على الواجهة الداخلية في حالة استعمال يجدونها واقعية ومفيدة على فتح طلب تحسين في متتبّع العلل.</p>
<h3 id="23151-internal-variables-and-camlinternals-المتغيرات-الداخلية-وcamlinternals"><bdi>23.15.1 Internal variables and CAML_INTERNALS </bdi>(المتغيّرات الداخلية وCAML_INTERNALS)</h3>
<p>منذ OCaml 4.04، يمكن الوصول إلى كل جزء من واجهة نظام التشغيل الداخلية بتعريف الماكرو <code>CAML_INTERNALS</code> قبل تحميل ملفات ترويسة caml. وإذا لم يُعرَّف هذا الماكرو، فتُخفى أجزاء من الواجهة الداخلية.</p>
<p>وإذا كنت تستعمل متغيّرات C داخلية، فلا تعد تعريفها يدويًا. بل استوردها بتضمين ملفات الترويسة المقابلة. فقد تغيّر تمثيل تلك المتغيّرات مرّة واحدة في OCaml 4.10، وهو لا يزال يتطوّر. وإذا اعتمدت شيفرتك على خصائص داخلية هشّة كهذه، فستنكسر في لحظة ما.</p>
<p>فمثلًا، بدلًا من إعادة تعريف <code>caml_young_limit</code>:</p>
<pre><code class="language-text">extern int caml_young_limit;
</code></pre>
<p>وهو ما ينكسر في OCaml ≥ 4.10، ينبغي أن تضمّن ترويسة <code>minor_gc</code>:</p>
<pre><code class="language-text">#include &lt;caml/minor_gc.h&gt;
</code></pre>
<h3 id="23152-ocaml-version-macros-ماكروات-إصدار-ocaml"><bdi>23.15.2 OCaml version macros </bdi>(ماكروات إصدار OCaml)</h3>
<p>وأخيرًا، إذا لم يكن تضمين الترويسات الصحيحة كافيًا، أو إذا احتجت إلى دعم إصدارات أقدم من OCaml 4.04، فينبغي أن يساعدك ملف الترويسة <code>&lt;caml/version.h&gt;</code> على تعريف طبقة توافق خاصة بك. ويوفّر هذا الملف ماكروات قليلة تحدّد إصدار OCaml الحالي. وعلى وجه الخصوص، يصفّ الماكرو <code>OCAML_VERSION</code> الإصدار الحالي، وصيغته <code>MmmPP</code>. فمثلًا، إذا احتجت معالجة خاصة للإصدارات الأقدم من 4.10.0، يمكنك أن تكتب</p>
<pre><code class="language-text">#include &lt;caml/version.h&gt;
#if OCAML_VERSION &gt;= 41000
...
#else
...
#endif
</code></pre>
`,l={book:e,chapter:c,chapterTitle:o,slug:d,title:n,headings:a,html:t};export{e as book,c as chapter,o as chapterTitle,l as default,a as headings,t as html,d as slug,n as title};
