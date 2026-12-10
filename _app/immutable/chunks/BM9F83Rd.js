const n="kinney",e="visual-studio-code",t="Visual Studio Code",i="vscode-integrated-terminal",s="الطرفية المدمجة",o=[{depth:2,id:"creating-and-managing-multiple-terminals-إنشاء-طرفيات-متعددة-وإدارتها",text:"Creating and Managing Multiple Terminals (إنشاء طرفيات متعددة وإدارتها)"},{depth:2,id:"terminal-profiles-أنماط-الطرفية",text:"Terminal Profiles (أنماط الطرفية)"},{depth:2,id:"splitting-terminals-تقسيم-الطرفية",text:"Splitting Terminals (تقسيم الطرفية)"},{depth:2,id:"terminal-customization-تخصيص-الطرفية",text:"Terminal Customization (تخصيص الطرفية)"},{depth:2,id:"tasks-and-the-terminal-المهام-والطرفية",text:"Tasks and the Terminal (المهام والطرفية)"},{depth:2,id:"shell-integration-تكامل-الطرفية",text:"Shell Integration (تكامل الطرفية)"},{depth:2,id:"searching-within-the-terminal-البحث-داخل-الطرفية",text:"Searching Within the Terminal (البحث داخل الطرفية)"},{depth:2,id:"focusing-the-active-terminal-تركيز-الطرفية-النشطة",text:"Focusing the Active Terminal (تركيز الطرفية النشطة)"},{depth:2,id:"terminal-session-persistence-استمرارية-جلسة-الطرفية",text:"Terminal Session Persistence (استمرارية جلسة الطرفية)"}],a=`<p>الطرفية المدمجة واضحة ومباشرة إلى حد كبير، لكن دعنا ننظر في بعض الطرق التي يمكننا بها الارتقاء بها إلى المستوى التالي، كما يقولون.</p>
<blockquote>
<p><strong>الطريقة السريعة</strong></p>
<p>الضغط على <code>Cmd+Backtick</code> أو <code>Ctrl-Backtick</code> يفتح الطرفية المدمجة.</p>
</blockquote>
<h2 id="creating-and-managing-multiple-terminals-إنشاء-طرفيات-متعددة-وإدارتها"><bdi>Creating and Managing Multiple Terminals </bdi>(إنشاء طرفيات متعددة وإدارتها)</h2>
<p>غالبًا ما يكون تشغيل طرفيات متعددة في الوقت نفسه أمرًا حاسمًا في التطوير الحديث. فقد تحتاج طرفية واحدة لتشغيل خادم محلي وأخرى للفحص الساكن أو الاختبار. وفي Visual Studio Code، فتح طرفيات جديدة بسيط كالنقر على زر الزائد (<code>+</code>) في الزاوية العلوية اليمنى من لوحة الطرفية. وتعمل كل طرفية جديدة في نسخة خاصة بها، تظهر في قائمة منسدلة تتيح لك التبديل بينها بلا عناء.</p>
<p>وإغلاق طرفية لم تعد تحتاجها يتم بالنقر على أيقونة سلة المهملات أو باستخدام قائمة السياق بالنقر بزر الفأرة الأيمن على تبويب الطرفية. أما التبديل بين الطرفيات فهو مسألة اختيار الجلسة المطلوبة من القائمة المنسدلة، ويمكنك إعادة تسميتها للوضوح بالنقر المزدوج على عنوان تبويب الطرفية. ويضمن لك هذا الوصول السريع إلى بيئات متعددة ألّا تضطر إلى إيقاف عملية لتشغيل أخرى.</p>
<blockquote>
<p><strong>طرفيات متعددة بسهولة</strong></p>
<p>إذا كنت تحتاج كثيرًا إلى المجموعة نفسها من الطرفيات (مثل خادم ومراقب بناء ومراقب اختبارات)، ففكّر في كتابة مهمة طرفية سريعة لتشغيلها كلها دفعة واحدة. إنه مثل استدعاء طاقم الصيانة الشخصي لديك لتشغيل كل شيء في وقت واحد.</p>
</blockquote>
<h2 id="terminal-profiles-أنماط-الطرفية"><bdi>Terminal Profiles </bdi>(أنماط الطرفية)</h2>
<p>يمكنك التبديل بين أنماط أوامر الطرفية (shell profiles) مختلفة — bash وzsh وPowerShell وWSL وغيرها. ولإعداد هذه الأنماط، افتح لوحة الأوامر (<code>Ctrl+Shift+P</code> أو <code>Cmd+Shift+P</code> على macOS) وابحث عن <code>Terminal: Select Default Profile</code>. فتظهر قائمة بأوامر الطرفية المكتشفة تتيح لك اختيار المفضّلة لديك.</p>
<p>ولمزيد من التحكم، اتجه إلى إعداداتك (انقر أيقونة الترس في أسفل اليسار، ثم <code>Settings</code>) وابحث عن <code>Terminal &gt; Integrated &gt; Profiles</code>. ومن هناك يمكنك تعريف أنماط مخصّصة بمسارات محدّدة ومتغيّرات بيئة ومعاملات سطر أوامر. وسواء كنت تعمل عبر أنظمة متعددة أو تتنقّل بين مشاريع Node.js و Python، فقد تكون هذه الأنماط منقذة.</p>
<h2 id="splitting-terminals-تقسيم-الطرفية"><bdi>Splitting Terminals </bdi>(تقسيم الطرفية)</h2>
<p>أحيانًا تريد إبقاء طرفيات متعددة في المرأى في الوقت نفسه. ويتيح لك تقسيم الطرفية رؤية جلستين أو أكثر جنبًا إلى جنب (أو متراصّة) داخل اللوحة نفسها. وإليك كيف تفعل ذلك:</p>
<ul>
<li>انقر أيقونة التقسيم في شريط أدوات لوحة الطرفية لإنشاء طرفية مقسّمة جديدة.</li>
<li>أو انقر بزر الفأرة الأيمن على تبويب طرفية موجود واختر <code>Split</code> من قائمة السياق.</li>
<li>يمكنك اختيار التقسيم أفقيًا أو رأسيًا بتبديل أيقونة التخطيط قرب الزاوية العلوية اليمنى من نافذة الطرفية.</li>
</ul>
<p>هذه القدرة مثالية للمقارنة السريعة بين سجلات العميل والخادم، أو لتشغيل عمليتين متوازيتين دون التنقل بين التبويبات.</p>
<h2 id="terminal-customization-تخصيص-الطرفية"><bdi>Terminal Customization </bdi>(تخصيص الطرفية)</h2>
<p>يوفّر Visual Studio Code طرقًا كثيرة لضبط مظهر الطرفية بدقة. فإلى جانب ضبط شكل الخط وحجمه فحسب (في <code>Terminal &gt; Integrated: Font Family</code> و<code>Font Size</code>)، يمكنك أيضًا ضبط الألوان وأنماط المؤشر وحتى سلوك الوميض. فمثلًا، يمكنك إعداد مؤشر أخضر نيوني أو سمة أكثر هدوءًا لتتناسب مع محرّرك.</p>
<p>وفي ملف JSON لإعداداتك (أو عبر الواجهة الرسومية)، ابحث عن خيارات <code>terminal.integrated.*</code>. وسترى خصائص مثل <code>terminal.integrated.cursorStyle</code> و<code>terminal.integrated.cursorBlinking</code> وتخصيصات ألوان متنوعة تحت <code>workbench.colorCustomizations</code>. وجرّب كما تشاء للوصول إلى النمط الذي يجعلك أكثر إنتاجية — فقط لا تجعل الألوان صارخة لدرجة تشعرك بأنك تبرمج في حفلة صاخبة.</p>
<h2 id="tasks-and-the-terminal-المهام-والطرفية"><bdi>Tasks and the Terminal </bdi>(المهام والطرفية)</h2>
<blockquote>
<p><strong>سنتحدّث أكثر عن المهام بعد قليل</strong></p>
<p>يمكنك إلقاء نظرة سريعة <a href="https://stevekinney.com/courses/visual-studio-code/vscode-tasks">هنا</a>، إن أردت.</p>
</blockquote>
<p>غالبًا ما تعمل مهام Visual Studio Code مباشرةً في الطرفية المدمجة افتراضيًا. وهذا يشمل مهام البناء ومهام الاختبار ومهام الفحص الساكن وغيرها. وتتيح لك المهام أتمتة سير العمل المتكرّر، وتوفّر الطرفية المدمجة طريقة ملائمة ومرئية لمشاهدة سكربتاتك أثناء العمل. وإذا أعددت طرفيات متعددة، فيمكنك حتى مشاهدة مهمة تعمل في إحداها بينما تواصل أوامر يدوية في أخرى.</p>
<p>وإن كنت تسعى إلى تنسيق مجموعة من المهام، فعرّف ملف <code>tasks.json</code> في مجلد <code>.vscode</code> بمشروعك. ويمكنك تحديد أوامر وأنواع أوامر طرفية ومتغيّرات بيئة، وكلها تُنفَّذ في الطرفية المدمجة. وهذه التركيبة تبسّط سير عملك — تنقّل أقل بين النوافذ، وبرمجة أكثر.</p>
<h2 id="shell-integration-تكامل-الطرفية"><bdi>Shell Integration </bdi>(تكامل الطرفية)</h2>
<p>يمكن للطرفية المدمجة أن تحقن متغيّرات بيئة تلقائيًا أو تتبّع أحداث أوامر معيّنة، حسب أمر الطرفية لديك والإضافات التي ثبّتها. فمثلًا، تكتشف إضافة Remote—WSL في Visual Studio Code توزيعة WSL لديك بسلاسة وتحاكي بيئة تطويرك من Windows إلى Linux. وقد تستخدم أيضًا حقن متغيّرات البيئة لتمرير بيانات اعتماد أو تفاصيل إعداد دون إعادة تصديرها يدويًا في كل مرة.</p>
<blockquote>
<p><strong>المشاركة ليست دائمًا اهتمامًا.</strong></p>
<p>كن حذرًا عند تمرير متغيّرات بيئة حساسة. فرغم أنها مريحة، تأكد دائمًا من أنك لا تعرّض أسرارًا عن غير قصد في مستودعات عامة أو جلسات طرفية مسجّلة.</p>
</blockquote>
<h2 id="searching-within-the-terminal-البحث-داخل-الطرفية"><bdi>Searching Within the Terminal </bdi>(البحث داخل الطرفية)</h2>
<p>قد تتراكم في جلسات الطرفية الطويلة كمية كبيرة من المخرجات — سجلات ومعلومات تصحيح وغيرها. والبحث داخل الطرفية مباشر:</p>
<ul>
<li>انقر أيقونة العدسة المكبّرة (Find) في شريط أدوات الطرفية، أو اضغط <code>Ctrl+F</code> (على Windows/Linux) أو <code>Cmd+F</code> (على macOS) بينما الطرفية في التركيز.</li>
<li>اكتب استعلامك لإبراز المطابقات في مخرجات الطرفية.</li>
</ul>
<h2 id="focusing-the-active-terminal-تركيز-الطرفية-النشطة"><bdi>Focusing the Active Terminal </bdi>(تركيز الطرفية النشطة)</h2>
<p><strong>نصيحة احترافية</strong>: <code>Ctrl-Backtick</code> يفتح الطرفية المدمجة أو يغلقها. ومن حيث المبدأ سيركّز عليها <code>Cmd-Down</code>، لكن فقط إذا كان وضع الوصولية مفعّلًا. ويمكنك إضافة اختصار يركّز على الطرفية إن كانت منشأة بالفعل.</p>
<pre><code class="language-json"><span class="hljs-punctuation">[</span>
  <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;key&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;ctrl+\`&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;command&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;workbench.action.terminal.focus&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;when&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;terminalHasBeenCreated &amp;&amp; terminalProcessSupported&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">]</span>
</code></pre>
<p>ومن الواضح أنك تستطيع اختيار أي اختصار يرضيك.</p>
<h2 id="terminal-session-persistence-استمرارية-جلسة-الطرفية"><bdi>Terminal Session Persistence </bdi>(استمرارية جلسة الطرفية)</h2>
<p>بينما تُغلق الطرفية المدمجة مع VS Code، يمكنك الحفاظ على عمليات طويلة الأمد باستخدام مضاعِف طرفية (terminal multiplexer) مثل tmux أو screen داخل الطرفية نفسها. ويضمن تشغيل المضاعِف استمرار جلساتك في الخلفية حتى لو أعدت تشغيل VS Code، فيحفظ سير عملك وعملياتك.</p>
<blockquote>
<p><strong>أبقِ جلساتك حيّة</strong></p>
<p>استخدم <code>tmux</code> أو <code>screen</code> لإدامة جلسات الطرفية وتجنّب الانقطاعات في مهامك طويلة الأمد.</p>
</blockquote>
`,l={book:n,chapter:e,chapterTitle:t,slug:i,title:s,headings:o,html:a};export{n as book,e as chapter,t as chapterTitle,l as default,o as headings,a as html,i as slug,s as title};
