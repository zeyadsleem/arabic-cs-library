const s="kinney",n="testing",a="مدخل إلى الاختبارات",t="basic-math-exercise-walkthrough",e="جولة عملية: تمرين الرياضيات الأساسية",p=[{depth:2,id:"subtraction-function-دالة-الطرح",text:"Subtraction Function (دالة الطرح)"},{depth:3,id:"step-1-write-the-test-red-الخطوة-1-اكتب-الاختبار-أحمر",text:"Step 1: Write the Test (Red) (الخطوة 1: اكتب الاختبار (أحمر))"},{depth:3,id:"step-2-run-the-test-and-see-it-fail-الخطوة-2-شغل-الاختبار-وشاهده-يفشل",text:"Step 2: Run the Test and See It Fail (الخطوة 2: شغّل الاختبار وشاهده يفشل)"},{depth:3,id:"step-3-write-minimal-code-to-pass-the-test-green-الخطوة-3-اكتب-أقل-شيفرة-تجعل-الاختبار-ينجح-أخضر",text:"Step 3: Write Minimal Code to Pass the Test (Green) (الخطوة 3: اكتب أقل شيفرة تجعل الاختبار ينجح (أخضر))"},{depth:3,id:"step-4-run-the-test-again-الخطوة-4-شغل-الاختبار-مرة-أخرى",text:"Step 4: Run the Test Again (الخطوة 4: شغّل الاختبار مرة أخرى)"},{depth:3,id:"step-5-refactor-الخطوة-5-أعد-الهيكلة",text:"Step 5: Refactor (الخطوة 5: أعد الهيكلة)"},{depth:2,id:"multiplication-function-دالة-الضرب",text:"Multiplication Function (دالة الضرب)"},{depth:3,id:"step-1-write-the-test-red-الخطوة-1-اكتب-الاختبار-أحمر-1",text:"Step 1: Write the Test (Red) (الخطوة 1: اكتب الاختبار (أحمر))"},{depth:3,id:"step-2-run-the-test-and-see-it-fail-الخطوة-2-شغل-الاختبار-وشاهده-يفشل-1",text:"Step 2: Run the Test and See It Fail (الخطوة 2: شغّل الاختبار وشاهده يفشل)"},{depth:3,id:"step-3-write-minimal-code-to-pass-the-test-green-الخطوة-3-اكتب-أقل-شيفرة-تجعل-الاختبار-ينجح-أخضر-1",text:"Step 3: Write Minimal Code to Pass the Test (Green) (الخطوة 3: اكتب أقل شيفرة تجعل الاختبار ينجح (أخضر))"},{depth:3,id:"step-4-run-the-test-again-الخطوة-4-شغل-الاختبار-مرة-أخرى-1",text:"Step 4: Run the Test Again (الخطوة 4: شغّل الاختبار مرة أخرى)"},{depth:3,id:"step-5-refactor-الخطوة-5-أعد-الهيكلة-1",text:"Step 5: Refactor (الخطوة 5: أعد الهيكلة)"},{depth:2,id:"division-function-دالة-القسمة",text:"Division Function (دالة القسمة)"},{depth:3,id:"step-1-write-the-test-red-الخطوة-1-اكتب-الاختبار-أحمر-2",text:"Step 1: Write the Test (Red) (الخطوة 1: اكتب الاختبار (أحمر))"},{depth:3,id:"step-2-run-the-test-and-see-it-fail-الخطوة-2-شغل-الاختبار-وشاهده-يفشل-2",text:"Step 2: Run the Test and See It Fail (الخطوة 2: شغّل الاختبار وشاهده يفشل)"},{depth:3,id:"step-3-write-minimal-code-to-pass-the-test-green-الخطوة-3-اكتب-أقل-شيفرة-تجعل-الاختبار-ينجح-أخضر-2",text:"Step 3: Write Minimal Code to Pass the Test (Green) (الخطوة 3: اكتب أقل شيفرة تجعل الاختبار ينجح (أخضر))"},{depth:3,id:"step-4-run-the-test-again-الخطوة-4-شغل-الاختبار-مرة-أخرى-2",text:"Step 4: Run the Test Again (الخطوة 4: شغّل الاختبار مرة أخرى)"},{depth:3,id:"step-5-refactor-الخطوة-5-أعد-الهيكلة-2",text:"Step 5: Refactor (الخطوة 5: أعد الهيكلة)"}],l=`<p>إليك جولة عملية لتمرين نهاية القسم الخاص بـ <a href="https://stevekinney.com/courses/testing/basic-math">تنفيذ بعض الاختبارات الأساسية</a>.</p>
<h2 id="subtraction-function-دالة-الطرح"><bdi>Subtraction Function </bdi>(دالة الطرح)</h2>
<p>من المثالي أنني نفّذت <code>add</code> نيابةً عنك، فلنبدأ بتنفيذ العكس.</p>
<h3 id="step-1-write-the-test-red-الخطوة-1-اكتب-الاختبار-أحمر"><bdi>Step 1: Write the Test (Red) (الخطوة 1: اكتب الاختبار </bdi>(أحمر))</h3>
<p>أضف اختبارات للدالة <code>subtract</code> في <code>examples/basic-math/src/arithmetic.test.js</code>:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// examples/basic-math/src/arithmetic.test.js</span>
<span class="hljs-keyword">import</span> { subtract } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./calculator&#x27;</span>;

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;subtract&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;subtracts two positive numbers&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">subtract</span>(<span class="hljs-number">5</span>, <span class="hljs-number">3</span>)).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">2</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;subtracts a larger number from a smaller number&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">subtract</span>(<span class="hljs-number">3</span>, <span class="hljs-number">5</span>)).<span class="hljs-title function_">toBe</span>(-<span class="hljs-number">2</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;subtracts negative numbers&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">subtract</span>(-<span class="hljs-number">5</span>, -<span class="hljs-number">3</span>)).<span class="hljs-title function_">toBe</span>(-<span class="hljs-number">2</span>);
  });
});
</code></pre>
<p><strong>ملاحظة:</strong> تذكّر استيراد <code>subtract</code> من <code>arithmetic.js</code>.</p>
<h3 id="step-2-run-the-test-and-see-it-fail-الخطوة-2-شغل-الاختبار-وشاهده-يفشل"><bdi>Step 2: Run the Test and See It Fail </bdi>(الخطوة 2: شغّل الاختبار وشاهده يفشل)</h3>
<p>شغّل الاختبار:</p>
<pre><code class="language-bash">npm <span class="hljs-built_in">test</span>
</code></pre>
<p>ستحصل على خطأ: <code>subtract</code> غير معرّفة.</p>
<h3 id="step-3-write-minimal-code-to-pass-the-test-green-الخطوة-3-اكتب-أقل-شيفرة-تجعل-الاختبار-ينجح-أخضر"><bdi>Step 3: Write Minimal Code to Pass the Test (Green) (الخطوة 3: اكتب أقل شيفرة تجعل الاختبار ينجح </bdi>(أخضر))</h3>
<p>نفّذ <code>subtract</code> في <code>arithmetic.js</code>:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// example/basic-math/src/arithmetic.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">add</span> = (<span class="hljs-params">a, b</span>) =&gt; {
  <span class="hljs-keyword">return</span> a + b;
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">subtract</span> = (<span class="hljs-params">a, b</span>) =&gt; {
  <span class="hljs-keyword">return</span> a - b;
};
</code></pre>
<h3 id="step-4-run-the-test-again-الخطوة-4-شغل-الاختبار-مرة-أخرى"><bdi>Step 4: Run the Test Again </bdi>(الخطوة 4: شغّل الاختبار مرة أخرى)</h3>
<p>شغّل الاختبار:</p>
<pre><code class="language-bash">npm <span class="hljs-built_in">test</span>
</code></pre>
<p>ينبغي أن تنجح كل اختبارات الطرح.</p>
<h3 id="step-5-refactor-الخطوة-5-أعد-الهيكلة"><bdi>Step 5: Refactor </bdi>(الخطوة 5: أعد الهيكلة)</h3>
<p>مجددًا، الشيفرة بسيطة ولا تحتاج إلى إعادة هيكلة.</p>
<h2 id="multiplication-function-دالة-الضرب"><bdi>Multiplication Function </bdi>(دالة الضرب)</h2>
<h3 id="step-1-write-the-test-red-الخطوة-1-اكتب-الاختبار-أحمر-1"><bdi>Step 1: Write the Test (Red) (الخطوة 1: اكتب الاختبار </bdi>(أحمر))</h3>
<p>أضف اختبارات للدالة <code>multiply</code> في <code>examples/basic-math/src/arithmetic.test.js</code>:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// examples/basic-math/src/arithmetic.test.js</span>
<span class="hljs-keyword">import</span> { multiply } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./calculator&#x27;</span>;

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;multiply&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;multiplies two positive numbers&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">multiply</span>(<span class="hljs-number">2</span>, <span class="hljs-number">3</span>)).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">6</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;multiplies by zero&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">multiply</span>(<span class="hljs-number">5</span>, <span class="hljs-number">0</span>)).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">0</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;multiplies negative numbers&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">multiply</span>(-<span class="hljs-number">2</span>, -<span class="hljs-number">3</span>)).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">6</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;multiplies a positive and a negative number&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">multiply</span>(-<span class="hljs-number">2</span>, <span class="hljs-number">3</span>)).<span class="hljs-title function_">toBe</span>(-<span class="hljs-number">6</span>);
  });
});
</code></pre>
<h3 id="step-2-run-the-test-and-see-it-fail-الخطوة-2-شغل-الاختبار-وشاهده-يفشل-1"><bdi>Step 2: Run the Test and See It Fail </bdi>(الخطوة 2: شغّل الاختبار وشاهده يفشل)</h3>
<p>شغّل الاختبار:</p>
<pre><code class="language-bash">npm <span class="hljs-built_in">test</span>
</code></pre>
<p>خطأ: <code>multiply</code> غير معرّفة.</p>
<h3 id="step-3-write-minimal-code-to-pass-the-test-green-الخطوة-3-اكتب-أقل-شيفرة-تجعل-الاختبار-ينجح-أخضر-1"><bdi>Step 3: Write Minimal Code to Pass the Test (Green) (الخطوة 3: اكتب أقل شيفرة تجعل الاختبار ينجح </bdi>(أخضر))</h3>
<p>نفّذ <code>multiply</code> في <code>arithmetic.js</code>:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// example/basic-math/src/arithmetic.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">add</span> = (<span class="hljs-params">a, b</span>) =&gt; {
  <span class="hljs-keyword">return</span> a + b;
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">subtract</span> = (<span class="hljs-params">a, b</span>) =&gt; {
  <span class="hljs-keyword">return</span> a - b;
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">multiply</span> = (<span class="hljs-params">a, b</span>) =&gt; {
  <span class="hljs-keyword">return</span> a * b;
};
</code></pre>
<h3 id="step-4-run-the-test-again-الخطوة-4-شغل-الاختبار-مرة-أخرى-1"><bdi>Step 4: Run the Test Again </bdi>(الخطوة 4: شغّل الاختبار مرة أخرى)</h3>
<p>شغّل الاختبار:</p>
<pre><code class="language-bash">npm <span class="hljs-built_in">test</span>
</code></pre>
<p>ينبغي أن تنجح كل اختبارات الضرب.</p>
<h3 id="step-5-refactor-الخطوة-5-أعد-الهيكلة-1"><bdi>Step 5: Refactor </bdi>(الخطوة 5: أعد الهيكلة)</h3>
<p>لا حاجة إلى إعادة هيكلة. الحياة بسيطة جدًا الآن.</p>
<h2 id="division-function-دالة-القسمة"><bdi>Division Function </bdi>(دالة القسمة)</h2>
<h3 id="step-1-write-the-test-red-الخطوة-1-اكتب-الاختبار-أحمر-2"><bdi>Step 1: Write the Test (Red) (الخطوة 1: اكتب الاختبار </bdi>(أحمر))</h3>
<p>أضف اختبارات للدالة <code>divide</code> في <code>examples/basic-math/src/arithmetic.test.js</code>:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// examples/basic-math/src/arithmetic.test.js</span>
<span class="hljs-keyword">import</span> { divide } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./calculator&#x27;</span>;

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;divide&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;divides two positive numbers&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">divide</span>(<span class="hljs-number">6</span>, <span class="hljs-number">3</span>)).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">2</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;divides a number by one&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">divide</span>(<span class="hljs-number">5</span>, <span class="hljs-number">1</span>)).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">5</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;divides zero by a number&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">divide</span>(<span class="hljs-number">0</span>, <span class="hljs-number">5</span>)).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">0</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;divides negative numbers&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">divide</span>(-<span class="hljs-number">6</span>, -<span class="hljs-number">3</span>)).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">2</span>);
  });

  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;divides a positive and a negative number&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">divide</span>(-<span class="hljs-number">6</span>, <span class="hljs-number">3</span>)).<span class="hljs-title function_">toBe</span>(-<span class="hljs-number">2</span>);
  });
});
</code></pre>
<h3 id="step-2-run-the-test-and-see-it-fail-الخطوة-2-شغل-الاختبار-وشاهده-يفشل-2"><bdi>Step 2: Run the Test and See It Fail </bdi>(الخطوة 2: شغّل الاختبار وشاهده يفشل)</h3>
<p>شغّل الاختبار:</p>
<pre><code class="language-bash">npm <span class="hljs-built_in">test</span>
</code></pre>
<p>خطأ: <code>divide</code> غير معرّفة.</p>
<h3 id="step-3-write-minimal-code-to-pass-the-test-green-الخطوة-3-اكتب-أقل-شيفرة-تجعل-الاختبار-ينجح-أخضر-2"><bdi>Step 3: Write Minimal Code to Pass the Test (Green) (الخطوة 3: اكتب أقل شيفرة تجعل الاختبار ينجح </bdi>(أخضر))</h3>
<p>نفّذ <code>divide</code> في <code>arithmetic.js</code>:</p>
<pre><code class="language-javascript"><span class="hljs-comment">// example/basic-math/src/arithmetic.js</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">add</span> = (<span class="hljs-params">a, b</span>) =&gt; {
  <span class="hljs-keyword">return</span> a + b;
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">subtract</span> = (<span class="hljs-params">a, b</span>) =&gt; {
  <span class="hljs-keyword">return</span> a - b;
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">multiply</span> = (<span class="hljs-params">a, b</span>) =&gt; {
  <span class="hljs-keyword">return</span> a * b;
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">divide</span> = (<span class="hljs-params">a, b</span>) =&gt; {
  <span class="hljs-keyword">return</span> a / b;
};
</code></pre>
<h3 id="step-4-run-the-test-again-الخطوة-4-شغل-الاختبار-مرة-أخرى-2"><bdi>Step 4: Run the Test Again </bdi>(الخطوة 4: شغّل الاختبار مرة أخرى)</h3>
<p>شغّل الاختبار:</p>
<pre><code class="language-bash">npm <span class="hljs-built_in">test</span>
</code></pre>
<p>ينبغي أن تنجح كل اختبارات القسمة.</p>
<h3 id="step-5-refactor-الخطوة-5-أعد-الهيكلة-2"><bdi>Step 5: Refactor </bdi>(الخطوة 5: أعد الهيكلة)</h3>
<p>مجددًا. لا حاجة إلى إعادة هيكلة. أنا أحاول فقط إثبات نقطة هنا.</p>
`,i={book:s,chapter:n,chapterTitle:a,slug:t,title:e,headings:p,html:l};export{s as book,n as chapter,a as chapterTitle,i as default,p as headings,l as html,t as slug,e as title};
