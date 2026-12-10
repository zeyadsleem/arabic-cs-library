const e="go-production",t="go",s="برمجة Go الاحترافية من الصفر",n="spec-types-and-channels",c="تطابق الأنواع والقنوات",o=[{depth:2,id:"القوائم-في-المواصفة",text:"القوائم في المواصفة"},{depth:2,id:"القنوات",text:"القنوات"},{depth:2,id:"تطابق-الأنواع",text:"تطابق الأنواع"},{depth:2,id:"قابلية-الإسناد",text:"قابلية الإسناد"},{depth:2,id:"أطقم-الطرائق",text:"أطقم الطرائق"},{depth:2,id:"المراجع",text:"المراجع"}],a=`<h2 id="القوائم-في-المواصفة">القوائم في المواصفة</h2>
<p>القائمة نوع تجزئة: مفتاح وقيمة. والمفتاح يجب أن يكون نوعه قابلًا للمقارنة بـ <code>==</code> و<code>!=</code>، وإن كان المفتاح واجهة وجب أن يكون نوعها الديناميكي قابلًا للمقارنة. والطول يُقرأ بـ <code>len</code>، والحذف بـ <code>delete</code>، وتفريغ الكل بـ <code>clear</code>.</p>
<p>و<code>make</code> تُنشئ قائمة ويمكن أن تأخذ سعة ابتدائية:</p>
<pre><code class="language-go">m := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>, <span class="hljs-number">1000</span>)
</code></pre>
<p>السعة هنا ليست حدًّا أقصى؛ القائمة تكبر دائمًا. لكن حين تعرف الحجم التقريبي، توفّر السعة عمليات إعادة تنظيم أثناء التشغيل. والقائمة المُصرَّحة بـ <code>var</code> قيمتها <code>nil</code>، والكتابة فيها تُسبب <code>panic</code>، ولهذا لا تُصرَّح القوائم بـ <code>var</code> إلا في حالات نادرة يعرف فيها الكاتب ما يفعل.</p>
<h2 id="القنوات">القنوات</h2>
<pre><code class="language-go">ch := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)       <span class="hljs-comment">// إرسال واستقبال</span>
send := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">int</span>)   <span class="hljs-comment">// إرسال فقط</span>
recv := <span class="hljs-built_in">make</span>(&lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)   <span class="hljs-comment">// استقبال فقط</span>
</code></pre>
<p>الاتجاه جزء من النوع. القناة ثنائية الاتجاه تُمرَّر إلى دالة تُعلن معاملها <code>chan&lt;- int</code> فتصبح داخل الدالة للإرسال فقط، وهذا تقييد مقصود: التوقيع يقول ما تفعله الدالة بالقناة.</p>
<p>والسعة تحدّد السلوك:</p>
<ul>
<li><strong>بلا سعة</strong>: الإرسال ينجح فقط حين يوجد مستلم جاهز، والاستقبال ينجح فقط حين يوجد مُرسل. كلاهما يحجب.</li>
<li><strong>بسعة</strong>: الإرسال يحجب فقط عند امتلاء المخزن، والاستقبال يحجب فقط عند فراغه. وهذا ما يجعلها مناسبة لنمط المنتج/المستهلك.</li>
</ul>
<p>وقناة <code>nil</code> لا تكون جاهزة للتواصل أبدًا: الإرسال والاستقبال عليها يحجبان إلى الأبد. ولهذا تُنشأ القنوات بـ <code>make</code>.</p>
<p>و<code>close</code> ليست تنظيف ذاكرة ولا شرطًا لجامع النفايات. هي <strong>بثّ إشارة</strong> إلى كل من يستقبل: انتهى الإرسال. ولهذا يقول الفيديو إنّ إغلاق القناة عملية إبلاغ لا عملية تحرير.</p>
<h2 id="تطابق-الأنواع">تطابق الأنواع</h2>
<p>متى يكون نوعان متماثلين؟ القاعدة الأولى: النوع المُسمّى (<code>type NotificationChannel int</code>) نوع جديد تمامًا، لا يساوي <code>int</code> ولا أي نوع آخر، ولو كان نوعه الأساسي واحدًا.</p>
<p>وبعد ذلك قواعد لكل شكل:</p>
<ul>
<li><strong>المصفوفتان</strong> متماثلتان إذا تطابق نوع العنصر وتطابق الطول.</li>
<li><strong>القطاعان</strong> متماثلان إذا تطابق نوع العنصر.</li>
<li><strong>البنيتان</strong> متماثلتان إذا تطابقت أسماء الحقول وأنواعها ووسومها وبترتيبها، والحقول غير المصدَّرة من حزمتين مختلفتين تُعدّ مختلفة دائمًا.</li>
<li>ولكل من المؤشر والدالة والواجهة والقائمة والقناة قاعدة تُقرأ في المواصفة عند الحاجة.</li>
</ul>
<h2 id="قابلية-الإسناد">قابلية الإسناد</h2>
<p>قيمة من نوع <code>V</code> تُسند إلى متغيّر من نوع <code>T</code> إذا كان <code>V</code> و<code>T</code> متماثلين، أو إذا كان <code>T</code> واجهة يُحقّقها <code>V</code>، أو إذا كان <code>V</code> قناة ثنائية الاتجاه و<code>T</code> قناة أحادية، أو في حالات قليلة أخرى تنصّ عليها المواصفة. وما عدا ذلك يحتاج تحويلًا صريحًا.</p>
<h2 id="أطقم-الطرائق">أطقم الطرائق</h2>
<p>طقم طرائق النوع <code>T</code> هو كل الطرائق المعرَّفة بمستقبِل <code>T</code>. وطقم طرائق <code>*T</code> يشمل طرائق <code>T</code> وطرائق <code>*T</code> معًا. وهذا هو السبب الهندسي لما رأيناه في درس الواجهات: <code>*Vertex</code> يُحقّق واجهة فيها طريقة بمستقبِل مؤشر، و<code>Vertex</code> لا يُحقّقها. والفرق ليس تفصيلًا لغويًا، بل هو ما يحدّد أي القيم تصلح لمتغيّر واجهة.</p>
<p><img src="/arabic-cs-library/images/go-production/spec-types-and-channels.webp" alt="لقطة من الفيديو: تطابق الأنواع والقنوات"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=DlRXQNOK4m8&amp;t=1802s">The GO programming language specification</a> — أقسام «Maps and channels» و«Type identity and assignability» و«Method sets»</li>
<li><a href="https://go.dev/ref/spec#Map_types">المواصفة: Map types</a> و<a href="https://go.dev/ref/spec#Channel_types">Channel types</a></li>
<li><a href="https://go.dev/ref/spec#Type_identity">المواصفة: Type identity</a> و<a href="https://go.dev/ref/spec#Assignability">Assignability</a></li>
<li><a href="https://go.dev/ref/spec#Method_sets">المواصفة: Method sets</a></li>
</ul>
`,p={book:e,chapter:"go",chapterTitle:s,slug:n,title:c,headings:o,html:a};export{e as book,t as chapter,s as chapterTitle,p as default,o as headings,a as html,n as slug,c as title};
