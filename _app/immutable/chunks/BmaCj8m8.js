const t="backend-first-principles",e="auth",o="المصادقة والتصريح",n="oauth",r="OAuth 2.0 والتصريح",i=[{depth:2,id:"the-authorization-problem-مشكلة-التفويض",text:"The authorization problem (مشكلة التفويض)"},{depth:2,id:"the-four-roles-الأدوار-الأربعة",text:"The four roles (الأدوار الأربعة)"},{depth:2,id:"how-the-flow-runs-كيف-يجري-التدفق",text:"How the flow runs (كيف يجري التدفق)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],h=`<h2 id="the-authorization-problem-مشكلة-التفويض"><bdi>The authorization problem </bdi>(مشكلة التفويض)</h2>
<p>يعرض المؤلف حالة عملية: تطبيق سفر يريد أن يقرأ رسائل بريدك ليجد تذاكر رحلاتك. كيف يعطيه هذه القدرة دون أن تأتمنه على كلمة مرورك؟</p>
<p>لو أعطيته كلمة المرور لصار يملك حسابك كله، ولا سبيل إلى سحب ما أعطيته إلا بتغيير الكلمة في كل مكان، وهذا ما لا يُحتمل. فالمشكلة هي التفويض: كيف تمنح جهةً حقّ الوصول إلى جزءٍ من بياناتك، دون أن تمنحها هويتك؟</p>
<h2 id="the-four-roles-الأدوار-الأربعة"><bdi>The four roles </bdi>(الأدوار الأربعة)</h2>
<p>لحلّ ذلك قسّم <code>OAuth</code> العالم إلى أربعة أدوار:</p>
<ul>
<li><strong>مالك المورد</strong>: أنت، صاحب البيانات.</li>
<li><strong>العميل</strong>: التطبيق الذي يطلب الوصول.</li>
<li><strong>خادم المورد</strong>: الخدمة التي تحفظ بياناتك.</li>
<li><strong>خادم التصريح</strong>: الخدمة التي تصادقك وتصدر الرمز.</li>
</ul>
<p><img src="/arabic-cs-library/images/backend-first-principles/auth--oauth--roles.jpg" alt="رسم أدوار OAuth كما عرضه المؤلف: مالك المورد، والرمز، والعميل، وخادم التصريح"></p>
<h2 id="how-the-flow-runs-كيف-يجري-التدفق"><bdi>How the flow runs </bdi>(كيف يجري التدفق)</h2>
<p>يصادقك خادم التصريح، ثم يسألك: هل تسمح لهذا التطبيق بهذا النطاق من الوصول؟ فإن وافقت أصدر رمزًا، والتطبيق يعرضه على خادم المورد فيأتيه ما سُمح له به، لا كل شيء.</p>
<p>وما فعله <code>OAuth 2.0</code> أنه بسّط هذا كله برموز حامل: من حمل الرمز قُبل، فصارت التطبيقات أبسط في التنفيذ وأقل حماية في الوقت نفسه، لأن الرمز نفسه هو المفتاح. ثم تعدّدت التدفقات بحسب نوع الجهاز: تطبيق هاتف، أو موقع، أو خدمة بلا إنسان.</p>
<p>ويوضح المؤلف أن <code>OAuth</code> في جوهره للتصريح لا للمصادقة: يعطيك القدرة على الوصول، ويبقى السؤال «من أنت» في مكان آخر. ومن هنا احتاج الناس إلى طبقة مصادقة فوقه، وهو ما عُرف لاحقًا بـ<code>OpenID Connect</code>.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=A95rliroC8Q&amp;t=3540s">الفيديو على يوتيوب</a></li>
<li><a href="https://oauth.net/2/">عن OAuth 2.0</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7519.html">مواصفة JWT، RFC 7519</a></li>
</ul>
`,s={book:t,chapter:e,chapterTitle:o,slug:n,title:r,headings:i,html:h};export{t as book,e as chapter,o as chapterTitle,s as default,i as headings,h as html,n as slug,r as title};
