const s="go-tasker",n="part4",a="الجزء الرابع: الاختبارات التكاملية والنشر والمراقبة",t="frontend-server-launch",p="تشغيل الواجهة الأمامية",e=[{depth:2,id:"تشغيل-واحد-لعدة-خوادم",text:"تشغيل واحد لعدّة خوادم"},{depth:2,id:"لماذا-vite",text:"لماذا Vite؟"},{depth:2,id:"المراجع",text:"المراجع"}],o=`<h2 id="تشغيل-واحد-لعدة-خوادم">تشغيل واحد لعدّة خوادم</h2>
<p>المستودع يحتوي تطبيقين وحزمًا مشتركة، ولكل منها عملية تطوير. الأمر الواحد الذي يشغّلها كلها يبنيها بالتوازي: خادم البريد، وخادم عقد OpenAPI، وخادم مخطّطات zod، ثم خادم الواجهة الأمامية على Vite.</p>
<p>هذا هو إعداد خادم التطوير:</p>
<pre><code class="language-ts"><span class="hljs-keyword">import</span> tailwindcss <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@tailwindcss/vite&quot;</span>;
<span class="hljs-keyword">import</span> react <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@vitejs/plugin-react&quot;</span>;
<span class="hljs-keyword">import</span> path <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;path&quot;</span>;
<span class="hljs-keyword">import</span> { defineConfig } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;vite&quot;</span>;

<span class="hljs-comment">// https://vite.dev/config/</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">defineConfig</span>({
  <span class="hljs-attr">plugins</span>: [<span class="hljs-title function_">react</span>(), <span class="hljs-title function_">tailwindcss</span>()],
  <span class="hljs-attr">define</span>: {
    <span class="hljs-string">&quot;process.env&quot;</span>: process.<span class="hljs-property">env</span>,
  },
  <span class="hljs-attr">server</span>: {
    <span class="hljs-attr">port</span>: <span class="hljs-number">3000</span>,
  },
  <span class="hljs-attr">resolve</span>: {
    <span class="hljs-attr">alias</span>: {
      <span class="hljs-string">&quot;@&quot;</span>: path.<span class="hljs-title function_">resolve</span>(__dirname, <span class="hljs-string">&quot;./src&quot;</span>),
      <span class="hljs-string">&quot;@tasker/openapi&quot;</span>: path.<span class="hljs-title function_">resolve</span>(__dirname, <span class="hljs-string">&quot;../../packages/openapi/src&quot;</span>),
      <span class="hljs-string">&quot;@tasker/zod&quot;</span>: path.<span class="hljs-title function_">resolve</span>(__dirname, <span class="hljs-string">&quot;../../packages/zod/src&quot;</span>),
    },
  },
});
</code></pre>
<p>ثلاثة أسطر تستحقّ القراءة:</p>
<p><strong><code>port: 3000</code></strong> منفذ التطوير، ولا علاقة له بمنفذ الإنتاج.</p>
<p><strong>الاسم المستعار <code>@</code></strong> يشير إلى <code>src</code>، فتصير الاستيرادات <code>@/api/hooks</code> بدل سلاسل <code>../../..</code>. هذا ليس تجميلًا: نقل ملف يبقى بحاجة إلى تعديل مساراته في كل مكان إن لم يوجد اسم مستعار.</p>
<p><strong>الأسماء المستعارة للحزم المشتركة</strong> <code>@tasker/openapi</code> و<code>@tasker/zod</code> تشير إلى مجلّدات المصدر لا إلى نسخ مبنية. أي تعديل في العقد يظهر في الواجهة فورًا بلا خطوة بناء وسيطة.</p>
<h2 id="لماذا-vite">لماذا Vite؟</h2>
<p>لأنّ دورة التطوير هنا تحديث فوري: تغيير في مكوّن يظهر في المتصفّح بلا إعادة بناء المشروع كلّه. و Tailwind يأتي كمكوّن إضافي في القائمة نفسها، فالتنسيقات تُبنى بلا ملف CSS يدوي.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wdoIff5GjFc&amp;t=96s">فيديو الفصل: تشغيل الواجهة الأمامية</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/">توثيق Go الرسمي</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Frontend server launch» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,l={book:s,chapter:n,chapterTitle:a,slug:t,title:p,headings:e,html:o};export{s as book,n as chapter,a as chapterTitle,l as default,e as headings,o as html,t as slug,p as title};
