const e="backend-first-principles",t="real-time",s="الخلفية في الزمن الحقيقي",n="server-sent-events",a="بثّ في اتجاه واحد: الأحداث المُرسَلة من الخادم",i=[{depth:2,id:"one-request-that-never-ends-طلب-واحد-لا-ينتهي",text:"One request that never ends (طلب واحد لا ينتهي)"},{depth:2,id:"the-shape-of-the-message-شكل-الرسالة",text:"The shape of the message (شكل الرسالة)"},{depth:2,id:"the-identifier-and-why-it-matters-المعرف-ولماذا-يهم",text:"The identifier, and why it matters (المعرّف ولماذا يهمّ)"},{depth:2,id:"the-limits-of-the-shape-حدود-الشكل",text:"The limits of the shape (حدود الشكل)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],h=`<h2 id="one-request-that-never-ends-طلب-واحد-لا-ينتهي"><bdi>One request that never ends </bdi>(طلب واحد لا ينتهي)</h2>
<p>الشكل الأول والأبسط: يفتح المتصفّح طلبًا عاديًّا، ولا يغلقه الخادم. بل يبقي الرؤوس مرسلة، ثم يكتب في الجسم سطرًا بعد سطر كلما حدث شيء. الطلب يظلّ مفتوحًا، والمحتوى يتدفّق في اتجاه واحد فقط: من الخادم إلى العميل.</p>
<p>وهذا ليس بروتوكولًا جديدًا، بل نوع محتوى معروف في بروتوكول النقل: نصّ أحداث. ولهذا يعمل عبر الوسائط نفسها، ويمرّ من الوكلاء والموازنات كما يمرّ أي طلب.</p>
<h2 id="the-shape-of-the-message-شكل-الرسالة"><bdi>The shape of the message </bdi>(شكل الرسالة)</h2>
<p>الصيغة نصّية صريحة، كل حدث سطر أو أكثر: سطر يسمّي نوع الحدث، وسطر يحمل البيانات، وسطر اختياري يحمل معرّفًا. سطر فارغ يعني انتهى الحدث.</p>
<p>وهذا الشكل مقصود: يمكن قراءته بعينك في الطرفية، ويمكن كتابته بأبسط أدوات.</p>
<pre><code class="language-bash"><span class="hljs-comment"># راقب البثّ كما يصل</span>
curl -N https://api.example.com/events

<span class="hljs-comment"># id: 9</span>
<span class="hljs-comment"># event: task.moved</span>
<span class="hljs-comment"># data: {&quot;task&quot;:&quot;t_4121&quot;,&quot;column&quot;:&quot;done&quot;}</span>
</code></pre>
<h2 id="the-identifier-and-why-it-matters-المعرف-ولماذا-يهم"><bdi>The identifier, and why it matters </bdi>(المعرّف ولماذا يهمّ)</h2>
<p>سطر المعرّف هو ما يجعل الاستئناف ممكنًا: المتصفّح يتذكّر آخر معرّف رآه، وعند إعادة الاتصال يرسله، فيستطيع الخادم أن يبدأ من حيث انقطع لا من البداية.</p>
<p>وهذا فرق جوهري عن إعادة تحميل صفحة: البثّ يمكن أن يُستأنف، لأن لكل حدث موضعًا في تسلسل.</p>
<h2 id="the-limits-of-the-shape-حدود-الشكل"><bdi>The limits of the shape </bdi>(حدود الشكل)</h2>
<p>الاتجاه واحد: العميل لا يرسل عبر هذا القناة، وإن أراد أن يرسل فذلك طلب آخر عادي. وهذا ليس نقصًا في كثير من الحالات: الأخبار والتقدّم والإشعارات كلها من الخادم إلى المستخدم، فلماذا ندفع كلفة قناة ذات اتجاهين.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/real-time--server-sent-events--stream.jpg" alt="لقطة من الفيديو تظهر مخرجات البثّ في الطرفية: حدث انتقال مهمّة مع معرّفه وبياناته، وإلى جانبه أسطر الحدث المشروحة"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wUQryt697cs&amp;t=780s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events">مقدّمة إلى الأحداث المُرسَلة من الخادم في توثيق الويب</a></li>
</ul>
`,p={book:e,chapter:t,chapterTitle:s,slug:n,title:a,headings:i,html:h};export{e as book,t as chapter,s as chapterTitle,p as default,i as headings,h as html,n as slug,a as title};
