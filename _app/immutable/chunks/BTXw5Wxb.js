const n="kinney",t="figma",e="Figma للمطوّرين",o="components",s="المكوّنات",i=[{depth:2,id:"creating-components-إنشاء-المكونات",text:"Creating Components (إنشاء المكوّنات)"},{depth:2,id:"using-instances-استخدام-النسخ",text:"Using Instances (استخدام النُّسخ)"},{depth:3,id:"detaching-an-instance-from-a-component-فصل-نسخة-عن-مكون",text:"Detaching an Instance from a Component (فصل نسخة عن مكوّن)"},{depth:2,id:"organizing-components-تنظيم-المكونات",text:"Organizing Components (تنظيم المكوّنات)"}],a=`<p><strong>components (المكوّنات)</strong> (components) في Figma أشبه بأدوات مفيدة تساعد المصمّمين على إنشاء عناصر يمكنهم استخدامها مرارًا وتكرارًا في مشروعات مختلفة. وهذه العناصر، بدءًا من الأيقونات البسيطة وصولًا إلى أقسام واجهة المستخدم الأكثر تعقيدًا، تجعل التصميم أسهل بالحفاظ على اتساق كل شيء وتوفير الوقت. هيا نتعمّق في كيفية الاستفادة القصوى من components في Figma لتحسين عملية تصميمك.</p>
<p>في Figma، component عنصر قابل لإعادة الاستخدام يمكنك استخدامه في كل ملفات تصميمك. وبمجرد إنشاء مكوّن، يمكنك إضافة نسخ منه في أي مكان في تصميماتك. وأي تغييرات تُجريها على component الأصلي تحدّث تلقائيًا كل نسخه، فتبقى تصميماتك متسقة في كل مكان.</p>
<p><strong>باختصار</strong>: إذا كنت ستستخدمه أكثر من مرتين أو ثلاث، فينبغي أن تفكّر في تحويله إلى مكوّن.</p>
<p>على الأرجح لست بحاجة إلى من يقنعك بقيمة استخدام components في تصميماتك (أو في تطبيقاتك، من باب أولى)، لكن دعنا نُعدّد بعض الفوائد العامة — ولو من باب الاكتمال:</p>
<ol>
<li><strong>الاتساق:</strong> تساعد components على إبقاء عناصر مثل الأزرار والأيقونات بمظهر واحد في كل الصفحات والمشروعات.</li>
<li><strong>الكفاءة:</strong> بإعادة استخدام components توفّر الوقت بدلًا من إعادة إنشائها في كل مرة.</li>
<li><strong>المرونة:</strong> يمكنك تخصيص <strong>instances (النُّسخ)</strong> (instances) دون تغيير component الرئيسي، فتحقّق توازنًا بين التناسق والإبداع.</li>
<li><strong>التعاون:</strong> تساعد مكتبات components المشتركة الفرق على العمل بلغة تصميم موحّدة وتسهّل تسليم التصميمات إلى المطوّرين.</li>
</ol>
<p>تجد مكوّناتك المتاحة في وضع Assets في اللوحة اليسرى من مساحة عملك. ومع ذلك، لن ترى هنا الكثير قبل أن تنشئ بعض components.</p>
<p><img src="/arabic-cs-library/images/kinney/77f0969e2e3ae589.webp" alt="لوحة مكوّنات فارغة"></p>
<h2 id="creating-components-إنشاء-المكونات"><bdi>Creating Components </bdi>(إنشاء المكوّنات)</h2>
<p>لإنشاء مكوّن، اختر العنصر الذي تريد استخدامه وانقر على الزر «Create Component» أو استخدم الاختصار <code>Ctrl/Cmd + Alt + K</code>. وسيصبح هذا العنصر مكوّنًا رئيسيًا، ويمكنك بسهولة إضافة نسخ من لوحة Assets إلى لوحة الرسم.</p>
<p>يمكنك إنشاء مكوّن باستخدام قائمة السياق بالنقر بالزر الأيمن على الكائن الذي تريد تحويله إلى مكوّن.</p>
<p><img src="/arabic-cs-library/images/kinney/538f7dadb78632fb.webp" alt="إنشاء مكوّن من قائمة السياق في Figma"></p>
<p>يمكنك أيضًا إنشاء مكوّن باستخدام وسط قائمة شريط الأدوات عندما تكون قد حدّدت كائنًا.</p>
<p><img src="/arabic-cs-library/images/kinney/a2cc8aed6ac1a835.webp" alt="إنشاء مكوّن من قائمة شريط الأدوات"></p>
<h2 id="using-instances-استخدام-النسخ"><bdi>Using Instances </bdi>(استخدام النُّسخ)</h2>
<p>تُسمّى نسخ component الرئيسي «نُسخًا» (instances)، وهي تحتفظ بالخصائص نفسها. ويمكنك تغيير تفاصيل محدّدة في كل نسخة (مثل النص أو اللون) دون تغيير component الرئيسي. وبهذه الطريقة يمكن أن يكون لديك تصميمات مختلفة مع الحفاظ على اتساق الخصائص الأساسية.</p>
<p>بمجرد أن تنشئ مكوّنًا، ستراه في تلك اللوحة التي نظرنا إليها سابقًا وكانت فارغة.</p>
<p><img src="/arabic-cs-library/images/kinney/e30a62e185d16a39.webp" alt="المكوّنات في لوحة الأصول في Figma"></p>
<p>ما عليك سوى سحب component إلى لوحة الرسم لاستخدامه. وتغيير component الرئيسي سينتقل إلى component الفرعي، لكن يمكنك أيضًا تجاوز خصائص معيّنة في component المنسوخ. وفي المثال أدناه، سننشئ مكوّنًا ثم نتجاوز محتواه النصي وكذلك لون خلفيته.</p>
<p><img src="/arabic-cs-library/images/kinney/bc61f793def11e6b.gif" alt="إنشاء نسخة من مكوّن"></p>
<h3 id="detaching-an-instance-from-a-component-فصل-نسخة-عن-مكون"><bdi>Detaching an Instance from a Component </bdi>(فصل نسخة عن مكوّن)</h3>
<p>إذا لم تعد تريد أن ترث نسخة من مكوّن خصائص من component الرئيسي، فيمكنك اختيار فصلها عن component — لتنقطع بذلك سلسلة الوراثة النموذجية (prototypal inheritance).</p>
<p><img src="/arabic-cs-library/images/kinney/eb5c139ab7907de0.webp" alt="فصل مكوّن"></p>
<p>اختصار فصل نسخة هو <code>Option/Ctrl-Alt-B</code>.</p>
<h2 id="organizing-components-تنظيم-المكونات"><bdi>Organizing Components </bdi>(تنظيم المكوّنات)</h2>
<p>لوحة Assets في Figma هي المكان الذي تنظّم فيه كل مكوّناتك. ويمكنك إنشاء مكتبة من components لتشاركها مع فريقك، لتضمن أن الجميع يستخدم العناصر نفسها. وتسميتها تسمية جيدة وتجميعها يساعدك على إيجاد components واستخدامها بسرعة.</p>
<p>تُفيد <a href="https://stevekinney.com/courses/figma/layers#sections">الأقسام (Sections)</a> لا في تحديد ما إذا كان مكوّن معيّن جاهزًا للتطوير فحسب، بل تضيف أيضًا طبقة من التنظيم إلى لوحة <a href="https://stevekinney.com/courses/figma/getting-started#assets">الأصول (Assets)</a>.</p>
`,p={book:n,chapter:t,chapterTitle:e,slug:o,title:s,headings:i,html:a};export{n as book,t as chapter,e as chapterTitle,p as default,i as headings,a as html,o as slug,s as title};
