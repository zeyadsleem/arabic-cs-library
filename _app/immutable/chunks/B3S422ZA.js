const e="backend-first-principles",t="object-storage",a="تخزين الكائنات: ما تحتاج معرفته، الجزء الأول",i="consistency-and-durability",n="المتانة والاتساق",s=[{depth:2,id:"the-durability-promise-وعد-المتانة",text:"The durability promise (وعد المتانة)"},{depth:2,id:"the-control-plane-and-the-data-plane-لوحة-التحكم-ولوحة-البيانات",text:"The control plane and the data plane (لوحة التحكّم ولوحة البيانات)"},{depth:2,id:"consistency-what-you-see-after-a-write-الاتساق-ما-تراه-بعد-الكتابة",text:"Consistency: what you see after a write (الاتساق: ما تراه بعد الكتابة)"},{depth:2,id:"durability-means-the-error-stays-too-المتانة-تعني-أن-الخطأ-يبقى-أيضا",text:"Durability means the error stays too (المتانة تعني أن الخطأ يبقى أيضًا)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],r=`<h2 id="the-durability-promise-وعد-المتانة"><bdi>The durability promise </bdi>(وعد المتانة)</h2>
<p>تخزين الكائنات يعدك بمتانة تُكتب بتسعة أرقام: أن يبقى الكائن احتمالًا شبه مؤكّد. وهذا الوعد لا يأتي من قرص واحد، بل من تكرار داخلي لا تراه.</p>
<p>والطريقة الشائعة ليست نسخ كل كائن ثلاث مرّات، فذلك يضاعف الكلفة ثلاثًا. بل تقسيم الكائن إلى أجزاء مع أجزاء تحقّق إضافية، بحيث يمكن إعادة بناء الكائن كاملًا من مجموعة جزئية من الأجزاء. فيوفّر ذلك مساحة كبيرة مقابل المتانة نفسها تقريبًا.</p>
<h2 id="the-control-plane-and-the-data-plane-لوحة-التحكم-ولوحة-البيانات"><bdi>The control plane and the data plane </bdi>(لوحة التحكّم ولوحة البيانات)</h2>
<p>يفصل المؤلف بين مستويين: لوحة تحكّم تُنشئ الحاويات وتضبط الأذونات، ولوحة بيانات تُخزّن الكائنات وتجلبها. والوعد بالمتانة يتعلّق بالبيانات، أما التغيّرات الإدارية فلها زمن انتشار أقصر وأثر مختلف.</p>
<h2 id="consistency-what-you-see-after-a-write-الاتساق-ما-تراه-بعد-الكتابة"><bdi>Consistency: what you see after a write </bdi>(الاتساق: ما تراه بعد الكتابة)</h2>
<p>سؤال الاتساق عملي: بعد أن أكتب كائنًا، هل يظهر في القائمة فورًا؟ وهل يقرأ أي طلب جديد النسخة الجديدة؟ في الأنظمة القديمة كانت هناك نافذة تأخير، وكان على من يبني عليها أن يتعامل مع «كتبتُه ولا أراه».</p>
<p>والمنصّات الحديثة صارت تعطي اتساقًا قويًّا للقراءة بعد الكتابة والقوائم، فصار الاعتماد على ذلك ممكنًا. لكن هذا لا يعني معاملة: العمليات على الكائنات ليست معاملات، ولا يوجد تراجع جماعي.</p>
<h2 id="durability-means-the-error-stays-too-المتانة-تعني-أن-الخطأ-يبقى-أيضا"><bdi>Durability means the error stays too </bdi>(المتانة تعني أن الخطأ يبقى أيضًا)</h2>
<p>تفصيل يبدو معاكسًا: إذا كتبت نسخة تالفة فوق كائن سليم، فالمتانة تحفظ التالف أيضًا. النظام يحفظ ما كتبته بأمانة، ولا يحكم على صحّته. فالحماية من الكتابة الخاطئة ليست من عمل التخزين، بل من عمل طبقة أعلى، وهذا موضوع الدرس القادم.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/object-storage--consistency-and-durability--data-plane.jpg" alt="رسم المؤلف على السبورة يكتب فيه أن البداية من لوحة البيانات، وأن السؤال الأول هو: هل تبقى هذه البيانات"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=Ie0TjKI9cDI&amp;t=2900s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html">مقدّمة إلى إس ثري في توثيق أمازون</a></li>
</ul>
`,o={book:e,chapter:t,chapterTitle:a,slug:i,title:n,headings:s,html:r};export{e as book,t as chapter,a as chapterTitle,o as default,s as headings,r as html,i as slug,n as title};
