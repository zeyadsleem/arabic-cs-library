const e="backend-first-principles",t="graceful-shutdown",n="الإيقاف اللطيف للخادم",i="signals",s="الإشارات: كيف يطلب النظام من العملية أن تتوقّف",a=[{depth:2,id:"a-conversation-without-words-حوار-بلا-كلمات",text:"A conversation without words (حوار بلا كلمات)"},{depth:2,id:"the-termination-signal-a-polite-request-إشارة-الإنهاء-طلب-مؤدب",text:"The termination signal: a polite request (إشارة الإنهاء: طلب مؤدّب)"},{depth:2,id:"the-interrupt-signal-the-developers-button-إشارة-المقاطعة-زر-المطور",text:"The interrupt signal: the developer's button (إشارة المقاطعة: زر المطوّر)"},{depth:2,id:"the-kill-signal-no-handling-no-grace-إشارة-القتل-لا-معالجة-ولا-مهلة",text:"The kill signal: no handling, no grace (إشارة القتل: لا معالجة ولا مهلة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="a-conversation-without-words-حوار-بلا-كلمات"><bdi>A conversation without words </bdi>(حوار بلا كلمات)</h2>
<p>النظام والتطبيق لا يتحادثان بالكلام، بل بإشارات: رسائل قصيرة متّفق عليها في أنظمة يونكس، وهي التي تعمل عليها معظم الخوادم. والتطبيق يسجّل معالجات تنتظر هذه الإشارات وتتصرّف حين تصل، وكأنه يقول لنظام التشغيل: «إن أردت إيقافي فأرسل هذه الرسالة بعينها، وسأتصرّف كما ينبغي».</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/graceful-shutdown--signals--lifecycle.jpg" alt="رسم المؤلف على السبورة يكتب فيه إدارة دورة حياة العملية، وتحته صندوق يمثّل نظام التشغيل"></p>
<h2 id="the-termination-signal-a-polite-request-إشارة-الإنهاء-طلب-مؤدب"><bdi>The termination signal: a polite request </bdi>(إشارة الإنهاء: طلب مؤدّب)</h2>
<p>الإشارة الأولى وهي أشهرها تعني «أنهِ عملك»، وهي طلب مؤدّب لا أمر عنيف: كمن يربت على كتفك ويقول «من فضلك أنهِ ما في يدك واذهب». ولأنها مؤدّبة فإنها تمنح تطبيقك نافذة زمنية يُكمل فيها ما يعمل عليه: عشرات الطلبات أو مئاتها، ثم يخرج.</p>
<p>وهذه هي الإشارة التي تستخدمها أنظمة النشر ومديرو العمليات ومنصّات التنسيق كـ«كوبرنيتيس» و«سيستمد» و«بي إم 2»، لأنها الطريقة الصحيحة لإخراج تطبيق من الخدمة دون خسارة.</p>
<h2 id="the-interrupt-signal-the-developers-button-إشارة-المقاطعة-زر-المطور"><bdi>The interrupt signal: the developer's button </bdi>(إشارة المقاطعة: زر المطوّر)</h2>
<p>الثانية هي إشارة المقاطعة، ومصدرها الأشهر ضغطك على مفتاح الإيقاف في الطرفية. هي إشارة يبدأها إنسان لا برنامج، ولهذا تراها في التطوير أكثر مما تراها في الإنتاج.</p>
<p>والمهم أن تعالجها كما تعالج الأولى: النيّة واحدة في الحالتين، وهي إيقاف نظيف. لا يهمّ من أطلق الإشارة، إنسانًا كان أو برنامجًا.</p>
<h2 id="the-kill-signal-no-handling-no-grace-إشارة-القتل-لا-معالجة-ولا-مهلة"><bdi>The kill signal: no handling, no grace </bdi>(إشارة القتل: لا معالجة ولا مهلة)</h2>
<p>الثالثة هي القتل، وهي مختلفة في جوهرها: لا يمكن التقاطها ولا تجاهلها. لن تُستدعى معالجتك، ولن تحصل على مهلة، وستتوقّف العملية في اللحظة نفسها.</p>
<p>المؤلف يشبّهها بنزع القابس من الحائط بدل الضغط على زر الإطفاء. ولهذا يوجد التوقّف اللطيف: من لا يحترم الإشارات المؤدّبة سينتهي به الأمر إلى إشارة القتل، وحينها لا مجال لتنظيف شيء.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=6rfBgphiCWM&amp;t=660s">الفيديو على يوتيوب</a></li>
<li><a href="https://nodejs.org/api/process.html#signal-events">أحداث الإشارات في توثيق نود</a></li>
</ul>
`,r={book:e,chapter:t,chapterTitle:n,slug:i,title:s,headings:a,html:o};export{e as book,t as chapter,n as chapterTitle,r as default,a as headings,o as html,i as slug,s as title};
