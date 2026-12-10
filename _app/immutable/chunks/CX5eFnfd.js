const e="backend-first-principles",t="rest-design",i="تصميم واجهة REST كاملة",n="pagination-and-filtering",a="الترقيم والترتيب والتصفية",r=[{depth:2,id:"do-not-send-everything-again-لا-تعيد-كل-شيء",text:"Do not send everything again (لا تعيد كل شيء)"},{depth:2,id:"ordering-has-a-default-too-الترتيب-أيضا-له-افتراضي",text:"Ordering has a default too (الترتيب أيضًا له افتراضي)"},{depth:2,id:"filtering-and-partial-updates-التصفية-والتعديل-الجزئي",text:"Filtering and partial updates (التصفية والتعديل الجزئي)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],d=`<h2 id="do-not-send-everything-again-لا-تعيد-كل-شيء"><bdi>Do not send everything again </bdi>(لا تعيد كل شيء)</h2>
<p>قاعدة يعرضها المؤلف: كل واجهة قائمة تُرقّم، إلا أن يكون لديك سبب وجيه. فإن لم يمرّر العميل حدًّا، فاجعل للخادم حدًّا افتراضيًا، عشرة أو عشرين. ولا تترك القرار للعميل في كل مرة.</p>
<h2 id="ordering-has-a-default-too-الترتيب-أيضا-له-افتراضي"><bdi>Ordering has a default too </bdi>(الترتيب أيضًا له افتراضي)</h2>
<p>كذلك الترتيب: إن لم يطلب العميل ترتيبًا، فليكن للخادم ترتيبه الطبيعي، كالأحدث أولًا. ثم تفتح له معاملين: الحقل الذي يرتّب عليه، والاتجاه صاعدًا أو هابطًا.</p>
<pre><code class="language-http">GET /organizations?page=2&amp;limit=20&amp;sortBy=name&amp;sortOrder=asc
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/rest-design--pagination-and-filtering--list.jpg" alt="عرض المؤلف لطلب قائمة المنظمات، والاستجابة تحمل البيانات مع العدد الكلي والصفحة وعدد الصفحات"></p>
<h2 id="filtering-and-partial-updates-التصفية-والتعديل-الجزئي"><bdi>Filtering and partial updates </bdi>(التصفية والتعديل الجزئي)</h2>
<p>ثم تأتي التصفية: أن يطلب العميل الحالات النشطة فقط، أو الحالات النشطة والمعلّقة. وهي معاملات إضافية على القائمة نفسها، لا مسار جديد.</p>
<p>وإذا أراد العميل تعديل حقلين، فلا ترسل له <code>PUT</code> لاستبدال المورد كله، بل <code>PATCH</code> على مسار المورد بمعرّفه. التعديل الجزئي فعل مختلف، ويجب أن يظهر في الفعل لا في نيّة العميل.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=RG6q57DwV8Y&amp;t=4600s">الفيديو على يوتيوب</a></li>
<li><a href="https://restfulapi.net/resource-naming/">قواعد تسمية الموارد في REST</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,s={book:e,chapter:t,chapterTitle:i,slug:n,title:a,headings:r,html:d};export{e as book,t as chapter,i as chapterTitle,s as default,r as headings,d as html,n as slug,a as title};
