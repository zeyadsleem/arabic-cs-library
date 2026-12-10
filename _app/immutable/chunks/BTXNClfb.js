const n="backend-first-principles",s="validation",t="التحقق من البيانات وتحويلها",a="kinds",e="قيد قاعدة البيانات وحده لا يكفي",i=[{depth:2,id:"ما-يحدث-بلا-تحقق",text:"ما يحدث بلا تحقق"},{depth:2,id:"الفرق-بين-الرفض-والخطأ",text:"الفرق بين الرفض والخطأ"},{depth:2,id:"ثلاث-درجات-للتحقق",text:"ثلاث درجات للتحقق"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="ما-يحدث-بلا-تحقق">ما يحدث بلا تحقق</h2>
<p>يعرض المؤلف حالة: العميل يرسل اسم كتاب، فيصل إلى المستودع، فينفّذ استعلام الإدخال. وفي القاعدة، عمود الاسم معرّف بنوع نصّي لا يقبل الفراغ. فإن أرسل العميل رقمًا، رفضت القاعدة الإدخال، وعاد إلى المستخدم خطأ من الخادم: «حدث شيء غير متوقع».</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE TABLE</span> books (
  id   SERIAL <span class="hljs-keyword">PRIMARY KEY</span>,
  name TEXT <span class="hljs-keyword">NOT NULL</span>
);
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/validation--kinds--types.jpg" alt="رسم المؤلف: الطلب يصل إلى المتحكم ثم الخدمة ثم المستودع، والحمولة تحمل قيمة رقمية حيث يُنتظر نص"></p>
<h2 id="الفرق-بين-الرفض-والخطأ">الفرق بين الرفض والخطأ</h2>
<p>الخطأ من الخادم يعني أننا لم نتوقّع ما حدث، والمستخدم لا يدري ما يفعل. أما الرفض الصحيح فيقول: البيانات التي أرسلتها لا تحقق شرطنا، فأعد الإرسال بالصيغة الصحيحة. ورمز الحالة لذلك هو <code>400</code>.</p>
<p>ولهذا نتحقق عند المدخل، قبل أي عمل ذي أثر: نفحص البنية، والنوع، والحدود، ثم نمضي.</p>
<h2 id="ثلاث-درجات-للتحقق">ثلاث درجات للتحقق</h2>
<p>يقسّم المؤلف التحقق إلى درجات: بنيوي، أي أن الحقول المطلوبة موجودة والشكل صحيح؛ ونوعي، أي أن القيمة من النوع المتوقع؛ ودلالي، أي أن القيمة معقولة في سياقها، كتاريخ لا يقع في المستقبل.</p>
<p>وكل درجة تحتاج فحصًا في مكانها، ولا تكفي واحدة عن الأخرى.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=qedj_JjjL-U&amp;t=660s">الفيديو على يوتيوب</a></li>
<li><a href="https://json-schema.org/">موقع JSON Schema الرسمي</a></li>
</ul>
`,d={book:n,chapter:s,chapterTitle:t,slug:a,title:e,headings:i,html:p};export{n as book,s as chapter,t as chapterTitle,d as default,i as headings,p as html,a as slug,e as title};
