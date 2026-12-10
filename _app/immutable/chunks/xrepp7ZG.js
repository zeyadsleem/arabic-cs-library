const s="kinney",n="testing",t="مدخل إلى الاختبارات",e="accident-counter-with-user-event",a="تثبيت userEvent",c=[{depth:2,id:"refactor-the-test-file-to-use-userevent-إعادة-هيكلة-ملف-الاختبار-لاستخدام-userevent",text:"Refactor the Test File to Use userEvent (إعادة هيكلة ملف الاختبار لاستخدام userEvent)"},{depth:3,id:"refactored-test-code-شيفرة-الاختبار-بعد-إعادة-الهيكلة",text:"Refactored Test Code (شيفرة الاختبار بعد إعادة الهيكلة)"},{depth:2,id:"explanation-of-changes-شرح-التغييرات",text:"Explanation of Changes (شرح التغييرات)"},{depth:3,id:"replacing-fireevent-with-userevent-استبدال-fireevent-بـ-userevent",text:"Replacing fireEvent with userEvent (استبدال fireEvent بـ userEvent)"},{depth:3,id:"await-for-asynchronous-behavior-await-للسلوك-غير-المتزامن",text:"await For Asynchronous Behavior (await للسلوك غير المتزامن)"},{depth:3,id:"improved-user-simulation-محاكاة-محسنة-للمستخدم",text:"Improved User Simulation (محاكاة محسّنة للمستخدم)"},{depth:2,id:"why-use-userevent-over-fireevent-لماذا-تستخدم-userevent-بدلا-من-fireevent",text:"Why Use userEvent Over fireEvent? (لماذا تستخدم userEvent بدلًا من fireEvent؟)"}],l=`<blockquote>
<p><strong>إن كنت لا تستخدم مستودع المثال</strong></p>
<p>لقد فعلت هذا لك بالفعل، لكنني سأدرجه هنا للرجوع. إن لم تكن قد ثبّتت <code>@testing-library/user-event</code>، فقد تحتاج إلى تنفيذ <code>npm install --save-dev @testing-library/user-event</code>.</p>
</blockquote>
<h2 id="refactor-the-test-file-to-use-userevent-إعادة-هيكلة-ملف-الاختبار-لاستخدام-userevent"><bdi>Refactor the Test File to Use <code>userEvent</code> </bdi>(إعادة هيكلة ملف الاختبار لاستخدام <code>userEvent</code>)</h2>
<p>حدّث حالات الاختبار لتستخدم <code>userEvent</code> بدلًا من <code>fireEvent</code>.</p>
<h3 id="refactored-test-code-شيفرة-الاختبار-بعد-إعادة-الهيكلة"><bdi>Refactored Test Code </bdi>(شيفرة الاختبار بعد إعادة الهيكلة)</h3>
<pre><code class="language-jsx"><span class="hljs-comment">// src/counter.test.jsx</span>
<span class="hljs-keyword">import</span> { render, screen } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@testing-library/react&#x27;</span>;
<span class="hljs-keyword">import</span> userEvent <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@testing-library/user-event&#x27;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">Counter</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./Counter&#x27;</span>;

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;Counter Component&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">beforeEach</span>(<span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">render</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Counter</span> /&gt;</span></span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;renders with an initial count of 0&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-keyword">const</span> countElement = screen.<span class="hljs-title function_">getByTestId</span>(<span class="hljs-string">&#x27;counter-count&#x27;</span>);
    <span class="hljs-title function_">expect</span>(countElement).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;0&#x27;</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;displays &quot;days&quot; when the count is 0&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-keyword">const</span> unitElement = screen.<span class="hljs-title function_">getByTestId</span>(<span class="hljs-string">&#x27;counter-unit&#x27;</span>);
    <span class="hljs-title function_">expect</span>(unitElement).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;days&#x27;</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;increments the count when the &quot;Increment&quot; button is clicked&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> incrementButton = screen.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Increment&#x27;</span>);
    <span class="hljs-keyword">await</span> userEvent.<span class="hljs-title function_">click</span>(incrementButton); <span class="hljs-comment">// Using userEvent for a real click event</span>

    <span class="hljs-keyword">const</span> countElement = screen.<span class="hljs-title function_">getByTestId</span>(<span class="hljs-string">&#x27;counter-count&#x27;</span>);
    <span class="hljs-title function_">expect</span>(countElement).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;1&#x27;</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;displays &quot;day&quot; when the count is 1&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> incrementButton = screen.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Increment&#x27;</span>);
    <span class="hljs-keyword">await</span> userEvent.<span class="hljs-title function_">click</span>(incrementButton); <span class="hljs-comment">// Increment the count</span>

    <span class="hljs-keyword">const</span> unitElement = screen.<span class="hljs-title function_">getByTestId</span>(<span class="hljs-string">&#x27;counter-unit&#x27;</span>);
    <span class="hljs-title function_">expect</span>(unitElement).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;day&#x27;</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;decrements the count when the &quot;Decrement&quot; button is clicked&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> incrementButton = screen.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Increment&#x27;</span>);
    <span class="hljs-keyword">const</span> decrementButton = screen.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Decrement&#x27;</span>);

    <span class="hljs-keyword">await</span> userEvent.<span class="hljs-title function_">click</span>(incrementButton); <span class="hljs-comment">// Increment first</span>
    <span class="hljs-keyword">await</span> userEvent.<span class="hljs-title function_">click</span>(decrementButton); <span class="hljs-comment">// Then decrement</span>

    <span class="hljs-keyword">const</span> countElement = screen.<span class="hljs-title function_">getByTestId</span>(<span class="hljs-string">&#x27;counter-count&#x27;</span>);
    <span class="hljs-title function_">expect</span>(countElement).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;0&#x27;</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;does not allow decrementing below 0&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> decrementButton = screen.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Decrement&#x27;</span>);
    <span class="hljs-keyword">await</span> userEvent.<span class="hljs-title function_">click</span>(decrementButton); <span class="hljs-comment">// Should not decrement below 0</span>

    <span class="hljs-keyword">const</span> countElement = screen.<span class="hljs-title function_">getByTestId</span>(<span class="hljs-string">&#x27;counter-count&#x27;</span>);
    <span class="hljs-title function_">expect</span>(countElement).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;0&#x27;</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;resets the count when the &quot;Reset&quot; button is clicked&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> incrementButton = screen.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Increment&#x27;</span>);
    <span class="hljs-keyword">const</span> resetButton = screen.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Reset&#x27;</span>);

    <span class="hljs-keyword">await</span> userEvent.<span class="hljs-title function_">click</span>(incrementButton); <span class="hljs-comment">// Increment first</span>
    <span class="hljs-keyword">await</span> userEvent.<span class="hljs-title function_">click</span>(resetButton); <span class="hljs-comment">// Then reset</span>

    <span class="hljs-keyword">const</span> countElement = screen.<span class="hljs-title function_">getByTestId</span>(<span class="hljs-string">&#x27;counter-count&#x27;</span>);
    <span class="hljs-title function_">expect</span>(countElement).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;0&#x27;</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;disables the &quot;Decrement&quot; and &quot;Reset&quot; buttons when the count is 0&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-keyword">const</span> decrementButton = screen.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Decrement&#x27;</span>);
    <span class="hljs-keyword">const</span> resetButton = screen.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Reset&#x27;</span>);

    <span class="hljs-title function_">expect</span>(decrementButton).<span class="hljs-title function_">toBeDisabled</span>();
    <span class="hljs-title function_">expect</span>(resetButton).<span class="hljs-title function_">toBeDisabled</span>();
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;updates the document title based on the count&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> incrementButton = screen.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Increment&#x27;</span>);
    <span class="hljs-keyword">await</span> userEvent.<span class="hljs-title function_">click</span>(incrementButton);

    <span class="hljs-title function_">expect</span>(<span class="hljs-variable language_">document</span>.<span class="hljs-property">title</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-string">&#x27;1 day&#x27;</span>);

    <span class="hljs-keyword">await</span> userEvent.<span class="hljs-title function_">click</span>(incrementButton);
    <span class="hljs-title function_">expect</span>(<span class="hljs-variable language_">document</span>.<span class="hljs-property">title</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-string">&#x27;2 days&#x27;</span>);
  });
});
</code></pre>
<h2 id="explanation-of-changes-شرح-التغييرات"><bdi>Explanation of Changes </bdi>(شرح التغييرات)</h2>
<h3 id="replacing-fireevent-with-userevent-استبدال-fireevent-بـ-userevent"><bdi>Replacing <code>fireEvent</code> with <code>userEvent</code> </bdi>(استبدال <code>fireEvent</code> بـ <code>userEvent</code>)</h3>
<p>يطلق <code>fireEvent</code> الأحداث مباشرة على عناصر DOM، لكنه لا يحاكي سلوك المستخدم بواقعية <code>userEvent</code>.</p>
<p>يحاكي <code>userEvent.click()</code> نقر المستخدم على الزر، ما ينتج محاكاة أكثر واقعية لما يحدث في المتصفح.</p>
<h3 id="await-for-asynchronous-behavior-await-للسلوك-غير-المتزامن"><bdi><code>await</code> For Asynchronous Behavior </bdi>(<code>await</code> للسلوك غير المتزامن)</h3>
<p>واجهة <code>userEvent</code> أكثر لا تزامنية من <code>fireEvent</code>، لذا نحتاج إلى استخدام <code>await</code> عند النقر على الأزرار لضمان تحديث الواجهة على نحو صحيح قبل التحققات.</p>
<h3 id="improved-user-simulation-محاكاة-محسنة-للمستخدم"><bdi>Improved User Simulation </bdi>(محاكاة محسّنة للمستخدم)</h3>
<p>يتعامل <code>userEvent</code> مع تفاعلات المستخدم المتنوعة (مثل أحداث الفأرة وضغطات المفاتيح والكتابة) على نحو أقرب إلى كيفية تفاعل المستخدم مع المتصفح، ما يجعل الاختبارات أكثر متانة.</p>
<h2 id="why-use-userevent-over-fireevent-لماذا-تستخدم-userevent-بدلا-من-fireevent"><bdi>Why Use <code>userEvent</code> Over <code>fireEvent</code>? </bdi>(لماذا تستخدم <code>userEvent</code> بدلًا من <code>fireEvent</code>؟)</h2>
<ul>
<li><strong>realism (الواقعية)</strong>: يحاكي <code>userEvent</code> تفاعل المستخدم الفعلي على نحو أفضل، مثل الاستمرار في الضغط على زر، أو الكتابة، أو النقر. وهو يراعي سلوك المتصفح بدقة أكبر.</li>
<li><strong>future-proofing (الاستعداد للمستقبل)</strong>: يوصي Testing Library بـ <code>userEvent</code> وله دعم أفضل لميزات المتصفح المستقبلية.</li>
<li><strong>async handling (التعامل غير المتزامن)</strong>: بعض الإجراءات التي تتطلب تأخيرات في المتصفح (مثل الكتابة أو النقرات المتعددة) تُعالج بشكل أفضل باستخدام <code>userEvent</code>.</li>
</ul>
<p>في مجموعة الاختبارات المعاد هيكلتها هذه، استخدمنا <code>userEvent</code> لمحاكاة تفاعلات المستخدم الحقيقية مع مكوّن <code>Counter</code>. هذه الطريقة أكثر موثوقية وتمثيلًا لكيفية تفاعل المستخدمين مع تطبيقك، وهي تهيّئ اختباراتك للتعامل مع تفاعلات أكثر تعقيدًا في المستقبل.</p>
`,o={book:s,chapter:n,chapterTitle:t,slug:e,title:a,headings:c,html:l};export{s as book,n as chapter,t as chapterTitle,o as default,c as headings,l as html,e as slug,a as title};
