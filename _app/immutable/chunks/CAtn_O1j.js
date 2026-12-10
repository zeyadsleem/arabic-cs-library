const s="backend-first-principles",a="scaling",t="توسيع الخلفية وهندسة الأداء: الجزء الأول",e="database-first",n="قاعدة البيانات هي العنق عادة",p=[{depth:2,id:"the-repeated-call-pattern-نمط-النداء-المتكرر",text:"The repeated-call pattern (نمط النداء المتكرّر)"},{depth:2,id:"the-index-a-library-with-a-catalogue-الفهرس-مكتبة-لها-تصنيف",text:"The index: a library with a catalogue (الفهرس: مكتبة لها تصنيف)"},{depth:2,id:"details-that-make-the-difference-تفاصيل-تصنع-الفرق",text:"Details that make the difference (تفاصيل تصنع الفرق)"},{depth:2,id:"the-connection-itself-has-a-cost-الاتصال-نفسه-له-كلفة",text:"The connection itself has a cost (الاتصال نفسه له كلفة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],l=`<h2 id="the-repeated-call-pattern-نمط-النداء-المتكرر"><bdi>The repeated-call pattern </bdi>(نمط النداء المتكرّر)</h2>
<p>أشهر سبب لبطء خلفية يبدو سليمًا في القراءة: تجلب قائمة منشورات، ثم تمرّ عليها واحدة واحدة، ولكل واحدة تجلب بيانات كاتبها. عشرون منشورًا تعني واحدًا وعشرين استعلامًا، وألف منشور تعني ألفًا وواحدًا.</p>
<p>والزمن هنا لا يزيد خطيًّا فقط، بل يزيد مع كلفة كل رحلة إلى قاعدة البيانات: اتصال، وشبكة، وتحليل استعلام، ثم نتائج. والمصيبة أن الشيفرة تبدو بريئة تمامًا لأنها تشبه حلقة برمجية عادية.</p>
<pre><code class="language-js"><span class="hljs-comment">// N+1: one query for the list, then one per item</span>
<span class="hljs-keyword">const</span> posts = <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">query</span>(<span class="hljs-string">&#x27;SELECT id, title, author_id FROM posts LIMIT 20&#x27;</span>);
<span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> post <span class="hljs-keyword">of</span> posts) {
  post.<span class="hljs-property">author</span> = <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">query</span>(<span class="hljs-string">&#x27;SELECT * FROM authors WHERE id = $1&#x27;</span>, [post.<span class="hljs-property">author_id</span>]);
}

<span class="hljs-comment">// bulk: two queries, whatever the list length</span>
<span class="hljs-keyword">const</span> posts = <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">query</span>(<span class="hljs-string">&#x27;SELECT id, title, author_id FROM posts LIMIT 20&#x27;</span>);
<span class="hljs-keyword">const</span> ids = posts.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">p</span>) =&gt;</span> p.<span class="hljs-property">author_id</span>);
<span class="hljs-keyword">const</span> authors = <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">query</span>(<span class="hljs-string">&#x27;SELECT * FROM authors WHERE id = ANY($1)&#x27;</span>, [ids]);
</code></pre>
<p>والحلّ أن تجلب بالجملة: استعلامان لا يهمّ بعدهما طول القائمة. وأغلب مكتبات الوصول إلى البيانات تقدّم طريقة لذلك، فإن كتبت حلقة تجلب داخل حلقة فأنت على الأرجح تصنع هذه المشكلة.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/scaling--database-first--index.jpg" alt="رسم المؤلف على السبورة يكتب فيه الفهرس، ثم كلفتين: المساحة، وأثر الإدراج والتحديث والحذف"></p>
<h2 id="the-index-a-library-with-a-catalogue-الفهرس-مكتبة-لها-تصنيف"><bdi>The index: a library with a catalogue </bdi>(الفهرس: مكتبة لها تصنيف)</h2>
<p>بلا فهرس، يبحث المحرّك عن الصف بمسح الجدول كله صفًّا صفًّا. وتشبيه المؤلف مكتبة بلا تصنيف: لتجد كتب مؤلّف واحد تمشي بين كل الرفوف.</p>
<p>والفهرس بنية مرتّبة على عمود معيّن، فيصل المحرّك إلى الصفوف المطلوبة مباشرة بدل أن يمرّ على الجميع. ولهذا يصير الفرق بين استعلام يمرّ على مليون صف واستعلام يقرأ عشرين.</p>
<p>لكن للفهرس كلفة، وهي التي ينساها من يضيف فهارس بلا حساب: مساحة على القرص، وكتابة إضافية في كل إدراج أو تحديث أو حذف، لأن الفهرس يجب أن يُحدَّث مع الصف. فالفهرس يُسرّع القراءة ويُبطئ الكتابة، وكثرة الفهارس تُبطئ كل عمليات الكتابة عندك.</p>
<h2 id="details-that-make-the-difference-تفاصيل-تصنع-الفرق"><bdi>Details that make the difference </bdi>(تفاصيل تصنع الفرق)</h2>
<p>الفهرس المركّب على عمودين يُستخدم بحسب ترتيبهما، فإن بحثت بالعمود الثاني وحده فقد لا يفيدك. والفهرس الذي يحمل الأعمدة التي تحتاجها في الاستعلام نفسه يُعفيك من العودة إلى الجدول لقراءتها.</p>
<p>ومعها أمر عملي: اطلب من قاعدة البيانات أن تشرح خطّتها للاستعلام، فترى هل مسحت الجدول كله أم استخدمت فهرسًا. من يقرأ الخطّة يعرف السبب في دقيقة بدل أن يخمّن.</p>
<h2 id="the-connection-itself-has-a-cost-الاتصال-نفسه-له-كلفة"><bdi>The connection itself has a cost </bdi>(الاتصال نفسه له كلفة)</h2>
<p>آخر بند في هذا الدرس: إنشاء اتصال بقاعدة البيانات ليس مجانيًّا. فيه مصافحة شبكة، وقد يكون تشفير، ثم يخصّص المحرّك موارد للجلسة. فمن يفتح اتصالًا لكل استعلام ثم يُغلقه يدفع هذه الكلفة مرّة بعد مرّة.</p>
<p>ومنه جاءت فكرة المجمّع: مجموعة اتصالات مفتوحة يُعيد استخدامها تطبيقك. لكن حجم المجمّع يجب أن يُحسب مع عدد نسخ تطبيقك، فخمس نسخ بمجمّع كبير قد تُنهك قاعدة بياناتك وتستهلك حدّ الاتصالات كلّه.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=z7kt_p44rjs&amp;t=2700s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/Performance">أساسيات أداء الويب في توثيق الويب</a></li>
</ul>
`,i={book:s,chapter:a,chapterTitle:t,slug:e,title:n,headings:p,html:l};export{s as book,a as chapter,t as chapterTitle,i as default,p as headings,l as html,e as slug,n as title};
