const e="backend-first-principles",i="scaling",n="توسيع الخلفية وهندسة الأداء: الجزء الأول",t="measuring",a="قِس قبل أن تُحسّن",s=[{depth:2,id:"time-explodes-near-saturation-الزمن-ينفجر-قرب-الامتلاء",text:"Time explodes near saturation (الزمن ينفجر قرب الامتلاء)"},{depth:2,id:"do-not-assume-where-the-problem-is-لا-تفترض-أين-المشكلة",text:"Do not assume where the problem is (لا تفترض أين المشكلة)"},{depth:2,id:"the-tools-timing-tracing-and-profiling-الأدوات-توقيت-وتتبع-وتحليل",text:"The tools: timing, tracing and profiling (الأدوات: توقيت وتتبّع وتحليل)"},{depth:2,id:"the-difference-between-computing-and-waiting-الفرق-بين-حساب-وانتظار",text:"The difference between computing and waiting (الفرق بين حساب وانتظار)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],r=`<h2 id="time-explodes-near-saturation-الزمن-ينفجر-قرب-الامتلاء"><bdi>Time explodes near saturation </bdi>(الزمن ينفجر قرب الامتلاء)</h2>
<p>العلاقة بين الزمن ونسبة استغلال النظام ليست خطًّا مستقيمًا. عند استغلال منخفض يبقى الزمن ثابتًا تقريبًا، ومع الاقتراب من الامتلاء يبدأ بالصعود، وقبل الوصول إلى المئة ينفجر فجأة لا تدريجيًّا.</p>
<p>وتشبيه المؤلف طريق سريع: عند نصف السعة تسير السيارة بسلاسة، وعند التسعين تصير كل سيارة تغيّر مسارها سببًا في تباطؤ من خلفها، وعند الامتلاء يتوقّف الطريق كلّه. ولهذا تترك الأنظمة الجدّية هامشًا، وتعمل عند ستّين أو سبعين بالمئة لا عند تسعة وتسعين.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/scaling--measuring--timing.jpg" alt="رسم المؤلف على السبورة يكتب فيه كلمة البطء وتحت خطّها كلمة التوقيت، وهو يشرح كيف يُقاس الزمن"></p>
<h2 id="do-not-assume-where-the-problem-is-لا-تفترض-أين-المشكلة"><bdi>Do not assume where the problem is </bdi>(لا تفترض أين المشكلة)</h2>
<p>القصة التي يرويها المؤلف مألوفة: مسار يبدو بطيئًا، فيُفترض أن قاعدة البيانات هي السبب، فيُضاف كاش أمامه. لكن الزمن لم يتحسّن، لأن السبب لم يكن قاعدة البيانات أصلًا، بل خدمة تسجيل تُنادى داخل المسار نفسه وتضيف زمنًا في كل طلب.</p>
<p>ولو قِيس الزمن على أجزاء المسار، لظهر السطر الذي يستهلك الثواني في أول دقيقة. ولهذا يقول: القياس ليس خطوة اختيارية قبل التحسين، بل هو التحسين نفسه في كثير من الحالات.</p>
<h2 id="the-tools-timing-tracing-and-profiling-الأدوات-توقيت-وتتبع-وتحليل"><bdi>The tools: timing, tracing and profiling </bdi>(الأدوات: توقيت وتتبّع وتحليل)</h2>
<p>أول الأدوات توقيت دقيق داخل الشيفرة: متى وصل الطلب، وكم استغرق كل جزء، وأين يُصرف الزمن. وبها تعرف السطر لا الحدس.</p>
<p>والثانية التتبّع الموزّع: أن تتابع الطلب عبر الخدمات، فترى الاستعلام وأي نداء خارجي وكم استغرق كل منهما، لا داخل خدمتك وحدها.</p>
<p>والثالثة أدوات تحليل الأداء التي تراقب البرنامج أثناء عمله وتُظهر أين يُصرف الوقت فعلًا، ورسومها اللهبية تُظهر الدوال التي تأخذ الحصة الكبرى. وهي تكشف ما لا تكشفه القراءة: أن الوقت يذهب إلى تسلسل بيانات أو نداء خارجي داخل حلقة، لا إلى الحساب الذي تتوقّعه.</p>
<h2 id="the-difference-between-computing-and-waiting-الفرق-بين-حساب-وانتظار"><bdi>The difference between computing and waiting </bdi>(الفرق بين حساب وانتظار)</h2>
<p>معظم بطء الخلفية ليس حسابًا ثقيلًا بل انتظارًا: انتظار قاعدة بيانات، أو خدمة خارجية، أو قرص. ولهذا فإن تحسين الخوارزمية وحده لا يُغني، وأدوات قياس الحساب لا ترى الانتظار.</p>
<p>ومعرفة أين تنتمي المشكلة تحدّد الحل: زيادة موارد تفيد الحساب، وتقليل النداءات وتجميعها يفيد الانتظار، والكاش يفيد الاثنين حين يُصيب.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=z7kt_p44rjs&amp;t=1200s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/Performance">أساسيات أداء الويب في توثيق الويب</a></li>
</ul>
`,p={book:e,chapter:i,chapterTitle:n,slug:t,title:a,headings:s,html:r};export{e as book,i as chapter,n as chapterTitle,p as default,s as headings,r as html,t as slug,a as title};
