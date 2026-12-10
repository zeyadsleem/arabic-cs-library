const e="backend-first-principles",t="auth",s="المصادقة والتصريح",n="stateful-and-stateless",a="ملفات الارتباط، والمصادقة ذات الحالة وبلا حالة، ومفاتيح الواجهة",i=[{depth:2,id:"the-two-pieces-stateful-and-stateless-القطعتان-ذات-حالة-وبلا-حالة",text:"The two pieces: stateful and stateless (القطعتان: ذات حالة وبلا حالة)"},{depth:2,id:"where-each-one-stands-أين-تقف-كل-واحدة",text:"Where each one stands (أين تقف كل واحدة)"},{depth:2,id:"the-interface-keys-مفاتيح-الواجهة",text:"The interface keys (مفاتيح الواجهة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],h=`<h2 id="the-two-pieces-stateful-and-stateless-القطعتان-ذات-حالة-وبلا-حالة"><bdi>The two pieces: stateful and stateless </bdi>(القطعتان: ذات حالة وبلا حالة)</h2>
<p>يقسم المؤلف المصادقة إلى نوعين. <strong>ذات حالة</strong>: يحتفظ الخادم بالجلسة في مخزن، ويسأل عنه في كل طلب. و<strong>بلا حالة</strong>: يتحقق من رمز موقّع، ولا يحتفظ بشيء.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/auth--stateful-and-stateless--stateless.jpg" alt="رسم المؤلف للنوع الثاني: بلا حالة، من العميل إلى الخادم إلى قاعدة البيانات"></p>
<h2 id="where-each-one-stands-أين-تقف-كل-واحدة"><bdi>Where each one stands </bdi>(أين تقف كل واحدة)</h2>
<p>المصادقة ذات الحالة تمنحك تحكمًا كاملًا: تملك الجلسة، فتستطيع إنهاءها في أي لحظة، وهذا ما تحتاجه التطبيقات التي تشترط إدارة جلسات صارمة. ويذكر المؤلف حالتين لا تُحلّان بغيرها: أن يُسرق الرمز ويطلب المستخدم إلغاء الوصول، وأن تُسرَّب البيانات ويجب إخراج الجميع فورًا.</p>
<p>والمصادقة بلا حالة أرخص في التوسّع، لأن الخادم لا يسأل مخزنًا مشتركًا، لكنها أصعب في الإبطال الفوري، لأن الرمز صالح حتى انتهاء مدته ما لم تُضف قائمة إبطال.</p>
<p>وفي كلتا الحالتين، ملف تعريف الارتباط هو الوعاء الذي يسافر فيه المعرّف أو الرمز من المتصفح إلى الخادم وبالعكس.</p>
<h2 id="the-interface-keys-مفاتيح-الواجهة"><bdi>The interface keys </bdi>(مفاتيح الواجهة)</h2>
<p>ثم يعرض نوعًا ثالثًا: مفتاح الواجهة البرمجية. يولّده المستخدم من واجهة الموقع بضغطة، فيحصل على سلسلة عشوائية يضعها في طلباته، فيعرف الخادم من يتكلم.</p>
<p>وموضعها الحقيقي أنظمة تتكلم مع أنظمة: أداة تريد أن تقرأ بياناتك آليًا، أو خدمة تريد أن تستدعي خدمة أخرى، بلا إنسان يضغط زرًا ولا شاشة يراها. ولهذا كانت مفاتيح الواجهة الحل في التواصل البرمجي المباشر.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=A95rliroC8Q&amp;t=2340s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7519.html">مواصفة JWT، RFC 7519</a></li>
<li><a href="https://oauth.net/2/">عن OAuth 2.0</a></li>
</ul>
`,r={book:e,chapter:t,chapterTitle:s,slug:n,title:a,headings:i,html:h};export{e as book,t as chapter,s as chapterTitle,r as default,i as headings,h as html,n as slug,a as title};
