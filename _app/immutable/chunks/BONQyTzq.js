const e="backend-first-principles",t="testing",n="الاختبار لمهندسي الخلفية: البدائل والتطوير المدفوع بالاختبار والتغطية",d="tdd",s="التطوير المدفوع بالاختبار",i=[{depth:2,id:"why-writing-comes-first-لماذا-الكتابة-أولا",text:"Why writing comes first (لماذا الكتابة أولًا)"},{depth:2,id:"the-three-step-loop-الحلقة-الثلاثية",text:"The three-step loop (الحلقة الثلاثية)"},{depth:2,id:"why-stage-three-is-not-left-out-لماذا-لا-تترك-المرحلة-الثالثة",text:"Why stage three is not left out (لماذا لا تُترك المرحلة الثالثة)"},{depth:2,id:"an-old-discussion-and-a-new-one-نقاش-قديم-وجديد",text:"An old discussion and a new one (نقاش قديم وجديد)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="why-writing-comes-first-لماذا-الكتابة-أولا"><bdi>Why writing comes first </bdi>(لماذا الكتابة أولًا)</h2>
<p>حين تكتب الاختبار بعد الكود، فالاختبار سينجح من أول محاولة، ولن تتعلّم منه شيئًا: أنت من كتب الكود، فأنت تعرف ما سيفعل. الأسوأ أنك لن تعرف أبدًا هل نجح لأنه صحيح أم لأنه لا يفحص ما يجب أن يفحصه.</p>
<p>والكتابة أولًا تعطيك لحظة الفشل. وهي اللحظة التي تُثبت أن الاختبار يرى شيئًا، وتصف لك ما تريد تحقيقه قبل أن تتحوّل إلى التفاصيل.</p>
<h2 id="the-three-step-loop-الحلقة-الثلاثية"><bdi>The three-step loop </bdi>(الحلقة الثلاثية)</h2>
<p>المطلوب سلوك غير موجود: مهمّة لا تنتقل من أوّلية إلى منجزة مباشرة، بل تمرّ بمرحلة «قيد التنفيذ». فاكتب الاختبار أولًا: انقل مهمّة إلى منجزة وانتظر خطأً. شغّله فيفشل، لأن الانتقال نجح ولم يرجع خطأ. هذه المرحلة الحمراء.</p>
<p>ثم أصغر تغيير يجعله ينجح: شرط واحد داخل دالّة الانتقال. شغّله فيصير أخضر.</p>
<p>والمرحلة الثالثة هي التي تُترك: أعِد ترتيب الكود. أخرج الشرط إلى دالّة صغيرة تأخذ العمود الحالي والعمود المقصود، ثم شغّل الحزمة كاملة، فتبقى خضراء.</p>
<pre><code class="language-go"><span class="hljs-comment">// بعد المرحلة الحمراء: أصغر تغيير</span>
<span class="hljs-keyword">if</span> from == Todo &amp;&amp; to == Done {
    <span class="hljs-keyword">return</span> Event{}, ErrMustPassThroughDoing
}
</code></pre>
<h2 id="why-stage-three-is-not-left-out-لماذا-لا-تترك-المرحلة-الثالثة"><bdi>Why stage three is not left out </bdi>(لماذا لا تُترك المرحلة الثالثة)</h2>
<p>لأن السماح بكتابة كود سريع في المرحلة الثانية مشروط بالعودة إليه في الثالثة. ومن يترك الثالثة يجمع كودًا لم يُرتّب، ويظنّ أن الاختبار الأخضر يعني جودة.</p>
<h2 id="an-old-discussion-and-a-new-one-نقاش-قديم-وجديد"><bdi>An old discussion and a new one </bdi>(نقاش قديم وجديد)</h2>
<p>حول هذا الأسلوب خلاف كبير. وله سببان معروفان: أن معنى «وحدة» فُهم على أنه «صنف»، فصار لكل صنف اختبار، ولكل تكامل بديل، فصار أي إعادة ترتيب تكسر مئات الاختبارات؛ وأن كثيرين نسوا المرحلة الثالثة.</p>
<p>والخلاصة العملية: الحلقة تفيد حين تكون عندك قاعدة عمل يجب أن تصمد، لا حين تكون تستكشف شكل الواجهة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/testing--tdd--red.jpg" alt="لقطة من الفيديو تظهر ملف قواعد الاختبار في المرحلة الحمراء، وفيه خطأ معرَّف يقول إن المهمّة يجب أن تمرّ بمرحلة التنفيذ"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=HgVrfHX92y4&amp;t=3300s">الفيديو على يوتيوب</a></li>
<li><a href="https://go.dev/doc/tutorial/add-a-test">إضافة اختبار في توثيق جو</a></li>
</ul>
`,p={book:e,chapter:t,chapterTitle:n,slug:"tdd",title:s,headings:i,html:o};export{e as book,t as chapter,n as chapterTitle,p as default,i as headings,o as html,d as slug,s as title};
