const s="backend-first-principles",a="serialization",n="التسلسل وإعادة التسلسل",t="formats",o="الصيغ النصية والثنائية، وقواعد JSON",p=[{depth:2,id:"two-families-of-formats-عائلتان-من-الصيغ",text:"Two families of formats (عائلتان من الصيغ)"},{depth:2,id:"what-json-is-ما-هي-json",text:"What JSON is (ما هي JSON)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],c=`<h2 id="two-families-of-formats-عائلتان-من-الصيغ"><bdi>Two families of formats </bdi>(عائلتان من الصيغ)</h2>
<p>كما اختار المؤلف قاعدة بيانات واحدة، اختار صيغة تسلسل واحدة، ويقول إنها تُستعمل في معظم الحالات: <code>JSON</code>.</p>
<p>لكن الصيغ عائلتان. <strong>الصيغ النصية</strong>: <code>JSON</code> و<code>YAML</code> و<code>XML</code>، وهي التي تُستعمل في التواصل عبر <code>HTTP</code> غالبًا. <strong>والصيغ الثنائية</strong>: وأشهرها <code>protobuf</code>، وتُستعمل في التسلسل وليست بالضرورة في التواصل عبر <code>HTTP</code>. والدرس يقف عند <code>JSON</code> لأنها الخيار الأشهر في التواصل عبر <code>HTTP</code>.</p>
<h2 id="what-json-is-ما-هي-json"><bdi>What JSON is </bdi>(ما هي JSON)</h2>
<p>اسمها اختصار لترميز كائنات <code>JavaScript</code>، ويشبه شكلها كائن <code>JavaScript</code>، ومن هنا جاء الاسم. لكنها ليست حصرًا لـ<code>JavaScript</code>، بل تجدها في ملفات الإعدادات وفي السجلات وفي نقل البيانات بين الخدمات.</p>
<p>وقوتها أنها مقروءة للإنسان، وأنواع بياناتها أساسية يفهمها من يعرف أي لغة برمجة. وقواعدها قليلة:</p>
<ul>
<li>تبدأ بقوس معقوف وتنتهي بقوس معقوف.</li>
<li>المفاتيح كلها بين علامتي تنصيص، ولا تكون إلا سلاسل نصية، ولا يصح أن يكون المفتاح أي نوع آخر.</li>
<li>القيمة قد تكون سلسلة، أو رقمًا، أو قيمة منطقية، أو مصفوفة، أو كائنًا متداخلًا.</li>
</ul>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;name&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;John Doe&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;age&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">30</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;isDeveloper&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;skills&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;JavaScript&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;React&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;Node.js&quot;</span><span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>والكائن المتداخل يتبع القواعد نفسها: مفاتيحه بين علامتي تنصيص وهي سلاسل، وقيمه من الأنواع نفسها. فمثلًا حقل عنوان داخل الكائن نفسه يكون كائنًا آخر فيه البلد والهاتف، وينتهي بقوسه.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/serialization--formats--json.jpg" alt="كائن JSON كما كتبه المؤلف، وفي وسطه تعريفه بنوع الصيغة"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=vzg90tY3uM0&amp;t=620s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.json.org/json-en.html">مقدمة إلى JSON</a></li>
<li><a href="https://protobuf.dev/">موقع protobuf الرسمي</a></li>
</ul>
`,e={book:s,chapter:a,chapterTitle:n,slug:t,title:o,headings:p,html:c};export{s as book,a as chapter,n as chapterTitle,e as default,p as headings,c as html,t as slug,o as title};
