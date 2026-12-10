const e="backend-first-principles",t="real-time",s="الخلفية في الزمن الحقيقي",n="websocket-handshake",a="قناة ذات اتجاهين: مصافحة الويب سوكيت",i=[{depth:2,id:"the-start-is-an-ordinary-request-البداية-طلب-عادي",text:"The start is an ordinary request (البداية طلب عادي)"},{depth:2,id:"after-the-handshake-frames-بعد-المصافحة-إطارات",text:"After the handshake: frames (بعد المصافحة: إطارات)"},{depth:2,id:"both-directions-at-once-الاتجاهان-في-آن-واحد",text:"Both directions at once (الاتجاهان في آن واحد)"},{depth:2,id:"the-cost-الثمن",text:"The cost (الثمن)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],r=`<h2 id="the-start-is-an-ordinary-request-البداية-طلب-عادي"><bdi>The start is an ordinary request </bdi>(البداية طلب عادي)</h2>
<p>القناة ذات الاتجاهين لا تبدأ بشيء غريب: يرسل العميل طلبًا عاديًّا فيه ترقيات تطلب تحويل الاتصال. فإن قبل الخادم، تحوّل الاتصال نفسه من طلب وجواب إلى قناة مفتوحة.</p>
<p>ومن هنا تأتي فائدتها العملية: نفس المنفذ ونفس الوسائط ونفس المصادقة التي بنيتها للنقل العادي، ثم قناة لا تُغلق بعد كل رسالة.</p>
<h2 id="after-the-handshake-frames-بعد-المصافحة-إطارات"><bdi>After the handshake: frames </bdi>(بعد المصافحة: إطارات)</h2>
<p>بعد التحويل لا تُرسل رؤوس ولا رسائل نصّية كاملة، بل إطارات صغيرة تحمل اتجاهها ونوعها وطولها. والإطار يمكن أن يحمل نصًّا أو بايتات، ويمكن أن يكون إشارة تحكّم لا بيانات.</p>
<p>ولهذا يكون الحمل الزائد لكل رسالة صغيرًا جدًّا مقارنة بطلب جديد، وهذا ما يجعل القناة مناسبة للتفاعل اللحظي: مؤشّر يتحرّك، أو حرف يُكتب.</p>
<pre><code class="language-text">client                                server
  |  GET /echo   Upgrade: websocket  -&gt;  |
  |  &lt;-  101 Switching Protocols         |
  |  &lt;==== frames, both directions ====&gt; |
</code></pre>
<h2 id="both-directions-at-once-الاتجاهان-في-آن-واحد"><bdi>Both directions at once </bdi>(الاتجاهان في آن واحد)</h2>
<p>في القناة المفتوحة يستطيع الطرفان أن يرسلا دون أن ينتظر أحدهما الآخر، وهذا هو الفرق الحقيقي عن البثّ أحادي الاتجاه: الخادم لا يجيب طلبًا، بل يشارك في محادثة.</p>
<p>ويُختبر ذلك بأبسط أداة: عميل في الطرفية يفتح القناة إلى خادم صغير، فيظهر الطرفان يتبادلان الرسائل على اتصال واحد.</p>
<h2 id="the-cost-الثمن"><bdi>The cost </bdi>(الثمن)</h2>
<p>الثمن أنك صرت مسؤولًا عن شيء لم تكن مسؤولًا عنه: الاتصال يعيش طويلًا، ويحتاج نبضات ليعرف كل طرف أن الآخر ما يزال حيًّا، ويحتاج سياسة لإعادة الفتح، ويحتاج خادمك أن يحفظ حالة لكل قناة. وهذا موضوع الدرس القادم.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/real-time--websocket-handshake--handshake.jpg" alt="رسم المؤلف على السبورة يكتب فيه عميلًا في الطرفية وخادمًا محليًّا، وبينهما سهمان: يفتحها ويجيب، واتصال واحد في اتجاهين"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wUQryt697cs&amp;t=1050s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API">مقدّمة إلى واجهة الويب سوكيت في توثيق الويب</a></li>
</ul>
`,h={book:e,chapter:t,chapterTitle:s,slug:n,title:a,headings:i,html:r};export{e as book,t as chapter,s as chapterTitle,h as default,i as headings,r as html,n as slug,a as title};
