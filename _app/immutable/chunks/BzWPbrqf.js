const s="go-tasker",a="part1",n="الجزء الأول: قاعدة البيانات والنماذج وكائنات النقل",t="cloning-the-boilerplate",l="نسخ المشروع الأساسي (Boilerplate)",p=[{depth:2,id:"لماذا-نبدأ-من-مشروع-جاهز",text:"لماذا نبدأ من مشروع جاهز؟"},{depth:2,id:"نسخ-المشروع",text:"نسخ المشروع"},{depth:2,id:"ما-يفعله-الأمر-الذي-يشغل-الخادم",text:"ما يفعله الأمر الذي يشغّل الخادم"},{depth:2,id:"الحزم-الثلاث-المشتركة",text:"الحزم الثلاث المشتركة"},{depth:2,id:"المراجع",text:"المراجع"}],e=`<h2 id="لماذا-نبدأ-من-مشروع-جاهز">لماذا نبدأ من مشروع جاهز؟</h2>
<p>المشروع الأساسي الذي بناه المؤلف في فيديو سابق ليس تطبيقًا، بل هيكل خدمة: خادم Go، وواجهة React، ومعهما ما يتكرّر في كل مشروع خلفي — التسجيل، والمراقبة، وإعدادات البيئة، واتصال قاعدة البيانات، وأدوات TypeScript المشتركة في حزم مستقلة. إعادة بناء هذا كل مرة تُهدر ساعات في ما لا علاقة له بمنطق العمل.</p>
<p>لهذا تُنفَّذ الدورة على نسخة منسوخة من ذلك المستودع، لا على مشروع جديد: كل ما نكتبه من الآن يُضاف إلى هيكل قائم يعمل، وكلّ خطأ نرتكبه يظهر في مكان معروف.</p>
<h2 id="نسخ-المشروع">نسخ المشروع</h2>
<p>الخطوة الأولى أمر نسخ واحد من صفحة المستودع على GitHub، ثم تسمية المشروع الجديد <code>tasker</code>، ثم فتح مجلّده في المحرّر. اسم المشروع هنا ليس تفصيلًا: سيتكرّر في أسماء الحزم، وفي متغيّرات البيئة، وفي مسار الأمر الذي يشغّل الخادم.</p>
<p><img src="/arabic-cs-library/images/go-tasker/part1--cloning-the-boilerplate--cloned-tree.webp" alt="شجرة مشروع tasker بعد نسخه وفتحه في المحرّر: مجلّد apps وفيه backend وfrontend، ومجلّد packages وفيه emails وopenapi وzod، وملف Taskfile.yml في جذر الخادم"></p>
<h2 id="ما-يفعله-الأمر-الذي-يشغل-الخادم">ما يفعله الأمر الذي يشغّل الخادم</h2>
<p>المشروع يضع أوامر التطوير في ملف <code>Taskfile.yml</code> بدلًا من سكربتات متناثرة، وهذا مكسب عملي: الأمر واحد ومعروف، وتفاصيله مخفيّة في مكان واحد. أوّل مهمّة فيه تشغّل الخادم مباشرة من مجلّد الأوامر:</p>
<pre><code class="language-yaml">  <span class="hljs-attr">run:</span>
    <span class="hljs-attr">desc:</span> <span class="hljs-string">run</span> <span class="hljs-string">the</span> <span class="hljs-string">cmd/tasker</span> <span class="hljs-string">application</span>
    <span class="hljs-attr">cmds:</span>
    <span class="hljs-bullet">-</span> <span class="hljs-string">go</span> <span class="hljs-string">run</span> <span class="hljs-string">./cmd/tasker</span>
</code></pre>
<p>والمهمّة الثانية هي التي سنستخدمها كثيرًا في هذا الجزء: إنشاء ملف ترحيل جديد لقاعدة البيانات. لاحظ أنّها تمنع التنفيذ إن لم يُمرَّر اسم للترحيل، وتطبع طريقة الاستخدام بدلًا من إنشاء ملف بلا اسم:</p>
<pre><code class="language-yaml">  <span class="hljs-attr">migrations:new:</span>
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
</code></pre>
<h2 id="الحزم-الثلاث-المشتركة">الحزم الثلاث المشتركة</h2>
<p>داخل مجلّد الحزم ثلاث حزم تعمل على TypeScript وتخدم الطرفين: <code>openapi</code> يولّد عقد الواجهة البرمجية من شيفرة الخادم، و<code>zod</code> يصدّر مخططات التحقّق المشتركة، و<code>emails</code> يبني قوالب البريد. الواجهة الأمامية تستهلك العقد نفسه، فتكون أنواعها مطابقة لما يرسله الخادم دون كتابة عناوين أو أنواع يدويًّا.</p>
<p>هذه الحزم لن نعدّلها كثيرًا في هذا الجزء، لكن معرفتها ضرورية: هي سبب وجود مجلّد الحزم أصلًا، وسبب أن تعديل عقد الواجهة يجب أن يمرّ من الخادم لا من الواجهة.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=dfcyJQEckYU&amp;t=281s">فيديو الفصل: نسخ المشروع الأساسي</a></li>
<li><a href="https://github.com/sriniously/tasker/tree/main">مستودع الدورة على GitHub</a></li>
<li><a href="https://go.dev/doc/code">توثيق Go: تنظيم الشيفرة</a></li>
</ul>
<hr>
<blockquote>
<p>هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Cloning the boilerplate» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.</p>
</blockquote>
`,c={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,e as html,t as slug,l as title};
