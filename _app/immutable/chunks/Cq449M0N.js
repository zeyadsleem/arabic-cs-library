const e="backend-first-principles",t="object-storage",a="تخزين الكائنات: ما تحتاج معرفته، الجزء الأول",i="index",n="لماذا لا يكفي قرص الخادم",o=[{depth:2,id:"the-path-everyone-starts-with-when-uploading-a-file-المسار-الذي-يبدأ-به-كل-من-يرفع-ملفا",text:"The path everyone starts with when uploading a file (المسار الذي يبدأ به كل من يرفع ملفًا)"},{depth:2,id:"six-problems-that-appear-one-at-a-time-ست-مشكلات-تظهر-واحدة-واحدة",text:"Six problems that appear one at a time (ستّ مشكلات تظهر واحدة واحدة)"},{depth:2,id:"what-the-platform-does-instead-of-you-ما-تفعله-المنصة-بدلا-منك",text:"What the platform does instead of you (ما تفعله المنصّة بدلًا منك)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],s=`<h2 id="the-path-everyone-starts-with-when-uploading-a-file-المسار-الذي-يبدأ-به-كل-من-يرفع-ملفا"><bdi>The path everyone starts with when uploading a file </bdi>(المسار الذي يبدأ به كل من يرفع ملفًا)</h2>
<p>المستخدم يختار صورة، يرسلها النموذج، فتصل إلى الخادم، فيقرأها من الطلب ويكتبها على قرصه المحلّي، ثم يحفظ في قاعدة البيانات مسارها. ويبدو هذا كاملًا: الملف موجود، والمسار محفوظ، والصفحة تعرضه.</p>
<p>والمشكلة أن هذا التصميم يفترض أن الخادم جهاز ثابت يعيش في مكانه، وأن ما يُكتب عليه يبقى. وكلاهما غير صحيح في أي نشر حديث.</p>
<h2 id="six-problems-that-appear-one-at-a-time-ست-مشكلات-تظهر-واحدة-واحدة"><bdi>Six problems that appear one at a time </bdi>(ستّ مشكلات تظهر واحدة واحدة)</h2>
<p>الأولى أن القرص مؤقّت: الحاوية أو النسخة تُستبدل عند كل نشر، وما كُتب على قرصها يذهب معها. الثانية أن التوسيع الأفقي يفكّك الملف: يُكتب على نسخة، والطلب التالي يذهب إلى أخرى فلا يجده.</p>
<p>والثالثة أن القرص حجمه ثابت: لا تضيف قرصًا إلى قرص، بل تُهاجر إلى قرص أكبر، وهو عمل يتكرّر كلما كبرت البيانات. والرابعة المتانة: قرص واحد يعني أن فقدانه فقدان كل ما عليه، بلا نسخة تُستعاد.</p>
<p>والخامسة أن التنزيل يستهلك عاملًا: ملف كبير يُقرأ ويُرسل يمسك خيطًا حتى ينتهي، فتصير خدمة الملفات منافسًا لمعالجة الطلبات. والسادسة أن الملف والصفّ لا يُكتبان في معاملة واحدة: قد ينجح حفظ الصفّ في قاعدة البيانات ويفشل كتابة الملف، فتشير قاعدة البيانات إلى مسار لا وجود له.</p>
<h2 id="what-the-platform-does-instead-of-you-ما-تفعله-المنصة-بدلا-منك"><bdi>What the platform does instead of you </bdi>(ما تفعله المنصّة بدلًا منك)</h2>
<p>تخزين الكائنات يحلّ الستة معًا: الملفات خارج النسخ، والوصول إليها عبر الشبكة من أي نسخة، والحجم ينمو بلا هجرة، والمتانة مضمونة بالنسخ الداخلي، والتنزيل لا يستهلك خادمك، والكتابة تصير خطوة واحدة يمكن التحقّق من نجاحها قبل حفظ الصفّ.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage--index--disk-problems.jpg" alt="رسم المؤلف على السبورة يكتب فيه قائمة المشكلات الستّ، وكلها معلّمة بنجاح ما عدا المعاملات"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=Ie0TjKI9cDI&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html">مقدّمة إلى إس ثري في توثيق أمازون</a></li>
</ul>
`,p={book:e,chapter:t,chapterTitle:a,slug:i,title:n,headings:o,html:s};export{e as book,t as chapter,a as chapterTitle,p as default,o as headings,s as html,i as slug,n as title};
