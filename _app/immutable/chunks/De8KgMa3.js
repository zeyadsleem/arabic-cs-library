const e="backend-first-principles",s="object-storage-part-2",n="تخزين الكائنات: ما تحتاج معرفته، الجزء الثاني",t="downloads-and-cdn",a="التنزيل: من يوقّع ومن يخدم",o=[{depth:2,id:"the-problem-after-the-file-is-uploaded-المشكلة-بعد-أن-يرفع-الملف",text:"The problem after the file is uploaded (المشكلة بعد أن يُرفع الملف)"},{depth:2,id:"the-difference-between-today-and-at-scale-الفرق-بين-اليوم-وعلى-النطاق",text:"The difference between today and at scale (الفرق بين اليوم وعلى النطاق)"},{depth:2,id:"how-to-choose-كيف-تختار",text:"How to choose (كيف تختار)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],d=`<h2 id="the-problem-after-the-file-is-uploaded-المشكلة-بعد-أن-يرفع-الملف"><bdi>The problem after the file is uploaded </bdi>(المشكلة بعد أن يُرفع الملف)</h2>
<p>الملف صار في الحاوية، والحاوية خاصة. فكيف يُنزّله المستخدم؟ الجواب المعتاد: رابط موقّع صالح لمدّة قصيرة، كالذي استُخدم في الرفع لكن في الاتجاه المعاكس.</p>
<p>وهذا يعمل، لكنه يعني أن كل تنزيل يمرّ بحسابك: كل طلب يصل إلى خادمك ليأخذ توقيعًا، ثم يذهب إلى التخزين. فإذا كان الملف يُنزَّل آلاف المرّات في الساعة، صار خادمك يخدم التوقيعات لا العمل.</p>
<h2 id="the-difference-between-today-and-at-scale-الفرق-بين-اليوم-وعلى-النطاق"><bdi>The difference between today and at scale </bdi>(الفرق بين اليوم وعلى النطاق)</h2>
<p>في الفيديو مقارنة صريحة. اليوم: خادمك يوقّع، كل طلب يصل إليك، وأنت تتحكّم في ترويسات الكاش. وعلى النطاق: شبكة الحافّة توقّع، والطلب يتوقّف عند الحافّة، والشبكة تتحكّم في كاشها.</p>
<p>والحافّة هنا ليست غموضًا: أجهزة صغيرة موضوعة في نقاط الشبكة حول العالم، قريبة من المستخدم. فالتنزيل لا يعود إلى مركز واحد في القارة الأخرى.</p>
<pre><code class="language-js"><span class="hljs-comment">// خادمك يوقّع تنزيلًا صالحًا لدقائق</span>
<span class="hljs-keyword">const</span> url = <span class="hljs-keyword">await</span> storage.<span class="hljs-title function_">presignGet</span>(key, { <span class="hljs-attr">expiresIn</span>: <span class="hljs-number">300</span> });
res.<span class="hljs-title function_">json</span>({ url });

<span class="hljs-comment">// وعلى النطاق: الحافّة توقّع، والطلب لا يصل إليك</span>
<span class="hljs-comment">// CDN signed URL, cache controlled at the edge</span>
</code></pre>
<h2 id="how-to-choose-كيف-تختار"><bdi>How to choose </bdi>(كيف تختار)</h2>
<p>القاعدة: ما دام الحجم صغيرًا والطلب قليلًا، يكفي التوقيع من خادمك. وحين يصير الملف يُنزَّل كثيرًا، أو حين يكون المستخدمون موزّعين جغرافيًّا، يصير التوقيع من الحافّة أرخص وأسرع.</p>
<p>والمهم أن تفهم ما تدفعه في الحالتين: عندك تدفع حسابًا وزمن استجابة عند كل طلب، وعند الحافّة تدفع مقابل خدمة توزّع، وتكسب زمنًا وكلفة خروج أقل.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage-part-2--downloads-and-cdn--edge-signs.jpg" alt="رسم المؤلف على السبورة يكتب فيه مقارنة: اليوم يوقّع خادمك وكل طلب يصل إليك، وعلى النطاق توقّع الحافّة ويتوقّف الطلب عندها"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=iWrVCxexUWY&amp;t=1650s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Range_requests">طلب أجزاء من المورد في توثيق الويب</a></li>
</ul>
`,c={book:e,chapter:s,chapterTitle:n,slug:t,title:a,headings:o,html:d};export{e as book,s as chapter,n as chapterTitle,c as default,o as headings,d as html,t as slug,a as title};
