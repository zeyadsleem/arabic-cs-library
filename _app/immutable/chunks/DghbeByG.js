const s="backend-first-principles",n="object-storage",a="تخزين الكائنات: ما تحتاج معرفته، الجزء الأول",t="presigned-uploads",p="الرفع المباشر برابط موقّع",e=[{depth:2,id:"لماذا-لا-يمر-الرفع-بخادمك",text:"لماذا لا يمرّ الرفع بخادمك"},{depth:2,id:"الفكرة-توقيع-لا-نقل",text:"الفكرة: توقيع لا نقل"},{depth:2,id:"الشروط-داخل-التوقيع",text:"الشروط داخل التوقيع"},{depth:2,id:"التفاصيل-التي-تنسى",text:"التفاصيل التي تنسى"},{depth:2,id:"المراجع",text:"المراجع"}],l=`<h2 id="لماذا-لا-يمر-الرفع-بخادمك">لماذا لا يمرّ الرفع بخادمك</h2>
<p>الطريقة الأولى التي يكتبها الناس: يرفع المتصفّح الملف إلى خادمك، وخادمك يرفعه إلى التخزين. وهي تعني أن الملف يمرّ في ذاكرة خادمك مرّتين، وأن خيطًا ينشغل بمئة ميغابايت حتى تنتهي.</p>
<p>وتحسينها بالبثّ يخفّف الذاكرة، لكنه يُبقي المشكلة الكبرى: كل بايت يمرّ عبر خادمك، وكل رفع بطيء يشغل عاملًا، وسقف حجم الرفع يصير سقفًا لخادمك.</p>
<h2 id="الفكرة-توقيع-لا-نقل">الفكرة: توقيع لا نقل</h2>
<p>الحلّ أن يفعل الخادم شيئًا واحدًا: يتأكّد من المستخدم، ويحدّد المفتاح مسبقًا، ثم يوقّع رابطًا صالحًا لمدّة قصيرة. المتصفّح يرفع إلى التخزين مباشرة بذلك الرابط، وخادمك لا يرى بايتات الملف.</p>
<p>والرابط الموقّع ليس تصريحًا مفتوحًا: التوقيع يحدّد العملية (رفع واحد)، والمفتاح، والمدّة (خمس دقائق مثلًا)، ولا يخرج أي اعتماد من الخادم إلى المتصفّح.</p>
<pre><code class="language-js"><span class="hljs-comment">// الخادم يوقّع، والمتصفّح يرفع</span>
<span class="hljs-keyword">const</span> key = <span class="hljs-string">\`u_<span class="hljs-subst">\${userId}</span>/avatar.png\`</span>;
<span class="hljs-keyword">const</span> url = <span class="hljs-keyword">await</span> storage.<span class="hljs-title function_">presignPut</span>(key, {
  <span class="hljs-attr">expiresIn</span>: <span class="hljs-number">300</span>,
  <span class="hljs-attr">conditions</span>: { <span class="hljs-attr">maxBytes</span>: <span class="hljs-number">5_000_000</span>, <span class="hljs-attr">contentType</span>: <span class="hljs-string">&#x27;image/&#x27;</span> }
});
res.<span class="hljs-title function_">json</span>({ url, key });
</code></pre>
<h2 id="الشروط-داخل-التوقيع">الشروط داخل التوقيع</h2>
<p>السؤال الذي يبدو خطيرًا: ما يمنع المستخدم من رفع ملف بحجم خُمسمئة ميغابايت إلى الرابط الموقّع؟ الجواب أن الشروط تُثبَّت في التوقيع نفسه: نطاق حجم، ونوع محتوى مسموح، وبادئة مفتاح تخصّ هذا المستخدم وحده.</p>
<p>فإن خالف الملف شرطًا رفض التخزين الرفع قبل أن يُخزَّن بايت واحد، ولم يصل إلى خادمك شيء.</p>
<h2 id="التفاصيل-التي-تنسى">التفاصيل التي تنسى</h2>
<p>بعد ذلك تفاصيل تشغيلية: أن يسمح التخزين بالطلبات من نطاق متصفّحك، وأن يكون اسم الملف ومفتاحه محدّدين سلفًا لا يختارهما العميل، وأن يُسجَّل في قاعدة البيانات نيّة الرفع قبل بدئه ثم يُؤكَّد بعد انتهائه، لأن الرفع قد ينقطع في منتصفه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage--presigned-uploads--architecture.jpg" alt="رسم المؤلف على السبورة يكتب فيه المتصفّح وخادمك والحاوية الخاصة، وتحت الطلب: عملية واحدة، مفتاح واحد، خمس دقائق، ولا اعتماد يخرج من الخادم"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=Ie0TjKI9cDI&amp;t=4230s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">مشاركة الموارد بين الأصول في توثيق الويب</a></li>
</ul>
`,c={book:s,chapter:n,chapterTitle:a,slug:t,title:p,headings:e,html:l};export{s as book,n as chapter,a as chapterTitle,c as default,e as headings,l as html,t as slug,p as title};
