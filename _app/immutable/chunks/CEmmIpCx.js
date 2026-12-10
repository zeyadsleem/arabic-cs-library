const e="use-the-index-luke",t="sql-anatomy-the-leaf-nodes",n="العقد الورقية للفهرس",a="index",s="The Index Leaf Nodes (العقد الورقية للفهرس)",d=[{depth:2,id:"figure-11-index-leaf-nodes-and-corresponding-table-data-الشكل-11-العقد-الورقية-للفهرس-وبيانات-الجدول-المقابلة",text:"Figure 1.1 Index Leaf Nodes and Corresponding Table Data (الشكل 1.1 العقد الورقية للفهرس وبيانات الجدول المقابلة)"}],o=`<p>الغرض الأساسي من الفهرس هو توفير تمثيل مرتب للبيانات المفهرسة. غير أنه لا يمكن تخزين البيانات تتابعياً، لأن عبارة <code>insert</code> ستحتاج إلى نقل المدخلات التالية لإفساح مكان للمدخل الجديد، ونقل كميات كبيرة من البيانات مستهلك للوقت جداً، ما يجعل عبارة <code>insert</code> بطيئة جداً. والحل لهذه المشكلة هو إنشاء ترتيب منطقي مستقل عن الترتيب الفيزيائي في الذاكرة.</p>
<h4><bdi>If you like this page, you might also like … </bdi>(إن أعجبك هذا الموضوع، قد يعجبك أيضاً…)</h4>
<p>… أن <a href="https://winand.at/lists">تشترك في <strong>القوائم البريدية</strong></a>، و<a href="https://use-the-index-luke.com/shop">تحصل على <strong>ملصقات مجانية</strong></a>، و<a href="https://sql-performance-explained.com/?utm_source=use-the-index-luke.com&amp;utm_campaign=sec-leaf-nodes&amp;utm_medium=web">تشتري <strong>كتابي</strong></a>، أو <a href="https://winand.at/sql-training/open-online-class">تنضم إلى <strong>دورة تدريبية</strong></a>.</p>
<p>يُنشأ الترتيب المنطقي عبر قائمة مترابطة مزدوجة (doubly linked list). فلكل عقدة رابطان إلى مدخلين مجاورين، أشبه بسلسلة. وتُدرَج العقد الجديدة بين عقدتين قائمتين بتحديث روابطهما لتشير إلى العقدة الجديدة، ولا يهم الموقع الفيزيائي للعقدة الجديدة لأن القائمة المترابطة المزدوجة تحافظ على الترتيب المنطقي.</p>
<p>سُمّيت بنية البيانات <em>قائمة مترابطة مزدوجة</em> لأن كل عقدة تشير إلى العقدة السابقة والتالية. وهي تمكّن قاعدة البيانات من قراءة الفهرس إلى الأمام أو إلى الخلف حسب الحاجة، ومن ثم يمكن إدراج مدخلات جديدة دون نقل كميات كبيرة من البيانات؛ فكل ما يلزم تغيير بعض المؤشرات.</p>
<p>وتُستخدم القوائم المترابطة المزدوجة أيضاً للمجموعات (الحاويات) في كثير من لغات البرمجة.</p>
<table>
<thead>
<tr>
<th>لغة البرمجة</th>
<th>الاسم</th>
</tr>
</thead>
<tbody>
<tr>
<td>Java</td>
<td><a href="https://docs.oracle.com/javase/8/docs/api/java/util/LinkedList.html">java.util.LinkedList</a></td>
</tr>
<tr>
<td>.NET Framework</td>
<td><a href="https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.linkedlist-1?view=net-7.0">System.Collections.Generic.LinkedList</a></td>
</tr>
<tr>
<td>C++</td>
<td><a href="https://cplusplus.com/reference/list/list/">std::list</a></td>
</tr>
</tbody>
</table>
<p>تستخدم قواعد البيانات القوائم المترابطة المزدوجة لربط ما يسمى <em>العقد الورقية</em> للفهرس. وتُخزَّن كل عقدة ورقية في <em>كتلة قاعدة بيانات</em> أو <em>صفحة</em>، وهي أصغر وحدة تخزين في قاعدة البيانات. وجميع كتل الفهرس بالحجم نفسه — عادة بضعة كيلوبايتات. وتستغل قاعدة البيانات المساحة في كل كتلة إلى أقصى حد ممكن وتخزّن أكبر عدد ممكن من مدخلات الفهرس في كل كتلة. ويعني ذلك أن ترتيب الفهرس محفوظ على مستويين مختلفين: مدخلات الفهرس داخل كل عقدة ورقية، والعقد الورقية بعضها إزاء بعض عبر قائمة مترابطة مزدوجة.</p>
<h2 id="figure-11-index-leaf-nodes-and-corresponding-table-data-الشكل-11-العقد-الورقية-للفهرس-وبيانات-الجدول-المقابلة"><bdi>Figure 1.1 Index Leaf Nodes and Corresponding Table Data </bdi>(الشكل 1.1 العقد الورقية للفهرس وبيانات الجدول المقابلة)</h2>
<p>يوضح <a href="#fig-LeafNodes">الشكل 1.1</a> العقد الورقية للفهرس وصلتها ببيانات الجدول. يتألف كل مدخل فهرس من الأعمدة المفهرسة (المفتاح، العمود 2) ويشير إلى صف الجدول المقابل (عبر <code>ROWID</code> أو <code>RID</code>). وخلافاً للفهرس، تُخزَّن بيانات الجدول في بنية كومة (heap) وغير مرتبة إطلاقاً؛ فلا توجد علاقة بين الصفوف المخزنة في كتلة الجدول نفسها، ولا أي اتصال بين الكتل.</p>
`,i={book:e,chapter:t,chapterTitle:n,slug:a,title:s,headings:d,html:o};export{e as book,t as chapter,n as chapterTitle,i as default,d as headings,o as html,a as slug,s as title};
