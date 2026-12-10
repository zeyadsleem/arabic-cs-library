const e="backend-first-principles",t="graceful-shutdown",i="الإيقاف اللطيف للخادم",r="index",n="ما يحدث فعلًا حين تُوقف خادمك",s=[{depth:2,id:"a-scene-that-repeats-every-day-مشهد-يتكرر-كل-يوم",text:"A scene that repeats every day (مشهد يتكرّر كل يوم)"},{depth:2,id:"good-manners-toward-the-server-الأدب-الحسن-للخادم",text:"Good manners toward the server (الأدب الحسن للخادم)"},{depth:2,id:"everything-is-a-process-with-a-lifecycle-كل-شيء-عملية-لها-دورة-حياة",text:"Everything is a process with a lifecycle (كل شيء عملية لها دورة حياة)"},{depth:2,id:"the-price-if-you-ignore-it-الثمن-إن-تجاهلته",text:"The price if you ignore it (الثمن إن تجاهلته)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],a=`<h2 id="a-scene-that-repeats-every-day-مشهد-يتكرر-كل-يوم"><bdi>A scene that repeats every day </bdi>(مشهد يتكرّر كل يوم)</h2>
<p>أنت في منتصف معالجة عملية دفع، وفجأة يحتاج الخادم أن يعيد التشغيل لأن أحدهم نشر تغييرًا. النشر بلا توقّف يضمن أن الخادم الجديد جاهز قبل أن ينسحب القديم، لكن لحظة الانسحاب نفسها تبقى سؤالًا: ماذا يحدث للطلب الذي كان في يد الخادم القديم؟</p>
<p>هذا السؤال ليس نظريًّا: هل تضيع العملية في الهواء؟ هل يُخصم المبلغ مرتين لأن العميل أعاد المحاولة والخادم القديم كان لا يزال يعمل؟ هذا النوع من الأخطاء هو ما يسمّى بالتوقّف اللطيف.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/graceful-shutdown--index--manners.jpg" alt="رسم المؤلف على السبورة يكتب فيه عنوان التوقّف اللطيف وتحته عبارة الأدب الحسن"></p>
<h2 id="good-manners-toward-the-server-الأدب-الحسن-للخادم"><bdi>Good manners toward the server </bdi>(الأدب الحسن للخادم)</h2>
<p>الفكرة كلها أن تعلّم خادمك ألّا يصفق الباب في وجه أحد. فحين يحين وقت الرحيل لا يقطع ما في يده، بل يُكمل ما بدأه، ويودّع من كان يتحدّث إليه، ويرتّب ما بعثره، ثم يغلق الباب بهدوء.</p>
<p>والتشبيه الذي يستخدمه المؤلف تشبيه ضيوف في بيتك: الساعة صارت متأخّرة، ولا تدفع ضيوفك إلى الخارج وتصفق الباب، بل تقول لهم إن الوقت حان، وتترك لهم دقائق يُنهون ما هم فيه، ثم يخرجون.</p>
<h2 id="everything-is-a-process-with-a-lifecycle-كل-شيء-عملية-لها-دورة-حياة"><bdi>Everything is a process with a lifecycle </bdi>(كل شيء عملية لها دورة حياة)</h2>
<p>خلفيتك برنامج يعمل كعملية داخل نظام تشغيل، ولكل عملية دورة حياة: تُولد حين تبدأ، وتعيش وهي تعمل، وتموت حين تُنهى. وفهم هذه الدورة شرط لفهم التوقّف اللطيف.</p>
<p>والنظام لا يقطع الكهرباء عن العملية حين يريد إيقافها، بل يتبع بروتوكول تواصل معها: يرسل رسالة تقول «حان وقت التوقّف»، فتجيبه العملية «أمهلني لحظات أُنهِ ما في يدي». ولهذا الحوار أدوات وأسماء سنفتحها في الدرس التالي.</p>
<h2 id="the-price-if-you-ignore-it-الثمن-إن-تجاهلته"><bdi>The price if you ignore it </bdi>(الثمن إن تجاهلته)</h2>
<p>الثمن يظهر في ثلاث صور: طلب يُقطع في منتصفه فيرى المستخدم خطأً بعد أن دفع، أو معاملة تُنفّذ مرتين فتخصم المبلغ مرتين، أو بيانات تُكتب نصفها فتفسد. وكلها أخطاء تُنسب إلى الخادم لا إلى المستخدم، وتصلحها لاحقًا بيدك.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=6rfBgphiCWM&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://nodejs.org/api/process.html#signal-events">أحداث الإشارات في توثيق نود</a></li>
</ul>
`,c={book:e,chapter:t,chapterTitle:i,slug:r,title:n,headings:s,html:a};export{e as book,t as chapter,i as chapterTitle,c as default,s as headings,a as html,r as slug,n as title};
