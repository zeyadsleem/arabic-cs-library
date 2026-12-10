const e="backend-first-principles",t="scaling",n="توسيع الخلفية وهندسة الأداء: الجزء الأول",i="index",h="الزمن والتدفّق والنسب المئوية",o=[{depth:2,id:"the-journey-of-a-request-رحلة-الطلب",text:"The journey of a request (رحلة الطلب)"},{depth:2,id:"one-time-is-not-one-number-الزمن-الواحد-ليس-رقما-واحدا",text:"One time is not one number (الزمن الواحد ليس رقمًا واحدًا)"},{depth:2,id:"percentiles-read-the-tail-not-the-middle-النسب-المئوية-اقرأ-الذيل-لا-الوسط",text:"Percentiles: read the tail, not the middle (النسب المئوية: اقرأ الذيل لا الوسط)"},{depth:2,id:"throughput-how-much-you-finish-per-second-التدفق-كم-تنجز-في-الثانية",text:"Throughput: how much you finish per second (التدفّق: كم تنجز في الثانية)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],r=`<h2 id="the-journey-of-a-request-رحلة-الطلب"><bdi>The journey of a request </bdi>(رحلة الطلب)</h2>
<p>ابدأ من أبسط صورة: مستخدم يضغط زرًّا، فيسافر الطلب عبر الشبكة إلى خادمك، فيقرأ بيانات، ثم يعود بالاستجابة، ثم يرسمها المتصفّح. والزمن الذي يهمّ هو ما بين الضغط وظهور النتيجة، لا ما بين وصول الطلب وخروج الاستجابة فقط.</p>
<p>وهذا التمييز يغيّر ما تُحسّنه: قد يكون خادمك سريعًا والشبكة بطيئة، أو الخادم بطيئًا والمتصفّح ينتظر. ومن يقيس طرفًا واحدًا يصلح ما ليس معطلًا.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/scaling--index--numbers.jpg" alt="رسم المؤلف على السبورة يكتب فيه عشرة آلاف طلب في خمس ثوان، وهو يشرح العلاقة بين الحمل والزمن"></p>
<h2 id="one-time-is-not-one-number-الزمن-الواحد-ليس-رقما-واحدا"><bdi>One time is not one number </bdi>(الزمن الواحد ليس رقمًا واحدًا)</h2>
<p>الطلب نفسه لا يستغرق الزمن نفسه في كل مرة. مرة يُصيب الكاش فيعود في أجزاء من الثانية، ومرة يُخطئه فيذهب إلى القرص، ومرة يجد الخادم مشغولًا بخمسين طلبًا آخر فيطول الانتظار.</p>
<p>ولهذا فإن «متوسط الزمن» رقم مخادع: يمكن أن يكون مئة مللي ثانية ويخفي أن نصف المستخدمين انتظروا أقل من خمسين، وأن واحدًا من كل مئة انتظر ثواني. والمستخدم الذي ينتظر ثواني هو الذي يكتب شكوى.</p>
<h2 id="percentiles-read-the-tail-not-the-middle-النسب-المئوية-اقرأ-الذيل-لا-الوسط"><bdi>Percentiles: read the tail, not the middle </bdi>(النسب المئوية: اقرأ الذيل لا الوسط)</h2>
<p>من هنا تأتي النسب المئوية: أن تقول إن تسعين بالمئة من الطلبات أُنجزت تحت حدّ معيّن، وتسعة وتسعين بالمئة تحت حدّ أعلى. والنسبة الأخيرة هي التي تكشف الذيل الذي يشتكي منه الناس.</p>
<p>والذيل ليس حالة نادرة يمكن تجاهلها: من يقع فيه هم أصحاب العمليات الأثقل والأكثر تعقيدًا، وهم غالبًا أفضل عملائك. ولهذا يقول المؤلف إن تحسين المتوسط وحده لا يُحسّن تجربة أحد.</p>
<h2 id="throughput-how-much-you-finish-per-second-التدفق-كم-تنجز-في-الثانية"><bdi>Throughput: how much you finish per second </bdi>(التدفّق: كم تنجز في الثانية)</h2>
<p>الزمن يجيب «كم استغرق طلب واحد»، والتدفّق يجيب «كم طلبًا تنجز في الثانية». وهما مرتبطان: كلما زاد الحمل زاد الزمن، إلى أن يصل النظام إلى حدّه فلا يعود قادرًا على استقبال المزيد.</p>
<p>وتشبيه المؤلف لذلك محلّ بيع آيس كريم: في مساء هادئ تحصل على طلبك فورًا، وفي مساء مزدحم يصنع البائع كل قطعة في الثانيتين نفسيهما، لكنك تقف في الطابور. الصنع لم يبطؤ، الانتظار طال. والفرق بين الحالتين هو التدفّق.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=z7kt_p44rjs&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/Performance">أساسيات أداء الويب في توثيق الويب</a></li>
</ul>
`,s={book:e,chapter:t,chapterTitle:n,slug:i,title:h,headings:o,html:r};export{e as book,t as chapter,n as chapterTitle,s as default,o as headings,r as html,i as slug,h as title};
