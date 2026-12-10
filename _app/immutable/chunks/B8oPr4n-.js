const e="backend-first-principles",n="twelve-factor",s="منهجية التطبيقات ذات الاثني عشر عاملاً",i="codebase-and-dependencies",t="codebase واحدة، وdependencies مُعلنة ومعزولة",a=[{depth:2,id:"codebase-واحدة-ونشرات-كثيرة",text:"codebase واحدة ونشرات كثيرة"},{depth:2,id:"two-explicit-limits-حدان-صريحان",text:"Two explicit limits (حدّان صريحان)"},{depth:2,id:"dependencies-الإعلان-أولا",text:"dependencies: الإعلان أولًا"},{depth:2,id:"isolation-النصف-الآخر",text:"isolation: النصف الآخر"},{depth:2,id:"what-a-container-solved-أي-مشكلة-حلها-الـ-container-فعلا",text:"What a container solved (أي مشكلة حلّها الـ container فعلًا)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],c=`<h2 id="codebase-واحدة-ونشرات-كثيرة">codebase واحدة ونشرات كثيرة</h2>
<p>العامل الأول يقول: codebase واحدة متتبَّعة في الـ revision control، وdeploy (نشرة) كثيرة. الشطر الأول بديهي اليوم، لكنه لم يكن كذلك حين كانت الشيفرة مجلّدًا على حاسوب أحدهم أو ملفًا مضغوطًا اسمه النسخة النهائية أخيرًا.</p>
<p>الشطر الثاني هو الأهم: الـ deploy تعني نسخة عاملة من تطبيقك. الإنتاج نشرة، والتجريب نشرة، ولكل طلب مفتوح نشرة معاينة. الشيفرة واحدة، وما يختلف ليس الشيفرة أبدًا، بل الـ config. ولذلك تجد الإنتاج على commit قديم والتجريب على أحدث منه وحاسوبك على commit لم يُدفع بعد، ومع ذلك تبقى كلها تطبيقًا واحدًا.</p>
<p>والاختبار العملي: إن لم تستطع وصف بيئتك بأنها commit من قاعدة الكود نفسها، فالنمط ينهار وستدفع ثمنه لاحقًا.</p>
<h2 id="two-explicit-limits-حدان-صريحان"><bdi>Two explicit limits </bdi>(حدّان صريحان)</h2>
<p>إن كان نظامك عدة codebase فهو ليس تطبيقًا، بل نظام موزّع من تطبيقات، وكل تطبيق منها يطبّق العوامل على نفسه. وإن انتسخت شيفرة بين تطبيقين بالنسخ واللصق، فهذا خرق أيضًا، لأن الشيفرة المشتركة يجب أن تُستخرج في مكتبة تُستهلك عبر مدير الـ dependencies.</p>
<p>أما الـ monorepo (المستودع الواحد لعدة تطبيقات) فليست خرقًا: إن بنى مستودع واحد خمسة تطبيقات فهو خمس codebase تسكن في مكان واحد، ولكل واحدة عواملها.</p>
<h2 id="dependencies-الإعلان-أولا">dependencies: الإعلان أولًا</h2>
<p>العامل الثاني: أعلن الـ dependencies (التبعيات) واعزلها إعلانًا صريحًا. الإعلان يعني الـ manifest (ملف يسرد التبعيات) في مستودعك يسرد بدقّة كل ما يحتاجه تطبيقك ليعمل: ملف جو.مود في جو، وملف الحزم في نود، وملف المتطلّبات في بايثون.</p>
<p>بغير هذا الملف يقرأ الزميل الجديد كل سطر استيراد في المستودع ويخمّن الإصدارات، فتصير التهيئة أيامًا. ومعه صارت أمرًا واحدًا يجلب كل شيء. ثم جاء الـ lockfile (ملف القفل) لتثبيت الإصدارات بالضبط، هو وتبعيات تبعياتك، فيعمل المشروع بعد سنوات كما عمل يوم كتبته.</p>
<pre><code class="language-go">module example.com/tasker

<span class="hljs-keyword">go</span> <span class="hljs-number">1.22</span>

require (
	github.com/jackc/pgx/v5 v5<span class="hljs-number">.5</span><span class="hljs-number">.5</span>
	github.com/redis/<span class="hljs-keyword">go</span>-redis/v9 v9<span class="hljs-number">.5</span><span class="hljs-number">.1</span>
)
</code></pre>
<h2 id="isolation-النصف-الآخر">isolation: النصف الآخر</h2>
<p>الإعلان وحده لا يكفي. لو كان ملفك يطلب مكتبة بإصدار معيّن، وكان على الجهاز إصدار أقدم منصّب لأداة أخرى، فسيجد سطر الاستيراد نسخة النظام أولًا ويشغّل غير ما طلبت. لذلك جاء الـ isolation (العزل): بيئة بايثون المعزولة، وأمر التشغيل في روبي.</p>
<p>وفي جو لا تحتاج أداة خارجية، فالمترجم يبني ملفًا واحدًا لا يقرأ شيئًا من مكتبات النظام.</p>
<p>والحالة التي تشرح الفكرة: خدمة تصغير صور تنادي أداة نظام خارجية. على حاسوب ماك نُصّبت النسخة السابعة باسم جديد، وعلى خادم لينكس نُصّبت النسخة السادسة باسم قديم وسلوك مختلف. الشيفرة واحدة، والعمل مختلف، لأن البرنامجين مختلفين.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/twelve-factor--codebase-and-dependencies--declared-vs-isolated.jpg" alt="لقطة من الفيديو تظهر رسمًا يقارن حالتين: تبعية معلنة بلا عزل، وتبعية معزولة بلا إعلان، وفي الحالتين تخرج النتيجة عن ما تتوقّعه"></p>
<h2 id="what-a-container-solved-أي-مشكلة-حلها-الـ-container-فعلا"><bdi>What a container solved </bdi>(أي مشكلة حلّها الـ container فعلًا)</h2>
<p>جاء الـ container (الحاويات) فجمّدت أكثر من المكتبات: جمّدت نظام التشغيل وأدواته ولغة التشغيل نفسها. ولهذا يقول الناس إن دوكر حلّ هذا العامل عمليًّا: أقصى إعلان وأقصى عزل في صورة واحدة.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=2_fcv3-XfN4&amp;t=900s">الفيديو على يوتيوب</a></li>
<li><a href="https://12factor.net/">نصّ التطبيق ذي الاثني عشر عاملاً</a></li>
</ul>
`,o={book:e,chapter:n,chapterTitle:s,slug:i,title:t,headings:a,html:c};export{e as book,n as chapter,s as chapterTitle,o as default,a as headings,c as html,i as slug,t as title};
