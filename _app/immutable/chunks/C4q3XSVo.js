const e="backend-first-principles",d="routing",o="ما التوجيه: كيف يجد الطلب طريقه",c="index",t="التوجيه: كيف يصل الطلب إلى معالجه",a=[{depth:2,id:"what-the-client-asks-for-and-where-ما-يطلبه-العميل-وأين-يطلبه",text:"What the client asks for, and where (ما يطلبه العميل، وأين يطلبه)"},{depth:2,id:"method-and-path-are-one-key-الطريقة-والمسار-مفتاح-واحد",text:"Method and path are one key (الطريقة والمسار مفتاح واحد)"},{depth:2,id:"fixed-paths-المسارات-الثابتة",text:"Fixed paths (المسارات الثابتة)"},{depth:2,id:"variable-paths-المسارات-المتغيرة",text:"Variable paths (المسارات المتغيّرة)"},{depth:2,id:"what-comes-next-ما-يأتي-بعد-ذلك",text:"What comes next (ما يأتي بعد ذلك)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="what-the-client-asks-for-and-where-ما-يطلبه-العميل-وأين-يطلبه"><bdi>What the client asks for, and where </bdi>(ما يطلبه العميل، وأين يطلبه)</h2>
<p>بنى الدرس السابق على فكرة أن طريقة <code>HTTP</code> تعبّر عن نيّة الطلب: أن تجلب بيانات، أو تضيفها، أو تحدّثها، أو تحذفها. فالأفعال تقول «ماذا» تريد.</p>
<p>والتوجيه يقول «أين»: إلى أي مورد توجّه تلك النيّة. فحين يكون الطلب <code>GET</code> ومساره <code>/users</code> يعيد الخادم مصفوفة مستخدمين، أي أن الطلب يقول: أريد أن أجلب بيانات، ومن المورد <code>users</code>.</p>
<p>فالخادم يأخذ الأمرين معًا، النيّة والمسار، ويقابلهما بمعالج (<code>handler</code>) أو مجموعة تعليمات، ينفّذ فيها منطق العمل وعمليات قاعدة البيانات وما يلزم، ثم يعيد البيانات. وخلاصة التعريف: التوجيه هو مطابقة معاملات العنوان بمنطق على الخادم، ولا شيء غير ذلك.</p>
<h2 id="method-and-path-are-one-key-الطريقة-والمسار-مفتاح-واحد"><bdi>Method and path are one key </bdi>(الطريقة والمسار مفتاح واحد)</h2>
<p>في التجربة يفتح المؤلف أداة تعترض حركة <code>HTTP</code> مع تطبيق واجهة أمامية، ويطلق طلبات متتابعة. في الطلب الأول نرى الطريقة <code>GET</code> والمسار <code>/api/books</code>، فيردّ الخادم بالبيانات. وفي الثاني الطريقة <code>POST</code> والمسار نفسه <code>/api/books</code>، فينشئ كتابًا جديدًا ويعيد الموارد من جديد.</p>
<p>والمسار لم يتغيّر بين الطلبين، فما الذي فرّق بينهما؟ الطريقة. فالخادم ينظر إلى الطريقة أولًا ثم إلى المسار، ويجمعهما في مفتاح واحد لا يتكرر:</p>
<pre><code class="language-text">GET    /api/books
POST   /api/books
</code></pre>
<p>هذان مساران مختلفان في نظر الخادم وإن اتحد عنوانهما، ولن يتعارضا أبدًا.</p>
<h2 id="fixed-paths-المسارات-الثابتة"><bdi>Fixed paths </bdi>(المسارات الثابتة)</h2>
<p>هذه المسارات تُسمّى ثابتة لأنها لا تحمل معاملات متغيّرة: الجزء <code>/api/books</code> ثابت لا يتغيّر في كل طلب، والاستجابة من النوع نفسه دائمًا.</p>
<h2 id="variable-paths-المسارات-المتغيرة"><bdi>Variable paths </bdi>(المسارات المتغيّرة)</h2>
<p>ثم يطلق المؤلف طلبين بمسارين فيهما جزء متغيّر: <code>/api/users/123</code> و<code>/api/users/456</code>. والغرض أن يعبّر الجزء الأخير عن معرّف المستخدم، فيستطيع الخادم أن يستخرج هذا المعرّف من المسار ويستخدمه في أي عملية: جلب المستخدم من قاعدة البيانات وإعادة تفاصيله.</p>
<p>وفي الخادم يبدو مطابقة المسار هكذا: يُسجَّل المعالج على المسار <code>/api/users/:id</code>، فيقابل الجزءان الأولان <code>/api/users</code> المسار الثابت، ويقابل ما بعدها أي سلسلة نصية تُوضع في خانة المعرّف.</p>
<pre><code class="language-text">GET /api/users/:id
</code></pre>
<p><img src="/arabic-cs-library/images/backend-first-principles/routing--index--dynamic-route.jpg" alt="أداة الاعتراض تعرض طلب معرّف المستخدم وردّه، وفي اليسار المسارات التي يجرّبها المؤلف"></p>
<p>هذا التقليد، النقطتان قبل اسم المتغيّر، تجده في كل الخوادم، في <code>Java</code> و<code>Python</code> و<code>Node.js</code> و<code>Go</code> و<code>Rust</code>، لأنه عُرف شائع بين الصناعة.</p>
<p>وحين يصل الطلب <code>/api/users/123</code> يتطابق <code>GET</code> مع الطريقة، ثم <code>/api</code> ثم <code>/users</code>، ثم يُوضع ما بعدها في خانة المعامل المتغيّر الذي نسمّيه <code>id</code>. وكل ما في مسار الطلب يُعامَل نصًا، والأرقام والرموز كذلك، وإن كانت تبدو رقمًا.</p>
<p>ولهذا يُقرأ المسار قراءةً واضحة: «أعطني بيانات المستخدم ذي المعرّف 123». وهذه القراءة الإنسانية هي الغرض من واجهات <code>REST</code>: أن يكون التوجيه مقروءًا لمن ينظر إليه.</p>
<p>ويسمّى هذا النوع من المعاملات معاملات المسار أو معاملات الطريق، لأنها جزء من المسار بعد الشرطة المائلة.</p>
<h2 id="what-comes-next-ما-يأتي-بعد-ذلك"><bdi>What comes next </bdi>(ما يأتي بعد ذلك)</h2>
<p>يبقى في التوجيه ثلاثة أنواع أخرى: المعاملات التي تأتي بعد علامة الاستفهام، والمسارات المتداخلة، وتعدّد نسخ المسار، وهي موضوع الأجزاء التالية من هذا الدرس.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=SubuU1iOC2s&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP">معرّفات الموارد في الويب، MDN</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc3986.html">مواصفة صيغة المعرّف العام URI، RFC 3986</a></li>
</ul>
`,n={book:e,chapter:d,chapterTitle:o,slug:c,title:t,headings:a,html:i};export{e as book,d as chapter,o as chapterTitle,n as default,a as headings,i as html,c as slug,t as title};
