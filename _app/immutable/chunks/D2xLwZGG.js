const t="backend-first-principles",e="security",i="أمن الخلفية: ما تحتاج معرفته كله",s="index",h="الأمن طريقة تفكير لا قائمة تحقّق",n=[{depth:2,id:"why-the-list-is-not-enough-لماذا-لا-تكفي-القائمة",text:"Why the list is not enough (لماذا لا تكفي القائمة)"},{depth:2,id:"the-attacker-starts-where-your-assumption-ended-المهاجم-يبدأ-من-حيث-انتهى-افتراضك",text:"The attacker starts where your assumption ended (المهاجم يبدأ من حيث انتهى افتراضك)"},{depth:2,id:"the-scope-of-this-talk-نطاق-الحديث",text:"The scope of this talk (نطاق الحديث)"},{depth:2,id:"what-you-take-from-the-video-ما-تخرج-به-من-الفيديو",text:"What you take from the video (ما تخرج به من الفيديو)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="why-the-list-is-not-enough-لماذا-لا-تكفي-القائمة"><bdi>Why the list is not enough </bdi>(لماذا لا تكفي القائمة)</h2>
<p>يمكن أن تعطيك مقالة قائمة من عشرين ثغرة، فتحفظها وتظنّ أنك انتهيت. لكن الثغرات تُولد مع كل مكتبة جديدة وكل إصدار جديد، وقائمة اليوم لا تحمي شيفرة الغد.</p>
<p>ولهذا لا يبدأ المؤلف بقائمة، بل بسؤال واحد يتكرّر: أين انكسر الافتراض؟ فمعظم ما يُستغلّ في التطبيقات لم يكن خطأً في الأدوات، بل افتراضًا في رأس المطوّر: أن المستخدم سيملأ النموذج كما ينبغي، وأن أحدًا لن يعدّل الطلب قبل وصوله، وأن أحدًا لن يفتح أدوات المتصفّح ويرى ما لا يُفترض أن يراه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/security--index--security.jpg" alt="رسم المؤلف على السبورة يكتب فيه كلمة الأمن وتحتها خطّان"></p>
<h2 id="the-attacker-starts-where-your-assumption-ended-المهاجم-يبدأ-من-حيث-انتهى-افتراضك"><bdi>The attacker starts where your assumption ended </bdi>(المهاجم يبدأ من حيث انتهى افتراضك)</h2>
<p>المطوّر يبني تحت ضغط الوقت، فيفترض أن الحقل نصّ بريد، وأن الرقم رقم، وأن المستخدم صاحب الحساب هو من يطلبه. والمهاجم لا يفعل شيئًا آخر سوى الوقوف على الجهة الأخرى من هذا الافتراض: يُرسل ما لم تتوقّعه، ويعدّل ما ظننت أنه محمي، ويطلب ما ليس له.</p>
<p>ولهذا يقول المؤلف إن ما تحتاجه ليس قواعد تُحفظ، بل عادة ذهنية: أن تسأل عند كل سطر «ماذا لو جاء هذا من عدوّ؟».</p>
<h2 id="the-scope-of-this-talk-نطاق-الحديث"><bdi>The scope of this talk </bdi>(نطاق الحديث)</h2>
<p>الأمن يشمل طبقات كثيرة: ما يجري داخل المتصفّح، وما يجري على الشبكة من تشفير وبروتوكولات، وما يجري في العملية نفسها على الخادم، وما يفعله كودك بمدخلات لا تثق بها.</p>
<p>والفيديو يترك ما هو خارج نطاق الخلفية من إعدادات الشبكة والبنية، ويركّز على ما يقع على عاتقك كمهندس: الشيفرة، والمدخلات، والهوية، والصلاحيات.</p>
<h2 id="what-you-take-from-the-video-ما-تخرج-به-من-الفيديو"><bdi>What you take from the video </bdi>(ما تخرج به من الفيديو)</h2>
<p>لا تخرج بحفظ أسماء الثغرات، بل بعقلية تبقى معك في أي لغة وأي إطار عمل: تشكّ في المدخل، وتحصر الصلاحية في أضيق نطاق، ولا تفترض أن ما في الطلب صحيح لأنه وصل.</p>
<p>هذه العقلية هي التي تجعل بقية الدروس، من الحقن إلى الجلسات إلى الصلاحيات، قراراتٍ تفهمها لا وصفاتٍ تنسخها.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=xB1C1xZZW4k&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://owasp.org/www-project-top-ten/">قائمة أشهر عشر مخاطر في تطبيقات الويب</a></li>
</ul>
`,a={book:t,chapter:e,chapterTitle:i,slug:s,title:h,headings:n,html:o};export{t as book,e as chapter,i as chapterTitle,a as default,n as headings,o as html,s as slug,h as title};
