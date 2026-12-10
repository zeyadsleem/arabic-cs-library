const e="crafting-interpreters",t="appendix-ii",n="التذييل II",i="index",r="الملحق الثاني",s=[{depth:2,id:"expressions-التعبيرات",text:"Expressions (التعبيرات)"},{depth:3,id:"assign-expression-تعبير-الإسناد",text:"Assign expression (تعبير الإسناد)"},{depth:3,id:"binary-expression-تعبير-ثنائي",text:"Binary expression (تعبير ثنائي)"},{depth:3,id:"call-expression-تعبير-استدعاء",text:"Call expression (تعبير استدعاء)"},{depth:3,id:"get-expression-تعبير-الجلب-get",text:"Get expression (تعبير الجلب (get))"},{depth:3,id:"grouping-expression-تعبير-تجميع",text:"Grouping expression (تعبير تجميع)"},{depth:3,id:"literal-expression-تعبير-قيمة-حرفية",text:"Literal expression (تعبير قيمة حرفية)"},{depth:3,id:"logical-expression-تعبير-منطقي",text:"Logical expression (تعبير منطقي)"},{depth:3,id:"set-expression-تعبير-الضبط-set",text:"Set expression (تعبير الضبط (set))"},{depth:3,id:"super-expression-تعبير-الاستدعاء-الفائق-super",text:"Super expression (تعبير الاستدعاء الفائق (super))"},{depth:3,id:"this-expression-تعبير-this",text:"This expression (تعبير this)"},{depth:3,id:"unary-expression-تعبير-أحادي",text:"Unary expression (تعبير أحادي)"},{depth:3,id:"variable-expression-تعبير-متغير",text:"Variable expression (تعبير متغيّر)"},{depth:2,id:"statements-الجمل",text:"Statements (الجمل)"},{depth:3,id:"block-statement-جملة-الكتلة-block",text:"Block statement (جملة الكتلة (block))"},{depth:3,id:"class-statement-جملة-الصنف-class",text:"Class statement (جملة الصنف (class))"},{depth:3,id:"expression-statement-جملة-تعبير",text:"Expression statement (جملة تعبير)"},{depth:3,id:"function-statement-جملة-دالة",text:"Function statement (جملة دالة)"},{depth:3,id:"if-statement-جملة-if",text:"If statement (جملة if)"},{depth:3,id:"print-statement-جملة-print",text:"Print statement (جملة print)"},{depth:3,id:"return-statement-جملة-return",text:"Return statement (جملة return)"},{depth:3,id:"variable-statement-جملة-متغير",text:"Variable statement (جملة متغيّر)"},{depth:3,id:"while-statement-جملة-while",text:"While statement (جملة while)"}],a=`<p>لمنفعة القارئ، هاهو الشيفرة التي يُنتجها <a href="/arabic-cs-library/book/crafting-interpreters/representing-code/index#%D8%A7%D9%84%D8%A8%D8%B1%D9%85%D8%AC%D8%A9-%D8%A7%D9%84%D8%A8%D9%8A%D9%86%D9%8A%D8%A9-%D9%84%D9%84%D8%A3%D8%B4%D8%AC%D8%A7%D8%B1">السكربت الصغير الذي بنيناه</a>
لأتمتة توليد أصناف شجرة التحليل الخاصّة بـ jlox.</p>
<h2 id="expressions-التعبيرات"><bdi>Expressions </bdi>(التعبيرات)</h2>
<p>التعبيرات هي أوّل عُقد شجرة التحليل التي نراها، وهي مُقدَّمة في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/representing-code/index">تمثيل
الشيفرة</a>&quot;. ويُعرّف صنف <code>Expr</code> الرئيسي (class) واجهة الزائر
(visitor interface) المستخدَمة للتوجيه نحو أنواع التعبيرات المحدّدة، ويحتوي الأصناف
الفرعية لتلك التعبيرات الأخرى كأصناف متداخلة.</p>
<p>^code expr</p>
<h3 id="assign-expression-تعبير-الإسناد"><bdi>Assign expression </bdi>(تعبير الإسناد)</h3>
<p>إسناد (assignment) المتغيّرات مُقدَّم في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/statements-and-state/index#%D8%A7%D9%84%D8%A5%D8%B3%D9%86%D8%A7%D8%AF">الجمل والحالة</a>&quot;.</p>
<p>^code expr-assign</p>
<h3 id="binary-expression-تعبير-ثنائي"><bdi>Binary expression </bdi>(تعبير ثنائي)</h3>
<p>المعاملات الثنائية مُقدَّمة في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/representing-code/index">تمثيل
الشيفرة</a>&quot;.</p>
<p>^code expr-binary</p>
<h3 id="call-expression-تعبير-استدعاء"><bdi>Call expression </bdi>(تعبير استدعاء)</h3>
<p>تعبيرات استدعاء الدوال مُقدَّمة في
&quot;<a href="/arabic-cs-library/book/crafting-interpreters/functions/index#%D8%A7%D8%B3%D8%AA%D8%AF%D8%B9%D8%A7%D8%A1%D8%A7%D8%AA-%D8%A7%D9%84%D8%AF%D9%88%D8%A7%D9%84">الدوال</a>&quot;.</p>
<p>^code expr-call</p>
<h3 id="get-expression-تعبير-الجلب-get">Get expression (تعبير الجلب (get))</h3>
<p>الوصول إلى الخصائص، أو تعبيرات &quot;get&quot;، مُقدَّمة في
&quot;<a href="/arabic-cs-library/book/crafting-interpreters/classes/index#%D8%A7%D9%84%D8%AE%D8%B5%D8%A7%D8%A6%D8%B5-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D9%86%D8%B3%D8%AE">الأصناف</a>&quot;.</p>
<p>^code expr-get</p>
<h3 id="grouping-expression-تعبير-تجميع"><bdi>Grouping expression </bdi>(تعبير تجميع)</h3>
<p>استخدام الأقواس لتجميع التعبيرات مُقدَّم في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/representing-code/index">تمثيل
الشيفرة</a>&quot;.</p>
<p>^code expr-grouping</p>
<h3 id="literal-expression-تعبير-قيمة-حرفية"><bdi>Literal expression </bdi>(تعبير قيمة حرفية)</h3>
<p>تعبيرات القيم الحرفية مُقدَّمة في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/representing-code/index">تمثيل
الشيفرة</a>&quot;.</p>
<p>^code expr-literal</p>
<h3 id="logical-expression-تعبير-منطقي"><bdi>Logical expression </bdi>(تعبير منطقي)</h3>
<p>معاملا <code>and</code> و<code>or</code> المنطقيان مُقدَّمان في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/control-flow/index#%D8%A7%D9%84%D9%85%D8%B4%D8%BA%D9%84%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D9%86%D8%B7%D9%82%D9%8A%D8%A9">التحكّم في
المسار</a>&quot;.</p>
<p>^code expr-logical</p>
<h3 id="set-expression-تعبير-الضبط-set">Set expression (تعبير الضبط (set))</h3>
<p>إسناد الخصائص، أو تعبيرات &quot;set&quot;، مُقدَّمة في
&quot;<a href="/arabic-cs-library/book/crafting-interpreters/classes/index#%D8%A7%D9%84%D8%AE%D8%B5%D8%A7%D8%A6%D8%B5-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D9%86%D8%B3%D8%AE">الأصناف</a>&quot;.</p>
<p>^code expr-set</p>
<h3 id="super-expression-تعبير-الاستدعاء-الفائق-super">Super expression (تعبير الاستدعاء الفائق (super))</h3>
<p>تعبير <code>super</code> مُقدَّم في
&quot;<a href="/arabic-cs-library/book/crafting-interpreters/inheritance/index#%D8%A7%D8%B3%D8%AA%D8%AF%D8%B9%D8%A7%D8%A1-%D8%AF%D9%88%D8%A7%D9%84-%D8%A7%D9%84%D8%B5%D9%86%D9%81-%D8%A7%D9%84%D8%A3%D8%A8">الوراثة</a>&quot;.</p>
<p>^code expr-super</p>
<h3 id="this-expression-تعبير-this"><bdi>This expression </bdi>(تعبير this)</h3>
<p>تعبير <code>this</code> مُقدَّم في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/classes/index#this">الأصناف</a>&quot;.</p>
<p>^code expr-this</p>
<h3 id="unary-expression-تعبير-أحادي"><bdi>Unary expression </bdi>(تعبير أحادي)</h3>
<p>المعاملات الأحادية مُقدَّمة في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/representing-code/index">تمثيل الشيفرة</a>&quot;.</p>
<p>^code expr-unary</p>
<h3 id="variable-expression-تعبير-متغير"><bdi>Variable expression </bdi>(تعبير متغيّر)</h3>
<p>تعبيرات الوصول إلى المتغيّرات (variables) مُقدَّمة في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/statements-and-state/index#%D8%B5%D9%8A%D8%A7%D8%BA%D8%A9-%D8%A7%D9%84%D9%85%D8%AA%D8%BA%D9%8A%D8%B1%D8%A7%D8%AA">البيانات
والحالة</a>&quot;.</p>
<p>^code expr-variable</p>
<h2 id="statements-الجمل"><bdi>Statements </bdi>(الجمل)</h2>
<p>تشكّل الجمل تسلسلاً ثانياً من عُقد شجرة التحليل مستقلاً عن
التعبيرات. وقد أضفنا أول عبارتين منها في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/statements-and-state/index">البيانات
والحالة</a>&quot;.</p>
<p>^code stmt</p>
<h3 id="block-statement-جملة-الكتلة-block">Block statement (جملة الكتلة (block))</h3>
<p>جملة الكتلة بأقواسها المعقوفة التي تُعرّف نطاقاً (scope) محلياً مُقدَّمة في
&quot;<a href="/arabic-cs-library/book/crafting-interpreters/statements-and-state/index#%D8%B5%D9%8A%D8%A7%D8%BA%D8%A9-%D8%A7%D9%84%D9%83%D8%AA%D9%84-%D9%88%D8%AF%D9%84%D8%A7%D9%84%D8%AA%D9%87%D8%A7">الجمل والحالة</a>&quot;.</p>
<p>^code stmt-block</p>
<h3 id="class-statement-جملة-الصنف-class">Class statement (جملة الصنف (class))</h3>
<p>إعلانات الأصناف مُقدَّمة -- ومن المتوقّع تماماً -- في
&quot;<a href="/arabic-cs-library/book/crafting-interpreters/classes/index#%D8%A5%D8%B9%D9%84%D8%A7%D9%86%D8%A7%D8%AA-%D8%A7%D9%84%D8%A3%D8%B5%D9%86%D8%A7%D9%81">الأصناف</a>&quot;.</p>
<p>^code stmt-class</p>
<h3 id="expression-statement-جملة-تعبير"><bdi>Expression statement </bdi>(جملة تعبير)</h3>
<p>جملة التعبير مُقدَّمة في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/statements-and-state/index#%D8%A7%D9%84%D8%AC%D9%85%D9%84">البيانات
والحالة</a>&quot;.</p>
<p>^code stmt-expression</p>
<h3 id="function-statement-جملة-دالة"><bdi>Function statement </bdi>(جملة دالة)</h3>
<p>إعلانات الدوال مُقدَّمة -- وقد خمّنت ذلك -- في
&quot;<a href="/arabic-cs-library/book/crafting-interpreters/functions/index#%D8%A5%D8%B9%D9%84%D8%A7%D9%86%D8%A7%D8%AA-%D8%A7%D9%84%D8%AF%D9%88%D8%A7%D9%84">الدوال</a>&quot;.</p>
<p>^code stmt-function</p>
<h3 id="if-statement-جملة-if"><bdi>If statement </bdi>(جملة <code>if</code>)</h3>
<p>جملة <code>if</code> مُقدَّمة في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/control-flow/index#%D8%A7%D9%84%D8%AA%D9%86%D9%81%D9%8A%D8%B0-%D8%A7%D9%84%D8%B4%D8%B1%D8%B7%D9%8A">التحكّم في
المسار</a>&quot;.</p>
<p>^code stmt-if</p>
<h3 id="print-statement-جملة-print"><bdi>Print statement </bdi>(جملة <code>print</code>)</h3>
<p>جملة <code>print</code> مُقدَّمة في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/statements-and-state/index#%D8%A7%D9%84%D8%AC%D9%85%D9%84">البيانات
والحالة</a>&quot;.</p>
<p>^code stmt-print</p>
<h3 id="return-statement-جملة-return"><bdi>Return statement </bdi>(جملة <code>return</code>)</h3>
<p>تحتاج دالة كي تُرجع منها، لذا فإنّ جُمل <code>return</code> مُقدَّمة في
&quot;<a href="/arabic-cs-library/book/crafting-interpreters/functions/index#%D8%AC%D9%85%D9%84-%D8%A7%D9%84%D8%A5%D8%B1%D8%AC%D8%A7%D8%B9">الدوال</a>&quot;.</p>
<p>^code stmt-return</p>
<h3 id="variable-statement-جملة-متغير"><bdi>Variable statement </bdi>(جملة متغيّر)</h3>
<p>إعلانات المتغيّرات مُقدَّمة في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/statements-and-state/index#%D8%B5%D9%8A%D8%A7%D8%BA%D8%A9-%D8%A7%D9%84%D9%85%D8%AA%D8%BA%D9%8A%D8%B1%D8%A7%D8%AA">البيانات
والحالة</a>&quot;.</p>
<p>^code stmt-var</p>
<h3 id="while-statement-جملة-while"><bdi>While statement </bdi>(جملة <code>while</code>)</h3>
<p>جملة <code>while</code> مُقدَّمة في &quot;<a href="/arabic-cs-library/book/crafting-interpreters/control-flow/index#%D8%AD%D9%84%D9%82%D8%A7%D8%AA-while">التحكّم في
المسار</a>&quot;.</p>
<p>^code stmt-while</p>
`,o={book:e,chapter:t,chapterTitle:n,slug:i,title:r,headings:s,html:a};export{e as book,t as chapter,n as chapterTitle,o as default,s as headings,a as html,i as slug,r as title};
