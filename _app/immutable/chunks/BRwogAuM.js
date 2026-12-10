const e="backend-first-principles",t="real-time",a="الخلفية في الزمن الحقيقي",i="index",n="التحديث في الوقت الحقيقي: لماذا لا يكفي السؤال المتكرّر",o=[{depth:2,id:"the-problem-everyone-who-built-a-dashboard-knows-المشكلة-التي-يعرفها-كل-من-بنى-لوحة-تحكم",text:"The problem everyone who built a dashboard knows (المشكلة التي يعرفها كل من بنى لوحة تحكّم)"},{depth:2,id:"the-arithmetic-on-the-whiteboard-الحساب-على-السبورة",text:"The arithmetic on the whiteboard (الحساب على السبورة)"},{depth:2,id:"what-quotreal-timequot-actually-means-ما-يعنيه-في-الوقت-الحقيقي-فعلا",text:"What &quot;real time&quot; actually means (ما يعنيه «في الوقت الحقيقي» فعلًا)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],h=`<h2 id="the-problem-everyone-who-built-a-dashboard-knows-المشكلة-التي-يعرفها-كل-من-بنى-لوحة-تحكم"><bdi>The problem everyone who built a dashboard knows </bdi>(المشكلة التي يعرفها كل من بنى لوحة تحكّم)</h2>
<p>تريد أن يرى المستخدم التغيير لحظة حدوثه: مهمّة انتقلت إلى عمود آخر، رسالة وصلت، سعر تغيّر. وأبسط ما يخطر في البال أن يسأل المتصفّح الخادم كل ثانية: هل تغيّر شيء؟</p>
<p>يعمل هذا، ويبدو مقبولًا عند ثلاثة مستخدمين. ثم يبدأ الحساب: كل ثانية طلب لكل مستخدم، وأكثرها يعود بجواب واحد: لا شيء جديد.</p>
<h2 id="the-arithmetic-on-the-whiteboard-الحساب-على-السبورة"><bdi>The arithmetic on the whiteboard </bdi>(الحساب على السبورة)</h2>
<p>في الفيديو مثال صريح: متصفّحان يسألان على مدى ثلاث ثوانٍ، فأُرسل أربعة وعشرين طلبًا، منها اثنان فقط حملا تغييرًا فعليًّا، أي ثمانية بالمئة.</p>
<p>والنتيجة أن الطريقة صالحة لعدد صغير من المستخدمين، وغير صالحة لمنتج فيه آلاف الجلسات: الخادم يعمل بلا توقّف ليقول «لا جديد»، وقاعدة البيانات تُستجوب بلا داعٍ، والزمن الحقيقي الذي وُعد به المستخدم هو في الحقيقة تأخير ثانية كاملة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/real-time--index--polling-cost.jpg" alt="رسم المؤلف على السبورة يكتب فيه أربعة وعشرين طلبًا، اثنان منها فقط حملا تغييرًا، ومقارنة بين مستخدمين قليلين ومنتج بكامل حجمه"></p>
<h2 id="what-quotreal-timequot-actually-means-ما-يعنيه-في-الوقت-الحقيقي-فعلا"><bdi>What &quot;real time&quot; actually means </bdi>(ما يعنيه «في الوقت الحقيقي» فعلًا)</h2>
<p>ليس المطلوب أن يصير كل شيء فوريًّا، بل أن ينتقل التغيير من الخادم إلى المتصفّح دون أن يسأل المتصفّح. أي أن العلاقة تنقلب: بدل أن يسأل العميل، يخبره الخادم.</p>
<p>وهذا يفتح ثلاثة أشكال للاتصال، هي بقية هذا الفصل: أن يبقي العميل طلبًا مفتوحًا يستقبل بثًّا في اتجاه واحد، أو أن يرفع الاتصال إلى قناة ذات اتجاهين، ثم ما يترتّب على إبقاء ملايين الاتصالات مفتوحة من كلفة وتنسيق.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wUQryt697cs&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events">مقدّمة إلى الأحداث المُرسَلة من الخادم في توثيق الويب</a></li>
</ul>
`,r={book:e,chapter:t,chapterTitle:a,slug:i,title:n,headings:o,html:h};export{e as book,t as chapter,a as chapterTitle,r as default,o as headings,h as html,i as slug,n as title};
