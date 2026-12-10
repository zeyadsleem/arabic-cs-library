const t="kinney",i="visual-studio-code",o="Visual Studio Code",e="vscode-source-control",n="التحكم في المصدر",d=[{depth:2,id:"basic-git-operations-عمليات-git-الأساسية",text:"Basic Git Operations (عمليات Git الأساسية)"},{depth:2,id:"diff-view-عرض-الفروقات",text:"Diff View (عرض الفروقات)"},{depth:2,id:"merge-conflict-resolution-حل-تعارضات-الدمج",text:"Merge Conflict Resolution (حل تعارضات الدمج)"},{depth:2,id:"git-history-سجل-git",text:"Git History (سجل Git)"},{depth:2,id:"git-blame-الإسناد-في-git",text:"Git Blame (الإسناد في Git)"},{depth:2,id:"github-integration-تكامل-github",text:"GitHub Integration (تكامل GitHub)"},{depth:2,id:"another-option-خيار-آخر",text:"Another Option (خيار آخر)"}],s=`<p>Git مدمج في Visual Studio Code مباشرةً، ما يجعل التحكم في الإصدارات يبدو طبيعة ثانية. ومن تجهيز التغييرات وإيداعها إلى التعامل مع عمليات الدمج والدفع إلى المستودعات البعيدة، توفّر الواجهة المدمجة سير عمل سلسًا ومرئيًا. ولنستكشف كيف تستفيد من هذه الميزات — مع بعض الإضافات مثل Git blame وتكامل GitHub وإعادة الأساس التفاعلية — لتبقي شيفرتك نقية وفريقك راضيًا.</p>
<h2 id="basic-git-operations-عمليات-git-الأساسية"><bdi>Basic Git Operations </bdi>(عمليات Git الأساسية)</h2>
<p>في قلب <strong>source control (التحكم في المصدر)</strong> في Visual Studio Code تقع لوحة Source Control (الأيقونة التي تشبه تفرّع فرع في شريط النشاط). وبمجرد فتحها، سترى التغييرات في شجرة عملك، بما فيها أي ملفات مجهّزة وغير مجهّزة. وإليك تفصيل كل عملية:</p>
<ul>
<li><strong>staging (التجهيز):</strong> انقر أيقونة الزائد بجوار الملفات المتغيّرة، أو استخدم زر <code>Stage Changes</code> لتجهيز كل شيء دفعة واحدة.</li>
<li><strong>committing (الإيداع):</strong> أدخل رسالة إيداع في مربع النص أعلى لوحة التحكم في المصدر، ثم اضغط علامة الصح للإيداع.</li>
<li><strong>Pushing &amp; Pulling (الدفع والسحب):</strong> بعد أن تُودع، ادفع تغييراتك إلى المستودع البعيد بالنقر على قائمة النقاط الثلاث (<code>…</code>) واختيار <code>Push</code>، أو استخدم لوحة الأوامر (<code>Ctrl+Shift+P</code> / <code>Cmd+Shift+P</code>) واكتب <code>Git: Push</code>. ويتبع السحب سير عمل مشابهًا (<code>Git: Pull</code>).</li>
<li><strong>Branching (الفروع):</strong> استخدم مؤشر الفرع في شريط الحالة السفلي. والنقر عليه يعرض فرعك الحالي ويقدّم خيارات مثل <code>Create Branch</code> و<code>Checkout Branch</code> و<code>Delete Branch</code>.</li>
<li><strong>merging (الدمج):</strong> انتقل إلى الفرع الذي تريد الدمج فيه، ثم من قائمة التحكم في المصدر أو لوحة الأوامر اختر <code>Git: Merge Branch</code> لجلب التغييرات من فرع آخر.</li>
</ul>
<blockquote>
<p><strong>الطرفية خيار متاح دائمًا</strong></p>
<p>إن كنت تفضّل الطرفية، فكل شيء ما يزال في متناول يدك (<code>git add</code> و<code>git commit</code> وغيرها). ويمكن للطرفية المدمجة في Visual Studio Code أن توفّر مزيجًا جميلًا من تحكم سطر الأوامر وتغذية بصرية في لوحة التحكم في المصدر.</p>
</blockquote>
<h2 id="diff-view-عرض-الفروقات"><bdi>Diff View </bdi>(عرض الفروقات)</h2>
<p>مقارنة تغييرات الشيفرة سهلة بفضل عارض الفروقات في Visual Studio Code. فعند النقر على ملف معدّل في لوحة التحكم في المصدر، سترى عرضًا منقسمًا يُظهر المحتوى <strong>القديم</strong> على جانب والتغييرات <strong>الجديدة</strong> على الجانب الآخر. وتظهر الإضافات بالأخضر والحذوفات بالأحمر. وهذا يساعدك على مراجعة التعديلات سريعًا قبل الإيداع، فيضمن ألّا تُدخل بالخطأ تلك الحيلة التصحيحية نصف المكتملة.</p>
<blockquote>
<p><strong>مقارنة الفروقات بسهولة</strong></p>
<p>يمكنك مقارنة أي ملفين (حتى إن لم يكونا في المستودع نفسه) بالنقر بزر الفأرة الأيمن على ملف في المستكشف واختيار <code>Select for Compare</code>، ثم النقر بزر الفأرة الأيمن على ملف آخر واختيار <code>Compare with Selected</code>.</p>
</blockquote>
<h2 id="merge-conflict-resolution-حل-تعارضات-الدمج"><bdi>Merge Conflict Resolution </bdi>(حل تعارضات الدمج)</h2>
<p>قد تصبح عمليات دمج Git شائكة، لكن أداة حل تعارضات الدمج في Visual Studio Code موجودة لتنقذ الموقف. فكلما نشأ تعارض دمج، تُبرَز الأقسام المتعارضة في الملفات في المحرّر مع خيارات واضحة:</p>
<ul>
<li><strong>Accept Current Change</strong> يبقي تعديلاتك المحلية.</li>
<li><strong>Accept Incoming Change</strong> يأخذ التغييرات من الفرع الذي تدمج منه.</li>
<li><strong>Accept Both Changes</strong> يدمجهما معًا. (استخدمه بحذر إن كانتا متعارضتين فعلًا!)</li>
<li><strong>Compare Changes</strong> يفتح عرض فروقات ليساعدك على تقرير ما تُبقيه.</li>
</ul>
<p>وبعد أن تحل كل تعارض، احفظ الملف وجهّز التغييرات. وسيعلّم Visual Studio Code التعارض كمحلول، ما يتيح لك إتمام الدمج بلطف.</p>
<h2 id="git-history-سجل-git"><bdi>Git History </bdi>(سجل Git)</h2>
<p>لتصفح سجل الإيداعات، استخدم إضافات مثل <code>Git History</code> أو الأوامر المدمجة. وحتى بلا إضافة، يمكنك النقر بزر الفأرة الأيمن على ملف واختيار <code>Timeline</code> لرؤية الإيداعات الأخيرة. وبالإضافة إلى ذلك، يمكنك فتح لوحة الأوامر وكتابة <code>Git: View File History</code> (إن كنت قد ثبّت إضافة توفّر هذه الميزة). ويعرض كل إيداع في السجل تفاصيل مثل رسالة الإيداع والمؤلف والتاريخ، ويمكنك التعمّق لعرض فروقات ذلك الإيداع.</p>
<h2 id="git-blame-الإسناد-في-git"><bdi>Git Blame </bdi>(الإسناد في Git)</h2>
<p>هل تساءلت يومًا من كتب ذلك الجزء المشكوك فيه من الشيفرة؟ إن الإسناد في Git (Git blame) يتولّى ذلك. وفي Visual Studio Code، يمكنك تمرير المؤشر فوق سطر أو تثبيت إضافة مثل <a href="https://marketplace.visualstudio.com/items?itemName=eamodio.gitlens">GitLens</a> لرؤية تعليقات الإسناد التضمينية. وستخبرك أي إيداع لمس ذلك السطر آخر مرة، ومن كتبه، ومتى. إنها طريقة فعّالة لتتبّع المسؤولية — فقط لا تستخدمها لتوبيخ نفسك السابقة بقسوة زائدة.</p>
<h2 id="github-integration-تكامل-github"><bdi>GitHub Integration </bdi>(تكامل GitHub)</h2>
<p>يوفّر Visual Studio Code دعمًا أصليًا لسير عمل GitHub وGitLab وBitbucket. فمثلًا، يمكنك:</p>
<ul>
<li><strong>استنساخ مستودع</strong> بالنقر على أيقونة التحكم في المصدر، ثم قائمة النقاط الثلاث (<code>…</code>)، واختيار <code>Clone Repository</code>. الصق عنوان URL البعيد، واختر مجلدًا محليًا، وانطلق.</li>
<li><strong>إنشاء طلبات سحب</strong> باستخدام إضافة GitHub Pull Requests (أو إضافة مشابهة لـ GitLab أو Bitbucket). ويمنحك هذا عرضًا متخصّصًا في Visual Studio Code لإدارة طلبات السحب وإضافة التعليقات ومراجعة الشيفرة دون مغادرة محرّرك.</li>
<li><strong>الدفع إلى مستودعات خاصة أو عامة</strong> باستخدام الميزتين نفسيهما <code>Push</code> أو <code>Publish Branch</code> في قائمة التحكم في المصدر.</li>
</ul>
<blockquote>
<p><strong>تكامل أعمق مع GitHub</strong></p>
<p>إن أردت تكاملًا أعمق، فمجموعة إضافات GitHub الرسمية تتيح لك تسجيل الدخول إلى GitHub وإدارة المشكلات وطلبات السحب وغيرها، كل ذلك من داخل Visual Studio Code.</p>
</blockquote>
<h2 id="another-option-خيار-آخر"><bdi>Another Option </bdi>(خيار آخر)</h2>
<p>بدلًا من ذلك، تعجبني أيضًا <a href="https://github.com/desktop">GitHub Desktop</a>.</p>
<p><img src="/arabic-cs-library/images/kinney/2d949d9da28b43ff.webp" alt="GitHub Desktop"></p>
`,c={book:t,chapter:i,chapterTitle:o,slug:e,title:n,headings:d,html:s};export{t as book,i as chapter,o as chapterTitle,c as default,d as headings,s as html,e as slug,n as title};
