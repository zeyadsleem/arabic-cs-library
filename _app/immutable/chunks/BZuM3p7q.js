const r="crafting-interpreters",n="a-tree-walk-interpreter",e="مُفسِّر باجتياز الشجرة",t="index",s="مفسّر يتجوّل على الشجرة",a=[],i=`<p>بهذا الجزء، نبدأ jlox، وهو أوّل <strong>interpreter (المفسّر)</strong> من بين الاثنين. لغات البرمجة موضوعٌ هائل يحتوي كمًّا
هائلًا من الـ <strong>concepts (المفاهيم)</strong> و<strong>terminology (المصطلحات)</strong> التي يجب أن تحشرها في ذهنك دفعةً واحدة. ونظريّة لغات
البرمجة تتطلّب درجةً من الصرامة الذهنية لم تحتج إلى استدعائها على الأرجح منذ امتحان
<strong>calculus (التكامل اللانهائي)</strong> الأخير. (ولحسن الحظ، ليس في هذا الكتاب نظريّة
كثيرة.)</p>
<p>يتطلّب تنفيذ مفسّر بعض الحيل المعمارية و<strong>design patterns (أنماط التصميم)</strong> التي ليست شائعة في أنواع
التطبيقات الأخرى، لذا سنعتاد أيضًا على الجانب الهندسي من الأمور. ومع كل ذلك، سنُبقي
الشيفرة التي نضطر لكتابتها بسيطة قدر الإمكان.</p>
<p>في أقل من ألفَي سطر من code Java نظيف، سنبني interpreter كاملًا لـLox ينفّذ كل ميزة من
ميزات اللغة، تمامًا كما حدّدناها. تعمل الفصول الأولى من الأمام إلى الخلف عبر مراحل
الـ interpreter -- <a href="/arabic-cs-library/book/crafting-interpreters/scanning/index">scanning</a>، و<a href="/arabic-cs-library/book/crafting-interpreters/parsing-expressions/index">parsing</a>، و<a href="/arabic-cs-library/book/crafting-interpreters/evaluating-expressions/index">evaluating code</a>. وبعد ذلك، نضيف ميزات
اللغة واحدةً تلو الأخرى، فنحوّل آلة حاسبة بسيطة إلى لغة برمجة نصّية مكتملة.</p>
`,o={book:r,chapter:n,chapterTitle:e,slug:t,title:s,headings:a,html:i};export{r as book,n as chapter,e as chapterTitle,o as default,a as headings,i as html,t as slug,s as title};
