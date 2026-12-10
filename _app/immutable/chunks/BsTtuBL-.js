const n="crafting-interpreters",e="classes",o="الأصناف",t="index",s="الأصناف",a=[{depth:2,id:"oop-and-classes-البرمجة-الموجهة-للكائنات-والأصناف",text:"OOP and Classes (البرمجة الموجّهة للكائنات والأصناف)"},{depth:2,id:"class-declarations-إعلانات-الأصناف",text:"Class Declarations (إعلانات الأصناف)"},{depth:2,id:"creating-instances-إنشاء-النسخ",text:"Creating Instances (إنشاء النسخ)"},{depth:2,id:"properties-on-instances-الخصائص-على-النسخ",text:"Properties on Instances (الخصائص على النسخ)"},{depth:3,id:"get-expressions-تعبيرات-get",text:"Get expressions (تعبيرات get)"},{depth:3,id:"set-expressions-تعبيرات-set",text:"Set expressions (تعبيرات set)"},{depth:2,id:"methods-on-classes-الدوال-على-الأصناف",text:"Methods on Classes (الدوال على الأصناف)"},{depth:2,id:"this-الكائن-الحالي",text:"This (الكائن الحالي)"},{depth:3,id:"invalid-uses-of-this-الاستخدامات-غير-الصالحة-لـ-this",text:"Invalid uses of this (الاستخدامات غير الصالحة لـ this)"},{depth:2,id:"constructors-and-initializers-المنشئات-والمهيئات",text:"Constructors and Initializers (المُنشئات والمهيّئات)"},{depth:3,id:"invoking-init-directly-استدعاء-init-مباشرة",text:"Invoking init() directly (استدعاء init() مباشرةً)"},{depth:3,id:"returning-from-init-الإرجاع-من-init",text:"Returning from init() (الإرجاع من init())"},{depth:2,id:"challenges-التحديات",text:"Challenges (التحديات)"},{depth:2,id:"design-note-prototypes-and-power-ملاحظة-تصميم-النماذج-الأولية-والقوة",text:"Design Note: Prototypes and Power (ملاحظة تصميم: النماذج الأوّلية والقوّة)"}],c=`<blockquote>
<p>لا يملك أحد الحق في أن يحبّ شيئًا أو يكرهه إن لم يكتسب معرفةً شاملة بطبيعته.
الحبّ العظيم ينبع من معرفة عظيمة بالشخص أو الشيء المحبّوب، وإن كنت تعرفه قليلًا
فلن تستطيع أن تحبّه إلا قليلًا أو ألا تحبّه إطلاقًا.</p>
<p><cite>ليوناردو دا فينشي</cite></p>
</blockquote>
<p>لقد بلغنا الفصل الحادي عشر، و<strong>interpreter (المفسّر)</strong> الموجود على جهازك يكاد يكون لغة
<strong>scripting (برمجة نصّية)</strong> كاملة. يمكن أن يستفيد من بعض بنى البيانات المدمجة مثل
القوائم والـ<strong>maps (الخرائط)</strong>، ولا بدّ بالطبع أنه يحتاج إلى مكتبة أساسية لعمليات
إدخال/إخراج الملفات ومدخلات المستخدم وغيرها. لكن اللغة نفسها كافية. لدينا لغة
<strong>procedural (إجرائية)</strong> صغيرة من الطراز نفسه الذي تنتمي إليه BASIC وTcl وScheme
(بدون ماكروهات) والإصدارات المبكّرة من Python وLua.</p>
<p>لو كنا في الثمانينيات لوقفنا عند هنا. لكن اليوم تدعم لغةٌ كثيرة شهيرة <strong>object-oriented
programming (البرمجة الموجّهة للكائنات)</strong>. وإضافتها إلى Lox ستمنح
المستخدمين مجموعة أدوات مألوفة لكتابة برامج أكبر. وحتى إن كنتَ شخصياً لا
<span name="hate">تحبّ</span> البرمجة الموجّهة للكائنات، فإن هذا الفصل
<a href="/arabic-cs-library/book/crafting-interpreters/inheritance/index">والفصل التالي</a> سيساعدانك على فهم كيف يصمّم الآخرون أنظمة الكائنات
ويبونها.</p>
<aside name="hate">
<p>لكن إن كنت <em>تكره</em> الأصناف فعلًا، فيمكنك تخطّي الفصلين. فهما معزولان إلى حدٍّ
كبير عن بقية الكتاب. شخصيًا، أجد أن من الأفضل أن تتعلّم المزيد عن الأشياء التي
لا أعجبها. فالشيء يبدو بسيطاً من بعيد، لكن كلما اقتربت ظهرت التفاصيل واكتسبت
منظورًا أكثر دقة.</p>
</aside>
<h2 id="oop-and-classes-البرمجة-الموجهة-للكائنات-والأصناف"><bdi>OOP and Classes </bdi>(البرمجة الموجّهة للكائنات والأصناف)</h2>
<p>هناك ثلاثة مسارات عريضة نحو البرمجة الموجّهة للكائنات: <strong>classes (الأصناف)</strong>، و<a href="http://gameprogrammingpatterns.com/prototype.html"><strong>prototypes (النماذج الأولية)</strong></a>، و<span
name="multimethods"><a href="https://en.wikipedia.org/wiki/Multiple_dispatch"><strong>multimethods (التعدد البسيط)</strong></a></span>. ظهرت الأصناف أولاً
وهي أكثر الأنماط شيوعاً. ومع صعود JavaScript (وبعده وبقدر أقل <a href="https://www.lua.org/pil/13.4.1.html">Lua</a>)، صارت
النماذج الأولية معروفة أكثر مما كانت. سنتحدّث عن تلك لاحقًا. أما في Lox فنحن
نتبع الأسلوب الكلاسيكي.</p>
<aside name="multimethods">
<p>التعدد البسيط هو الأسلوب الأقل احتمالاً لأن تكون على مألوف به. أودّ أن
أتحدّث عنه أكثر — فقد صمّمت <a href="http://magpie-lang.org/">لغة هاوية</a> قائمة عليه مرّة وكانت <em>عبقرية
للغاية</em> — لكن لا يتّسع كتابي إلا لقدر محدود من الصفحات. إن أردت المزيد، فانظر
إلى <a href="https://en.wikipedia.org/wiki/Common_Lisp_Object_System">CLOS</a> (نظام الكائنات في Common Lisp) أو <a href="https://opendylan.org/">Dylan</a> أو <a href="https://julialang.org/">Julia</a> أو
<a href="https://docs.raku.org/language/functions#Multi-dispatch">Raku</a>.</p>
</aside>
<p>بما أنك كتبت معي حوالي ألف سطر من شيفرة Java، فسأفترض أنك لا تحتاج إلى مقدمة
مفصّلة عن التوجيه للكائنات. الهدف الرئيسي هو حزم البيانات مع الشيفرة التي تعمل
عليها. ويقوم المستخدم بذلك بإعلان <strong>class (صنف)</strong> يقوم بـ:</p>
<p><span name="circle"></span></p>
<ol>
<li>
<p>يكشف عن <strong>constructor (مُنشئ)</strong> لإنشاء وتهيئة <strong>instances (نسخ)</strong> جديدة من الصنف</p>
</li>
<li>
<p>يوفّر وسيلة لتخزين الـ<strong>fields (الحقول)</strong> على النسخ والوصول إليها</p>
</li>
<li>
<p>يعرّف مجموعة من الـ<strong>methods (الدوال)</strong> تشترك فيها كل نسخ الصنف، وتعمل على حالة كل
نسخة.</p>
</li>
</ol>
<p>هذا أقل ما يمكن أن يبلغه الأمر. معظم لغات البرمجة الموجّهة للكائنات، وصولاً
إلى Simula، تدعم أيضاً الـ<strong>inheritance (الوراثة)</strong> لإعادة استخدام السلوك عبر الأصناف.
وسنضيف ذلك في <a href="/arabic-cs-library/book/crafting-interpreters/inheritance/index">الفصل التالي</a>. وحتى مع استبعاد ذلك، ما زال أمامنا
الكثير. هذا فصل كبير، ولا يكتمل كل شيء إلا حين تتوفّر لدينا جميع القطع السابقة،
فاستجمع طاقتك.</p>
<aside name="circle">
<img src="/arabic-cs-library/images/crafting-interpreters/classes-1.webp" alt="العلاقات بين الأصناف والدوال والنسخ والمُنشئات والحقول." />
<p>إنّه أشبه بدائرة الحياة، <em>من دون</em> السير Elton John.</p>
</aside>
<h2 id="class-declarations-إعلانات-الأصناف"><bdi>Class Declarations </bdi>(إعلانات الأصناف)</h2>
<p>كما عهدتَ، سنبدأ بالـ<strong>syntax (الصياغة)</strong>. تُدخل جملة <code>class</code> اسمًا جديدًا، فهي إذن
تعيش في قاعدة <code>declaration</code> من <strong>grammar (قواعد اللغة)</strong>.</p>
<pre><code class="language-ebnf"><span class="hljs-attribute">declaration</span>    → classDecl
               | funDecl
               | varDecl
               | statement ;

<span class="hljs-attribute">classDecl</span>      → &quot;class&quot; IDENTIFIER &quot;{&quot; function* &quot;}&quot; ;
</code></pre>
<p>تعتمد قاعدة <code>classDecl</code> الجديدة على قاعدة <code>function</code> التي عرّفناها
<a href="/arabic-cs-library/book/crafting-interpreters/functions/index#%D8%A5%D8%B9%D9%84%D8%A7%D9%86%D8%A7%D8%AA-%D8%A7%D9%84%D8%AF%D9%88%D8%A7%D9%84">سابقًا</a>. ولِتُذكّر ذاكرتك:</p>
<pre><code class="language-ebnf"><span class="hljs-attribute">function</span>       → IDENTIFIER &quot;(&quot; parameters? &quot;)&quot; block ;
<span class="hljs-attribute">parameters</span>     → IDENTIFIER ( &quot;,&quot; IDENTIFIER )* ;
</code></pre>
<p>بلغة إنجليزية صريحة، إعلان الصنف هو الكلمة المفتاحية <code>class</code> يليها اسم الصنف،
ثم جسم بين أقواس معقوفة. وداخل ذلك الجسم توجد قائمة من إعلانات الدوال. وبخلاف
إعلانات الدوال، لا تسبق الدوالَ كلمة مفتاحية <span name="fun"><code>fun</code></span>.
كل دالة هي اسم، وقائمة وسائط، وجسم. وإليك مثالاً:</p>
<aside name="fun">
<p>لا أقصد أن أقول إن الدوال غير ممتعة أو أي شيء من هذا القبيل.</p>
</aside>
<pre><code class="language-lox">class Breakfast {
  cook() {
    print &quot;Eggs a-fryin'!&quot;;
  }

  serve(who) {
    print &quot;Enjoy your breakfast, &quot; + who + &quot;.&quot;;
  }
}
</code></pre>
<p>مثل معظم اللغات المكتوبة النوع ديناميكياً، لا تُدرَج الحقول صراحةً في إعلان
الصنف. النسخ هي أكياس بيانات مرنة، ويمكنك بحرية إضافة حقول إليها كما تشاء
باستخدام شيفرة أمرية عادية.</p>
<p>في مولّد الـ<strong>AST (شجرة التركيب)</strong> لدينا، تأخذ قاعدة <code>classDecl</code> اللغوية <span
name="class-ast">عقدة</span> جملة خاصة بها.</p>
<p>^code class-ast (1 before, 1 after)</p>
<aside name="class-ast">
<p>الشيفرة المولّدة للعقدة الجديدة موجودة في <a href="/arabic-cs-library/book/crafting-interpreters/appendix-ii/index#%D8%AC%D9%85%D9%84%D8%A9-%D8%A7%D9%84%D8%B5%D9%86%D9%81-class">الملحق الثاني</a>.</p>
</aside>
<p>هي تخزّن اسم الصنف ودوالّه داخل جسمها. وتُمثَّل الدوال بصنف <code>Stmt.Function</code>
القائم الذي نستخدمه لعُقد AST في إعلانات الدوال. بذلك نحصل على كل أجزاء الحالة
التي نحتاجها لدالة: الاسم، وقائمة الوسائط، والجسم.</p>
<p>قد يظهر الصنف في أي مكان يُسمح فيه بإعلان مُسمّى، ويُستدعى بالكلمة المفتاحية
<code>class</code> السابقة له.</p>
<p>^code match-class (1 before, 1 after)</p>
<p>وهذا يستدعي:</p>
<p>^code parse-class-declaration</p>
<p>هناك المزيد من اللبّ في هذه الدالة مقارنةً بمعظم دوال التحليل النحوي الأخرى، لكنها
تتبع القواعد اللغوية إجمالاً. لقد استهلكنا الكلمة المفتاحية <code>class</code>، فنبحث تالياً
عن اسم الصنف المتوقّع، ثم عن قوس الفتح المعقوف. وبعد دخولنا إلى الجسم، نواصل
تحليل إعلانات الدوال حتى نصل إلى قوس الإغلاق. كل إعلان دالة يُحلَّل باستدعاء
<code>function()</code>، وهو ما عرّفناه في <a href="/arabic-cs-library/book/crafting-interpreters/functions/index">الفصل الذي عُرّفت فيه الدوال</a>.</p>
<p>وكما نفعل في أي حلقة مفتوحة النهاية في الـ<strong>parser (المحلل النحوي)</strong>، فإننا نتحقّق أيضاً
من بلوغ نهاية الملف. لن يحدث هذا في الشيفرة الصحيحة، لأن الصنف ينبغي أن ينتهي
بقوس إغلاق، لكنه يضمن ألا يعلق المحلل النحوي في حلقة لا نهائية إذا وقع المستخدم
في خطأ نحوي ونسي إنهاء جسم الصنف بشكل صحيح.</p>
<p>نلفّ الاسم وقائمة الدوال في عقدة <code>Stmt.Class</code> وينتهي الأمر. كنا سابقاً ننقفز
مباشرة إلى المفسّر، لكننا نحتاج الآن إلى تمرير العقدة عبر الـ<strong>resolver (المحلّل)</strong>
أولاً.</p>
<p>^code resolver-visit-class</p>
<p>لن نهتم حالياً بحلّ الدوال نفسها، لذا كل ما نحتاج إليه الآن هو إعلان الصنف باسمه.
ليس من الشائع إعلان صنف كمتغيّر محلّي، لكن Lox تسمح بذلك، فنحتاج إلى معالجته
بشكل صحيح.</p>
<p>الآن نفسّر إعلان الصنف.</p>
<p>^code interpreter-visit-class</p>
<p>يبدو هذا مشابهاً لكيفية تنفيذنا لإعلانات الدوال. نعلن اسم الصنف في البيئة
الحالية. ثم نحوّل <em>syntax node (عقدة الصنف النحوية)</em> إلى <code>LoxClass</code>، وهو التمثيل
<em>runtime (الزمني)</em> للصنف. ثم نعود لنخزّن كائن الصنف في المتغيّر الذي أعلنّاه
سابقاً. تسمح عملية ربط المتغيّر على مرحلتين هذه بالإشارة إلى الصنف داخل دوالّه
الخاصة.</p>
<p>سنحسّن ذلك طوال الفصل، لكن المسوّدة الأولى من <code>LoxClass</code> تبدو هكذا:</p>
<p>^code lox-class</p>
<p>حرفياً غلاف حول اسم. لم نخزّن الدوال بعد. ليس مفيداً جداً، لكنه يملك دالة
<code>toString()</code> حتى نستطيع كتابة سكربت تافه واختبار أن كائنات الأصناف تُحلَّل وتُنفَّذ
فعلاً.</p>
<pre><code class="language-lox">class DevonshireCream {
  serveOn() {
    return &quot;Scones&quot;;
  }
}

print DevonshireCream; // Prints &quot;DevonshireCream&quot;.
</code></pre>
<h2 id="creating-instances-إنشاء-النسخ"><bdi>Creating Instances </bdi>(إنشاء النسخ)</h2>
<p>لدينا أصناف، لكنها لا تفعل شيئاً بعد. لا تمتلك Lox دوالاً <strong>static (ساكنة)</strong> يمكنك
استدعاؤها على الصنف نفسه مباشرة، لذا فالنسخ، من دونها، تجعل الأصناف عديمة
الفائدة. وبذلك تكون النسخ هي الخطوة التالية.</p>
<p>بينما تكون بعض الصياغة والدلالات موحّدة إلى حدٍّ كبير عبر لغات البرمجة الموجّهة
للكائنات، فإن الطريقة التي تنشئ بها نسخاً جديدة ليست كذلك. فعن Ruby، تتبّعاً
لـ Smalltalk، تُنشَأ النسخ باستدعاء دالة على كائن الصنف نفسه، وهو نهج
<span name="turtles">رشيق</span> بشكل <strong>recursive (متكرر)</strong>. وبعضها، مثل C++
وJava، لديه الكلمة المفتاحية <code>new</code> المخصّصة لإخراج كائن جديد إلى الوجود. أمّا
Python فتجعلك «تستدعي» الصنف نفسه كأنه دالة. (وJavaScript، الشاذّة المراوغة،
تفعل الأمرين نوعاً ما.)</p>
<aside name="turtles">
<p>في Smalltalk، حتى <em>الأصناف</em> تُنشأ باستدعاء دوال على كائن قائم، عادةً ما يكون
الصنف الأب المرغوب. إنّه نوع من «السلاحف إلى أسفل» على نسق حكاية «السلحفاة
والسلحفاة وأسفل». وفي النهاية يستقر الأمر عند بضع أصناف سحرية مثل Object وMetaclass
يبتلعها نظام التشغيل إلى الوجود <em>من العدم</em>.</p>
</aside>
<p>اخترتُ نهجاً مُختصراً مع Lox. لدينا بالفعل كائنات صنف، ولدينا بالفعل استدعاءات
دوال، لذا سنستخدم تعبيرات الاستدعاء على كائنات الأصناف لإنشاء نسخ جديدة. وكأن
الصنف دالة مصنع تولّد نسخاً من نفسها. هذا يبدو لي أنيقاً، وهو أيضاً يغنّينا عن
الحاجة إلى صياغة مثل <code>new</code>. وبذلك يمكننا تجاوز المقدّمة والانتقال مباشرةً إلى
<strong>runtime (الزمن التشغيل)</strong>.</p>
<p>الآن، إن جرّبتَ هذا:</p>
<pre><code class="language-lox">class Bagel {}
Bagel();
</code></pre>
<p>ستحصل على خطأ زمني. يتحقّق <code>visitCallExpr()</code> ممّا إذا كان الكائن المُستدعى يطبّق
<code>LoxCallable</code> ويبلّغ عن خطأ لأن <code>LoxClass</code> لا يطبّقه. ليس <em>بعد</em>، بمعنى الكلمة.</p>
<p>^code lox-class-callable (2 before, 1 after)</p>
<p>يتطلّب تطبيق تلك الواجهة دالتين.</p>
<p>^code lox-class-call-arity</p>
<p>الدالة اللافتة هي <code>call()</code>. عندما «تستدعي» صنفاً، فإنها تنشئ <code>LoxInstance</code> جديداً
للصنف المُستدعى وتعيده. ودالة <code>arity()</code> هي الطريقة التي يتحقّق بها المفسّر من أنك
مرّرت العدد الصحيح من الـ<strong>arguments (المعاملات)</strong> إلى شيء قابل للاستدعاء. الآن،
سنقول إنك لا تستطيع تمرير أيّ منها. وعندما نصل إلى المُنشئات المعرّفة من
المستخدم، سنعود إلى هذا الموضوع.</p>
<p>يؤدّي بنا هذا إلى <code>LoxInstance</code>، وهو التمثيل الزمني لنسخة من صنف Lox. ومرةً
أخرى، يبدأ تنفيذنا الأول بحجم صغير.</p>
<p>^code lox-instance</p>
<p>مثل <code>LoxClass</code>، هو عظميٌّ إلى حدٍّ كبير، لكننا في بدايتنا فحسب. إن أردتَ
تجربته، فإليك سكربت للتشغيل:</p>
<pre><code class="language-lox">class Bagel {}
var bagel = Bagel();
print bagel; // Prints &quot;Bagel instance&quot;.
</code></pre>
<p>هذا البرنامج لا يفعل الكثير، لكنه بدأ يفعل <em>شيئاً</em>.</p>
<h2 id="properties-on-instances-الخصائص-على-النسخ"><bdi>Properties on Instances </bdi>(الخصائص على النسخ)</h2>
<p>لدينا نسخ، لذا يجدر بنا جعلها مفيدة. نحن عند مفترق طرق. يمكننا إضافة السلوك
أولاً — الدوال — أو أن نبدأ بالحالة — الخصائص. سناخذ بالخيار الثاني، لأنه كما
سنرى، يتشابك الاثنان بطريقة مثيرة للاهتمام، وسيكون فهمهما أسهل إن جعلنا الخصائص
تعمل أولاً.</p>
<p>تتبع Lox كلَّ من JavaScript وPython في طريقة تعاملها مع الحالة. كل نسخة هي
مجموعة مفتوحة من قيم مُسمّاة. بإمكان دوال صنف النسخة الوصول إلى الخصائص
وتعديلها، لكن بإمكان شيفرة <span name="outside">خارجية</span> ذلك أيضاً. ويجري
الوصول إلى الخصائص بصيغة النقطة <code>.</code>.</p>
<aside name="outside">
<p>السماح لشيفرة خارج الصنف بأن تعدّل حقول كائن مباشرةً يخالف عقيدة البرمجة
الموجّهة للكائنات التي تقول إن الصنف <em>encapsulates (يُغلف)</em> الحالة. بعض اللغات
تتّخذ موقفاً أكثر مبدأية. في Smalltalk، تُنال الحقول بـ<strong>identifiers (مُعرِّفات)</strong>
بسيطة — أي متغيّرات لا وجود لها إلا في نطاق داخل دوال الصنف. وتستخدم Ruby الرمز
<code>@</code> متبوعاً باسم للوصول إلى حقل في كائن. تلك الصيغة لا معنى لها إلا داخل دالة،
وهي تصل دائماً إلى الحالة على الكائن الحالي.</p>
<p>أما Lox، أحسناً كان أم أسوأ، فليست متديّة إلى هذا الحدّ في إيمانها بالبرمجة
الموجّهة للكائنات.</p>
</aside>
<pre><code class="language-lox">someObject.someProperty
</code></pre>
<p>تعبير يليه <code>.</code> ومُعرِّف يقرأ الخاصية بذلك الاسم من الكائن الذي يُقيَّم إليه
التعبير. وله النقطة الأولوية نفسها التي للأقواس في تعبير استدعاء دالة، لذلك
ندخلها في القواعد اللغوية باستبدال قاعدة <code>call</code> القائمة بما يلي:</p>
<pre><code class="language-ebnf"><span class="hljs-attribute">call</span>           → primary ( &quot;(&quot; arguments? &quot;)&quot; | &quot;.&quot; IDENTIFIER )* ;
</code></pre>
<p>بعد التعبير الأولي، نسمح بسلسلة من أي مزيج من استدعاءات محاطة بأقواس للوصولات
إلى خصائص بنقطة. «الوصول إلى خاصية» عبارة مُرهِقة، لذا من هذه النقطة فصاعداً
سنسميها <strong>get expressions (تعبيرات get)</strong>.</p>
<h3 id="get-expressions-تعبيرات-get"><bdi>Get expressions </bdi>(تعبيرات get)</h3>
<p>عقدة <span name="get-ast">شجرة التركيب</span> هي:</p>
<p>^code get-ast (1 before, 1 after)</p>
<aside name="get-ast">
<p>الشيفرة المولّدة للعقدة الجديدة موجودة في <a href="/arabic-cs-library/book/crafting-interpreters/appendix-ii/index#%D8%AA%D8%B9%D8%A8%D9%8A%D8%B1-%D8%A7%D9%84%D8%AC%D9%84%D8%A8-get">الملحق الثاني</a>.</p>
</aside>
<p>متبعةً للقواعد اللغوية، تذهب شيفرة التحليل الجديدة إلى دالة <code>call()</code> القائمة
لديّ.</p>
<p>^code parse-property (3 before, 4 after)</p>
<p>حلقة <code>while</code> الخارجية هناك تقابل الـ <code>*</code> في القاعدة اللغوية. نحن نمضي على طول
الرموز نبني سلسلة من الاستدعاءات وعمليات الـ get كلما وجدنا أقواساً ونقاط، هكذا:</p>
<img src="/arabic-cs-library/images/crafting-interpreters/classes-2.webp" alt="تحليل سلسلة من تعبيرات '.' و'()' إلى AST." />
<p>نسخ من عقدة <code>Expr.Get</code> الجديدة تمرّ إلى المحلّل.</p>
<p>^code resolver-visit-get</p>
<p>حسناً، ليس في ذلك كثير. بما أن الخصائص يُنظر إليها <span
name="dispatch">ديناميكياً</span>، فلا جرى حلّها. أثناء جولة الحلّ، نكرّر فقط
إلى التعبير الواقع على يسار النقطة. أما الوصول الفعلي إلى الخاصية فيحدث في
المفسّر.</p>
<aside name="dispatch">
<p>يمكنك حرفياً أن ترى أن إرسال الخصائص في Lox ديناميكي، لأننا لا نعالج اسم الخاصية
أثناء جولة الحلّ الساكنة.</p>
</aside>
<p>^code interpreter-visit-get</p>
<p>أولاً، نقيّم التعبير الذي تُنال خاصيته. في Lox، نسخ الأصناف فقط هي التي لها
خصائص. إذا كان الكائن من نوع آخر مثل عدد، فإن استدعاء getter عليه هو خطأ زمني.</p>
<p>إذا كان الكائن <code>LoxInstance</code>، فإننا نطلب منه البحث عن الخاصية. حان الوقت الآن
لمنح <code>LoxInstance</code> بعض الحالة الفعلية. وستفي <strong>map (خريطة)</strong> بالغرض.</p>
<p>^code lox-instance-fields (1 before, 2 after)</p>
<p>كل مفتاح في الخريطة هو اسم خاصية، والقيمة المقابلة هي قيمة الخاصية. وللبحث عن
خاصية على نسخة:</p>
<p>^code lox-instance-get-property</p>
<aside name="hidden">
<p>إجراء بحث في <strong>hash table (جدول تجزئة)</strong> لكل وصول إلى حقل سريع بما يكفي للعديد من
تطبيقات اللغات، لكنه ليس مثالياً. تستخدم الآلات الافتراضية عالية الأداء للغات مثل
JavaScript تحسينات متطوّرة مثل <a href="http://richardartoul.github.io/jekyll/update/2015/04/26/hidden-/book/crafting-interpreters/classes/index"><strong>hidden classes (الأصناف المخفية)</strong></a> لتجنّب ذلك
العبء.</p>
<p>وبشكل متناقض، فإن كثيراً من التحسينات التي اخترعت لجعل اللغات الديناميكية سريعة
تقوم على الملاحظة بأن معظم الشيفرة — حتى في تلك اللغات — ساكنة إلى حدٍّ كبير من
ناحية الأنواع التي تعمل بها وحقولها.</p>
</aside>
<p>هناك حالة حدّية مثيرة للاهتمام علينا معالجتها: ماذا يحدث إذا لم تكن النسخة
<em>تملك</em> خاصية بذلك الاسم. يمكننا أن نعيد بصمت قيمة وهمية مثل <code>nil</code>، لكن تجربتي مع
لغات مثل JavaScript هي أن هذا السلوك يخفي الأخطاء أكثر ممّا ينفع. بدلاً من ذلك،
سنجعله خطأً زمنياً.</p>
<p>إذن أول ما نفعله هو أن نتحقّق ممّا إذا كانت النسخة تملك فعلاً حقلاً بذلك الاسم.
فقط عندئذٍ نعيده. وإلا فنحن نُطلق خطأً.</p>
<p>لاحظ كيف انتقلتُ من الحديث عن <strong>properties (الخصائص)</strong> إلى <strong>fields (الحقول)</strong>.
هناك فرق دقيق بين الاثنين. الحقول هي قطع حالة مُسمّاة تُخزَّن مباشرةً داخل نسخة.
أما الخصائص فهي، أوه، <em>الأشياء</em> المُسمّاة التي قد يعيدها تعبير get. كل حقل هو
خاصية، لكن كما سنرى <span name="foreshadowing">لاحقاً</span>، ليست كل خاصية
حقلاً.</p>
<aside name="foreshadowing">
<p>أوه، تمهيدٌ للآتي. مخيف!</p>
</aside>
<p>من الناحية النظرية، يمكننا الآن قراءة الخصائص على الكائنات. لكن بما أنه لا توجد
طريقة لتخزين أي حالة فعلياً داخل نسخة، فلا توجد حقول يمكن الوصول إليها. وقبل أن
نختبر القراءة، علينا دعم الكتابة.</p>
<h3 id="set-expressions-تعبيرات-set"><bdi>Set expressions </bdi>(تعبيرات set)</h3>
<p>تستخدم الـ setters الصيغة نفسها للـ getters، إلا أنها تظهر على الجانب الأيسر من
عملية إسناد.</p>
<pre><code class="language-lox">someObject.someProperty = value;
</code></pre>
<p>في عالم القواعد اللغوية، نوسّع قاعدة الإسناد لتسمح بمُعرِّفات منقوطة على الجانب
الأيسر.</p>
<pre><code class="language-ebnf"><span class="hljs-attribute">assignment</span>     → ( call &quot;.&quot; )? IDENTIFIER &quot;=<span class="hljs-string">&quot; assignment
               | logic_or ;
</span></code></pre>
<p>بخلاف الـ getters، لا تتسلسل الـ setters. لكن الإشارة إلى <code>call</code> تسمح بأي تعبير
ذي أولوية عالية قبل النقطة الأخيرة، بما في ذلك أي عدد من <em>getters</em>، كما في:</p>
<img src="/arabic-cs-library/images/crafting-interpreters/classes-3.webp" alt="breakfast.omelette.filling.meat = ham" />
<p>لاحظ هنا أن <em>الجزء الأخير</em> فقط، أي <code>.meat</code>، هو الـ <em>setter</em>. أما جزآ <code>.omelette</code>
و<code>.filling</code> فكلاهما تعبيرا <em>get</em>.</p>
<p>تمامًا كما لدينا عقدتان منفصلتان في AST للوصول إلى المتغيّر وإسناد المتغيّر، نحتاج
إلى <span name="set-ast">عقدة setter ثانية</span> تُكمِل عقدة الـ getter لدينا.</p>
<p>^code set-ast (1 before, 1 after)</p>
<aside name="set-ast">
<p>الشيفرة المولّدة للعقدة الجديدة موجودة في <a href="/arabic-cs-library/book/crafting-interpreters/appendix-ii/index#%D8%AA%D8%B9%D8%A8%D9%8A%D8%B1-%D8%A7%D9%84%D8%B6%D8%A8%D8%B7-set">الملحق الثاني</a>.</p>
</aside>
<p>إن لم تكن تتذكّر، فإن الطريقة التي نتعامل بها مع الإسناد في المحلل النحوي طريفة
إلى حدٍّ ما. لا يمكننا تمييز بسهولة أن سلسلة رموز هي الجانب الأيسر من إسناد حتى
نصل إلى <code>=</code>. والآن بما أن قاعدة الإسناد اللغوية لدينا صار فيها <code>call</code> على
الجانب الأيسر، وهو ما يمكن أن يتمدّد إلى تعبيرات كبيرة الحجم، فقد تكون علامة
<code>=</code> تلك الأخيرة على بُعد رموز كثيرة عن النقطة التي نحتاج عندها إلى معرفة أننا
نحلّل إسنادًا.</p>
<p>بدلاً من ذلك، فالطريقة التي نلجأ إليها هي تحليل الجانب الأيسر كتعبير عادي. ثم،
عندما نصطدم بعلامة المساواة بعده، نأخذ التعبير الذي حلّلناه بالفعل ونحوّله إلى
عقدة شجرة التركيب الصحيحة للإسناد.</p>
<p>نضيف بندًا آخر إلى ذلك التحويل للتعامل مع تحويل تعبير <code>Expr.Get</code> على اليسار إلى
<code>Expr.Set</code> المقابل.</p>
<p>^code assign-set (1 before, 1 after)</p>
<p>هذا كل ما يخصّ تحليل صياغتنا. نحن ندفع تلك العقدة إلى المحلّل.</p>
<p>^code resolver-visit-set</p>
<p>ومرةً أخرى، كما في <code>Expr.Get</code>، تُقيَّم الخاصية نفسها ديناميكياً، فلا شيء لحلّه
هناك. كل ما نحتاج إليه هو التكرار داخل التعبيرين الفرعيين لـ <code>Expr.Set</code>: الكائن
الذي تُضبط خاصيته، والقيمة التي تُضبط إليها.</p>
<p>يؤدّي بنا هذا إلى المفسّر.</p>
<p>^code interpreter-visit-set</p>
<p>نقيّم الكائن الذي تُضبط خاصيته ونتأكّد ممّا إذا كان <code>LoxInstance</code>. إن لم يكن كذلك،
فذلك خطأ زمني. وإلا، فإننا نقيّم القيمة التي تُضبط ونخزّنها على النسخة. وهذا يعتمد
على دالة جديدة في <code>LoxInstance</code>.</p>
<aside name="order">
<p>هذه حالة حدّية دلالية أخرى. هناك ثلاث عمليات متمايزة:</p>
<ol>
<li>
<p>تقييم الكائن.</p>
</li>
<li>
<p>إطلاق خطأ زمني إن لم يكن نسخة من صنف.</p>
</li>
<li>
<p>تقييم القيمة.</p>
</li>
</ol>
<p>قد يكون الترتيب الذي تُنفَّذ به هذه العمليات مرئيًا للمستخدم، وهذا يعني أننا
نحتاج إلى تحديده بعناية والتأكد من أن تنفيذاتنا تفعلها بالترتيب نفسه.</p>
</aside>
<p>^code lox-instance-set-property</p>
<p>لا سحر حقيقي هنا. نحن نضع القيم مباشرةً في خريطة Java حيث تعيش الحقول. وبما أن
Lox تسمح بإنشاء حقول جديدة على النسخ بحرية، فلا حاجة للتحقّق ممّا إذا كان المفتاح
موجودًا بالفعل.</p>
<h2 id="methods-on-classes-الدوال-على-الأصناف"><bdi>Methods on Classes </bdi>(الدوال على الأصناف)</h2>
<p>يمكنك إنشاء نسخ من الأصناف ووضع البيانات فيها، لكن الصنف نفسه لا <em>يفعل</em> شيئاً
فعلياً. النسخ مجرد خرائط وكل النسخ متشابهة إلى حدٍّ ما. ولكي تبدو وكأنها نسخ
<em>من أصناف</em>، نحتاج إلى سلوك — دوال.</p>
<p>المحلل النحوي النافع لدينا يحلّل إعلانات الدوال بالفعل، فلا مشكلة لدينا هناك. ولا
نحتاج أيضاً إلى أي دعم جديد في المحلل لاستدعاءات الدوال. لدينا بالفعل <code>.</code>
(الـ getters) و<code>()</code> (استدعاءات الدوال). «استدعاء الدالة» ليس سوى ربط هذين
بعضهما.</p>
<img src="/arabic-cs-library/images/crafting-interpreters/classes-4.webp" alt="شجرة التركيب لعبارة 'object.method(argument)" />
<p>هذا يطرح سؤالاً مثيراً للاهتمام. ماذا يحدث عند فصل هذين التعبيرين؟ بافتراض أن
<code>method</code> في هذا المثال هي دالة على صنف <code>object</code> وليست حقلاً على النسخة، فما
الذي ينبغي أن تفعله الشيفرة التالية؟</p>
<pre><code class="language-lox">var m = object.method;
m(argument);
</code></pre>
<p>هذا البرنامج «يبحث عن» الدالة ويخزّن النتيجة — أيًّا ما كانت — في متغيّر ثم
يستدعي ذلك الكائن لاحقاً. هل هذا مسموح؟ هل يمكنك معاملة دالة كأنها دالة على
النسخة؟</p>
<p>وماذا عن الاتجاه المعاكس؟</p>
<pre><code class="language-lox">class Box {}

fun notMethod(argument) {
  print &quot;called function with &quot; + argument;
}

var box = Box();
box.function = notMethod;
box.function(&quot;argument&quot;);
</code></pre>
<p>هذا البرنامج ينشئ نسخة ثم يخزّن دالة في حقل عليها. ثم يستدعي تلك الدالة باستخدام
الصيغة نفسها التي تُستخدم في استدعاء الدوال. هل ينجح ذلك؟</p>
<p>الإجابات تختلف بين اللغات. يمكن كتابة رسالة مطوّلة في هذا الموضوع. أما في Lox
فسنقول إن الإجابة عن الاثنين هي نعم، فهو ينجح. ولدينا سببان لتبرير ذلك. بالنسبة
للمثال الثاني — استدعاء دالة مخزّنة في حقل — نريد دعمه لأن الدوال من الدرجة
الأولى مفيدة وتخزينها في الحقول أمر طبيعي تماماً.</p>
<p>أما المثال الأول فأكثر غرابة. أحد الدوافع هو أن المستخدمين يتوقّعون عموماً القدرة
على رفع تعبير فرعي إلى متغيّر محلّي دون تغيير معنى البرنامج. يمكنك أن تأخذ هذا:</p>
<pre><code class="language-lox">breakfast(omelette.filledWith(cheese), sausage);
</code></pre>
<p>وتحوّله إلى هذا:</p>
<pre><code class="language-lox">var eggs = omelette.filledWith(cheese);
breakfast(eggs, sausage);
</code></pre>
<p>وهو يؤدّي الشيء نفسه. وبالمثل، بما أن الـ <code>.</code> و<code>()</code> في استدعاء الدالة <em>هما</em>
تعبيران منفصلان، فيبدو أنه ينبغي أن تتمكّن من رفع جزء <em>البحث</em> إلى متغيّر ثم
استدعائه <span name="callback">لاحقاً</span>. علينا أن نفكّر بعناية فيما هو
<em>الشيء</em> الذي تحصل عليه عند البحث عن دالة، وكيف يتصرّف، حتى في الحالات الغريبة
مثل:</p>
<aside name="callback">
<p>أحد الاستخدامات الحافّز لهذا هو استدعاءات الـ<strong>callbacks (الاسترجاع)</strong>. غالباً ما تريد
تمرير callback جسمه يستدعي مجرّد دالة على كائن ما. والقدرة على البحث عن الدالة
ومرّرها مباشرةً تُوفّر عليك عناء تصريح دالة يدوياً لتغليفها. قارن بين هذا:</p>
<pre><code class="language-lox">fun callback(a, b, c) {
  object.method(a, b, c);
}

takeCallback(callback);
</code></pre>
<p>وهذا:</p>
<pre><code class="language-lox">takeCallback(object.method);
</code></pre>
</aside>
<pre><code class="language-lox">class Person {
  sayName() {
    print this.name;
  }
}

var jane = Person();
jane.name = &quot;Jane&quot;;

var method = jane.sayName;
method(); // ?
</code></pre>
<p>إن أمسكت مقبضاً إلى دالة على نسخة ما واستدعيتها لاحقاً، فهل هي «تتذكّر» النسخة
التي أُخذت منها؟ وهل يبقى <code>this</code> داخل الدالة يشير إلى ذلك الكائن الأصلي؟</p>
<p>إليك مثالًا أكثر تطرّفًا ليُحني عقلك:</p>
<pre><code class="language-lox">class Person {
  sayName() {
    print this.name;
  }
}

var jane = Person();
jane.name = &quot;Jane&quot;;

var bill = Person();
bill.name = &quot;Bill&quot;;

bill.sayName = jane.sayName;
bill.sayName(); // ?
</code></pre>
<p>هل يطبع ذلك السطر الأخير &quot;Bill&quot; لأن تلك هي النسخة التي <em>استدعينا</em> عبرها الدالة، أم
&quot;Jane&quot; لأنها النسخة التي أخذنا الدالة منها أول مرة؟</p>
<p>الشيفرة المكافئة في Lua وJavaScript كانت ستطبع &quot;Bill&quot;. فهاتان اللغتان لا تملكان
فعلاً مفهوم «الدوال». كل شيء هو شيء شبيه بدوال-في-حقول، فلا يبدو أن <code>jane</code>
«تملك» <code>sayName</code> أكثر مما تملكه <code>bill</code>.</p>
<p>لكن Lox تملك صيغة أصناف حقيقية، لذا نعرف أيّ الأشياء القابلة للاستدعاء هي دوال
وأيّها دوال عادية. وبالتالي، مثل Python وC# وغيرها، ستقوم الدوال بـ«ربط»
(bind) <code>this</code> بالنسخة الأصلية عندما تُؤخذ الدالة أول مرة. وتُسمّي Python
<span name="bound">هذه</span> <strong>bound methods (دوالاً مربوطة)</strong>.</p>
<aside name="bound">
<p>أعرف، اسم تخيّلي، أليس كذلك؟</p>
</aside>
<p>في الممارسة، هذا عادةً ما تريده. إن أخذتَ مرجعًا إلى دالة على كائن ما لتستخدمه
لاحقاً كـ callback، فأنت تريد أن تتذكّر النسخة التي كان ينتمي إليها، حتى لو اتّضح
أن ذلك الـ callback مخزّن في حقل على كائن آخر.</p>
<p>حسناً، هذا كثير من الدلالات لتحميلها في رأسك. انسَ الحالات الحدّية قليلاً الآن.
سنعود إليها لاحقاً. الآن، لنجعل استدعاءات الدوال الأساسية تعمل. لقد صرنا نحلّل
إعلانات الدوال داخل جسم الصنف، فالخطوة التالية هي حلّها.</p>
<p>^code resolve-methods (1 before, 1 after)</p>
<aside name="local">
<p>تخزين نوع الدالة في متغيّر محلّي غير مفيد الآن، لكننا سنوسّع هذه الشيفرة بعد
قريب جداً وستصبح أكثر معنى.</p>
</aside>
<p>نتكرّر عبر الدوال في جسم الصنف ونستدعي دالة <code>resolveFunction()</code> التي كتبناها
للتعامل مع إعلانات الدوال بالفعل. الفرق الوحيد أننا نمرّر قيمة جديدة من تعداد
<code>FunctionType</code>.</p>
<p>^code function-type-method (1 before, 1 after)</p>
<p>سيكون لذلك أهمية عندما نحلّ تعبيرات <code>this</code>. الآن، لا تقلق بشأنه. المثير للاهتمام
في المفسّر.</p>
<p>^code interpret-methods (1 before, 1 after)</p>
<p>عندما نفسّر جملة إعلان صنف، نحوّل التمثيل النحوي للصنف — عقدة AST الخاصة به — إلى
تمثيله الزمني. والآن، علينا فعل ذلك للدوال المضمَّنة في الصنف أيضاً. كل إعلان دالة
يُزهر إلى كائن <code>LoxFunction</code>.</p>
<p>نأخذ كلّها ونلفّها في خريطة، بمفاتيح أسماء الدوال. وتُخزَّن هذه في <code>LoxClass</code>.</p>
<p>^code lox-class-methods (1 before, 3 after)</p>
<p>حيثما تخزّن النسخة الحالة، يخزّن الصنف السلوك. لدى <code>LoxInstance</code> خريطة الحقول
الخاصة به، ويحصل <code>LoxClass</code> على خريطة من الدوال. وبرغم أن الدوال مملوكة للصنف،
فلا يزال الوصول إليها يتم عبر نسخ ذلك الصنف.</p>
<p>^code lox-instance-get-method (5 before, 2 after)</p>
<p>عند البحث عن خاصية على نسخة، إن لم <span name="shadow">نجد</span> حقلاً مطابقاً،
فإننا نبحث عن دالة بذلك الاسم على صنف النسخة. فإن وُجدت، نعيدها. هنا هو
الموضع الذي يصبح فيه التمييز بين «الحقل» و«الخاصية» ذا معنى. عند الوصول إلى
خاصية، قد تحصل على حقل — قطعة حالة مخزّنة على النسخة — أو قد تصطدم بدالة معرّفة
على صنف النسخة.</p>
<p>يُنظر إلى الدالة باستخدام هذا:</p>
<aside name="shadow">
<p>البحث عن حقل أولاً يعني أن الحقول تحجب الدوال، وهي نقطة دلالية دقيقة لكن مهمة.</p>
</aside>
<p>^code lox-class-find-method</p>
<p>يمكنك على الأرجح تخمين أن هذه الدالة ستصبح أكثر إثارة للاهتمام لاحقاً. الآن، يكفي
بحث بسيط في خريطة على جدول دوال الصنف لنبدأ. جرّبها:</p>
<p><span name="crunch"></span></p>
<pre><code class="language-lox">class Bacon {
  eat() {
    print &quot;Crunch crunch crunch!&quot;;
  }
}

Bacon().eat(); // Prints &quot;Crunch crunch crunch!&quot;.
</code></pre>
<aside name="crunch">
<p>نعتذر إن كنت تفضّل لحم الخنزير المطاطي على المقرمش. لا تتردّد في تعديل السكربت حسب
ذوقك.</p>
</aside>
<h2 id="this-الكائن-الحالي"><bdi>This </bdi>(الكائن الحالي)</h2>
<p>يسرّنا أن نعرّف السلوك والحالة معًا على الكائنات، لكنهما لم يرتبطا بعد. داخل
الدالة، لا سبيل لدينا للوصول إلى حقول الكائن «الحالي» — النسخة التي استُدعيت
عليها الدالة — ولا يمكننا استدعاء دوال أخرى على الكائن نفسه.</p>
<p>للوصول إلى تلك النسخة، تحتاج إلى <span name="i">اسم</span>. تستخدم Smalltalk
وRuby وSwift كلمة &quot;self&quot;. وتستخدم Simula وC++ وJava وغيرها كلمة &quot;this&quot;. أما Python
فتستخدم &quot;self&quot; بالاتفاق، لكنك تقنياً تستطيع أن تسمّيها ما شئت.</p>
<aside name="i">
<p>كان اختيار &quot;I&quot; خياراً رائعاً، لكن استخدام &quot;i&quot; لمتغيّرات الحلقات يسبق البرمجة
الموجّهة للكائنات ويعود إلى Fortran. نحن ضحايا للاختيارات العرضية لأسلافنا.</p>
</aside>
<p>بالنسبة إلى Lox، بما أننا نتبع عموماً أسلوب Java، فسنذهب مع &quot;this&quot;. داخل جسم
الدالة، يُقيَّم تعبير <code>this</code> إلى النسخة التي استُدعيت عليها الدالة. أو، على نحو أدق،
بما أن الدوال يتم الوصول إليها ثم استدعاؤها كخطوتين، فسيشير إلى الكائن الذي تم
<em>الوصول</em> إلى الدالة منه.</p>
<p>هذا يجعل مهمتنا أصعب. تأمّل:</p>
<pre><code class="language-lox">class Egotist {
  speak() {
    print this;
  }
}

var method = Egotist().speak;
method();
</code></pre>
<p>في السطر قبل الأخير، نأخذ مرجعًا إلى دالة <code>speak()</code> من نسخة من الصنف. يعيد ذلك
دالة، وهذه الدالة تحتاج إلى أن تتذكّر النسخة التي أُخذت منها بحيث تستطيع <em>لاحقاً</em>،
في السطر الأخير، أن تجدها عند استدعاء الدالة.</p>
<p>نحتاج إلى التقاط <code>this</code> عند النقطة التي يتم عندها الوصول إلى الدالة وإرفاقه
بالدالة بطريقة ما بحيث يبقى باقياً طالما احتجنا إليه. هم... طريقة لتخزين بيانات
إضافية تبقى معلّقة بدالة، أليس كذلك؟ أليس هذا يشبه كثيراً الـ<em>closure (الإغلاق)</em>؟</p>
<p>إن عرّفنا <code>this</code> كمتغيّر مخفي نوعًا ما في بيئة تحيط بالدالة المُعادة عند البحث عن
دالة، لاستطاعت استخدامات <code>this</code> في الجسم أن تجدها لاحقاً. و<code>LoxFunction</code> لديه
بالفعل القدرة على الاحتفاظ ببيئة محيطة، فلدينا الآلية التي نحتاجها.</p>
<p>لنمرّ على مثال لنرى كيف يعمل:</p>
<pre><code class="language-lox">class Cake {
  taste() {
    var adjective = &quot;delicious&quot;;
    print &quot;The &quot; + this.flavor + &quot; cake is &quot; + adjective + &quot;!&quot;;
  }
}

var cake = Cake();
cake.flavor = &quot;German chocolate&quot;;
cake.taste(); // Prints &quot;The German chocolate cake is delicious!&quot;.
</code></pre>
<p>عندما نقيّم تعريف الصنف لأول مرة، ننشئ <code>LoxFunction</code> لـ <code>taste()</code>. وإغلاقه هو
البيئة المحيطة بالصنف، وفي هذه الحالة هي البيئة العامة. إذن يبدو <code>LoxFunction</code>
الذي نخزّنه في خريطة دوال الصنف هكذا:</p>
<img src="/arabic-cs-library/images/crafting-interpreters/classes-5.webp" alt="الإغلاق الأولي للدالة." />
<p>عندما نقيّم تعبير get الخاص بـ <code>cake.taste</code>، ننشئ بيئة جديدة تربط <code>this</code> بالكائن
الذي يتم الوصول إلى الدالة منه (هنا <code>cake</code>). ثم ننتج <code>LoxFunction</code> <em>جديداً</em> له
الشيفرة نفسها التي للأصلية لكن باستخدام تلك البيئة الجديدة كإغلاق له.</p>
<img src="/arabic-cs-library/images/crafting-interpreters/classes-6.webp" alt="الإغلاق الجديد الذي يربط 'this'." />
<p>هذا هو <code>LoxFunction</code> الذي يُعاد عند تقييم تعبير get لاسم الدالة. وعندما تُستدعى
تلك الدالة لاحقًا بتعبير <code>()</code>، ننشئ بيئة لجسم الدالة كالمعتاد.</p>
<img src="/arabic-cs-library/images/crafting-interpreters/classes-7.webp" alt="استدعاء الدالة المربوطة وإنشاء بيئة جديدة لجسم الدالة." />
<p>أب بيئة الجسم هو البيئة التي أنشأناها سابقًا لربط <code>this</code> بالكائن الحالي. وبذلك
ينجح أي استخدام لـ <code>this</code> داخل الجسم في الحَلّ إلى تلك النسخة.</p>
<p>إعادة استخدام شيفرة البيئة لدينا لتنفيذ <code>this</code> تعالج أيضاً حالات مهمة تتفاعل فيها
الدوال مع الدوال، مثل:</p>
<pre><code class="language-lox">class Thing {
  getCallback() {
    fun localFunction() {
      print this;
    }

    return localFunction;
  }
}

var callback = Thing().getCallback();
callback();
</code></pre>
<p>في لغة مثل JavaScript، من الشائع إعادة callback من داخل دالة. وقد يريد ذلك
الـ callback أن يتمسّك بالكائن الأصلي — قيمة <code>this</code> — الذي كانت مرتبطة به الدالة.
وينبغي أن يتعامل دعمنا الحالي للـ<strong>closures (الإغلاق)</strong> وسلاسل البيئات مع كل هذا بشكل
صحيح.</p>
<p>لنكتب الشيفرة. الخطوة الأولى هي إضافة <span name="this-ast">صياغة جديدة</span>
لـ <code>this</code>.</p>
<p>^code this-ast (1 before, 1 after)</p>
<aside name="this-ast">
<p>الشيفرة المولّدة للعقدة الجديدة موجودة في <a href="/arabic-cs-library/book/crafting-interpreters/appendix-ii/index#%D8%AA%D8%B9%D8%A8%D9%8A%D8%B1-this">الملحق الثاني</a>.</p>
</aside>
<p>التحليل بسيط لأنها رمز مفرد يتعرّف عليه محلّلنا المعجمي الـ<strong>scanner</strong> أصلاً ككلمة
محجوزة.</p>
<p>^code parse-this (2 before, 2 after)</p>
<p>يمكنك أن تبدأ في رؤية كيف يعمل <code>this</code> كمتغيّر عندما نصل إلى المحلّل.</p>
<p>^code resolver-visit-this</p>
<p>نحلّه تماماً كما نفعل مع أي متغيّر محلّي آخر باستخدام &quot;this&quot; كاسم «للمتغيّر». Of
course، لن ينجح ذلك الآن، لأن &quot;this&quot; <em>ليس</em> معلناً في أي نطاق. لنُصلح ذلك في
<code>visitClassStmt()</code>.</p>
<p>^code resolver-begin-this-scope (2 before, 1 after)</p>
<p>قبل أن ننتقل إلى حلّ أجسام الدوال، ندفع نطاقاً جديداً ونعرّف &quot;this&quot; فيه كأنه
متغيّر. ثم، عندما ننتهي، نتخلّص من ذلك النطاق المحيط.</p>
<p>^code resolver-end-this-scope (2 before, 1 after)</p>
<p>الآن، كلما صادفنا تعبير <code>this</code> (على الأقل داخل دالة) فسيحَلّ إلى «متغيّر محلّي»
معرَّف في نطاق ضمني يقع خارج كتلة جسم الدالة مباشرةً.</p>
<p>يحصل المحلّل على <strong>scope (نطاق)</strong> جديد لـ <code>this</code>، لذا يحتاج المفسّر إلى إنشاء
<strong>environment (بيئة)</strong> مقابلة له. تذكّر، علينا دائماً أن نُبقي سلاسل نطاقات المحلّل
والبيئات المترابطة للمفسّر متطابقة مع بعضها. في الزمن التشغيل، ننشئ البيئة بعد أن
نجد الدالة على النسخة. ونستبدل سطر الشيفرة السابق الذي كان يُعيد ببساطة
<code>LoxFunction</code> الخاص بالدالة بهذا:</p>
<p>^code lox-instance-bind-method (1 before, 3 after)</p>
<p>لاحظ الاستدعاء الجديد لـ <code>bind()</code>. يبدو هكذا:</p>
<p>^code bind-instance</p>
<p>ليس فيه much. نحن ننشئ بيئة جديدة متمحّصة داخل الإغلاق الأصلي للدالة. شيء شبيه
بإغلاق داخل إغلاق. وعندما تُستدعى الدالة، ستصبح تلك أباً لبيئة جسم الدالة.</p>
<p>نعلن &quot;this&quot; كمتغيّر في تلك البيئة ونربطه بالنسخة المعطاة، وهي النسخة التي يتم
الوصول إلى الدالة منها. <em>وهكذا</em>، صار الـ <code>LoxFunction</code> المُعاد يحمل حوله عالماً
صغيراً خاصاً به يدوم، حيث &quot;this&quot; مربوطة بالكائن.</p>
<p>المهمة المتبقّية هي تفسير تعبيرات <code>this</code> تلك. تماماً كما في المحلّل، فهو نفسه تفسير
تعبير متغيّر.</p>
<p>^code interpreter-visit-this</p>
<p>انطلق وجرّب باستخدام مثال الكعكة السابق. بأقل من عشرين سطراً من الشيفرة، يتعامل
مفسّرنا مع <code>this</code> داخل الدوال حتى في كل الطرق الغريبة التي يمكن أن يتفاعل بها مع
أصناف متداخلة، ودوال داخل دوال، ومقابض على دوال، إلخ.</p>
<h3 id="invalid-uses-of-this-الاستخدامات-غير-الصالحة-لـ-this"><bdi>Invalid uses of this </bdi>(الاستخدامات غير الصالحة لـ this)</h3>
<p>لحظة. ماذا يحدث إن حاولت استخدام <code>this</code> <em>خارج</em> دالة؟ وماذا عن:</p>
<pre><code class="language-lox">print this;
</code></pre>
<p>أو:</p>
<pre><code class="language-lox">fun notAMethod() {
  print this;
}
</code></pre>
<p>لا توجد نسخة ينظر إليها <code>this</code> ليشير إليها إن لم تكن في دالة. يمكننا أن نعطيه قيمة
افتراضية مثل <code>nil</code> أو نجعله خطأً زمنياً، لكن المستخدم وقع خطأً بوضوح. وكلما
عثر عليه وأصلحه في وقت أقرب، كان أسعد.</p>
<p>مرّ جولة الحلّ لدينا مكانٌ جيد لاكتشاف هذا الخطأ ساكناً. فهي تكتشف أصلاً جمل <code>return</code>
خارج الدوال. سنفعل شيئاً مشابهاً لـ <code>this</code>. وعلى نهج تعداد <code>FunctionType</code> القائم،
نعرّف تعداد <code>ClassType</code> جديداً.</p>
<p>^code class-type (1 before, 1 after)</p>
<p>نعم، كان يمكن أن يكون قيمة منطقية. لكن عندما نصل إلى الوراثة، سيحصل على قيمة
ثالثة، ولهذا نستخدم تعداداً الآن. نضيف أيضاً حقلاً مقابلاً هو <code>currentClass</code>. وقيمته
تخبرنا إن كنا داخل إعلان صنف حالياً بينما ننتقل في شجرة التركيب. يبدأ بقيمة <code>NONE</code>
أي أننا لسنا داخل واحد.</p>
<p>عندما نبدأ في حلّ إعلان صنف، نغيّر ذلك.</p>
<p>^code set-current-class (1 before, 1 after)</p>
<p>كما في <code>currentFunction</code>، نخزّن القيمة السابقة للحقل في متغيّر محلّي. يتيح لنا ذلك
أن نستفيد من JVM للحفاظ على <strong>stack (مكدّس)</strong> قيم <code>currentClass</code>. وبذلك لا نفقد تتبّع
القيمة السابقة إذا تداخل صنف داخل آخر.</p>
<p>بمجرد أن يتم حلّ الدوال، نقوم بـ«إخراج» ذلك المكدّس من المكدّس (<strong>pop</strong>) أي باستعادة
القيمة القديمة.</p>
<p>^code restore-current-class (2 before, 1 after)</p>
<p>عندما نحلّ تعبير <code>this</code>، يعطينا حقل <code>currentClass</code> قطعة البيانات التي نحتاجها
للإبلاغ عن خطأ إذا لم يظهر التعبير منغرساً داخل جسم دالة.</p>
<p>^code this-outside-of-class (1 before, 1 after)</p>
<p>من المفترض أن يساعد ذلك المستخدمين على استخدام <code>this</code> بشكل صحيح، ويوفّر علينا
التعامل مع سوء الاستخدام في الزمن التشغيل داخل المفسّر.</p>
<h2 id="constructors-and-initializers-المنشئات-والمهيئات"><bdi>Constructors and Initializers </bdi>(المُنشئات والمهيّئات)</h2>
<p>يسرّنا أننا نتمكن من تقريباً كل شيء بالأصناف الآن، ومع اقترابنا من نهاية الفصل نجد
أنفسنا بشكل غريب مهتمّين بالبداية. تتيح لنا الدوال والحقول حزم الحالة والسلوك معاً
بحيث يبقى الكائن دائماً في تكوين صالح. لكن كيف نضمن أن كائناً جديداً تماماً
<em>يبدأ</em> في حالة جيدة؟</p>
<p>لذلك نحتاج إلى مُنشئات. أجدها من أصعب أجزاء تصميم اللغة، وإن حدّقت النظر عن قرب
في معظم اللغات الأخرى، ستجد <span name="cracks">تشقّقات</span> حول إنشاء
الكائنات حيث لا تتّئس دبابيس التصميم تماماً. ربما في لحظة الولادة شيء فطري الفوضى.</p>
<aside name="cracks">
<p>بعض الأمثلة: في Java، رغم أن الحقول النهائية يجب أن تُهيّأ، إلا أنه ما زال من
الممكن قراءة أحدها <em>قبل</em> أن تهيّأ. أما الـ<strong>exceptions (استثناءات)</strong> — وهي ميزة هائلة
ومعقّدة — فقد أُضيفت إلى C++ أساساً وسيلة لإصدار الأخطاء من المُنشئات.</p>
</aside>
<p>«بناء» كائن هو في الواقع عمليتان:</p>
<ol>
<li>
<p>يُخصّص نظام التشغيل <span name="allocate"><em>الذاكرة</em></span> المطلوبة لنسخة جديدة
طازجة. في معظم اللغات، هذه العملية على مستوى أساسيّ تحت ما تصل إليه شيفرة
المستخدم.</p>
 <aside name="allocate">
<p>«<a href="https://en.wikipedia.org/wiki/Placement_syntax">placement new</a>» في C++ مثال نادر تُكشف فيه أمعاء التخصيص للمبرمج ليتنقّل
فيها.</p>
 </aside>
</li>
<li>
<p>ثم تُستدعى قطعة شيفرة يوفّرها المستخدم لتُهيّئ الكائن غير المشكَّل بعد.</p>
</li>
</ol>
<p>هذا هو ما نفكّر فيه عادةً عندما نسمع «مُنشئ»، لكن اللغة نفسها تكون قد أنجزت بعض العمل
التحضيري لنا قبل أن نصل إلى تلك النقطة. في الواقع، فإن مفسّر Lox لدينا مغطٍّ بالفعل
عندما ينشئ كائن <code>LoxInstance</code> جديداً.</p>
<p>سنقوم الآن بالجزء المتبقّي — التهيئة المعرّفة من المستخدم. للغات تنوّعات شتى في
التدوين المستخدَم لقطعة الشيفرة التي تُهيّئ كائناً جديداً لصنف. تستخدم C++ وJava
وC# دالة اسمها يطابق اسم الصنف. وتسميها Ruby وPython <code>init()</code>. والأخيرة مختصرة
وجيّدة، لذا سنفعل ذلك.</p>
<p>في تنفيذ <code>LoxClass</code> لواجهة <code>LoxCallable</code>، نضيف بضعة أسطر أخرى.</p>
<p>^code lox-class-call-initializer (2 before, 1 after)</p>
<p>عندما يُستدعى صنف، وبعد إنشاء <code>LoxInstance</code>، نبحث عن دالة &quot;init&quot;. إن وُجدت
واحدة، فإننا نربطها فوراً ونستدعيها تماماً مثل استدعاء دالة عادية. وتُمرَّر قائمة
المعاملات إلى الأمام.</p>
<p>تعني قائمة المعاملات تلك أننا نحتاج أيضاً إلى تعديل كيفية إعلان الصنف لعدد وسائطه.</p>
<p>^code lox-initializer-arity (1 before, 1 after)</p>
<p>إذا كان هناك مُهيّئ، فإن عدد وسائط تلك الدالة يحدّد كم عدد المعاملات التي يجب أن
تمرّرها عند استدعاء الصنف نفسه. لكننا لا <em>نشترط</em> على الصنف أن يعرّف مُهيّئاً
كتلك الملاءمة. إن لم يكن لديك مُهيّئ، فإن عدد الوسائط ما زال صفراً.</p>
<p>هذا كل شيء تقريباً. بما أننا نربط دالة <code>init()</code> قبل استدعائها، فإنها تتمكّن من
الوصول إلى <code>this</code> داخل جسمها. وذاك، مع المعاملات المُمرَّرة إلى الصنف، هو كل ما
تحتاجه لتتمكّن من تهيئة النسخة الجديدة كيفما تشاء.</p>
<h3 id="invoking-init-directly-استدعاء-init-مباشرة"><bdi>Invoking init() directly (استدعاء init</bdi>() مباشرةً)</h3>
<p>كما جرت العادة، فإن استكشاف هذا الإقليم الدلالي الجديد يُخرج بعض المخلوقات الغريبة.
تأمّل:</p>
<pre><code class="language-lox">class Foo {
  init() {
    print this;
  }
}

var foo = Foo();
print foo.init();
</code></pre>
<p>هل يمكنك «إعادة التهيئة» لكائن باستدعاء دالة <code>init()</code> الخاصة به مباشرةً؟ إن فعلت،
فماذا تُعيد؟ الإجابة <span name="compromise">المعتدلة</span> ستكون <code>nil</code> لأن هذا
ما يبدو أن الجسم يُعيده.</p>
<p>غير ذلك — وأنا لا أحبّ التنازل لإرضاء التنفيذ بشكل عام — فإن الأمر سيصبح تنفيذنا
للمُنشئات في clox أسهل بكثير إذا قلنا إن دوال <code>init()</code> تُعيد <code>this</code> دائماً، حتى عند
استدعائها مباشرةً. ولكي نُبقي jlox متوافقة مع ذلك، نضيف شيفرة حالة خاصة صغيرة في
<code>LoxFunction</code>.</p>
<aside name="compromise">
<p>ربما كانت كلمة «لا أحبّ» مبالغة. فمن المعقول أن تكون لقيود تنفيذك وموارده أثر على
تصميم اللغة. فاليوم ساعات محدودة فقط، وإذا سمح لك قصّ ركن هنا أو هناك بتقديم ميزات
أكثر للمستخدمين في وقت أقل، فقد يكون ذلك مكسباً صافياً لسعادتهم وإنتاجيتهم. والحيلة
هي تحديد <em>أيّ</em> الأركان يجب قصّها بحيث لا يلعن مستخدموك ولا أنت في المستقبل على
قصر نظرك.</p>
</aside>
<p>^code return-this (2 before, 1 after)</p>
<p>إذا كانت الدالة مُهيّئاً، فإننا نتجاوز قيمة الإرجاع الفعلية ونُعيد <code>this</code> قسراً.
وهذا يعتمد على حقل <code>isInitializer</code> جديد.</p>
<p>^code is-initializer-field (2 before, 2 after)</p>
<p>لا يمكننا ببساطة التحقّق ممّا إذا كان اسم <code>LoxFunction</code> هو &quot;init&quot; لأن المستخدم كان
قد عرّف <em>دالة</em> بذلك الاسم. في تلك الحالة، لا يوجد <code>this</code> لإعادته. ولتجنّب تلك
الحالة الحدّية الغريبة، سنخزّن مباشرةً ما إذا كان <code>LoxFunction</code> يمثّل دالة مُهيّئاً.
وهذا يعني علينا العودة وإصلاح القليلة من المواضع التي ننشئ فيها كائنات
<code>LoxFunction</code>.</p>
<p>^code construct-function (1 before, 1 after)</p>
<p>بالنسبة إلى إعلانات الدوال الفعلية، تكون <code>isInitializer</code> دائماً false. أما بالنسبة
إلى الدوال، فنتحقّق من الاسم.</p>
<p>^code interpreter-method-initializer (1 before, 1 after)</p>
<p>ثم في <code>bind()</code> حيث ننشئ الإغلاق الذي يربط <code>this</code> بدالة، نمرّر أيضاً قيمة الدالة
الأصلية.</p>
<p>^code lox-function-bind-with-initializer (1 before, 1 after)</p>
<h3 id="returning-from-init-الإرجاع-من-init">Returning from init() (الإرجاع من init())</h3>
<p>ما زلنا لم نخرج من المأزق. كنا نفترض أن المُهيّئ المكتوب من المستخدم لا يُعيد قيمة
صراحةً لأن معظم المُنشئات لا تفعل. ماذا ينبغي أن يحدث إن حاول المستخدم ما يلي:</p>
<pre><code class="language-lox">class Foo {
  init() {
    return &quot;something else&quot;;
  }
}
</code></pre>
<p>من المؤكد أنه لن يفعل ما يريده، لذا يمكننا جعله خطأً ساكناً. العودة في المحلّل،
نضيف حالة أخرى إلى <code>FunctionType</code>.</p>
<p>^code function-type-initializer (1 before, 1 after)</p>
<p>نستخدم اسم الدالة التي تمت زيارتها لتحديد ما إذا كنا نحلّ مُهيّئاً أم لا.</p>
<p>^code resolver-initializer-type (1 before, 1 after)</p>
<p>وح عندما ننتقل لاحقاً إلى جملة <code>return</code>، نتحقّق من ذلك الحقل ونجعل الإرجاع بقيمة من
داخل دالة <code>init()</code> خطأً.</p>
<p>^code return-in-initializer (1 before, 1 after)</p>
<p>ما زلنا <em>لم ننتهِ</em>. نمنع ساكناً الإرجاع <em>بقيمة</em> من مُهيّئ، لكن ما زال بإمكانك استخدام
<code>return</code> مبكّر فارغ.</p>
<pre><code class="language-lox">class Foo {
  init() {
    return;
  }
}
</code></pre>
<p>هذا مفيد فعلاً في بعض الأوقات، لذا لا نريد منعه تماماً. بدلاً من ذلك، ينبغي أن يُعيد
<code>this</code> بدلاً من <code>nil</code>. وهذا إصلاح سهل في <code>LoxFunction</code>.</p>
<p>^code early-return-this (1 before, 1 after)</p>
<p>إن كنا في مُهيّئ ونفّذنا جملة <code>return</code>، فبدلاً من إعادة القيمة (والتي ستكون دائماً
<code>nil</code>)، نُعيد <code>this</code> مرةً أخرى.</p>
<p>يا سلام! كانت تلك قائمة كاملة من المهام، لكن مكافأتنا أن مفسّرنا الصغير قد نما ليكتسب
نمط برمجة كاملاً. أصناف، ودوال، وحقول، و<code>this</code>، ومُنشئات. لغتنا تبدو الآن
بالغة النضج.</p>
<div class="challenges">
<h2 id="challenges-التحديات"><bdi>Challenges </bdi>(التحديات)</h2>
<ol>
<li>
<p>لدينا دوال على النسخ، لكن لا توجد وسيلة لتعريف دوال «ساكنة» يمكن استدعاؤها
مباشرةً على كائن الصنف نفسه. أضف دعماً لها. استخدم الكلمة المفتاحية <code>class</code>
قبل الدالة للإشارة إلى دالة ساكنة معلّقة على كائن الصنف.</p>
<pre><code class="language-lox">class Math {
  class square(n) {
    return n * n;
  }
}

print Math.square(3); // Prints &quot;9&quot;.
</code></pre>
<p>يمكنك حلّ هذا كيفما شئت، لكن <a href="https://en.wikipedia.org/wiki/Metaclass"><strong>metaclasses (الأصناف الفوقية)</strong></a> التي تستخدمها
Smalltalk وRuby منهج أنيق بشكل خاص. <em>تلميح: اجعل <code>LoxClass</code> يمتدّ من
<code>LoxInstance</code> وانطلق من هناك.</em></p>
</li>
<li>
<p>تسمح Python وJavaScript بالوصول بحرية إلى حقول كائن من خارج دوالّه. أما Ruby
وSmalltalk فتغلفان حالة النسخة. فقط دوال الصنف هي التي تستطيع الوصول إلى الحقول
الخام، ويترك للصنف قرار أيّ حالة تُعرَض. معظم اللغات المكتوبة النوع ساكناً تقدّم
محدّدات مثل <code>private</code> و<code>public</code> للتحكّم في أي أجزاء من الصنف متاحة خارجياً على
أساس كل عضو.</p>
<pre><code class="language-lox">class Circle {
  init(radius) {
    this.radius = radius;
  }

  area {
    return 3.141592653 * this.radius * this.radius;
  }
}

var circle = Circle(4);
print circle.area; // Prints roughly &quot;50.2655&quot;.
</code></pre>
<p>ما المقايضات بين هذه المناهج، ولماذا قد تفضّل لغة واحدةٌ على الأخرى؟</p>
</li>
</ol>
</div>
<div class="design-note">
<h2 id="design-note-prototypes-and-power-ملاحظة-تصميم-النماذج-الأولية-والقوة"><bdi>Design Note: Prototypes and Power </bdi>(ملاحظة تصميم: النماذج الأوّلية والقوّة)</h2>
<p>في هذا الفصل، قدّمنا كيانَين زمنيَّين جديدَين: <code>LoxClass</code> و<code>LoxInstance</code>. الأوّل
هو مكان سلوك الكائنات، والثاني هو مكان الحالة. ماذا لو استطعتَ تعريف الدوال
مباشرةً على كائن مفرد، داخل <code>LoxInstance</code>؟ في تلك الحالة لن نحتاج إلى <code>LoxClass</code>
إطلاقاً. سيكون <code>LoxInstance</code> حزمة كاملة لتعريف سلوك كائن وحالته.</p>
<p>بقي أن نرغب في وجود وسيلة، بدون أصناف، لإعادة استخدام السلوك عبر نسخ متعددة.
يمكننا أن نسمح لـ <code>LoxInstance</code> بأن <a href="https://en.wikipedia.org/wiki/Prototype-based_programming#Delegation"><em>يفوّض</em></a> بشكل مباشر إلى
<code>LoxInstance</code> آخر لإعادة استخدام حقوله ودواله، شيءٌ شبيه بالوراثة تقريباً.</p>
<p>سيصمّم المستخدمون برامجهم ككوكبة من الكائنات، بعضها يفوّض لبعضه الآخر للتعبير عن
التشابه. أما الكائنات المستخدَمة كوسطاء بتفويض فتمثّل كائنات «مرجعية» أو «نموذجية»
يرسّخها الآخرون. والنتيجة نظام زمني أبسط ببنية داخلية واحدة فقط وهي <code>LoxInstance</code>.</p>
<p>من هنا جاء اسم <strong><a href="https://en.wikipedia.org/wiki/Prototype-based_programming">النماذج الأولية</a></strong> لهذا النمط. اخترعه David Ungar وRandall
Smith في لغة اسمها <a href="http://www.selflanguage.org/">Self</a>. فقد توصّلا إليه بالبدء من Smalltalk واتّباع التمرين
العقلي أعلاه ليريا إلى أي حدّ يمكنهم تقليصها إليه.</p>
<p>بقيت النماذج الأولية وقتاً طويلاً فضولاً أكاديمياً، فضولاً مثيراً ولّد أبحاثاً
مثيرة لكنه لم يحدث أي أثر في عالم البرمجة الأوسع. أي، إلى أن دفع Brendan Eich
بالنماذج الأولية إلى داخل JavaScript، الذي احتلّ العالم بسرعة. وقد كُتب الكثير
(الكثير جداً) <span name="words">من الكلمات</span> عن النماذج الأولية في
JavaScript. وما إذا كان ذلك يدلّ على أنها عبقرية أم مُربكة — أو كلاهما! — يظلّ
سؤالاً مفتوحاً.</p>
<aside name="words">
<p>منها <a href="http://gameprogrammingpatterns.com/prototype.html">أكثر من حفنة</a> بقلم مؤلفك أنت.</p>
</aside>
<p>لن أدخل في ما إذا كنتُ أعتقد أن النماذج الأولية فكرة جيدة للغة أم لا. لقد صنعتُ
لغات <a href="http://finch.stuffwithstuff.com/">نموذجية</a> و<a href="http://wren.io/">قائمة على الأصناف</a>، وآرائي في كليهما معقّدة. وما أريد
مناقشته هو دور <em>البساطة</em> في اللغة.</p>
<p>النماذج الأولية أبسط من الأصناف — شيفرة أقلّ ليكتبها منفّذ اللغة، ومفاهيم أقلّ
ليتعلّمها المستخدم ويفهمها. هل يجعلها ذلك أفضل؟ لدينا كمُعجبين لغات ميلاً إلى
تعظيم الحدّ الأدنى. شخصياً، أعتقد أن البساطة جزء فقط من المعادلة. فما نريده فعلاً
أن نمنحه المستخدم هو <em>القوّة</em>، وأنا أعرّفها بأنها:</p>
<pre><code class="language-text">power = breadth × ease ÷ complexity
</code></pre>
<p>لا شيء من هذه قياسات عددية دقيقة. فأنا أستخدم الرياضيات تشبيهاً هنا، لا كمّياً
حقيقياً.</p>
<ul>
<li>
<p><strong>breadth (الاتساع)</strong> هو مدى الأشياء المختلفة التي تسمح لك اللغة بالتعبير عنها.
لغة C ذات اتساع كبير — استُخدمت لكل شيء من أنظمة التشغيل إلى تطبيقات المستخدم
إلى الألعاب. أما اللغات المخصّصة لنطاقات معيّنة مثل AppleScript وMatlab
فأتساعها أقلّ.</p>
</li>
<li>
<p><strong>ease (السهولة)</strong> هي مقدار الجهد الضئيل الذي يلزم لجعل اللغة تفعل ما تريد.
قد يكون «قابلية الاستخدام» مصطلحاً آخر، لكنها تحمل أعباء أكثر مما أريد إدخاله.
تميل اللغات «الأعلى مستوى» إلى امتلاك سهولة أكبر من «الأدنى مستوى». لدى معظم
اللغات <strong>grain (حبيبات)</strong> تجعل بعض الأشياء أسهل في التعبير عنها من غيرها.</p>
</li>
<li>
<p><strong>complexity (التعقيد)</strong> هو حجم اللغة (بما في ذلك نظامها الزمني ومكتباتها
الأساسية وأدواتها ومنظومتها البيئية إلخ). يتحدث الناس عن كم عدد صفحات مواصفة
اللغة، أو كم عدد كلماتها المفتاحية. إنه مقدار ما يجب على المستخدم أن يحمّله في
ذهنه قبل أن يصبح منتِجاً في النظام. وهو نقيض البساطة.</p>
</li>
</ul>
<p>تقليل التعقيد <em>يُزيِد</em> القوّة فعلاً. فكلما كان المقام أصغر كانت القيمة الناتجة أكبر،
وبذلك يكون حدسنا بأن البساطة أمر جيد صحيحاً. غير أنه عند تقليل التعقيد، علينا الحذر
ألّا نضحي بالاتساع أو السهولة في العملية، وإلا فقد تنخفض القوّة الإجمالية. ستكون
Java لغة <em>أبسط</em> تماماً إذا أزالت النصوص، لكنها على الأرجح لا تتعامل جيداً مع مهام
معالجة النصوص، ولا يكون إنجاز الأمور فيها بالسهولة نفسها.</p>
<p>إذن فالحرفة هي إيجاد تعقيد <em>عَرَضي</em> يمكن الاستغناء عنه — ميزات وتفاعلات في اللغة لا
تستحق أثقلها بزيادة اتساع اللغة أو سهولتها.</p>
<p>إذا أراد المستخدمون التعبير عن برامجهم في حدود أصناف من الكائنات، فإن دمج الأصناف
في اللغة يزيد السهولة في ذلك، Hopefully بهامش كبير بما يكفي للتعويض عن التعقيد
المُضاف. لكن إن لم تكن هذه هي الطريقة التي يستخدم بها المستخدمون لغتك، فمن باب
الأولى أن تترك الأصناف خارجاً.</p>
</div>
`,p={book:n,chapter:e,chapterTitle:o,slug:t,title:s,headings:a,html:c};export{n as book,e as chapter,o as chapterTitle,p as default,a as headings,c as html,t as slug,s as title};
