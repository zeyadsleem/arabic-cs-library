const n="crafting-interpreters",t="a-bytecode-virtual-machine",e="آلة افتراضية للبايت-كود",r="index",o="آلة افتراضية لشيفرة البايت",s=[],a=`<p>علّمنا <strong>interpreter (المفسّر)</strong> المكتوب بلغة Java، وهو jlox، كثيرًا من أساسيات لغات البرمجة، لكنّ ما
زلنا لدينا الكثير مما نتعلّمه. أولًا، إن شغّلت أيّ برامج Lox مثيرة للاهتمام في jlox،
فإنّك ستكتشف أنّها بطيئة لدرجة موجعة. أسلوب التفسير الذي يستخدمه -- <strong>tree-walk interpreter (التجوّل على شجرة
التحليل المجرّد)</strong> مباشرةً -- جيّد بما يكفي لبعض الاستخدامات في العالم
الحقيقي، لكنّه يترك الكثير مما يُرام على حاله للغة برمجة نصّية عامّة الغرض.</p>
<p>كما أنّنا نعتمد ضمنيًا على مزايا <strong>runtime (وقت التشغيل)</strong> في JVM نفسها. فنحن نأخذ أمرًا مثل
<code>instanceof</code> في Java على أنّه يعمل <em>بطريقة ما</em>. ولا نقلق ولو للحظة واحدة بشأن <strong>memory management (إدارة
الذاكرة)</strong> لأنّ <strong>garbage collector (جامع نفايات)</strong> في JVM يتولّى ذلك نيابةً عنا.</p>
<p>حين كان تركيزنا على الـ <strong>concepts (المفاهيم)</strong> عالية المستوى، كان من المقبول أن نمرّ على تلك الأمور دون
تعمّق. لكن الآن بعد أن صرنا نعرف طريقنا حول المفسّر، حان وقت أن نهبط إلى تلك الطبقات
الأدنى ونبني <strong>virtual machine (الآلة الافتراضية)</strong> الخاصة بنا من الصفر باستخدام مكتبة C
القياسية فحسب...</p>
`,c={book:n,chapter:t,chapterTitle:e,slug:r,title:o,headings:s,html:a};export{n as book,t as chapter,e as chapterTitle,c as default,s as headings,a as html,r as slug,o as title};
