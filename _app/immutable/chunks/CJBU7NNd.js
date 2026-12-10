const e="backend-first-principles",t="rest-design",c="تصميم واجهة REST كاملة",i="index",n="تصميم الواجهة: لماذا يبدأ كل شيء من هنا",d=[{depth:2,id:"أكثر-ما-ستعمل-فيه",text:"أكثر ما ستعمل فيه"},{depth:2,id:"من-أين-جاء-المعيار",text:"من أين جاء المعيار"},{depth:2,id:"لماذا-نتبع-معيارا",text:"لماذا نتبع معيارًا"},{depth:2,id:"المراجع",text:"المراجع"}],s=`<h2 id="أكثر-ما-ستعمل-فيه">أكثر ما ستعمل فيه</h2>
<p>تصميم الواجهة البرمجية عمل ستعود إليه مرارًا في حياتك المهنية. والدرس كله عن <code>REST</code>، لأنه أكثر المعايير استعمالًا. والسؤال الذي يبدأ منه المؤلف بسيط: عندي موارد كثيرة، وعندي معيار شائع، فكيف أصل بينهما؟</p>
<p>والحيرة التي نراها في كل فريق أسئلة متكررة: هل أحدّث المورد بـ<code>PUT</code> أم بـ<code>PATCH</code>؟ وأي رمز حالة يليق بهذه الحالة؟ ولماذا نختلف في ذلك بعد سنوات من وجود المعيار؟ والسبب أن كثيرين يتعلمون من أمثلة منقوصة، لا من المعيار نفسه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/rest-design--index--history.jpg" alt="رسم المؤلف في تاريخ الويب: عام 2000، وبروتوكول HTTP، ومعيار REST"></p>
<h2 id="من-أين-جاء-المعيار">من أين جاء المعيار</h2>
<p>يعود المؤلف إلى البداية: من صمّم <code>URI</code> و<code>HTTP</code> و<code>HTML</code>، وكيف أن الويب نما بسرعة أكبر مما حُسب له، فاحتاج إلى طبقات جديدة تحمل هذا النمو. ثم جاء عام 2000 ليعطي هذا كله صيغة معيارية عُرفت بـ<code>REST</code>.</p>
<h2 id="لماذا-نتبع-معيارا">لماذا نتبع معيارًا</h2>
<p>لأن الواجهة ليست لك وحدك. من يقرأ واجهتك سيتوقّع سلوكًا معتادًا، فإن خالفته صار عليه أن يقرأ شيفرتك أو يجرّب الطلبات واحدًا واحدًا حتى يفهم. أما إذا اتبعت المعيار، فقد عرف ما يتوقّعه قبل أن يقرأ سطرًا.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=RG6q57DwV8Y&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://restfulapi.net/resource-naming/">قواعد تسمية الموارد في REST</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,o={book:e,chapter:t,chapterTitle:c,slug:i,title:n,headings:d,html:s};export{e as book,t as chapter,c as chapterTitle,o as default,d as headings,s as html,i as slug,n as title};
