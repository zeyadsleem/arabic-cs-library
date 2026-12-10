const s="kinney",a="tailwind",n="Tailwind CSS",l="group-and-peer-modifiers",t="معدِّلات group وpeer",p=[{depth:2,id:"styling-parent-state-تنسيق-حالة-العنصر-الأب",text:"Styling parent state (تنسيق حالة العنصر الأب)"},{depth:3,id:"a-practical-example-an-interactive-card-مثال-عملي-بطاقة-تفاعلية",text:"A practical example: an interactive card (مثال عملي: بطاقة تفاعلية)"},{depth:3,id:"advanced-group-features-ميزات-group-المتقدمة",text:"Advanced group features (ميزات group المتقدمة)"},{depth:3,id:"the-smart-container-pattern-نمط-الحاوية-الذكية",text:"The smart-container pattern (نمط الحاوية الذكية)"},{depth:2,id:"styling-sibling-state-تنسيق-حالة-العنصر-الشقيق",text:"Styling sibling state (تنسيق حالة العنصر الشقيق)"},{depth:3,id:"the-floating-label-pattern-نمط-التسمية-العائمة",text:"The floating-label pattern (نمط التسمية العائمة)"},{depth:3,id:"advanced-peer-features-ميزات-peer-المتقدمة",text:"Advanced peer features (ميزات peer المتقدمة)"},{depth:2,id:"common-pitfalls-and-their-fixes-المزالق-الشائعة-وحلولها",text:"Common pitfalls and their fixes (المزالق الشائعة وحلولها)"},{depth:3,id:"the-multiple-peer-problem-مشكلة-تعدد-الأقران",text:"The multiple-peer problem (مشكلة تعدد الأقران)"},{depth:3,id:"nested-group-conflicts-تعارضات-المجموعات-المتعششة",text:"Nested-group conflicts (تعارضات المجموعات المتعشّشة)"},{depth:2,id:"revealing-content-conditionally-إظهار-المحتوى-المشروط",text:"Revealing content conditionally (إظهار المحتوى المشروط)"},{depth:2,id:"the-key-differences-الفروق-الأساسية",text:"The key differences (الفروق الأساسية)"}],e=`<p>معدِّلا <code>group</code> و<code>peer</code> من أقوى ميزات Tailwind لإنشاء مكوّنات تفاعلية دون كتابة CSS مخصص. يتيحان لك تنسيق العناصر بناءً على حالة العناصر الأب (<code>group</code>) أو الأشقاء (<code>peer</code>).</p>
<h2 id="styling-parent-state-تنسيق-حالة-العنصر-الأب"><bdi>Styling parent state </bdi>(تنسيق حالة العنصر الأب)</h2>
<p>تتيح لك معدِّلات <code>group</code> تنسيق العناصر الابنة عندما تتغيّر حالة عنصر أب. تضيف group إلى عنصر أب، ثم تستخدم <code>group-hover:</code> و<code>group-focus:</code> وما شابه على العناصر الابنة.</p>
<p>طبّق صنف <code>group</code> على عنصر أب، ثم استخدم صيغ <code>group-*</code> على العناصر السليلة:</p>
<p><em>تنسيق حالة العنصر الأب — المثال 1 — <a href="https://stevekinney.com/generated/playgrounds/6450343962365f6e955f5c00829c0dcee3453c21ffbb0c9445e0086776013ab1.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">h3</span>&gt;</span>Parent<span class="hljs-tag">&lt;/<span class="hljs-name">h3</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group-hover:text-blue-500&quot;</span>&gt;</span>Changes when parent is hovered<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>من حالات الاستخدام المثالية:</p>
<ul>
<li>تأثيرات تمرير متعددة العناصر على البطاقات</li>
<li>عناصر تنقل بأيقونات ونص</li>
<li>تفاعلات أزرار معقدة</li>
<li>عناصر قائمة تفاعلية</li>
</ul>
<blockquote>
<p><strong>يمكنك دمج المعدِّلات مع الصيغ.</strong></p>
<p>يعمل مع كل الأصناف الزائفة: <code>group-focus</code> و<code>group-active</code> و<code>group-odd</code>.</p>
</blockquote>
<h3 id="a-practical-example-an-interactive-card-مثال-عملي-بطاقة-تفاعلية"><bdi>A practical example: an interactive card </bdi>(مثال عملي: بطاقة تفاعلية)</h3>
<p><em>مثال عملي: بطاقة تفاعلية — المثال 2 — <a href="https://stevekinney.com/generated/playgrounds/dde935d0de16b37d211cae08b41c00bffd2429f5b3fdcb873dda32feac9569d7.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group rounded-lg bg-white p-6 shadow-md transition-shadow hover:shadow-xl&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">h3</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-2 text-lg font-semibold transition-colors group-hover:text-blue-600&quot;</span>&gt;</span>
    Product Card
  <span class="hljs-tag">&lt;/<span class="hljs-name">h3</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mb-4 text-gray-600 transition-colors group-hover:text-gray-800&quot;</span>&gt;</span>
    A fantastic product description.
  <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">button</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;rounded bg-blue-500 px-4 py-2 text-white transition-all group-hover:scale-105 group-hover:bg-blue-600&quot;</span>
  &gt;</span>
    Buy Now
  <span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h3 id="advanced-group-features-ميزات-group-المتقدمة"><bdi>Advanced <code>group</code> features </bdi>(ميزات <code>group</code> المتقدمة)</h3>
<p><strong><code>group-has-*</code></strong> - التنسيق بناءً على حالة العنصر السليل:</p>
<p><em>ميزات group المتقدمة — المثال 3 — <a href="https://stevekinney.com/generated/playgrounds/06fc0188b59c862a098239912ec3b7be19a14eeb779e161a02a5d19e3d716c92.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group-has-[:focus]:font-bold&quot;</span>&gt;</span>Bold when any child has focus<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">input</span> /&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">input</span> /&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">input</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p><strong>مجموعات مسمّاة</strong> للتعشيش:</p>
<p><em>ميزات group المتقدمة — المثال 4 — <a href="https://stevekinney.com/generated/playgrounds/5ac273ced0b6215f6b854d039f26d17fbda8d7acbfa39a1ea0e854e881ef2c06.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group/outer&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group/inner&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group-hover/inner:text-blue-500 group-hover/outer:text-red-500&quot;</span>&gt;</span>
      Responds to specific parent
    <span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p><strong>محدِّدات عشوائية</strong>: <code>group-[.is-active]:bg-gray-100</code></p>
<p><strong>قابلية التركيب في v4</strong>: ادمجها مع صيغ أخرى مثل <code>group-has-focus:not-disabled:opacity-100</code></p>
<h3 id="the-smart-container-pattern-نمط-الحاوية-الذكية"><bdi>The smart-container pattern </bdi>(نمط الحاوية الذكية)</h3>
<p>استخدم <code>group-has</code> لإنشاء مكوّنات واعية بالسياق:</p>
<p><em>نمط الحاوية الذكية — المثال 5 — <a href="https://stevekinney.com/generated/playgrounds/f5a3db92f332d333376710a0aae3573f73992e3ee7a1de3e569b00d7ddd85566.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- Navigation that changes theme when it contains an active link --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">nav</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group group-has-[.active]:bg-blue-50 group-has-[.active]:shadow-lg&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;#&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group-hover:text-blue-200&quot;</span>&gt;</span>Home<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;#&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;active&quot;</span>&gt;</span>Products<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">nav</span>&gt;</span>

<span class="hljs-comment">&lt;!-- Form that styles based on validation state --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group group-has-[:invalid]:border-red-500 group-has-[:valid]:border-green-500&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;email&quot;</span> <span class="hljs-attr">required</span> /&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;hidden text-red-600 group-has-[:invalid]:block&quot;</span>&gt;</span>
    Please fix errors before submitting
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span>
</code></pre>
<h2 id="styling-sibling-state-تنسيق-حالة-العنصر-الشقيق"><bdi>Styling sibling state </bdi>(تنسيق حالة العنصر الشقيق)</h2>
<p>تتيح لك معدِّلات peer تنسيق العناصر بناءً على حالة العناصر الأشقاء. تضيف peer إلى عنصر واحد، ثم تستخدم <code>peer-hover:</code> و<code>peer-checked:</code> و<code>peer-focus:</code> وما شابه على الأشقاء الذين يأتون بعده في DOM.</p>
<p>طبّق صنف <code>peer</code> على عنصر، ثم استخدم صيغ <code>peer-*</code> على الأشقاء اللاحقين:</p>
<p><em>تنسيق حالة العنصر الشقيق — المثال 6 — <a href="https://stevekinney.com/generated/playgrounds/94a9cd1f1d5660fef0307331f911e0b90f826b16380a8475aa554f0ddc6a9176.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;space-y-1&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">label</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;block peer-invalid:text-red-500&quot;</span> <span class="hljs-attr">for</span>=<span class="hljs-string">&quot;email&quot;</span>&gt;</span>Email<span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;email&quot;</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;email&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer block rounded-sm outline-1&quot;</span> /&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer-invalid:text-red-500&quot;</span>&gt;</span>Please provide a valid email<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p><strong>مهم:</strong> يعمل <code>peer</code> <em>فقط</em> على الأشقاء الذين يأتون بعد عنصر peer. هذا قيد في CSS.</p>
<p>يعمل <code>peer</code> مع كل الأصناف الزائفة: <code>peer-focus</code> و<code>peer-required</code> و<code>peer-disabled</code>.</p>
<h3 id="the-floating-label-pattern-نمط-التسمية-العائمة"><bdi>The floating-label pattern </bdi>(نمط التسمية العائمة)</h3>
<p>مثالي لحقول النماذج الحديثة:</p>
<p><em>نمط التسمية العائمة — المثال 7 — <a href="https://stevekinney.com/generated/playgrounds/25b9542e648e53eb60bbcc7e2d4784b5733815f80324963f8d247f7800908524.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;relative&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">input</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer w-full rounded border px-3 pt-6 pb-2 placeholder-transparent focus:outline-none&quot;</span>
    <span class="hljs-attr">placeholder</span>=<span class="hljs-string">&quot;Enter your email&quot;</span>
    <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;email&quot;</span>
  /&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">label</span>
    <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;absolute top-2 left-3 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs&quot;</span>
  &gt;</span>
    Email Address
  <span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h3 id="advanced-peer-features-ميزات-peer-المتقدمة"><bdi>Advanced <code>peer</code> features </bdi>(ميزات <code>peer</code> المتقدمة)</h3>
<p><strong>أقران مسمّون</strong> لعدة أشقاء:</p>
<p><em>ميزات peer المتقدمة — المثال 8 — <a href="https://stevekinney.com/generated/playgrounds/aad1e123cea86b854aa061c5308b581976b40e89fc1ac964ef188f43a3eb76a9.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;email&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer/email&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;password&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer/password&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;hidden peer-invalid/email:block&quot;</span>&gt;</span>Invalid email<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;hidden peer-invalid/password:block&quot;</span>&gt;</span>Invalid password<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
</code></pre>
<blockquote>
<p><strong>محدِّدات عشوائية</strong></p>
<p>يمكنك استخدام <code>peer</code> مع <strong>محدِّدات عشوائية</strong>: <code>peer-[&amp;:nth-child(3)]:mt-4</code>.</p>
</blockquote>
<h2 id="common-pitfalls-and-their-fixes-المزالق-الشائعة-وحلولها"><bdi>Common pitfalls and their fixes </bdi>(المزالق الشائعة وحلولها)</h2>
<h3 id="the-multiple-peer-problem-مشكلة-تعدد-الأقران"><bdi>The multiple-peer problem </bdi>(مشكلة تعدد الأقران)</h3>
<p><em>مشكلة تعدد الأقران — المثال 9 — <a href="https://stevekinney.com/generated/playgrounds/39373328fd2446947047a974f56f375ecf2da2c2d9912c1878db9b74a36084e4.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- ❌ Ambiguous - which peer responds? --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">label</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer-focus:text-blue-600&quot;</span>&gt;</span>Confusing!<span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>

<span class="hljs-comment">&lt;!-- ✅ Clear with named peers --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer/email&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer/password&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">label</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;peer-focus/email:text-blue-600&quot;</span>&gt;</span>Clear!<span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>
</code></pre>
<h3 id="nested-group-conflicts-تعارضات-المجموعات-المتعششة"><bdi>Nested-group conflicts </bdi>(تعارضات المجموعات المتعشّشة)</h3>
<p><em>تعارضات المجموعات المتعشّشة — المثال 10 — <a href="https://stevekinney.com/generated/playgrounds/ad78c8bf6477c09f41b4861932ef9f45ae64da5fdc8cd2112d2605c5997003f3.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-comment">&lt;!-- ❌ Inner button responds to both groups --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group-hover:scale-110&quot;</span>&gt;</span>Unpredictable<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

<span class="hljs-comment">&lt;!-- ✅ Named groups prevent conflicts --&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group/outer&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group/inner&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group-hover/inner:scale-110&quot;</span>&gt;</span>Predictable<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="revealing-content-conditionally-إظهار-المحتوى-المشروط"><bdi>Revealing content conditionally </bdi>(إظهار المحتوى المشروط)</h2>
<p>أظهر المحتوى أو أخفه بناءً على اختيارات النموذج دون JavaScript بدمج <code>group</code> مع <code>has-*:</code> ليصبح <code>group-has-*:</code></p>
<p><em>إظهار المحتوى المشروط — المثال 11 — <a href="https://stevekinney.com/generated/playgrounds/f945388370dbbf24224fde777e44364f69eb14d612648cb692ff07de77d06b92.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;group rounded-lg border p-4&quot;</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">h3</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;font-semibold&quot;</span>&gt;</span>Feedback Survey<span class="hljs-tag">&lt;/<span class="hljs-name">h3</span>&gt;</span>

  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mt-4 space-y-2&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">label</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex items-center gap-2&quot;</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;radio&quot;</span> <span class="hljs-attr">name</span>=<span class="hljs-string">&quot;rating&quot;</span> <span class="hljs-attr">value</span>=<span class="hljs-string">&quot;good&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;h-4 w-4&quot;</span> /&gt;</span>

      <span class="hljs-tag">&lt;<span class="hljs-name">span</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;text-sm&quot;</span>&gt;</span>Good<span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>

    <span class="hljs-tag">&lt;<span class="hljs-name">label</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;flex items-center gap-2&quot;</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;radio&quot;</span> <span class="hljs-attr">name</span>=<span class="hljs-string">&quot;rating&quot;</span> <span class="hljs-attr">value</span>=<span class="hljs-string">&quot;poor&quot;</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;h-4 w-4&quot;</span> /&gt;</span>

      <span class="hljs-tag">&lt;<span class="hljs-name">span</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;text-sm&quot;</span>&gt;</span>Poor<span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>

  <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mt-4 hidden rounded bg-yellow-50 p-3 group-has-[input[value=&#x27;poor&#x27;]:checked]:block&quot;</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">label</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;block text-sm font-medium&quot;</span>&gt;</span>What went wrong?<span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>

    <span class="hljs-tag">&lt;<span class="hljs-name">textarea</span>
      <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;mt-1 block w-full rounded border-2 border-yellow-300 bg-white px-3 py-2 text-sm focus:border-yellow-500 focus:outline-none&quot;</span>
      <span class="hljs-attr">rows</span>=<span class="hljs-string">&quot;2&quot;</span>
    &gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">textarea</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<p>المحتوى المشروط:</p>
<ul>
<li><code>hidden</code>: المحتوى مخفي افتراضيًا</li>
<li><code>has-[input[value='poor']:checked]:block</code>: يظهر عندما يُحدَّد زر اختيار معيّن</li>
<li>يستهدف قيمًا محددة باستخدام محدِّدات الخصائص</li>
</ul>
<p>مثالي للنماذج المتفرعة وأنماط الكشف التدريجي.</p>
<h2 id="the-key-differences-الفروق-الأساسية"><bdi>The key differences </bdi>(الفروق الأساسية)</h2>
<ul>
<li><strong><code>group</code></strong>: من الأب → إلى السلائل (بأي عمق)</li>
<li><strong><code>peer</code></strong>: من الشقيق → إلى الأشقاء اللاحقين فقط</li>
<li><strong><code>group-has</code></strong>: يستجيب الأب لحالات السلائل</li>
<li><strong>الصيغ المسمّاة</strong>: تمنع التعارضات في التخطيطات المعقدة</li>
</ul>
`,c={book:s,chapter:a,chapterTitle:n,slug:l,title:t,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,e as html,l as slug,t as title};
