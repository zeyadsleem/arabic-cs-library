const e="kinney",i="tailwind",t="Tailwind CSS",n="line-spacing-and-letter-spacing",d="تباعد الأسطر وتباعد الأحرف",c=[{depth:2,id:"line-spacing-leading-تباعد-الأسطر-leading",text:"Line Spacing (Leading) (تباعد الأسطر (Leading))"},{depth:3,id:"setting-line-height-with-font-size-ضبط-ارتفاع-السطر-مع-حجم-الخط",text:"Setting Line Height with Font Size (ضبط ارتفاع السطر مع حجم الخط)"},{depth:3,id:"setting-line-height-independently-ضبط-ارتفاع-السطر-بشكل-مستقل",text:"Setting Line Height Independently (ضبط ارتفاع السطر بشكل مستقل)"},{depth:3,id:"responsive-line-height-ارتفاع-سطر-استجابة",text:"Responsive Line Height (ارتفاع سطر استجابة)"},{depth:3,id:"customizing-the-line-height-scale-تخصيص-مقياس-ارتفاع-السطر",text:"Customizing the Line Height Scale (تخصيص مقياس ارتفاع السطر)"},{depth:2,id:"letter-spacing-tracking-تباعد-الأحرف-tracking",text:"Letter Spacing (Tracking) (تباعد الأحرف (Tracking))"},{depth:3,id:"setting-letter-spacing-with-utilities-ضبط-تباعد-الأحرف-بالأصناف-المساعدة",text:"Setting Letter Spacing with Utilities (ضبط تباعد الأحرف بالأصناف المساعِدة)"},{depth:3,id:"using-negative-letter-spacing-استخدام-تباعد-أحرف-سالب",text:"Using Negative Letter Spacing (استخدام تباعد أحرف سالب)"},{depth:3,id:"responsive-letter-spacing-تباعد-أحرف-استجابة",text:"Responsive Letter Spacing (تباعد أحرف استجابة)"},{depth:3,id:"customizing-the-letter-spacing-scale-تخصيص-مقياس-تباعد-الأحرف",text:"Customizing the Letter Spacing Scale (تخصيص مقياس تباعد الأحرف)"},{depth:2,id:"using-custom-values-استخدام-القيم-المخصصة",text:"Using Custom Values (استخدام القيم المخصّصة)"},{depth:2,id:"applying-responsive-design-تطبيق-التصميم-المتجاوب",text:"Applying Responsive Design (تطبيق التصميم المتجاوب)"},{depth:2,id:"customizing-theme-variables-تخصيص-متغيرات-السمة",text:"Customizing Theme Variables (تخصيص متغيّرات السمة)"}],s=`<p>يتولّى Tailwind إدارة <strong>line height (تباعد الأسطر)</strong> و<strong>letter spacing (تباعد الأحرف)</strong> عبر <strong>utilities (أصناف مساعدة)</strong> داخل HTML لديك.</p>
<p>وتباعد الأسطر (<code>line-height</code> في CSS) هو المسافة الرأسية بين سطور النص، وتديرها utilities الـ <code>leading-*</code>. أمّا letter spacing (<code>letter-spacing</code> في CSS) فهو المسافة الأفقية بين المحارف، وتديرها utilities الـ <code>tracking-*</code>.</p>
<h2 id="line-spacing-leading-تباعد-الأسطر-leading">Line Spacing (Leading) (تباعد الأسطر (Leading))</h2>
<p>يؤثّر تباعد الأسطر في سهولة القراءة. وتضبط utilities الـ Tailwind <code>line-height</code> بقيم سمة مُعرَّفة مسبقًا.</p>
<h3 id="setting-line-height-with-font-size-ضبط-ارتفاع-السطر-مع-حجم-الخط"><bdi>Setting Line Height with Font Size </bdi>(ضبط ارتفاع السطر مع حجم الخط)</h3>
<p>يجمع Tailwind بين <code>font-size</code> و<code>line-height</code> للاتّساق باستخدام <code>text-&lt;size&gt;/&lt;number&gt;</code> (مثل <code>text-sm/6</code>). و<code>&lt;size&gt;</code> هو حجم خط مُعرَّف مسبقًا (sm، base، lg)، و<code>&lt;number&gt;</code> هو <code>line-height</code> من مقياس المسافات. أمّا <code>text-&lt;size&gt;</code> وحدها فتطبّق <code>line-height</code> افتراضيًا.</p>
<h3 id="setting-line-height-independently-ضبط-ارتفاع-السطر-بشكل-مستقل"><bdi>Setting Line Height Independently </bdi>(ضبط ارتفاع السطر بشكل مستقل)</h3>
<p>تحكّم في <code>line-height</code> عبر utilities الـ <code>leading-*</code> (مثل <code>leading-6</code>، <code>leading-7</code>). ويضبط <code>leading-none</code> قيمة <code>line-height</code> على <code>1</code>.</p>
<h3 id="responsive-line-height-ارتفاع-سطر-استجابة"><bdi>Responsive Line Height </bdi>(ارتفاع سطر استجابة)</h3>
<p>طَبِّق utilities ارتفاع السطر بشكل شرطي مع <strong>responsive variants (مُبدّلات الاستجابة)</strong> (مثل <code>md:leading-relaxed</code>) أو مُبدّلات استعلامات الحاوية (مثل <code>@md:leading-relaxed</code>).</p>
<h3 id="customizing-the-line-height-scale-تخصيص-مقياس-ارتفاع-السطر"><bdi>Customizing the Line Height Scale </bdi>(تخصيص مقياس ارتفاع السطر)</h3>
<p>وسّع مقياس ارتفاع السطر الافتراضي أو تجاوزه في ملف CSS الرئيسي باستخدام التوجيه <code>@theme</code> مع متغيّرات <code>--leading-*</code>.</p>
<pre><code class="language-css"><span class="hljs-keyword">@import</span> <span class="hljs-string">&#x27;tailwindcss&#x27;</span>;

<span class="hljs-keyword">@theme</span> {
  <span class="hljs-attr">--leading-extra-tight</span>: <span class="hljs-number">1.1</span>;
  <span class="hljs-attr">--leading-loose</span>: <span class="hljs-number">2</span>;
}
</code></pre>
<p>ينشئ هذا utilities <code>leading-extra-tight</code> و<code>leading-loose</code>. وامسح القيم الافتراضية بـ<code>--leading-*: initial;</code> قبل تعريف قيم مخصّصة.</p>
<h2 id="letter-spacing-tracking-تباعد-الأحرف-tracking">Letter Spacing (Tracking) (تباعد الأحرف (Tracking))</h2>
<p>يُتحكَّم في letter spacing (<code>letter-spacing</code>) عبر utilities الـ <code>tracking-*</code>.</p>
<h3 id="setting-letter-spacing-with-utilities-ضبط-تباعد-الأحرف-بالأصناف-المساعدة"><bdi>Setting Letter Spacing with Utilities </bdi>(ضبط تباعد الأحرف بالأصناف المساعِدة)</h3>
<p>تشمل utilities الـ <code>tracking-*</code> المُعرَّفة مسبقًا <code>tracking-tighter</code> و<code>tracking-tight</code> و<code>tracking-normal</code> و<code>tracking-wide</code> و<code>tracking-wider</code> و<code>tracking-widest</code>. ويقلّل <code>tracking-tight</code> المسافة؛ ويزيد <code>tracking-wide</code> منها. أمّا <code>tracking-normal</code> فيعيد الضبط إلى القيمة الافتراضية للمتصفح.</p>
<h3 id="using-negative-letter-spacing-استخدام-تباعد-أحرف-سالب"><bdi>Using Negative Letter Spacing </bdi>(استخدام تباعد أحرف سالب)</h3>
<p>حقق تباعد أحرف سالب عبر قيم مخصّصة في السمة. فإن تضمّن مقياسك المخصّص قيمًا سالبة، فبادِئ الصنف بشرطة (مثل <code>-tracking-tightest</code>) للمقاييس المخصّصة القائمة على الأرقام.</p>
<h3 id="responsive-letter-spacing-تباعد-أحرف-استجابة"><bdi>Responsive Letter Spacing </bdi>(تباعد أحرف استجابة)</h3>
<p>اجعل تباعد الأحرف متجاوبًا عبر مُبدّلات نقطة التوقّف أو استعلامات الحاوية (مثل <code>tracking-tight md:tracking-normal</code>).</p>
<h3 id="customizing-the-letter-spacing-scale-تخصيص-مقياس-تباعد-الأحرف"><bdi>Customizing the Letter Spacing Scale </bdi>(تخصيص مقياس تباعد الأحرف)</h3>
<p>خصّص مقياس <code>tracking-*</code> باستخدام التوجيه <code>@theme</code> مع متغيّرات <code>--tracking-*</code>.</p>
<pre><code class="language-css"><span class="hljs-keyword">@import</span> <span class="hljs-string">&#x27;tailwindcss&#x27;</span>;

<span class="hljs-keyword">@theme</span> {
  <span class="hljs-attr">--tracking-tightest</span>: -<span class="hljs-number">0.075em</span>;
  <span class="hljs-attr">--tracking-extra-wide</span>: <span class="hljs-number">0.2em</span>;
}
</code></pre>
<p>ينشئ هذا utilities <code>tracking-tightest</code> و<code>tracking-extra-wide</code>. وامسح القيم الافتراضية بـ<code>--tracking-*: initial;</code>.</p>
<h2 id="using-custom-values-استخدام-القيم-المخصصة"><bdi>Using Custom Values </bdi>(استخدام القيم المخصّصة)</h2>
<p>استخدم <strong>arbitrary values (القيم التعسّفية)</strong> لارتفاع السطر وتباعد الأحرف مع صيغة الأقواس المربّعة.</p>
<p>لارتفاع السطر: <code>leading-[&lt;value&gt;]</code> (مثل <code>leading-[1.7]</code>) أو <code>text-&lt;size&gt;/[&lt;value&gt;]</code>.</p>
<p>لتباعد الأحرف: <code>tracking-[&lt;value&gt;]</code> (مثل <code>tracking-[0.1em]</code>).</p>
<p>ويمكن استخدام متغيّرات CSS: <code>leading-[var(--custom-line-height)]</code>.</p>
<h2 id="applying-responsive-design-تطبيق-التصميم-المتجاوب"><bdi>Applying Responsive Design </bdi>(تطبيق التصميم المتجاوب)</h2>
<p>يمكن تطبيق جميع الـ utilities، بما فيها تباعد الأسطر وتباعد الأحرف، بشكل شرطي عند نقاط التوقّف (مثل <code>sm:</code>، <code>md:</code>) أو بحسب استعلامات الحاوية (مثل <code>@sm:</code>، <code>@md:</code>).</p>
<h2 id="customizing-theme-variables-تخصيص-متغيرات-السمة"><bdi>Customizing Theme Variables </bdi>(تخصيص متغيّرات السمة)</h2>
<p>يستخدم Tailwind 4 إعدادًا يبدأ من CSS مع التوجيه <code>@theme</code>. عرّف المقاييس المخصّصة في ملف CSS الرئيسي.</p>
<p>وتصبح متغيّرات السمة (مثل <code>--leading-loose</code>، <code>--tracking-tightest</code>) متغيّرات CSS عادية، قابلة للاستخدام في CSS المخصّص أو الأنماط المضمَّنة. وهذا يبسّط التكامل مع الأدوات الأخرى.</p>
`,a={book:e,chapter:i,chapterTitle:t,slug:n,title:d,headings:c,html:s};export{e as book,i as chapter,t as chapterTitle,a as default,c as headings,s as html,n as slug,d as title};
