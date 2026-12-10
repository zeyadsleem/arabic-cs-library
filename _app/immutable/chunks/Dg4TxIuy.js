const n="go-tasker",o="part4",e="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",t="deployment-preparation",s="التهيئة للنشر",d=[{depth:2,id:"المشكلة-مستودع-واحد-وتطبيقان",text:"المشكلة: مستودع واحد وتطبيقان"},{depth:2,id:"الخلفية",text:"الخلفية"},{depth:2,id:"الواجهة",text:"الواجهة"},{depth:2,id:"المراجع",text:"المراجع"}],a=`<h2 id="المشكلة-مستودع-واحد-وتطبيقان">المشكلة: مستودع واحد وتطبيقان</h2>
<p>منصّة الاستضافة تبني ما تجد: إن وجدت <code>package.json</code> بنت مشروع Node، وإن وجدت <code>go.mod</code> بنت مشروع Go. أما هنا فالمستودع يحتوي الاثنين معًا، وحزمًا مشتركة، وتطبيقين لهما مسارا بناء مختلفان. ولهذا تُكتب إعدادات البناء صراحةً.</p>
<h2 id="الخلفية">الخلفية</h2>
<pre><code class="language-text">[phases.setup]
nixPkgs = [&#x27;go&#x27;]

[phases.install]
cmds = [&#x27;go mod download&#x27;]

[phases.build]
cmds = [
    &#x27;go build -o tasker ./cmd/tasker&#x27;,
    &#x27;go build -o cron ./cmd/cron&#x27;
]

[start]
cmd = &#x27;./tasker&#x27;

[variables]
GO111MODULE = &#x27;on&#x27;
CGO_ENABLED = &#x27;0&#x27;
</code></pre>
<p>المنصّة تستخدم Nixpacks خلف الستار، وهذا الملف يصف المراحل:</p>
<p><strong><code>setup</code></strong> يثبّت Go.
<strong><code>install</code></strong> ينزّل الاعتماديات.
<strong><code>build</code></strong> يبني <strong>اثنين</strong>: <code>./cmd/tasker</code> للخادم و<code>./cmd/cron</code> للمهامّ المجدولة.
<strong><code>start</code></strong> يشغّل <code>./tasker</code>.
<strong><code>variables</code></strong> تثبّت <code>CGO_ENABLED=0</code>، فيخرج ملف تنفيذي واحد لا يعتمد على مكتبات النظام.</p>
<p>السطر الذي يستحقّ التوقّف هو بناء <code>cron</code>: هو ما يجعل المهامّ المجدولة ممكنة لاحقًا، لأنّ المنصّة ستشغّل الملف نفسه بأمر مختلف.</p>
<h2 id="الواجهة">الواجهة</h2>
<pre><code class="language-text">[phases.setup]
nixPkgs = [&#x27;nodejs_22&#x27;, &#x27;bun&#x27;]
aptPkgs = [&#x27;git&#x27;]

[phases.install]
workDir = &#x27;/app&#x27;
cmds = [
    &#x27;bun install --frozen-lockfile&#x27;,
    &#x27;bun run build --filter=@tasker/openapi --filter=@tasker/zod&#x27;
]

[phases.build]
workDir = &#x27;/app/apps/frontend&#x27;
cmds = [&#x27;bun run build&#x27;]

[start]
cmd = &#x27;cd /app/apps/frontend &amp;&amp; bun run start -- -l \${PORT:-3000}&#x27;

[variables]
NODE_ENV = &#x27;production&#x27;
</code></pre>
<p>هنا يظهر شكل المستودع: <code>workDir = '/app'</code>، ثم بناء الحزمتين المشتركتين <strong>قبل</strong> الواجهة (<code>--filter=@tasker/openapi --filter=@tasker/zod</code>)، ثم البناء داخل <code>apps/frontend</code>.</p>
<p>الترتيب ليس اختياريًا: الواجهة تستورد العقد والمخطّطات من الحزمتين، فبناؤها قبل بناء الحزمتين يفشل.</p>
<p>و<code>--frozen-lockfile</code> في <code>bun install</code> يمنع تحديث القفل أثناء النشر: نسخة الإنتاج تُبنى من الاعتماديات التي اختُبرت، لا من أحدث نسخة متاحة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=1193s">فيديو الفصل: التهيئة للنشر</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Deployment preparation» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,c={book:n,chapter:o,chapterTitle:e,slug:t,title:s,headings:d,html:a};export{n as book,o as chapter,e as chapterTitle,c as default,d as headings,a as html,t as slug,s as title};
