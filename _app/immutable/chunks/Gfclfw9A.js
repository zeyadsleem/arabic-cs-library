const e="backend-first-principles",t="object-storage-part-2",s="تخزين الكائنات: ما تحتاج معرفته، الجزء الثاني",n="ranges-and-streaming",a="الأجزاء والبثّ: الملف ليس كتلة واحدة",r=[{depth:2,id:"requesting-part-of-a-file-طلب-جزء-من-الملف",text:"Requesting part of a file (طلب جزء من الملف)"},{depth:2,id:"every-part-is-its-own-object-كل-جزء-كائن-مستقل",text:"Every part is its own object (كل جزء كائن مستقل)"},{depth:2,id:"what-that-means-for-your-design-ما-يعنيه-ذلك-لتصميمك",text:"What that means for your design (ما يعنيه ذلك لتصميمك)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="requesting-part-of-a-file-طلب-جزء-من-الملف"><bdi>Requesting part of a file </bdi>(طلب جزء من الملف)</h2>
<p>بروتوكول النقل يسمح للعميل أن يطلب مدى محدّدًا من البايتات لا الملف كله. فيطلب من البايت الأول إلى المليون، ثم من المليون إلى الثاني. وهذا ما يجعل المشاهدة تبدأ قبل انتهاء التنزيل، ويجعل الاستئناف ممكنًا بعد انقطاع.</p>
<p>وهذه الميزة موجودة في التخزين نفسه: يمكنك أن تجلب مدى من كائن كبير دون أن تجلب الكائن كله.</p>
<pre><code class="language-bash">curl -H <span class="hljs-string">&#x27;Range: bytes=0-1048575&#x27;</span> https://cdn.example.com/video/seg0001.ts -o part1
curl -H <span class="hljs-string">&#x27;Range: bytes=1048576-&#x27;</span>  https://cdn.example.com/video/seg0001.ts -o part2
</code></pre>
<h2 id="every-part-is-its-own-object-كل-جزء-كائن-مستقل"><bdi>Every part is its own object </bdi>(كل جزء كائن مستقل)</h2>
<p>في الفيديو مثال أوضح من الشرح: ملف فيديو مقسّم إلى مقاطع بأسماء مثل مقطع بدقّة عالية وآخر بدقّة أقل، وملف فهرس يسمّى الدليل. ولا شيء يتغيّر في جانب التخزين: كل مقطع كائن عادي، والفهرس كائن عادي.</p>
<p>والفائدة أن المقاطع تُخزَّن وتُخدَم مستقلّة: مشغّل الفيديو يطلب المقطع التالي حين يحتاجه، ولا ينزّل الفيلم كله.</p>
<h2 id="what-that-means-for-your-design-ما-يعنيه-ذلك-لتصميمك"><bdi>What that means for your design </bdi>(ما يعنيه ذلك لتصميمك)</h2>
<p>يعني أن «الملف الكبير» ليس شيئًا واحدًا في نظر نظامك: يمكن تقسيمه عند الرفع، وتخزين مقاطعه، وخدمة كل مقطع برابط موقّع أو عبر الحافّة، وحساب كلفته جزءًا جزءًا.</p>
<p>ويعني أيضًا أن الحذف والتحديث يصيران عملية على مجموعة مفاتيح، لا على ملف واحد. وهذا يدفعك إلى تسمية مفاتيحك بمبادئة واضحة لكل ملف، حتى تستطيع أن تعمل على مجموعته كوحدة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage-part-2--ranges-and-streaming--segments.jpg" alt="لقطة من الفيديو تظهر مفاتيح مقاطع الفيديو في الحاوية وملف الفهرس، وتعليقًا يقول إن كل مقطع كائن مستقل"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=iWrVCxexUWY&amp;t=2400s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Range_requests">طلب أجزاء من المورد في توثيق الويب</a></li>
</ul>
`,p={book:e,chapter:t,chapterTitle:s,slug:n,title:a,headings:r,html:i};export{e as book,t as chapter,s as chapterTitle,p as default,r as headings,i as html,n as slug,a as title};
