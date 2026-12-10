const t="backend-first-principles",e="object-storage-part-2",s="تخزين الكائنات: ما تحتاج معرفته، الجزء الثاني",i="cost-and-recap",a="الكلفة وخلاصة الجزء الثاني",n=[{depth:2,id:"the-limit-that-decides-the-design-الحد-الذي-يقرر-التصميم",text:"The limit that decides the design (الحدّ الذي يقرّر التصميم)"},{depth:2,id:"the-cost-is-not-storage-alone-الكلفة-ليست-التخزين-فقط",text:"The cost is not storage alone (الكلفة ليست التخزين فقط)"},{depth:2,id:"a-summary-of-what-was-built-خلاصة-ما-بني",text:"A summary of what was built (خلاصة ما بُني)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="the-limit-that-decides-the-design-الحد-الذي-يقرر-التصميم"><bdi>The limit that decides the design </bdi>(الحدّ الذي يقرّر التصميم)</h2>
<p>الرفع الواحد يتوقّف عند حدّ أقصى للحجم. في الفيديو مكتوب صراحة: ملف بحجم ستّة جيجابايت لا يُرفع برفع واحد، لأن الرفع الواحد يقف عند خمسة.</p>
<p>وهذا الحدّ ليس تفصيلًا تقنيًّا يُتجاوَز بالإعدادات، بل قيد في تصميم البروتوكول. ومنه جاءت الحلول الثلاثة التي بُنيت في هذا الجزء: الرفع المتعدّد الأجزاء للملفات الكبيرة، وطلب الأجزاء للتنزيل، وعدم تمرير التنزيل عبر خادمك.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage-part-2--cost-and-recap--large-files.jpg" alt="رسم المؤلف على السبورة يكتب فيه أن الرفع الواحد يقف عند خمسة جيجابايت، وقائمة: الرفع المتعدّد، وطلب الأجزاء، وعدم تمرير التنزيل، وكلفة الخروج"></p>
<h2 id="the-cost-is-not-storage-alone-الكلفة-ليست-التخزين-فقط"><bdi>The cost is not storage alone </bdi>(الكلفة ليست التخزين فقط)</h2>
<p>الفاتورة في تخزين الكائنات ثلاثة بنود: ما تخزّنه، وما تنزّله، وعدد العمليات. والبند الذي يفاجئ الناس هو التنزيل: كل بايت يخرج من الحاوية يُحسب، فمرور التنزيل عبر خادمك يضاعف الكلفة ويضيف زمنًا.</p>
<p>ومن هنا جاءت النصيحة المتكرّرة في الفيديو: لا تمرّر التنزيل عبر خادمك. دع المتصفّح يذهب إلى الحافّة أو إلى التخزين مباشرة، وخادمك يوقّع فقط.</p>
<h2 id="a-summary-of-what-was-built-خلاصة-ما-بني"><bdi>A summary of what was built </bdi>(خلاصة ما بُني)</h2>
<p>الجزء الأول أعطى الأساس: لماذا يخرج الملف من الخادم، وأنواع التخزين، والمفاتيح، والمتانة، والكتابة المشروطة، والرفع الموقّع. وهذا الجزء أضاف دورة الحياة الكاملة: معرّف الرفع وحالة الصفّ، والرفع المتعدّد من المتصفّح، والتنزيل عبر الحافّة، والأجزاء والبثّ.</p>
<p>وبقيت مسألة واحدة لم تُحلّ في هذه الجلسة، وهي التنظيف: من يحذف الأجزاء المتروكة والصفوف المعلّقة القديمة. وهي عمل دوري بسيط، لكنه الفرق بين فاتورة تحت السيطرة وفاتورة تنمو بلا سبب.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=iWrVCxexUWY&amp;t=2700s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html">مقدّمة إلى إس ثري في توثيق أمازون</a></li>
</ul>
`,c={book:t,chapter:e,chapterTitle:s,slug:i,title:a,headings:n,html:o};export{t as book,e as chapter,s as chapterTitle,c as default,n as headings,o as html,i as slug,a as title};
