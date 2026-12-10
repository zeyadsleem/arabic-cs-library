const e="backend-first-principles",s="databases",t="إتقان قواعد البيانات مع Postgres",n="indexes-and-performance",a="الفهارس وثمن القراءة",i=[{depth:2,id:"حين-تصير-القراءة-هي-المشكلة",text:"حين تصير القراءة هي المشكلة"},{depth:2,id:"ما-يفعله-الفهرس",text:"ما يفعله الفهرس"},{depth:2,id:"قس-قبل-أن-تضيف",text:"قِس قبل أن تضيف"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<h2 id="حين-تصير-القراءة-هي-المشكلة">حين تصير القراءة هي المشكلة</h2>
<p>كل ما بنيته حتى الآن يعمل على بيانات قليلة. والسؤال الذي يطرحه المؤلف: ماذا حين تكثر الصفوف؟ عندها لا يكفي أن يكون الاستعلام صحيحًا، بل يجب أن يكون سريعًا.</p>
<h2 id="ما-يفعله-الفهرس">ما يفعله الفهرس</h2>
<p>الفهرس بنية إضافية تحفظ للقاعدة ترتيبًا على عمود، فتجد الصفوف التي تبحث عنها دون أن تقرأ الجدول كله. وثمنه أن الكتابة تصير أثقل قليلًا، وأن الفهرس يشغل مساحة. ولهذا لا تُفهرس كل شيء، بل ما تبحث به فعلًا.</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE</span> INDEX idx_projects_organization_id <span class="hljs-keyword">ON</span> projects (organization_id);
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/databases--indexes-and-performance--index.jpg" alt="عرض المؤلف لملف ترحيل ينشئ فهرسًا على عمود الربط بين المشاريع والمنظمات"></p>
<h2 id="قس-قبل-أن-تضيف">قِس قبل أن تضيف</h2>
<p>ونصيحة المؤلف أن تراقب الأداء قبل أن تضيف فهرسًا: أن تعرف أي استعلام يتأخر، وعلى أي عمود يبحث. فالفهرس الذي يُضاف بلا قياس يبطّئ الكتابة ولا يحلّ شيئًا. وفي القاعدة أدوات تشرح لك خطة التنفيذ، فتقول لك: هل قرأت الجدول كله، أم استعملت فهرسًا؟</p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=F7Vwp2Xo5Do&amp;t=7400s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.postgresql.org/docs/current/indexes.html">الفهارس في PostgreSQL</a></li>
<li><a href="https://www.postgresql.org/docs/current/">توثيق PostgreSQL الرسمي</a></li>
</ul>
`,p={book:e,chapter:s,chapterTitle:t,slug:n,title:a,headings:i,html:r};export{e as book,s as chapter,t as chapterTitle,p as default,i as headings,r as html,n as slug,a as title};
