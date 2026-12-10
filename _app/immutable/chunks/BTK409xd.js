const e="backend-first-principles",t="object-storage",s="تخزين الكائنات: ما تحتاج معرفته، الجزء الأول",n="keys-and-prefixes",i="مفاتيح لا مجلدات",a=[{depth:2,id:"what-the-system-actually-stores-ما-يخزنه-النظام-فعلا",text:"What the system actually stores (ما يخزّنه النظام فعلًا)"},{depth:2,id:"why-this-matters-in-design-لماذا-يهم-هذا-في-التصميم",text:"Why this matters in design (لماذا يهمّ هذا في التصميم)"},{depth:2,id:"naming-by-fingerprint-التسمية-بالبصمة",text:"Naming by fingerprint (التسمية بالبصمة)"},{depth:2,id:"the-empty-folder-المجلد-الفارغ",text:"The empty folder (المجلّد الفارغ)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],p=`<h2 id="what-the-system-actually-stores-ما-يخزنه-النظام-فعلا"><bdi>What the system actually stores </bdi>(ما يخزّنه النظام فعلًا)</h2>
<p>في تخزين الكائنات لا يوجد مجلّد ولا مسار: يوجد مفتاح نصّي، وبايتات، وبيانات وصفية صغيرة. كل ما تظنّه شجرة هو اتفاق على شكل المفتاح.</p>
<p>فالمفتاح <code>uploads/2026/cat.png</code> ليس ثلاثة مجلّدات وملفًا، بل سلسلة واحدة فيها شرطات مائلة. وحين تطلب القائمة ببادئة وفاصل، يعيدك النظام بما يسمّى البادئات المشتركة، فتعرضها كأنها مجلّدات.</p>
<h2 id="why-this-matters-in-design-لماذا-يهم-هذا-في-التصميم"><bdi>Why this matters in design </bdi>(لماذا يهمّ هذا في التصميم)</h2>
<p>لأن شكل المفتاح يحدّد كيف تتوزّع البيانات على الأقراص داخل المنصّة. المفتاح الذي يبدأ بجزء عشوائي يتوزّع جيّدًا، والمفتاح الذي يبدأ بمقدّمة ثابتة لكل المستخدمين قد يجعل التوزيع غير متوازن.</p>
<p>ومن هنا قاعدتان: ضع الجزء العشوائي في أوّل المفتاح لا في آخره، ولا تعتمد على أنّ المنصّة ستعيد التوزيع نيابة عنك عند كل نموّ.</p>
<pre><code class="language-bash"><span class="hljs-comment"># البادئة تعطي ما يشبه المجلّدات</span>
aws s3 <span class="hljs-built_in">ls</span> s3://bucket/uploads/2026/

<span class="hljs-comment"># المفتاح كاملًا، ولا شيء يشبه المجلّد في التخزين</span>
aws s3 <span class="hljs-built_in">cp</span> report.pdf s3://bucket/uploads/2026/report.pdf
</code></pre>
<h2 id="naming-by-fingerprint-التسمية-بالبصمة"><bdi>Naming by fingerprint </bdi>(التسمية بالبصمة)</h2>
<p>أفضل تصميم للمفاتيح في المحتوى الثابت أن يكون المفتاح بصمة محتواه. فيصير كل إصدار ملفًّا جديدًا بمفتاح جديد، ولا تبقى مسألة إبطال: القديم يبقى مفتاحًا آخر لا يطلبه أحد، ويمكن حذفه أو ترك عمره ينتهي.</p>
<p>وهذا يخدم الكاش أيضًا: عنوان جديد لا يعني نسخة قديمة، فلا حاجة إلى انتظار انتهاء صلاحية شيء لم يتغيّر عنوانه.</p>
<h2 id="the-empty-folder-المجلد-الفارغ"><bdi>The empty folder </bdi>(المجلّد الفارغ)</h2>
<p>آخر تفصيل: لأن المجلّدات غير موجودة، فالمجلّد الفارغ غير موجود أيضًا. بعض الأدوات تخلقه بحيلة: كائن حجمه صفر ينتهي مفتاحه بشرطة مائلة. تعمل الحيلة، لكنها تكشف الحقيقة: ما تحسبه بنية هو تسمية.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage--keys-and-prefixes--no-folders.jpg" alt="رسم المؤلف على السبورة يكتب فيه بخط أحمر: لا مجلّدات ولا أدلّة، ويشرح أن المفاتيح مسطّحة"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=Ie0TjKI9cDI&amp;t=2100s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html">مقدّمة إلى إس ثري في توثيق أمازون</a></li>
</ul>
`,r={book:e,chapter:t,chapterTitle:s,slug:n,title:i,headings:a,html:p};export{e as book,t as chapter,s as chapterTitle,r as default,a as headings,p as html,n as slug,i as title};
