const t="backend-first-principles",i="rest-design",n="تصميم واجهة REST كاملة",e="pagination-and-filtering",a="الترقيم والترتيب والتصفية",s=[{depth:2,id:"لا-تعيد-كل-شيء",text:"لا تعيد كل شيء"},{depth:2,id:"الترتيب-أيضا-له-افتراضي",text:"الترتيب أيضًا له افتراضي"},{depth:2,id:"التصفية-والتعديل-الجزئي",text:"التصفية والتعديل الجزئي"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="لا-تعيد-كل-شيء">لا تعيد كل شيء</h2>
<p>قاعدة يعرضها المؤلف: كل واجهة قائمة تُرقّم، إلا أن يكون لديك سبب وجيه. فإن لم يمرّر العميل حدًّا، فاجعل للخادم حدًّا افتراضيًا، عشرة أو عشرين. ولا تترك القرار للعميل في كل مرة.</p>
<h2 id="الترتيب-أيضا-له-افتراضي">الترتيب أيضًا له افتراضي</h2>
<p>كذلك الترتيب: إن لم يطلب العميل ترتيبًا، فليكن للخادم ترتيبه الطبيعي، كالأحدث أولًا. ثم تفتح له معاملين: الحقل الذي يرتّب عليه، والاتجاه صاعدًا أو هابطًا.</p>
<pre><code class="language-http">GET /organizations?page=2&amp;limit=20&amp;sortBy=name&amp;sortOrder=asc
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/rest-design--pagination-and-filtering--list.jpg" alt="عرض المؤلف لطلب قائمة المنظمات، والاستجابة تحمل البيانات مع العدد الكلي والصفحة وعدد الصفحات"></p>
<h2 id="التصفية-والتعديل-الجزئي">التصفية والتعديل الجزئي</h2>
<p>ثم تأتي التصفية: أن يطلب العميل الحالات النشطة فقط، أو الحالات النشطة والمعلّقة. وهي معاملات إضافية على القائمة نفسها، لا مسار جديد.</p>
<p>وإذا أراد العميل تعديل حقلين، فلا ترسل له <code>PUT</code> لاستبدال المورد كله، بل <code>PATCH</code> على مسار المورد بمعرّفه. التعديل الجزئي فعل مختلف، ويجب أن يظهر في الفعل لا في نيّة العميل.</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=RG6q57DwV8Y&amp;t=4600s">الفيديو على يوتيوب</a></li>
<li><a href="https://restfulapi.net/resource-naming/">قواعد تسمية الموارد في REST</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,r={book:t,chapter:i,chapterTitle:n,slug:e,title:a,headings:s,html:p};export{t as book,i as chapter,n as chapterTitle,r as default,s as headings,p as html,e as slug,a as title};
