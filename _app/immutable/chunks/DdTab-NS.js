const e="backend-first-principles",t="real-time",i="الخلفية في الزمن الحقيقي",s="connection-limits",n="حدود الاتصالات المفتوحة",c=[{depth:2,id:"a-socket-is-a-file-مقبس-هو-ملف",text:"A socket is a file (مقبس هو ملف)"},{depth:2,id:"the-arithmetic-that-decides-everything-الحساب-الذي-يقرر-كل-شيء",text:"The arithmetic that decides everything (الحساب الذي يقرّر كل شيء)"},{depth:2,id:"a-session-stuck-to-one-server-جلسة-ملتصقة-بخادم",text:"A session stuck to one server (جلسة ملتصقة بخادم)"},{depth:2,id:"what-follows-from-the-architecture-ما-يترتب-على-المعمارية",text:"What follows from the architecture (ما يترتّب على المعماريّة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="a-socket-is-a-file-مقبس-هو-ملف"><bdi>A socket is a file </bdi>(مقبس هو ملف)</h2>
<p>في نظام التشغيل، كل اتصال مفتوح مقبس، وكل مقبس ملف. وله واصف وحالة ومخزن مؤقّت. فحين تقول إن خادمك يخدم عشرة آلاف اتصال مفتوح، فأنت تقول إن لديه عشرة آلاف ملف مفتوح، ولكل منها ذاكرة.</p>
<p>وهذه الحقيقة البسيطة تشرح كل الحدود التي تظهر لاحقًا: حدّ الواصفات في النظام، وحدّ الذاكرة، وحدّ ما يستطيع خيط واحد أن يخدمه.</p>
<h2 id="the-arithmetic-that-decides-everything-الحساب-الذي-يقرر-كل-شيء"><bdi>The arithmetic that decides everything </bdi>(الحساب الذي يقرّر كل شيء)</h2>
<p>في الفيديو رقم واحد فقط، لا يحتاج إلى تجربة: تسعة آلاف وسبعمئة واثنان وخمسون بايتًا لكل اتصال. اضربه في مليون اتصال، تحصل على قرابة تسعة جيجابايت وثلاثة أرباع، قبل أن تُخزّن أي بيانات حقيقية.</p>
<p>والحساب يوضّح أن التحدّي ليس في البروتوكول، بل في الكلفة الثابتة لكل قناة مفتوحة، وفي ما تحمله كل قناة من حالة: من هو المستخدم، وأي غرفة، وآخر معرّف رآه.</p>
<pre><code class="language-text">per connection : ~9.7 KB
1,000,000 conns: ~9.75 GB  before any payload
</code></pre>
<h2 id="a-session-stuck-to-one-server-جلسة-ملتصقة-بخادم"><bdi>A session stuck to one server </bdi>(جلسة ملتصقة بخادم)</h2>
<p>وحين يصير لكل قناة حالة، تصير مشكلة توزيع: القناة تعيش على نسخة واحدة من خدمتك. فإن ذهب طلب لاحق إلى نسخة أخرى، لم تجد الحالة.</p>
<p>والحلّ الشائع أن يُلصق العميل بالنسخة نفسها مدة جلسته، فيصل كل شيء إلى النسخة التي تحمل حالته. وهذا يعمل، لكنه يقاوم التوسيع: النسخة التي تحمل أثقل الجلسات لا تُخفَّف بإضافة نسخة، لأن الجلسات لا تنتقل.</p>
<h2 id="what-follows-from-the-architecture-ما-يترتب-على-المعمارية"><bdi>What follows from the architecture </bdi>(ما يترتّب على المعماريّة)</h2>
<p>من هنا تبدأ القرارات الحقيقية: كم قناة تريد أن تحملها في نسخة واحدة، وكيف توزّعها، وماذا تفعل حين تسقط نسخة ومعها عشرات الآلاف من القنوات، وأين تُخزَّن الحالة حتى لا تكون رهينة نسخة واحدة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/real-time--connection-limits--per-connection.jpg" alt="رسم المؤلف على السبورة يكتب فيه حساب كلفة الاتصال: تسعة آلاف وسبعمئة واثنان وخمسون بايتًا مضروبة في مليون اتصال، والنتيجة قرابة تسعة جيجابايت"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wUQryt697cs&amp;t=1500s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API">مقدّمة إلى واجهة الويب سوكيت في توثيق الويب</a></li>
</ul>
`,r={book:e,chapter:t,chapterTitle:i,slug:s,title:n,headings:c,html:o};export{e as book,t as chapter,i as chapterTitle,r as default,c as headings,o as html,s as slug,n as title};
