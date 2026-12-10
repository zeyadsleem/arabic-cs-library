const e="backend-first-principles",s="databases",n="إتقان قواعد البيانات مع Postgres",t="indexes-and-performance",d="الفهارس وثمن القراءة",a=[{depth:2,id:"when-reading-becomes-the-problem-حين-تصير-القراءة-هي-المشكلة",text:"When reading becomes the problem (حين تصير القراءة هي المشكلة)"},{depth:2,id:"what-the-index-does-ما-يفعله-الفهرس",text:"What the index does (ما يفعله الفهرس)"},{depth:2,id:"measure-before-you-add-قس-قبل-أن-تضيف",text:"Measure before you add (قِس قبل أن تضيف)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],r=`<h2 id="when-reading-becomes-the-problem-حين-تصير-القراءة-هي-المشكلة"><bdi>When reading becomes the problem </bdi>(حين تصير القراءة هي المشكلة)</h2>
<p>كل ما بنيته حتى الآن يعمل على بيانات قليلة. والسؤال الذي يطرحه المؤلف: ماذا حين تكثر الصفوف؟ عندها لا يكفي أن يكون الاستعلام صحيحًا، بل يجب أن يكون سريعًا.</p>
<h2 id="what-the-index-does-ما-يفعله-الفهرس"><bdi>What the index does </bdi>(ما يفعله الفهرس)</h2>
<p>الفهرس بنية إضافية تحفظ للقاعدة ترتيبًا على عمود، فتجد الصفوف التي تبحث عنها دون أن تقرأ الجدول كله. وثمنه أن الكتابة تصير أثقل قليلًا، وأن الفهرس يشغل مساحة. ولهذا لا تُفهرس كل شيء، بل ما تبحث به فعلًا.</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE</span> INDEX idx_projects_organization_id <span class="hljs-keyword">ON</span> projects (organization_id);
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/databases--indexes-and-performance--index.jpg" alt="عرض المؤلف لملف ترحيل ينشئ فهرسًا على عمود الربط بين المشاريع والمنظمات"></p>
<h2 id="measure-before-you-add-قس-قبل-أن-تضيف"><bdi>Measure before you add </bdi>(قِس قبل أن تضيف)</h2>
<p>ونصيحة المؤلف أن تراقب الأداء قبل أن تضيف فهرسًا: أن تعرف أي استعلام يتأخر، وعلى أي عمود يبحث. فالفهرس الذي يُضاف بلا قياس يبطّئ الكتابة ولا يحلّ شيئًا. وفي القاعدة أدوات تشرح لك خطة التنفيذ، فتقول لك: هل قرأت الجدول كله، أم استعملت فهرسًا؟</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=F7Vwp2Xo5Do&amp;t=7400s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.postgresql.org/docs/current/indexes.html">الفهارس في PostgreSQL</a></li>
<li><a href="https://www.postgresql.org/docs/current/">توثيق PostgreSQL الرسمي</a></li>
</ul>
`,i={book:e,chapter:s,chapterTitle:n,slug:t,title:d,headings:a,html:r};export{e as book,s as chapter,n as chapterTitle,i as default,a as headings,r as html,t as slug,d as title};
