const s="ocaml-manual",a="ch12",n="امتدادات اللغة",e="index",p="12 Language extensions (امتدادات اللغة)",l=[{depth:2,id:"121-recursive-definitions-of-values-التعريفات-العودية-للقيم",text:"12.1 Recursive definitions of values (التعريفات العودية للقيم)"},{depth:2,id:"122-recursive-modules-الوحدات-العودية",text:"12.2 Recursive modules (الوحدات العودية)"},{depth:2,id:"123-private-types-الأنواع-الخاصة",text:"12.3 Private types (الأنواع الخاصة)"},{depth:3,id:"1231-private-variant-and-record-types-أنواع-المتغيرات-والسجلات-الخاصة",text:"12.3.1 Private variant and record types (أنواع المتغيّرات والسجلات الخاصة)"},{depth:3,id:"1232-private-type-abbreviations-اختصارات-الأنواع-الخاصة",text:"12.3.2 Private type abbreviations (اختصارات الأنواع الخاصة)"},{depth:3,id:"1233-private-row-types-أنواع-الصفوف-الخاصة",text:"12.3.3 Private row types (أنواع الصفوف الخاصة)"},{depth:2,id:"124-locally-abstract-types-الأنواع-المجردة-محليا",text:"12.4 Locally abstract types (الأنواع المجرّدة محليًا)"},{depth:2,id:"125-module-dependent-functions-and-first-class-modules-الدوال-المعتمدة-على-الوحدات-والوحدات-من-المرتبة-الأولى",text:"12.5 Module-dependent functions and first-class modules (الدوال المعتمدة على الوحدات والوحدات من المرتبة الأولى)"},{depth:3,id:"1251-introduction-مقدمة",text:"12.5.1 Introduction (مقدمة)"},{depth:3,id:"1252-reference-المرجع",text:"12.5.2 Reference (المرجع)"},{depth:2,id:"126-recovering-the-type-of-a-module-استعادة-نوع-وحدة",text:"12.6 Recovering the type of a module (استعادة نوع وحدة)"},{depth:2,id:"127-substituting-inside-a-signature-الإحلال-داخل-توقيع",text:"12.7 Substituting inside a signature (الإحلال داخل توقيع)"},{depth:3,id:"1271-destructive-substitutions-الإحلالات-المدمرة",text:"12.7.1 Destructive substitutions (الإحلالات المدمِّرة)"},{depth:3,id:"1272-local-substitution-declarations-تصريحات-الإحلال-المحلية",text:"12.7.2 Local substitution declarations (تصريحات الإحلال المحلية)"},{depth:3,id:"1273-module-type-substitutions-إحلالات-أنواع-الوحدات",text:"12.7.3 Module type substitutions (إحلالات أنواع الوحدات)"},{depth:2,id:"128-type-level-module-aliases-أسماء-الوحدات-المستعارة-على-مستوى-النوع",text:"12.8 Type-level module aliases (أسماء الوحدات المستعارة على مستوى النوع)"},{depth:2,id:"129-overriding-in-open-statements-التجاوز-في-عبارات-open",text:"12.9 Overriding in open statements (التجاوز في عبارات open)"},{depth:2,id:"1210-generalized-algebraic-datatypes-أنواع-البيانات-الجبرية-المعممة",text:"12.10 Generalized algebraic datatypes (أنواع البيانات الجبرية المعمّمة)"},{depth:2,id:"1211-syntax-for-bigarray-access-تركيب-الوصول-إلى-bigarray",text:"12.11 Syntax for Bigarray access (تركيب الوصول إلى Bigarray)"},{depth:2,id:"1212-attributes-السمات",text:"12.12 Attributes (السمات)"},{depth:3,id:"12121-built-in-attributes-السمات-المدمجة",text:"12.12.1 Built-in attributes (السمات المدمجة)"},{depth:2,id:"1213-extension-nodes-عقد-الامتداد",text:"12.13 Extension nodes (عقد الامتداد)"},{depth:3,id:"12131-built-in-extension-nodes-عقد-الامتداد-المدمجة",text:"12.13.1 Built-in extension nodes (عقد الامتداد المدمجة)"},{depth:2,id:"1214-extensible-variant-types-الأنواع-المتغيرة-القابلة-للتمديد",text:"12.14 Extensible variant types (الأنواع المتغيّرة القابلة للتمديد)"},{depth:3,id:"12141-private-extensible-variant-types-الأنواع-المتغيرة-القابلة-للتمديد-الخاصة",text:"12.14.1 Private extensible variant types (الأنواع المتغيّرة القابلة للتمديد الخاصة)"},{depth:2,id:"1215-generative-functors-الموصلات-التوليدية",text:"12.15 Generative functors (الموصِّلات التوليدية)"},{depth:2,id:"1216-extension-only-syntax-التركيب-الخاص-بالامتدادات-فقط",text:"12.16 Extension-only syntax (التركيب الخاص بالامتدادات فقط)"},{depth:3,id:"12161-extension-operators-معاملات-الامتداد",text:"12.16.1 Extension operators (معاملات الامتداد)"},{depth:3,id:"12162-extension-literals-المكونات-الحرفية-للامتدادات",text:"12.16.2 Extension literals (المكوّنات الحرفية للامتدادات)"},{depth:2,id:"1217-inline-records-السجلات-المضمنة",text:"12.17 Inline records (السجلات المضمّنة)"},{depth:2,id:"1218-documentation-comments-تعليقات-التوثيق",text:"12.18 Documentation comments (تعليقات التوثيق)"},{depth:3,id:"12181-floating-comments-التعليقات-الطافية",text:"12.18.1 Floating comments (التعليقات الطافية)"},{depth:3,id:"12182-item-comments-تعليقات-العناصر",text:"12.18.2 Item comments (تعليقات العناصر)"},{depth:3,id:"12183-label-comments-تعليقات-الوسوم",text:"12.18.3 Label comments (تعليقات الوسوم)"},{depth:2,id:"1219-extended-indexing-operators-معاملات-الفهرسة-الموسعة",text:"12.19 Extended indexing operators (معاملات الفهرسة الموسّعة)"},{depth:3,id:"12191-multi-index-notation-ترميز-الفهارس-المتعددة",text:"12.19.1 Multi-index notation (ترميز الفهارس المتعددة)"},{depth:2,id:"1220-empty-variant-types-أنواع-المتغيرات-الفارغة",text:"12.20 Empty variant types (أنواع المتغيّرات الفارغة)"},{depth:2,id:"1221-alerts-التنبيهات",text:"12.21 Alerts (التنبيهات)"},{depth:3,id:"12211-marking-a-component-وسم-مكون",text:"12.21.1 Marking a component (وسم مكوّن)"},{depth:3,id:"12212-controlling-which-alerts-are-enabled-التحكم-في-التنبيهات-الممكنة",text:"12.21.2 Controlling which alerts are enabled (التحكّم في التنبيهات الممكَّنة)"},{depth:3,id:"12213-shorthand-syntax-for-deprecation-تركيب-مختصر-للإهجار",text:"12.21.3 Shorthand syntax for deprecation (تركيب مختصر للإهجار)"},{depth:2,id:"1222-generalized-open-statements-عبارات-open-المعممة",text:"12.22 Generalized open statements (عبارات open المعمّمة)"},{depth:2,id:"1223-binding-operators-معاملات-الربط",text:"12.23 Binding operators (معاملات الربط)"},{depth:3,id:"12231-examples-أمثلة",text:"12.23.1 Examples (أمثلة)"},{depth:3,id:"12232-conventions-الاصطلاحات",text:"12.23.2 Conventions (الاصطلاحات)"},{depth:3,id:"12233-general-desugaring-rules-قواعد-إزالة-السكر-العامة",text:"12.23.3 General desugaring rules (قواعد إزالة السكر العامة)"},{depth:3,id:"12234-short-notation-for-variable-bindings-let-punning-الترميز-المختصر-لربط-المتغيرات",text:"12.23.4 Short notation for variable bindings (let-punning) (الترميز المختصر لربط المتغيّرات)"},{depth:2,id:"1224-effect-handlers-معالجات-الآثار",text:"12.24 Effect handlers (معالجات الآثار)"},{depth:3,id:"12241-basics-الأساسيات",text:"12.24.1 Basics (الأساسيات)"},{depth:3,id:"12242-concurrency-التزامن",text:"12.24.2 Concurrency (التزامن)"},{depth:3,id:"12243-user-level-threads-الخيوط-على-مستوى-المستخدم",text:"12.24.3 User-level threads (الخيوط على مستوى المستخدم)"},{depth:3,id:"12244-control-inversion-قلب-التحكم",text:"12.24.4 Control inversion (قلب التحكّم)"},{depth:3,id:"12245-semantics-الدلالة",text:"12.24.5 Semantics (الدلالة)"},{depth:3,id:"12246-shallow-handlers-المعالجات-السطحية",text:"12.24.6 Shallow handlers (المعالجات السطحية)"},{depth:2,id:"1225-type-directed-disambiguation-of-array-literals-إزالة-الالتباس-بتوجيه-النوع-في-مكونات-المصفوفات-الحرفية",text:"12.25 Type-directed disambiguation of array literals (إزالة الالتباس بتوجيه النوع في مكوّنات المصفوفات الحرفية)"},{depth:2,id:"1226-labeled-tuples-الصفوف-الموسومة",text:"12.26 Labeled tuples (الصفوف الموسومة)"},{depth:2,id:"1227-external-types-الأنواع-الخارجية",text:"12.27 External types (الأنواع الخارجية)"}],c=`<h1><bdi>12 Language extensions </bdi>(امتدادات اللغة)</h1>
<p>يصف هذا الفصل امتدادات اللغة والميزات المريحة التي تنفّذها OCaml ولكن الفصل 11 لا يعرضها.</p>
<h2 id="121-recursive-definitions-of-values-التعريفات-العودية-للقيم"><bdi>12.1 Recursive definitions of values </bdi>(التعريفات العودية للقيم)</h2>
<p>(أُدخلت في Objective Caml 1.00)</p>
<p>كما ذُكر في القسم 11.7.2، فإن بناء الربط <code>let rec</code>، إضافةً إلى تعريف الدوال العودية، يدعم أيضًا صنفًا معيّنًا من التعريفات العودية للقيم غير الدالية، مثل</p>
<p><code>let rec</code> <em>name</em>₁ <code>=</code> <code>1 ::</code> <em>name</em>₂ <code>and</code> <em>name</em>₂ <code>=</code> <code>2 ::</code> <em>name</em>₁ <code>in</code> <em>expr</em></p>
<p>الذي يربط <em>name</em>₁ بالقائمة الحلقية <code>1::2::1::2::</code>…، و<em>name</em>₂ بالقائمة الحلقية <code>2::1::2::1::</code>… وبصياغة غير صورية، يتألّف صنف التعريفات المقبولة من تلك التعريفات التي لا تظهر فيها الأسماء المعرَّفة إلا داخل أجسام الدوال أو معاملًا لباني بيانات.</p>
<p>وبصياغة أدقّ، لننظر إلى التعبير:</p>
<p><code>let rec</code> <em>name</em>₁ <code>=</code> <em>expr</em>₁ <code>and</code> … <code>and</code> <em>name</em>ₙ <code>=</code> <em>expr</em>ₙ <code>in</code> <em>expr</em></p>
<p>يُقبل هذا التعبير إذا كان كلٌّ من <em>expr</em>₁ … <em>expr</em>ₙ بنائيًا ساكنًا بالنسبة إلى <em>name</em>₁ … <em>name</em>ₙ، وغير مرتبط مباشرةً بأيٍّ منها، وليس باني مصفوفة تكون معاملاته من نوع مجرّد.</p>
<p>يقال إن التعبير <em>e</em> بنائي ساكن بالنسبة إلى المتغيّرات <em>name</em>₁ … <em>name</em>ₙ إذا تحقّق أحد الشروط الآتية على الأقل:</p>
<ul>
<li>
<p>لا يوجد في <em>e</em> أي ورود حرّ لأي من <em>name</em>₁ … <em>name</em>ₙ</p>
</li>
<li>
<p><em>e</em> متغيّر</p>
</li>
<li>
<p><em>e</em> على الشكل <code>fun</code> … <code>-&gt;</code> …</p>
</li>
<li>
<p><em>e</em> على الشكل <code>function</code> … <code>-&gt;</code> …</p>
</li>
<li>
<p><em>e</em> على الشكل <code>lazy</code> <code>(</code> … <code>)</code></p>
</li>
<li>
<p><em>e</em> على أحد الأشكال الآتية، حيث يكون كلٌّ من <em>expr</em>₁ … <em>expr</em>ₘ بنائيًا ساكنًا بالنسبة إلى <em>name</em>₁ … <em>name</em>ₙ، ويكون <em>expr</em>₀ بنائيًا ساكنًا بالنسبة إلى <em>name</em>₁ … <em>name</em>ₙ و<em>xname</em>₁ … <em>xname</em>ₘ:</p>
</li>
<li>
<p><code>let</code> [<code>rec</code>] <em>xname</em>₁ <code>=</code> <em>expr</em>₁ <code>and</code> … <code>and</code> <em>xname</em>ₘ <code>=</code> <em>expr</em>ₘ <code>in</code> <em>expr</em>₀</p>
</li>
<li>
<p><code>let module</code> … <code>in</code> <em>expr</em>₁</p>
</li>
<li>
<p><em>constr</em> <code>(</code><em>expr</em>₁<code>,</code> … <code>,</code> <em>expr</em>ₘ<code>)</code></p>
</li>
<li>
<p><code>\`</code><em>tag-name</em> <code>(</code><em>expr</em>₁<code>,</code> … <code>,</code> <em>expr</em>ₘ<code>)</code></p>
</li>
<li>
<p><code>[|</code> <em>expr</em>₁<code>;</code> … <code>;</code> <em>expr</em>ₘ <code>|]</code></p>
</li>
<li>
<p><code>{</code> <em>field</em>₁ <code>=</code> <em>expr</em>₁<code>;</code> … <code>;</code> <em>field</em>ₘ = <em>expr</em>ₘ <code>}</code></p>
</li>
<li>
<p><code>{</code> <em>expr</em>₁ <code>with</code> <em>field</em>₂ <code>=</code> <em>expr</em>₂<code>;</code> … <code>;</code> <em>field</em>ₘ = <em>expr</em>ₘ <code>}</code> حيث لا يكون <em>expr</em>₁ مرتبطًا مباشرةً بـ <em>name</em>₁ … <em>name</em>ₙ</p>
</li>
<li>
<p><code>(</code> <em>expr</em>₁<code>,</code> … <code>,</code> <em>expr</em>ₘ <code>)</code></p>
</li>
<li>
<p><em>expr</em>₁<code>;</code> … <code>;</code> <em>expr</em>ₘ</p>
</li>
</ul>
<p>ويقال إن التعبير <em>e</em> مرتبط مباشرةً بالمتغيّر <em>name</em> في الحالات الآتية:</p>
<ul>
<li>
<p><em>e</em> هو <em>name</em></p>
</li>
<li>
<p><em>e</em> على الشكل <em>expr</em>₁<code>;</code> … <code>;</code> <em>expr</em>ₘ حيث يكون <em>expr</em>ₘ مرتبطًا مباشرةً بـ <em>name</em></p>
</li>
<li>
<p><em>e</em> على الشكل <code>let</code> [<code>rec</code>] <em>xname</em>₁ <code>=</code> <em>expr</em>₁ <code>and</code> … <code>and</code> <em>xname</em>ₘ <code>=</code> <em>expr</em>ₘ <code>in</code> <em>expr</em>₀ حيث يكون <em>expr</em>₀ مرتبطًا مباشرةً بـ <em>name</em> أو بأحد <em>xname</em>ᵢ بحيث يكون <em>expr</em>ᵢ مرتبطًا مباشرةً بـ <em>name</em>.</p>
</li>
</ul>
<h2 id="122-recursive-modules-الوحدات-العودية"><bdi>12.2 Recursive modules </bdi>(الوحدات العودية)</h2>
<p>(أُدخلت في Objective Caml 3.07)</p>
<pre><code class="language-text">definition::= ... ∣ module rec module-name : module-type = module-expr { and module-name : module-type = module-expr } specification::= ... ∣ module rec module-name : module-type { and module-name: module-type }
</code></pre>
<p>إن تعريفات الوحدات العودية، التي يُدخلها البناء <code>module rec</code> …<code>and</code> …، تعمّم تعريفات الوحدات العادية <code>module</code> <em>module-name</em> <code>=</code> <em>module-expr</em> ومواصفات الوحدات <code>module</code> <em>module-name</em> <code>:</code> <em>module-type</em> بأن تسمح لـ <em>module-expr</em> المعرِّفة ولـ <em>module-type</em> بالإشارة عوديًا إلى معرّفات الوحدات التي يجري تعريفها. ومن الأمثلة النموذجية على تعريف وحدة عودية:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">rec</span> <span class="hljs-type">A</span> : <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-type">Leaf</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span> | <span class="hljs-type">Node</span> <span class="hljs-keyword">of</span> <span class="hljs-type">ASet</span>.t
  <span class="hljs-keyword">val</span> compare: t -&gt; t -&gt; <span class="hljs-built_in">int</span>
<span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-type">Leaf</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span> | <span class="hljs-type">Node</span> <span class="hljs-keyword">of</span> <span class="hljs-type">ASet</span>.t
  <span class="hljs-keyword">let</span> compare t1 t2 =
    <span class="hljs-keyword">match</span> (t1, t2) <span class="hljs-keyword">with</span>
    | (<span class="hljs-type">Leaf</span> s1, <span class="hljs-type">Leaf</span> s2) -&gt; <span class="hljs-type">Stdlib</span>.compare s1 s2
    | (<span class="hljs-type">Leaf</span> _, <span class="hljs-type">Node</span> _) -&gt; <span class="hljs-number">1</span>
    | (<span class="hljs-type">Node</span> _, <span class="hljs-type">Leaf</span> _) -&gt; -<span class="hljs-number">1</span>
    | (<span class="hljs-type">Node</span> n1, <span class="hljs-type">Node</span> n2) -&gt; <span class="hljs-type">ASet</span>.compare n1 n2
<span class="hljs-keyword">end</span>
<span class="hljs-keyword">and</span> <span class="hljs-type">ASet</span>
  : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> elt = <span class="hljs-type">A</span>.t
  = <span class="hljs-type">Set</span>.<span class="hljs-type">Make</span>(<span class="hljs-type">A</span>)
</code></pre>
<p>ويمكن إعطاؤه المواصفة الآتية:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">rec</span> <span class="hljs-type">A</span> : <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-type">Leaf</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span> | <span class="hljs-type">Node</span> <span class="hljs-keyword">of</span> <span class="hljs-type">ASet</span>.t
  <span class="hljs-keyword">val</span> compare: t -&gt; t -&gt; <span class="hljs-built_in">int</span>
<span class="hljs-keyword">end</span>
<span class="hljs-keyword">and</span> <span class="hljs-type">ASet</span> : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> elt = <span class="hljs-type">A</span>.t
</code></pre>
<p>هذا امتداد تجريبي في OCaml: فصنف التعريفات العودية المقبولة، وكذلك دلالته الديناميكية، ليسا نهائيين وهما عرضة للتغيّر في إصدارات لاحقة.</p>
<p>حاليًا يشترط المترجم أن تمرّ كل دورات التبعية بين معرّفات الوحدات المعرَّفة عوديًا عبر وحدة «آمنة» واحدة على الأقل. والوحدة «آمنة» إذا كانت كل تعريفات القيم التي تحويها من أنواع دوال <em>typexpr</em>₁ <code>-&gt;</code> <em>typexpr</em>₂. ويجري تقييم تعريف الوحدة العودية ببناء قيم ابتدائية للوحدات الآمنة المعنية، بربط كل القيم (الدالية) بـ <code>fun _ -&gt; raise Undefined_recursive_module</code>. ثم تُقيَّم تعابير الوحدات المعرِّفة، وتُستبدل القيم الابتدائية للوحدات الآمنة بالقيم المحسوبة على هذا النحو. وإذا طُبِّق أحد المكوّنات الدالية لوحدة آمنة أثناء هذا الحساب (وهو ما يوافق تعريفًا عوديًا غير مؤسَّس)، فإن الاستثناء <code>Undefined_recursive_module</code> يُرفع وقت التشغيل:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">rec</span> <span class="hljs-type">M</span>: <span class="hljs-keyword">sig</span> <span class="hljs-keyword">val</span> f: <span class="hljs-built_in">unit</span> -&gt; <span class="hljs-built_in">int</span> <span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span> <span class="hljs-keyword">let</span> f <span class="hljs-literal">()</span> = <span class="hljs-type">N</span>.x <span class="hljs-keyword">end</span>
<span class="hljs-keyword">and</span> <span class="hljs-type">N</span>:<span class="hljs-keyword">sig</span> <span class="hljs-keyword">val</span> x: <span class="hljs-built_in">int</span> <span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span> <span class="hljs-keyword">let</span> x = <span class="hljs-type">M</span>.f <span class="hljs-literal">()</span> <span class="hljs-keyword">end</span>

<span class="hljs-type">Exception</span>:
<span class="hljs-type">Undefined_recursive_module</span> (<span class="hljs-string">&quot;extensions/recursivemodules.etex&quot;</span>, <span class="hljs-number">1</span>, <span class="hljs-number">43</span>).
</code></pre>
<p>وإذا لم تكن هناك وحدات آمنة على دورة تبعية ما، رُفع خطأ</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">rec</span> <span class="hljs-type">M</span>: <span class="hljs-keyword">sig</span> <span class="hljs-keyword">val</span> x: <span class="hljs-built_in">int</span> <span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span> <span class="hljs-keyword">let</span> x = <span class="hljs-type">N</span>.y <span class="hljs-keyword">end</span>
<span class="hljs-keyword">and</span> <span class="hljs-type">N</span>:<span class="hljs-keyword">sig</span> <span class="hljs-keyword">val</span> x: <span class="hljs-built_in">int</span> <span class="hljs-keyword">val</span> y:<span class="hljs-built_in">int</span> <span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span> <span class="hljs-keyword">let</span> x = <span class="hljs-type">M</span>.x <span class="hljs-keyword">let</span> y = <span class="hljs-number">0</span> <span class="hljs-keyword">end</span>

<span class="hljs-type">Error</span>: <span class="hljs-type">Cannot</span> safely evaluate the definition <span class="hljs-keyword">of</span> the following cycle
       <span class="hljs-keyword">of</span> recursively-defined modules: <span class="hljs-type">M</span> -&gt; <span class="hljs-type">N</span> -&gt; <span class="hljs-type">M</span>.
       <span class="hljs-type">There</span> are no safe modules <span class="hljs-keyword">in</span> this cycle (see manual section <span class="hljs-number">12.2</span>).
  <span class="hljs-type">Module</span> <span class="hljs-type">M</span> defines an unsafe <span class="hljs-keyword">value</span>, x .
  <span class="hljs-type">Module</span> <span class="hljs-type">N</span> defines an unsafe <span class="hljs-keyword">value</span>, x .
</code></pre>
<p>لاحظ أنه في حالة <em>المواصفة</em> يجب وضع <em>module-types</em> بين قوسين إذا استعملت البناء <code>with</code> <em>mod-constraint</em>.</p>
<h2 id="123-private-types-الأنواع-الخاصة"><bdi>12.3 Private types </bdi>(الأنواع الخاصة)</h2>
<p>تتيح تصريحات الأنواع الخاصة في تواقيع الوحدات، من الشكل <code>type t = private ...</code>، للمكتبات أن تكشف بعض جوانب تنفيذ نوع ما، لا كلها، لعملاء المكتبة. وبهذا فهي تحلّ وسطًا بين تصريحات الأنواع المجرّدة، حيث لا يُكشف أي شيء عن تنفيذ النوع، وتعريفات أنواع البيانات واختصارات الأنواع، حيث تُعلَن كل جوانب تنفيذ النوع. وتأتي تصريحات الأنواع الخاصة على ثلاثة أنماط: لأنواع المتغيّرات والسجلات (القسم 12.3.1)، ولاختصارات الأنواع (القسم 12.3.2)، ولأنواع الصفوف (القسم 12.3.3).</p>
<h3 id="1231-private-variant-and-record-types-أنواع-المتغيرات-والسجلات-الخاصة"><bdi>12.3.1 Private variant and record types </bdi>(أنواع المتغيّرات والسجلات الخاصة)</h3>
<p>(أُدخلت في Objective Caml 3.07)</p>
<pre><code class="language-text">type-representation::= ... ∣ = private [ | ] constr-decl { | constr-decl } ∣ = private record-decl
</code></pre>
<p>يمكن تفكيك قيم نوع متغيّر أو سجل مصرَّح عنه بـ <code>private</code> بشكل عادي في مطابقة الأنماط أو عبر تدوين <em>expr</em> <code>.</code> <em>field</em> للوصول إلى السجلات. غير أنه لا يمكن بناء قيم هذه الأنواع مباشرةً بتطبيق الباني أو ببناء السجل. علاوةً على ذلك، لا يُسمح بالإسناد إلى حقل قابل للتغيير في نوع سجل خاص.</p>
<p>والاستعمال النموذجي للأنواع الخاصة هو في توقيع تصدير وحدة، لضمان أن يمرّ بناء قيم النوع الخاص دومًا عبر الدوال التي توفّرها الوحدة، مع السماح في الوقت نفسه بمطابقة الأنماط خارج الوحدة المعرِّفة. مثال على ذلك:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">M</span> : <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-keyword">private</span> <span class="hljs-type">A</span> | <span class="hljs-type">B</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span>
  <span class="hljs-keyword">val</span> a : t
  <span class="hljs-keyword">val</span> b : <span class="hljs-built_in">int</span> -&gt; t
<span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-type">A</span> | <span class="hljs-type">B</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span>
  <span class="hljs-keyword">let</span> a = <span class="hljs-type">A</span>
  <span class="hljs-keyword">let</span> b n = <span class="hljs-keyword">assert</span> (n &gt; <span class="hljs-number">0</span>); <span class="hljs-type">B</span> n
<span class="hljs-keyword">end</span>
</code></pre>
<p>هنا يضمن التصريح <code>private</code> أن يكون معامل الباني <code>B</code> في أي قيمة من النوع <code>M.t</code> عددًا صحيحًا موجبًا.</p>
<p>أما بالنسبة إلى تغاير معاملاتها، فتُعالَج الأنواع الخاصة معالجة الأنواع المجرّدة. أي إن النوع الخاص إذا كانت له معاملات فإن تغايرها هو ما يُعطى صراحةً بسبق المعامل بـ «<code>+</code>» أو «<code>-</code>»، وإلا فهو ثابت.</p>
<h3 id="1232-private-type-abbreviations-اختصارات-الأنواع-الخاصة"><bdi>12.3.2 Private type abbreviations </bdi>(اختصارات الأنواع الخاصة)</h3>
<p>(أُدخلت في Objective Caml 3.11)</p>
<pre><code class="language-text">type-equation::= ... ∣ = private typexpr
</code></pre>
<p>خلافًا لاختصار النوع العادي، يصرّح اختصار النوع الخاص بنوع يتميّز عن نوع تنفيذه <em>typexpr</em>. غير أن الإكراهات من النوع إلى <em>typexpr</em> مسموحة. علاوةً على ذلك، «يعرف» المترجم نوع التنفيذ ويمكنه أن يستفيد من هذه المعرفة لتنفيذ تحسينات موجّهة بالأنواع.</p>
<p>يستعمل المثال الآتي اختصار نوع خاصًا لتعريف وحدة للأعداد الصحيحة غير السالبة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">N</span> : <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-keyword">private</span> <span class="hljs-built_in">int</span>
  <span class="hljs-keyword">val</span> of_int: <span class="hljs-built_in">int</span> -&gt; t
  <span class="hljs-keyword">val</span> to_int: t -&gt; <span class="hljs-built_in">int</span>
<span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-built_in">int</span>
  <span class="hljs-keyword">let</span> of_int n = <span class="hljs-keyword">assert</span> (n &gt;= <span class="hljs-number">0</span>); n
  <span class="hljs-keyword">let</span> to_int n = n
<span class="hljs-keyword">end</span>
</code></pre>
<p>النوع <code>N.t</code> غير متوافق مع <code>int</code>، ما يضمن عدم الخلط بين الأعداد الصحيحة غير السالبة والأعداد الصحيحة العادية. غير أنه إذا كان <code>x</code> من النوع <code>N.t</code> فإن الإكراه <code>(x :&gt; int)</code> قانوني ويعيد العدد الصحيح الكامن، تمامًا مثل <code>N.to_int x</code>. الإكراهات العميقة مدعومة أيضًا: إذا كانت <code>l</code> من النوع <code>N.t list</code> فإن الإكراه <code>(l :&gt; int list)</code> يعيد قائمة الأعداد الصحيحة الكامنة، مثل <code>List.map N.to_int l</code> لكن دون نسخ القائمة <code>l</code>.</p>
<p>لاحظ أن الإكراه <code>(</code> <em>expr</em> <code>:&gt;</code> <em>typexpr</em> <code>)</code> هو في الحقيقة صيغة مختصرة، ولن يعمل في حضور اختصارات خاصة إلا إذا لم يكن في نوع <em>expr</em> ولا في <em>typexpr</em> أي متغيّر نوع. وإذا كان فيهما متغيّر نوع وجب استعمال الصيغة الكاملة <code>(</code> <em>expr</em> <code>:</code> <em>typexpr</em>₁ <code>:&gt;</code> <em>typexpr</em>₂ <code>)</code> حيث <em>typexpr</em>₁ هو النوع المتوقّع لـ <em>expr</em>. وعلى نحو ملموس، سيكون ذلك <code>(x : N.t :&gt; int)</code> و<code>(l : N.t list :&gt; int list)</code> للمثالين السابقين.</p>
<h3 id="1233-private-row-types-أنواع-الصفوف-الخاصة"><bdi>12.3.3 Private row types </bdi>(أنواع الصفوف الخاصة)</h3>
<p>(أُدخلت في Objective Caml 3.09)</p>
<pre><code class="language-text">type-equation::= ... ∣ = private typexpr
</code></pre>
<p>أنواع الصفوف الخاصة هي اختصارات أنواع يُترك فيها جزء من بنية النوع مجرّدًا. وعلى نحو ملموس، يجب أن يدلّ <em>typexpr</em> في ما سبق على نوع كائن أو على نوع متغيّر متعدّد الأشكال، مع إبقاء بعض إمكان التنقيح. وإذا استُعمل التصريح الخاص في واجهة، جاز للتنفيذ الموافق أن يوفّر نسخة أرضية أو نوعًا خاصًا منقّحًا.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">M</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> c = <span class="hljs-keyword">private</span> &lt; x : <span class="hljs-built_in">int</span>; .. &gt; <span class="hljs-keyword">val</span> o : c <span class="hljs-keyword">end</span> =
<span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">class</span> c = <span class="hljs-keyword">object</span> <span class="hljs-keyword">method</span> x = <span class="hljs-number">3</span> <span class="hljs-keyword">method</span> y = <span class="hljs-number">2</span> <span class="hljs-keyword">end</span>
  <span class="hljs-keyword">let</span> o = <span class="hljs-keyword">new</span> c
<span class="hljs-keyword">end</span>
</code></pre>
<p>هذا التصريح يفعل أكثر من إخفاء الدالة <code>y</code>، فهو يجعل النوع <code>c</code> غير متوافق مع أي نوع كائن مغلق آخر، بمعنى أن <code>o</code> وحده سيكون من النوع <code>c</code>. ومن هذه الجهة يتصرّف على غرار أنواع السجلات الخاصة. لكن أنواع الصفوف الخاصة أكثر مرونة من حيث التنقيح التدريجي. ويمكن استعمال هذه الميزة بالاقتران مع الموصِّلات.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">F</span>(<span class="hljs-type">X</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> c = <span class="hljs-keyword">private</span> &lt; x : <span class="hljs-built_in">int</span>; .. &gt; <span class="hljs-keyword">end</span>) =
<span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">let</span> get_x (o : <span class="hljs-type">X</span>.c) = o#x
<span class="hljs-keyword">end</span>
<span class="hljs-keyword">module</span> <span class="hljs-type">G</span>(<span class="hljs-type">X</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> c = <span class="hljs-keyword">private</span> &lt; x : <span class="hljs-built_in">int</span>; y : <span class="hljs-built_in">int</span>; .. &gt; <span class="hljs-keyword">end</span>) =
<span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">include</span> <span class="hljs-type">F</span>(<span class="hljs-type">X</span>)
  <span class="hljs-keyword">let</span> get_y (o : <span class="hljs-type">X</span>.c) = o#y
<span class="hljs-keyword">end</span>
</code></pre>
<p>يمكن تنقيح نوع متغيّر متعدّد الأشكال [t]، مثلًا</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = [ <span class="hljs-type">\`A</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span> | <span class="hljs-type">\`B</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">bool</span> ]
</code></pre>
<p>بطريقتين. فيمكن للتعريف [u] أن يضيف حقولًا جديدة إلى [t]، والتصريح</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> u = <span class="hljs-keyword">private</span> [&gt; t]
</code></pre>
<p>يُبقي تلك الحقول الجديدة مجرّدة. وبناء قيم من النوع [u] ممكن باستعمال المتغيّرات المعروفة من [t]، لكن أي مطابقة أنماط ستتطلّب حالة افتراضية لمعالجة الحقول الإضافية المحتملة. وبالعكس، يمكن للتعريف [u] أن يقيّد حقول [t] بالتجريد: فالتصريح</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> v = <span class="hljs-keyword">private</span> [&lt; t &gt; <span class="hljs-type">\`A</span>]
</code></pre>
<p>يوافق أنواع المتغيّرات الخاصة. فلا يمكن إنشاء قيمة من النوع الخاص [v] إلا باستعمال البواني المذكورة صراحةً كحاضرة، <code>(\`A n)</code> في هذا المثال؛ ومع ذلك، عند مطابقة الأنماط على [v] ينبغي افتراض أن أيًّا من بواني [t] قد يكون حاضرًا.</p>
<p>وعلى غرار الأنواع المجرّدة، لا يُستنتج تغاير معاملات الأنواع، بل يجب إعطاؤه صراحةً.</p>
<h2 id="124-locally-abstract-types-الأنواع-المجردة-محليا"><bdi>12.4 Locally abstract types </bdi>(الأنواع المجرّدة محليًا)</h2>
<p>(أُدخلت في OCaml 3.12، وأُضيفت الصيغة المختصرة في 4.03)</p>
<pre><code class="language-text">parameter::= ... ∣ ( type { typeconstr-name }⁺ )
</code></pre>
<p>يُدخل التعبير <code>fun</code> <code>(</code> <code>type</code> <em>typeconstr-name</em> <code>)</code> <code>-&gt;</code> <em>expr</em> باني نوع اسمه <em>typeconstr-name</em> يُعدّ مجرّدًا في نطاق التعبير الفرعي، ثم يُستبدل بمتغيّر نوع جديد. لاحظ أنه خلافًا لما قد يوحي به التركيب، فإن التعبير <code>fun</code> <code>(</code> <code>type</code> <em>typeconstr-name</em> <code>)</code> <code>-&gt;</code> <em>expr</em> نفسه لا يوقف تقييم <em>expr</em> كما تفعل التجريدية العادية. وقد اختير هذا التركيب ليناسب سياق تصريحات الدوال، حيث يُستعمل عمومًا. ويمكن خلط معاملات الدوال العادية بمعاملات الأنواع الصورية بحرّية، كما في:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> f = <span class="hljs-keyword">fun</span> (<span class="hljs-keyword">type</span> t) (foo : t <span class="hljs-built_in">list</span>) -&gt; …
</code></pre>
<p>بل واستعمال التركيب البديل لتصريح الدوال:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> f (<span class="hljs-keyword">type</span> t) (foo : t <span class="hljs-built_in">list</span>) = …
</code></pre>
<p>وإذا احتجنا إلى إدخال عدة أنواع مجرّدة محليًا، أمكن استعمال التركيب <code>fun</code> <code>(</code> <code>type</code> <em>typeconstr-name</em>₁ … <em>typeconstr-name</em>ₙ <code>)</code> <code>-&gt;</code> <em>expr</em> سكرًا نحويًا مقابل <code>fun</code> <code>(</code> <code>type</code> <em>typeconstr-name</em>₁ <code>)</code> <code>-&gt;</code> … <code>-&gt;</code> <code>fun</code> <code>(</code> <code>type</code> <em>typeconstr-name</em>ₙ <code>)</code> <code>-&gt;</code> <em>expr</em>. مثلًا:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> f = <span class="hljs-keyword">fun</span> (<span class="hljs-keyword">type</span> t u v) -&gt; <span class="hljs-keyword">fun</span> (foo : (t * u * v) <span class="hljs-built_in">list</span>) -&gt; …
<span class="hljs-keyword">let</span> f&#x27; (<span class="hljs-keyword">type</span> t u v) (foo : (t * u * v) <span class="hljs-built_in">list</span>) = …
</code></pre>
<p>هذا البناء مفيد لأن بواني الأنواع التي يدخلها يمكن استعمالها في مواضع لا يُسمح فيها بمتغيّر نوع. فيمكن المرء مثلًا أن يستعمله لتعريف استثناء في وحدة محلية داخل دالة متعدّدة الأشكال.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> f (<span class="hljs-keyword">type</span> t) <span class="hljs-literal">()</span> =
  <span class="hljs-keyword">let</span> <span class="hljs-keyword">module</span> <span class="hljs-type">M</span> = <span class="hljs-keyword">struct</span> <span class="hljs-keyword">exception</span> <span class="hljs-type">E</span> <span class="hljs-keyword">of</span> t <span class="hljs-keyword">end</span> <span class="hljs-keyword">in</span>
  (<span class="hljs-keyword">fun</span> x -&gt; <span class="hljs-type">M</span>.<span class="hljs-type">E</span> x), (<span class="hljs-keyword">function</span> <span class="hljs-type">M</span>.<span class="hljs-type">E</span> x -&gt; <span class="hljs-type">Some</span> x | _ -&gt; <span class="hljs-type">None</span>)
</code></pre>
<p>وإليك مثالًا آخر:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> sort_uniq (<span class="hljs-keyword">type</span> s) (cmp : s -&gt; s -&gt; <span class="hljs-built_in">int</span>) =
  <span class="hljs-keyword">let</span> <span class="hljs-keyword">module</span> <span class="hljs-type">S</span> = <span class="hljs-type">Set</span>.<span class="hljs-type">Make</span>(<span class="hljs-keyword">struct</span> <span class="hljs-keyword">type</span> t = s <span class="hljs-keyword">let</span> compare = cmp <span class="hljs-keyword">end</span>) <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">fun</span> l -&gt;
    <span class="hljs-type">S</span>.elements (<span class="hljs-type">List</span>.fold_right <span class="hljs-type">S</span>.add l <span class="hljs-type">S</span>.empty)
</code></pre>
<p>وهو مفيد أيضًا للغاية في الوحدات من المرتبة الأولى (انظر القسم 12.5) وفي أنواع البيانات الجبرية المعمّمة (GADT: انظر القسم 12.10).</p>
<h5><bdi>Polymorphic syntax </bdi>(التركيب متعدّد الأشكال)</h5>
<p>(أُدخل في OCaml 4.00)</p>
<pre><code class="language-text">let-binding::= ... ∣ value-name : type { typeconstr-name }⁺ . typexpr = expr class-field::= ... ∣ method [private] method-name : type { typeconstr-name }⁺ . typexpr = expr ∣ method! [private] method-name : type { typeconstr-name }⁺ . typexpr = expr
</code></pre>
<p>لا يجعل بناء التركيب <code>(type</code> <em>typeconstr-name</em><code>)</code> متغيّر النوع الذي يدخله متعدّد الأشكال بحد ذاته، لكنه يمكن أن يُجمع مع تعليقات متعدّدة الأشكال صريحة حيث يلزم. والقاعدة أعلاه مقدَّمة سكرًا نحويًا لتسهيل ذلك:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> f : <span class="hljs-keyword">type</span> t1 t2. t1 * t2 <span class="hljs-built_in">list</span> -&gt; t1 = …
</code></pre>
<p>يُوسَّع تلقائيًا إلى</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> f : <span class="hljs-symbol">&#x27;t1</span> <span class="hljs-symbol">&#x27;t2</span>. <span class="hljs-symbol">&#x27;t1</span> * <span class="hljs-symbol">&#x27;t2</span> <span class="hljs-built_in">list</span> -&gt; <span class="hljs-symbol">&#x27;t1</span> =
  <span class="hljs-keyword">fun</span> (<span class="hljs-keyword">type</span> t1) (<span class="hljs-keyword">type</span> t2) -&gt; ( … : t1 * t2 <span class="hljs-built_in">list</span> -&gt; t1)
</code></pre>
<p>وقد يكون هذا التركيب مفيدًا جدًا عند تعريف دوال عودية تشمل GADT، انظر القسم 12.10 لشرح أوفى.</p>
<p>وتُوفَّر الميزة نفسها لتعريفات الدوال.</p>
<h2 id="125-module-dependent-functions-and-first-class-modules-الدوال-المعتمدة-على-الوحدات-والوحدات-من-المرتبة-الأولى"><bdi>12.5 Module-dependent functions and first-class modules </bdi>(الدوال المعتمدة على الوحدات والوحدات من المرتبة الأولى)</h2>
<p>(أُدخلت الوحدات من المرتبة الأولى في OCaml 3.12؛ وتركيب الأنماط واستنتاج أنواع الحزم في 4.00؛ والمقارنة البنيوية لأنواع الحزم في 4.02؛ وقلّة الأقواس المطلوبة بدءًا من 4.05. وأُدخلت الدوال المعتمدة على الوحدات في 5.5.)</p>
<p>تتيح الدوال المعتمدة على الوحدات والوحدات من المرتبة الأولى التعامل مع الوحدات بوصفها قيمًا، ولا سيّما قبول وحدات معاملات للدوال.</p>
<h3 id="1251-introduction-مقدمة"><bdi>12.5.1 Introduction </bdi>(مقدمة)</h3>
<h5><bdi>Module-dependent functions: functions parameterized over a module </bdi>(الدوال المعتمدة على الوحدات: دوال مُعاملة على وحدة)</h5>
<p>يمكن كتابة دالة <code>sort0</code> تُرتّب العناصر بإضافتها إلى مجموعة مرتّبة ثم تقرأها مرة أخرى بالترتيب:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> sort0 (<span class="hljs-keyword">type</span> a) cmp li =
  <span class="hljs-keyword">let</span> <span class="hljs-keyword">module</span> <span class="hljs-type">M</span> = <span class="hljs-keyword">struct</span> <span class="hljs-keyword">type</span> t = a <span class="hljs-keyword">let</span> compare = cmp <span class="hljs-keyword">end</span> <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">let</span> <span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> = <span class="hljs-type">Stdlib</span>.<span class="hljs-type">Set</span>.<span class="hljs-type">Make</span>(<span class="hljs-type">M</span>) <span class="hljs-keyword">in</span>
  <span class="hljs-type">MSet</span>.elements (<span class="hljs-type">List</span>.fold_right <span class="hljs-type">MSet</span>.add li <span class="hljs-type">MSet</span>.empty)

<span class="hljs-keyword">let</span> example = sort0 <span class="hljs-type">Int</span>.compare [<span class="hljs-number">3</span>; <span class="hljs-number">1</span>; <span class="hljs-number">2</span>]

<span class="hljs-keyword">val</span> sort0 : (<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-built_in">int</span>) -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
<span class="hljs-keyword">val</span> example : <span class="hljs-built_in">int</span> <span class="hljs-built_in">list</span> = [<span class="hljs-number">1</span>; <span class="hljs-number">2</span>; <span class="hljs-number">3</span>]
</code></pre>
<p>وباستعمال الدوال المعتمدة على الوحدات يمكن أيضًا التعبير عن <code>sort</code> بوصفها دالة مُعاملة على وحدة مجموعة مرتّبة. وهذا يتيح للمستدعين اختيار تنفيذ المجموعة المرتّبة الذي يريدونه، وقد يكون مخصّصًا لنوعهم؛ فمجموعات الأعداد الصحيحة مثلًا يمكن تمثيلها بمصفوفات بِتِّية أو بتمثيلات مضغوطة للمجالات الكثيفة.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> sort (<span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span>) li =
  <span class="hljs-type">MSet</span>.elements (<span class="hljs-type">List</span>.fold_right <span class="hljs-type">MSet</span>.add li <span class="hljs-type">MSet</span>.empty)

<span class="hljs-keyword">val</span> sort : (<span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span>) -&gt; <span class="hljs-type">MSet</span>.elt <span class="hljs-built_in">list</span> -&gt; <span class="hljs-type">MSet</span>.elt <span class="hljs-built_in">list</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>يستعمل تصريح <code>sort</code> تركيب النمط <code>(module M : S)</code>، الذي يسمح بأن تكون معاملات الدوال وحدات بدل قيم عادية. ونسمّي <code>sort</code> دالة <em>معتمدة على وحدة</em> لأن الوحدة المعاملة تظهر في نوعها، <code>(module MSet : Set.S) -&gt; MSet.elt list -&gt; MSet.elt list</code>، على يمين السهم <code>(module MSet : Set.S) -&gt; ...</code>، عبر ورودات النوع <code>MSet.elt</code>.</p>
<p>ولتطبيق الدالة <code>sort</code> نستعمل البناء <code>(module M)</code> لتقديم المعامل، أو <code>(module M : S)</code> للتصريح بالتوقيع المقصود.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">ISetIncr</span> = <span class="hljs-type">Set</span>.<span class="hljs-type">Make</span>(<span class="hljs-type">Int</span>)
<span class="hljs-keyword">module</span> <span class="hljs-type">ISetDecr</span> =
  <span class="hljs-type">Set</span>.<span class="hljs-type">Make</span>(<span class="hljs-keyword">struct</span>
    <span class="hljs-keyword">type</span> t = <span class="hljs-built_in">int</span>
    <span class="hljs-keyword">let</span> compare i1 i2 = <span class="hljs-type">Int</span>.compare i2 i1
  <span class="hljs-keyword">end</span>)
</code></pre>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> example = sort (<span class="hljs-keyword">module</span> <span class="hljs-type">ISetIncr</span>) [<span class="hljs-number">3</span>; <span class="hljs-number">1</span>; <span class="hljs-number">2</span>];;

<span class="hljs-keyword">val</span> example : <span class="hljs-type">ISetIncr</span>.elt <span class="hljs-built_in">list</span> = [<span class="hljs-number">1</span>; <span class="hljs-number">2</span>; <span class="hljs-number">3</span>]

# <span class="hljs-keyword">let</span> example = sort (<span class="hljs-keyword">module</span> <span class="hljs-type">ISetDecr</span>) [<span class="hljs-number">3</span>; <span class="hljs-number">1</span>; <span class="hljs-number">2</span>];;

<span class="hljs-keyword">val</span> example : <span class="hljs-type">ISetDecr</span>.elt <span class="hljs-built_in">list</span> = [<span class="hljs-number">3</span>; <span class="hljs-number">2</span>; <span class="hljs-number">1</span>]
</code></pre>
<p>هذا يوفّر بديلًا خفيفًا للموصِّلات. فيمكن التعبير عن الدالة <code>sort</code> أيضًا باستعمال موصِّل <code>Sort</code>:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">Sort</span> (<span class="hljs-type">MSet</span> : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span>) = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">let</span> f li =
    <span class="hljs-type">MSet</span>.elements (<span class="hljs-type">List</span>.fold_right <span class="hljs-type">MSet</span>.add li <span class="hljs-type">MSet</span>.empty)
<span class="hljs-keyword">end</span>

<span class="hljs-keyword">module</span> <span class="hljs-type">Sort</span> :
  (<span class="hljs-type">MSet</span> : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span>) -&gt; <span class="hljs-keyword">sig</span> <span class="hljs-keyword">val</span> f : <span class="hljs-type">MSet</span>.elt <span class="hljs-built_in">list</span> -&gt; <span class="hljs-type">MSet</span>.elt <span class="hljs-built_in">list</span> <span class="hljs-keyword">end</span>
</code></pre>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> <span class="hljs-keyword">module</span> <span class="hljs-type">S</span> = <span class="hljs-type">Sort</span>(<span class="hljs-type">ISetDecr</span>) <span class="hljs-keyword">in</span> <span class="hljs-type">S</span>.f [<span class="hljs-number">3</span>; <span class="hljs-number">1</span>; <span class="hljs-number">2</span>];;

- : <span class="hljs-type">ISetDecr</span>.elt <span class="hljs-built_in">list</span> = [<span class="hljs-number">3</span>; <span class="hljs-number">2</span>; <span class="hljs-number">1</span>]
</code></pre>
<h5><bdi>Use-case: abstracting over algebraic structures </bdi>(حالة استعمال: التجريد على البنى الجبرية)</h5>
<p>توفّر الدوال المعتمدة على الوحدات طريقة جميلة لتنفيذ شيفرة مُعاملة على عائلات من بنى الأنواع، مثلًا على أي موناد.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">Monad</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> t
  <span class="hljs-keyword">val</span> return : <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> t
  <span class="hljs-keyword">val</span> bind : <span class="hljs-symbol">&#x27;a</span> t -&gt; (<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span> t) -&gt; <span class="hljs-symbol">&#x27;b</span> t
<span class="hljs-keyword">end</span>

<span class="hljs-keyword">let</span> mapM (<span class="hljs-keyword">module</span> <span class="hljs-type">M</span> : <span class="hljs-type">Monad</span>) (f : <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span> <span class="hljs-type">M</span>.t) (li : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span>) : <span class="hljs-symbol">&#x27;b</span> <span class="hljs-built_in">list</span> <span class="hljs-type">M</span>.t =
  <span class="hljs-keyword">let</span> ( <span class="hljs-keyword">let</span>* ) = <span class="hljs-type">M</span>.bind <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> loop = <span class="hljs-keyword">function</span>
  | <span class="hljs-literal">[]</span> -&gt; <span class="hljs-type">M</span>.return <span class="hljs-literal">[]</span>
  | x::xs -&gt;
    <span class="hljs-keyword">let</span>* y = f x <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">let</span>* ys = loop xs <span class="hljs-keyword">in</span>
    <span class="hljs-type">M</span>.return (y :: ys)
  <span class="hljs-keyword">in</span> loop li

<span class="hljs-comment">(* Example use-case: a map on the Result monad *)</span>
<span class="hljs-keyword">let</span> map_result (<span class="hljs-keyword">type</span> e)
: (<span class="hljs-symbol">&#x27;a</span> -&gt; (<span class="hljs-symbol">&#x27;b</span>, e) result) -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> -&gt; (<span class="hljs-symbol">&#x27;b</span> <span class="hljs-built_in">list</span>, e) result
= <span class="hljs-keyword">let</span> <span class="hljs-keyword">module</span> <span class="hljs-type">R</span> = <span class="hljs-keyword">struct</span>
    <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> t = (<span class="hljs-symbol">&#x27;a</span>, e) result
    <span class="hljs-keyword">let</span> return = <span class="hljs-type">Result</span>.ok
    <span class="hljs-keyword">let</span> bind = <span class="hljs-type">Result</span>.bind
  <span class="hljs-keyword">end</span> <span class="hljs-keyword">in</span> mapM (<span class="hljs-keyword">module</span> <span class="hljs-type">R</span>)
</code></pre>
<h5><bdi>First-class modules </bdi>(الوحدات من المرتبة الأولى)</h5>
<p>في تطبيق الدالة <code>sort (module ISetIncr)</code> من مثالنا أعلاه نقول إن معامل الوحدة <em>ساكن</em>: فهو معروف وقت الترجمة.</p>
<p>وتتيح الوحدات من المرتبة الأولى بناء قيم <em>ديناميكية</em> تمثّل وحدات، بحيث يعتمد اختيار الوحدة على حسابات وقت التشغيل. فإذا كانت <code>M</code> وحدة ذات توقيع <code>S</code>، فإن <code>(module M : S)</code> تعبير من النوع <code>(module S)</code>، ونقول إنه «يحزم» الوحدة <code>M</code> بوصفها قيمة.</p>
<p>والاستعمال النموذجي للوحدات من المرتبة الأولى هو الاختيار وقت التشغيل بين عدة تنفيذات لتوقيع ما. فكل تنفيذ بنية يمكن حزمها في وحدة من المرتبة الأولى ثم تخزينها في بنية بيانات كجدول تجزئة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> picture = …
<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">DEVICE</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">val</span> draw : picture -&gt; <span class="hljs-built_in">unit</span>
  …
<span class="hljs-keyword">end</span>
<span class="hljs-keyword">let</span> devices : (<span class="hljs-built_in">string</span>, (<span class="hljs-keyword">module</span> <span class="hljs-type">DEVICE</span>)) <span class="hljs-type">Hashtbl</span>.t = <span class="hljs-type">Hashtbl</span>.create <span class="hljs-number">17</span>

<span class="hljs-keyword">module</span> <span class="hljs-type">SVG</span> = <span class="hljs-keyword">struct</span> … <span class="hljs-keyword">end</span>
<span class="hljs-keyword">let</span> _ = <span class="hljs-type">Hashtbl</span>.add devices <span class="hljs-string">&quot;SVG&quot;</span> (<span class="hljs-keyword">module</span> <span class="hljs-type">SVG</span> : <span class="hljs-type">DEVICE</span>)

<span class="hljs-keyword">module</span> <span class="hljs-type">PDF</span> = <span class="hljs-keyword">struct</span> … <span class="hljs-keyword">end</span>
<span class="hljs-keyword">let</span> _ = <span class="hljs-type">Hashtbl</span>.add devices <span class="hljs-string">&quot;PDF&quot;</span> (<span class="hljs-keyword">module</span> <span class="hljs-type">PDF</span> : <span class="hljs-type">DEVICE</span>)
</code></pre>
<p>ويمكن لتعبير الوحدة <code>(val e : S)</code> بعد ذلك أن <em>يفكّ حزمة</em> قيمة وحدة محزومة <code>(e : (module S))</code> ويعيدها وحدة. وفي مثالنا يمكن اختيار تنفيذ واحد استنادًا إلى معاملات سطر الأوامر:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> parse_cmdline <span class="hljs-literal">()</span> = …
<span class="hljs-keyword">module</span> <span class="hljs-type">Device</span> =
  (<span class="hljs-keyword">val</span> (<span class="hljs-keyword">let</span> device_name = parse_cmdline <span class="hljs-literal">()</span> <span class="hljs-keyword">in</span>
        <span class="hljs-keyword">try</span> <span class="hljs-type">Hashtbl</span>.find devices device_name
        <span class="hljs-keyword">with</span> <span class="hljs-type">Not_found</span> -&gt;
          <span class="hljs-type">Printf</span>.eprintf <span class="hljs-string">&quot;Unknown device %s\\n&quot;</span> device_name;
          exit <span class="hljs-number">2</span>)
   : <span class="hljs-type">DEVICE</span>)
</code></pre>
<p>أو يمكن إجراء الاختيار داخل دالة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> draw_using_device device_name picture =
  <span class="hljs-keyword">let</span> <span class="hljs-keyword">module</span> <span class="hljs-type">Device</span> =
    (<span class="hljs-keyword">val</span> (<span class="hljs-type">Hashtbl</span>.find devices device_name) : <span class="hljs-type">DEVICE</span>)
  <span class="hljs-keyword">in</span>
  <span class="hljs-type">Device</span>.draw picture

<span class="hljs-comment">(* or, equivalently *)</span>
<span class="hljs-keyword">let</span> draw_using_device device_name picture =
  <span class="hljs-keyword">let</span> (<span class="hljs-keyword">module</span> <span class="hljs-type">Device</span> : <span class="hljs-type">DEVICE</span>) = <span class="hljs-type">Hashtbl</span>.find devices device_name <span class="hljs-keyword">in</span>
  <span class="hljs-type">Device</span>.draw picture
</code></pre>
<h5><bdi>Limitation: selecting a module at runtime </bdi>(قيد: اختيار وحدة وقت التشغيل)</h5>
<p>هناك قيد على الدوال المعتمدة على الوحدات <code>fun (module A : S) -&gt; ...</code>: إذا كان نوع جسم الدالة (<code>...</code>) <em>يعتمد</em> على معامل الوحدة <code>A</code>، فإن هذه الدالة لا يُسمح لها إلا بمعاملات وحدات ساكنة من الشكل <code>(module M : S)</code>، لا بتعابير عشوائية من النوع <code>(module S)</code>. ولا وجود لهذا القيد إذا لم يذكر نوع الجسم <code>A</code>، أو إذا أمكن للمدقّق النوعي إزالة ورودات <code>A</code> بإدراج معادلات الأنواع (مثلًا حين يساوي <code>A.t</code> النوع <code>int</code>).</p>
<p>والدالة <code>sort</code> من الفقرة 12.5.1 دالة معتمدة على وحدة من هذا القبيل: فنوعها <code>(module MSet : Set.S) -&gt; MSet.elt list -&gt; MSet.elt list</code>، حيث تُستعمل الوحدة <code>MSet</code> على يمين السهم <code>(module MSet : Set.S) -&gt; ...</code>. والمثال الآتي مرفوض:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> sort_order = <span class="hljs-type">\`Decr</span>
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> wrong =
  sort
    (<span class="hljs-keyword">match</span> sort_order <span class="hljs-keyword">with</span>
     | <span class="hljs-type">\`Incr</span> -&gt; (<span class="hljs-keyword">module</span> <span class="hljs-type">ISetIncr</span>)
     | <span class="hljs-type">\`Decr</span> -&gt; (<span class="hljs-keyword">module</span> <span class="hljs-type">ISetDecr</span>))
    [<span class="hljs-number">2</span>; <span class="hljs-number">4</span>]

<span class="hljs-type">Error</span>: <span class="hljs-type">This</span> expression has <span class="hljs-keyword">type</span>
         (<span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span>) -&gt; <span class="hljs-type">MSet</span>.elt <span class="hljs-built_in">list</span> -&gt; <span class="hljs-type">MSet</span>.elt <span class="hljs-built_in">list</span>
       but an expression was expected <span class="hljs-keyword">of</span> <span class="hljs-keyword">type</span> (<span class="hljs-keyword">module</span> <span class="hljs-type">Set</span>.<span class="hljs-type">S</span>) -&gt; <span class="hljs-symbol">&#x27;a</span>
       <span class="hljs-type">The</span> <span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> would escape its scope
<span class="hljs-type">This</span> <span class="hljs-keyword">function</span> is <span class="hljs-keyword">module</span>-dependent. <span class="hljs-type">The</span> dependency is preserved
<span class="hljs-keyword">when</span> the <span class="hljs-keyword">function</span> is passed a static <span class="hljs-keyword">module</span> argument (<span class="hljs-keyword">module</span> <span class="hljs-type">M</span> : <span class="hljs-type">S</span>)
<span class="hljs-keyword">or</span> (<span class="hljs-keyword">module</span> <span class="hljs-type">M</span>). <span class="hljs-type">Its</span> argument here is not static, so the <span class="hljs-keyword">type</span>-checker
tried instead <span class="hljs-keyword">to</span> change the <span class="hljs-keyword">function</span> <span class="hljs-keyword">type</span> <span class="hljs-keyword">to</span> be non-dependent.
</code></pre>
<p>وفي بعض الحالات، ومنها هذا المثال، يمكن إعادة كتابة الشيفرة لتستعمل معامل وحدة ساكنًا من جديد:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> okay =
  <span class="hljs-keyword">let</span> m : (<span class="hljs-keyword">module</span> <span class="hljs-type">Set</span>.<span class="hljs-type">S</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> elt = <span class="hljs-built_in">int</span>) =
    <span class="hljs-keyword">match</span> sort_order <span class="hljs-keyword">with</span>
    | <span class="hljs-type">\`Incr</span> -&gt; (<span class="hljs-keyword">module</span> <span class="hljs-type">ISetIncr</span>)
    | <span class="hljs-type">\`Decr</span> -&gt; (<span class="hljs-keyword">module</span> <span class="hljs-type">ISetDecr</span>)
  <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">let</span> <span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> = (<span class="hljs-keyword">val</span> m) <span class="hljs-keyword">in</span>
  sort (<span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span>) [<span class="hljs-number">2</span>; <span class="hljs-number">4</span>]

<span class="hljs-keyword">val</span> okay : <span class="hljs-built_in">int</span> <span class="hljs-built_in">list</span> = [<span class="hljs-number">4</span>; <span class="hljs-number">2</span>]
</code></pre>
<p>لاحظ أن <code>MSet.elt</code> لا يمكن أن يظهر في نوع <code>okay</code>، لأن الوحدة <code>MSet</code> معرَّفة محليًا فقط. وفي هذا المثال يذكر نوع إرجاع <code>sort</code> النوع <code>MSet.elt</code>، لكن هذا النوع يساوي <code>int</code> فيمكن تبسيطه وإسقاطه.</p>
<p>وأخيرًا يمكن أيضًا إزالة التبعية من تعريف <code>sort</code> باستبدال توقيع المعامل <code>Set.S</code> بالتوقيع <code>Set.S with type elt = a</code>، الذي يستعمل نوعًا مجرّدًا محليًا <code>(type a)</code> (انظر 12.4). وكان هذا النهج الوحيد المتاح قبل إدخال الدوال المعتمدة على الوحدات في اللغة، لكنه أقل مرونة لأنه يتطلّب تغيير تعريف الدالة لا موضع الاستدعاء وحده.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> sort_nondep (<span class="hljs-keyword">type</span> a) (<span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> elt = a) (li : a <span class="hljs-built_in">list</span>) =
  <span class="hljs-type">MSet</span>.elements (<span class="hljs-type">List</span>.fold_right <span class="hljs-type">MSet</span>.add li <span class="hljs-type">MSet</span>.empty)

<span class="hljs-keyword">let</span> also_okay =
  sort_nondep
    (<span class="hljs-keyword">match</span> sort_order <span class="hljs-keyword">with</span>
     | <span class="hljs-type">\`Incr</span> -&gt; (<span class="hljs-keyword">module</span> <span class="hljs-type">ISetIncr</span>)
     | <span class="hljs-type">\`Decr</span> -&gt; (<span class="hljs-keyword">module</span> <span class="hljs-type">ISetDecr</span>))
    [<span class="hljs-number">2</span>; <span class="hljs-number">4</span>]

<span class="hljs-keyword">val</span> sort_nondep :
  (<span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> elt = <span class="hljs-symbol">&#x27;a</span>) -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">list</span> -&gt; <span class="hljs-type">MSet</span>.elt <span class="hljs-built_in">list</span> =
  &lt;<span class="hljs-keyword">fun</span>&gt;
<span class="hljs-keyword">val</span> also_okay : <span class="hljs-type">ISetIncr</span>.elt <span class="hljs-built_in">list</span> = [<span class="hljs-number">4</span>; <span class="hljs-number">2</span>]
</code></pre>
<p>لاحظ أن إزالة التبعيات باستعمال <code>(type a)</code> على هذا النحو لا يمكن أن تجرى إلا للأنواع غير المُعاملة مثل <code>elt</code>، لا للأنواع المُعاملة مثل <code>'a t</code>؛ فلا يوجد تجريد مقابل <code>(type 'a t)</code>. ولم يكن ذلك ممكنًا في مثال <code>mapM</code> أعلاه، الذي يعتمد على وحدة تحوي نوعًا مُعاملًا <code>'a M.t</code>، ومن ثمّ لا يمكن أن تُمرَّر إليه معاملات وحدات مختارة ديناميكيًا.</p>
<h5><bdi>Limitation: n-ary applications </bdi>(قيد: التطبيقات من الرتبة n)</h5>
<p>يفشل المثال الآتي، حيث <code>sort</code> هي دالتنا المعتمدة على وحدة من قبل:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> sort (<span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span>) li =
  <span class="hljs-type">MSet</span>.elements (<span class="hljs-type">List</span>.fold_right <span class="hljs-type">MSet</span>.add li <span class="hljs-type">MSet</span>.empty)

<span class="hljs-keyword">let</span> wrong = <span class="hljs-type">Fun</span>.id sort (<span class="hljs-keyword">module</span> <span class="hljs-type">ISetIncr</span>) [<span class="hljs-number">2</span>; <span class="hljs-number">3</span>]

<span class="hljs-type">Error</span>: <span class="hljs-type">The</span> <span class="hljs-keyword">value</span> sort has <span class="hljs-keyword">type</span>
         (<span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> : <span class="hljs-type">Set</span>.<span class="hljs-type">S</span>) -&gt; <span class="hljs-type">MSet</span>.elt <span class="hljs-built_in">list</span> -&gt; <span class="hljs-type">MSet</span>.elt <span class="hljs-built_in">list</span>
       but an expression was expected <span class="hljs-keyword">of</span> <span class="hljs-keyword">type</span> (<span class="hljs-keyword">module</span> <span class="hljs-type">Set</span>.<span class="hljs-type">S</span>) -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span>
       <span class="hljs-type">The</span> <span class="hljs-keyword">module</span> <span class="hljs-type">MSet</span> would escape its scope
</code></pre>
<p>المشكلة تأتي من تفاصيل دقيقة في التدقيق النوعي لتطبيقات الدوال من الرتبة n. فهذا يُدقَّق بوصفه <code>Fun.id</code> الذي مُرِّر إليه ثلاثة معاملات، ولا يُستعمل في حلّ تطبيق الوحدة إلا نوع <code>Fun.id</code> (لا معاملاته)، فلا يكون أي نوع دالة معتمد على وحدة معروفًا في تلك اللحظة.</p>
<p>ويمكن إصلاح المثال بتطبيق <code>Fun.id sort</code> أولًا، ثم تمرير معامل الوحدة في تطبيق منفصل. حينها سيُستعمل النوع المعتمد على الوحدة لـ <code>Fun.id sort</code> في تدقيق تطبيق الوحدة. ويمكن فعل ذلك بإضافة أقواس إضافية ببساطة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> fixed = (<span class="hljs-type">Fun</span>.id sort) (<span class="hljs-keyword">module</span> <span class="hljs-type">ISetIncr</span>) [<span class="hljs-number">2</span>; <span class="hljs-number">3</span>]

<span class="hljs-keyword">val</span> fixed : <span class="hljs-type">ISetIncr</span>.elt <span class="hljs-built_in">list</span> = [<span class="hljs-number">2</span>; <span class="hljs-number">3</span>]
</code></pre>
<p>(كما أن تعليق نوع «Fun.id» صراحةً بنوع دالة معتمد على وحدة سينجح أيضًا.)</p>
<h5><bdi>Compatibility </bdi>(التوافق)</h5>
<p>قبل OCaml 5.5 لم تكن الدوال المعتمدة على الوحدات مدعومة. كان المرء يستطيع استعمال الوحدات من المرتبة الأولى، لكن الدوال التي تأخذ وحدة من المرتبة الأولى كان يجب أن تكون غير معتمدة، فكان يُستعمل حلّ <code>(type a)</code> هذا كثيرًا.</p>
<h3 id="1252-reference-المرجع"><bdi>12.5.2 Reference </bdi>(المرجع)</h3>
<pre><code class="language-text">typexpr::= ... ∣ (module package-type) ∣ (module module-name : package-type) -&gt; typexpr module-expr::= ... ∣ (val expr [: package-type]) expr::= ... ∣ (module module-expr [: package-type]) pattern::= ... ∣ (module module-name [: package-type]) package-type::= modtype-path ∣ modtype-path with package-constraint { and package-constraint } package-constraint::= type typeconstr = typexpr
</code></pre>
<p>يحوّل التعبير <code>(</code> <code>module</code> <em>module-expr</em> <code>:</code> <em>package-type</em> <code>)</code> الوحدة (بنية كانت أو موصِّلًا) التي يدلّ عليها تعبير الوحدة <em>module-expr</em> إلى قيمة من لغة النواة تحزم هذه الوحدة. ونوع هذه القيمة في لغة النواة هو <code>(</code> <code>module</code> <em>package-type</em> <code>)</code>. ويمكن إسقاط تعليقة <em>package-type</em> إذا أمكن استنتاجها من السياق.</p>
<p>وبالعكس، فإن تعبير الوحدة <code>(</code> <code>val</code> <em>expr</em> <code>:</code> <em>package-type</em> <code>)</code> يقيّم تعبير لغة النواة <em>expr</em> إلى قيمة يجب أن تكون من النوع <code>module</code> <em>package-type</em>، ويستخرج الوحدة المحتواة في هذه القيمة. ومرة أخرى يمكن إسقاط <em>package-type</em> إذا كان نوع <em>expr</em> معروفًا. وإذا كان تعبير الوحدة موضوعًا بين قوسين من قبل، كما هي حال معاملات الموصِّلات، فلا حاجة إلى أقواس إضافية: <code>Map.Make(val key)</code>.</p>
<p>ويطابق النمط <code>(</code> <code>module</code> <em>module-name</em> <code>:</code> <em>package-type</em> <code>)</code> حزمة من النوع <em>package-type</em> ويربطها بـ <em>module-name</em>. وهو غير مسموح في روابط let على المستوى الأعلى. والدالة التي يكون معاملها هذا النمط بالضبط يمكن أن تكون معتمدة على وحدة. ومرة أخرى يمكن إسقاط <em>package-type</em> إذا أمكن استنتاجها من النمط المحيط.</p>
<p>أما صنف التركيب <em>package-type</em> الظاهر في تعبير النوع <code>(</code> <code>module</code> <em>package-type</em> <code>)</code>، وفي تعبير النوع <code>(</code> <code>module</code> <em>module-name</em> <code>:</code> <em>package-type</em> <code>)</code> <code>-&gt;</code> <em>typexpr</em>، وفي الأشكال المعلَّقة، فيمثّل مجموعة جزئية من أنواع الوحدات. تتألّف هذه المجموعة من أنواع وحدات مسمّاة مع قيود اختيارية ذات شكل محدود: فلا يمكن تحديد إلا الأنواع غير المُعاملة.</p>
<p>ولأغراض التدقيق النوعي (وبدءًا من OCaml 4.02)، تُقارَن أنواع الحزم بالمقارنة البنيوية لأنواع الوحدات.</p>
<p>وعند التدقيق النوعي نعدّ أيضًا <code>(</code> <code>module</code> <em>module-name</em> <code>:</code> <em>package-type</em> <code>)</code> <code>-&gt;</code> <em>typexpr</em> و<code>(</code> <code>module</code> <em>package-type</em> <code>)</code> <code>-&gt;</code> <em>typexpr</em> متطابقين حين يمكن محو <em>module-name</em> من <em>typexpr</em>.</p>
<p>وبوجه عام، لا يمكن استعمال تعبير الوحدة <code>(</code> <code>val</code> <em>expr</em> <code>:</code> <em>package-type</em> <code>)</code> في جسم موصِّل، لأن ذلك قد يفضي إلى عدم سلامة بالاقتران مع الموصِّلات التطبيقية. ومنذ OCaml 4.02 خُفِّف هذا القيد بطريقتين: إذا لم تحوِ <em>package-type</em> تصريحات أنواع اسمية (<em>أي</em> أنواع تُنشأ بهوية صحيحة)، أمكن استعمال هذا التعبير في أي مكان، وحتى إذا حوتها أمكن استعماله داخل جسم موصِّل توليدي، الموصوف في القسم 12.15. ويمكن أيضًا استعماله في أي مكان في سياق ربط وحدة محلية <code>let</code> <code>module</code> <em>module-name</em> <code>=</code> <code>(</code> <code>val</code> <em>expr</em>₁ <code>:</code> <em>package-type</em> <code>)</code> <code>in</code> <em>expr</em>₂.</p>
<h2 id="126-recovering-the-type-of-a-module-استعادة-نوع-وحدة"><bdi>12.6 Recovering the type of a module </bdi>(استعادة نوع وحدة)</h2>
<p>(أُدخلت في OCaml 3.12)</p>
<pre><code class="language-text">module-type::= ... ∣ module type of module-expr
</code></pre>
<p>يتوسّع البناء <code>module type of</code> <em>module-expr</em> إلى نوع الوحدة (توقيع أو نوع موصِّل) المستنتج لتعبير الوحدة <em>module-expr</em>. ولكي يكون نوع الوحدة هذا قابلًا لإعادة الاستعمال في مواقف كثيرة، فهو غير مقوّى عن قصد: فلا تُربط الأنواع المجرّدة وأنواع البيانات صراحةً بأنواع الوحدة الأصلية. وللسبب نفسه تُوسَّع أسماء الوحدات المستعارة في النوع المستنتج.</p>
<p>والاستعمال النموذجي، بالاقتران مع البناء <code>include</code> على مستوى التوقيع، هو توسيع توقيع بنية قائمة. وفي هذه الحالة يراد إبقاء الأنواع مساوية لأنواع الوحدة الأصلية. ويمكن فعل ذلك بالاصطلاح الآتي.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">MYHASH</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">include</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-keyword">of</span> <span class="hljs-keyword">struct</span> <span class="hljs-keyword">include</span> <span class="hljs-type">Hashtbl</span> <span class="hljs-keyword">end</span>
  <span class="hljs-keyword">val</span> replace: (<span class="hljs-symbol">&#x27;a</span>, <span class="hljs-symbol">&#x27;b</span>) t -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span> -&gt; <span class="hljs-built_in">unit</span>
<span class="hljs-keyword">end</span>
</code></pre>
<p>يحتوي التوقيع <code>MYHASH</code> بعد ذلك على كل حقول توقيع الوحدة <code>Hashtbl</code> (مع تعريفات أنواع مقوّاة)، وعلى الحقل الجديد <code>replace</code>. ويمكن الحصول على تنفيذ لهذا التوقيع بسهولة باستعمال البناء <code>include</code> من جديد، لكن على مستوى البنية هذه المرة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">MyHash</span> : <span class="hljs-type">MYHASH</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">include</span> <span class="hljs-type">Hashtbl</span>
  <span class="hljs-keyword">let</span> replace t k v = remove t k; add t k v
<span class="hljs-keyword">end</span>
</code></pre>
<p>ومن التطبيقات الأخرى التي يكون فيها غياب التقوية مفيدًا توفير تنفيذ بديل لوحدة قائمة.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">MySet</span> : <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-keyword">of</span> <span class="hljs-type">Set</span> = <span class="hljs-keyword">struct</span>
  …
<span class="hljs-keyword">end</span>
</code></pre>
<p>يضمن هذا الاصطلاح أن <code>Myset</code> متوافق مع Set، لكنه يتيح له تمثيل المجموعات داخليًا بطريقة مختلفة.</p>
<h2 id="127-substituting-inside-a-signature-الإحلال-داخل-توقيع"><bdi>12.7 Substituting inside a signature </bdi>(الإحلال داخل توقيع)</h2>
<h3 id="1271-destructive-substitutions-الإحلالات-المدمرة"><bdi>12.7.1 Destructive substitutions </bdi>(الإحلالات المدمِّرة)</h3>
<p>(أُدخلت في OCaml 3.12، وعُمّمت في 4.06)</p>
<pre><code class="language-text">mod-constraint::= ... ∣ type [type-params] typeconstr-name := typexpr ∣ module module-path := extended-module-path
</code></pre>
<p>يتصرّف الإحلال «المدمِّر» (<code>with</code> ... <code>:=</code> ...) في الجوهر كالقيود العادية على التوقيع (<code>with</code> ... <code>=</code> ...)، لكنه يزيل فضلًا عن ذلك النوع أو الوحدة المعاد تعريفها من التوقيع.</p>
<p>وقبل OCaml 4.06 كانت هناك قيود عدة: فلم يكن ممكنًا إلا إزالة الأنواع والوحدات على المستوى الخارجي (لا داخل الوحدات الفرعية)، وفي حالة <code>with type</code> وجب أن يكون التعريف باني نوع آخر بالمعاملات نفسها.</p>
<p>ومن التطبيقات الطبيعية للإحلال المدمِّر دمج توقيعين يتشاركان اسم نوع.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">Printable</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t
  <span class="hljs-keyword">val</span> print : <span class="hljs-type">Format</span>.formatter -&gt; t -&gt; <span class="hljs-built_in">unit</span>
<span class="hljs-keyword">end</span>
<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">Comparable</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t
  <span class="hljs-keyword">val</span> compare : t -&gt; t -&gt; <span class="hljs-built_in">int</span>
<span class="hljs-keyword">end</span>
<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">PrintableComparable</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">include</span> <span class="hljs-type">Printable</span>
  <span class="hljs-keyword">include</span> <span class="hljs-type">Comparable</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> t := t
<span class="hljs-keyword">end</span>
</code></pre>
<p>ويمكن أيضًا استعماله لإزالة حقل إزالة كاملة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> = <span class="hljs-type">Comparable</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> t := <span class="hljs-built_in">int</span>

<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">val</span> compare : <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">int</span> <span class="hljs-keyword">end</span>
</code></pre>
<p>أو لإعادة تسميته:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> u
  <span class="hljs-keyword">include</span> <span class="hljs-type">Comparable</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> t := u
<span class="hljs-keyword">end</span>

<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> u <span class="hljs-keyword">val</span> compare : u -&gt; u -&gt; <span class="hljs-built_in">int</span> <span class="hljs-keyword">end</span>
</code></pre>
<p>لاحظ أنه يمكن أيضًا إزالة الأنواع البيانية بالإحلال بالنوع نفسه.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">ComparableInt</span> = <span class="hljs-type">Comparable</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> t = <span class="hljs-built_in">int</span> ;;

<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">ComparableInt</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> t = <span class="hljs-built_in">int</span> <span class="hljs-keyword">val</span> compare : t -&gt; t -&gt; <span class="hljs-built_in">int</span> <span class="hljs-keyword">end</span>

<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">CompareInt</span> = <span class="hljs-type">ComparableInt</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> t := <span class="hljs-built_in">int</span>

<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">CompareInt</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">val</span> compare : <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">int</span> <span class="hljs-keyword">end</span>
</code></pre>
<h3 id="1272-local-substitution-declarations-تصريحات-الإحلال-المحلية"><bdi>12.7.2 Local substitution declarations </bdi>(تصريحات الإحلال المحلية)</h3>
<p>(أُدخلت في OCaml 4.08، وأُدخل إحلال نوع الوحدة في 4.13)</p>
<pre><code class="language-text">specification::= ... ∣ type type-subst { and type-subst } ∣ module module-name := extended-module-path ∣ module type module-name := module-type type-subst::= [type-params] typeconstr-name := typexpr { type-constraint }
</code></pre>
<p>تتصرّف الإحلالات المحلية كالإحلالات المدمِّرة (<code>with</code> ... <code>:=</code> ...)، لكنها بدل أن تُطبَّق على توقيع كامل بعد الفراغ، تُدخل أثناء مواصفة التوقيع، وتُطبَّق على كل العناصر التي تليها.</p>
<p>وهذا يوفّر طريقة مريحة لإدخال أسماء محلية للأنواع والوحدات عند تعريف توقيع:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t
  <span class="hljs-keyword">module</span> <span class="hljs-type">Sub</span> : <span class="hljs-keyword">sig</span>
    <span class="hljs-keyword">type</span> outer := t
    <span class="hljs-keyword">type</span> t
    <span class="hljs-keyword">val</span> to_outer : t -&gt; outer
  <span class="hljs-keyword">end</span>
<span class="hljs-keyword">end</span>

<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> =
  <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> t <span class="hljs-keyword">module</span> <span class="hljs-type">Sub</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> t <span class="hljs-keyword">val</span> to_outer : t -&gt; t/<span class="hljs-number">2</span> <span class="hljs-keyword">end</span> <span class="hljs-keyword">end</span>
</code></pre>
<p>لاحظ أنه خلافًا لتصريحات الأنواع، فإن تصريحات إحلال الأنواع ليست عودية، لذا تُرفض إحلالات كالآتي:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> = <span class="hljs-keyword">sig</span>
    <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> poly_list := [ <span class="hljs-type">\`Cons</span> <span class="hljs-keyword">of</span> <span class="hljs-symbol">&#x27;a</span> * <span class="hljs-symbol">&#x27;a</span> poly_list | <span class="hljs-type">\`Nil</span> ]
  <span class="hljs-keyword">end</span> ;;

<span class="hljs-type">Error</span>: <span class="hljs-type">Unbound</span> <span class="hljs-keyword">type</span> constructor poly_list
</code></pre>
<p>ويمكن أيضًا استعمال الإحلالات المحلية لإعطاء اسم محلي لنوع أو لنوع وحدة أدخله تطبيق موصِّل:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">F</span> = <span class="hljs-keyword">sig</span>
    <span class="hljs-keyword">type</span> set := <span class="hljs-type">Set</span>.<span class="hljs-type">Make</span>(<span class="hljs-type">Int</span>).t

    <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">Type</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> t <span class="hljs-keyword">end</span>
    <span class="hljs-keyword">module</span> <span class="hljs-type">Nest</span> : <span class="hljs-type">Type</span> -&gt; <span class="hljs-keyword">sig</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> = <span class="hljs-type">Type</span> <span class="hljs-keyword">end</span>

    <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> := <span class="hljs-type">Nest</span>(<span class="hljs-type">Int</span>).<span class="hljs-type">T</span>

    <span class="hljs-keyword">val</span> set: set
    <span class="hljs-keyword">val</span> m : (<span class="hljs-keyword">module</span> <span class="hljs-type">T</span>)
  <span class="hljs-keyword">end</span>;;

<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">F</span> =
  <span class="hljs-keyword">sig</span>
    <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">Type</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> t <span class="hljs-keyword">end</span>
    <span class="hljs-keyword">module</span> <span class="hljs-type">Nest</span> : <span class="hljs-type">Type</span> -&gt; <span class="hljs-keyword">sig</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> = <span class="hljs-type">Type</span> <span class="hljs-keyword">end</span>
    <span class="hljs-keyword">val</span> set : <span class="hljs-type">Set</span>.<span class="hljs-type">Make</span>(<span class="hljs-type">Int</span>).t
    <span class="hljs-keyword">val</span> m : (<span class="hljs-keyword">module</span> <span class="hljs-type">Nest</span>(<span class="hljs-type">Int</span>).<span class="hljs-type">T</span>)
  <span class="hljs-keyword">end</span>
</code></pre>
<p>إحلالات أنواع الوحدات المحلية خاضعة للقيود نفسها التي تخضع لها إحلالات أنواع الوحدات، انظر القسم 12.7.3.</p>
<h3 id="1273-module-type-substitutions-إحلالات-أنواع-الوحدات"><bdi>12.7.3 Module type substitutions </bdi>(إحلالات أنواع الوحدات)</h3>
<p>(أُدخلت في OCaml 4.13)</p>
<pre><code class="language-text">mod-constraint::= ... ∣ module type modtype-path = module-type ∣ module type modtype-path := module-type
</code></pre>
<p>يتصرّف إحلال نوع الوحدة في الجوهر كإحلالات الأنواع. وهو مفيد لتنقيح نوع وحدة مجرّد في توقيع ما إلى نوع وحدة ملموس،</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">ENDO</span> = <span class="hljs-keyword">sig</span>
    <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span>
    <span class="hljs-keyword">module</span> <span class="hljs-type">F</span>: <span class="hljs-type">T</span> -&gt; <span class="hljs-type">T</span>
  <span class="hljs-keyword">end</span>
  <span class="hljs-keyword">module</span> <span class="hljs-type">Endo</span>(<span class="hljs-type">X</span>: <span class="hljs-keyword">sig</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> <span class="hljs-keyword">end</span>): <span class="hljs-type">ENDO</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> = <span class="hljs-type">X</span>.<span class="hljs-type">T</span> =
  <span class="hljs-keyword">struct</span>
      <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> = <span class="hljs-type">X</span>.<span class="hljs-type">T</span>
      <span class="hljs-keyword">module</span> <span class="hljs-type">F</span>(<span class="hljs-type">X</span>:<span class="hljs-type">T</span>) = <span class="hljs-type">X</span>
   <span class="hljs-keyword">end</span>;;

<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">ENDO</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> <span class="hljs-keyword">module</span> <span class="hljs-type">F</span> : <span class="hljs-type">T</span> -&gt; <span class="hljs-type">T</span> <span class="hljs-keyword">end</span>
<span class="hljs-keyword">module</span> <span class="hljs-type">Endo</span> :
  (<span class="hljs-type">X</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> <span class="hljs-keyword">end</span>) -&gt;
    <span class="hljs-keyword">sig</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> = <span class="hljs-type">X</span>.<span class="hljs-type">T</span> <span class="hljs-keyword">module</span> <span class="hljs-type">F</span> : <span class="hljs-type">T</span> -&gt; <span class="hljs-type">T</span> <span class="hljs-keyword">end</span>
</code></pre>
<p>ويمكن أيضًا إحلال نوع وحدة ملموس بنوع وحدة مكافئ.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">A</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> x
  <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">R</span> = <span class="hljs-keyword">sig</span>
    <span class="hljs-keyword">type</span> a = <span class="hljs-type">A</span> <span class="hljs-keyword">of</span> x
    <span class="hljs-keyword">type</span> b
  <span class="hljs-keyword">end</span>
<span class="hljs-keyword">end</span>
<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> a = <span class="hljs-type">A</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span>
  <span class="hljs-keyword">type</span> b
<span class="hljs-keyword">end</span>
<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">B</span> = <span class="hljs-type">A</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">type</span> x = <span class="hljs-built_in">int</span> <span class="hljs-keyword">and</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">R</span> = <span class="hljs-type">S</span>
</code></pre>
<p>غير أن هذه الإحلالات ليست ضرورية قطّ.</p>
<p>وإحلال نوع الوحدة المدمِّر يزيل إحلال نوع الوحدة من التوقيع</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">ENDO&#x27;</span> = <span class="hljs-type">ENDO</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> := <span class="hljs-type">ENDO</span>;;

<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">ENDO&#x27;</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">module</span> <span class="hljs-type">F</span> : <span class="hljs-type">ENDO</span> -&gt; <span class="hljs-type">ENDO</span> <span class="hljs-keyword">end</span>
</code></pre>
<h4><bdi>Limitations </bdi>(القيود)</h4>
<p>إذا لم يكن الطرف الأيمن لإحلال نوع وحدة أو لإحلال نوع وحدة محلي <em>modtype-path</em>، فإن الإحلال المدمِّر لا يكون صالحًا إلا إذا لم يُستعمل الطرف الأيسر للإحلال قطّ نوعًا لوحدة من المرتبة الأولى في نوع الوحدة الأصلي.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> <span class="hljs-keyword">val</span> x: (<span class="hljs-keyword">module</span> <span class="hljs-type">S</span>) <span class="hljs-keyword">end</span>
<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">Error</span> = <span class="hljs-type">T</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> := <span class="hljs-keyword">sig</span> <span class="hljs-keyword">end</span>

<span class="hljs-type">Error</span>: <span class="hljs-type">This</span> <span class="hljs-keyword">with</span> <span class="hljs-keyword">constraint</span> <span class="hljs-type">S</span> := <span class="hljs-keyword">sig</span> <span class="hljs-keyword">end</span> makes a packed <span class="hljs-keyword">module</span> ill-formed.
       (see manual section <span class="hljs-number">12.7</span>.<span class="hljs-number">3</span>)
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">T</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> := <span class="hljs-keyword">sig</span> <span class="hljs-keyword">end</span> <span class="hljs-keyword">val</span> x: (<span class="hljs-keyword">module</span> <span class="hljs-type">S</span>) <span class="hljs-keyword">end</span>

<span class="hljs-type">Error</span>: <span class="hljs-type">The</span> <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> is not a valid <span class="hljs-keyword">type</span> <span class="hljs-keyword">for</span> a packed <span class="hljs-keyword">module</span>:
       it is defined <span class="hljs-keyword">as</span> a local substitution (temporary name)
       <span class="hljs-keyword">for</span> an anonymous <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span>. (see manual section <span class="hljs-number">12.7</span>.<span class="hljs-number">3</span>)
</code></pre>
<h2 id="128-type-level-module-aliases-أسماء-الوحدات-المستعارة-على-مستوى-النوع"><bdi>12.8 Type-level module aliases </bdi>(أسماء الوحدات المستعارة على مستوى النوع)</h2>
<p>(أُدخلت في OCaml 4.02)</p>
<pre><code class="language-text">specification::= ... ∣ module module-name = module-path
</code></pre>
<p>المواصفة أعلاه، داخل توقيع، لا تطابق إلا تعريف وحدة يساوي <em>module-path</em>. وبالعكس، فإن اسم وحدة مستعار على مستوى النوع يمكن أن يطابقه هو نفسه، أو أي نوع أعلى لنوع الوحدة التي يشير إليها.</p>
<p>وهناك قيود عدة على <em>module-path</em>:</p>
<ol>
<li>
<p>يجب أن يكون على الشكل <em>M</em>₀.<em>M</em>₁...<em>M</em>ₙ (<em>أي</em> دون تطبيقات موصِّلات)؛</p>
</li>
<li>
<p>داخل جسم موصِّل، يجب ألّا يكون <em>M</em>₀ أحد معاملات الموصِّل؛</p>
</li>
<li>
<p>داخل تعريف وحدة عودية، يجب ألّا يكون <em>M</em>₀ أحد الوحدات المعرَّفة عوديًا.</p>
</li>
</ol>
<p>وهذه المواصفات تُستنتج أيضًا. أي إنه حين يكون <em>P</em> مسارًا يحقّق القيود أعلاه، فإن</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">N</span> = <span class="hljs-type">P</span>
</code></pre>
<p>له النوع</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">N</span> = <span class="hljs-type">P</span>
</code></pre>
<p>تُستعمل أسماء الوحدات المستعارة على مستوى النوع عند تدقيق تساوي مسارات الوحدات. أي إنه في سياق يُعرف فيه أن اسم الوحدة <em>N</em> مستعار لـ <em>P</em>، لا يُعدّ هذان المساران متساويين فحسب، بل يُعترف أيضًا بأن <em>F</em>(<em>N</em>) و<em>F</em>(<em>P</em>) متساويان. وفي نمط الترجمة الافتراضي، هذا هو الفرق الوحيد عن النهج السابق حيث كانت الأسماء المستعارة للوحدات تحمل نوع الوحدة نفسه الذي تحمله الوحدة التي تشير إليها وحسب.</p>
<p>وحين تُفعَّل راية المترجم <code>-no-alias-deps</code>، تُستغل أسماء الوحدات المستعارة على مستوى النوع أيضًا لتفادي إدخال تبعيات بين وحدات الترجمة. أي إن اسم وحدة مستعارًا يشير إلى وحدة داخل وحدة ترجمة أخرى لا يُدخل تبعية وقت الربط على وحدة الترجمة تلك، ما دام لم يُجرَ عليه إلغاء إشارة؛ لكنه يُدخل تبعية وقت الترجمة إذا احتاجت الواجهة إلى القراءة، <em>أي</em> إذا كانت الوحدة وحدة فرعية من وحدة الترجمة، أو إذا أُشير إلى بعض مكوّنات الأنواع. وفضلًا عن ذلك، فإن الوصول إلى اسم وحدة مستعار يُدخل تبعية وقت الربط على وحدة الترجمة التي تحوي الوحدة المشار إليها بالاسم المستعار، لا على وحدة الترجمة التي تحوي الاسم المستعار. ولاحظ أن هذه الفروق في سلوك وقت الربط قد تكون غير متوافقة مع السلوك السابق، إذ قد لا تُستخرج بعض وحدات الترجمة من المكتبات وتُهمَل آثارها الجانبية.</p>
<p>وهذه التبعيات المخفَّفة تجعل من الممكن استعمال أسماء الوحدات المستعارة بدل آلية <code>-pack</code>. افترض أن لديك مكتبة <code>Mylib</code> مؤلَّفة من الوحدتين <code>A</code> و<code>B</code>. فباستعمال <code>-pack</code> يصدر المرء سطر الأوامر</p>
<pre><code class="language-text">ocamlc -pack a.cmo b.cmo -o mylib.cmo
</code></pre>
<p>ويحصل نتيجةً لذلك على وحدة ترجمة <code>Mylib</code> تحوي ماديًا <code>A</code> و<code>B</code> بوصفهما وحدتين فرعيتين، ودون أي تبعيات على وحدتي ترجمتهما. وإليك مثالًا ملموسًا على نهج بديل ممكن:</p>
<ol>
<li>
<p>أعد تسمية الملفين الحاويين لـ <code>A</code> و<code>B</code> إلى <code>Mylib__A</code> و<code>Mylib__B</code>.</p>
</li>
<li>
<p>أنشئ واجهة حزم <code>Mylib.ml</code> تحوي السطرين <code>module A = Mylib__A</code> و<code>module B = Mylib__B</code>.</p>
</li>
<li>
<p>ترجم <code>Mylib.ml</code> باستعمال <code>-no-alias-deps</code>، وترجم الملفات الأخرى باستعمال <code>-no-alias-deps</code> و<code>-open</code> <code>Mylib</code> (وهذا الأخير مكافئ لإضافة السطر <code>open!</code> <code>Mylib</code> في أعلى كل ملف): <code>ocamlc -c -no-alias-deps Mylib.ml</code> ثم <code>ocamlc -c -no-alias-deps -open Mylib Mylib__*.mli Mylib__*.ml</code>.</p>
</li>
<li>
<p>أخيرًا أنشئ مكتبة تحوي كل وحدات الترجمة، وصدّر كل الواجهات المترجمة: <code>ocamlc -a Mylib*.cmo -o Mylib.cma</code>.</p>
</li>
</ol>
<p>يتيح هذا النهج الوصول إلى <code>A</code> و<code>B</code> مباشرةً داخل المكتبة، وإلى <code>Mylib.A</code> و<code>Mylib.B</code> من خارجها. وله ميزة أيضًا هي أن <code>Mylib</code> لم تعد كتلة واحدة: فإذا استعملت <code>Mylib.A</code> فلن يُربط إلا <code>Mylib__A</code>، لا <code>Mylib__B</code>.</p>
<p>لاحظ استعمال الشرطة السفلية المزدوجة في <code>Mylib__A</code> و<code>Mylib__B</code>. وقد اختيرت عن قصد؛ فالمترجم يستعمل الاستدلال الآتي عند طباعة المسارات: إذا أُعطي مسار <code>Lib__fooBar</code>، وكان <code>Lib.FooBar</code> موجودًا واسمًا مستعارًا لـ <code>Lib__fooBar</code>، فإن المترجم يعرض دومًا <code>Lib.FooBar</code> بدل <code>Lib__fooBar</code>. وبهذا تبقى الأسماء الطويلة <code>Mylib__</code> مخفيّة ولا يرى المستعمل إلا الأسماء النقطية الأجمل. وهكذا تُترجم مكتبة OCaml القياسية.</p>
<h2 id="129-overriding-in-open-statements-التجاوز-في-عبارات-open"><bdi>12.9 Overriding in open statements </bdi>(التجاوز في عبارات open)</h2>
<p>(أُدخل في OCaml 4.01)</p>
<pre><code class="language-text">definition::= ... ∣ open! module-path specification::= ... ∣ open! module-path expr::= ... ∣ let open! module-path in expr class-body-type::= ... ∣ let open! module-path in class-body-type class-expr::= ... ∣ let open! module-path in class-expr
</code></pre>
<p>منذ OCaml 4.01 تُطلق عبارات <code>open</code> التي تحجب معرّفًا موجودًا (ويُستعمل لاحقًا) التحذير 44. وإضافة محرف <code>!</code> بعد الكلمة المفتاحية <code>open</code> تدلّ على أن هذا الحجب مقصود ويجب ألّا يُطلق التحذير.</p>
<p>وهذا متاح أيضًا (منذ OCaml 4.06) للفتحات المحلية في تعابير الأصناف وتعابير أنواع الأصناف.</p>
<h2 id="1210-generalized-algebraic-datatypes-أنواع-البيانات-الجبرية-المعممة"><bdi>12.10 Generalized algebraic datatypes </bdi>(أنواع البيانات الجبرية المعمّمة)</h2>
<p>توسّع أنواع البيانات الجبرية المعمّمة، أو GADT، أنواع المجموع المعتادة بطريقتين: فقد تتغيّر القيود على معاملات الأنواع بحسب باني القيمة، وقد تكون بعض متغيّرات الأنواع مكمَّمة وجوديًا. وهي موصوفة في الفصل 7.</p>
<p>(أُدخلت في OCaml 4.00)</p>
<pre><code class="language-text">constr-decl::= ... ∣ constr-name : [ constr-args -&gt; ] typexpr type-param::= ... ∣ [variance] _
</code></pre>
<p>حالات الدحض. (أُدخلت في OCaml 4.03)</p>
<pre><code class="language-text">matching-case::= pattern [when expr] -&gt; expr ∣ pattern -&gt; .
</code></pre>
<p>التسمية الصريحة للأنواع الوجودية. (أُدخلت في OCaml 4.13.0)</p>
<pre><code class="language-text">pattern::= ... ∣ constr ( type { typeconstr-name }⁺ ) ( pattern )
</code></pre>
<h2 id="1211-syntax-for-bigarray-access-تركيب-الوصول-إلى-bigarray"><bdi>12.11 Syntax for Bigarray access </bdi>(تركيب الوصول إلى Bigarray)</h2>
<p>(أُدخل في Objective Caml 3.00)</p>
<pre><code class="language-text">expr::= ... ∣ expr .{ expr { , expr } } ∣ expr .{ expr { , expr } } &lt;- expr
</code></pre>
<p>يوفّر هذا الامتداد سكرًا نحويًا لجلب عناصر من المصفوفات التي توفّرها وحدة <code>Bigarray</code> ولوضعها فيها.</p>
<p>وتُترجم التعابير المختصرة إلى استدعاءات لدوال من وحدة <code>Bigarray</code> كما هو موضّح في الجدول الآتي.</p>
<table>
<thead>
<tr>
<th><strong>التعبير</strong></th>
<th><strong>الترجمة</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td><em>expr</em>₀<code>.{</code><em>expr</em>₁<code>}</code></td>
<td><code>Bigarray.Array1.get</code><em>expr</em>₀ <em>expr</em>₁</td>
</tr>
<tr>
<td><em>expr</em>₀<code>.{</code><em>expr</em>₁<code>}</code> <code>&lt;-</code><em>expr</em></td>
<td><code>Bigarray.Array1.set</code><em>expr</em>₀ <em>expr</em>₁ <em>expr</em></td>
</tr>
<tr>
<td><em>expr</em>₀<code>.{</code><em>expr</em>₁<code>,</code> <em>expr</em>₂<code>}</code></td>
<td><code>Bigarray.Array2.get</code><em>expr</em>₀ <em>expr</em>₁ <em>expr</em>₂</td>
</tr>
<tr>
<td><em>expr</em>₀<code>.{</code><em>expr</em>₁<code>,</code> <em>expr</em>₂<code>}</code> <code>&lt;-</code><em>expr</em></td>
<td><code>Bigarray.Array2.set</code><em>expr</em>₀ <em>expr</em>₁ <em>expr</em>₂ <em>expr</em></td>
</tr>
<tr>
<td><em>expr</em>₀<code>.{</code><em>expr</em>₁<code>,</code> <em>expr</em>₂<code>,</code> <em>expr</em>₃<code>}</code></td>
<td><code>Bigarray.Array3.get</code><em>expr</em>₀ <em>expr</em>₁ <em>expr</em>₂ <em>expr</em>₃</td>
</tr>
<tr>
<td><em>expr</em>₀<code>.{</code><em>expr</em>₁<code>,</code> <em>expr</em>₂<code>,</code> <em>expr</em>₃<code>}</code> <code>&lt;-</code><em>expr</em></td>
<td><code>Bigarray.Array3.set</code><em>expr</em>₀ <em>expr</em>₁ <em>expr</em>₂ <em>expr</em>₃ <em>expr</em></td>
</tr>
<tr>
<td><em>expr</em>₀<code>.{</code><em>expr</em>₁<code>,</code> …<code>,</code> <em>expr</em>ₙ<code>}</code></td>
<td><code>Bigarray.Genarray.get</code> <em>expr</em>₀ <code>[|</code> <em>expr</em>₁<code>,</code> … <code>,</code> <em>expr</em>ₙ <code>|]</code></td>
</tr>
<tr>
<td><em>expr</em>₀<code>.{</code><em>expr</em>₁<code>,</code> …<code>,</code> <em>expr</em>ₙ<code>}</code> <code>&lt;-</code><em>expr</em></td>
<td><code>Bigarray.Genarray.set</code> <em>expr</em>₀ <code>[|</code> <em>expr</em>₁<code>,</code> … <code>,</code> <em>expr</em>ₙ <code>|]</code> <em>expr</em></td>
</tr>
</tbody>
</table>
<p>والسطران الأخيران صالحان لأي <em>n</em> &gt; 3.</p>
<h2 id="1212-attributes-السمات"><bdi>12.12 Attributes </bdi>(السمات)</h2>
<p>(أُدخلت في OCaml 4.02)</p>
<p>السمات هي «زينة» شجرة التركيب يتجاهلها المدقّق النوعي في الأغلب لكن يمكن أن تستعملها أدوات خارجية. وتتألّف السمة من معرّف وحمولة، قد تكون بنية أو تعبير نوع (مسبوقًا بـ <code>:</code>) أو توقيعًا (مسبوقًا بـ <code>:</code>) أو نمطًا (مسبوقًا بـ <code>?</code>) وربما يتبعها شرط <code>when</code>:</p>
<pre><code class="language-text">attr-id::= lowercase-ident ∣ capitalized-ident ∣ attr-id . attr-id attr-payload::= [ module-items ] ∣ : typexpr ∣ : [ specification ] ∣ ? pattern [when expr]
</code></pre>
<p>يُلحق الشكل الأول من السمات بتدوين لاحق على الأصناف «الجبرية»:</p>
<pre><code class="language-text">attribute::= [@ attr-id attr-payload ] expr::= ... ∣ expr attribute typexpr::= ... ∣ typexpr attribute pattern::= ... ∣ pattern attribute module-expr::= ... ∣ module-expr attribute module-type::= ... ∣ module-type attribute class-expr::= ... ∣ class-expr attribute class-type::= ... ∣ class-type attribute
</code></pre>
<p>ويمكن إدراج هذا الشكل من السمات أيضًا بعد <code>\`</code><em>tag-name</em> في تعابير أنواع المتغيّرات متعدّدة الأشكال (<em>tag-spec-first</em>، <em>tag-spec</em>، <em>tag-spec-full</em>) أو بعد <em>method-name</em> في <em>method-type</em>.</p>
<p>ويُستعمل الشكل التركيبي نفسه أيضًا لإلحاق السمات بالتسميات والبواني في تصريحات الأنواع:</p>
<pre><code class="language-text">field-decl::= [mutable] field-name : poly-typexpr { attribute } constr-decl::= (constr-name ∣ ()) [ of constr-args ] { attribute }
</code></pre>
<p>ملاحظة: حين يتبع تصريح تسمية فاصلة منقوطة، يمكن أيضًا وضع السمات بعد الفاصلة المنقوطة (وفي هذه الحالة تُدمج بالسمات المحدّدة قبلها).</p>
<p>أما الشكل الثاني من السمات فيُلحق «بالكتل» كتصريحات الأنواع وحقول الأصناف وغيرها:</p>
<pre><code class="language-text">item-attribute::= [@@ attr-id attr-payload ] typedef::= ... ∣ typedef item-attribute exception-definition::= exception constr-decl ∣ exception constr-name = constr module-items::= [;;] ( definition ∣ expr { item-attribute } ) { [;;] definition ∣ ;; expr { item-attribute } } [;;] class-binding::= ... ∣ class-binding item-attribute class-spec::= ... ∣ class-spec item-attribute classtype-def::= ... ∣ classtype-def item-attribute let-binding::= ... ∣ let-binding item-attribute definition::= let [rec] let-binding { and let-binding } ∣ external value-name : typexpr = external-declaration { item-attribute } ∣ type-definition ∣ exception-definition { item-attribute } ∣ class-definition ∣ classtype-definition ∣ module module-name { ( module-name : module-type ) } [ : module-type ] = module-expr { item-attribute } ∣ module type modtype-name = module-type { item-attribute } ∣ open module-path { item-attribute } ∣ include module-expr { item-attribute } ∣ module rec module-name : module-type = module-expr { item-attribute } { and module-name : module-type = module-expr { item-attribute } } specification::= val value-name : typexpr { item-attribute } ∣ external value-name : typexpr = external-declaration { item-attribute } ∣ type-definition ∣ exception constr-decl { item-attribute } ∣ class-specification ∣ classtype-definition ∣ module module-name : module-type { item-attribute } ∣ module module-name { ( module-name : module-type ) } : module-type { item-attribute } ∣ module type modtype-name { item-attribute } ∣ module type modtype-name = module-type { item-attribute } ∣ open module-path { item-attribute } ∣ include module-type { item-attribute } class-field-spec::= ... ∣ class-field-spec item-attribute class-field::= ... ∣ class-field item-attribute
</code></pre>
<p>ويظهر شكل ثالث من السمات كعناصر بنية أو توقيع قائمة بذاتها في اللغات الفرعية للوحدات أو الأصناف. وهي لا تُلحق بأي عقدة محدّدة في شجرة التركيب:</p>
<pre><code class="language-text">floating-attribute::= [@@@ attr-id attr-payload ] definition::= ... ∣ floating-attribute specification::= ... ∣ floating-attribute class-field-spec::= ... ∣ floating-attribute class-field::= ... ∣ floating-attribute
</code></pre>
<p>(ملاحظة: خلافًا لما يصفه التركيب أعلاه، لا يمكن إلحاق <em>item-attributes</em> بهذه السمات القائمة بذاتها في <em>class-field-spec</em> و<em>class-field</em>.)</p>
<p>ويمكن أيضًا تحديد السمات باستعمال تركيب وسيط. مثلًا:</p>
<pre><code class="language-text">let[@foo] x = 2 in x + 1          === (let x = 2 [@@foo] in x + 1)
begin[@foo][@bar x] ... end       === (begin ... end)[@foo][@bar x]
module[@foo] M = ...              === module M = ... [@@foo]
type[@foo] t = T                  === type t = T [@@foo]
method[@foo] m = ...              === method m = ... [@@foo]
</code></pre>
<p>وفي حالة <code>let</code> تُطبَّق السمات على كل ربط:</p>
<pre><code class="language-text">let[@foo] x = 2 and y = 3 in x + y === (let x = 2 [@@foo] and y = 3 in x + y)
let[@foo] x = 2
and[@bar] y = 3 in x + y           === (let x = 2 [@@foo] and y = 3 [@@bar] in x + y)
</code></pre>
<h3 id="12121-built-in-attributes-السمات-المدمجة"><bdi>12.12.1 Built-in attributes </bdi>(السمات المدمجة)</h3>
<p>بعض السمات يفهمها المترجم:</p>
<ul>
<li>
<p><code>ocaml.warning</code> أو <code>warning</code>، وحمولتها مكوّن حرفي سلسلي. ويمكن استعمالها سمات قائمة بذاتها في توقيع أو بنية أو نوع كائن. وتُحلَّل السلسلة ويكون أثرها كأثر خيار سطر الأوامر <code>-w</code>، في النطاق بين السمة ونهاية التوقيع أو البنية أو نوع الكائن الحالي. ويمكن أيضًا إلحاق السمة بأي نوع من العناصر التركيبية التي تدعم السمات (كتعبير أو تعبير نوع)، وحينها يقتصر نطاقها على ذلك العنصر. لاحظ أنه ليس محدَّدًا تحديدًا جيدًا أي نطاق يُستعمل لتحذير بعينه. فهذا يعتمد على التنفيذ وقد يتغيّر بين الإصدارات. بل إن بعض التحذيرات خارج سيطرة <code>ocaml.warning</code> كليًا (مثلًا التحذيرات 1 و2 و14 و29 و50).</p>
</li>
<li>
<p><code>ocaml.warnerror</code> أو <code>warnerror</code>، وحمولتها مكوّن حرفي سلسلي. وهي كـ <code>ocaml.warning</code>، من أجل خيار سطر الأوامر <code>-warn-error</code>.</p>
</li>
<li>
<p><code>ocaml.alert</code> أو <code>alert</code>: انظر القسم 12.21.</p>
</li>
<li>
<p><code>ocaml.deprecated</code> أو <code>deprecated</code>: اسم مستعار لتنبيه <code>deprecated</code>، انظر القسم 12.21.</p>
</li>
<li>
<p><code>ocaml.deprecated_mutable</code> أو <code>deprecated_mutable</code>. يمكن تطبيقه على تسمية سجل قابلة للتغيير. وإذا استُعملت التسمية لاحقًا لتعديل الحقل (بـ <code>expr.l &lt;- expr</code>)، أُطلق تنبيه <code>deprecated</code>. وإذا كانت حمولة السمة مكوّنًا حرفيًا سلسليًا، تضمّن رسالة التنبيه هذا النص.</p>
</li>
<li>
<p><code>ocaml.ppwarning</code> أو <code>ppwarning</code>، في أي سياق، وحمولتها مكوّن حرفي سلسلي. ويُبلَّغ النص تحذيرًا (22) من المترجم (وحاليًا موضع التحذير هو موضع الحمولة السلسلية). وهذا مفيد في الأغلب للمعالجات السابقة التي تحتاج إلى إبلاغ المستعمل بالتحذيرات. ويمكن أيضًا استعماله لوسم موضع شيفرة بعينه صراحةً لمزيد من الفحص.</p>
</li>
<li>
<p><code>ocaml.warn_on_literal_pattern</code> أو <code>warn_on_literal_pattern</code> تعلّق على البواني في تعريف النوع. فيُطلق تحذير (52) عند مطابقة هذا الباني بنمط مع ثابت حرفي معاملًا. وتدلّ هذه السمة على بوانٍ معاملها إخباري محض وقد يتغيّر مستقبلًا. لذا فمطابقة الأنماط على هذا المعامل بثابت حرفي غير موثوقة. فمثلًا كل بواني الاستثناءات المدمجة موسومة بـ <code>warn_on_literal_pattern</code>. لاحظ أن هذا التحذير (52) لا يُطلق، بسبب قيد في التنفيذ، إلا لبوانٍ بمعامل واحد.</p>
</li>
<li>
<p><code>ocaml.tailcall</code> أو <code>tailcall</code> يمكن تطبيقها على تطبيق دالة للتحقّق من أن الاستدعاء محسّن استدعاءً ذيليًا. وإذا لم يكن كذلك أُطلق تحذير (51).</p>
</li>
<li>
<p><code>ocaml.inline</code> أو <code>inline</code> تأخذ <code>never</code> أو <code>always</code> أو لا شيء حمولةً على تعريف دالة أو موصِّل. وإذا لم تُقدَّم حمولة فالقيمة الافتراضية <code>always</code>. وتتحكّم هذه الحمولة في متى ينبغي إدراج تطبيقات الدوال الموسومة.</p>
</li>
<li>
<p><code>ocaml.inlined</code> أو <code>inlined</code> يمكن تطبيقها على أي تطبيق دالة أو موصِّل للتحقّق من أن المترجم أدرج الاستدعاء. وإذا لم يُدرج الاستدعاء أُطلق تحذير (55).</p>
</li>
<li>
<p><code>ocaml.noalloc</code> و<code>ocaml.unboxed</code> و<code>ocaml.untagged</code> أو <code>noalloc</code> و<code>unboxed</code> و<code>untagged</code> يمكن استعمالها على التعريفات الخارجية للحصول على تحكّم أدقّ في واجهة C إلى OCaml. انظر 23.11 لمزيد من التفاصيل.</p>
</li>
<li>
<p><code>ocaml.immediate</code> أو <code>immediate</code> مطبَّقة على نوع مجرّد توسم النوع بأن له تنفيذًا غير مؤشِّر (مثل <code>int</code> أو <code>bool</code> أو <code>char</code> أو أنواع التعداد). وتغيير هذه الأنواع الفورية لا يُنشّط حاجز الكتابة في جامع القمامة، ما قد يعزّز الأداء تعزيزًا كبيرًا في البرامج التي تعتمد اعتمادًا شديدًا على حالة قابلة للتغيير.</p>
</li>
<li>
<p><code>ocaml.immediate64</code> أو <code>immediate64</code> مطبَّقة على نوع مجرّد توسم النوع بأن له تنفيذًا غير مؤشِّر على منصّات 64 بت. ولا يُفترض شيء على المنصّات الأخرى. ولإنتاج نوع بالسمة <code>immediate64</code>، يجب استعمال الموصِّل <code>Sys.Immediate64.Make</code>.</p>
</li>
<li>
<p><code>ocaml.unboxed</code> أو <code>unboxed</code> يمكن استعمالها على تعريف نوع إذا كان النوع سجلًا بحقل واحد أو نوعًا ملموسًا ببوانٍ واحد له معامل واحد. وهي تطلب من المترجم تحسين تمثيل النوع بإزالة الكتلة التي تمثّل السجل أو الباني (أي إن قيمة من هذا النوع تساوي ماديًا معاملها). وفي حالة GADT يُطبَّق قيد إضافي: يجب ألّا يكون المعامل متغيّرًا وجوديًا، يمثّله متغيّر نوع وجودي، أو باني نوع مجرّدًا مطبَّقًا على متغيّر نوع وجودي.</p>
</li>
<li>
<p><code>ocaml.boxed</code> أو <code>boxed</code> يمكن استعمالها على تعريفات الأنواع لتعني عكس <code>ocaml.unboxed</code>: إبقاء التمثيل غير المحسّن للنوع. وحين لا توجد تعليقة فالقيمة الافتراضية حاليًا <code>boxed</code> لكنها قد تتغيّر مستقبلًا.</p>
</li>
<li>
<p><code>ocaml.local</code> أو <code>local</code> تأخذ <code>never</code> أو <code>always</code> أو <code>maybe</code> أو لا شيء حمولةً على تعريف دالة. وإذا لم تُقدَّم حمولة فالقيمة الافتراضية <code>always</code>. وتتحكّم السمة في تحسين يقوم بترجمة دالة إلى استمرار ساكن. وخلافًا للإدراج، لا ينسخ هذا التحسين جسم الدالة. وهذا ممكن حين تكون كل الإشارات إلى الدالة تطبيقات كاملة تشترك في الاستمرار نفسه (مثلًا القيمة المعادة من عدة فروع لمطابقة أنماط). و<code>never</code> يعطّل التحسين، و<code>always</code> يؤكّد انطباقه (وإلا أُطلق تحذير 55)، و<code>maybe</code> يتيح تطبيقه حين يمكن (وهذا هو السلوك الافتراضي حين لا تُحدَّد السمة). ويُعطَّل التحسين ضمنًا عند استعمال مترجم الشيفرة البايتية في نمط التنقيح (<code>-g</code>)، وللدوال الموسومة بالسمة <code>ocaml.inline always</code> أو <code>ocaml.unrolled</code> التي تنسخ <code>ocaml.local</code>.</p>
</li>
<li>
<p><code>ocaml.poll</code> أو <code>poll</code> بحمولة <code>error</code> على تعريف دالة تُطلق خطأً كلما أدخل المترجم نقطة استقصاء وقت تشغيل في جسم الدالة الموسومة.</p>
</li>
<li>
<p><code>ocaml.remove_aliases</code> أو <code>remove_aliases</code>، المعرَّفة على تعبير توقيع <code>module type of</code> أو على قيد <code>with module</code>، تطلب من المدقّق النوعي إسقاط أسماء الوحدات المستعارة من التوقيع الناتج.</p>
</li>
<li>
<p><code>ocaml.atomic</code> أو <code>atomic</code> على تعريف حقل سجل، توسم هذا الحقل بأنه ذرّي. انظر 9.7.2 لمزيد من التفاصيل.</p>
</li>
</ul>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">X</span> = <span class="hljs-keyword">struct</span>
  [@@@warning <span class="hljs-string">&quot;+9&quot;</span>]  <span class="hljs-comment">(* locally enable warning 9 in this structure *)</span>
  …
<span class="hljs-keyword">end</span>
[@@deprecated <span class="hljs-string">&quot;Please use module &#x27;Y&#x27; instead.&quot;</span>]

<span class="hljs-keyword">let</span> x = <span class="hljs-keyword">begin</span>[@warning <span class="hljs-string">&quot;+9&quot;</span>] […] <span class="hljs-keyword">end</span>

<span class="hljs-keyword">type</span> t = <span class="hljs-type">A</span> | <span class="hljs-type">B</span>
  [@@deprecated <span class="hljs-string">&quot;Please use type &#x27;s&#x27; instead.&quot;</span>]
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> fires_warning_22 x =
  <span class="hljs-keyword">assert</span> (x &gt;= <span class="hljs-number">0</span>) [@ppwarning <span class="hljs-string">&quot;TODO: remove this later&quot;</span>]

<span class="hljs-type">Warning</span> <span class="hljs-number">22</span> [preprocessor]: <span class="hljs-type">TODO</span>: remove this later
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> is_a_tail_call = <span class="hljs-keyword">function</span>
  | <span class="hljs-literal">[]</span> -&gt; <span class="hljs-literal">()</span>
  | _ :: q -&gt; (is_a_tail_call[@tailcall]) q

<span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> not_a_tail_call = <span class="hljs-keyword">function</span>
  | <span class="hljs-literal">[]</span> -&gt; <span class="hljs-literal">[]</span>
  | x :: q -&gt; x :: (not_a_tail_call[@tailcall]) q

<span class="hljs-type">Warning</span> <span class="hljs-number">51</span> [wrong-tailcall-expectation]: expected tailcall
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> f x = x [@@inline]

<span class="hljs-keyword">let</span> <span class="hljs-literal">()</span> = (f[@inlined]) <span class="hljs-literal">()</span>
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> fragile =
  | <span class="hljs-type">Int</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span> [@warn_on_literal_pattern]
  | <span class="hljs-type">String</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span> [@warn_on_literal_pattern]
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> fragile_match_1 = <span class="hljs-keyword">function</span>
| <span class="hljs-type">Int</span> <span class="hljs-number">0</span> -&gt; <span class="hljs-literal">()</span>
| _ -&gt; <span class="hljs-literal">()</span>

<span class="hljs-type">Warning</span> <span class="hljs-number">52</span> [fragile-literal-pattern]: <span class="hljs-type">Code</span> should not depend on the actual
  values <span class="hljs-keyword">of</span> this constructor&#x27;s arguments.
  <span class="hljs-type">They</span> are only <span class="hljs-keyword">for</span> information <span class="hljs-keyword">and</span> may change <span class="hljs-keyword">in</span> future versions.
  (see manual section <span class="hljs-number">13.5</span>.<span class="hljs-number">3</span>)

<span class="hljs-keyword">val</span> fragile_match_1 : fragile -&gt; <span class="hljs-built_in">unit</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> fragile_match_2 = <span class="hljs-keyword">function</span>
| <span class="hljs-type">String</span> <span class="hljs-string">&quot;constant&quot;</span> -&gt; <span class="hljs-literal">()</span>
| _ -&gt; <span class="hljs-literal">()</span>

<span class="hljs-type">Warning</span> <span class="hljs-number">52</span> [fragile-literal-pattern]: <span class="hljs-type">Code</span> should not depend on the actual
  values <span class="hljs-keyword">of</span> this constructor&#x27;s arguments.
  <span class="hljs-type">They</span> are only <span class="hljs-keyword">for</span> information <span class="hljs-keyword">and</span> may change <span class="hljs-keyword">in</span> future versions.
  (see manual section <span class="hljs-number">13.5</span>.<span class="hljs-number">3</span>)

<span class="hljs-keyword">val</span> fragile_match_2 : fragile -&gt; <span class="hljs-built_in">unit</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">Immediate</span>: <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t [@@immediate]
  <span class="hljs-keyword">val</span> x: t <span class="hljs-built_in">ref</span>
<span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-type">A</span> | <span class="hljs-type">B</span>
  <span class="hljs-keyword">let</span> x = <span class="hljs-built_in">ref</span> <span class="hljs-type">A</span>
<span class="hljs-keyword">end</span>
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">Int_or_int64</span> : <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t [@@immediate64]
  <span class="hljs-keyword">val</span> zero : t
  <span class="hljs-keyword">val</span> one : t
  <span class="hljs-keyword">val</span> add : t -&gt; t -&gt; t
<span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span>

  <span class="hljs-keyword">include</span> <span class="hljs-type">Sys</span>.<span class="hljs-type">Immediate64</span>.<span class="hljs-type">Make</span>(<span class="hljs-type">Int</span>)(<span class="hljs-type">Int64</span>)

  <span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> = <span class="hljs-keyword">sig</span>
    <span class="hljs-keyword">val</span> zero : t
    <span class="hljs-keyword">val</span> one : t
    <span class="hljs-keyword">val</span> add : t -&gt; t -&gt; t
  <span class="hljs-keyword">end</span>

  <span class="hljs-keyword">let</span> impl : (<span class="hljs-keyword">module</span> <span class="hljs-type">S</span>) =
    <span class="hljs-keyword">match</span> repr <span class="hljs-keyword">with</span>
    | <span class="hljs-type">Immediate</span> -&gt;
        (<span class="hljs-keyword">module</span> <span class="hljs-type">Int</span> : <span class="hljs-type">S</span>)
    | <span class="hljs-type">Non_immediate</span> -&gt;
        (<span class="hljs-keyword">module</span> <span class="hljs-type">Int64</span> : <span class="hljs-type">S</span>)

  <span class="hljs-keyword">include</span> (<span class="hljs-keyword">val</span> impl : <span class="hljs-type">S</span>)
<span class="hljs-keyword">end</span>
</code></pre>
<h2 id="1213-extension-nodes-عقد-الامتداد"><bdi>12.13 Extension nodes </bdi>(عقد الامتداد)</h2>
<p>(أُدخلت في OCaml 4.02، وأُضيفت التدوينات الوسيطة لبنى غير التعابير في 4.03، والتدوينة الوسيطة <code>(e1 ;%ext e2)</code> في 4.04.)</p>
<p>عقد الامتداد عناصر نائبة عامة في شجرة التركيب. ويرفضها المدقّق النوعي، والمراد أن «توسّعها» أدوات خارجية كمعيدات كتابة <code>-ppx</code>.</p>
<p>وتشترك عقد الامتداد في تصوّر المعرّف والحمولة نفسه الذي للسمات 12.12.</p>
<p>ويُستعمل الشكل الأول من عقد الامتداد للأصناف «الجبرية»:</p>
<pre><code class="language-text">extension::= [% attr-id attr-payload ] expr::= ... ∣ extension typexpr::= ... ∣ extension pattern::= ... ∣ extension module-expr::= ... ∣ extension module-type::= ... ∣ extension class-expr::= ... ∣ extension class-type::= ... ∣ extension
</code></pre>
<p>وهناك شكل ثانٍ من عقد الامتداد يمكن استعماله في البنى والتواقيع، في لغتي الوحدات والكائنات معًا:</p>
<pre><code class="language-text">item-extension::= [%% attr-id attr-payload ] definition::= ... ∣ item-extension specification::= ... ∣ item-extension class-field-spec::= ... ∣ item-extension class-field::= ... ∣ item-extension
</code></pre>
<p>ويتاح شكل وسيط لعقد الامتداد حين تكون الحمولة من النوع نفسه (تعبير مع تعبير، ونمط مع نمط ...).</p>
<p>أمثلة:</p>
<pre><code class="language-text">let%foo x = 2 in x + 1     === [%foo let x = 2 in x + 1]
begin%foo ... end          === [%foo begin ... end]
x ;%foo 2                  === [%foo x; 2]
module%foo M = ..          === [%%foo module M = ... ]
val%foo x : t              === [%%foo: val x : t]
</code></pre>
<p>وحين يُستعمل هذا الشكل مع التركيب الوسيط للسمات، تُعدّ السمات مطبَّقة على الحمولة:</p>
<pre><code class="language-text">fun%foo[@bar] x -&gt; x + 1 === [%foo (fun x -&gt; x + 1)[@bar ] ];
</code></pre>
<p>وهناك اختصار إضافي <code>let%foo x in ...</code> متاح للتيسير حين تُستعمل عقد الامتداد لتنفيذ معاملات الربط (انظر 12.23.4).</p>
<p>وفضلًا عن ذلك، يمكن جمع السلاسل المقتبسة <code>{|...|}</code> مع عقد الامتداد لتضمين شذرات من تراكيب أجنبية. ويمكن لمعالج سابق أن يفسّر تلك الشذرات ويحوّلها إلى شيفرة OCaml دون حاجة إلى هروب علامات الاقتباس. وهناك اختصار تركيبي لها:</p>
<pre><code class="language-text">{%%foo|...|}               === [%%foo{|...|}]
let x = {%foo|...|}        === let x = [%foo{|...|}]
let y = {%foo bar|...|bar} === let y = [%foo{bar|...|bar}]
</code></pre>
<p>فمثلًا يمكنك استعمال <code>{%sql|...|}</code> لتمثيل عبارات SQL عشوائية — بافتراض أن لديك معيد كتابة ppx يعرف امتداد <code>%sql</code>.</p>
<p>لاحظ أن الشكل المحدَّد بالكلمات، مثل <code>{sql|...|sql}</code>، لا ينبغي استعماله للإشارة إلى أن امتدادًا مستعمل. فالمستعمل لا يستطيع أن يرى من الشيفرة إن كان لهذا المكوّن الحرفي السلسلي دلالة مختلفة عمّا يتوقّع. وفضلًا عن ذلك، فإن إعطاء دلالة لمحدِّد بعينه يقيّد حرية تغيير المحدِّد لتفادي مشكلات الهروب.</p>
<h3 id="12131-built-in-extension-nodes-عقد-الامتداد-المدمجة"><bdi>12.13.1 Built-in extension nodes </bdi>(عقد الامتداد المدمجة)</h3>
<p>(أُدخلت في OCaml 4.03)</p>
<p>بعض عقد الامتداد يفهمها المترجم نفسه:</p>
<ul>
<li>امتدادات <code>ocaml.extension_constructor</code> أو <code>extension_constructor</code> تأخذ حمولةً بانيًا من نوع متغيّر قابل للتمديد (انظر 12.14) وتعيد خانة باني امتداده.</li>
</ul>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = ..
<span class="hljs-keyword">type</span> t += <span class="hljs-type">X</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span> | <span class="hljs-type">Y</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>
<span class="hljs-keyword">let</span> x = [%extension_constructor <span class="hljs-type">X</span>]
<span class="hljs-keyword">let</span> y = [%extension_constructor <span class="hljs-type">Y</span>]
</code></pre>
<pre><code class="language-ocaml">#  x &lt;&gt; y;;

- : <span class="hljs-built_in">bool</span> = <span class="hljs-literal">true</span>
</code></pre>
<ul>
<li>امتدادات <code>ocaml.atomic.loc</code> أو <code>atomic.loc</code> تأخذ حمولةً تعبير OCaml يدلّ على موقع ذرّي. انظر 9.7.2 لمزيد من التفاصيل.</li>
</ul>
<h2 id="1214-extensible-variant-types-الأنواع-المتغيرة-القابلة-للتمديد"><bdi>12.14 Extensible variant types </bdi>(الأنواع المتغيّرة القابلة للتمديد)</h2>
<p>(أُدخلت في OCaml 4.02)</p>
<pre><code class="language-text">type-representation::= ... ∣ = .. specification::= ... ∣ type [type-params] typeconstr type-extension-spec definition::= ... ∣ type [type-params] typeconstr type-extension-def type-extension-spec::= += [private] [|] constr-decl { | constr-decl } type-extension-def::= += [private] [|] constr-def { | constr-def } constr-def::= constr-decl ∣ constr-name = constr
</code></pre>
<p>الأنواع المتغيّرة القابلة للتمديد هي أنواع متغيّرة يمكن توسيعها ببوانٍ متغيّرة جديدة. تُعرَّف الأنواع المتغيّرة القابلة للتمديد باستعمال <code>..</code>، وتُضاف البواني المتغيّرة الجديدة باستعمال <code>+=</code>.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">Expr</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">type</span> attr = ..

  <span class="hljs-keyword">type</span> attr += <span class="hljs-type">Str</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>

  <span class="hljs-keyword">type</span> attr +=
    | <span class="hljs-type">Int</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span>
    | <span class="hljs-type">Float</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">float</span>
<span class="hljs-keyword">end</span>
</code></pre>
<p>تتطلّب مطابقة الأنماط على نوع متغيّر قابل للتمديد حالة افتراضية لمعالجة البواني المتغيّرة غير المعروفة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> to_string = <span class="hljs-keyword">function</span>
  | <span class="hljs-type">Expr</span>.<span class="hljs-type">Str</span> s -&gt; s
  | <span class="hljs-type">Expr</span>.<span class="hljs-type">Int</span> i -&gt; <span class="hljs-type">Int</span>.to_string i
  | <span class="hljs-type">Expr</span>.<span class="hljs-type">Float</span> f -&gt; string_of_float f
  | _ -&gt; <span class="hljs-string">&quot;?&quot;</span>
</code></pre>
<p>من الأمثلة السابقة على نوع متغيّر قابل للتمديد النوع المدمج <code>exn</code> المستعمل للاستثناءات. ففي الواقع، يمكن تصريح بواني الاستثناءات بتركيب تمديد الأنواع:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> <span class="hljs-built_in">exn</span> += <span class="hljs-type">Exc</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span>
</code></pre>
<p>يمكن إعادة ربط بواني المتغيّرات القابلة للتمديد باسم مختلف، وهذا يسمح بتصدير المتغيّرات من وحدة أخرى.</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> not_in_scope = <span class="hljs-type">Str</span> <span class="hljs-string">&quot;Foo&quot;</span>;;

<span class="hljs-type">Error</span>: <span class="hljs-type">Unbound</span> constructor <span class="hljs-type">Str</span>
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> <span class="hljs-type">Expr</span>.attr += <span class="hljs-type">Str</span> = <span class="hljs-type">Expr</span>.<span class="hljs-type">Str</span>
</code></pre>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> now_works = <span class="hljs-type">Str</span> <span class="hljs-string">&quot;foo&quot;</span>;;

<span class="hljs-keyword">val</span> now_works : <span class="hljs-type">Expr</span>.attr = <span class="hljs-type">Expr</span>.<span class="hljs-type">Str</span> <span class="hljs-string">&quot;foo&quot;</span>
</code></pre>
<p>يمكن تصريح بواني المتغيّرات القابلة للتمديد بـ <code>private</code>. وكما في المتغيّرات العادية، يمنع ذلك بنيها مباشرةً بتطبيق الباني، مع السماح بفكّ بنيتها في مطابقة الأنماط.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">B</span> : <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> <span class="hljs-type">Expr</span>.attr += <span class="hljs-keyword">private</span> <span class="hljs-type">Bool</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span>
  <span class="hljs-keyword">val</span> <span class="hljs-built_in">bool</span> : <span class="hljs-built_in">bool</span> -&gt; <span class="hljs-type">Expr</span>.attr
<span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">type</span> <span class="hljs-type">Expr</span>.attr += <span class="hljs-type">Bool</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span>
  <span class="hljs-keyword">let</span> <span class="hljs-built_in">bool</span> p = <span class="hljs-keyword">if</span> p <span class="hljs-keyword">then</span> <span class="hljs-type">Bool</span> <span class="hljs-number">1</span> <span class="hljs-keyword">else</span> <span class="hljs-type">Bool</span> <span class="hljs-number">0</span>
<span class="hljs-keyword">end</span>
</code></pre>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> inspection_works = <span class="hljs-keyword">function</span>
    | <span class="hljs-type">B</span>.<span class="hljs-type">Bool</span> p -&gt; (p = <span class="hljs-number">1</span>)
    | _ -&gt; <span class="hljs-literal">true</span>;;

<span class="hljs-keyword">val</span> inspection_works : <span class="hljs-type">Expr</span>.attr -&gt; <span class="hljs-built_in">bool</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> construction_is_forbidden = <span class="hljs-type">B</span>.<span class="hljs-type">Bool</span> <span class="hljs-number">1</span>;;

<span class="hljs-type">Error</span>: <span class="hljs-type">Cannot</span> use <span class="hljs-keyword">private</span> constructor <span class="hljs-type">Bool</span> <span class="hljs-keyword">to</span> create values <span class="hljs-keyword">of</span> <span class="hljs-keyword">type</span> <span class="hljs-type">Expr</span>.attr
</code></pre>
<h3 id="12141-private-extensible-variant-types-الأنواع-المتغيرة-القابلة-للتمديد-الخاصة"><bdi>12.14.1 Private extensible variant types </bdi>(الأنواع المتغيّرة القابلة للتمديد الخاصة)</h3>
<p>(أُدخلت في OCaml 4.06)</p>
<pre><code class="language-text">type-representation::= ... ∣ = private ..
</code></pre>
<p>يمكن تصريح الأنواع المتغيّرة القابلة للتمديد بـ <code>private</code>. يمنع ذلك تصريح بوانٍ جديدة مباشرةً، لكنه يسمح بالإشارة إلى بواني التمديد في الواجهات.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">Msg</span> : <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-keyword">private</span> ..
  <span class="hljs-keyword">module</span> <span class="hljs-type">MkConstr</span> (<span class="hljs-type">X</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> t <span class="hljs-keyword">end</span>) : <span class="hljs-keyword">sig</span>
    <span class="hljs-keyword">type</span> t += <span class="hljs-type">C</span> <span class="hljs-keyword">of</span> <span class="hljs-type">X</span>.t
  <span class="hljs-keyword">end</span>
<span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">type</span> t = ..
  <span class="hljs-keyword">module</span> <span class="hljs-type">MkConstr</span> (<span class="hljs-type">X</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> t <span class="hljs-keyword">end</span>) = <span class="hljs-keyword">struct</span>
    <span class="hljs-keyword">type</span> t += <span class="hljs-type">C</span> <span class="hljs-keyword">of</span> <span class="hljs-type">X</span>.t
  <span class="hljs-keyword">end</span>
<span class="hljs-keyword">end</span>
</code></pre>
<h2 id="1215-generative-functors-الموصلات-التوليدية"><bdi>12.15 Generative functors </bdi>(الموصِّلات التوليدية)</h2>
<p>(أُدخلت في OCaml 4.02)</p>
<pre><code class="language-text">module-expr::= ... ∣ functor () -&gt; module-expr ∣ module-expr () definition::= ... ∣ module module-name { ( module-name : module-type ) ∣ () } [ : module-type ] = module-expr module-type::= ... ∣ [functor] () -&gt; module-type specification::= ... ∣ module module-name { ( module-name : module-type ) ∣ () } : module-type
</code></pre>
<p>يأخذ الموصِّل التوليدي وسيطًا من نوع الوحدة <code>()</code>. ولاستعماله، لا بدّ من تطبيقه على وسيط الوحدة هذا، بما يضمن أن تتصرف جميع المكوّنات النوعية في نتيجة الموصِّل تصرّفًا توليديًا، أي أنها تختلف عن الأنواع التي تُحصَل من تطبيقات أخرى للموصِّل نفسه. وهذا مكافئ لأخذ وسيط بتوقيع <code>sig end</code> وتطبيقه دومًا على <code>struct end</code>، لا على وحدة معرَّفة (إذ يؤدي التطبيق مرتين على الوحدة نفسها في الحالة الأخيرة إلى أنواع متطابقة).</p>
<p>وكأثر جانبي لهذه التوليدية، يُسمح بفكّ حزمة الوحدات من المرتبة الأولى داخل جسم الموصِّلات التوليدية.</p>
<h2 id="1216-extension-only-syntax-التركيب-الخاص-بالامتدادات-فقط"><bdi>12.16 Extension-only syntax </bdi>(التركيب الخاص بالامتدادات فقط)</h2>
<p>(أُدخل في OCaml 4.02.2، ووُسِّع في 4.03)</p>
<p>تُقبل بعض التراكيب النحوية أثناء التحليل النحوي وتُرفض أثناء فحص الأنواع. لذلك لا يمكن استعمال هذه التراكيب النحوية مباشرةً في OCaml الخالص. غير أنّ معيدات الكتابة <code>-ppx</code> وغيرها من الأدوات الخارجية يمكنها استغلال هذا التسامح في المحلّل لتوسيع اللغة بهذه التراكيب النحوية الجديدة بإعادة كتابتها إلى تراكيب خالصة.</p>
<h3 id="12161-extension-operators-معاملات-الامتداد"><bdi>12.16.1 Extension operators </bdi>(معاملات الامتداد)</h3>
<p>(أُدخلت في OCaml 4.02.2، ووُسِّعت لتشمل المعاملات الأحادية في OCaml 4.12.0)</p>
<pre><code class="language-text">infix-symbol::= ... ∣ # { operator-char } # { operator-char ∣ # } prefix-symbol::= ... ∣ (? ∣ ~ ∣ !) { operator-char } # { operator-char ∣ # }
</code></pre>
<p>يتوفّر صنفان من المعاملات للامتدادات: معاملات وسيطة يبدأ اسمها بمحرف <code>#</code> ويحتوي على أكثر من محرف <code>#</code> واحد، ومعاملات أحادية يحتوي اسمها (الذي يبدأ بمحرف <code>?</code> أو <code>~</code> أو <code>!</code>) على محرف <code>#</code> واحد على الأقل.</p>
<p>مثال:</p>
<pre><code class="language-ocaml"># <span class="hljs-keyword">let</span> infix x y = x##y;;

<span class="hljs-type">Error</span>: ## is not a valid <span class="hljs-keyword">value</span> identifier.

# <span class="hljs-keyword">let</span> prefix x = !#x;;

<span class="hljs-type">Error</span>: !# is not a valid <span class="hljs-keyword">value</span> identifier.
</code></pre>
<p>لاحظ أن كلا من <code>##</code> و<code>!#</code> يجب أن يُحذَف بواسطة معيد كتابة ppx لكي يصبح هذا المثال صالحًا.</p>
<h3 id="12162-extension-literals-المكونات-الحرفية-للامتدادات"><bdi>12.16.2 Extension literals </bdi>(المكوّنات الحرفية للامتدادات)</h3>
<p>(أُدخل في OCaml 4.03)</p>
<pre><code class="language-text">float-literal::= ... ∣ [-] (0…9) { 0…9 ∣ _ } [. { 0…9 ∣ _ }] [(e ∣ E) [+ ∣ -] (0…9) { 0…9 ∣ _ }] [g…z ∣ G…Z] ∣ [-] (0x ∣ 0X) (0…9 ∣ A…F ∣ a…f) { 0…9 ∣ A…F ∣ a…f ∣ _ } [. { 0…9 ∣ A…F ∣ a…f ∣ _ }] [(p ∣ P) [+ ∣ -] (0…9) { 0…9 ∣ _ }] [g…z ∣ G…Z] int-literal::= ... ∣ [-] (0…9) { 0…9 ∣ _ }[g…z ∣ G…Z] ∣ [-] (0x ∣ 0X) (0…9 ∣ A…F ∣ a…f) { 0…9 ∣ A…F ∣ a…f ∣ _ } [g…z ∣ G…Z] ∣ [-] (0o ∣ 0O) (0…7) { 0…7 ∣ _ } [g…z ∣ G…Z] ∣ [-] (0b ∣ 0B) (0…1) { 0…1 ∣ _ } [g…z ∣ G…Z]
</code></pre>
<p>المكوّنات الحرفية للأعداد الصحيحة وأعداد الفاصلة العائمة التي يتبعها معرّف من محرف واحد في المدى من <code>g</code> إلى <code>z</code> أو من <code>G</code> إلى <code>Z</code> هي مكوّنات حرفية خاصة بالامتدادات فقط.</p>
<h2 id="1217-inline-records-السجلات-المضمنة"><bdi>12.17 Inline records </bdi>(السجلات المضمّنة)</h2>
<p>(أُدخلت في OCaml 4.03)</p>
<pre><code class="language-text">constr-args::= ... ∣ record-decl
</code></pre>
<p>يمكن الآن تعريف وسائط بواني أنواع المجموع بالتركيب نفسه المستعمل في السجلات. ويُسمح بالحقول المتغيّرة والحقول متعدّدة الأشكال، كما يدعم تركيب GADT، ويمكن تحديد السمات على الحقول فرادى.</p>
<p>من الناحية النحوية، يشبه بناء البواني التي تأخذ وسيط سجل مضمّن أو مطابقتها التعامل مع باني أحادي وسيطه الوحيد نوع سجل مصرَّح به. ويمكن للنمط أن يربط السجل المضمّن كقيمة زائفة، لكن السجل لا يمكنه الإفلات من نطاق الربط، ولا يمكن استعماله إلا بترميز النقطة لاستخراج الحقول أو تعديلها أو لبناء قيم بوانٍ جديدة.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t =
  | <span class="hljs-type">Point</span> <span class="hljs-keyword">of</span> {width: <span class="hljs-built_in">int</span>; <span class="hljs-keyword">mutable</span> x: <span class="hljs-built_in">float</span>; <span class="hljs-keyword">mutable</span> y: <span class="hljs-built_in">float</span>}
  | <span class="hljs-type">Other</span>

<span class="hljs-keyword">let</span> v = <span class="hljs-type">Point</span> {width = <span class="hljs-number">10</span>; x = <span class="hljs-number">0.</span>; y = <span class="hljs-number">0.</span>}

<span class="hljs-keyword">let</span> scale l = <span class="hljs-keyword">function</span>
  | <span class="hljs-type">Point</span> p -&gt; <span class="hljs-type">Point</span> {p <span class="hljs-keyword">with</span> x = l *. p.x; y = l *. p.y}
  | <span class="hljs-type">Other</span> -&gt; <span class="hljs-type">Other</span>

<span class="hljs-keyword">let</span> print = <span class="hljs-keyword">function</span>
  | <span class="hljs-type">Point</span> {x; y; _} -&gt; <span class="hljs-type">Printf</span>.printf <span class="hljs-string">&quot;%f/%f&quot;</span> x y
  | <span class="hljs-type">Other</span> -&gt; <span class="hljs-literal">()</span>

<span class="hljs-keyword">let</span> reset = <span class="hljs-keyword">function</span>
  | <span class="hljs-type">Point</span> p -&gt; p.x &lt;- <span class="hljs-number">0.</span>; p.y &lt;- <span class="hljs-number">0.</span>
  | <span class="hljs-type">Other</span> -&gt; <span class="hljs-literal">()</span>
</code></pre>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> invalid = <span class="hljs-keyword">function</span>
  | <span class="hljs-type">Point</span> p -&gt; p

<span class="hljs-type">Error</span>: <span class="hljs-type">This</span> form is not allowed <span class="hljs-keyword">as</span> the <span class="hljs-keyword">type</span> <span class="hljs-keyword">of</span> the inlined record could escape.
</code></pre>
<h2 id="1218-documentation-comments-تعليقات-التوثيق"><bdi>12.18 Documentation comments </bdi>(تعليقات التوثيق)</h2>
<p>(أُدخلت في OCaml 4.03)</p>
<p>تعالج التعليقات التي تبدأ بـ <code>**</code> معالجة خاصة من المترجم؛ إذ تُحوَّل تلقائيًا أثناء التحليل النحوي إلى سمات (انظر 12.12) لكي تتمكّن الأدوات من معالجتها بوصفها توثيقًا.</p>
<p>يمكن أن تتخذ هذه التعليقات ثلاثة أشكال: <em>التعليقات الطافية</em> و<em>تعليقات العناصر</em> و<em>تعليقات الوسوم</em>. وأي تعليق يبدأ بـ <code>**</code> ولا يطابق أحد هذه الأشكال يؤدي إلى إصدار المترجم التحذير 50.</p>
<p>كما يستعمل مولّد التوثيق ocamldoc (انظر 19) التعليقات التي تبدأ بـ <code>**</code>. والأشكال الثلاثة التي يتعرّف عليها المترجم مجموعة فرعية من الأشكال التي يقبلها ocamldoc (انظر 19.2).</p>
<h3 id="12181-floating-comments-التعليقات-الطافية"><bdi>12.18.1 Floating comments </bdi>(التعليقات الطافية)</h3>
<p>التعليقات المحاطة بأسطر فارغة والتي تظهر داخل البنى أو التوقيعات أو الأصناف أو أنواع الأصناف تُحوَّل إلى <em>سمات طافية</em>. مثال:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = <span class="hljs-type">T</span>

<span class="hljs-comment">(** Now some definitions for [t] *)</span>

<span class="hljs-keyword">let</span> mkT = <span class="hljs-type">T</span>
</code></pre>
<p>يتحوّل إلى:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = <span class="hljs-type">T</span>

[@@@ocaml.text <span class="hljs-string">&quot; Now some definitions for [t] &quot;</span>]

<span class="hljs-keyword">let</span> mkT = <span class="hljs-type">T</span>
</code></pre>
<h3 id="12182-item-comments-تعليقات-العناصر"><bdi>12.18.2 Item comments </bdi>(تعليقات العناصر)</h3>
<p>التعليقات التي تظهر <em>مباشرةً قبل</em> أو <em>مباشرةً بعد</em> عنصر بنية أو عنصر توقيع أو عنصر صنف أو عنصر نوع صنف تُحوَّل إلى <em>سمات عناصر</em>. ويعني «مباشرةً قبل أو بعد» ألّا تكون بينهما أسطر فارغة ولا <code>;;</code> ولا تعليقات توثيق أخرى. مثال:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = <span class="hljs-type">T</span>
<span class="hljs-comment">(** A description of [t] *)</span>
</code></pre>
<p>أو</p>
<pre><code class="language-ocaml"><span class="hljs-comment">(** A description of [t] *)</span>
<span class="hljs-keyword">type</span> t = <span class="hljs-type">T</span>
</code></pre>
<p>يتحوّلان إلى:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = <span class="hljs-type">T</span>
[@@ocaml.doc <span class="hljs-string">&quot; A description of [t] &quot;</span>]
</code></pre>
<p>لاحظ أنه إذا ظهر التعليق مباشرةً بجوار عدة عناصر، كما في:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = <span class="hljs-type">T</span>
<span class="hljs-comment">(** An ambiguous comment *)</span>
<span class="hljs-keyword">type</span> s = <span class="hljs-type">S</span>
</code></pre>
<p>فسيُعلَّق بالعنصرين معًا:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = <span class="hljs-type">T</span>
[@@ocaml.doc <span class="hljs-string">&quot; An ambiguous comment &quot;</span>]
<span class="hljs-keyword">type</span> s = <span class="hljs-type">S</span>
[@@ocaml.doc <span class="hljs-string">&quot; An ambiguous comment &quot;</span>]
</code></pre>
<p>ويصدر المترجم التحذير 50.</p>
<h3 id="12183-label-comments-تعليقات-الوسوم"><bdi>12.18.3 Label comments </bdi>(تعليقات الوسوم)</h3>
<p>التعليقات التي تظهر <em>مباشرةً بعد</em> وسيط موسوم أو حقل سجل أو باني متغيّر أو دالة كائن أو باني متغيّر متعدّد الأشكال تُحوَّل إلى <em>سمات</em>. ويعني «مباشرةً بعد» ألّا تكون بينهما أسطر فارغة ولا تعليقات توثيق أخرى. مثال:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t1 = lbl:<span class="hljs-built_in">int</span> <span class="hljs-comment">(** Labelled argument *)</span> -&gt; <span class="hljs-built_in">unit</span>

<span class="hljs-keyword">type</span> t2 = {
  fld: <span class="hljs-built_in">int</span>; <span class="hljs-comment">(** Record field *)</span>
  fld2: <span class="hljs-built_in">float</span>;
}

<span class="hljs-keyword">type</span> t3 =
  | <span class="hljs-type">Cstr</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span> <span class="hljs-comment">(** Variant constructor *)</span>
  | <span class="hljs-type">Cstr2</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>

<span class="hljs-keyword">type</span> t4 = &lt; meth: <span class="hljs-built_in">int</span> * <span class="hljs-built_in">int</span>; <span class="hljs-comment">(** Object method *)</span> &gt;

<span class="hljs-keyword">type</span> t5 = [
  <span class="hljs-type">\`PCstr</span> <span class="hljs-comment">(** Polymorphic variant constructor *)</span>
]
</code></pre>
<p>يتحوّل إلى:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t1 = lbl:(<span class="hljs-built_in">int</span> [@ocaml.doc <span class="hljs-string">&quot; Labelled argument &quot;</span>]) -&gt; <span class="hljs-built_in">unit</span>

<span class="hljs-keyword">type</span> t2 = {
  fld: <span class="hljs-built_in">int</span> [@ocaml.doc <span class="hljs-string">&quot; Record field &quot;</span>];
  fld2: <span class="hljs-built_in">float</span>;
}

<span class="hljs-keyword">type</span> t3 =
  | <span class="hljs-type">Cstr</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span> [@ocaml.doc <span class="hljs-string">&quot; Variant constructor &quot;</span>]
  | <span class="hljs-type">Cstr2</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>

<span class="hljs-keyword">type</span> t4 = &lt; meth : <span class="hljs-built_in">int</span> * <span class="hljs-built_in">int</span> [@ocaml.doc <span class="hljs-string">&quot; Object method &quot;</span>] &gt;

<span class="hljs-keyword">type</span> t5 = [
  <span class="hljs-type">\`PCstr</span> [@ocaml.doc <span class="hljs-string">&quot; Polymorphic variant constructor &quot;</span>]
]
</code></pre>
<p>لاحظ أن تعليقات الوسوم لها الأسبقية على تعليقات العناصر، لذلك:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = <span class="hljs-type">T</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>
<span class="hljs-comment">(** Attaches to T not t *)</span>
</code></pre>
<p>يتحوّل إلى:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t =  <span class="hljs-type">T</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span> [@ocaml.doc <span class="hljs-string">&quot; Attaches to T not t &quot;</span>]
</code></pre>
<p>بينما:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = <span class="hljs-type">T</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>
<span class="hljs-comment">(** Attaches to T not t *)</span>
<span class="hljs-comment">(** Attaches to t *)</span>
</code></pre>
<p>يتحوّلان إلى:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t =  <span class="hljs-type">T</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span> [@ocaml.doc <span class="hljs-string">&quot; Attaches to T not t &quot;</span>]
[@@ocaml.doc <span class="hljs-string">&quot; Attaches to t &quot;</span>]
</code></pre>
<p>وفي حال غياب تعليق ذي معنى على الباني الأخير في نوع ما، يمكن استعمال تعليق فارغ <code>(**)</code> بدلًا منه:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = <span class="hljs-type">T</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>
<span class="hljs-comment">(**)</span>
<span class="hljs-comment">(** Attaches to t *)</span>
</code></pre>
<p>يتحوّل مباشرةً إلى</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t =  <span class="hljs-type">T</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">string</span>
[@@ocaml.doc <span class="hljs-string">&quot; Attaches to t &quot;</span>]
</code></pre>
<h2 id="1219-extended-indexing-operators-معاملات-الفهرسة-الموسعة"><bdi>12.19 Extended indexing operators </bdi>(معاملات الفهرسة الموسّعة)</h2>
<p>(أُدخلت في 4.06)</p>
<pre><code class="language-text">dot-ext::= ∣ dot-operator-char { operator-char } dot-operator-char::= ! ∣ ? ∣ core-operator-char ∣ % ∣ : expr::= ... ∣ expr . [module-path .] dot-ext ( ( expr ) ∣ [ expr ] ∣ { expr } ) [ &lt;- expr ] operator-name::= ... ∣ . dot-ext (() ∣ [] ∣ {}) [&lt;-]
</code></pre>
<p>يوفّر هذا الامتداد سكرًا نحويًا لجلب عناصر الأنواع المفهرسة المعرَّفة من المستخدم وضبطها. فمثلًا يمكننا تعريف قواميس شبيهة بقواميس بايثون بـ</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">Dict</span> = <span class="hljs-keyword">struct</span>
<span class="hljs-keyword">include</span> <span class="hljs-type">Hashtbl</span>
<span class="hljs-keyword">let</span> ( .%{} ) tabl index = find tabl index
<span class="hljs-keyword">let</span> ( .%{}&lt;- ) tabl index <span class="hljs-keyword">value</span> = add tabl index <span class="hljs-keyword">value</span>
<span class="hljs-keyword">end</span>
<span class="hljs-keyword">let</span> dict =
  <span class="hljs-keyword">let</span> dict = <span class="hljs-type">Dict</span>.create <span class="hljs-number">10</span> <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">let</span> <span class="hljs-literal">()</span> =
    dict.<span class="hljs-type">Dict</span>.%{<span class="hljs-string">&quot;one&quot;</span>} &lt;- <span class="hljs-number">1</span>;
    <span class="hljs-keyword">let</span> <span class="hljs-keyword">open</span> <span class="hljs-type">Dict</span> <span class="hljs-keyword">in</span>
    dict.%{<span class="hljs-string">&quot;two&quot;</span>} &lt;- <span class="hljs-number">2</span> <span class="hljs-keyword">in</span>
  dict
</code></pre>
<pre><code class="language-ocaml"># dict.<span class="hljs-type">Dict</span>.%{<span class="hljs-string">&quot;one&quot;</span>};;

- : <span class="hljs-built_in">int</span> = <span class="hljs-number">1</span>

# <span class="hljs-keyword">let</span> <span class="hljs-keyword">open</span> <span class="hljs-type">Dict</span> <span class="hljs-keyword">in</span> dict.%{<span class="hljs-string">&quot;two&quot;</span>};;

- : <span class="hljs-built_in">int</span> = <span class="hljs-number">2</span>
</code></pre>
<h3 id="12191-multi-index-notation-ترميز-الفهارس-المتعددة"><bdi>12.19.1 Multi-index notation </bdi>(ترميز الفهارس المتعددة)</h3>
<pre><code class="language-text">expr::= ... ∣ expr . [module-path .] dot-ext ( expr { ; expr }⁺ ) [ &lt;- expr ] ∣ expr . [module-path .] dot-ext [ expr { ; expr }⁺ ] [ &lt;- expr ] ∣ expr . [module-path .] dot-ext { expr { ; expr }⁺ } [ &lt;- expr ] operator-name::= ... ∣ . dot-ext ((;..) ∣ [;..] ∣ {;..}) [&lt;-]
</code></pre>
<p>تُدعَم الفهارس المتعددة أيضًا عبر صيغة ثانية من معاملات الفهرسة</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> (.%[;..]) = <span class="hljs-type">Bigarray</span>.<span class="hljs-type">Genarray</span>.get
<span class="hljs-keyword">let</span> (.%{;..}) = <span class="hljs-type">Bigarray</span>.<span class="hljs-type">Genarray</span>.get
<span class="hljs-keyword">let</span> (.%(;..)) = <span class="hljs-type">Bigarray</span>.<span class="hljs-type">Genarray</span>.get
</code></pre>
<p>وهي تُستدعى عندما تحتوي المكوّنات الحرفية للفهرس على قائمة تعابير مفصولة بفواصل منقوطة بعنصرين أو أكثر:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> sum x y = x.%[<span class="hljs-number">1</span>;<span class="hljs-number">2</span>;<span class="hljs-number">3</span>] + y.%[<span class="hljs-number">1</span>;<span class="hljs-number">2</span>]
<span class="hljs-comment">(* is equivalent to *)</span>
<span class="hljs-keyword">let</span> sum x y = (.%[;..]) x [|<span class="hljs-number">1</span>;<span class="hljs-number">2</span>;<span class="hljs-number">3</span>|] + (.%[;..]) y [|<span class="hljs-number">1</span>;<span class="hljs-number">2</span>|]
</code></pre>
<p>وعلى وجه الخصوص، يجعل ترميز الفهارس المتعددة هذا من الممكن معالجة Genarray وغيرها من تطبيقات المصفوفات متعددة الأبعاد معالجة موحّدة.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">A</span> = <span class="hljs-type">Bigarray</span>.<span class="hljs-type">Genarray</span>
<span class="hljs-keyword">let</span> (.%{;..}) = <span class="hljs-type">A</span>.get
<span class="hljs-keyword">let</span> (.%{;..}&lt;- ) = <span class="hljs-type">A</span>.set
<span class="hljs-keyword">let</span> (.%{ }) a k = <span class="hljs-type">A</span>.get a [|k|]
<span class="hljs-keyword">let</span> (.%{ }&lt;-) a k x = <span class="hljs-type">A</span>.set a [|k|] x
<span class="hljs-keyword">let</span> syntax_compare vec mat t3 t4 =
          vec.%{<span class="hljs-number">0</span>} = <span class="hljs-type">A</span>.get vec [|<span class="hljs-number">0</span>|]
   &amp;&amp;   mat.%{<span class="hljs-number">0</span>;<span class="hljs-number">0</span>} = <span class="hljs-type">A</span>.get mat [|<span class="hljs-number">0</span>;<span class="hljs-number">0</span>|]
   &amp;&amp;   t3.%{<span class="hljs-number">0</span>;<span class="hljs-number">0</span>;<span class="hljs-number">0</span>} = <span class="hljs-type">A</span>.get t3 [|<span class="hljs-number">0</span>;<span class="hljs-number">0</span>;<span class="hljs-number">0</span>|]
   &amp;&amp; t4.%{<span class="hljs-number">0</span>;<span class="hljs-number">0</span>;<span class="hljs-number">0</span>;<span class="hljs-number">0</span>} = t4.{<span class="hljs-number">0</span>,<span class="hljs-number">0</span>,<span class="hljs-number">0</span>,<span class="hljs-number">0</span>}
</code></pre>
<p>احذر من أن التفريق بين معاملات الفهارس المتعددة ومعاملات الفهرس الواحد تفريق نحوي بحت: فمعاملات الفهارس المتعددة محصورة في تعابير الفهرسة التي تحتوي على فاصلة منقوطة واحدة أو أكثر <code>;</code>. مثلًا،</p>
<pre><code class="language-ocaml">  <span class="hljs-keyword">let</span> pair vec mat = vec.%{<span class="hljs-number">0</span>}, mat.%{<span class="hljs-number">0</span>;<span class="hljs-number">0</span>}
</code></pre>
<p>مكافئ لـ</p>
<pre><code class="language-ocaml">  <span class="hljs-keyword">let</span> pair vec mat = (.%{ }) vec <span class="hljs-number">0</span>, (.%{;..}) mat [|<span class="hljs-number">0</span>;<span class="hljs-number">0</span>|]
</code></pre>
<p>لاحظ أننا في حالة <code>vec</code> نستدعي معامل الفهرس الواحد <code>(.%{})</code> لا صيغة الفهارس المتعددة <code>(.{;..})</code>. ولهذا يُتوقَّع أن يحتاج معظم مستعملي معاملات الفهارس المتعددة إلى تعريف صيغة الفهرس الواحد معًا</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> (.%{;..}) = <span class="hljs-type">A</span>.get
<span class="hljs-keyword">let</span> (.%{ }) a k = <span class="hljs-type">A</span>.get a [|k|]
</code></pre>
<p>لمعالجة الحالتين على نحو موحّد.</p>
<h2 id="1220-empty-variant-types-أنواع-المتغيرات-الفارغة"><bdi>12.20 Empty variant types </bdi>(أنواع المتغيّرات الفارغة)</h2>
<p>(أُدخلت في 4.07.0)</p>
<pre><code class="language-text">type-representation::= ... ∣ = |
</code></pre>
<p>يسمح هذا الامتداد للمستخدم بتعريف أنواع متغيّرات فارغة. ويمكن إزالة نوع المتغيّر الفارغ بحالة دحض في مطابقة الأنماط.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> t = |
<span class="hljs-keyword">let</span> f (x: t) = <span class="hljs-keyword">match</span> x <span class="hljs-keyword">with</span> _ -&gt; .
</code></pre>
<h2 id="1221-alerts-التنبيهات"><bdi>12.21 Alerts </bdi>(التنبيهات)</h2>
<p>(أُدخلت في 4.08)</p>
<p>منذ OCaml 4.08، أصبح من الممكن وسم المكوّنات (كتصريحات القيم أو الأنواع) في التوقيعات «بتنبيهات» تُبلَّغ عند الإشارة إلى تلك المكوّنات. وهذا يعمّم فكرة المكوّنات «المهجورة» التي كانت تُبلَّغ سابقًا بوصفها التحذير 3. ويمكن استعمال هذه التنبيهات مثلًا للإبلاغ عن استعمال ميزات غير آمنة، أو ميزات لا تتوفّر إلا على بعض المنصّات، وما إلى ذلك.</p>
<p>تُعرَّف فئات التنبيهات بمعرّف رمزي (معرّف بحروف صغيرة يتبع القواعد المعجمية المعتادة) وبرسالة اختيارية. ويُستعمل المعرّف للتحكّم في التنبيهات الممكَّنة وفي تلك التي تُحوَّل إلى أخطاء قاتلة، بينما تُبلَّغ الرسالة إلى المستخدم عند إطلاق التنبيه (أي عند الإشارة إلى المكوّن الموسوم).</p>
<p>تؤدي السمة <code>ocaml.alert</code> أو <code>alert</code> غرضين: (أولًا) وسم مكوّن بتنبيه يُطلَق عند الإشارة إليه، و(ثانيًا) التحكّم في التنبيهات الممكَّنة.</p>
<h3 id="12211-marking-a-component-وسم-مكون"><bdi>12.21.1 Marking a component </bdi>(وسم مكوّن)</h3>
<p>عند وسم مكوّن، تأخذ السمة معرّفًا يتبعه اختياريًا نصّ رسالة. وفي ما يلي مثال على تصريح قيمة موسومة بتنبيه:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">U</span>: <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">val</span> fork: <span class="hljs-built_in">unit</span> -&gt; <span class="hljs-built_in">bool</span>
    [@@alert unix <span class="hljs-string">&quot;This function is only available under Unix.&quot;</span>]
<span class="hljs-keyword">end</span>
</code></pre>
<p>هنا <code>unix</code> هو معرّف التنبيه. وإذا كانت فئة التنبيه هذه ممكَّنة، فسيُنتج أيّ إشارة إلى <code>U.fork</code> رسالةً وقت الترجمة، يمكن تحويلها أو عدم تحويلها إلى خطأ قاتل.</p>
<p>أما بالنسبة إلى بقية مكوّنات البنى أو التوقيعات، فالتركيب كما يلي:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">Sig</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">val</span> v: <span class="hljs-built_in">int</span> [@@alert name]
<span class="hljs-keyword">end</span>

<span class="hljs-keyword">let</span> v [@alert name] = <span class="hljs-number">1</span>
<span class="hljs-keyword">let</span> <span class="hljs-type">\`A</span> (v [@alert name]) = <span class="hljs-type">\`A</span> <span class="hljs-number">1</span>

<span class="hljs-keyword">external</span> e : <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">int</span> = <span class="hljs-string">&quot;c_function&quot;</span> [@@alert name]

<span class="hljs-keyword">type</span> t1 = <span class="hljs-type">A</span> | <span class="hljs-type">B</span> [@@alert name]
<span class="hljs-comment">(* N.B.: this only alerts on use of &quot;t1&quot;, not uses of the constructors &quot;A&quot;
   and &quot;B&quot;. So let x = A wouldn&#x27;t alert, so long as you don&#x27;t write down its
   type. *)</span>

<span class="hljs-keyword">type</span> t2 = <span class="hljs-type">A</span> | <span class="hljs-type">B</span> [@alert name]
<span class="hljs-comment">(* Alerts on use of &quot;B&quot;, but not &quot;A&quot; nor &quot;t2&quot;. Note the single &quot;@&quot;. *)</span>

<span class="hljs-keyword">type</span> t3 = { a : <span class="hljs-built_in">int</span>; b : <span class="hljs-built_in">int</span> [@alert name] }
<span class="hljs-comment">(* Alerts on use of &quot;b&quot;, but not &quot;a&quot; nor &quot;t3&quot;. Note the single &quot;@&quot;. *)</span>

<span class="hljs-keyword">exception</span> <span class="hljs-type">E</span> <span class="hljs-keyword">of</span> <span class="hljs-built_in">int</span> [@alert name]
<span class="hljs-comment">(* Alerts on use of &quot;E&quot;. Note the single &quot;@&quot;. *)</span>

<span class="hljs-keyword">module</span> <span class="hljs-type">M</span> = <span class="hljs-keyword">struct</span> <span class="hljs-keyword">end</span> [@@alert name]
<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> = <span class="hljs-keyword">sig</span> <span class="hljs-keyword">end</span> [@@alert name]
<span class="hljs-keyword">class</span> c1 = <span class="hljs-keyword">object</span> <span class="hljs-keyword">end</span> [@@alert name]
<span class="hljs-keyword">class</span> <span class="hljs-keyword">type</span> c2 = <span class="hljs-keyword">object</span> <span class="hljs-keyword">end</span> [@@alert name]
</code></pre>
<p>عند إكراه المُنمِّط توقيعًا يحمل تنبيهات إلى توقيع يحمل تنبيهات مختلفة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">M</span> : <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">val</span> x : <span class="hljs-built_in">int</span>
  <span class="hljs-keyword">val</span> y : <span class="hljs-built_in">int</span> [@@alert name]
<span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">let</span> x [@alert name] = <span class="hljs-number">0</span>
  <span class="hljs-keyword">let</span> y = <span class="hljs-number">1</span>
<span class="hljs-keyword">end</span>
</code></pre>
<p>فإن أيّ تنبيه لا يُمرَّر عبرها، أي التنبيه على <code>x</code> هنا، يُطلَق.</p>
<p>وأخيرًا، للتنبيه عند الإشارة إلى الوحدة المقابلة لملف، يمكن كتابة سمة طافية في أعلى ملف «.mli» (أي قبل أيّ عنصر آخر غير سمة)، أو في أعلى ملف «.ml» في حال عدم وجود ملف «.mli»:</p>
<pre><code class="language-ocaml">[@@@alert unsafe <span class="hljs-string">&quot;This module is unsafe!&quot;</span>]
</code></pre>
<h3 id="12212-controlling-which-alerts-are-enabled-التحكم-في-التنبيهات-الممكنة"><bdi>12.21.2 Controlling which alerts are enabled </bdi>(التحكّم في التنبيهات الممكَّنة)</h3>
<p>يتمّ التحكّم في التنبيهات الممكَّنة وفي تحويلها إلى أخطاء قاتلة إما بخيار سطر أوامر المترجم <code>-alert &lt;spec&gt;</code> أو محليًا في الشيفرة عبر السمة <code>alert</code> أو <code>ocaml.alert</code> التي تأخذ حمولة سلسلة واحدة هي <code>&lt;spec&gt;</code>. وفي كلتا الحالتين، يكون تركيب <code>&lt;spec&gt;</code> سلسلة من العناصر بالشكل التالي:</p>
<ul>
<li>
<p><code>+id</code> يمكّن التنبيه <code>id</code>.</p>
</li>
<li>
<p><code>-id</code> يعطّل التنبيه <code>id</code>.</p>
</li>
<li>
<p><code>++id</code> يحوّل التنبيه <code>id</code> إلى خطأ قاتل.</p>
</li>
<li>
<p><code>--id</code> يعيد التنبيه <code>id</code> إلى النمط غير القاتل.</p>
</li>
<li>
<p><code>@id</code> مكافئ لـ <code>++id+id</code> (يمكّن <code>id</code> ويحوّله إلى خطأ قاتل)</p>
</li>
</ul>
<p>وكحالة خاصة، إذا كان <code>id</code> هو <code>all</code> فإنه يعني جميع التنبيهات.</p>
<p>وفي ما يلي بعض الأمثلة:</p>
<pre><code class="language-text">(* Disable all alerts, reenables just unix (as a soft alert) and window
   (as a fatal-error), for the rest of the current structure *)

[@@@alert &quot;-all--all+unix@window&quot;]
 ...

let x =
  (* Locally disable the window alert *)
  begin[@alert &quot;-window&quot;]
      ...
  end
</code></pre>
<h3 id="12213-shorthand-syntax-for-deprecation-تركيب-مختصر-للإهجار"><bdi>12.21.3 Shorthand syntax for deprecation </bdi>(تركيب مختصر للإهجار)</h3>
<p>قبل OCaml 4.08 كان هناك دعم لنوع واحد من تنبيهات الإهجار. ويُعرف الآن باسم تنبيه <code>deprecated</code>، لكن السمات القديمة لإطلاقه والطرائق القديمة للتحكّم فيه بوصفه التحذير 3 ما تزال مدعومة. فمثلًا، تمرير <code>-w +3</code> في سطر الأوامر مكافئ لـ <code>-alert +deprecated</code>، كما أنّ:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">val</span> x: <span class="hljs-built_in">int</span>
  [@@ocaml.deprecated <span class="hljs-string">&quot;Please do something else&quot;</span>]
</code></pre>
<p>مكافئ لـ:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">val</span> x: <span class="hljs-built_in">int</span>
  [@@ocaml.alert deprecated <span class="hljs-string">&quot;Please do something else&quot;</span>]
</code></pre>
<h2 id="1222-generalized-open-statements-عبارات-open-المعممة"><bdi>12.22 Generalized open statements </bdi>(عبارات open المعمّمة)</h2>
<p>(أُدخلت في 4.08)</p>
<pre><code class="language-text">definition::= ... ∣ open module-expr ∣ open! module-expr specification::= ... ∣ open extended-module-path ∣ open! extended-module-path expr::= ... ∣ let open module-expr in expr ∣ let open! module-expr in expr
</code></pre>
<p>يجعل هذا الامتداد من الممكن فتح أيّ تعبير وحدة في بنى الوحدات وتعبيراتها. وتتوفر آلية مشابهة أيضًا داخل أنواع الوحدات، لكن لمسارات الوحدات الموسّعة فقط (مثل <code>F(X).G(Y)</code>).</p>
<p>فمثلًا، يمكن تقييد وحدة عند فتحها بـ</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">M</span> = <span class="hljs-keyword">struct</span> <span class="hljs-keyword">let</span> x = <span class="hljs-number">0</span> <span class="hljs-keyword">let</span> hidden = <span class="hljs-number">1</span> <span class="hljs-keyword">end</span>
<span class="hljs-keyword">open</span> (<span class="hljs-type">M</span>:<span class="hljs-keyword">sig</span> <span class="hljs-keyword">val</span> x: <span class="hljs-built_in">int</span> <span class="hljs-keyword">end</span>)
<span class="hljs-keyword">let</span> y = hidden

<span class="hljs-type">Error</span>: <span class="hljs-type">Unbound</span> <span class="hljs-keyword">value</span> hidden
</code></pre>
<p>ومن الاحتمالات الأخرى فتح نتيجة تطبيق موصِّل فورًا</p>
<pre><code class="language-ocaml">  <span class="hljs-keyword">let</span> sort (<span class="hljs-keyword">type</span> x) (x:x <span class="hljs-built_in">list</span>) =
    <span class="hljs-keyword">let</span> <span class="hljs-keyword">open</span> <span class="hljs-type">Set</span>.<span class="hljs-type">Make</span>(<span class="hljs-keyword">struct</span> <span class="hljs-keyword">type</span> t = x <span class="hljs-keyword">let</span> compare=compare <span class="hljs-keyword">end</span>) <span class="hljs-keyword">in</span>
    elements (of_list x)

<span class="hljs-keyword">val</span> sort : <span class="hljs-symbol">&#x27;x</span> <span class="hljs-built_in">list</span> -&gt; <span class="hljs-symbol">&#x27;x</span> <span class="hljs-built_in">list</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وبالذهاب أبعد، يمكن لهذا التركيب إدخال مكوّنات محلية داخل بنية،</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">M</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">let</span> x = <span class="hljs-number">0</span>
  <span class="hljs-keyword">open!</span> <span class="hljs-keyword">struct</span>
    <span class="hljs-keyword">let</span> x = <span class="hljs-number">0</span>
    <span class="hljs-keyword">let</span> y = <span class="hljs-number">1</span>
  <span class="hljs-keyword">end</span>
  <span class="hljs-keyword">let</span> w = x + y
<span class="hljs-keyword">end</span>

<span class="hljs-keyword">module</span> <span class="hljs-type">M</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">val</span> x : <span class="hljs-built_in">int</span> <span class="hljs-keyword">val</span> w : <span class="hljs-built_in">int</span> <span class="hljs-keyword">end</span>
</code></pre>
<p>وثمّة قيد مهم هو أن الأنواع التي يدخلها <code>open</code> <code>struct</code> ... <code>end</code> لا يمكن أن تظهر في توقيع البنية الحاوية، إلا إذا كانت معرَّفة بوصفها مساوية لنوع غير محلي. لذلك:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">M</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">open</span> <span class="hljs-keyword">struct</span> <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> t = <span class="hljs-symbol">&#x27;a</span> option = <span class="hljs-type">None</span> | <span class="hljs-type">Some</span> <span class="hljs-keyword">of</span> <span class="hljs-symbol">&#x27;a</span> <span class="hljs-keyword">end</span>
  <span class="hljs-keyword">let</span> x : <span class="hljs-built_in">int</span> t = <span class="hljs-type">Some</span> <span class="hljs-number">1</span>
<span class="hljs-keyword">end</span>

<span class="hljs-keyword">module</span> <span class="hljs-type">M</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">val</span> x : <span class="hljs-built_in">int</span> option <span class="hljs-keyword">end</span>
</code></pre>
<p>مقبول، لكن:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">M</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">open</span> <span class="hljs-keyword">struct</span> <span class="hljs-keyword">type</span> t = <span class="hljs-type">A</span> <span class="hljs-keyword">end</span>
  <span class="hljs-keyword">let</span> x = <span class="hljs-type">A</span>
<span class="hljs-keyword">end</span>

<span class="hljs-type">Error</span>: <span class="hljs-type">The</span> <span class="hljs-keyword">type</span> t introduced by this <span class="hljs-keyword">open</span> appears <span class="hljs-keyword">in</span> the signature.
  <span class="hljs-type">The</span> <span class="hljs-keyword">value</span> x has no valid <span class="hljs-keyword">type</span> <span class="hljs-keyword">if</span> t is hidden.
</code></pre>
<p>غير مقبول، لأن <code>x</code> لا يمكن أن يُعطى نوعًا آخر غير <code>t</code>، وهو نوع موجود محليًا فقط. ومع ذلك، سيكون ما سبق مقبولًا لو كان <code>x</code> هو نفسه محليًا:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">M</span>: <span class="hljs-keyword">sig</span> <span class="hljs-keyword">end</span> = <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">open</span> <span class="hljs-keyword">struct</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-type">A</span>
  <span class="hljs-keyword">end</span>
  …
  <span class="hljs-keyword">open</span> <span class="hljs-keyword">struct</span> <span class="hljs-keyword">let</span> x = <span class="hljs-type">A</span> <span class="hljs-keyword">end</span>
  …
<span class="hljs-keyword">end</span>

<span class="hljs-keyword">module</span> <span class="hljs-type">M</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">end</span>
</code></pre>
<p>داخل التوقيعات، تُحصر عبارات الفتح الموسّعة في مسارات الوحدات الموسّعة،</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">module</span> <span class="hljs-type">F</span>: <span class="hljs-keyword">sig</span> <span class="hljs-keyword">end</span> -&gt; <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> t <span class="hljs-keyword">end</span>
  <span class="hljs-keyword">module</span> <span class="hljs-type">X</span>: <span class="hljs-keyword">sig</span> <span class="hljs-keyword">end</span>
  <span class="hljs-keyword">open</span> <span class="hljs-type">F</span>(<span class="hljs-type">X</span>)
  <span class="hljs-keyword">val</span> f: t
<span class="hljs-keyword">end</span>

<span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">S</span> =
  <span class="hljs-keyword">sig</span>
    <span class="hljs-keyword">module</span> <span class="hljs-type">F</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">end</span> -&gt; <span class="hljs-keyword">sig</span> <span class="hljs-keyword">type</span> t <span class="hljs-keyword">end</span>
    <span class="hljs-keyword">module</span> <span class="hljs-type">X</span> : <span class="hljs-keyword">sig</span> <span class="hljs-keyword">end</span>
    <span class="hljs-keyword">val</span> f : <span class="hljs-type">F</span>(<span class="hljs-type">X</span>).t
  <span class="hljs-keyword">end</span>
</code></pre>
<p>وليس في</p>
<pre><code class="language-text">  open struct type t = int end
</code></pre>
<p>وفي تلك الحالات، يمكن استعمال الإحلالات المحلية (انظر 12.7.2) بدلًا منها.</p>
<p>احذر من أن هذا الامتداد غير متاح داخل تعريفات الأصناف:</p>
<pre><code class="language-text">class c =
  let open Set.Make(Int) in
  ...
</code></pre>
<h2 id="1223-binding-operators-معاملات-الربط"><bdi>12.23 Binding operators </bdi>(معاملات الربط)</h2>
<p>(أُدخلت في 4.08.0)</p>
<pre><code class="language-text">let-operator::= ∣ let (core-operator-char ∣ &lt;) { dot-operator-char } and-operator::= ∣ and (core-operator-char ∣ &lt;) { dot-operator-char } operator-name ::= ... ∣ let-operator ∣ and-operator letop-binding ::= pattern = expr ∣ value-name expr::= ... ∣ let-operator letop-binding { and-operator letop-binding } in expr
</code></pre>
<p>توفّر معاملات الربط سكرًا نحويًا يعرّض دوال المكتبة بصيغة (أو بصيغة متغيّرة) من التركيب المألوف للكلمات المحجوزة القياسية. و«معاملات الربط» المدعومة حاليًا هي <code>let&lt;op&gt;</code> و<code>and&lt;op&gt;</code>، حيث <code>&lt;op&gt;</code> رمز معامل، مثل <code>and+$</code>.</p>
<p>أُدخلت معاملات الربط لتوفير تركيب ملائم للعمل مع المونادات والموصِّلات التطبيقية؛ ومن أجلها نقترح اصطلاحات تستعمل المعاملين <code>*</code> و<code>+</code> على الترتيب. ويمكن استعمالها لأغراض أخرى، لكن ينبغي أن يبقى في الذهن أن كل ترميز جديد غير مألوف يجعل البرامج أصعب فهمًا لغير الخبراء. ونتوقّع أن تُطوَّر اصطلاحات جديدة مع الوقت على عائلات أخرى من المعاملات.</p>
<h3 id="12231-examples-أمثلة"><bdi>12.23.1 Examples </bdi>(أمثلة)</h3>
<p>يمكن للمستخدمين تعريف <em>معاملات let</em>:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> ( <span class="hljs-keyword">let</span>* ) o f =
  <span class="hljs-keyword">match</span> o <span class="hljs-keyword">with</span>
  | <span class="hljs-type">None</span> -&gt; <span class="hljs-type">None</span>
  | <span class="hljs-type">Some</span> x -&gt; f x

<span class="hljs-keyword">let</span> return x = <span class="hljs-type">Some</span> x

<span class="hljs-keyword">val</span> ( <span class="hljs-keyword">let</span>* ) : <span class="hljs-symbol">&#x27;a</span> option -&gt; (<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span> option) -&gt; <span class="hljs-symbol">&#x27;b</span> option = &lt;<span class="hljs-keyword">fun</span>&gt;
<span class="hljs-keyword">val</span> return : <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> option = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>ثم تطبيقها بهذا التركيب الملائم:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> find_and_sum tbl k1 k2 =
  <span class="hljs-keyword">let</span>* x1 = <span class="hljs-type">Hashtbl</span>.find_opt tbl k1 <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">let</span>* x2 = <span class="hljs-type">Hashtbl</span>.find_opt tbl k2 <span class="hljs-keyword">in</span>
    return (x1 + x2)

<span class="hljs-keyword">val</span> find_and_sum : (<span class="hljs-symbol">&#x27;a</span>, <span class="hljs-built_in">int</span>) <span class="hljs-type">Hashtbl</span>.t -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-built_in">int</span> option = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وهو مكافئ لهذه الصيغة الموسّعة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> find_and_sum tbl k1 k2 =
  ( <span class="hljs-keyword">let</span>* ) (<span class="hljs-type">Hashtbl</span>.find_opt tbl k1)
    (<span class="hljs-keyword">fun</span> x1 -&gt;
       ( <span class="hljs-keyword">let</span>* ) (<span class="hljs-type">Hashtbl</span>.find_opt tbl k2)
         (<span class="hljs-keyword">fun</span> x2 -&gt; return (x1 + x2)))

<span class="hljs-keyword">val</span> find_and_sum : (<span class="hljs-symbol">&#x27;a</span>, <span class="hljs-built_in">int</span>) <span class="hljs-type">Hashtbl</span>.t -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-built_in">int</span> option = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>ويمكن للمستخدمين أيضًا تعريف <em>معاملات and</em>:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">ZipSeq</span> = <span class="hljs-keyword">struct</span>

  <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> t = <span class="hljs-symbol">&#x27;a</span> <span class="hljs-type">Seq</span>.t

  <span class="hljs-keyword">open</span> <span class="hljs-type">Seq</span>

  <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> return x =
    <span class="hljs-keyword">fun</span> <span class="hljs-literal">()</span> -&gt; <span class="hljs-type">Cons</span>(x, return x)

  <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> prod a b =
    <span class="hljs-keyword">fun</span> <span class="hljs-literal">()</span> -&gt;
      <span class="hljs-keyword">match</span> a <span class="hljs-literal">()</span>, b <span class="hljs-literal">()</span> <span class="hljs-keyword">with</span>
      | <span class="hljs-type">Nil</span>, _ | _, <span class="hljs-type">Nil</span> -&gt; <span class="hljs-type">Nil</span>
      | <span class="hljs-type">Cons</span>(x, a), <span class="hljs-type">Cons</span>(y, b) -&gt; <span class="hljs-type">Cons</span>((x, y), prod a b)

  <span class="hljs-keyword">let</span> ( <span class="hljs-keyword">let</span>+ ) f s = map s f
  <span class="hljs-keyword">let</span> ( <span class="hljs-keyword">and</span>+ ) a b = prod a b

<span class="hljs-keyword">end</span>

<span class="hljs-keyword">module</span> <span class="hljs-type">ZipSeq</span> :
  <span class="hljs-keyword">sig</span>
    <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> t = <span class="hljs-symbol">&#x27;a</span> <span class="hljs-type">Seq</span>.t
    <span class="hljs-keyword">val</span> return : <span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-type">Seq</span>.t
    <span class="hljs-keyword">val</span> prod : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-symbol">&#x27;b</span> <span class="hljs-type">Seq</span>.t -&gt; (<span class="hljs-symbol">&#x27;a</span> * <span class="hljs-symbol">&#x27;b</span>) <span class="hljs-type">Seq</span>.t
    <span class="hljs-keyword">val</span> ( <span class="hljs-keyword">let</span>+ ) : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-type">Seq</span>.t -&gt; (<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span>) -&gt; <span class="hljs-symbol">&#x27;b</span> <span class="hljs-type">Seq</span>.t
    <span class="hljs-keyword">val</span> ( <span class="hljs-keyword">and</span>+ ) : <span class="hljs-symbol">&#x27;a</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-symbol">&#x27;b</span> <span class="hljs-type">Seq</span>.t -&gt; (<span class="hljs-symbol">&#x27;a</span> * <span class="hljs-symbol">&#x27;b</span>) <span class="hljs-type">Seq</span>.t
  <span class="hljs-keyword">end</span>
</code></pre>
<p>لدعم التركيب:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">open</span> <span class="hljs-type">ZipSeq</span>
<span class="hljs-keyword">let</span> sum3 z1 z2 z3 =
  <span class="hljs-keyword">let</span>+ x1 = z1
  <span class="hljs-keyword">and</span>+ x2 = z2
  <span class="hljs-keyword">and</span>+ x3 = z3 <span class="hljs-keyword">in</span>
    x1 + x2 + x3

<span class="hljs-keyword">val</span> sum3 : <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وهو مكافئ لهذه الصيغة الموسّعة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">open</span> <span class="hljs-type">ZipSeq</span>
<span class="hljs-keyword">let</span> sum3 z1 z2 z3 =
  ( <span class="hljs-keyword">let</span>+ ) (( <span class="hljs-keyword">and</span>+ ) (( <span class="hljs-keyword">and</span>+ ) z1 z2) z3)
    (<span class="hljs-keyword">fun</span> ((x1, x2), x3) -&gt; x1 + x2 + x3)

<span class="hljs-keyword">val</span> sum3 : <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<h3 id="12232-conventions-الاصطلاحات"><bdi>12.23.2 Conventions </bdi>(الاصطلاحات)</h3>
<p>ينبغي أن يوفّر الموصِّل التطبيقي وحدةً تنفّذ الواجهة التالية:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">Applicative_syntax</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> t
  <span class="hljs-keyword">val</span> ( <span class="hljs-keyword">let</span>+ ) : <span class="hljs-symbol">&#x27;a</span> t -&gt; (<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span>) -&gt; <span class="hljs-symbol">&#x27;b</span> t
  <span class="hljs-keyword">val</span> ( <span class="hljs-keyword">and</span>+ ): <span class="hljs-symbol">&#x27;a</span> t -&gt; <span class="hljs-symbol">&#x27;b</span> t -&gt; (<span class="hljs-symbol">&#x27;a</span> * <span class="hljs-symbol">&#x27;b</span>) t
<span class="hljs-keyword">end</span>
</code></pre>
<p>حيث يُربط <code>(let+)</code> بعملية <code>map</code> ويُربط <code>(and+)</code> بعملية الجداء المونويدي.</p>
<p>وينبغي أن يوفّر الموناد وحدةً تنفّذ الواجهة التالية:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-keyword">type</span> <span class="hljs-type">Monad_syntax</span> = <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">include</span> <span class="hljs-type">Applicative_syntax</span>
  <span class="hljs-keyword">val</span> ( <span class="hljs-keyword">let</span>* ) : <span class="hljs-symbol">&#x27;a</span> t -&gt; (<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-symbol">&#x27;b</span> t) -&gt; <span class="hljs-symbol">&#x27;b</span> t
  <span class="hljs-keyword">val</span> ( <span class="hljs-keyword">and</span>* ): <span class="hljs-symbol">&#x27;a</span> t -&gt; <span class="hljs-symbol">&#x27;b</span> t -&gt; (<span class="hljs-symbol">&#x27;a</span> * <span class="hljs-symbol">&#x27;b</span>) t
<span class="hljs-keyword">end</span>
</code></pre>
<p>حيث يُربط <code>(let*)</code> بعملية <code>bind</code>، ويُربط <code>(and*)</code> أيضًا بعملية الجداء المونويدي.</p>
<h3 id="12233-general-desugaring-rules-قواعد-إزالة-السكر-العامة"><bdi>12.23.3 General desugaring rules </bdi>(قواعد إزالة السكر العامة)</h3>
<p>الصيغة</p>
<pre><code class="language-text">let&lt;op0&gt;
  x1 = e1
and&lt;op1&gt;
  x2 = e2
and&lt;op2&gt;
  x3 = e3
in e
</code></pre>
<p>تُزال منها الحلوى فتصير</p>
<pre><code class="language-text">( let&lt;op0&gt; )
  (( and&lt;op2&gt; )
    (( and&lt;op1&gt; )
      e1
      e2)
    e3)
  (fun ((x1, x2), x3) -&gt; e)
</code></pre>
<p>وهذا يعمل بطبيعة الحال مع أيّ عدد من معاملات <code>and</code> المتداخلة. ويمكن التعبير عن القاعدة العامة بتكرار خطوات التبسيط التالية:</p>
<ul>
<li>يمكن إزالة سكر أول معامل <code>and</code> بتحويله إلى تطبيق دالة</li>
</ul>
<p><code>let&lt;op0&gt; x1 = e1 and&lt;op1&gt; x2 = e2 and... in e</code></p>
<p><code>let&lt;op0&gt; (x1, x2) = ( and&lt;op1&gt; ) e1 e2 and... in e</code></p>
<ul>
<li>وبعد تبسيط جميع معاملات <code>and</code> وإزالة سكرها، يمكن إزالة سكر معامل <code>let</code> بتحويله إلى تطبيق</li>
</ul>
<p><code>let&lt;op&gt; x1 = e1 in e</code></p>
<p><code>( let&lt;op&gt; ) e1 (fun x1 -&gt; e)</code></p>
<p>لاحظ أن القواعد النحوية تسمح بمزج رموز معاملات مختلفة في الربط نفسه (<code>&lt;op0&gt;</code> و<code>&lt;op1&gt;</code> و<code>&lt;op2&gt;</code> قد تكون متمايزة)، لكننا نوصي بشدّة بواجهات برمجية تستعمل فيها معاملات let ومعاملات and المتعاونة الرمز نفسه.</p>
<h3 id="12234-short-notation-for-variable-bindings-let-punning-الترميز-المختصر-لربط-المتغيرات"><bdi>12.23.4 Short notation for variable bindings (let-punning) </bdi>(الترميز المختصر لربط المتغيّرات)</h3>
<p>(أُدخل في 4.13.0)</p>
<p>عندما يكون التعبير المرتبط متغيّرًا، قد يكون من الملائم استعمال الترميز المختصر <code>let+ x in ...</code>، الذي يتمدد إلى <code>let+ x = x in ...</code>. وهذا الترميز، المعروف أيضًا باسم let-punning، يسمح بكتابة الدالة <code>sum3</code> أعلاه على نحو أوجز:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">open</span> <span class="hljs-type">ZipSeq</span>
<span class="hljs-keyword">let</span> sum3 z1 z2 z3 =
  <span class="hljs-keyword">let</span>+ z1 <span class="hljs-keyword">and</span>+ z2 <span class="hljs-keyword">and</span>+ z3 <span class="hljs-keyword">in</span>
  z1 + z2 + z3

<span class="hljs-keyword">val</span> sum3 : <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t -&gt; <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>ويدعم هذا الترميز أيضًا في عقد الامتداد، فيتمدد <code>let%foo x in ...</code> إلى <code>let%foo x = x in ...</code>. غير أنه، تفاديًا للالتباس، لا يُدعم هذا الترميز في روابط <code>let</code> العادية.</p>
<h2 id="1224-effect-handlers-معالجات-الآثار"><bdi>12.24 Effect handlers </bdi>(معالجات الآثار)</h2>
<p>(أُدخلت في 5.0، وأُدخل الدعم النحوي للمعالجات العميقة في 5.3)</p>
<pre><code class="language-text">pattern::= ... ∣ effect pattern, value-name
</code></pre>
<p>معالجات الآثار آلية للبرمجة المعيارية بآثار يعرّفها المستخدم. وتتيح للمبرمجين وصف <em>حسابات</em> <em>تنفّذ</em> <em>عمليات</em> ذات أثر، يوصف معناها <em>بمعالجات</em> تحيط بتلك الحسابات. ومعالجات الآثار تعميم لمعالجات الاستثناءات، وتمكّن من التعبير عن آليات تحكّم في التدفّق غير محلية — كالاستثناءات القابلة للاستئناف والخيوط الخفيفة والبرامج المتناوبة والمولّدات والإدخال/الإخراج غير المتزامن — تعبيرًا قابلًا للتركيب. وسنرى في هذا الدرس كيف يمكن بناء بعض هذه الآليات باستعمال معالجات الآثار.</p>
<h3 id="12241-basics-الأساسيات"><bdi>12.24.1 Basics </bdi>(الأساسيات)</h3>
<p>لفهم الأساسيات، لنعرّف أثرًا (أي عملية) يأخذ وسيطًا صحيحًا ويعيد نتيجة صحيحة. ونسمّي هذا الأثر <code>Xchg</code>.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">open</span> <span class="hljs-type">Effect</span>
<span class="hljs-keyword">open</span> <span class="hljs-type">Effect</span>.<span class="hljs-type">Deep</span>

<span class="hljs-keyword">type</span> _ <span class="hljs-type">Effect</span>.t += <span class="hljs-type">Xchg</span>: <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">int</span> t
<span class="hljs-keyword">let</span> comp1 <span class="hljs-literal">()</span> = perform (<span class="hljs-type">Xchg</span> <span class="hljs-number">0</span>) + perform (<span class="hljs-type">Xchg</span> <span class="hljs-number">1</span>)
</code></pre>
<p>نصرّح بأثر التبادل <code>Xchg</code> بتمديد النوع المتغيّر القابل للتمديد المعرَّف مسبقًا <code>Effect.t</code> ببانٍ جديد هو <code>Xchg: int -&gt; int t</code>. ويمكن قراءة التصريح حدسيًا كما يلي: «يأخذ الأثر <code>Xchg</code> وسيطًا صحيحًا، وعند تنفيذ هذا الأثر يعيد عددًا صحيحًا». والحساب <code>comp1</code> ينفّذ الأثر مرتين باستعمال البدائية <code>perform</code> ويعيد مجموعهما.</p>
<p>يمكننا معالجة الأثر <code>Xchg</code> بتنفيذ معالج يعيد دومًا خَلَف القيمة المعروضة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">try</span> comp1 <span class="hljs-literal">()</span> <span class="hljs-keyword">with</span>
| effect (<span class="hljs-type">Xchg</span> n), k -&gt; continue k (n+<span class="hljs-number">1</span>)

- : <span class="hljs-built_in">int</span> = <span class="hljs-number">3</span>
</code></pre>
<p>نُشغّل الحساب <code>comp1 ()</code> تحت معالج أثار يعالج الأثر <code>Xchg</code> باستمرار مربوط بـ <code>k</code>. وهنا <code>effect</code> كلمة محجوزة تدلّ على أن النمط <code>Xchg n</code> يطابق آثارًا لا استثناءات. وكما ذُكر آنفًا، فمعالجات الآثار تعميم لمعالجات الاستثناءات: فكما في معالجات الاستثناءات، عندما ينفّذ الحساب الأثر <code>Xchg</code> يقفز التحكّم إلى المعالج المقابل، وتُمرَّر الآثار غير المعالجة إلى المعالج الخارجي. غير أن المعالج يُزوَّد، خلافًا لمعالجات الاستثناءات، بالاستمرار المحدَّد <code>k</code> أيضًا، وهو يمثّل الحساب المعلَّق بين موضع <code>perform</code> وهذا المعالج.</p>
<p>ويستعمل المعالج البدائية <code>continue</code> لاستئناف الحساب المعلَّق بخَلَف القيمة المعروضة. ففي هذا المثال، ينفّذ الحساب <code>comp1</code> الأثرين <code>Xchg 0</code> و<code>Xchg 1</code> ويتلقّى القيمتين <code>1</code> و<code>2</code> من المعالج على الترتيب، ولذلك يُقيَّم التعبير كله إلى <code>3</code>.</p>
<p>ونستعمل في هذا المثال النسخة <em>العميقة</em> من معالجات الآثار، لا النسخة <em>السطحية</em>. فالمعالج العميق يراقب حسابًا حتى ينتهي (سواء انتهى انتهاءً عاديًا أو باستثناء)، ويعالج جميع الآثار التي ينفّذها الحساب (على التوالي). أما المعالج السطحي فيراقب حسابًا حتى ينتهي أو حتى ينفّذ أثرًا واحدًا، ولا يعالج إلا هذا الأثر الواحد. وفي الحالات التي تصلح فيها المعالجات العميقة، يُفضَّل استعمالها عادةً. وسيُناقش مثال يستعمل المعالجات السطحية لاحقًا في 12.24.6.</p>
<h3 id="12242-concurrency-التزامن"><bdi>12.24.2 Concurrency </bdi>(التزامن)</h3>
<p>تنبع قوّة معالجات الآثار التعبيرية من الاستمرار المحدَّد. فبينما استأنف المثال السابق الحساب فورًا، يمكن استئناف الحساب لاحقًا وتشغيل حساب آخر في الأثناء. فلنوسّع المثال السابق وننفّذ تزامنًا بتمرير الرسائل بين حسابين متزامنين باستعمال الأثر <code>Xchg</code>. ونسمّي هذين الحسابين المتزامنين <em>مهمّتين</em>.</p>
<p>تكون المهمة إما في حالة معلَّقة وإما مكتملة. ونمثّل حالة المهمة كما يلي:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> status =
  <span class="hljs-type">Complete</span> <span class="hljs-keyword">of</span> <span class="hljs-symbol">&#x27;a</span>
| <span class="hljs-type">Suspended</span> <span class="hljs-keyword">of</span> {msg: <span class="hljs-built_in">int</span>; cont: (<span class="hljs-built_in">int</span>, <span class="hljs-symbol">&#x27;a</span> status) continuation}
</code></pre>
<p>تكون المهمة إما مكتملة، بنتيجة من النوع <code>'a</code>، وإما معلَّقة برسالة <code>msg</code> تُرسل واستمرار <code>cont</code>. والنوع <code>(int,'a status) continuation</code> يقول إن الحساب المحدَّد المعلَّق ينتظر قيمة من النوع <code>int</code> للاستئناف، ويعيد قيمة من النوع <code>'a status</code> عند استئنافه.</p>
<p>بعد ذلك نعرّف دالة <code>step</code> تنفّذ خطوة واحدة من الحساب حتى يكتمل أو يُعلَّق:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> step (f : <span class="hljs-built_in">unit</span> -&gt; <span class="hljs-symbol">&#x27;a</span>) <span class="hljs-literal">()</span> : <span class="hljs-symbol">&#x27;a</span> status =
  <span class="hljs-keyword">match</span> f <span class="hljs-literal">()</span> <span class="hljs-keyword">with</span>
  | v -&gt; <span class="hljs-type">Complete</span> v
  | effect (<span class="hljs-type">Xchg</span> msg), cont -&gt; <span class="hljs-type">Suspended</span> {msg; cont}
</code></pre>
<p>وسيط الدالة <code>step</code>، أي <code>f</code>، حساب يمكنه تنفيذ الأثر <code>Xchg</code> ويعيد نتيجة من النوع <code>'a</code>. والدالة <code>step</code> نفسها تعيد قيمة من النوع <code>'a status</code>. وكما يدعم OCaml أنماط الاستثناءات في تعبير <code>match ... with</code> (11.6)، يدعم أيضًا أنماط <code>effect</code>. وهنا نطابق نتيجة تشغيل الحساب <code>f</code>: فإن عاد الحساب بقيمة <code>v</code> أعدنا <code>Complete v</code>، وإن نفّذ الأثر <code>Xchg msg</code> بالاستمرار <code>cont</code> أعدنا <code>Suspended {msg;cont}</code>. وفي هذه الحالة لا يستدعي المعالج الاستمرار <code>cont</code> فورًا، بل يخزّنه في بنية بيانات لاستعماله لاحقًا.</p>
<p>ولأن الدالة <code>step</code> تعالج الأثر <code>Xchg</code>، فإن <code>step f</code> حساب لا ينفّذ الأثر <code>Xchg</code>، وإن كان قد ينفّذ آثارًا أخرى. وفضلًا عن ذلك، ولأننا نستعمل معالجات عميقة، فإن الاستمرار <code>cont</code> المخزَّن في الحالة لا ينفّذ الأثر <code>Xchg</code>.</p>
<p>يمكننا الآن كتابة مجدول بسيط يشغّل مهمتين حتى الاكتمال:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> run_both a b =
  <span class="hljs-keyword">match</span> a <span class="hljs-literal">()</span>, b <span class="hljs-literal">()</span> <span class="hljs-keyword">with</span>
  | <span class="hljs-type">Complete</span> va, <span class="hljs-type">Complete</span> vb -&gt; (va, vb)
  | <span class="hljs-type">Suspended</span> {msg = m1; cont = k1},
    <span class="hljs-type">Suspended</span> {msg = m2; cont = k2} -&gt;
      run_both (<span class="hljs-keyword">fun</span> <span class="hljs-literal">()</span> -&gt; continue k1 m2)
               (<span class="hljs-keyword">fun</span> <span class="hljs-literal">()</span> -&gt; continue k2 m1)
  | _ -&gt; failwith <span class="hljs-string">&quot;Improper synchronization&quot;</span>
</code></pre>
<p>قد تصل كلتا المهمتين إلى الاكتمال، وقد تعرض كلتاهما تبادل رسالة. وفي الحالة الأخيرة يتلقّى كل حساب القيمة التي يعرضها الحساب الآخر. أما الحالة التي يعرض فيها حساب تبادلًا بينما ينتهي الحساب الآخر فتُعدّ خطأً من المبرمج، وتدفع المعالج إلى رفع استثناء.</p>
<p>يمكننا الآن تعريف حساب ثانٍ يتبادل رسالتين أيضًا:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> comp2 <span class="hljs-literal">()</span> = perform (<span class="hljs-type">Xchg</span> <span class="hljs-number">21</span>) * perform (<span class="hljs-type">Xchg</span> <span class="hljs-number">21</span>)
</code></pre>
<p>وأخيرًا يمكننا تشغيل الحسابين معًا:</p>
<pre><code class="language-ocaml">run_both (step comp1) (step comp2)

- : <span class="hljs-built_in">int</span> * <span class="hljs-built_in">int</span> = (<span class="hljs-number">42</span>, <span class="hljs-number">0</span>)
</code></pre>
<p>يعرض الحساب <code>comp1</code> القيمتين <code>0</code> و<code>1</code> ويتلقّى في المقابل القيمتين <code>21</code> و<code>21</code>، فيجمعهما منتجًا <code>42</code>. ويعرض الحساب <code>comp2</code> القيمتين <code>21</code> و<code>21</code> ويتلقّى في المقابل القيمتين <code>0</code> و<code>1</code>، فيضربهما منتجًا <code>0</code>. والتواصل بين الحسابين مبرمَج بكامله داخل <code>run_both</code>. فتعريفا <code>comp1</code> و<code>comp2</code> وحدهما لا يعطيان الأثر <code>Xchg</code> أيّ معنى.</p>
<h3 id="12243-user-level-threads-الخيوط-على-مستوى-المستخدم"><bdi>12.24.3 User-level threads </bdi>(الخيوط على مستوى المستخدم)</h3>
<p>لنوسّع المثال السابق إلى عدد اعتباطي من المهام. فكثير من اللغات، مثل GHC Haskell وGo، توفّر الخيوط على مستوى المستخدم بوصفها ميزة أولية منفَّذة في نظام التشغيل. وبمعالجات الآثار، يمكن تنفيذ الخيوط على مستوى المستخدم ومجدولاتها في OCaml نفسه. وأنظمة الخيوط على مستوى المستخدم توفّر عادةً بدائية <code>fork</code> لتوليد مهمة متزامنة جديدة، وبدائية <code>yield</code> للتخلّي عن التحكّم لمهمة أخرى. وبالمقابل سنصرّح بأثرين كما يلي:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> _ <span class="hljs-type">Effect</span>.t += <span class="hljs-type">Fork</span> : (<span class="hljs-built_in">unit</span> -&gt; <span class="hljs-built_in">unit</span>) -&gt; <span class="hljs-built_in">unit</span> t
                 | <span class="hljs-type">Yield</span> : <span class="hljs-built_in">unit</span> t
</code></pre>
<p>يأخذ الأثر <code>Fork</code> دالة مؤجّلة (thunk، أي حساب معلَّق ممثَّل بدالة من النوع <code>unit -&gt; unit</code>) ويعيد وحدةً إلى المنفّذ. أما الأثر <code>Yield</code> فبلا وسائط، ويعيد وحدةً عند تنفيذه. ولنفترض أن مهمة تنفّذ الأثر <code>Xchg</code> يمكن أن تتطابق مع أيّ مهمة أخرى تعرض تبادل قيمة.</p>
<p>كما سنعرّف دوال مساعدة تنفّذ هذه الآثار ببساطة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> fork f = perform (<span class="hljs-type">Fork</span> f)
<span class="hljs-keyword">let</span> yield <span class="hljs-literal">()</span> = perform <span class="hljs-type">Yield</span>
<span class="hljs-keyword">let</span> xchg v = perform (<span class="hljs-type">Xchg</span> v)
</code></pre>
<p>وتعرّف دالة <code>run</code> العليا المجدول:</p>
<pre><code class="language-ocaml"><span class="hljs-comment">(* A concurrent round-robin scheduler *)</span>
<span class="hljs-keyword">let</span> run (main : <span class="hljs-built_in">unit</span> -&gt; <span class="hljs-built_in">unit</span>) : <span class="hljs-built_in">unit</span> =
  <span class="hljs-keyword">let</span> exchanger : (<span class="hljs-built_in">int</span> * (<span class="hljs-built_in">int</span>, <span class="hljs-built_in">unit</span>) continuation) option <span class="hljs-built_in">ref</span> =
    <span class="hljs-built_in">ref</span> <span class="hljs-type">None</span> <span class="hljs-comment">(* waiting exchanger *)</span>
  <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">let</span> run_q = <span class="hljs-type">Queue</span>.create <span class="hljs-literal">()</span> <span class="hljs-keyword">in</span> <span class="hljs-comment">(* scheduler queue *)</span>
  <span class="hljs-keyword">let</span> enqueue k v =
    <span class="hljs-keyword">let</span> task <span class="hljs-literal">()</span> = continue k v <span class="hljs-keyword">in</span>
    <span class="hljs-type">Queue</span>.push task run_q
  <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">let</span> dequeue <span class="hljs-literal">()</span> =
    <span class="hljs-keyword">if</span> <span class="hljs-type">Queue</span>.is_empty run_q <span class="hljs-keyword">then</span> <span class="hljs-literal">()</span> <span class="hljs-comment">(* done *)</span>
    <span class="hljs-keyword">else</span> <span class="hljs-keyword">begin</span>
      <span class="hljs-keyword">let</span> task = <span class="hljs-type">Queue</span>.pop run_q <span class="hljs-keyword">in</span>
      task <span class="hljs-literal">()</span>
    <span class="hljs-keyword">end</span>
  <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> spawn (f : <span class="hljs-built_in">unit</span> -&gt; <span class="hljs-built_in">unit</span>) : <span class="hljs-built_in">unit</span> =
    <span class="hljs-keyword">match</span> f <span class="hljs-literal">()</span> <span class="hljs-keyword">with</span>
    | <span class="hljs-literal">()</span> -&gt; dequeue <span class="hljs-literal">()</span>
    | <span class="hljs-keyword">exception</span> e -&gt;
        print_endline (<span class="hljs-type">Printexc</span>.to_string e);
        dequeue <span class="hljs-literal">()</span>
    | effect <span class="hljs-type">Yield</span>, k -&gt; enqueue k <span class="hljs-literal">()</span>; dequeue <span class="hljs-literal">()</span>
    | effect (<span class="hljs-type">Fork</span> f), k -&gt; enqueue k <span class="hljs-literal">()</span>; spawn f
    | effect (<span class="hljs-type">Xchg</span> n), k -&gt;
        <span class="hljs-keyword">begin</span> <span class="hljs-keyword">match</span> !exchanger <span class="hljs-keyword">with</span>
        | <span class="hljs-type">Some</span> (n&#x27;, k&#x27;) -&gt; exchanger := <span class="hljs-type">None</span>; enqueue k&#x27; n; continue k n&#x27;
        | <span class="hljs-type">None</span> -&gt; exchanger := <span class="hljs-type">Some</span> (n, k); dequeue <span class="hljs-literal">()</span>
        <span class="hljs-keyword">end</span>
  <span class="hljs-keyword">in</span>
  spawn main
</code></pre>
<p>نستعمل طابورًا قابلًا للتغيير <code>run_q</code> لحمل طابور المجدول. ويتيح الطابور (FIFO) جدولة المهام بالتناوب الدوري في المجدول. وتُدخل <code>enqueue</code> المهام في الطابور، وتستخرج <code>dequeue</code> المهام منه وتشغّلها. وتحمل الخانة المرجعية <code>exchanger</code> مهمةً (معلَّقة) تعرض تبادل قيمة؛ ويكون في أيّ لحظة إما صفر مهمة معلَّقة معروضة للتبادل وإما مهمة واحدة.</p>
<p>والدالة <code>spawn</code> هي التي تقوم بالعمل الشاق: فهي تشغّل الحساب المعطى <code>f</code> داخل معالج أثار. فإن عاد <code>f</code> بقيمة الوحدة، أخرجنا المهمة التالية من طابور المجدول وشغّلناها. وإن رفع الحساب <code>f</code> أيّ استثناء، طبعنا الاستثناء إلى الخرج القياسي وشغّلنا المهمة التالية من المجدول.</p>
<p>وقد ينفّذ الحساب <code>f</code> آثارًا أيضًا. فإن نفّذ الأثر <code>Yield</code>، عُلِّقت المهمة الحالية (وأُدخلت في طابور المهام الجاهزة) وشُغّلت المهمة التالية من طابور المجدول. وإن كان الأثر <code>Fork f</code>، عُلِّقت المهمة الحالية ونُفِّذت المهمة الجديدة <code>f</code> فورًا باستدعاء ذيلي إلى <code>spawn f</code>. ولاحظ أن اختيار تشغيل المهمة الجديدة أولًا اختيار اعتباطي؛ إذ كان يمكننا بدلًا من ذلك إدخال مهمة <code>f</code> في طابور الجاهزين واستئناف <code>k</code> فورًا.</p>
<p>وإن كان الأثر <code>Xchg</code>، فنتحقّق أولًا مما إذا كانت هناك مهمة تنتظر التبادل: فإن وُجدت أدخلنا المهمة المنتظرة في الطابور بالقيمة المعروضة الآن، واستأنفنا المهمة الحالية فورًا بالقيمة المعروضة. وإن لم توجد جعلنا المهمة الحالية هي المتبادِل المنتظر، وشغّلنا المهمة التالية من طابور المجدول.</p>
<p>ويمكننا الآن كتابة برنامج متزامن يستعمل العمليات المعرَّفة حديثًا:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">open</span> <span class="hljs-type">Printf</span>

<span class="hljs-keyword">let</span> _ = run (<span class="hljs-keyword">fun</span> _ -&gt;
  fork (<span class="hljs-keyword">fun</span> _ -&gt;
    printf <span class="hljs-string">&quot;[t1] Sending 0\\n&quot;</span>;
    <span class="hljs-keyword">let</span> v = xchg <span class="hljs-number">0</span> <span class="hljs-keyword">in</span>
    printf <span class="hljs-string">&quot;[t1] received %d\\n&quot;</span> v);
  fork (<span class="hljs-keyword">fun</span> _ -&gt;
    printf <span class="hljs-string">&quot;[t2] Sending 1\\n&quot;</span>;
    <span class="hljs-keyword">let</span> v = xchg <span class="hljs-number">1</span> <span class="hljs-keyword">in</span>
    printf <span class="hljs-string">&quot;[t2] received %d\\n&quot;</span> v))

[t1] <span class="hljs-type">Sending</span> <span class="hljs-number">0</span>
[t2] <span class="hljs-type">Sending</span> <span class="hljs-number">1</span>
[t2] received <span class="hljs-number">0</span>
[t1] received <span class="hljs-number">1</span>
</code></pre>
<p>لاحظ أن رسائل المهمتين متشابكة. ولاحظ أيضًا أن الشذرة أعلاه لا تشير إلى معالجات الآثار وتأتي في النمط المباشر (دون عمليات مونادية). ويوضّح هذا المثال أنه، بمعالجات الآثار، يمكن لشيفرة المستخدم في برنامج متزامن أن تبقى في نمط مباشر بسيط، وأن يُحتوى استعمال معالجات الآثار بكامله داخل تنفيذ مكتبة التزامن.</p>
<h4><bdi>Resuming with an exception </bdi>(الاستئناف باستثناء)</h4>
<p>فضلًا عن استئناف استمرار بقيمة، تسمح معالجات الآثار أيضًا بالاستئناف برفع أثر عند موضع perform. ويُفعل ذلك بمساعدة البدائية <code>discontinue</code>، التي تساعد على ضمان تحرير الموارد في النهاية دومًا، حتى في حضور الآثار.</p>
<p>خذ مثلًا عملية <code>dequeue</code> في المثال السابق، المعادة هنا:</p>
<pre><code class="language-ocaml">…
<span class="hljs-keyword">let</span> dequeue <span class="hljs-literal">()</span> =
  <span class="hljs-keyword">if</span> <span class="hljs-type">Queue</span>.is_empty run_q <span class="hljs-keyword">then</span> <span class="hljs-literal">()</span> <span class="hljs-comment">(* done *)</span>
  <span class="hljs-keyword">else</span> (<span class="hljs-type">Queue</span>.pop run_q) <span class="hljs-literal">()</span>
</code></pre>
<p>إذا كان طابور المجدول فارغًا، عدّت <code>dequeue</code> أن المجدول قد انتهى وعادت إلى المستدعي. غير أنه قد تبقى مهمة تنتظر تبادل قيمة (مخزَّنة في الخانة المرجعية <code>exchanger</code>)، فتبقى محجوبةً إلى الأبد! وإن كانت المهمة المحجوبة تحتفظ بموارد، فهذه الموارد تُسرَّب. خذ مثلًا المهمة التالية:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> leaky_task <span class="hljs-literal">()</span> =
  fork (<span class="hljs-keyword">fun</span> _ -&gt;
    <span class="hljs-keyword">let</span> oc = open_out <span class="hljs-string">&quot;secret.txt&quot;</span> <span class="hljs-keyword">in</span>
    <span class="hljs-type">Fun</span>.protect ~finally:(<span class="hljs-keyword">fun</span> _ -&gt; close_out oc) (<span class="hljs-keyword">fun</span> _ -&gt;
      output_value oc (xchg <span class="hljs-number">0</span>)))
</code></pre>
<p>تكتب المهمة الرسالة المتلقّاة إلى الملف <code>secret.txt</code>، وتستعمل <code>Fun.protect</code> لضمان إغلاق قناة الخرج <code>oc</code> في حالتي العودة العادية والعودة الاستثنائية. لكن هذا غير كافٍ للأسف: فإن لم يتطابق أثر التبادل <code>xchg 0</code> مع أثر تبادل ينفّذه خيط آخر، بقيت هذه المهمة محجوبة إلى الأبد، وبالتالي لا تُغلق قناة الخرج <code>oc</code> أبدًا.</p>
<p>ولتفادي هذه المشكلة، يجب الالتزام بقاعدة بسيطة: <em><strong>يجب أن يُستأنف كل استمرار أو يُوقَف في النهاية</strong></em>. وهنا نستعمل <code>discontinue</code> لضمان ألا تبقى المهمة المحجوبة محجوبةً إلى الأبد؛ فبإيقاف هذه المهمة نجبرها على الانتهاء (باستثناء):</p>
<pre><code>exception

Improper_synchronization

let

dequeue () =

if

Queue.is_empty run_q

then

begin

match

!exchanger

with

| None -&gt; ()

(* done *)

| Some (n, k) -&gt; exchanger := None; discontinue k Improper_synchronization

end

else

(Queue.pop run_q) ()
</code></pre>
<p>عندما يكون طابور المجدول فارغًا وتوجد مهمة متبادِلة محجوبة، توقف دالة <code>dequeue</code> الخيط المحجوب باستثناء <code>Improper_synchronization</code>. ويُرفع هذا الاستثناء عند استدعاء <code>xchg</code> المحجوب، فيُشغَّل كتلة <code>finally</code> وتُغلق قناة الخرج <code>oc</code>. ومن وجهة نظر المستخدم، يبدو الأمر وكأن الاستدعاء <code>xchg 0</code> يرفع الاستثناء <code>Improper_synchronization</code>.</p>
<h3 id="12244-control-inversion-قلب-التحكم"><bdi>12.24.4 Control inversion </bdi>(قلب التحكّم)</h3>
<p>في المرور على بنية بيانات، ثمّة طريقتان أساسيتان بحسب ما إذا كان المنتج أم المستهلك هو الذي يملك التحكّم في المرور. فمثلًا في <code>List.iter f l</code>، يملك المنتج <code>List.iter</code> التحكّم ويدفع العناصر إلى المستهلك <code>f</code> الذي يعالجها. أما وحدة <code>Seq</code> فتوفّر آلية شبيهة بالقوائم المؤجَّلة، حيث يتحكّم المستهلك في المرور: فمثلًا تعيد <code>Seq.forever Random.bool</code> متتالية لا نهائية من البتات العشوائية، يُنتَج كل بت فيها (عند الطلب) حين يستعلم عنه المستهلك.</p>
<p>ومن الطبيعي أن يكون كتابة المنتجات مثل <code>List.iter</code> أسهل في النمط الأول، بينما النمط الثاني أفضل من ناحية سهولة الاستعمال للمستهلك، لأن التحكّم أمر مفضَّل وأكثر طبيعية. ولكي ننال أفضل ما في العالمين، نرغب في كتابة منتج في النمط الأول وتحويله تلقائيًا إلى النمط الثاني. وهذا التحويل يمكن كتابته <em>مرة واحدة وللأبد</em> بوصفه دالة مكتبة، بفضل معالجات الآثار. ولنسمّ هذه الدالة <code>invert</code>. وسننظر أولًا في كيفية استعمال الدالة <code>invert</code> قبل النظر في تفاصيل تنفيذها. ونوع هذه الدالة معطى فيما يلي:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">val</span> invert : iter:((<span class="hljs-symbol">&#x27;a</span> -&gt; <span class="hljs-built_in">unit</span>) -&gt; <span class="hljs-built_in">unit</span>) -&gt; <span class="hljs-symbol">&#x27;a</span> <span class="hljs-type">Seq</span>.t
</code></pre>
<p>تأخذ الدالة <code>invert</code> دالة <code>iter</code> (منتجًا يدفع العناصر إلى المستهلك) وتعيد متتالية (يملك المستهلك التحكّم فيها). فمثلًا،</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> lst_iter = <span class="hljs-type">Fun</span>.flip <span class="hljs-type">List</span>.iter [<span class="hljs-number">1</span>;<span class="hljs-number">2</span>;<span class="hljs-number">3</span>]

<span class="hljs-keyword">val</span> lst_iter : (<span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">unit</span>) -&gt; <span class="hljs-built_in">unit</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>دالة <code>iter</code> من النوع <code>(int -&gt; unit) -&gt; unit</code>، والتعبير <code>lst_iter f</code> يدفع العناصر 1 و2 و3 إلى المستهلك <code>f</code>. فمثلًا،</p>
<pre><code class="language-ocaml">lst_iter (<span class="hljs-keyword">fun</span> i -&gt; <span class="hljs-type">Printf</span>.printf <span class="hljs-string">&quot;%d\\n&quot;</span> i)

<span class="hljs-number">1</span>
<span class="hljs-number">2</span>
<span class="hljs-number">3</span>
- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>
</code></pre>
<p>ويعيد التعبير <code>invert lst_iter</code> متتالية تتيح للمستهلك المرور على القائمة عند الطلب. فمثلًا،</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> s = invert ~iter:lst_iter
<span class="hljs-keyword">let</span> next = <span class="hljs-type">Seq</span>.to_dispenser s;;

<span class="hljs-keyword">val</span> s : <span class="hljs-built_in">int</span> <span class="hljs-type">Seq</span>.t = &lt;<span class="hljs-keyword">fun</span>&gt;
<span class="hljs-keyword">val</span> next : <span class="hljs-built_in">unit</span> -&gt; <span class="hljs-built_in">int</span> option = &lt;<span class="hljs-keyword">fun</span>&gt;

next<span class="hljs-literal">()</span>;;

- : <span class="hljs-built_in">int</span> option = <span class="hljs-type">Some</span> <span class="hljs-number">1</span>

next<span class="hljs-literal">()</span>;;

- : <span class="hljs-built_in">int</span> option = <span class="hljs-type">Some</span> <span class="hljs-number">2</span>

next<span class="hljs-literal">()</span>;;

- : <span class="hljs-built_in">int</span> option = <span class="hljs-type">Some</span> <span class="hljs-number">3</span>

next<span class="hljs-literal">()</span>;;

- : <span class="hljs-built_in">int</span> option = <span class="hljs-type">None</span>
</code></pre>
<p>ويمكننا استعمال الدالة <code>invert</code> نفسها مع أيّ دالة <code>iter</code>. فمثلًا،</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> s = invert ~iter:(<span class="hljs-type">Fun</span>.flip <span class="hljs-type">String</span>.iter <span class="hljs-string">&quot;OCaml&quot;</span>)
<span class="hljs-keyword">let</span> next = <span class="hljs-type">Seq</span>.to_dispenser s;;

<span class="hljs-keyword">val</span> s : <span class="hljs-built_in">char</span> <span class="hljs-type">Seq</span>.t = &lt;<span class="hljs-keyword">fun</span>&gt;
<span class="hljs-keyword">val</span> next : <span class="hljs-built_in">unit</span> -&gt; <span class="hljs-built_in">char</span> option = &lt;<span class="hljs-keyword">fun</span>&gt;

next<span class="hljs-literal">()</span>;;

- : <span class="hljs-built_in">char</span> option = <span class="hljs-type">Some</span> <span class="hljs-string">&#x27;O&#x27;</span>

next<span class="hljs-literal">()</span>;;

- : <span class="hljs-built_in">char</span> option = <span class="hljs-type">Some</span> <span class="hljs-string">&#x27;C&#x27;</span>

next<span class="hljs-literal">()</span>;;

- : <span class="hljs-built_in">char</span> option = <span class="hljs-type">Some</span> <span class="hljs-string">&#x27;a&#x27;</span>

next<span class="hljs-literal">()</span>;;

- : <span class="hljs-built_in">char</span> option = <span class="hljs-type">Some</span> <span class="hljs-string">&#x27;m&#x27;</span>

next<span class="hljs-literal">()</span>;;

- : <span class="hljs-built_in">char</span> option = <span class="hljs-type">Some</span> <span class="hljs-string">&#x27;l&#x27;</span>

next<span class="hljs-literal">()</span>;;

- : <span class="hljs-built_in">char</span> option = <span class="hljs-type">None</span>
</code></pre>
<h4><bdi>Implementing control inversion </bdi>(تنفيذ قلب التحكّم)</h4>
<p>تنفيذ الدالة <code>invert</code> معطى فيما يلي:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> invert (<span class="hljs-keyword">type</span> a) ~(iter : (a -&gt; <span class="hljs-built_in">unit</span>) -&gt; <span class="hljs-built_in">unit</span>) : a <span class="hljs-type">Seq</span>.t =
  <span class="hljs-keyword">let</span> <span class="hljs-keyword">module</span> <span class="hljs-type">M</span> = <span class="hljs-keyword">struct</span>
    <span class="hljs-keyword">type</span> _ <span class="hljs-type">Effect</span>.t += <span class="hljs-type">Yield</span> : a -&gt; <span class="hljs-built_in">unit</span> t
  <span class="hljs-keyword">end</span> <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">let</span> yield v = perform (<span class="hljs-type">M</span>.<span class="hljs-type">Yield</span> v) <span class="hljs-keyword">in</span>
  <span class="hljs-keyword">fun</span> <span class="hljs-literal">()</span> -&gt; <span class="hljs-keyword">match</span> iter yield <span class="hljs-keyword">with</span>
  | <span class="hljs-literal">()</span> -&gt; <span class="hljs-type">Seq</span>.<span class="hljs-type">Nil</span>
  | effect <span class="hljs-type">M</span>.<span class="hljs-type">Yield</span> v, k -&gt; <span class="hljs-type">Seq</span>.<span class="hljs-type">Cons</span> (v, continue k)
</code></pre>
<p>تصرّح الدالة <code>invert</code> بأثر <code>Yield</code> يأخذ العنصر المطلوب إنتاجه وسيطًا. ودالة <code>yield</code> تنفّذ الأثر <code>Yield</code>. والتجريد اللامبدي <code>fun () -&gt; ...</code> يؤجّل كل عمل حتى يُطلب العنصر الأول من المتتالية؛ وعندئذٍ يُنفَّذ الحساب <code>iter yield</code> تحت معالج أثار. وفي كل مرة تدفع دالة <code>iter</code> عنصرًا إلى دالة <code>yield</code>، ينقطع الحساب بالأثر <code>Yield</code>، ويُعالَج هذا الأثر بإعادة القيمة <code>Seq.Cons(v,continue k)</code> إلى المستهلك. فيحصل المستهلك على العنصر <code>v</code> وعلى الحساب المعلَّق، الذي ليس في نظر المستهلك إلا ذيل المتتالية.</p>
<p>وعندما يطلب المستهلك العنصر التالي من المتتالية (بتطبيقها على <code>()</code>)، يُستأنف الاستمرار <code>k</code>، فيسمح للحساب <code>iter yield</code> بالتقدّم حتى ينتج عنصرًا آخر أو ينتهي انتهاءً عاديًا. وفي الحالة الأخيرة تُعاد القيمة <code>Seq.Nil</code> إشارةً إلى المستهلك بأن المرور قد انتهى.</p>
<p>ومن المهم ملاحظة أن المتتالية التي تعيدها الدالة <code>invert</code> <em>عابرة</em> (كما تعرّفها وحدة <code>Seq</code>)، أي أنه لا يجوز استعمالها إلا مرة واحدة على الأكثر. وفضلًا عن ذلك، يجب استهلاك المتتالية كاملةً (أي استعمالها مرة واحدة على الأقل) لضمان استعمال الاستمرار المحتجَز استعمالًا خطيًا.</p>
<h3 id="12245-semantics-الدلالة"><bdi>12.24.5 Semantics </bdi>(الدلالة)</h3>
<p>سنرى في هذا القسم دلالة معالجات الآثار بمساعدة أمثلة.</p>
<h4><bdi>Nesting handlers </bdi>(تداخل المعالجات)</h4>
<p>مثل معالجات الاستثناءات، يمكن تداخل معالجات الآثار.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> _ <span class="hljs-type">Effect</span>.t += <span class="hljs-type">E</span> : <span class="hljs-built_in">int</span> t
                 | <span class="hljs-type">F</span> : <span class="hljs-built_in">string</span> t

<span class="hljs-keyword">let</span> foo <span class="hljs-literal">()</span> = perform <span class="hljs-type">F</span>

<span class="hljs-keyword">let</span> bar <span class="hljs-literal">()</span> =
  <span class="hljs-keyword">try</span> foo <span class="hljs-literal">()</span> <span class="hljs-keyword">with</span>
  | effect <span class="hljs-type">E</span>, k -&gt; failwith <span class="hljs-string">&quot;impossible&quot;</span>

<span class="hljs-keyword">let</span> baz <span class="hljs-literal">()</span> =
  <span class="hljs-keyword">try</span> bar <span class="hljs-literal">()</span> <span class="hljs-keyword">with</span>
  | effect <span class="hljs-type">F</span>, k -&gt; continue k <span class="hljs-string">&quot;Hello, world!&quot;</span>
</code></pre>
<p>في هذا المثال ينفّذ الحساب <code>foo</code> الأثر <code>F</code>، ويعالج المعالج الداخلي الأثر <code>E</code> وحده، ويعالج المعالج الخارجي الحرف <code>F</code>. ويعيد استدعاء <code>baz</code> القيمة <code>Hello, world!</code>.</p>
<pre><code class="language-ocaml">baz <span class="hljs-literal">()</span>

- : <span class="hljs-built_in">string</span> = <span class="hljs-string">&quot;Hello, world!&quot;</span>
</code></pre>
<h4><bdi>Fibers </bdi>(الألياف)</h4>
<p>من المفيد معرفة القليل عن تنفيذ معالجات الآثار لتقدير خيارات التصميم وخصائص أدائها. تُنفَّذ معالجات الآثار بمساعدة مقاطع مكدّس متنامية ديناميكيًا يديرها نظام التشغيل، تُسمّى <em>أليافًا</em> (fibers). ومكدّس البرنامج في OCaml قائمة مترابطة من هذه الألياف.</p>
<p>يُخصَّص ليف جديد لتقييم الحساب الذي يحوطه معالج أثار، ويُحرَّر الليف عندما يعود الحساب إلى المستدعي، سواء بالعودة بقيمة أم برفع استثناء.</p>
<p>وعند موضع <code>perform</code> في <code>foo</code> في المثال السابق، يبدو مكدّس البرنامج كما يلي:</p>
<pre><code>+-----+  +-----+  +-----+
|     |  |     |  |     |
| baz |&lt;-| bar |&lt;-| foo |
|     |  |     |  |     |
+-----+  +-----+  +-----+
                          &lt;- stack_pointer
</code></pre>
<p>ويقابل الوصلتان معالجي الآثار في البرنامج. وعندما يُعالَج الأثر <code>F</code> في <code>baz</code>، تبدو حالة البرنامج كما يلي:</p>
<pre><code>+-----+  +-----+  +-----+
|     |  |     |  |     |
| baz |  | bar |&lt;-| foo |&lt;--+
|     |  |     |  |     |   |
+-----+  +-----+  +-----+   |
                          &lt;- stack_pointer
+-----+
|     |
|  k  |
|     |
+-----+
</code></pre>
<p>والاستمرار المحدَّد <code>k</code> كائن على الكومة يشير إلى المقطع من المكدّس المقابل للحساب المعلَّق. ولا يتضمّن احتجاز الاستمرار نسخ إطارات المكدّس. وعند استئناف الاستمرار يُعاد المكدّس إلى حالته السابقة بربط المقطع الذي تشير إليه <code>k</code> بالمكدّس الحالي. ولأن احتجاز الاستمرار واستئنافه لا يتطلّبان نسخ إطارات المكدّس، فإن تعليق التنفيذ بـ <code>perform</code> واستئنافه بـ <code>continue</code> أو <code>discontinue</code> سريعان.</p>
<h4><bdi>Unhandled effects </bdi>(الآثار غير المعالجة)</h4>
<p>خلافًا للغات مثل Eff وKoka، لا توفّر معالجات الآثار في OCaml <em>سلامة الآثار</em>؛ فالمترجم لا يضمن ساكنًا أن جميع الآثار التي ينفّذها البرنامج معالَجة. وإذا لم يكن لأثر معالج مطابق، رُفع استثناء <code>Effect.Unhandled</code> عند موضع <code>perform</code> المقابل. فمثلًا في المثال السابق لا يعالج <code>bar</code> الأثر <code>F</code>، ولذلك سنحصل على استثناء <code>Effect.Unhandled F</code> عند تشغيل <code>bar</code>.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">try</span> bar <span class="hljs-literal">()</span> <span class="hljs-keyword">with</span> <span class="hljs-type">Effect</span>.<span class="hljs-type">Unhandled</span> <span class="hljs-type">F</span> -&gt; <span class="hljs-string">&quot;Saw Effect.Unhandled exception&quot;</span>

- : <span class="hljs-built_in">string</span> = <span class="hljs-string">&quot;Saw Effect.Unhandled exception&quot;</span>
</code></pre>
<h4><bdi>Linear continuations </bdi>(الاستمرارات الخطية)</h4>
<p>كما نوقش سابقًا في 12.24.3، يجب استعمال الاستمرارات المحدَّدة في OCaml استعمالًا خطيًا: <em><strong>يجب استئناف كل استمرار محتجَز بـ <code>continue</code> أو <code>discontinue</code> مرة واحدة بالضبط</strong></em>. ومحاولة استعمال استمرار أكثر من مرة ترفع استثناء <code>Continuation_already_resumed</code>. فمثلًا:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">try</span> perform (<span class="hljs-type">Xchg</span> <span class="hljs-number">0</span>) <span class="hljs-keyword">with</span>
| effect <span class="hljs-type">Xchg</span> n, k -&gt; continue k <span class="hljs-number">21</span> + continue k <span class="hljs-number">21</span>

<span class="hljs-type">Exception</span>: <span class="hljs-type">Stdlib</span>.<span class="hljs-type">Effect</span>.<span class="hljs-type">Continuation_already_resumed</span>.
</code></pre>
<p>الدافع الرئيسي لإضافة معالجات الآثار إلى OCaml هو تمكين البرمجة المتزامنة، والاستمرارات أحادية الاستعمال كافية لجميع احتياجات البرمجة المتزامنة تقريبًا. وهي أيضًا أرخص تنفيذًا بكثير من الاستمرارات متعددة الاستعمال، لأنها لا تتطلّب نسخ إطارات المكدّس. وفضلًا عن ذلك، فقد تتعامل برامج OCaml مع موارد خطية مثل المقابس وواصفات الملفات، وقاعدة الخطية تُخرَق بسهولة إذا سُمح للاستمرارات بالاستئناف أكثر من مرة. وسيكون تنقيح خروق الخطية هذه على الموارد عسيرًا جدًا لغياب الفحوص الساكنة للخطية وللطبيعة غير المحلية للتحكّم في التدفّق. ولذلك لا يدعم OCaml الاستمرارات متعددة الاستعمال.</p>
<p>وبينما تُضمن خاصية «الاستئناف مرة واحدة على الأكثر» للاستمرارات بفحص دينامي، لا يوجد فحص يضمن استئنافها «مرة واحدة على الأقل». ويُترك للمستخدم ضمان استئناف الاستمرارات المحتجَزة مرة واحدة على الأقل؛ فعدم استئنافها يسرّب الذاكرة المخصَّصة للألياف وأيّ موارد قد يحتفظ بها الحساب المعلَّق.</p>
<p>ويمكن للمرء تركيب مُنهٍ (finaliser) على الاستمرار المحتجَز لضمان تحرير الموارد:</p>
<pre><code>exception

Unwind Gc.finalise (

fun

k -&gt;

try

ignore (discontinue k Unwind)

with

_ -&gt; ()) k
</code></pre>
<p>وفي هذه الحالة، إذا صار <code>k</code> غير قابل للوصول، يضمن المنهي فكّ مكدّس الاستمرار بإيقافه باستثناء <code>Unwind</code>، بما يتيح للحساب تحرير موارده. غير أن الكلفة الوقتية للمنهيات أكبر بكثير من كلفة احتجاز استمرار، ولذلك يُوصى بأن يعتني المستخدم باستئناف الاستمرار مرة واحدة بالضبط بدلًا من الاعتماد على المنهي.</p>
<h4><bdi>Limitations </bdi>(القيود)</h4>
<p>آثار OCaml <em>متزامنة</em>: فلا يمكن تنفيذ أثر تنفيذًا غير متزامن من معالج إشارة أو منهٍ أو دالة رد نداء memprof أو إنذار جمع القمامة، والتقاطه من الجزء الرئيسي من الشيفرة؛ بل يؤدي ذلك إلى استثناء <code>Effect.Unhandled</code> (12.24.5).</p>
<p>وبالمثل، فالآثار غير متوافقة مع استعمال ردود النداء من C إلى OCaml (القسم 23.7). فلا يمكن لأثر أن يعبر استدعاءً إلى <code>caml_callback</code>، بل يؤدي ذلك إلى استثناء <code>Effect.Unhandled</code>. وعلى وجه الخصوص، يجب الحرص عند مزج مكتبات تستعمل ردود النداء من C إلى OCaml مع مكتبات تستعمل الآثار.</p>
<h3 id="12246-shallow-handlers-المعالجات-السطحية"><bdi>12.24.6 Shallow handlers </bdi>(المعالجات السطحية)</h3>
<p>استعملت الأمثلة التي رأيناها حتى الآن معالجات <em>عميقة</em>. فالمعالج العميق يعالج جميع الآثار التي ينفّذها الحساب (على التوالي)، وكل استمرار يُحتجَز في معالج عميق يتضمّن المعالج أيضًا؛ وهذا يعني أنه عند استئناف الاستمرار يُعاد تركيب معالج الآثار تلقائيًا، فيعالج الأثر أو الآثار التي قد ينفّذها الحساب في المستقبل.</p>
<p>ويوفّر OCaml أيضًا معالجات <em>سطحية</em>. فمقارنةً بالمعالجات العميقة، لا يعالج المعالج السطحي إلا الأثر الأول الذي ينفّذه الحساب. والاستمرار المحتجَز في معالج سطحي لا يتضمّن المعالج، وهذا يعني أن المعالج لا يكون حاضرًا عند استئناف الاستمرار؛ ولهذا يُتوقّع من المستخدم، عند استئناف الاستمرار، أن يوفّر معالج أثار جديدًا (قد يكون مختلفًا) لمعالجة الأثر التالي الذي قد ينفّذه الحساب.</p>
<p>تسهّل المعالجات السطحية التعبير عن أصناف معيّنة من البرامج. فلننفّذ معالجًا سطحيًا يفرض على حساب متتالية معيّنة من الآثار (بروتوكولًا). ولنفترض في هذا المثال أن الحساب قد ينفّذ الآثار التالية:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> _ <span class="hljs-type">Effect</span>.t += <span class="hljs-type">Send</span> : <span class="hljs-built_in">int</span> -&gt; <span class="hljs-built_in">unit</span> <span class="hljs-type">Effect</span>.t
                 | <span class="hljs-type">Recv</span> : <span class="hljs-built_in">int</span> <span class="hljs-type">Effect</span>.t
</code></pre>
<p>ولنفترض أننا نريد فرض بروتوكول يسمح فقط بمتتالية متناوبة من الأثرين <code>Send</code> و<code>Recv</code> تطابق التعبير النمطي <code>(Send;Recv)*;Send?</code>. وبذلك تكون متتاليات الآثار <code>[]</code> (المتتالية الفارغة) و<code>[Send]</code> و<code>[Send;Recv]</code> و<code>[Send;Recv;Send]</code> وما إلى ذلك مسموحة، أما <code>[Recv]</code> و<code>[Send;Send]</code> و<code>[Send;Recv;Recv]</code> وما إلى ذلك فغير مسموحة. والملاحظة الأساسية هنا أن مجموعة الآثار المعالَجة تتطوّر مع الوقت. ويمكننا فرض هذا البروتوكول على نحو طبيعي جدًا باستعمال معالجات سطحية كما يلي:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">open</span> <span class="hljs-type">Effect</span>.<span class="hljs-type">Shallow</span>

<span class="hljs-keyword">let</span> run (comp: <span class="hljs-built_in">unit</span> -&gt; <span class="hljs-built_in">unit</span>) : <span class="hljs-built_in">unit</span> =
  <span class="hljs-keyword">let</span> <span class="hljs-keyword">rec</span> loop_send : <span class="hljs-keyword">type</span> a. (a,<span class="hljs-built_in">unit</span>) continuation -&gt; a -&gt; <span class="hljs-built_in">unit</span> = <span class="hljs-keyword">fun</span> k v -&gt;
    continue_with k v
      { retc = <span class="hljs-type">Fun</span>.id;
        exnc = raise;
        effc = <span class="hljs-keyword">fun</span> (<span class="hljs-keyword">type</span> b) (eff : b <span class="hljs-type">Effect</span>.t) -&gt;
          <span class="hljs-keyword">match</span> eff <span class="hljs-keyword">with</span>
          | <span class="hljs-type">Send</span> n -&gt; <span class="hljs-type">Some</span> (<span class="hljs-keyword">fun</span> (k: (b,_) continuation) -&gt;
              loop_recv n k <span class="hljs-literal">()</span>)
          | <span class="hljs-type">Recv</span> -&gt; failwith <span class="hljs-string">&quot;protocol violation&quot;</span>
          | _ -&gt; <span class="hljs-type">None</span> }
  <span class="hljs-keyword">and</span> loop_recv : <span class="hljs-keyword">type</span> a. <span class="hljs-built_in">int</span> -&gt; (a,<span class="hljs-built_in">unit</span>) continuation -&gt; a -&gt; <span class="hljs-built_in">unit</span> = <span class="hljs-keyword">fun</span> n k v -&gt;
    continue_with k v
      { retc = <span class="hljs-type">Fun</span>.id;
        exnc = raise;
        effc = <span class="hljs-keyword">fun</span> (<span class="hljs-keyword">type</span> b) (eff : b <span class="hljs-type">Effect</span>.t) -&gt;
          <span class="hljs-keyword">match</span> eff <span class="hljs-keyword">with</span>
          | <span class="hljs-type">Recv</span> -&gt; <span class="hljs-type">Some</span> (<span class="hljs-keyword">fun</span> (k: (b,_) continuation) -&gt;
              loop_send k n)
          | <span class="hljs-type">Send</span> v -&gt; failwith <span class="hljs-string">&quot;protocol violation&quot;</span>
          | _ -&gt; <span class="hljs-type">None</span> }
  <span class="hljs-keyword">in</span>
  loop_send (fiber comp) <span class="hljs-literal">()</span>
</code></pre>
<p>تشغّل الدالة <code>run</code> الحساب <code>comp</code> ضامنةً أنه لا ينفّذ إلا متتالية متناوبة من الأثرين <code>Send</code> و<code>Recv</code>. ويستعمل المعالج السطحي مجموعة بدائيات مختلفة عن المعالج العميق. والبدائية <code>fiber</code> (في السطر الأخير) تأخذ دالة <code>'a -&gt; 'b</code> وتعید <code>('a,'b) Effect.Shallow.continuation</code>.</p>
<p>وخلافًا للمعالجات العميقة، لا يوفّر OCaml دعمًا نحويًا للمعالجات السطحية. والتعبير <code>continue_with k v h</code> يستأنف الاستمرار <code>k</code> بالقيمة <code>v</code> تحت المعالج <code>h</code>. والمعالج هنا سجل بثلاثة حقول: حالة القيمة (<code>retc</code>) والحالة الاستثنائية (<code>exnc</code>) وحالة الأثر (<code>effc</code>).</p>
<p>والدالتان المتعاودتان <code>loop_send</code> و<code>loop_recv</code> تستأنفان الاستمرار المعطى <code>k</code> بالقيمة <code>v</code> تحت معالجين مختلفين. فالدالة <code>loop_send</code> تعالج الأثر <code>Send</code> وتستدعي <code>loop_recv</code> استدعاءً ذيليًا، وإذا نفّذ الحساب الأثر <code>Recv</code> أجهضت <code>loop_send</code> الحساب برفع استثناء. وبالمثل تعالج <code>loop_recv</code> الأثر <code>Recv</code> وتستدعي <code>loop_send</code> استدعاءً ذيليًا، وإذا نفّذ الحساب الأثر <code>Send</code> أجهضت <code>loop_recv</code> الحساب. ولأن الاستمرار المحتجَز في المعالج السطحي لا يتضمّن المعالج، فلا يوجد أبدًا إلا معالج واحد مركَّب في النطاق الدينامي للحساب <code>comp</code>.</p>
<p>لاحظ أنه، خلافًا للمعالجات العميقة ذات الدعم النحوي، لا بدّ من تعليقات أنواع صريحة في المعالج السطحي؛ إذ يجب استعمال نوع مجرّد محلي <code>(type b)</code> في معالج الأثر (<code>effc</code>)، وتعليق نوع صريح على وسيط الأثر <code>eff</code> وعلى الاستمرار <code>k</code> في كل حالة من حالات الأثر. ومن النقاط الجديرة بالملاحظة أيضًا أن حالة الأثر الجامعة <code>| _ -&gt; None</code> ضرورية، ويمكن قراءتها حدسيًا كما يلي: «مرّر الآثار غير المعالجة إلى المعالج الخارجي». وتوفّر وحدة المكتبة القياسية <code>Effect</code> أيضًا نسخة غير نحوية من المعالجات العميقة تحتاج إلى تعليقات مماثلة.</p>
<p>يُنفَّذ الحساب في البداية بالدالة <code>loop_send</code> (انظر السطر الأخير في الشيفرة أعلاه)، بما يضمن أن الأثر الأول الذي يُسمح للحساب بتنفيذه هو الأثر <code>Send</code>. ولاحظ أن الحساب حرّ في تنفيذ آثار أخرى غير <code>Send</code> و<code>Recv</code>، قد يعالجها معالج خارجي.</p>
<p>ونرى أن الدالة <code>run</code> ستسمح بحساب يتبع البروتوكول:</p>
<pre><code class="language-ocaml">run (<span class="hljs-keyword">fun</span> <span class="hljs-literal">()</span> -&gt;
  printf <span class="hljs-string">&quot;Send 42\\n&quot;</span>;
  perform (<span class="hljs-type">Send</span> <span class="hljs-number">42</span>);
  printf <span class="hljs-string">&quot;Recv: %d\\n&quot;</span> (perform <span class="hljs-type">Recv</span>);
  printf <span class="hljs-string">&quot;Send 43\\n&quot;</span>;
  perform (<span class="hljs-type">Send</span> <span class="hljs-number">43</span>);
  printf <span class="hljs-string">&quot;Recv: %d\\n&quot;</span> (perform <span class="hljs-type">Recv</span>))

<span class="hljs-type">Send</span> <span class="hljs-number">42</span>
<span class="hljs-type">Recv</span>: <span class="hljs-number">42</span>
<span class="hljs-type">Send</span> <span class="hljs-number">43</span>
<span class="hljs-type">Recv</span>: <span class="hljs-number">43</span>
- : <span class="hljs-built_in">unit</span> = <span class="hljs-literal">()</span>
</code></pre>
<p>وتجهض الحسابات التي لا تتبعه:</p>
<pre><code class="language-ocaml">run (<span class="hljs-keyword">fun</span> <span class="hljs-literal">()</span> -&gt;
  <span class="hljs-type">Printf</span>.printf <span class="hljs-string">&quot;Send 0\\n&quot;</span>;
  perform (<span class="hljs-type">Send</span> <span class="hljs-number">0</span>);
  <span class="hljs-type">Printf</span>.printf <span class="hljs-string">&quot;Send 1\\n&quot;</span>;
  perform (<span class="hljs-type">Send</span> <span class="hljs-number">1</span>) <span class="hljs-comment">(* protocol violation *)</span>)

<span class="hljs-type">Send</span> <span class="hljs-number">0</span>
<span class="hljs-type">Send</span> <span class="hljs-number">1</span>
<span class="hljs-type">Exception</span>: <span class="hljs-type">Failure</span> <span class="hljs-string">&quot;protocol violation&quot;</span>.
</code></pre>
<p>ويمكننا تنفيذ المثال نفسه بمعالجات عميقة باستعمال خانات مرجعية (وهو سهل لكنه غير مُرضٍ) أو دونها (وهو أصعب)، ونترك ذلك تمرينًا للقارئ.</p>
<h2 id="1225-type-directed-disambiguation-of-array-literals-إزالة-الالتباس-بتوجيه-النوع-في-مكونات-المصفوفات-الحرفية"><bdi>12.25 Type-directed disambiguation of array literals </bdi>(إزالة الالتباس بتوجيه النوع في مكوّنات المصفوفات الحرفية)</h2>
<p>(أُدخلت في OCaml 5.4)</p>
<p>منذ OCaml 5.4، يمكن استعمال تركيب المكوّنات الحرفية للمصفوفات <code>[|</code> <em>e1</em> <code>;</code> <em>e2</em> <code>;</code> ... <code>;</code> <em>eN</em> <code>|]</code> للدلالة على قيم من النوع <code>floatarray</code> أو <code>'a Iarray.t</code> فضلًا عن <code>'a array</code>، في موضعي التعابير والأنماط معًا. ويُستعمل هذا التركيب أيضًا لعرض قيم <code>floatarray</code> وقيم <code>'a Iarray.t</code> في النظام التفاعلي.</p>
<p>ويطابق المترجم النوع المتوقَّع للتعبير أو النمط مع نوع المكوّن الحرفي، على نحو مماثل لإزالة الالتباس بين البواني وحقول السجلات (انظر 1.4.1).</p>
<p>وفي غياب نوع متوقَّع، يُفترض أن المكوّنات الحرفية للمصفوفات من النوع <code>'a array</code>.</p>
<p>وفي الأمثلة التالية تُسند إلى المكوّنات الحرفية للمصفوفات نوع <code>floatarray</code>:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> _ : floatarray = [|<span class="hljs-number">42.</span>|];;

- : floatarray = [|<span class="hljs-number">42.</span>|]

<span class="hljs-keyword">let</span> _ = ([|<span class="hljs-number">42.</span>|] : floatarray);;

- : floatarray = [|<span class="hljs-number">42.</span>|]

<span class="hljs-keyword">let</span> _ = <span class="hljs-type">Float</span>.<span class="hljs-type">Array</span>.length [|<span class="hljs-number">42.</span>|];;

- : <span class="hljs-built_in">int</span> = <span class="hljs-number">1</span>
</code></pre>
<p>ويمكن بناء المصفوفات غير القابلة للتغيير (هنا <code>int Iarray.t</code>) بالطريقة نفسها بالضبط:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> _ : _ <span class="hljs-type">Iarray</span>.t = [|<span class="hljs-number">42</span>|];;

- : <span class="hljs-built_in">int</span> <span class="hljs-type">Iarray</span>.t = [|<span class="hljs-number">42</span>|]

<span class="hljs-keyword">let</span> _ = ([|<span class="hljs-number">42</span>|] : _ <span class="hljs-type">Iarray</span>.t );;

- : <span class="hljs-built_in">int</span> <span class="hljs-type">Iarray</span>.t = [|<span class="hljs-number">42</span>|]

<span class="hljs-keyword">let</span> _ = <span class="hljs-type">Iarray</span>.length [|<span class="hljs-number">42</span>|];;

- : <span class="hljs-built_in">int</span> = <span class="hljs-number">1</span>
</code></pre>
<p>وتُستعمل آلية إزالة الالتباس نفسها للمكوّنات الحرفية للمصفوفات التي تظهر في الأنماط:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> f : floatarray -&gt; _ = <span class="hljs-keyword">function</span>
  | [| <span class="hljs-number">42.</span> |] -&gt; <span class="hljs-string">&quot;It&#x27;s a floatarray containing one element&quot;</span>
  | _ -&gt; <span class="hljs-string">&quot;Also a floatarray&quot;</span>
;;

<span class="hljs-keyword">val</span> f : floatarray -&gt; <span class="hljs-built_in">string</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وفي المثال التالي يُسند إلى <code>x</code> النوع <code>float array</code>:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> x = [|<span class="hljs-number">42.</span>|];;

<span class="hljs-keyword">val</span> x : <span class="hljs-built_in">float</span> <span class="hljs-built_in">array</span> = [|<span class="hljs-number">42.</span>|]
</code></pre>
<p>غير أن ما يلي لا يعمل:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> f a =
  <span class="hljs-keyword">match</span> a <span class="hljs-keyword">with</span>
  | [| _ |] -&gt; <span class="hljs-type">Float</span>.<span class="hljs-type">Array</span>.length a
  | _ -&gt; <span class="hljs-number">42</span>
;;

<span class="hljs-type">Error</span>: <span class="hljs-type">The</span> <span class="hljs-keyword">value</span> a has <span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">array</span> but an expression was expected <span class="hljs-keyword">of</span> <span class="hljs-keyword">type</span>
         <span class="hljs-type">Float</span>.<span class="hljs-type">Array</span>.t = floatarray

<span class="hljs-keyword">let</span> f b (a : floatarray) = <span class="hljs-keyword">if</span> b <span class="hljs-keyword">then</span> [|<span class="hljs-number">42.</span>|] <span class="hljs-keyword">else</span> a
;;

<span class="hljs-type">Error</span>: <span class="hljs-type">The</span> <span class="hljs-keyword">value</span> a has <span class="hljs-keyword">type</span> floatarray but an expression was expected <span class="hljs-keyword">of</span> <span class="hljs-keyword">type</span>
         <span class="hljs-built_in">float</span> <span class="hljs-built_in">array</span>
</code></pre>
<p>فالمعلومة المستفادة من استعمال <code>a</code> بوصفه <code>floatarray</code> لا يمكن نشرها عكسيًا إلى المكوّن الحرفي للمصفوفة. وبوجه عام، لا يمكن نشر معلومة النوع المتوقَّع «عكسيًا».</p>
<p>وفي المثال التالي تنجح إزالة التباس النوع لأن معلومة النوع المستفادة في الفرع <code>then</code> من التعبير الشرطي تُنشر إلى الفرع <code>else</code>، الذي يقع «لاحقًا».</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> f b (a : floatarray) = <span class="hljs-keyword">if</span> b <span class="hljs-keyword">then</span> a <span class="hljs-keyword">else</span> [|<span class="hljs-number">42.</span>|];;

<span class="hljs-keyword">val</span> f : <span class="hljs-built_in">bool</span> -&gt; floatarray -&gt; floatarray = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>وتُطلق في هذه الحالات التنبيه 18 <code>not-principal</code>، إن كان ممكَّنًا.</p>
<h2 id="1226-labeled-tuples-الصفوف-الموسومة"><bdi>12.26 Labeled tuples </bdi>(الصفوف الموسومة)</h2>
<p>(أُدخلت في OCaml 5.4)</p>
<pre><code class="language-text">typexpr::= ... ∣ [label-name:] typexpr { * [label-name:]typexpr }⁺ expr::= ... ∣ [~label-name:] expr { , [~label-name:] expr }⁺ pattern::= ... ∣ [~label-name:] pattern { , [~label-name:] pattern }⁺
</code></pre>
<p>منذ OCaml 5.4، يمكن وسم حقول الصفوف اختياريًا. وهذه الميزة مثنوية مفهوميًا لوسائط الدوال الموسومة، إذ تتيح إعطاء اسم مفيد للقيم المبنية حيث تتيح وسائط الدوال الموسومة إعطاء اسم مفيد للوسائط.</p>
<p>وفي ما يلي مثال دافع نريد فيه حساب قيمتين من قائمة والحرص على عدم الخلط بينهما:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> sum_and_product ints =
  <span class="hljs-keyword">let</span> init = ~sum:<span class="hljs-number">0</span>, ~product:<span class="hljs-number">1</span> <span class="hljs-keyword">in</span>
  <span class="hljs-type">List</span>.fold_left (<span class="hljs-keyword">fun</span> (~sum, ~product) elem -&gt;
    <span class="hljs-keyword">let</span> sum = elem + sum <span class="hljs-keyword">in</span>
    <span class="hljs-keyword">let</span> product = elem * product <span class="hljs-keyword">in</span>
    ~sum, ~product) init ints

<span class="hljs-keyword">val</span> sum_and_product : <span class="hljs-built_in">int</span> <span class="hljs-built_in">list</span> -&gt; sum:<span class="hljs-built_in">int</span> * product:<span class="hljs-built_in">int</span> = &lt;<span class="hljs-keyword">fun</span>&gt;
</code></pre>
<p>يوضّح هذا المثال استعمال الصفوف الموسومة في الأنواع والأنماط. ويمكن اختصارها كعناصر السجلات أو وسائط الدوال.</p>
<p>وفي الأنواع تُكتب وسوم الصفوف على غرار وسوم وسائط الدوال. فمثلًا وسيط الدالة <code>fold_left</code> في المثال السابق له النوع:</p>
<pre><code class="language-text">(sum:int * product:int) -&gt; int -&gt; sum:int * product:int
</code></pre>
<p>ويمكن أن تكون الصفوف الموسومة مفيدة متى أردت استعمال الأسماء لتفسير عناصر صفّ أو إزالة الالتباس بينها، بينما يبدو تصريح سجل جديد ثقيلًا أكثر من اللازم.</p>
<p>ويمكن أن تكون الصفوف موسومة جزئيًا، وقد يكون ذلك مفيدًا حين تشترك بعض عناصر الصفّ في نوع واحد وتحتاج إلى إزالة التباس، بينما لا تحتاج إليها عناصر أخرى. فمثلًا:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> min_max_avg = min:<span class="hljs-built_in">int</span> * max:<span class="hljs-built_in">int</span> * <span class="hljs-built_in">float</span>
</code></pre>
<h4><bdi>Reordering and partial patterns </bdi>(إعادة الترتيب والأنماط الجزئية)</h4>
<p>مثل السجلات، يمكن إعادة ترتيب أنماط الصفوف الموسومة أو جعلها جزئية. ولا يدعم المترجم إعادة الترتيب أو المطابقة الجزئية إلا حين يعرف نوع النمط من سياقه.</p>
<p>فمثلًا يمكننا كتابة:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> lt = ~x:<span class="hljs-number">0</span>, ~y:<span class="hljs-number">42</span>
<span class="hljs-keyword">let</span> twice_y = <span class="hljs-keyword">let</span> ~y, .. = lt <span class="hljs-keyword">in</span> y * <span class="hljs-number">2</span>

<span class="hljs-keyword">val</span> lt : x:<span class="hljs-built_in">int</span> * y:<span class="hljs-built_in">int</span> = (~x:<span class="hljs-number">0</span>, ~y:<span class="hljs-number">42</span>)
<span class="hljs-keyword">val</span> twice_y : <span class="hljs-built_in">int</span> = <span class="hljs-number">84</span>
</code></pre>
<p>وحين لا يُعرف النوع (بالمعنى نفسه الذي نشترط فيه معرفة النوع لإزالة الالتباس بين البواني)، يرفض المترجم النمط الجزئي. فمثلًا هذا البرنامج:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">let</span> get_y t =
  <span class="hljs-keyword">let</span> ~y, .. = t <span class="hljs-keyword">in</span>
  y

<span class="hljs-type">Error</span>: <span class="hljs-type">Could</span> not determine the <span class="hljs-keyword">type</span> <span class="hljs-keyword">of</span> this partial tuple pattern.
</code></pre>
<p>ويمكن إصلاح هذا المثال بإضافة تعليقة نوع إلى وسيط الدالة.</p>
<p>ولا يجوز تكرار الوسوم في صفّ. غير أنه يمكن اعتبار العناصر غير الموسومة كلها تشترك في الوسم الوحيد نفسه. وعند المطابقة على صفّ كهذا يُربط أول عنصر غير موسوم في النمط بأول عنصر غير موسوم في القيمة، وهكذا دواليك. ونتيجةً لذلك، يمكن أيضًا المطابقة الجزئية على صفّ غير موسوم لاسترجاع العناصر الأولى منه.</p>
<h4><bdi>Limitations </bdi>(القيود)</h4>
<p>الأقواس ضرورية لإزالة الالتباس بين أنواع الدوال ذات الوسائط الموسومة وأنواع الدوال ذات وسائط الصفوف الموسومة، حين يكون للعنصر الأول من الصفّ وسم.</p>
<p>وخلافًا للسجلات، لا تُدعم إعادة الترتيب في تعابير الصفوف الموسومة، حتى حين يُعرف النوع. وهذا شبيه بأن تعريف دالة ذات وسائط موسومة يجب أن يربط الوسائط بالترتيب نفسه الذي في النوع.</p>
<p>ولا تدعم الصفوف الموسومة الإسقاط (أي استخراج عنصر من الصفّ بوسمه).</p>
<h4><bdi>Relationship to flexible records </bdi>(العلاقة بالسجلات المرنة)</h4>
<p>الصفوف الموسومة شبيهة في جوهرها بالسجلات المرنة في SML. والفرق الأساسي أن سجلات SML مرتَّبة ترتيبًا قانونيًا بحسب اسم الوسم، أما الصفوف الموسومة فليست كذلك. فمثلًا <code>x:int * y:bool</code> و<code>y:bool * x:int</code> نوعان مختلفان في OCaml، يقابلان ترتيبين مختلفين للحقول في كتلة وقت التشغيل. أما في SML فتُعدّ أنواع السجلات المقابلة متساوية، وتُرتَّب كتلة وقت التشغيل دومًا بحيث يكون الحقل <code>x</code> أولًا.</p>
<h2 id="1227-external-types-الأنواع-الخارجية"><bdi>12.27 External types </bdi>(الأنواع الخارجية)</h2>
<p>(أُدخلت في OCaml 5.5)</p>
<p>تُدخل الأنواع الخارجية أنواعًا من القيم معرَّفة خارج لغة OCaml (فلا يمكن تعريفها كنوع بيانات قياسي أو تكوينها بتركيب بنيات أنواع موجودة)، لأنها تُملأ من واجهة الدوال الأجنبية. فمثلًا يمكن تعريف نوع <code>gmp</code> للأعداد الصحيحة غير المحدودة الطول، المنفَّذ بربط مكتبة <code>Gmp</code> من C، كما يلي:</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">module</span> <span class="hljs-type">Gmp</span> : <span class="hljs-keyword">sig</span>
  <span class="hljs-keyword">type</span> t = <span class="hljs-keyword">external</span> <span class="hljs-string">&quot;gmp&quot;</span>

  <span class="hljs-keyword">val</span> of_int : <span class="hljs-built_in">int</span> -&gt; t
  <span class="hljs-keyword">val</span> add : t -&gt; t -&gt; t
  <span class="hljs-comment">(* ... *)</span>
<span class="hljs-keyword">end</span> = …
</code></pre>
<p>نقول إن <code>Gmp.t</code> نوع خارجي اسمه <code>gmp</code>. والأسماء الخارجية ليست وحيدة، إذ يمكن تعريف نوعين خارجيين (مختلفين) بالاسم نفسه. وبالمقابل، يفرض نظام الأنواع أن يكون نوعان خارجيان باسمين مختلفين نوعين مختلفين.</p>
<p>وقبل توفّر الأنواع الخارجية، كان بإمكان المستخدمين استعمال نوع مجرّد لهذا الغرض، بكتابة <code>type gmp</code> فحسب. لكن ذلك أقل إفادة، لأنه يفرض على مترجم OCaml افتراض أن الأنواع المجرّدة يمكن تعريفها على نحو اعتباطي، وبخاصة أن نوعًا مجرّدًا من وحدة أخرى قد يساوي أيّ نوع.</p>
<h5><bdi>Predefined types </bdi>(الأنواع المعرَّفة مسبقًا)</h5>
<p>يمكن استعمال الأنواع الخارجية بوجه خاص لتعريف الأنواع المدمجة مثل <code>float</code> و<code>string</code> وغيرها.</p>
<pre><code class="language-ocaml"><span class="hljs-keyword">type</span> <span class="hljs-built_in">float</span> = <span class="hljs-keyword">external</span> <span class="hljs-string">&quot;float&quot;</span>
<span class="hljs-keyword">type</span> <span class="hljs-built_in">string</span> = <span class="hljs-keyword">external</span> <span class="hljs-string">&quot;string&quot;</span>
<span class="hljs-keyword">type</span> <span class="hljs-symbol">&#x27;a</span> <span class="hljs-built_in">array</span> = <span class="hljs-keyword">external</span> <span class="hljs-string">&quot;array&quot;</span>
<span class="hljs-keyword">type</span> +<span class="hljs-symbol">&#x27;a</span> iarray = <span class="hljs-keyword">external</span> <span class="hljs-string">&quot;iarray&quot;</span>
<span class="hljs-comment">(* ... *)</span>
</code></pre>
<p>فنحن نعلم مثلًا أن <code>float</code> و<code>string</code> نوعان مختلفان، لأن لهما اسمين مختلفين.</p>
<p>ملاحظة: يفيد ذلك بوجه خاص عند استعمال الأنواع المعرَّفة مسبقًا بوصفها فهارس GADT، إذ يمكن استبعاد بوانٍ غير متوافق. انظر 7.8 لمناقشة فهارس GADT.</p>
<h5><bdi>Variance and injectivity </bdi>(التغاير والحقنية)</h5>
<p>مثل الأنواع المجرّدة، يجب على المستخدمين تحديد تغاير معاملات الأنواع الخارجية، ويُفترض الثبات افتراضيًا. وخلافًا للأنواع المجرّدة، فالأنواع الخارجية حقنية دومًا.</p>
`,o={book:s,chapter:a,chapterTitle:n,slug:e,title:p,headings:l,html:c};export{s as book,a as chapter,n as chapterTitle,o as default,l as headings,c as html,e as slug,p as title};
