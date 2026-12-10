const s="backend-first-principles",e="openapi",a="عقد يفتح للجميع: توصيف الواجهة بين العملاء والخوادم",n="schema-basics",p="وصف المسارات والـ schemas والحقول المطلوبة",c=[{depth:2,id:"the-smallest-valid-file-أصغر-ملف-صالح",text:"The smallest valid file (أصغر ملف صالح)"},{depth:2,id:"servers-ثم-paths",text:"servers ثم paths"},{depth:2,id:"operation-وparameters",text:"operation وparameters"},{depth:2,id:"responses-والـ-schema",text:"responses والـ schema"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],t=`<h2 id="the-smallest-valid-file-أصغر-ملف-صالح"><bdi>The smallest valid file </bdi>(أصغر ملف صالح)</h2>
<p>الملف يبدأ بثلاثة حقول: <code>openapi</code> الذي يقول أي إصدار من المواصفة يتبع الملف، و<code>info</code> وفيه عنوان وإصدار، و<code>paths</code> الذي يسرد endpoints الخدمة. وفي الجذر ثلاثة حقول إلزامية هي <code>openapi</code> و<code>info</code> وواحد على الأقل من <code>paths</code> أو <code>components</code> أو <code>webhooks</code>، ثم اختياريًا <code>servers</code> و<code>security</code> و<code>tags</code>.</p>
<p>وانتبه إلى إصدارين مختلفين: إصدار المواصفة نفسها، وإصدار الـ API داخل <code>info</code> وهو إصدار خدمتك أنت.</p>
<h2 id="servers-ثم-paths">servers ثم paths</h2>
<p><code>servers</code> قائمة، لأن الخدمة قد تعمل على أكثر من عنوان: محلي وتجريب وإنتاج. وتكتب عنوان الأساس مرّة واحدة، ثم لا تكرّره في كل endpoint.</p>
<p>و<code>paths</code> خريطة مفاتيحها المسارات وكل مفتاح يبدأ بشرطة مائلة، وقيمة كل مفتاح تسمّى path item: كل ما يمكن فعله على ذلك العنوان، وفيه مدخل لكل HTTP method. والجزء المتغيّر من المسار، مثل معرّف المهمة، يُكتب بين قوسين معقوفين لأنه لا يُعرف قبل النداء.</p>
<pre><code class="language-yaml"><span class="hljs-attr">openapi:</span> <span class="hljs-number">3.1</span><span class="hljs-number">.1</span>
<span class="hljs-attr">info:</span>
  <span class="hljs-attr">title:</span> <span class="hljs-string">Tasker</span>
  <span class="hljs-attr">version:</span> <span class="hljs-number">1.0</span><span class="hljs-number">.0</span>
<span class="hljs-attr">servers:</span>
  <span class="hljs-bullet">-</span> <span class="hljs-attr">url:</span> <span class="hljs-string">http://localhost:8080</span>
<span class="hljs-attr">paths:</span>
  <span class="hljs-string">/api/tasks/{id}:</span>
    <span class="hljs-attr">get:</span>
      <span class="hljs-attr">operationId:</span> <span class="hljs-string">getTask</span>
      <span class="hljs-attr">summary:</span> <span class="hljs-string">Fetch</span> <span class="hljs-string">one</span> <span class="hljs-string">task</span> <span class="hljs-string">by</span> <span class="hljs-string">id</span>
      <span class="hljs-attr">parameters:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">id</span>
          <span class="hljs-attr">in:</span> <span class="hljs-string">path</span>
          <span class="hljs-attr">required:</span> <span class="hljs-literal">true</span>
          <span class="hljs-attr">schema:</span> { <span class="hljs-attr">type:</span> <span class="hljs-string">string</span> }
</code></pre>
<h2 id="operation-وparameters">operation وparameters</h2>
<p>كل method تسمّى operation، ولها <code>summary</code> سطر واحد و<code>description</code> أطول يقبل markdown، و<code>tags</code> لتجميع endpoints في الوثيقة، و<code>operationId</code> اسم فريد في الملف كله، والأفضل أن يُكتب على شكل اسم دالة، لأنه سيصير دالة فعلًا في مكتبة العميل المولّدة.</p>
<p>والوسائط قسمان: <code>parameters</code> وتوجد في <code>path</code> أو <code>query</code> أو <code>header</code> أو <code>cookie</code> ويحدّد موضعها الحقل <code>in</code>، و<code>requestBody</code> وهو الـ payload في POST وPUT وPATCH. ولكل parameter اسم و<code>required</code> و<code>schema</code> لشكله. ووسائط المسار مطلوبة دائمًا، لأن غيابها يجعل العنوان غير قابل للبناء.</p>
<p>و<code>requestBody</code> يوصف بـ<code>content</code>، وهو خريطة من media type إلى شكل الجسم: <code>application/json</code> للبيانات، و<code>multipart/form-data</code> لرفع الملفات، و<code>application/x-www-form-urlencoded</code> لنماذج HTML.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/openapi--schema-basics--parameters-and-payload.jpg" alt="لقطة من الفيديو تظهر رسمًا يوضّح مواضع الوسائط: في الاستعلام وفي الكوكي، ثم الـ requestBody ومعها المثال since وهو آخر رقم تسلسلي رآه العميل، ثم الرأس Last-Event-ID"></p>
<h2 id="responses-والـ-schema">responses والـ schema</h2>
<p>لكل response رمز يُكتب بين علامتي تنصيص، مع <code>description</code>، ومع <code>content</code> فيه media type و<code>schema</code>. وهكذا تعرف من الملف أن 200 تعيد شكل الحدث، وأن 404 تعيد شكل خطأ، وأن 502 تعني أن العملية نجحت لكن النشر إلى ناقل الرسائل فشل.</p>
<p>والـ schema هو قلب الملف: يصف نوع الحقل، ويكون نصًّا أو عددًا أو عددًا صحيحًا أو قيمة منطقية أو مصفوفة أو كائنًا أو عدمًا. وللنص طول أدنى وأقصى ونمط، أو قائمة قيم مسموحة <code>enum</code>. وللعدد حدّان. وللمصفوفة <code>items</code> لكل عنصر schema خاص. وبتركيب هذه الخصائص يُوصف أي شكل بيانات تريده.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=CwKsU84jIWs&amp;t=650s">الفيديو على يوتيوب</a></li>
<li><a href="https://spec.openapis.org/oas/latest.html">مواصفة OpenAPI</a></li>
</ul>
`,o={book:s,chapter:e,chapterTitle:a,slug:n,title:p,headings:c,html:t};export{s as book,e as chapter,a as chapterTitle,o as default,c as headings,t as html,n as slug,p as title};
