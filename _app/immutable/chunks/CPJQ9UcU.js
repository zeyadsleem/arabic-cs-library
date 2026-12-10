const e="use-the-index-luke",s="sql-where-clause-functions-over-indexing",n="فرط الفهرسة",a="index",o="Over-Indexing (الإفراط في الفهرسة)",i=[],t=`<p>إذا كان مفهوم الفهرسة القائمة على الدوال جديداً عليك، فقد تغريك فكرة فهرسة كل شيء، لكن هذا في الواقع آخر ما ينبغي أن تفعله. والسبب أن كل فهرس يسبّب صيانة مستمرة. والفهارس القائمة على الدوال مزعجة بوجه خاص لأنها تجعل إنشاء <em>الفهارس المكرّرة</em> سهلاً جداً.</p>
<h4><bdi>If you like this page, you might also like … </bdi>(إن أعجبك هذا الموضوع، قد يعجبك أيضاً…)</h4>
<p>… أن <a href="https://winand.at/lists">تشترك في <strong>القوائم البريدية</strong></a>، و<a href="https://use-the-index-luke.com/shop">تحصل على <strong>ملصقات مجانية</strong></a>، و<a href="https://sql-performance-explained.com/?utm_source=use-the-index-luke.com&amp;utm_campaign=sec-over-indexing&amp;utm_medium=web">تشتري <strong>كتابي</strong></a>، أو <a href="https://winand.at/sql-training/open-online-class">تنضم إلى <strong>دورة تدريبية</strong></a>.</p>
<p>يمكن تنفيذ <a href="/arabic-cs-library/book/use-the-index-luke/sql-where-clause-functions-case-insensitive-search/index">البحث غير الحسّاس لحالة الأحرف المذكور أعلاه</a> بدالة <code>LOWER</code> أيضاً:</p>
<pre><code class="language-sql"><span class="hljs-keyword">SELECT</span> first_name, last_name, phone_number
  <span class="hljs-keyword">FROM</span> employees
 <span class="hljs-keyword">WHERE</span> <span class="hljs-built_in">LOWER</span>(last_name) <span class="hljs-operator">=</span> <span class="hljs-built_in">LOWER</span>(<span class="hljs-string">&#x27;winand&#x27;</span>)
</code></pre>
<p>لا يستطيع فهرس واحد دعم طريقتي تجاهل حالة الأحرف معاً. ويمكننا طبعاً إنشاء فهرس ثانٍ على <code>LOWER(last_name)</code> لهذا الاستعلام، لكن ذلك يعني أن على قاعدة البيانات صيانة فهرسين مقابل كل عبارة <code>insert</code> و<code>update</code> و<code>delete</code> (انظر أيضاً <a href="/arabic-cs-library/book/use-the-index-luke/sql-dml/index">الفصل 8، «<em>تعديل البيانات</em>»</a>). ولكي يكفي فهرس واحد، ينبغي أن تستخدم الدالة نفسها باستمرار في جميع أنحاء تطبيقك.</p>
<h4><bdi>Tip </bdi>(نصيحة)</h4>
<p>وحّد مسار الوصول بحيث يستطيع فهرس واحد خدمة عدة استعلامات.</p>
<h4><bdi>Warning </bdi>(تحذير)</h4>
<p>أحياناً تستخدم أدوات ORM دالتَي <code>UPPER</code> و<code>LOWER</code> دون علم المطوّر. فمثلاً <a href="/arabic-cs-library/book/use-the-index-luke/sql-myth-directory-dynamic-sql-is-slow/index">تحقن Hibernate دالة <code>LOWER</code> ضمنياً</a> في عمليات البحث غير الحسّاسة لحالة الأحرف.</p>
<h4><bdi>Tip </bdi>(نصيحة)</h4>
<p>احرص دائماً على فهرسة البيانات الأصلية، فهي غالباً أنفع معلومات يمكنك وضعها في فهرس.</p>
`,c={book:e,chapter:s,chapterTitle:n,slug:a,title:o,headings:i,html:t};export{e as book,s as chapter,n as chapterTitle,c as default,i as headings,t as html,a as slug,o as title};
