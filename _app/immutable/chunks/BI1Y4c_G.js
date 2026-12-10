const e="use-the-index-luke",a="sql-where-clause-the-equals-operator",t="عامل التساوي",s="index",n="The Equality Operator (معامل التساوي)",o=[{depth:2,id:"contents-المحتويات",text:"Contents (المحتويات)"}],r=`<p>معامل التساوي (equality operator) هو في الوقت نفسه أكثر معاملات SQL بداهةً وأكثرها استخداماً. ولا تزال أخطاء الفهرسة التي تؤثر في الأداء شائعة جداً، وعبارات <code>where</code> التي تجمع شروطاً متعددة معرّضة لذلك بشكل خاص.</p>
<p>يعرض هذا القسم كيفية التحقق من استخدام الفهرس، ويشرح كيف يمكن للفهارس المُسلسلة (concatenated indexes) تحسين الشروط المركّبة. ولتسهيل الفهم، سنحلّل استعلاماً بطيئاً لنرى الأثر الواقعي للأسباب التي شُرحت في <a href="/arabic-cs-library/book/use-the-index-luke/sql-anatomy/index">الفصل الأول</a>.</p>
<h2 id="contents-المحتويات"><bdi>Contents </bdi>(المحتويات)</h2>
<ol>
<li><em><a href="/arabic-cs-library/book/use-the-index-luke/sql-where-clause-the-equals-operator-primary-keys/index">المفاتيح الأساسية</a></em> — التحقق من استخدام الفهرس</li>
<li><em><a href="/arabic-cs-library/book/use-the-index-luke/sql-where-clause-the-equals-operator-concatenated-keys/index">المفاتيح المُسلسلة</a></em> — فهارس متعددة الأعمدة</li>
<li><em><a href="/arabic-cs-library/book/use-the-index-luke/sql-where-clause-the-equals-operator-slow-indexes-part-ii/index">الفهارس البطيئة، الجزء الثاني</a></em> — المكوّن الأول، مرة أخرى</li>
</ol>
`,l={book:e,chapter:a,chapterTitle:t,slug:s,title:n,headings:o,html:r};export{e as book,a as chapter,t as chapterTitle,l as default,o as headings,r as html,s as slug,n as title};
