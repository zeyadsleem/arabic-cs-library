const s="backend-first-principles",n="object-storage-part-2",a="تخزين الكائنات: ما تحتاج معرفته، الجزء الثاني",e="downloads-and-cdn",t="التنزيل: من يوقّع ومن يخدم",p=[{depth:2,id:"المشكلة-بعد-أن-يرفع-الملف",text:"المشكلة بعد أن يُرفع الملف"},{depth:2,id:"الفرق-بين-اليوم-وعلى-النطاق",text:"الفرق بين اليوم وعلى النطاق"},{depth:2,id:"كيف-تختار",text:"كيف تختار"},{depth:2,id:"المراجع",text:"المراجع"}],c=`<h2 id="المشكلة-بعد-أن-يرفع-الملف">المشكلة بعد أن يُرفع الملف</h2>
<p>الملف صار في الحاوية، والحاوية خاصة. فكيف يُنزّله المستخدم؟ الجواب المعتاد: رابط موقّع صالح لمدّة قصيرة، كالذي استُخدم في الرفع لكن في الاتجاه المعاكس.</p>
<p>وهذا يعمل، لكنه يعني أن كل تنزيل يمرّ بحسابك: كل طلب يصل إلى خادمك ليأخذ توقيعًا، ثم يذهب إلى التخزين. فإذا كان الملف يُنزَّل آلاف المرّات في الساعة، صار خادمك يخدم التوقيعات لا العمل.</p>
<h2 id="الفرق-بين-اليوم-وعلى-النطاق">الفرق بين اليوم وعلى النطاق</h2>
<p>في الفيديو مقارنة صريحة. اليوم: خادمك يوقّع، كل طلب يصل إليك، وأنت تتحكّم في ترويسات الكاش. وعلى النطاق: شبكة الحافّة توقّع، والطلب يتوقّف عند الحافّة، والشبكة تتحكّم في كاشها.</p>
<p>والحافّة هنا ليست غموضًا: أجهزة صغيرة موضوعة في نقاط الشبكة حول العالم، قريبة من المستخدم. فالتنزيل لا يعود إلى مركز واحد في القارة الأخرى.</p>
<pre><code class="language-js"><span class="hljs-comment">// خادمك يوقّع تنزيلًا صالحًا لدقائق</span>
<span class="hljs-keyword">const</span> url = <span class="hljs-keyword">await</span> storage.<span class="hljs-title function_">presignGet</span>(key, { <span class="hljs-attr">expiresIn</span>: <span class="hljs-number">300</span> });
res.<span class="hljs-title function_">json</span>({ url });

<span class="hljs-comment">// وعلى النطاق: الحافّة توقّع، والطلب لا يصل إليك</span>
<span class="hljs-comment">// CDN signed URL, cache controlled at the edge</span>
</code></pre>
<h2 id="كيف-تختار">كيف تختار</h2>
<p>القاعدة: ما دام الحجم صغيرًا والطلب قليلًا، يكفي التوقيع من خادمك. وحين يصير الملف يُنزَّل كثيرًا، أو حين يكون المستخدمون موزّعين جغرافيًّا، يصير التوقيع من الحافّة أرخص وأسرع.</p>
<p>والمهم أن تفهم ما تدفعه في الحالتين: عندك تدفع حسابًا وزمن استجابة عند كل طلب، وعند الحافّة تدفع مقابل خدمة توزّع، وتكسب زمنًا وكلفة خروج أقل.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage-part-2--downloads-and-cdn--edge-signs.jpg" alt="رسم المؤلف على السبورة يكتب فيه مقارنة: اليوم يوقّع خادمك وكل طلب يصل إليك، وعلى النطاق توقّع الحافّة ويتوقّف الطلب عندها"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=iWrVCxexUWY&amp;t=1650s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Range_requests">طلب أجزاء من المورد في توثيق الويب</a></li>
</ul>
`,l={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:p,html:c};export{s as book,n as chapter,a as chapterTitle,l as default,p as headings,c as html,e as slug,t as title};
