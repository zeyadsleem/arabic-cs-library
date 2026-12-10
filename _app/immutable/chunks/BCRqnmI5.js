const e="backend-first-principles",t="object-storage",n="تخزين الكائنات: ما تحتاج معرفته، الجزء الأول",i="conditional-writes",a="الكتابة المشروطة تمنع المحو الصامت",o=[{depth:2,id:"the-problem-of-two-clients-and-one-file-مشكلة-عميلين-وملف-واحد",text:"The problem of two clients and one file (مشكلة عميلين وملف واحد)"},{depth:2,id:"the-content-fingerprint-بصمة-المحتوى",text:"The content fingerprint (بصمة المحتوى)"},{depth:2,id:"create-only-if-absent-الإنشاء-بشرط-العدم",text:"Create only if absent (الإنشاء بشرط العدم)"},{depth:2,id:"what-you-get-ما-تحصل-عليه",text:"What you get (ما تحصل عليه)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],s=`<h2 id="the-problem-of-two-clients-and-one-file-مشكلة-عميلين-وملف-واحد"><bdi>The problem of two clients and one file </bdi>(مشكلة عميلين وملف واحد)</h2>
<p>تخيّل مستخدمين يحرّران الملف نفسه: كل واحد نزّل نسخة، وعدّلها على جهازه، ثم رفعها. الرفع الثاني يمحو الأول بلا اعتراض، ولا أحد يعرف أن عمله ذهب.</p>
<p>وهذا ليس خطأً نادرًا: هو نتيجة طبيعية لأن الكتابة في تخزين الكائنات استبدال كامل. فمن يرفع لا يقول «عدّل ما عندك»، بل يقول «اجعل هذا هو المحتوى».</p>
<h2 id="the-content-fingerprint-بصمة-المحتوى"><bdi>The content fingerprint </bdi>(بصمة المحتوى)</h2>
<p>لكل كائن بصمة تُحسب من بايتاته، تتغيّر كلما تغيّر محتواه. فإذا قرأت البصمة قبل التعديل، ثم أرفقتها مع الرفع، صار الرفع مشروطًا: نفّذ فقط إن كانت البصمة عندك ما تزال هي البصمة عندي.</p>
<p>فإن رفع أحد قبلك تغيّرت البصمة، ويُرفض رفعك بدل أن يمحو عمله صامتًا. عندها يقرأ عميلك النسخة الجديدة ويعيد دمجه.</p>
<pre><code class="language-bash"><span class="hljs-comment"># اقرأ البصمة</span>
aws s3api head-object --bucket bucket --key reports/q4.pdf --query ETag

<span class="hljs-comment"># ارفع فقط إن لم تتغيّر</span>
curl -X PUT -H <span class="hljs-string">&#x27;If-Match: &quot;a698131a...&quot;&#x27;</span> --upload-file q4.pdf   https://bucket.s3.amazonaws.com/reports/q4.pdf
</code></pre>
<h2 id="create-only-if-absent-الإنشاء-بشرط-العدم"><bdi>Create only if absent </bdi>(الإنشاء بشرط العدم)</h2>
<p>الشكل الثاني للشرط معاكس: أنشئ هذا الكائن فقط إن لم يكن موجودًا. يُكتب ذلك بترويسة تعني «لا تُنفّذ إن وُجد مفتاح بهذا الاسم»، فيصير الرفع الأول وحده ناجحًا، وما بعده يُرفض.</p>
<p>وهذا يحمي من حالة شائعة في المهامّ المتكرّرة: مهمّة تعمل مرتين بسبب إعادة محاولة، فتنشئ نسختين من الشيء نفسه.</p>
<h2 id="what-you-get-ما-تحصل-عليه"><bdi>What you get </bdi>(ما تحصل عليه)</h2>
<p>الفائدة المباشرة أن الكتابة الخاطئة صارت خطأً معلنًا لا محوًا صامتًا: من كتب على نسخة قديمة يعرف، فيقرّر. وهذا أرخص بكثير من محاولة استعادة نسخة سبقت الكتابة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage--conditional-writes--etag.jpg" alt="رسم المؤلف على السبورة يكتب فيه عميلين A وB، وسهمًا إلى الحاوية بترويسة شرط مطابقة البصمة"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=Ie0TjKI9cDI&amp;t=3800s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html">مقدّمة إلى إس ثري في توثيق أمازون</a></li>
</ul>
`,c={book:e,chapter:t,chapterTitle:n,slug:i,title:a,headings:o,html:s};export{e as book,t as chapter,n as chapterTitle,c as default,o as headings,s as html,i as slug,a as title};
