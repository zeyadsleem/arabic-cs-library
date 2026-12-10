const e="backend-first-principles",t="object-storage-part-2",a="تخزين الكائنات: ما تحتاج معرفته، الجزء الثاني",s="index",r="معرّف الرفع: خطوتان بدل خطوة",i=[{depth:2,id:"what-remains-from-the-first-part-ما-بقي-من-الجزء-الأول",text:"What remains from the first part (ما بقي من الجزء الأول)"},{depth:2,id:"the-authors-analogy-تشبيه-المؤلف",text:"The author's analogy (تشبيه المؤلف)"},{depth:2,id:"why-this-chapter-is-necessary-لماذا-هذا-الفصل-ضروري",text:"Why this chapter is necessary (لماذا هذا الفصل ضروري)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],n=`<h2 id="what-remains-from-the-first-part-ما-بقي-من-الجزء-الأول"><bdi>What remains from the first part </bdi>(ما بقي من الجزء الأول)</h2>
<p>في الجزء الأول عرفنا لماذا يخرج الملف من خادمك، وكيف يُوقّع رابط رفع مباشر، وكيف تُمنع الكتابة الصامتة. والسؤال الذي بقي: ماذا يحدث بين أن يبدأ المستخدم الرفع وأن ينتهي؟</p>
<p>الجواب ليس خطوة واحدة، بل خطوتان: مكان يُحجز فيه الملف، ثم إعلان أن الرفع تمّ. والفصل بينهما هو ما يجعل الانقطاع في المنتصف قابلًا للتعامل.</p>
<h2 id="the-authors-analogy-تشبيه-المؤلف"><bdi>The author's analogy </bdi>(تشبيه المؤلف)</h2>
<p>يشبّه المؤلف الأمر بما يحدث في إدارة النسخ: عندك شغل في المجلّد، ثم تُضيفه إلى منطقة التجهيز، ثم تُثبّته. والملف بين المرحلتين موجود، لكنه ليس نهائيًّا.</p>
<p>كذلك الملف المرفوع: هو في الحاوية، لكن الصفّ في قاعدة البيانات ما يزال معلّقًا. والصفّ المعلّق يعني: هذا الرفع لم يكتمل بعد، فلا تعتمده ولا تعرضه.</p>
<h2 id="why-this-chapter-is-necessary-لماذا-هذا-الفصل-ضروري"><bdi>Why this chapter is necessary </bdi>(لماذا هذا الفصل ضروري)</h2>
<p>لأن الرفع قد ينقطع بعد أول جزء، ولأن المتصفّح قد يُغلق، ولأن العملية قد تنجح عند التخزين ويفشل الإعلان عندك. ومع صفّ معلّق تستطيع أن تعرف ما لم يكتمل، وأن تنظّفه لاحقًا.</p>
<p>ولو كان الرفع خطوة واحدة، لكان كل انقطاع يعني إما صفًّا بلا ملف أو ملفًّا بلا صفّ، ولا طريقة للتمييز بين «لم يبدأ» و«بدأ ولم ينته».</p>
<pre><code class="language-text">working tree  -&gt; staged -&gt; committed
   upload        parts     the row flips to ready
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage-part-2--index--upload-id.jpg" alt="رسم المؤلف على السبورة يكتب فيه معرّف الرفع، وثلاث حالات: شغل قائم، ثم مجهّز، ثم مثبَّت، وتعليقًا يقول إن التغييرات مجهّزة لا مثبَّتة"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=iWrVCxexUWY&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html">الرفع المتعدّد الأجزاء في توثيق أمازون</a></li>
</ul>
`,h={book:e,chapter:t,chapterTitle:a,slug:s,title:r,headings:i,html:n};export{e as book,t as chapter,a as chapterTitle,h as default,i as headings,n as html,s as slug,r as title};
