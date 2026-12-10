const e="backend-first-principles",n="validation",a="التحقق من البيانات وتحويلها",t="kinds",i="قيد قاعدة البيانات وحده لا يكفي",d=[{depth:2,id:"what-happens-without-validation-ما-يحدث-بلا-تحقق",text:"What happens without validation (ما يحدث بلا تحقق)"},{depth:2,id:"the-difference-between-a-rejection-and-an-error-الفرق-بين-الرفض-والخطأ",text:"The difference between a rejection and an error (الفرق بين الرفض والخطأ)"},{depth:2,id:"three-degrees-of-validation-ثلاث-درجات-للتحقق",text:"Three degrees of validation (ثلاث درجات للتحقق)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],s=`<h2 id="what-happens-without-validation-ما-يحدث-بلا-تحقق"><bdi>What happens without validation </bdi>(ما يحدث بلا تحقق)</h2>
<p>يعرض المؤلف حالة: العميل يرسل اسم كتاب، فيصل إلى المستودع، فينفّذ استعلام الإدخال. وفي القاعدة، عمود الاسم معرّف بنوع نصّي لا يقبل الفراغ. فإن أرسل العميل رقمًا، رفضت القاعدة الإدخال، وعاد إلى المستخدم خطأ من الخادم: «حدث شيء غير متوقع».</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE TABLE</span> books (
  id   SERIAL <span class="hljs-keyword">PRIMARY KEY</span>,
  name TEXT <span class="hljs-keyword">NOT NULL</span>
);
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/validation--kinds--types.jpg" alt="رسم المؤلف: الطلب يصل إلى المتحكم ثم الخدمة ثم المستودع، والحمولة تحمل قيمة رقمية حيث يُنتظر نص"></p>
<h2 id="the-difference-between-a-rejection-and-an-error-الفرق-بين-الرفض-والخطأ"><bdi>The difference between a rejection and an error </bdi>(الفرق بين الرفض والخطأ)</h2>
<p>الخطأ من الخادم يعني أننا لم نتوقّع ما حدث، والمستخدم لا يدري ما يفعل. أما الرفض الصحيح فيقول: البيانات التي أرسلتها لا تحقق شرطنا، فأعد الإرسال بالصيغة الصحيحة. ورمز الحالة لذلك هو <code>400</code>.</p>
<p>ولهذا نتحقق عند المدخل، قبل أي عمل ذي أثر: نفحص البنية، والنوع، والحدود، ثم نمضي.</p>
<h2 id="three-degrees-of-validation-ثلاث-درجات-للتحقق"><bdi>Three degrees of validation </bdi>(ثلاث درجات للتحقق)</h2>
<p>يقسّم المؤلف التحقق إلى درجات: بنيوي، أي أن الحقول المطلوبة موجودة والشكل صحيح؛ ونوعي، أي أن القيمة من النوع المتوقع؛ ودلالي، أي أن القيمة معقولة في سياقها، كتاريخ لا يقع في المستقبل.</p>
<p>وكل درجة تحتاج فحصًا في مكانها، ولا تكفي واحدة عن الأخرى.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=qedj_JjjL-U&amp;t=660s">الفيديو على يوتيوب</a></li>
<li><a href="https://json-schema.org/">موقع JSON Schema الرسمي</a></li>
</ul>
`,r={book:e,chapter:n,chapterTitle:a,slug:t,title:i,headings:d,html:s};export{e as book,n as chapter,a as chapterTitle,r as default,d as headings,s as html,t as slug,i as title};
