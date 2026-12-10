const s="kinney",n="testing",e="مدخل إلى الاختبارات",t="user-event",a="FireEvent مقابل UserEvent في الاختبار",c=[{depth:2,id:"using-userevent-استخدام-userevent",text:"Using userEvent (استخدام userEvent)"},{depth:2,id:"additional-hype-for-user-event-ترويج-إضافي-لـ-user-event",text:"Additional Hype for user-event (ترويج إضافي لـ user-event)"}],l=`<p><code>fireEvent</code> مفيدة في — همم — إطلاق الأحداث، لكن بشكل عام هناك أكثر من حدث واحد في تفاعل المستخدم. <a href="https://stevekinney.com/courses/testing/fire-event-events">تأمّل قائمة الأحداث</a> التي تدعمها <code>fireEvent</code>. لنلقِ نظرة على قائمة مبسّطة جدًا لما يحدث عندما يكتب مستخدم في حقل <code>input</code>:</p>
<ul>
<li>قد ينقر المستخدم لتركيز الحقل (<code>click</code>، <code>focus</code>).</li>
<li>قد يضغط مفتاحًا (<code>keydown</code>، <code>keypress</code>).</li>
<li>سيحرّر ذلك المفتاح على الأرجح (<code>keyup</code>).</li>
<li>سيؤدي ذلك إلى إطلاق حدث <code>change</code> على حقل الإدخال.</li>
</ul>
<p>هذا ليس كل شيء حتى. لكنك فهمت الفكرة. الفكرة أننا نريد محاكاة ما سيفعله مستخدم حقيقي فعلًا بدلًا من التورّط كثيرًا في الأحداث التي يطلقها المتصفح نيابةً عنا.</p>
<p>في <em>معظم</em> الحالات، ستريد تفضيل <a href="https://www.npmjs.com/package/@testing-library/user-event"><code>@testing-library/user-event</code></a> على <code>fireEvent</code> المدمجة.</p>
<p>لنجرّبها مع ملف <code>counter.test.ts</code> الذي كنا ننظر إليه سابقًا:</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;it should increment with the &quot;Increment&quot; button is pressed&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">render</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Counter</span> /&gt;</span></span>);

  <span class="hljs-keyword">const</span> currentCount = screen.<span class="hljs-title function_">getByTestId</span>(<span class="hljs-string">&#x27;current-count&#x27;</span>);
  <span class="hljs-keyword">const</span> incrementButton = screen.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Increment&#x27;</span> });

  fireEvent.<span class="hljs-title function_">click</span>(incrementButton);

  <span class="hljs-title function_">expect</span>(currentCount).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;1&#x27;</span>);
});
</code></pre>
<h2 id="using-userevent-استخدام-userevent"><bdi>Using <code>userEvent</code> </bdi>(استخدام <code>userEvent</code>)</h2>
<p>قد تكون محاولتنا الأولى شيئًا كهذا:</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;it should increment with the &quot;Increment&quot; button is pressed&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-keyword">const</span> user = userEvent.<span class="hljs-title function_">setup</span>();
  <span class="hljs-title function_">render</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Counter</span> /&gt;</span></span>);

  <span class="hljs-keyword">const</span> currentCount = screen.<span class="hljs-title function_">getByTestId</span>(<span class="hljs-string">&#x27;current-count&#x27;</span>);
  <span class="hljs-keyword">const</span> incrementButton = screen.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Increment&#x27;</span> });

  user.<span class="hljs-title function_">click</span>(incrementButton);

  <span class="hljs-title function_">expect</span>(currentCount).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;1&#x27;</span>);
});
</code></pre>
<p>سيفشل هذا الاختبار. لكن لماذا؟</p>
<p>المشكلة أن <code>user.click()</code> تعيد <code>Promise</code>، لذا علينا جعل دالة اختبارنا غير متزامنة. لحسن الحظ، هذه مشكلة سهلة الحل:</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;it should increment with the &quot;Increment&quot; button is pressed&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
  <span class="hljs-keyword">const</span> user = userEvent.<span class="hljs-title function_">setup</span>();
  <span class="hljs-title function_">render</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Counter</span> /&gt;</span></span>);

  <span class="hljs-keyword">const</span> currentCount = screen.<span class="hljs-title function_">getByTestId</span>(<span class="hljs-string">&#x27;current-count&#x27;</span>);
  <span class="hljs-keyword">const</span> incrementButton = screen.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Increment&#x27;</span> });

  <span class="hljs-keyword">await</span> user.<span class="hljs-title function_">click</span>(incrementButton);

  <span class="hljs-title function_">expect</span>(currentCount).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;1&#x27;</span>);
});
</code></pre>
<h2 id="additional-hype-for-user-event-ترويج-إضافي-لـ-user-event"><bdi>Additional Hype for <code>user-event</code> </bdi>(ترويج إضافي لـ <code>user-event</code>)</h2>
<p>قد لا تكون مقتنعًا تمامًا بـ <code>user-event</code> بعد، لكنها تأتي مع مجموعة أخرى من المزايا يصعب محاكاتها يدويًا. على سبيل المثال، لنفترض أنك أردت محاكاة مستخدم يضغط باستمرار على مفتاح Shift الأيسر:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">const</span> user = userEvent.<span class="hljs-title function_">setup</span>();

<span class="hljs-keyword">await</span> user.<span class="hljs-title function_">keyboard</span>(<span class="hljs-string">&#x27;[&lt;ShiftLeft&gt;]&#x27;</span>); <span class="hljs-comment">// Press Shift (without releasing it)</span>
<span class="hljs-keyword">await</span> user.<span class="hljs-title function_">click</span>(element); <span class="hljs-comment">// Perform a click with \`shiftKey: true\`</span>
</code></pre>
<p>(<strong>المصدر</strong>: <a href="https://testing-library.com/docs/user-event/setup#starting-a-session-per-setup">توثيق <code>user-event</code></a>)</p>
<blockquote>
<p><strong>عدّاد الحوادث مع حدث المستخدم</strong></p>
<p>يمكنك الاطلاع على حل لمثال عدّاد الحوادث <a href="https://stevekinney.com/courses/testing/accident-counter-with-user-event">باستخدام حدث المستخدم</a>.</p>
</blockquote>
`,p={book:s,chapter:n,chapterTitle:e,slug:t,title:a,headings:c,html:l};export{s as book,n as chapter,e as chapterTitle,p as default,c as headings,l as html,t as slug,a as title};
