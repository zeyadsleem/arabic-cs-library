const n="kinney",s="visual-studio-code",o="Visual Studio Code",t="using-dev-containers-in-vscode",e="إعداد حاوية تطوير (Dev Container)",a=[{depth:2,id:"installation-and-prerequisites-التثبيت-والمتطلبات-المسبقة",text:"Installation and Prerequisites (التثبيت والمتطلّبات المسبقة)"},{depth:3,id:"docker",text:"Docker"},{depth:3,id:"remote-containers-extension-إضافة-الحاويات-البعيدة-remote-containers",text:"Remote - Containers Extension (إضافة الحاويات البعيدة Remote Containers)"},{depth:2,id:"creating-a-dev-container-إنشاء-حاوية-تطوير",text:"Creating a Dev Container (إنشاء حاوية تطوير)"},{depth:2,id:"choose-a-predefined-container-definition-or-create-from-scratch-اختر-تعريف-حاوية-جاهزا-أو-أنشئ-من-الصفر",text:"Choose a Predefined Container Definition or Create from Scratch (اختر تعريف حاوية جاهزًا أو أنشئ من الصفر)"},{depth:3,id:"key-properties-of-devcontainerjson-الخصائص-الرئيسية-في-devcontainerjson",text:"Key Properties of devcontainer.json (الخصائص الرئيسية في devcontainer.json)"},{depth:2,id:"an-example-مثال",text:"An Example (مثال)"}],c=`<p>بعد أن فهمنا «لماذا»، لننتقل إلى الجانب العملي ونتعلّم «كيف» نُهيّئ <strong>Dev Containers (حاويات التطوير)</strong> في Visual Studio Code.</p>
<h2 id="installation-and-prerequisites-التثبيت-والمتطلبات-المسبقة"><bdi>Installation and Prerequisites </bdi>(التثبيت والمتطلّبات المسبقة)</h2>
<p>قبل أن تبدأ رحلتك مع حاوية التطوير، تأكّد من توفّر المتطلّبات التالية:</p>
<h3 id="docker">Docker</h3>
<ul>
<li><strong>Docker Desktop (موصى به):</strong> على Windows و macOS، يُعدّ Docker Desktop أسهل طريقة لتشغيل Docker. نزّله وثبّته من <a href="https://www.google.com/url?sa=E&amp;source=gmail&amp;q=https://www.docker.com/products/docker-desktop&amp;authuser=1">https://www.docker.com/products/docker-desktop</a>.</li>
<li><strong>Docker Engine (Linux):</strong> لتوزيعات Linux، اتبع تعليمات التثبيت الخاصة بتوزيعتك من <a href="https://www.google.com/url?sa=E&amp;source=gmail&amp;q=https://docs.docker.com/engine/install/&amp;authuser=1">https://docs.docker.com/engine/install/</a>.</li>
<li><strong>التحقّق من تثبيت Docker:</strong> بعد التثبيت، افتح الطرفية ونفّذ <code>docker --version</code> و<code>docker compose version</code>. ينبغي أن ترى الإصدارات المثبَّتة مطبوعة. تأكّد من أن Docker يعمل في الخلفية.</li>
</ul>
<h4><bdi>Configuration Notes for Docker </bdi>(ملاحظات حول إعداد Docker)</h4>
<ul>
<li><strong>Docker Desktop (تخصيص الموارد):</strong> تستهلك حاويات Docker موارد النظام. للحصول على أفضل أداء، وخصوصًا مع الحاويات المعقّدة، فكّر في زيادة الموارد المخصّصة لـ Docker Desktop. يمكنك ضبط المعالج والذاكرة ومساحة القرص من إعدادات Docker Desktop.</li>
<li><strong>Docker Desktop on Windows (مشاركة الملفات):</strong> تأكّد من مشاركة القرص الذي يحتوي على مجلّد مشروعك مع Docker Desktop. يحدث هذا عادةً أثناء تثبيت Docker Desktop أو عبر إعداداته. يتيح ذلك للحاويات الوصول إلى ملفات مشروعك.</li>
</ul>
<h3 id="remote-containers-extension-إضافة-الحاويات-البعيدة-remote-containers"><bdi>Remote - Containers Extension </bdi>(إضافة الحاويات البعيدة Remote Containers)</h3>
<ul>
<li>افتح Visual Studio Code.</li>
<li>انتقل إلى عرض الإضافات (Ctrl+Shift+X أو Cmd+Shift+X).</li>
<li>ابحث عن «Remote - Containers» من Microsoft.</li>
<li>انقر «Install» لتثبيت الإضافة.</li>
</ul>
<h2 id="creating-a-dev-container-إنشاء-حاوية-تطوير"><bdi>Creating a Dev Container </bdi>(إنشاء حاوية تطوير)</h2>
<p>بعد توفير المتطلّبات المسبقة، لنُنشئ أول حاوية تطوير لدينا. قلب حاويات التطوير هو ملف <code>devcontainer.json</code>. هذا الملف، الموضوع في مجلّد <code>.devcontainer</code> في جذر مشروعك، يعرّف بيئة التطوير المعبّأة داخل حاوية.</p>
<ol>
<li><strong>افتح مجلّد مشروعك في Visual Studio Code:</strong> افتح المجلّد الجذري لمشروعك في Visual Studio Code. إن لم يكن لديك مشروع بعد، فأنشئ مجلّدًا فارغًا.</li>
<li><strong>افتح لوحة الأوامر:</strong> اضغط Ctrl+Shift+P (أو Cmd+Shift+P على macOS) لفتح لوحة أوامر Visual Studio Code.</li>
<li><strong>ابحث عن «Dev Containers»:</strong> اكتب «Dev Containers» واختر «Dev Containers: Add Dev Container Configuration Files…«.</li>
</ol>
<h2 id="choose-a-predefined-container-definition-or-create-from-scratch-اختر-تعريف-حاوية-جاهزا-أو-أنشئ-من-الصفر"><bdi>Choose a Predefined Container Definition or Create from Scratch </bdi>(اختر تعريف حاوية جاهزًا أو أنشئ من الصفر)</h2>
<ul>
<li><strong>تعريف جاهز (موصى به للمبتدئين):</strong> يقدّم Visual Studio Code قائمة بتعريفات جاهزة لحاويات التطوير للغات والأطر الشائعة (مثل Node.js وPython و.NET وGo وJava). اختر تعريفًا يطابق حزمة تقنيات مشروعك عن قرب.</li>
<li><strong>الإنشاء من «حاوية فارغة»:</strong> إن لم يناسبك أي تعريف جاهز، فاختر «From ‘Empty Container’«. سيُنشئ هذا ملف <code>devcontainer.json</code> أساسيًا يمكنك تخصيصه من الصفر.</li>
<li><strong>استخدام «Dockerfile»:</strong> إن كان لديك بالفعل ملف Dockerfile لمشروعك أو أردت تحكّمًا كاملًا، فاختر «From Dockerfile». سيُنشئ هذا ملف <code>devcontainer.json</code> يشير إلى ملف Dockerfile الموجود لديك.</li>
</ul>
<ol>
<li><strong>خصّص <code>devcontainer.json</code> (عند الحاجة):</strong> بعد اختيار تعريف، سيُنشئ Visual Studio Code مجلّد <code>.devcontainer</code> ويضع ملف <code>devcontainer.json</code> داخله. افتح <code>devcontainer.json</code> لمراجعة خصائصه وتخصيصها.</li>
</ol>
<h3 id="key-properties-of-devcontainerjson-الخصائص-الرئيسية-في-devcontainerjson"><bdi>Key Properties of <code>devcontainer.json</code> </bdi>(الخصائص الرئيسية في <code>devcontainer.json</code>)</h3>
<p>خاصية <strong><code>image</code>:</strong> تحدّد هذه الخاصية <strong>صورة Docker</strong> التي ستُستخدم أساسًا لحاوية التطوير الخاصة بك.</p>
<ul>
<li><strong>مثال:</strong> <code>&quot;image&quot;: &quot;mcr.microsoft.com/devcontainers/javascript-node:18&quot;</code> (يستخدم صورة Node.js 18 مبنية مسبقًا من سجل Dev Containers التابع لـ Microsoft).</li>
<li><strong>الاستخدام:</strong> يمكنك استخدام صور مبنية مسبقًا من سجلات عامة (مثل Docker Hub و<a href="https://www.google.com/search?q=mcr.microsoft.com&amp;authuser=1">mcr.microsoft.com</a>)، أو صورك المخصّصة. الصور المبنية مسبقًا ملائمة للبيئات الشائعة، بينما توفّر الصور المخصّصة تحكّمًا أكبر وإعدادًا مسبقًا.</li>
<li><strong><code>dockerFile</code>:</strong> بدلًا من <code>image</code>، يمكنك استخدام <code>dockerFile</code> لتحديد مسار <strong>Dockerfile</strong> داخل مشروعك.</li>
<li><strong>مثال:</strong> <code>&quot;dockerFile&quot;: &quot;Dockerfile&quot;</code> (يفترض وجود ملف باسم <code>Dockerfile</code> في مجلّد <code>.devcontainer</code> نفسه).</li>
<li><strong>الاستخدام:</strong> استخدم <code>dockerFile</code> عندما تحتاج إلى تخصيص بيئة الحاوية على نطاق واسع بما يتجاوز ما تقدّمه الصور المبنية مسبقًا. تتيح لك ملفات Dockerfile تعريف كل جانب من جوانب صورة الحاوية.</li>
</ul>
<h4><code>context</code></h4>
<p>عند استخدام <code>dockerFile</code>، تحدّد هذه الخاصية الاختيارية <strong>سياق البناء</strong> لعملية بناء Docker. تكون افتراضيًا في المجلّد نفسه الذي يضمّ <code>dockerFile</code>. يمكنك تغييرها عند الحاجة.</p>
<h4>Extensions (الإضافات (extensions))</h4>
<p>خاصية <code>extensions</code> هي <strong>مصفوفة من معرّفات إضافات Visual Studio Code</strong> التي ينبغي تثبيتها تلقائيًا <em>داخل</em> حاوية التطوير عند تشغيلها.</p>
<pre><code class="language-json"><span class="hljs-attr">&quot;extensions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-string">&quot;dbaeumer.vscode-eslint&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-string">&quot;esbenp.prettier-vscode&quot;</span>
<span class="hljs-punctuation">]</span>
</code></pre>
<p>يضمن هذا أن يحصل كل من يستخدم حاوية التطوير على المجموعة نفسها من الإضافات. تجد معرّفات الإضافات في رابط Visual Studio Code Marketplace، أو بالنقر بالزر الأيمن على إضافة في عرض الإضافات واختيار «Copy Extension ID».</p>
<h4>Settings (الإعدادات (settings))</h4>
<p>خاصية <code>settings</code> هذه هي <strong>كائن JSON</strong> يتيح لك تعريف إعدادات Visual Studio Code التي ستُطبَّق <em>داخل</em> حاوية التطوير.</p>
<pre><code class="language-json"><span class="hljs-attr">&quot;settings&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;terminal.integrated.shell.linux&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;/bin/bash&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;editor.formatOnSave&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h4>Port Fowarding (إعادة توجيه المنافذ (Port Fowarding))</h4>
<p>خاصية <code>forwardPorts</code> هي <strong>مصفوفة منافذ</strong> تريد إعادة توجيهها من الحاوية إلى جهازك المضيف.</p>
<p>على سبيل المثال، <code>&quot;forwardPorts&quot;: [3000, 8080, 5432]</code> (يعيد توجيه المنافذ 3000 و8080 و5432 من الحاوية إلى مضيفك).</p>
<p>إن كان تطبيقك على الويب يعمل على المنفذ 3000 داخل الحاوية، فإن إعادة توجيه المنفذ 3000 تتيح لك الوصول إليه على <code>http://localhost:3000</code> في متصفّح جهازك المضيف.</p>
<h4><bdi>Other Random Settings </bdi>(إعدادات أخرى متنوّعة)</h4>
<p><strong><code>workspaceFolder</code>:</strong> يحدّد المسار <em>داخل الحاوية</em> حيث سيُركَّب مجلّد مشروعك. القيمة الافتراضية هي <code>/workspace</code>. لا تحتاج عادةً إلى تغيير هذا.</p>
<p><strong><code>postCreateCommand</code>:</strong> تتيح لك هذه الخاصية تنفيذ أوامر صدفة (shell) <strong>مرة واحدة بعد إنشاء الحاوية وتشغيلها للمرة الأولى.</strong></p>
<ul>
<li><strong>مثال:</strong> <code>&quot;postCreateCommand&quot;: &quot;npm install&quot;</code> (ينفّذ <code>npm install</code> بعد إنشاء الحاوية لتثبيت اعتمادات المشروع).</li>
<li><strong>الاستخدام:</strong> استخدم هذا لتثبيت اعتمادات خاصة بالمشروع، أو تهيئة قواعد البيانات، أو تنفيذ مهام إعداد أخرى ينبغي أن تعمل مرة واحدة فقط.</li>
</ul>
<p><strong><code>postStartCommand</code>:</strong> يشبه <code>postCreateCommand</code>، لكن هذا الأمر يعمل <strong>في كل مرة تبدأ فيها حاوية التطوير.</strong> استخدمه بحذر لأن التنفيذ المتكرّر قد يؤثّر في زمن بدء التشغيل. يُستخدم غالبًا لتشغيل خدمات خلفية أو برامج خفية (daemons) تحتاجها بيئة التطوير.</p>
<p><strong><code>remoteUser</code>:</strong> يحدّد المستخدم الذي تتصل به داخل الحاوية. القيمة الافتراضية هي المستخدم المستخدَم عند بناء الصورة أو تعليمة <code>USER</code> في ملف Dockerfile. قد تحتاج إلى تغييره إن كنت بحاجة إلى سياق مستخدم محدّد.</p>
<h2 id="an-example-مثال"><bdi>An Example </bdi>(مثال)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;name&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Node.js Development Container&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;image&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;mcr.microsoft.com/devcontainers/javascript-node:18&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;extensions&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;dbaeumer.vscode-eslint&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;esbenp.prettier-vscode&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;ms-vscode.js-debug-nodejs&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;settings&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;terminal.integrated.shell.linux&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;/bin/bash&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;editor.formatOnSave&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;eslint.alwaysShowStatus&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span>
  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;forwardPorts&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-number">3000</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;postCreateCommand&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;npm install&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
`,i={book:n,chapter:s,chapterTitle:o,slug:t,title:e,headings:a,html:c};export{n as book,s as chapter,o as chapterTitle,i as default,a as headings,c as html,t as slug,e as title};
