const e="backend-first-principles",t="layers",n="المعالجات والخدمات والمستودعات والوسطاء وسياق الطلب",r="index",s="ما يحدث داخل الخادم: دورة حياة الطلب",i=[{depth:2,id:"a-short-journey-many-never-see-رحلة-قصيرة-يجهلها-كثيرون",text:"A short journey many never see (رحلة قصيرة يجهلها كثيرون)"},{depth:2,id:"the-boundaries-between-stages-الحدود-بين-المراحل",text:"The boundaries between stages (الحدود بين المراحل)"},{depth:2,id:"the-handler-the-service-and-the-repository-المعالج-والخدمة-والمستودع",text:"The handler, the service and the repository (المعالج والخدمة والمستودع)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],a=`<h2 id="a-short-journey-many-never-see-رحلة-قصيرة-يجهلها-كثيرون"><bdi>A short journey many never see </bdi>(رحلة قصيرة يجهلها كثيرون)</h2>
<p>بين وصول الطلب إلى الخادم ورجوع الاستجابة تمرّ أشياء كثيرة. وقد تكلم المؤلف عن دورة الطلب خارج الخادم، في الإرسال والاستقبال، وهذا الدرس عن داخله.</p>
<p>يصل الطلب إلى نظام التشغيل، فيوجّهه إلى المنفذ الذي يعمل عليه خادمك. ثم إلى نقطة الدخول، ثم إلى دوال تُنفّذ بالترتيب: تسجيل، وتحليل، ومطابقة مسار، ثم المعالج الذي يستدعي الخدمة، ثم المستودع، ثم يعود كل شيء في الاتجاه المعاكس حتى الاستجابة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/layers--index--lifecycle.jpg" alt="رسم المؤلف: العميل والخادم، وسهم الطلب وبروتوكول HTTP بينهما"></p>
<h2 id="the-boundaries-between-stages-الحدود-بين-المراحل"><bdi>The boundaries between stages </bdi>(الحدود بين المراحل)</h2>
<p>هذه المراحل ليست تفصيلًا داخليًا فحسب، بل حدود يمكن الوقوف عندها: نقطة دخول واحدة، ثم دوال تعبر الطلب، ثم مطابقة المسار، ثم معالج. وكل حدّ منها موضع صالح لوضع عمل مشترك بين الطلبات، أو لفحص شيء قبل أن يمضي الطلب.</p>
<h2 id="the-handler-the-service-and-the-repository-المعالج-والخدمة-والمستودع"><bdi>The handler, the service and the repository </bdi>(المعالج والخدمة والمستودع)</h2>
<p>المعالج يستقبل الطلب، ويأخذ منه ما يحتاج، ويتحقق ويحوّل، ثم يستدعي الخدمة. والخدمة تنفّذ منطق العمل، وتستعين بالمستودع في قاعدة البيانات. ثم يعود الناتج إلى المعالج فيصوغه في استجابة. وهذا التقسيم نفسه يعود في كل واجهة تكتبها، بأسماء مختلفة قليلًا.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=hyc-7w3pee8&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://martinfowler.com/eaaCatalog/repository.html">نمط المستودع عند مارتن فاولر</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Glossary/Middleware">تعريف البرمجيات الوسيطة على موقع MDN</a></li>
</ul>
`,h={book:e,chapter:t,chapterTitle:n,slug:r,title:s,headings:i,html:a};export{e as book,t as chapter,n as chapterTitle,h as default,i as headings,a as html,r as slug,s as title};
