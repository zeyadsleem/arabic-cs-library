const e="backend-first-principles",t="rest-design",d="تصميم واجهة REST كاملة",o="index",n="تصميم الواجهة: لماذا يبدأ كل شيء من هنا",r=[{depth:2,id:"what-you-will-work-on-most-أكثر-ما-ستعمل-فيه",text:"What you will work on most (أكثر ما ستعمل فيه)"},{depth:2,id:"where-the-standard-came-from-من-أين-جاء-المعيار",text:"Where the standard came from (من أين جاء المعيار)"},{depth:2,id:"why-we-follow-a-standard-لماذا-نتبع-معيارا",text:"Why we follow a standard (لماذا نتبع معيارًا)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],a=`<h2 id="what-you-will-work-on-most-أكثر-ما-ستعمل-فيه"><bdi>What you will work on most </bdi>(أكثر ما ستعمل فيه)</h2>
<p>تصميم الواجهة البرمجية عمل ستعود إليه مرارًا في حياتك المهنية. والدرس كله عن <code>REST</code>، لأنه أكثر المعايير استعمالًا. والسؤال الذي يبدأ منه المؤلف بسيط: عندي موارد كثيرة، وعندي معيار شائع، فكيف أصل بينهما؟</p>
<p>والحيرة التي نراها في كل فريق أسئلة متكررة: هل أحدّث المورد بـ<code>PUT</code> أم بـ<code>PATCH</code>؟ وأي رمز حالة يليق بهذه الحالة؟ ولماذا نختلف في ذلك بعد سنوات من وجود المعيار؟ والسبب أن كثيرين يتعلمون من أمثلة منقوصة، لا من المعيار نفسه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/rest-design--index--history.jpg" alt="رسم المؤلف في تاريخ الويب: عام 2000، وبروتوكول HTTP، ومعيار REST"></p>
<h2 id="where-the-standard-came-from-من-أين-جاء-المعيار"><bdi>Where the standard came from </bdi>(من أين جاء المعيار)</h2>
<p>يعود المؤلف إلى البداية: من صمّم <code>URI</code> و<code>HTTP</code> و<code>HTML</code>، وكيف أن الويب نما بسرعة أكبر مما حُسب له، فاحتاج إلى طبقات جديدة تحمل هذا النمو. ثم جاء عام 2000 ليعطي هذا كله صيغة معيارية عُرفت بـ<code>REST</code>.</p>
<h2 id="why-we-follow-a-standard-لماذا-نتبع-معيارا"><bdi>Why we follow a standard </bdi>(لماذا نتبع معيارًا)</h2>
<p>لأن الواجهة ليست لك وحدك. من يقرأ واجهتك سيتوقّع سلوكًا معتادًا، فإن خالفته صار عليه أن يقرأ شيفرتك أو يجرّب الطلبات واحدًا واحدًا حتى يفهم. أما إذا اتبعت المعيار، فقد عرف ما يتوقّعه قبل أن يقرأ سطرًا.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=RG6q57DwV8Y&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://restfulapi.net/resource-naming/">قواعد تسمية الموارد في REST</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,i={book:e,chapter:t,chapterTitle:d,slug:o,title:n,headings:r,html:a};export{e as book,t as chapter,d as chapterTitle,i as default,r as headings,a as html,o as slug,n as title};
