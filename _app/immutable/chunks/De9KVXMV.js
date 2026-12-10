const s="go-tasker",n="part4",a="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",t="index",l="نظرة عامة على الجزء الرابع",p=[{depth:2,id:"آخر-جزء",text:"آخر جزء"},{depth:2,id:"حلقة-التطوير",text:"حلقة التطوير"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<p><img src="/arabic-cs-library/images/go-tasker/part4--index--part-four-slide.webp" alt="شريحة عنوان الجزء الرابع من الدورة: اختبارات التكامل والنشر، ومعها شعارات الأدوات المستخدمة: Redis وNew Relic وClerk وSevalla وPostgres وResend"></p>
<h2 id="آخر-جزء">آخر جزء</h2>
<p>الأجزاء الثلاثة السابقة بنت الخدمة: قاعدة بيانات ونماذج، ثم مستودعات وخدمات ومعالجات وعقد OpenAPI، ثم مرفقات وبريدًا وطابورًا ومهامّ مجدولة. هذا الجزء يجيب عن السؤال الذي يقرّر هل المشروع جاهز فعلًا: هل يعمل؟ وهل يعمل على الإنترنت؟</p>
<p>أربعة أشياء فيه:</p>
<ol>
<li><strong>الاختبارات التكاملية:</strong> قاعدة بيانات حقيقية في حاوية، ومستودع يُختبر باستعلاماته الفعلية.</li>
<li><strong>الواجهة الأمامية:</strong> تشغيلها، واستعراض ما بُني على هذه الواجهة البرمجية، ولماذا يغيّر عقد TS-REST شكل الكود في العميل.</li>
<li><strong>النشر:</strong> إعدادات الإنتاج، ونشر الخلفية والواجهة وقاعدة البيانات و Redis على منصّة واحدة.</li>
<li><strong>التحقّق بعد النشر:</strong> هل تعمل النقاط؟ وهل تعمل المهامّ المجدولة في الإنتاج؟ وما الذي تقوله المراقبة؟</li>
</ol>
<h2 id="حلقة-التطوير">حلقة التطوير</h2>
<p>الأوامر التي يُدار بها المشروع مجموعة في ملف واحد:</p>
<pre><code class="language-yaml">  <span class="hljs-attr">run:</span>
    <span class="hljs-attr">desc:</span> <span class="hljs-string">run</span> <span class="hljs-string">the</span> <span class="hljs-string">cmd/tasker</span> <span class="hljs-string">application</span>
    <span class="hljs-attr">cmds:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">go</span> <span class="hljs-string">run</span> <span class="hljs-string">./cmd/tasker</span>

  <span class="hljs-attr">migrations:new:</span>
    <span class="hljs-attr">desc:</span> <span class="hljs-string">create</span> <span class="hljs-string">a</span> <span class="hljs-string">new</span> <span class="hljs-string">database</span> <span class="hljs-string">migration</span>
    <span class="hljs-attr">vars:</span>
      <span class="hljs-attr">NAME:</span> <span class="hljs-string">&#x27;{{.name | default &quot;&quot;}}&#x27;</span>
    <span class="hljs-attr">cmds:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">|
      if [ -z &quot;{{.NAME}}&quot; ]; then
        echo &quot;Error: name parameter is required&quot;
        echo &quot;Usage: task migrations:new name=migration_name&quot;
        exit 1
      fi
</span>    <span class="hljs-bullet">-</span> <span class="hljs-string">echo</span> <span class="hljs-string">&#x27;Creating migration file for {{.NAME}}...&#x27;</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">tern</span> <span class="hljs-string">new</span> <span class="hljs-string">-m</span> <span class="hljs-string">./internal/database/migrations</span> {{<span class="hljs-string">.NAME</span>}}

  <span class="hljs-attr">migrations:up:</span>
    <span class="hljs-attr">desc:</span> <span class="hljs-string">apply</span> <span class="hljs-string">all</span> <span class="hljs-string">up</span> <span class="hljs-string">database</span> <span class="hljs-string">migrations</span>
    <span class="hljs-attr">deps:</span> [ <span class="hljs-string">confirm</span> ]
    <span class="hljs-attr">cmds:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">echo</span> <span class="hljs-string">&#x27;Running up migrations...&#x27;</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">tern</span> <span class="hljs-string">migrate</span> <span class="hljs-string">-m</span> <span class="hljs-string">./internal/database/migrations</span> <span class="hljs-string">--conn-string</span> {{<span class="hljs-string">.TASKER_DB_DSN</span>}}
</code></pre>
<p><code>task run</code> يشغّل الخادم، و<code>task migrations:new name=...</code> يُنشئ ترحيلة، و<code>task migrations:up</code> يطبّقها بسلسلة الاتصال من متغيّر البيئة. الفائدة أنّ ما يجب أن يعرفه القادم الجديد هو أمر واحد: <code>task --list-all</code>. لا حفظ أوامر طويلة ولا اختلاف بين جهاز وجهاز.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=0s">فيديو الفصل: نظرة عامة على الجزء الرابع</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Introduction to the deployment» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,i={book:s,chapter:n,chapterTitle:a,slug:t,title:l,headings:p,html:r};export{s as book,n as chapter,a as chapterTitle,i as default,p as headings,r as html,t as slug,l as title};
