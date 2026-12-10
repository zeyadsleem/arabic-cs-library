const e="kinney",o="storybook",t="بناء أنظمة التصميم في Storybook",r="parameters",s="المعاملات (Parameters)",a=[],n=`<p><strong>parameters (المعاملات)</strong> مجموعة من البيانات الوصفية الثابتة المسمّاة عن قصة، تُستخدم للتحكم في سلوك أو مظهر المكوّنات داخل Storybook. ويمكن تعيينها عالميًا لتؤثر في كل القصص أو محليًا لتؤثر في قصص فردية.</p>
<p>لا تفعل Storybook الكثير بالـ parameters جاهزة، لكنها مفيدة بشكل خاص عند العمل مع الملحقات. ويمكنك تعريف الـ parameters في جملة مستويات مختلفة:</p>
<ul>
<li><code>.storybook/preview.ts</code>: هذه الـ parameters متاحة عالميًا لكل القصص.</li>
<li>في <code>Meta</code> لمجموعة قصص.</li>
<li>مقصوصة على قصة بعينها.</li>
</ul>
<p>وعلى طول الطريق، تُدمج كائنات الـ parameters، فترث قصصك الفردية الـ parameters المعرَّفة في مستوى أعلى، لكنها تستطيع أيضًا تجاوزها عند الحاجة.</p>
<p>والجزء المهم هنا أن الـ parameters يستطيع <a href="https://stevekinney.com/courses/storybook/decorators">المزيّنات</a> الوصول إليها، ويمكن التحكم بها باستخدام الملحقات. وهذا يتيح قدرًا كبيرًا من المرونة لإضافة وظائف مخصّصة للتحكم في قصصك.</p>
`,p={book:e,chapter:o,chapterTitle:t,slug:r,title:s,headings:a,html:n};export{e as book,o as chapter,t as chapterTitle,p as default,a as headings,n as html,r as slug,s as title};
