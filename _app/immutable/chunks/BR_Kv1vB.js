const e="go-production",i="go",o="برمجة Go الاحترافية من الصفر",d="variables",c="المتغيّرات",t=[{depth:2,id:"لا-متغير-بلا-قيمة",text:"لا متغيّر بلا قيمة"},{depth:2,id:"أربع-صيغ-للتصريح",text:"أربع صيغ للتصريح"},{depth:2,id:"أي-صيغة-تختار",text:"أي صيغة تختار"},{depth:2,id:"أنواع-البيانات-في-صورة-واحدة",text:"أنواع البيانات في صورة واحدة"},{depth:2,id:"طباعة-النوع-والقيمة",text:"طباعة النوع والقيمة"},{depth:2,id:"المراجع",text:"المراجع"}],n=`<h2 id="لا-متغير-بلا-قيمة">لا متغيّر بلا قيمة</h2>
<p>القاعدة الأولى في Go: المتغيّر لا يكون غير مهيّأ ولا <code>null</code> ولا <code>undefined</code>. كل متغيّر، وكل حقل في بنية، وكل عنصر في مصفوفة، يبدأ بقيمته الصفرية (zero value). الصفر هنا يعني «صفر النوع»: <code>0</code> للعدد، و<code>&quot;&quot;</code> للنص، و<code>false</code> للبوليان، و<code>nil</code> للمؤشرات والقواطع والقوائم والقنوات والدوال.</p>
<p>هذه القاعدة تبدو صغيرة، لكنها تُغيّر ما تكتبه: لا تحتاج إلى فحص «هل هذا المتغيّر موجود؟» في كل مكان، ولا إلى تهيئة يدوية قبل الاستخدام.</p>
<h2 id="أربع-صيغ-للتصريح">أربع صيغ للتصريح</h2>
<p>خارج الدوال، في مستوى الحزمة، لا توجد إلا صيغة واحدة: <code>var</code>. ويمكن جمع المتغيّرات المتشابهة في كتلة:</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> (
	ready <span class="hljs-type">bool</span>
	count <span class="hljs-type">int</span>
)
</code></pre>
<p>داخل الدالة، الصيغ متعددة. <code>var i int</code> يُهيّئ إلى القيمة الصفرية. و<code>var i = 10</code> يستنتج النوع من القيمة. و<code>i := 10</code> صيغة مختصرة تفعل الشيء نفسه، وهي الأكثر استخدامًا. أما <code>var i string = &quot;10&quot;</code> فتُثبّت النوع صراحةً، ولو حاولت إسناد عدد إلى نص لرفضه المترجم.</p>
<p>الصيغة <code>:=</code> تعمل داخل الدوال فقط. خارجها يرفض المترجم الكتابة ويطلب تصريحًا بـ <code>var</code>. والسبب أن مستوى الحزمة يُصرَّح فيه، لا يُنفَّذ.</p>
<h2 id="أي-صيغة-تختار">أي صيغة تختار</h2>
<p>القاعدة التي يعطيها الفيديو بسيطة وتُقرأ من نيّة الكاتب:</p>
<ul>
<li><strong>القيمة الأولية لا تهمّ</strong>: استخدم <code>var i int</code>. أنت تقول للقارئ إن القيمة ستُسنَد لاحقًا، وإن الصفر هنا مقصود كحالة ابتدائية.</li>
<li><strong>القيمة الأولية معروفة ومهمّة</strong>: استخدم <code>i := 7</code>. أنت تقول إن هذا هو الثابت الابتدائي فعلًا.</li>
<li><strong>خارج دالة</strong>: لا خيار، <code>var</code>، ويمكن معها التهيئة <code>var c bool = true</code>.</li>
</ul>
<p>وفي مشروع حقيقي مثل <a href="https://github.com/getfider/fider">Fider</a> ترى القاعدتين معًا: متغيّرات مستوى الحزمة كلها بـ <code>var</code>، وداخل الدوال <code>var err error</code> حين لا تكون القيمة الأولية معروفة، و<code>:=</code> في كل مكان تعرف فيه القيمة من البداية، بما في ذلك حلقات <code>for</code>.</p>
<h2 id="أنواع-البيانات-في-صورة-واحدة">أنواع البيانات في صورة واحدة</h2>
<p>يقسّم الفيديو الأنواع إلى أربع عائلات:</p>
<ul>
<li><strong>أساسية</strong>: الأعداد والنصوص والبوليان.</li>
<li><strong>تجميعية</strong>: المصفوفة (عناصر من نوع واحد) والبنية (حقول من أنواع مختلفة).</li>
<li><strong>مرجعية</strong>: المؤشرات والقواطع والدوال والقنوات والقوائم. لا تحمل البيانات بنفسها بل تشير إلى ما يحملها.</li>
<li><strong>الواجهات</strong>: عائلة قائمة بذاتها، تُشرح لاحقًا.</li>
</ul>
<p>وللأعداد أحجام: <code>int8</code> و<code>int16</code> و<code>int32</code> و<code>int64</code>، ومقابلها غير المؤشَّرة <code>uint8</code> إلى <code>uint64</code>. الرقم يعني عدد البتات، ومنه يُحسب المدى: <code>int8</code> يستخدم ثماني بتات، أي 256 احتمالًا، موزّعة بين السالب والموجب، فيسع من -128 إلى 127. و<code>uint8</code> غير مؤشَّر، فيسع من 0 إلى 255.</p>
<p>و<code>int</code> و<code>uint</code> بلا رقم يتبعان معمارية الجهاز: 32 بت على نظام 32 بت، و64 على 64. والتوصية الرسمية أن تستخدم <code>int</code> و<code>uint</code> في العموم، وأن تنزل إلى الأحجام الصغيرة حين تعرف المدى بدقة وتحتاج إلى توفير الذاكرة أو إلى تطابق مع صيغة بيانات خارجية. والمشاريع الحقيقية تفعل ذلك: في Fider ستجد <code>uint8</code> في مواضع تُخزَّن فيها قيم محدودة أصلًا.</p>
<h2 id="طباعة-النوع-والقيمة">طباعة النوع والقيمة</h2>
<p>للطباعة المنسّقة تُستخدم <code>fmt.Printf</code> مع أفعال (verbs): <code>%v</code> للقيمة، و<code>%T</code> للنوع، و<code>%s</code> للنص، و<code>%q</code> للنص بين علامتي تنصيص. لا تُحفظ القائمة عن ظهر قلب؛ تُستخدم فتثبت.</p>
<p><img src="/arabic-cs-library/images/go-production/variables.webp" alt="لقطة من الفيديو: المتغيّرات"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=tgGNwG_UxFo&amp;t=4152s">The LAST Go basics video you will ever watch</a> — قسم «variables»</li>
<li><a href="https://go.dev/tour/basics/8">A Tour of Go: Variables</a> و<a href="https://go.dev/tour/basics/10">Short variable declarations</a></li>
<li><a href="https://go.dev/ref/spec#Types">المواصفة: أنواع المتغيّرات</a> و<a href="https://go.dev/ref/spec#The_zero_value">القيم الصفرية</a></li>
<li><a href="https://pkg.go.dev/fmt">حزمة fmt</a> — أفعال الطباعة</li>
</ul>
`,r={book:e,chapter:"go",chapterTitle:o,slug:d,title:c,headings:t,html:n};export{e as book,i as chapter,o as chapterTitle,r as default,t as headings,n as html,d as slug,c as title};
