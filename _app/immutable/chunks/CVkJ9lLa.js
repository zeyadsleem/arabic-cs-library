const e="backend-first-principles",n="concurrency",t="التزامن والتوازي: العمل المحظور بالمدخلات والمخرجات مقابل المحظور بالمعالج",i="index",s="التزامن ليس التوازي",r=[{depth:2,id:"waiting-is-most-of-the-work-الانتظار-هو-العمل-الغالب",text:"Waiting is most of the work (الانتظار هو العمل الغالب)"},{depth:2,id:"what-concurrency-means-معنى-التزامن",text:"What concurrency means (معنى التزامن)"},{depth:2,id:"what-parallelism-means-معنى-التوازي",text:"What parallelism means (معنى التوازي)"},{depth:2,id:"where-this-shows-up-in-your-background-أين-يظهر-ذلك-في-خلفيتك",text:"Where this shows up in your background (أين يظهر ذلك في خلفيتك)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],a=`<h2 id="waiting-is-most-of-the-work-الانتظار-هو-العمل-الغالب"><bdi>Waiting is most of the work </bdi>(الانتظار هو العمل الغالب)</h2>
<p>يبدأ المؤلف من رقم يصحّح الصورة: في تطبيق خلفي عادي يذهب أكثر من سبعين بالمئة من الزمن في انتظار المدخلات والمخرجات، أي انتظار الشبكة أو القرص أو قاعدة البيانات، لا في حساب.</p>
<p>فإذا كان المعالج يقف منتظرًا معظم الوقت، فإضافة نوى أكثر لا تحلّ شيئًا: النواة الفارغة تنتظر أيضًا. الحلّ أن يُشغل وقت الانتظار بعمل آخر، وهذه فكرة التزامن.</p>
<h2 id="what-concurrency-means-معنى-التزامن"><bdi>What concurrency means </bdi>(معنى التزامن)</h2>
<p>التزامن أن يبدأ الطلب «أ» استعلامًا في قاعدة البيانات، وقبل أن يعود الاستعلام يبدأ الطلب «ب» عملًا آخر، ثم يعود إلى «أ» حين تجهز نتيجته. المهم أن لا ينتظر شيء بلا عمل: الخيط الواحد يتنقّل بين مهامّ تنتظر.</p>
<p>والتزامن لا يعني أن أمرين يُنفَّذان في اللحظة نفسها؛ يعني أن إدارة الانتظار ذكية، فتتقاطع المهامّ بدل أن تتراصف.</p>
<h2 id="what-parallelism-means-معنى-التوازي"><bdi>What parallelism means </bdi>(معنى التوازي)</h2>
<p>التوازي شيء آخر: نواتان تنفّذان تعليمتين في اللحظة نفسها. وهذا يحتاج عتادًا، لا تنظيمًا. ولهذا يقول المؤلف إن التوازي شكل من أشكال التزامن، لكن ليس كل تزامن توازيًا.</p>
<p>والتمييز عملي: إن كان العمل محظورًا بالمدخلات والمخرجات فالتزامن وحده يكفي ويُضاعف الإنتاج بلا نوى إضافية. وإن كان محظورًا بالمعالج، كالترميز والتشفير ومعالجة الصور، فلا بدّ من نوى حقيقية، والتزامن وحده لن يختصر الحساب.</p>
<h2 id="where-this-shows-up-in-your-background-أين-يظهر-ذلك-في-خلفيتك"><bdi>Where this shows up in your background </bdi>(أين يظهر ذلك في خلفيتك)</h2>
<p>كل خادم ويب تبنيه اليوم يعتمد على أحد هذين النموذجين: خيوط كثيرة يتولّاها نظام التشغيل، أو حلقة أحداث واحدة تنتظر الأحداث. وفهم الفرق بينهما هو ما يجعل قرارًا مثل «كم نسخة أشغّل» قرارًا مبنيًّا على سبب لا على عادة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/concurrency--index--parallel-vs-concurrent.jpg" alt="رسم المؤلف على السبورة يكتب فيه كلمتي التوازي والتزامن، ويشرح أن التوازي يحتاج نوى بينما التزامن يدير الانتظار"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=bs9MEYRTA30&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://nodejs.org/en/learn/asynchronous-work/event-loop-timelines">نموذج حلقة الأحداث في توثيق نود</a></li>
</ul>
`,c={book:e,chapter:n,chapterTitle:t,slug:i,title:s,headings:r,html:a};export{e as book,n as chapter,t as chapterTitle,c as default,r as headings,a as html,i as slug,s as title};
