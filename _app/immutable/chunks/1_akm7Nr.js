const e="use-the-index-luke",n="sql-glossary-index-only-scan",s="مسح الفهرس فقط",l="index",i="Index-Only Scan (مسح الفهرس فقط)",a=[],c=`<p>مسح الفهرس فقط (Index-Only Scan) هو مسح فهرس بلا وصول لاحق إلى الجدول — أي الوصول إلى الفهرس وحده.</p>
<p>وتدعم جميع الإصدارات الحديثة من Oracle وSQL Server وMySQL عمليات مسح الفهرس فقط. أما قاعدة بيانات PostgreSQL فتدعمها منذ <a href="https://www.depesz.com/2011/10/08/waiting-for-9-2-index-only-scans/">الإصدار 9.2</a>.</p>
<p>ويمكن تنفيذ استعلام بمسح الفهرس فقط إذا كانت جميع البيانات المستعلَم عنها متاحة في الفهرس؛ أي يجب تضمين حتى الأعمدة التي تظهر في جملة <code>select</code> وحدها في الفهرس.</p>
<p>وتعتمد الميزة الأدائية لمسح الفهرس فقط على عدد الصفوف التي يُوصَل إليها وعلى عامل العنقدة في الفهرس.</p>
<h4><bdi>Links </bdi>(روابط)</h4>
<ul>
<li>قسم في الكتاب: <a href="/arabic-cs-library/book/use-the-index-luke/sql-clustering-index-only-scan-covering-index/index">مسح الفهرس فقط: تجنّب الوصول إلى الجدول</a></li>
<li>المسرد: <a href="/arabic-cs-library/book/use-the-index-luke/sql-glossary-covering-index/index">فهرس مُغطٍّ</a> — اسم بديل لمسح الفهرس فقط</li>
</ul>
`,o={book:e,chapter:n,chapterTitle:s,slug:l,title:i,headings:a,html:c};export{e as book,n as chapter,s as chapterTitle,o as default,a as headings,c as html,l as slug,i as title};
