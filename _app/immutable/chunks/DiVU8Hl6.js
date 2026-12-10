const s="backend-first-principles",n="scaling-part-2",a="توسيع الخلفية وهندسة الأداء: الجزء الثاني",e="load-balancing",t="موازن الحِمل: من يستلم الطلب التالي",i=[{depth:2,id:"the-balancer-at-the-front-of-the-road-الموازن-في-مقدمة-الطريق",text:"The balancer at the front of the road (الموازن في مقدّمة الطريق)"},{depth:2,id:"simple-round-robin-and-its-problem-الدوران-البسيط-ومشكلته",text:"Simple round robin and its problem (الدوران البسيط ومشكلته)"},{depth:2,id:"least-connections-and-weights-الأقل-اتصالا-والأوزان",text:"Least connections and weights (الأقل اتصالًا والأوزان)"},{depth:2,id:"the-health-check-فحص-السلامة",text:"The health check (فحص السلامة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],l=`<h2 id="the-balancer-at-the-front-of-the-road-الموازن-في-مقدمة-الطريق"><bdi>The balancer at the front of the road </bdi>(الموازن في مقدّمة الطريق)</h2>
<p>إذا كانت عندك نسخ متعدّدة، فلا بدّ من طرف يعرف عناوينها ويقف أمامها: يسمّيه المؤلف موازن الحِمل. المتصفّح يعرف عنوانًا واحدًا، والموازن يختار له النسخة التي تخدم الطلب.</p>
<p>والاختيار ليس تفصيلًا: هو الذي يحدّد هل تتوزّع الأحمال بالتساوي، أم تتراكم على نسخة واحدة بينما أخواتها فارغة.</p>
<h2 id="simple-round-robin-and-its-problem-الدوران-البسيط-ومشكلته"><bdi>Simple round robin and its problem </bdi>(الدوران البسيط ومشكلته)</h2>
<p>أبسط خوارزمية هي الدوران: النسخة الأولى، ثم الثانية، ثم الثالثة، ثم من البداية. عادلة في عدد الطلبات، لكنها تفترض أن كل الطلبات متساوية، وهي ليست كذلك.</p>
<p>تخيّل طلبين: أحدهما يقرأ صفًّا واحدًا ويرجع في أجزاء من الثانية، والآخر يستعلم جدولًا ضخمًا ويأخذ ثانيتين. الدوران سيرسل إلى النسخة المشغولة طلبات جديدة وهي ما تزال تعمل، فتطول الطوابير عندها وتقصر عند غيرها، مع أن العدّاد متساوٍ.</p>
<h2 id="least-connections-and-weights-الأقل-اتصالا-والأوزان"><bdi>Least connections and weights </bdi>(الأقل اتصالًا والأوزان)</h2>
<p>من هنا جاءت الخوارزمية الثانية: اختر النسخة التي عندها أقل عدد اتصالات مفتوحة. فهي تنظر إلى الحالة الفعلية لا إلى العدّاد، وتُبعد الطلبات عن النسخة المتعبة.</p>
<p>وفوق ذلك تأتي الأوزان: إن كانت إحدى النسخ أقوى بضعفين، فأعطها وزنًا أكبر فتُرسل إليها ضعف الطلبات. في الرسم يوزّع المؤلف ثمانية وأربعة على نسختين، وأربعة واثنين على غيرها، فيصير للقدرة نصيب منها.</p>
<pre><code class="language-nginx"><span class="hljs-section">upstream</span> api {
    least_conn;
    <span class="hljs-attribute">server</span> <span class="hljs-number">10.0.0.11:8080</span> weight=<span class="hljs-number">8</span> max_fails=<span class="hljs-number">3</span> fail_timeout=<span class="hljs-number">10s</span>;
    <span class="hljs-attribute">server</span> <span class="hljs-number">10.0.0.12:8080</span> weight=<span class="hljs-number">4</span> max_fails=<span class="hljs-number">3</span> fail_timeout=<span class="hljs-number">10s</span>;
    <span class="hljs-attribute">server</span> <span class="hljs-number">10.0.0.13:8080</span> weight=<span class="hljs-number">4</span> max_fails=<span class="hljs-number">3</span> fail_timeout=<span class="hljs-number">10s</span>;
}
</code></pre>
<h2 id="the-health-check-فحص-السلامة"><bdi>The health check </bdi>(فحص السلامة)</h2>
<p>الخوارزمية الجيّدة لا تكفي إن كانت إحدى النسخ ميتة: الدوران سيظلّ يرسل إليها، والمستخدم يرى أخطاء لا ذنب له فيها. لذلك يرسل الموازن طلب اختبار دوريًّا إلى كل نسخة، فإن لم يرَ ردًّا سليمًا في وقت محدّد عدّها معطّلة وأخرجها من التوزيع، ثم أعادها حين تنجح من جديد.</p>
<p>وفحص السلامة نفسه له فخّ: أن يسأل هل العملية حيّة فقط، فتردّ النسخة بنعم وهي لا تستطيع الوصول إلى قاعدة البيانات. الفحص الجيّد يسأل عن الشيء الذي يحتاجه الطلب الحقيقي، لا عن نبض العملية.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/scaling-part-2--load-balancing--weights.jpg" alt="رسم المؤلف على السبورة يكتب فيه موازن الحِمل، وإلى يمينه أوزان النسخ: ثمانية وأربعة للنسخة الأولى، وأربعة واثنان لكل من الأخريين"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=sOhAopEwjH4&amp;t=1000s">الفيديو على يوتيوب</a></li>
<li><a href="https://aws.amazon.com/builders-library/">مكتبة أنماط بناء الأنظمة السحابية</a></li>
</ul>
`,p={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:i,html:l};export{s as book,n as chapter,a as chapterTitle,p as default,i as headings,l as html,e as slug,t as title};
