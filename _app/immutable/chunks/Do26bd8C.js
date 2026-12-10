const s="backend-first-principles",a="object-storage-part-2",t="تخزين الكائنات: ما تحتاج معرفته، الجزء الثاني",n="browser-uploads",p="رفع الملفات الكبيرة من المتصفّح",e=[{depth:2,id:"الأجزاء-الخمسة-في-وقت-واحد",text:"الأجزاء الخمسة في وقت واحد"},{depth:2,id:"ما-يفعله-خادمك",text:"ما يفعله خادمك"},{depth:2,id:"الحالة-في-قاعدة-البيانات",text:"الحالة في قاعدة البيانات"},{depth:2,id:"المراجع",text:"المراجع"}],l=`<h2 id="الأجزاء-الخمسة-في-وقت-واحد">الأجزاء الخمسة في وقت واحد</h2>
<p>الملف الكبير لا يُرفع ككتلة واحدة، بل يُقسّم إلى أجزاء تُرفع بالتوازي. وفي الفيديو مثال عملي: خمسة أجزاء في وقت واحد، ويستطيع المتصفّح أن يستأنف الجزء الذي انقطع بدل أن يعيد الملف من أوله.</p>
<p>وهذا يقلّل الزمن كثيرًا، لأن الشبكة تستطيع أن تحمل عدة أجزاء في الوقت نفسه، ولأن إعادة المحاولة تصير على جزء واحد لا على الملف كله.</p>
<h2 id="ما-يفعله-خادمك">ما يفعله خادمك</h2>
<p>المتصفّح يرفع الأجزاء مباشرة إلى الحاوية. وخادمك لا يرى بايتات، لكنه يفعل ثلاثة أشياء بعد أن ينتهي المتصفّح: يُعلن اكتمال الرفع المتعدّد، ثم يتحقّق من الكائن، ثم يقلب الصفّ.</p>
<p>والخطوة الوسطى هي المهمّة: التحقّق من الكائن بطلب رؤوس يعيد الحجم ونوع المحتوى، لأن ما يقوله المتصفّح ليس دليلًا. فإن اختلف الحجم عمّا سمحت به، رفضت الصفّ ولم تعرضه.</p>
<pre><code class="language-js"><span class="hljs-comment">// بعد رفع الأجزاء من المتصفّح</span>
<span class="hljs-keyword">await</span> storage.<span class="hljs-title function_">completeMultipartUpload</span>({ key, uploadId, parts });
<span class="hljs-keyword">const</span> head = <span class="hljs-keyword">await</span> storage.<span class="hljs-title function_">headObject</span>({ key });
<span class="hljs-keyword">if</span> (head.<span class="hljs-property">contentLength</span> !== expected) <span class="hljs-keyword">throw</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Error</span>(<span class="hljs-string">&#x27;size mismatch&#x27;</span>);
<span class="hljs-keyword">await</span> db.<span class="hljs-property">uploads</span>.<span class="hljs-title function_">update</span>({ id }, { <span class="hljs-attr">status</span>: <span class="hljs-string">&#x27;ready&#x27;</span> });
</code></pre>
<h2 id="الحالة-في-قاعدة-البيانات">الحالة في قاعدة البيانات</h2>
<p>الصفّ يحمل معرّف الرفع، والمفتاح، والحالة. وهذه الحالة هي التي تجعل النظام صادقًا مع نفسه: ما لم يُقلب الصفّ، فالكائن موجود لكنه غير معتمد، ولا يعرضه أي مسار للمستخدم.</p>
<p>وللحالة أيضًا فائدة عند التنظيف: الصفوف المعلّقة القديمة تعني أجزاءً متروكة، فيمكن حذفها بدل أن تتراكم وتُحسب عليك في الفاتورة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage-part-2--browser-uploads--complete-flow.jpg" alt="رسم المؤلف على السبورة يكتب فيه المتصفّح وخادمك والحاوية وقاعدة البيانات، وبينها الخطوات: إعلان الاكتمال، ثم التحقّق، ثم قلب الصفّ"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=iWrVCxexUWY&amp;t=900s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html">الرفع المتعدّد الأجزاء في توثيق أمازون</a></li>
</ul>
`,c={book:s,chapter:a,chapterTitle:t,slug:n,title:p,headings:e,html:l};export{s as book,a as chapter,t as chapterTitle,c as default,e as headings,l as html,n as slug,p as title};
