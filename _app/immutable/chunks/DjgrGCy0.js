const s="go-production",l="go",a="برمجة Go الاحترافية من الصفر",n="project-setup",t="إعداد المستودع وبنية المجلدات",e=[{depth:2,id:"من-مجلد-فارغ",text:"من مجلد فارغ"},{depth:2,id:"طبقة-الجذر",text:"طبقة الجذر"},{depth:2,id:"طبقة-الـ-backend",text:"طبقة الـ backend"},{depth:2,id:"تهيئة-وحدة-go",text:"تهيئة وحدة Go"},{depth:2,id:"taskfile-اختصار-للأوامر",text:"Taskfile: اختصار للأوامر"},{depth:2,id:"ما-يثبت-الآن-وما-يؤجل",text:"ما يُثبَّت الآن وما يُؤجَّل"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<h2 id="من-مجلد-فارغ">من مجلد فارغ</h2>
<p>يبدأ الإعداد بمجلد فارغ، ويُبنى في طبقتين: طبقة مستودع أحادي في الجذر، وطبقة وحدة Go في مجلد <code>apps/backend</code>.</p>
<p>سبب المستودع الأحادي معلن من البداية: نريد استخدام أدوات من نظام TypeScript البيئي، وتحديدًا Zod وts-rest، لوصف عقود OpenAPI وتوليد عميل آمن الأنواع لواجهة أمامية لاحقًا. ولمّا كان الباك-إند والحزم والواجهة في مستودع واحد، صار من الممكن مشاركة المخططات بينها.</p>
<pre><code class="language-text">go-boilerplate/
  package.json
  turbo.json
  apps/
    backend/
      cmd/go-boilerplate/main.go
      internal/
        database/migrations/
      static/
      Taskfile.yml
      go.mod
  packages/
    zod/
    openapi/
</code></pre>
<h2 id="طبقة-الجذر">طبقة الجذر</h2>
<pre><code class="language-bash">npm init -y
bun add -d turbo typescript
</code></pre>
<p>في <code>package.json</code> يُضاف مفتاح <code>workspaces</code> ليشمل <code>packages/*</code> و<code>apps/*</code>. مع pnpm يكون الملف <code>pnpm-workspace.yaml</code> بدلًا من ذلك. والسكربتات في الجذر تمرّ على كل الحزم بأمر واحد: <code>turbo run lint</code>، <code>turbo run format</code>.</p>
<p>ثم <code>turbo.json</code> لتعريف المهام (بناء، تدقيق، تشغيل)، و<code>.gitignore</code> يستثني ما لا يُرفع، وأهمّه اسم الملف التنفيذي الذي يُنتجه البناء. والسبب عملي: مستودع باسم <code>go-boilerplate</code> سيُنتج ملفًا تنفيذيًا بالاسم نفسه، ودفعه إلى Git خطأ متكرّر.</p>
<h2 id="طبقة-الـ-backend">طبقة الـ backend</h2>
<p>البنية تتبع <code>golang-standards/project-layout</code> في أغلبه:</p>
<ul>
<li><strong><code>cmd/go-boilerplate/</code></strong>: مجلد باسم المشروع، وفيه <code>main.go</code>. الاسم يتبع اسم الملف التنفيذي.</li>
<li><strong><code>internal/</code></strong>: كل منطق التطبيق: التوجيه، والمعالجات، والخدمات، والمستودعات، وقاعدة البيانات، والإعدادات، والمسجّلات.</li>
<li><strong><code>internal/database/migrations/</code></strong>: ملفات SQL للترحيلات، ومجلد الترحيلات داخل الحزمة نفسها التي تشغّلها.</li>
<li><strong><code>static/</code></strong>: ملفات ثابتة، ومنها <code>openapi.json</code>.</li>
<li><strong><code>.env</code></strong>: لا يُرفع، ويوثّق المتغيّرات لمن ينضم إلى المشروع إلى جانبه.</li>
<li><strong><code>.golangci.yaml</code></strong>: إعداد التدقيق. التدقيق اختياري عمليًا، لكنه في قالب إنتاجي ضروري، ويمكن نسخ الإعداد الموصى به من التوثيق الرسمي بدل فهم كل خيار فيه.</li>
<li><strong><code>Taskfile.yml</code></strong>: بديل حديث لـ Make، بصيغة أخفّ.</li>
</ul>
<h2 id="تهيئة-وحدة-go">تهيئة وحدة Go</h2>
<pre><code class="language-bash"><span class="hljs-built_in">cd</span> backend
go mod init github.com/&lt;username&gt;/go-boilerplate
</code></pre>
<p>يُشترط أن يبدأ اسم الوحدة بمسار مستودعك، لأن هذا الاسم هو ما سيستورده الآخرون ويستورده كودك الداخلي. الأمر يُنشئ <code>go.mod</code> بإصدار Go المثبّت، ومنه تُدار كل المكتبات.</p>
<h2 id="taskfile-اختصار-للأوامر">Taskfile: اختصار للأوامر</h2>
<p>الهدف من <code>Taskfile.yml</code> أن يصبح تشغيل الخادم أمرًا واحدًا بدل سطر طويل:</p>
<pre><code class="language-yaml"><span class="hljs-attr">version:</span> <span class="hljs-string">&#x27;3&#x27;</span>

<span class="hljs-attr">vars:</span>
  <span class="hljs-attr">BOILERPLATE_DB_DSN:</span> <span class="hljs-string">&#x27;{{.BOILERPLATE_DB_DSN | default &quot;&quot;}}&#x27;</span>

<span class="hljs-attr">tasks:</span>
  <span class="hljs-attr">run:</span>
    <span class="hljs-attr">desc:</span> <span class="hljs-string">run</span> <span class="hljs-string">the</span> <span class="hljs-string">cmd/go-boilerplate</span> <span class="hljs-string">application</span>
    <span class="hljs-attr">cmds:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">go</span> <span class="hljs-string">run</span> <span class="hljs-string">./cmd/go-boilerplate</span>

  <span class="hljs-attr">migrations:new:</span>
    <span class="hljs-attr">desc:</span> <span class="hljs-string">create</span> <span class="hljs-string">a</span> <span class="hljs-string">new</span> <span class="hljs-string">database</span> <span class="hljs-string">migration</span>
    <span class="hljs-attr">cmds:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">tern</span> <span class="hljs-string">new</span> <span class="hljs-string">-m</span> <span class="hljs-string">./internal/database/migrations</span> {{<span class="hljs-string">.NAME</span>}}

  <span class="hljs-attr">migrations:up:</span>
    <span class="hljs-attr">desc:</span> <span class="hljs-string">apply</span> <span class="hljs-string">all</span> <span class="hljs-string">up</span> <span class="hljs-string">database</span> <span class="hljs-string">migrations</span>
    <span class="hljs-attr">cmds:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">tern</span> <span class="hljs-string">migrate</span> <span class="hljs-string">-m</span> <span class="hljs-string">./internal/database/migrations</span> <span class="hljs-string">--conn-string</span> {{<span class="hljs-string">.BOILERPLATE_DB_DSN</span>}}
</code></pre>
<p>لاحظ <code>migrations:up</code>: أمره طويل، ويُنسى ترتيب وسائطه. ولهذا يُختصر، ولهذا أيضًا يُضاف تأكيد قبل تنفيذه، لأن تطبيق ترحيل خاطئ على قاعدة بيانات حقيقية لا رجعة فيه. وفي القالب مهمة <code>confirm</code> داخلية تسأل قبل التنفيذ، تُستدعى قبل أي مهمة لا رجعة فيها.</p>
<h2 id="ما-يثبت-الآن-وما-يؤجل">ما يُثبَّت الآن وما يُؤجَّل</h2>
<p>في هذه المرحلة لا شيفرة Go بعد. المستودع جاهز، والوحدة مهيّأة، والأوامر مختصرة. الحزم تُضاف عند الحاجة إليها في الدروس التالية، لا كلها في البداية، لأن كل حزمة تُضاف بلا سبب تصبح دَينًا تُدفعه في كل ترقية.</p>
<p><img src="/arabic-cs-library/images/go-production/project-setup.webp" alt="لقطة من الفيديو: بنية المشروع وإعداد القالب"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=E4CSP_KixPM&amp;t=397s">Production grade Go from scratch: Project setup</a></li>
<li><a href="https://github.com/golang-standards/project-layout">golang-standards/project-layout</a></li>
<li><a href="https://go.dev/doc/modules/layout">Go: Organizing a Go module</a> و<a href="https://go.dev/doc/tutorial/create-module">Tutorial: Create a Go module</a></li>
<li><a href="https://taskfile.dev/">Task</a> و<a href="https://turborepo.com/docs">Turborepo</a></li>
</ul>
`,p={book:s,chapter:"go",chapterTitle:a,slug:n,title:t,headings:e,html:o};export{s as book,l as chapter,a as chapterTitle,p as default,e as headings,o as html,n as slug,t as title};
