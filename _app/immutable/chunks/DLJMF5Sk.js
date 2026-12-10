const e="kinney",t="visual-studio-code",o="Visual Studio Code",n="vscode-editor-layout",s="تنسيق المحرّر (Editor Layout)",i=[{depth:2,id:"open-editors-المحررات-المفتوحة-open-editors",text:"Open Editors (المحرّرات المفتوحة (Open Editors))"},{depth:2,id:"splitting-التقسيم-splitting",text:"Splitting (التقسيم (Splitting))"},{depth:2,id:"multiple-windows-نوافذ-متعددة-multiple-windows",text:"Multiple Windows (نوافذ متعدّدة (Multiple Windows))"},{depth:2,id:"zen-mode-وضع-zen-zen-mode",text:"Zen Mode (وضع Zen (Zen Mode))"},{depth:2,id:"splitting-the-editor-تقسيم-المحرر-splitting-the-editor",text:"Splitting the Editor (تقسيم المحرّر (Splitting the Editor))"},{depth:2,id:"move-across-tabs-الانتقال-عبر-التبويبات-move-across-tabs",text:"Move Across Tabs (الانتقال عبر التبويبات (Move Across Tabs))"},{depth:2,id:"jump-between-editor-groups-القفز-بين-مجموعات-المحرر-jump-between-editor-groups",text:"Jump Between Editor Groups (القفز بين مجموعات المحرّر (Jump Between Editor Groups))"},{depth:2,id:"jump-to-a-line-القفز-إلى-سطر-jump-to-a-line",text:"Jump to a Line (القفز إلى سطر (Jump to a Line))"},{depth:2,id:"go-to-bracket-الانتقال-إلى-قوس-go-to-bracket",text:"Go to Bracket (الانتقال إلى قوس (Go to Bracket))"},{depth:2,id:"open-the-integrated-terminal-فتح-الطرفية-المدمجة-open-the-integrated-terminal",text:"Open the Integrated Terminal (فتح الطرفية المدمجة (Open the Integrated Terminal))"},{depth:2,id:"customizing-your-panels-تخصيص-لوحاتك-customizing-your-panels",text:"Customizing Your Panels (تخصيص لوحاتك (Customizing Your Panels))"},{depth:2,id:"managing-open-editors-إدارة-المحررات-المفتوحة-managing-open-editors",text:"Managing Open Editors (إدارة المحرّرات المفتوحة (Managing Open Editors))"},{depth:2,id:"troubleshooting-amp-additional-tips-استكشاف-الأخطاء-ونصائح-إضافية-troubleshooting-amp-additional-tips",text:"Troubleshooting &amp; Additional Tips (استكشاف الأخطاء ونصائح إضافية (Troubleshooting &amp; Additional Tips))"}],p=`<p>المكان الأكثر منطقية للبدء هو التأقلم مع المحرّر نفسه. إذا تمكّنا من جعل الأشياء الصغيرة المُتعبة التي نحتاج إلى فعلها <em>أسرع</em>، فسيكون لدينا مزيد من الطاقة الذهنية لجميع أشياء «الدماغ الكبير» (Big Brain™) التي arguably ما نُدفع لأجله — بدلاً من النقر بالفأرة بحثًا عن ذلك الملف المهم.</p>
<p>يتيح لك Visual Studio Code إعادة ترتيب <strong>views (العروض)</strong> و<strong>panels (اللوحات)</strong> بحيث تكون المعلومات التي تحتاجها دائمًا في المقدّمة والمركز. يمكنك سحب وإسقاط اللوحات (مثل <code>Explorer</code>، <code>Debug</code>، أو <code>Terminal</code>) إلى مناطق مختلفة من الشاشة لتناسب تفضيلك. تحت قائمة <code>View</code>، ستجد <code>Appearance</code>، حيث يمكنك تبديل الأشرطة الجانبية، وأشرطة النشاط، وموقع اللوحة.</p>
<p>إن أحببت إعدادًا أنظف، ففكّر في إخفاء اللوحة بالكامل. عندما تحتاجها مرة أخرى، يمكنك استعادتها بسهولة عبر <code>View -&gt; Appearance -&gt; Show Panel</code>. يساعد هذا الضبط ذهابًا وإيابًا في إبقاء محرّرك خاليًا من الفوضى متى دعت الحاجة إلى تركيز عميق.</p>
<blockquote>
<p><strong>عند الشك، استخدم لوحة الأوامر</strong></p>
<p>إن فقدت يومًا أثر لوحة أو شريط جانبي، فاستخدم لوحة الأوامر (<code>Ctrl+Shift+P</code> أو <code>Cmd+Shift+P</code> على macOS) للبحث عن أمر مثل <code>View: Toggle Sidebar Visibility</code> وإعادته فورًا.</p>
</blockquote>
<h2 id="open-editors-المحررات-المفتوحة-open-editors">Open Editors (المحرّرات المفتوحة (Open Editors))</h2>
<p>يعرض قسم <code>Open Editors</code> في لوحة Explorer جميع الملفات المفتوحة حاليًا في المحرّر. تعمل هذه الميزة كمرجع سريع لرؤية كل ما تعمل عليه بنظرة واحدة. إن تراكمت لديك ملفات كثيرة مدرجة there، فأغلق التبويبات التي لم تعد تستخدمها للحفاظ على القائمة موجزة وأسهل في المسح.</p>
<p>ميزة أقل شهرة في منطقة <code>Open Editors</code> هي أنها تتيح لك إعادة ترتيب التبويبات المفتوحة ببساطة عبر سحب أسماء الملفات لأعلى أو لأسفل في القائمة. إنها تُطابق ترتيب تبويباتك في منطقة المحرّر العلوية، مما يتيح لك إدارة ملفاتك المفتوحة من أي من الموقعين دون أن تفوتك نبضة.</p>
<h2 id="splitting-التقسيم-splitting">Splitting (التقسيم (Splitting))</h2>
<p>يتيح تقسيم المحرّر مقارنات جنبًا إلى جنب أو التحرير في أماكن متعدّدة في آن واحد. يمكنك التقسيم عموديًا أو أفقيًا. على سبيل المثال، إن كنت تراجع ملف TypeScript لمكوّن React بينما تحرّر CSS المرتبط به، فإن تقسيم محرّرك يتيح لك رؤية كلا الملفين في الوقت نفسه.</p>
<p>لتقسيم محرّرك بسرعة، انقر بزر الفأرة الأيمن على تبويب الملف الذي تشاهده واختر <code>Split Editor</code>. بديلًا، يمكنك استخدام قائمة <code>View -&gt; Editor Layout</code> أو أيقونات التقسيم في الزاوية العلوية اليمنى من محرّرك. إغلاق لوحة ما هو مجرد مسألة النقر على <code>x</code> في التبويب أو سحبه إلى موقعه الأصلي.</p>
<blockquote>
<p><strong>التبديل بين التخطيطات</strong></p>
<p>هل تريد التبديل بسرعة بين تخطيطات التقسيم؟ ابحث عن <code>View: Toggle Editor Group Layout</code> في لوحة الأوامر للتبديل بين التقسيمات الأفقية والعمودية. الأمر أشبه بتدوير مكتبك دون الحاجة إلى تحريك أي شيء ثقيل.</p>
</blockquote>
<h2 id="multiple-windows-نوافذ-متعددة-multiple-windows">Multiple Windows (نوافذ متعدّدة (Multiple Windows))</h2>
<p>أنا قادم من محرّر لم تكن فيه لوحات مقسّمة — أقصدك أنت، TextMate. لذا، <em>هكذا</em> كنت أعيش حياتي. لكن في هذه الأيام — أميل إلى التمسّك بنافذة واحدة مع مجموعات محرّرات متعدّدة. هذا said، أنا أيضًا لا أستخدم شاشات متعدّدة.</p>
<p>أحيانًا، التقسيم لا يكفي. قد تكون النوافذ المتعدّدة هي الحل إن كنت ت jongling many files or separate projects. يمكنك فتح مثيل آخر من Visual Studio Code من قائمة <code>File -&gt; New Window</code>، أو باستخدام أمر لوحة الأوامر <code>New Window</code>. يمكن لكل نافذة بعدها التركيز على مجموعة distinct من الملفات أو مجلد مشروع مختلف.</p>
<p>إن كنت تعمل على ميزة كبيرة وتراقب أيضًا سجلات (logs) أو ملف خادم في مجلد آخر، فإن النوافذ المتعدّدة تمنعك من فقدان السياق. رتّب هذه النوافذ على شاشات متعدّدة أو ثبّتها جنبًا إلى جنب لمناخ «مركز القيادة».</p>
<h2 id="zen-mode-وضع-zen-zen-mode">Zen Mode (وضع Zen (Zen Mode))</h2>
<p>وضع Zen هو الحل المثالي للتأمل في الشيفرة. عند تفعيله، يُزيل وضع Zen جميع الأشرطة، واللوحات، والمشتّتات، تاركًا لك محرّرًا بملء الشاشة للتركيز على كتابة الشيفرة أو قراءتها. لتفعيل وضع Zen، بدّله تحت <code>View -&gt; Appearance -&gt; Zen Mode</code>، أو ابحث عن <code>View: Toggle Zen Mode</code> في لوحة الأوامر.</p>
<p>بمجرد دخولك وضع Zen، يمكنك مع ذلك التحويم قرب حواف الشاشة لإظهار الأشرطة المخفية، أو استخدام اختصاراتك المعتادة كما هي. اخرج من وضع Zen بالطريقة نفسها التي دخلته بها — عبر نفس القائمة أو بالضغط على <code>Escape</code> مرتين.</p>
<blockquote>
<p><strong>إضافة اختصارات لوضع Zen</strong></p>
<p>إن كنت تستخدم وضع Zen بشكل متكرّر، فعيّن اختصار لوحة مفاتيح مخصصًا له في اختصاراتك (<code>File -&gt; Preferences -&gt; Keyboard Shortcuts</code> أو <code>Code -&gt; Preferences -&gt; Keyboard Shortcuts</code> على macOS). ستكون على مسافة ضغطة مفتاح واحدة من ذلك الصفاء البسيط المطمئن.</p>
</blockquote>
<h2 id="splitting-the-editor-تقسيم-المحرر-splitting-the-editor">Splitting the Editor (تقسيم المحرّر (Splitting the Editor))</h2>
<p>استخدم <code>Cmd+\\</code> أو <code>Ctrl+\\</code> لتقسيم المحرّر إلى لوحة جديدة.</p>
<h2 id="move-across-tabs-الانتقال-عبر-التبويبات-move-across-tabs">Move Across Tabs (الانتقال عبر التبويبات (Move Across Tabs))</h2>
<p>استخدم <code>Cmd-Option-⃗➡️</code> و <code>Cmd-Option-⬅️</code> للانتقال من تبويب إلى تبويب. على Windows، يمكنك استخدام <code>Ctrl-Alt-➡️</code> و <code>Ctrl-Alt-⬅️</code>.</p>
<h2 id="jump-between-editor-groups-القفز-بين-مجموعات-المحرر-jump-between-editor-groups">Jump Between Editor Groups (القفز بين مجموعات المحرّر (Jump Between Editor Groups))</h2>
<p>لديك خياران هنا.</p>
<ol>
<li>يمكنك القفز إلى مجموعة <em>محدّدة</em>.</li>
<li>يمكنك التنقّل بين المجموعات باستخدام مفاتيح الأسهم.</li>
</ol>
<p><img src="/arabic-cs-library/images/kinney/ba39abbdce48a662.webp" alt="التبديل بين المجموعات في Visual Studio Code"></p>
<h2 id="jump-to-a-line-القفز-إلى-سطر-jump-to-a-line">Jump to a Line (القفز إلى سطر (Jump to a Line))</h2>
<p>استخدم <code>Ctrl-G</code> للقفز إلى سطر محدد.</p>
<p><img src="/arabic-cs-library/images/kinney/3ebd3fc067fbef04.webp" alt="القفز إلى سطر"></p>
<h2 id="go-to-bracket-الانتقال-إلى-قوس-go-to-bracket">Go to Bracket (الانتقال إلى قوس (Go to Bracket))</h2>
<p>أمر الانتقال إلى قوس (Go to Bracket) ينتقل من القوس الافتتاحي إلى القوس الختامي. هناك أيضًا إمكانية <strong>Select to Bracket</strong>، لكنها لا تملك اختصارًا — افتراضيًا. سننظر لاحقًا في كيفية إضافة واحد.</p>
<p><img src="/arabic-cs-library/images/kinney/42ca5a1e60ba6784.webp" alt="الانتقال إلى قوس"></p>
<h2 id="open-the-integrated-terminal-فتح-الطرفية-المدمجة-open-the-integrated-terminal">Open the Integrated Terminal (فتح الطرفية المدمجة (Open the Integrated Terminal))</h2>
<p>يمكنك استخدام <code>Ctrl-Backtick</code> لفتح الطرفية المدمجة.</p>
<h2 id="customizing-your-panels-تخصيص-لوحاتك-customizing-your-panels">Customizing Your Panels (تخصيص لوحاتك (Customizing Your Panels))</h2>
<p>يتيح لك VS Code ليس فقط إعادة ترتيب اللوحات بل أيضًا تغيير حجمها للحصول على تركيز مثالي. اضبط الحدود بين اللوحات لتخصيص مزيد من المساحة للعروض الأكثر استخدامًا، مثل Explorer أو Terminal. بمجرد حصولك على تخطيطك المثالي، احفظ إعدادات مساحة العمل للحفاظ على هذه الإعدادات بين الجلسات. على سبيل المثال، يمكنك حفظ تخطيطك باستخدام:</p>
<pre><code class="language-json"><span class="hljs-comment">// In your workspace configuration file</span>
<span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;folders&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;path&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;.&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;settings&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;workbench.panel.defaultLocation&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;bottom&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;workbench.editor.enablePreview&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">false</span></span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<blockquote>
<p><strong>احفظ تخطيطك</strong></p>
<p>استخدم <code>File → Save Workspace As…</code> للإبقاء على أحجام لوحاتك ومواقعها المخصّصة intact.</p>
</blockquote>
<h2 id="managing-open-editors-إدارة-المحررات-المفتوحة-managing-open-editors">Managing Open Editors (إدارة المحرّرات المفتوحة (Managing Open Editors))</h2>
<p>قسم المحرّرات المفتوحة (Open Editors) هو أكثر من مجرد قائمة بسيطة — يمكن تحسينه لزيادة الإنتاجية. ثبّت الملفات المستخدمة بشكل متكرّر للإبقاء عليها مرئية، حتى عندما تكون تبويبات متعدّدة مفتوحة. يمكنك أيضًا إعادة ترتيب القائمة لتجميع الملفات ذات الصلة معًا، مما يُطابق الترتيب في منطقة المحرّر العلوية ويساعد في الحفاظ على سير عمل net.</p>
<blockquote>
<p><strong>أبقِها منظّمة</strong></p>
<p>أغلق الملفات التي لم تعد تحتاجها بانتظام وثبّت تلك التي تصل إليها بشكل متكرّر للحصول على عرض Open Editors أنظف.</p>
</blockquote>
<h2 id="troubleshooting-amp-additional-tips-استكشاف-الأخطاء-ونصائح-إضافية-troubleshooting-amp-additional-tips">Troubleshooting &amp; Additional Tips (استكشاف الأخطاء ونصائح إضافية (Troubleshooting &amp; Additional Tips))</h2>
<p>حتى مع بيئة مُعدّة بشكل مثالي، قد تواجه أعطالًا عرضية. إن اختفت لوحة أو عرض فجأة، فاستخدم لوحة الأوامر (<code>Ctrl+Shift+P</code> أو <code>Cmd+Shift+P</code>) وشغّل أوامر مثل <code>View: Reset View Locations</code> أو <code>Toggle Sidebar Visibility</code>. لمشكلات الأداء في المشاريع الأكبر، فكّر في إغلاق الملفات غير المستخدمة أو تعطيل الإضافات غير الأساسية مؤقتًا للإبقاء على VS Code يعمل بسلاسة.</p>
<blockquote>
<p><strong>ابقَ منتجًا</strong></p>
<p>حدّث إعدادات مساحة العمل والإضافات بانتظام لتجنّب الأخطاء الشائعة والحفاظ على بيئة تطوير فعّالة.</p>
</blockquote>
`,a={book:e,chapter:t,chapterTitle:o,slug:n,title:s,headings:i,html:p};export{e as book,t as chapter,o as chapterTitle,a as default,i as headings,p as html,n as slug,s as title};
