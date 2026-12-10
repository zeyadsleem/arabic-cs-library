const o="go-production",n="go",e="برمجة Go الاحترافية من الصفر",t="effective-philosophy",c="فلسفة Go وتنسيقها وأسماؤها",d=[{depth:2,id:"ما-هذه-الوثيقة-ولماذا",text:"ما هذه الوثيقة ولماذا"},{depth:2,id:"التنسيق-ليس-نقاشا",text:"التنسيق ليس نقاشًا"},{depth:2,id:"التعليقات",text:"التعليقات"},{depth:2,id:"الأسماء",text:"الأسماء"},{depth:2,id:"المراجع",text:"المراجع"}],i=`<h2 id="ما-هذه-الوثيقة-ولماذا">ما هذه الوثيقة ولماذا</h2>
<p><a href="https://go.dev/doc/effective_go">Effective Go</a> كتبها فريق Go نفسه، لا مدرّب خارجي. سبب كتابتها أنّ الناس جاءوا إلى Go من لغات أخرى كثيرة، وبدأوا يطبّقون عليها أعراف لغاتهم السابقة، فأنتجوا شيفرة تعمل لكنها ليست Go. الوثيقة تقول كيف تُكتب Go على طريقتها.</p>
<p>وهي قديمة: كُتبت مع الإصدار الأول عام 2009 ولم تُحدَّث تحديثًا جوهريًا بعدها، ومع ذلك ما زالت تُقرأ. ليست شاملة، ولا تغطّي ما أُضيف إلى اللغة بعدها من وحدات وأجناس، لكنها تُثبّت الأعراف الأساسية. والفيديو ينصح بقراءتها مرتين: مرة قبل مشاهدة الشرح ومرة بعده.</p>
<h2 id="التنسيق-ليس-نقاشا">التنسيق ليس نقاشًا</h2>
<p>في لغات أخرى تُنفق فرق كاملة وقتًا في اختيار منسّق الشيفرة وقواعده: <code>prettier</code> في JavaScript، و<code>black</code> و<code>ruff</code> في Python، ومعها أدلة أسلوب لكل شركة. Go قرّرت أن هذا النقاش لا يستحق وقته، فأرفقت مع اللغة برنامج <code>gofmt</code>.</p>
<p><code>gofmt</code> ينسّق الشيفرة بطريقة واحدة، ولا يترك خيارات كثيرة للضبط. والنتيجة العملية أن أي شيفرة Go في العالم تبدو متشابهة: المسافات، وترتيب الاستيرادات، والمحاذاة. ومن قرأ مشاريع Go يعرف الفائدة: حين تنتقل من مشروع إلى آخر لا تدفع كلفة ذهنية في فهم «أسلوب» هذا المشروع. والشكل نفسه يصبح إشارة: ما لا يُنسّقه <code>gofmt</code> ليس شيفرة Go سليمة.</p>
<p>وكل محرّر يدعم Go يوفّر التنسيق عند الحفظ، إما مباشرة أو عبر إضافة اللغة. عمليًا: لا تُنسّق يدويًا، ولا تناقش التنسيق في المراجعة.</p>
<h2 id="التعليقات">التعليقات</h2>
<p>نوعان: تعليق كتلة <code>/* ... */</code> لمجموعة أسطر، وتعليق سطر <code>//</code> لغرض واحد. والتعليق الذي يبدأ باسم الدالة أو النوع هو تعليق توثيق، يظهر في <code>go doc</code>، ويُكتب بصيغة معينة: يبدأ بالاسم نفسه.</p>
<h2 id="الأسماء">الأسماء</h2>
<p>هذه أكثر أقسام الوثيقة فائدة. القواعد:</p>
<ul>
<li><strong>اسم الحزمة</strong> حروف صغيرة، بلا شرطات ولا شرطات سفلية، قصير ومعبّر. <code>books</code> لا <code>book_utils</code>، و<code>bs</code> ليست اختصارًا مقبولًا لأنه لا يعني شيئًا.</li>
<li><strong>لا تُكرّر اسم الحزمة داخل أسمائها</strong>. في حزمة <code>books</code>، سمِّ النوع <code>Type</code> لا <code>BookType</code>، لأن المستخدم يكتب <code>books.Type</code> أصلًا؛ فـ <code>books.BookType</code> تكرار. هذه هي القاعدة التي يسمّيها الفيديو «تلويث الاسم بمعلومة الحزمة».</li>
<li><strong>الاسم الجيد يُقرأ من موضع استخدامه</strong>، لا من موضع تعريفه. اكتب الاسم كما سيُقرأ في الطرف الآخر.</li>
</ul>
<p>والحرف الكبير هو أداة التصدير، فاستُخدمت في التسمية بدلًا من كلمات مفتاحية: الحقل <code>owner</code> داخلي، والدالة <code>Owner()</code> هي القارئ المصدَّر له. ولذلك لا يوجد في Go <code>GetOwner</code>: اسم الدالة <code>Owner</code> يكفي، لأن «get» لا تضيف معلومة. أما المضيف فيُسمّى <code>SetOwner</code>، لأن <code>Set</code> هنا تحمل معنى.</p>
<p><img src="/arabic-cs-library/images/go-production/effective-philosophy.webp" alt="لقطة من الفيديو: فلسفة Go وتنسيقها وأسماؤها"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=pstmrHZeJd4&amp;t=177s">Effective GO</a> — أقسام «Philosophy and guidelines» و«Formatting with gofmt» و«Naming conventions»</li>
<li><a href="https://go.dev/doc/effective_go">Effective Go</a> — الوثيقة كاملة</li>
<li><a href="https://pkg.go.dev/cmd/gofmt">gofmt</a> و<a href="https://go.dev/wiki/CodeReviewComments">Go Code Review Comments</a></li>
<li><a href="https://google.github.io/styleguide/go/">دليل أسلوب Go من Google</a></li>
</ul>
`,p={book:o,chapter:"go",chapterTitle:e,slug:t,title:c,headings:d,html:i};export{o as book,n as chapter,e as chapterTitle,p as default,d as headings,i as html,t as slug,c as title};
