const t="kinney",n="visual-studio-code",i="Visual Studio Code",e="editing-settings-through-the-vs-code-ui",s="تحرير الإعدادات (بصريًا)",o=[{depth:2,id:"accessing-the-settings-editor-الوصول-إلى-محرر-الإعدادات",text:"Accessing the Settings Editor (الوصول إلى محرّر الإعدادات)"},{depth:2,id:"filtering-and-comparing-settings-تصفية-الإعدادات-ومقارنتها",text:"Filtering and Comparing Settings (تصفية الإعدادات ومقارنتها)"},{depth:2,id:"viewing-default-settings-عرض-الإعدادات-الافتراضية",text:"Viewing Default Settings (عرض الإعدادات الافتراضية)"},{depth:2,id:"syncing-and-sharing-settings-مزامنة-الإعدادات-ومشاركتها",text:"Syncing and Sharing Settings (مزامنة الإعدادات ومشاركتها)"},{depth:2,id:"directly-editing-settings-files-تحرير-ملفات-الإعدادات-مباشرة",text:"Directly Editing Settings Files (تحرير ملفات الإعدادات مباشرةً)"},{depth:2,id:"resetting-and-copying-settings-إعادة-ضبط-الإعدادات-ونسخها",text:"Resetting and Copying Settings (إعادة ضبط الإعدادات ونسخها)"},{depth:2,id:"navigating-the-settings-editor-التنقل-في-محرر-الإعدادات",text:"Navigating the Settings Editor (التنقّل في محرّر الإعدادات)"}],g=`<p>محرّر الإعدادات هو واجهة Visual Studio Code سهلة الاستخدام لتصفّح الإعدادات وتعديلها. وهو يوفّر قائمة قابلة للبحث بكل الإعدادات المتاحة، مع أوصافها وقيمها الحالية.</p>
<h2 id="accessing-the-settings-editor-الوصول-إلى-محرر-الإعدادات"><bdi>Accessing the Settings Editor </bdi>(الوصول إلى محرّر الإعدادات)</h2>
<ul>
<li><strong>القائمة:</strong> اذهب إلى <code>File</code> (أو <code>Code</code> على macOS) &gt; <code>Preferences</code> &gt; <code>Settings</code> (أو <code>Code</code> &gt; <code>Settings</code> &gt; <code>Settings</code> على macOS).</li>
<li><strong>اختصار لوحة المفاتيح:</strong> اضغط <code>Ctrl+,</code> (على Windows و Linux) أو <code>Cmd+,</code> (على macOS).</li>
<li><strong>لوحة الأوامر:</strong> افتح لوحة الأوامر (<code>Ctrl+Shift+P</code> أو <code>Cmd+Shift+P</code>) واكتب “Settings” أو “Preferences: Open Settings (UI)“.</li>
</ul>
<h2 id="filtering-and-comparing-settings-تصفية-الإعدادات-ومقارنتها"><bdi>Filtering and Comparing Settings </bdi>(تصفية الإعدادات ومقارنتها)</h2>
<p>إلى جانب شريط البحث الأساسي، يمكنك الاستفادة من معاملات البحث لتنقية نتائجك. فمثلًا، تُظهر كتابة <code>@modified</code> الإعدادات التي غيّرتها عن قيمها الافتراضية فقط. وبالمثل، يعرض <code>@builtin</code> القيم الافتراضية الأصلية التي يوفّرها Visual Studio Code. وهذه المعاملات مفيدة خصوصًا في تشخيص المشكلات أو تدقيق تخصيصاتك.</p>
<h2 id="viewing-default-settings-عرض-الإعدادات-الافتراضية"><bdi>Viewing Default Settings </bdi>(عرض الإعدادات الافتراضية)</h2>
<p>يفيدك أحيانًا مقارنة تغييراتك بالقيم الافتراضية. ويمكنك النقر على الرابط المسمّى “Open Default Settings (JSON)” داخل محرّر الإعدادات. ويعرض هذا العرض للقراءة فقط كل الإعدادات المدمجة مع قيمها الافتراضية وأوصافها، ما يساعدك على فهم الخيارات المتاحة فهمًا أفضل.</p>
<h2 id="syncing-and-sharing-settings-مزامنة-الإعدادات-ومشاركتها"><bdi>Syncing and Sharing Settings </bdi>(مزامنة الإعدادات ومشاركتها)</h2>
<p>يوفّر Visual Studio Code ميزة مزامنة الإعدادات (Settings Sync) التي ترفع تخصيصاتك إلى السحابة تلقائيًا وتزامنها بين أجهزتك. وعند تمكين مزامنة الإعدادات، ينتقل أي تغيير تجريه في محرّر الإعدادات إلى جميع نسخك المثبّتة. وهذا مفيد خصوصًا عند إعداد جهاز جديد أو العمل على أجهزة متعددة، إذ يضمن بيئة متّسقة في كل مكان.</p>
<h2 id="directly-editing-settings-files-تحرير-ملفات-الإعدادات-مباشرة"><bdi>Directly Editing Settings Files </bdi>(تحرير ملفات الإعدادات مباشرةً)</h2>
<p>لمن يفضّلون التحكّم الدقيق، يتيح لك رابط “Edit in settings.json” فتح ملف تهيئتك مباشرةً. ويدعم هذا الملف IntelliSense والتحقّق من المخطّط، ما يسهّل إدخال قيم صحيحة. وتُخزّن إعدادات المستخدم في ملف مركزي، بينما تقيم إعدادات مساحة العمل في مجلد <code>.vscode</code> داخل مشروعك. والإلمام بهذه الملفات مفيد جدًا عندما تحتاج إلى تغييرات جماعية أو مشاركة التهيئات مع فريقك.</p>
<h2 id="resetting-and-copying-settings-إعادة-ضبط-الإعدادات-ونسخها"><bdi>Resetting and Copying Settings </bdi>(إعادة ضبط الإعدادات ونسخها)</h2>
<p>عندما تحتاج إلى إرجاع إعداد إلى قيمته الافتراضية، انقر ببساطة أيقونة إعادة الضبط (الترس) بجوار الإعداد. وإضافةً إلى ذلك، يكشف مرور المؤشر على أي إعداد عن خيارات لنسخ معرّفه أو تصديره بصيغة JSON. وهذه الميزات مفيدة لمشاركة التهيئات مع زملاء العمل أو لكتابة سكربتات إعداد البيئات.</p>
<p>وكل تحسين من هذه التحسينات في محرّر الإعدادات لا يحسّن قدرتك على تخصيص Visual Studio Code فحسب، بل يبسّط أيضًا عملية إدارة بيئة تطويرك.</p>
<h2 id="navigating-the-settings-editor-التنقل-في-محرر-الإعدادات"><bdi>Navigating the Settings Editor </bdi>(التنقّل في محرّر الإعدادات)</h2>
<ul>
<li><strong>شريط البحث:</strong> شريط البحث في الأعلى أداتك الأساسية للعثور على إعدادات محدّدة. اكتب كلمات مفتاحية متعلّقة بالإعداد الذي تريد تعديله (مثل “font” و “indentation” و “autosave”). وسيرشّح Visual Studio Code قائمة الإعدادات أثناء كتابتك.</li>
<li><strong>قائمة الإعدادات:</strong> تعرض المساحة الرئيسية في محرّر الإعدادات الإعدادات. وهي مجمّعة في فئات (مثل “Text Editor” و “Workbench” و “Extensions”). ويمكنك توسيع الفئات أو طيّها لتصفّح الإعدادات المرتبطة بها.</li>
<li><strong>أنواع الإعدادات وقيمها:</strong> يُعرض كل إعداد بقيمته الحالية ووصف موجز له. ويشير نوع الإعداد إلى عنصر الإدخال: <strong>Boolean:</strong> مربّع اختيار لقيم <code>true</code> أو <code>false</code>. <strong>String:</strong> حقل إدخال نصي للقيم النصية. <strong>Number:</strong> حقل إدخال رقمي بأدوات زيادة ونقصان. <strong>Dropdown/Enum:</strong> قائمة منسدلة للاختيار من خيارات محدّدة مسبقًا. <strong>Array:</strong> رابط “Edit in settings.json”1 يفتح ملف <code>settings.json</code> لتعديل المصفوفة. <strong>Object:</strong> رابط “Edit in settings.json” يفتح ملف <code>settings.json</code> لتعديل الكائن.
<ul>
<li><strong>Boolean:</strong> مربّع اختيار لقيم <code>true</code> أو <code>false</code>.</li>
<li><strong>String:</strong> حقل إدخال نصي للقيم النصية.</li>
<li><strong>Number:</strong> حقل إدخال رقمي بأدوات زيادة ونقصان.</li>
<li><strong>Dropdown/Enum:</strong> قائمة منسدلة للاختيار من خيارات محدّدة مسبقًا.</li>
<li><strong>Array:</strong> رابط “Edit in settings.json”1 يفتح ملف <code>settings.json</code> لتعديل المصفوفة.</li>
<li><strong>Object:</strong> رابط “Edit in settings.json” يفتح ملف <code>settings.json</code> لتعديل الكائن.</li>
</ul>
</li>
<li><strong>مفتاح النطاق:</strong> في أعلى محرّر الإعدادات، تجد مفاتيح للتبديل بين إعدادات “User” و “Workspace”. فتأكّد من أنك في النطاق الصحيح (User أو Workspace) قبل إجراء التغييرات. وإعدادات المجلدات غير قابلة للتحرير مباشرةً من الواجهة، ويجب ضبطها في <code>settings.json</code>.</li>
<li><strong>رابط “Edit in settings.json”:</strong> في بعض الإعدادات، وخصوصًا المعقّدة منها مثل المصفوفات أو الكائنات، سترى رابط “Edit in settings.json” بدلًا من عنصر إدخال مباشر. وسيؤدي النقر على هذا الرابط إلى فتح ملف <code>settings.json</code>، ما يتيح لك تحرير الإعداد مباشرةً بتنسيق JSON.</li>
<li><strong>أيقونة الترس (إجراءات الإعداد):</strong> يكشف مرور المؤشر على إعداد عن أيقونة ترس. ويوفّر النقر على هذه الأيقونة خيارات مثل: <strong>Copy Setting ID:</strong> ينسخ المعرّف الفريد للإعداد إلى الحافظة، وهو مفيد لمشاركة الإعدادات أو كتابة السكربتات. <strong>Copy Setting as JSON:</strong> ينسخ الإعداد بتنسيق JSON، بما في ذلك قيمته الحالية ونطاقه. <strong>Reset Setting:</strong> يعيد الإعداد إلى قيمته الافتراضية.
<ul>
<li><strong>Copy Setting ID:</strong> ينسخ المعرّف الفريد للإعداد إلى الحافظة، وهو مفيد لمشاركة الإعدادات أو كتابة السكربتات.</li>
<li><strong>Copy Setting as JSON:</strong> ينسخ الإعداد بتنسيق JSON، بما في ذلك قيمته الحالية ونطاقه.</li>
<li><strong>Reset Setting:</strong> يعيد الإعداد إلى قيمته الافتراضية.</li>
</ul>
</li>
</ul>
<p>لتغيير قيمة إعداد، تفاعل ببساطة مع عنصر الإدخال في محرّر الإعدادات. ففي إعدادات Boolean، بدّل مربّع الاختيار. وفي إعدادات String أو Number، اكتب القيمة المطلوبة. وفي إعدادات القوائم المنسدلة، اختر خيارًا من القائمة. ويحفظ Visual Studio Code التغييرات تلقائيًا أثناء إجرائها.</p>
`,d={book:t,chapter:n,chapterTitle:i,slug:e,title:s,headings:o,html:g};export{t as book,n as chapter,i as chapterTitle,d as default,o as headings,g as html,e as slug,s as title};
