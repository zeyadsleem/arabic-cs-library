const e="backend-first-principles",t="validation",r="التحقق من البيانات وتحويلها",n="index",s="أين تقع عملية التحقق في مسار الطلب",i=[{depth:2,id:"rules-not-features-قواعد-لا-ميزات",text:"Rules, not features (قواعد لا ميزات)"},{depth:2,id:"why-separate-the-controller-from-the-service-لماذا-فصل-المتحكم-عن-الخدمة",text:"Why separate the controller from the service (لماذا فصل المتحكم عن الخدمة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],a=`<h2 id="rules-not-features-قواعد-لا-ميزات"><bdi>Rules, not features </bdi>(قواعد لا ميزات)</h2>
<p>هذا الدرس ليس عن ميزة تُضاف إلى واجهتك، بل عن قواعد تحملها في ذهنك وأنت تصمّمها. والغرض منها شيئان: سلامة البيانات، وأمن النظام. ومن هنا يدخل التحقق والتحويل.</p>
<p>ولفهم موضعهما، يعيد المؤلف رسم الطبقات: الطبقة السفلى تُسمّى طبقة المستودع، وتتولى الاتصال بقاعدة البيانات وتنفيذ الاستعلامات والإدخال والحذف، سواء كانت قاعدة علائقية أو مخزنًا سريعًا أو أي تخزين دائم. وفوقها طبقة الخدمة، وتتولى منطق العمل: أن تستدعي المستودع مرة أو مرتين، وأن ترسل إشعارًا، وأن ترسل بريدًا، وأن تسجّل بيانات، وأن تنادي خدمة خارجية. ثم فوقها طبقة المتحكم، وهي التي تستقبل الطلب وتستدعي الخدمة وتعيد ما عاد إليها.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/validation--index--layers.jpg" alt="رسم المؤلف للطبقات: المتحكم فوق الخدمة فوق المستودع، وبينها وبين العميل بروتوكول HTTP"></p>
<h2 id="why-separate-the-controller-from-the-service-لماذا-فصل-المتحكم-عن-الخدمة"><bdi>Why separate the controller from the service </bdi>(لماذا فصل المتحكم عن الخدمة)</h2>
<p>لأن ما يتصل بـ<code>HTTP</code> يجب أن يبقى في طبقة واحدة: أي رمز نجاح أو خطأ يعود إلى العميل، وبأي صيغة تعود البيانات. أما منطق العمل فلا يعرف شيئًا عن ذلك، ولهذا يستطيع أحدهم أن يستدعي الخدمة من موضع آخر دون أن يمرّ ببروتوكول الشبكة أصلًا.</p>
<p>وهذا الفصل نفسه هو الذي يحدد أين يوضع التحقق: عند المدخل، قبل أن تصل البيانات إلى المنطق، وقبل أن تلمس قاعدة البيانات.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=qedj_JjjL-U&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://json-schema.org/">موقع JSON Schema الرسمي</a></li>
</ul>
`,c={book:e,chapter:t,chapterTitle:r,slug:n,title:s,headings:i,html:a};export{e as book,t as chapter,r as chapterTitle,c as default,i as headings,a as html,n as slug,s as title};
