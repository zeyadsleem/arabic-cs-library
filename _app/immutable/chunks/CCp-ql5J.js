const e="backend-first-principles",t="layers",n="المعالجات والخدمات والمستودعات والوسطاء وسياق الطلب",i="request-context",s="سياق الطلب: ذاكرة تعيش بقدر الطلب",o=[{depth:2,id:"storage-scoped-to-one-request-تخزين-محدود-بطلب-واحد",text:"Storage scoped to one request (تخزين محدود بطلب واحد)"},{depth:2,id:"what-goes-in-it-ما-يوضع-فيه",text:"What goes in it (ما يوضع فيه)"},{depth:2,id:"a-warning-تحذير",text:"A warning (تحذير)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],r=`<h2 id="storage-scoped-to-one-request-تخزين-محدود-بطلب-واحد"><bdi>Storage scoped to one request </bdi>(تخزين محدود بطلب واحد)</h2>
<p>الخادم يستقبل آلاف الطلبات من آلاف العملاء في اللحظة نفسها. ولكل طلب سياقه: مخزن صغير، غالبًا أزواج مفتاح وقيمة، يعيش مع الطلب من أوله إلى آخره ثم يذهب.</p>
<p>والغرض منه أن تعبر المعلومة الحدود: وسيطة المصادقة تعرف من المستخدم، والمعالج يحتاج هذه المعرفة، والمستودع قد يحتاج معرّف التتبّع. فبدل أن تمرّر كل ذلك في وسائط كل دالّة، تضعه في السياق.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/layers--request-context--context.jpg" alt="عرض المؤلف لموضوع سياق الطلب، وهو يشرح أنه تخزين محدود بطلب واحد"></p>
<h2 id="what-goes-in-it-ما-يوضع-فيه"><bdi>What goes in it </bdi>(ما يوضع فيه)</h2>
<p>معرّف المستخدم، ودوره وصلاحياته، ومعرّف تتبّع يربط سجلات الطلب الواحد بعضها ببعض، ومهلة زمنية، وربما اتصال بقاعدة البيانات. وما لا يوضع فيه: حالة مشتركة بين الطلبات، أو شيء يُراد أن يبقى بعد الاستجابة.</p>
<h2 id="a-warning-تحذير"><bdi>A warning </bdi>(تحذير)</h2>
<p>السياق ليس ذاكرة عامة. إن وضعت فيه شيئًا يخصّ طلبًا آخر، أو اعتمدت عليه بعد رجوع الاستجابة، وقعت في خطأ يصعب اقتناصه لأنه يظهر تحت الحمل فقط. والقاعدة: ما يخصّ الطلب يعيش معه، وما يخصّ النظام يعيش في موضعه.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=hyc-7w3pee8&amp;t=3074s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Glossary/Middleware">تعريف البرمجيات الوسيطة على موقع MDN</a></li>
<li><a href="https://martinfowler.com/eaaCatalog/repository.html">نمط المستودع عند مارتن فاولر</a></li>
</ul>
`,a={book:e,chapter:t,chapterTitle:n,slug:i,title:s,headings:o,html:r};export{e as book,t as chapter,n as chapterTitle,a as default,o as headings,r as html,i as slug,s as title};
