const s="kinney",n="self-testing-ai-agents",a="وكلاء ذكاء اصطناعي يختبرون أنفسهم",t="tag-and-step-annotate-the-shelf-suite-solution",e="الحل",l=[{depth:2,id:"commit-1-steps-in-the-book-rating-test-الإيداع-1-خطوات-في-اختبار-تقييم-الكتاب",text:"Commit 1: steps in the book-rating test (الإيداع 1: خطوات في اختبار تقييم الكتاب)"},{depth:2,id:"commit-2-tag-the-smoke-tests-and-document-their-steps-الإيداع-2-وسم-اختبارات-الدخان-ووثق-خطواتها",text:"Commit 2: tag the smoke tests and document their steps (الإيداع 2: وسّم اختبارات الدخان ووثّق خطواتها)"},{depth:2,id:"commit-3-verify-the-tag-filter-works-الإيداع-3-تحقق-من-عمل-مرشح-الوسوم",text:"Commit 3: verify the tag filter works (الإيداع 3: تحقّق من عمل مرشّح الوسوم)"},{depth:2,id:"what-failure-looks-like-now-كيف-يبدو-الفشل-الآن",text:"What failure looks like now (كيف يبدو الفشل الآن)"},{depth:2,id:"bonus-the-steps-only-reporter-إضافي-المبلغ-الخاص-بالخطوات-فقط",text:"Bonus: the steps-only reporter (إضافي: المُبلِّغ الخاص بالخطوات فقط)"},{depth:2,id:"additional-reading-قراءات-إضافية",text:"Additional reading (قراءات إضافية)"}],p=`<p>هذا مسار معقول واحد من الحالة الابتدائية للملفّين <code>rate-book.spec.ts</code> و<code>smoke.spec.ts</code> إلى نسخة أفضل تجهيزًا بالأدوات. وكما هو الحال مع بقية الحلول في هذه الدورة، قد تتخذ نسختك قرارات مختلفة — تسميات خطوات مختلفة، واختيارات وسوم مختلفة، ومواضع مختلفة لإسقاط تعليق توضيحي. أما المبادئ التي تُقيَّم على أساسها فهي في الدرس؛ وهذا سردها.</p>
<blockquote>
<p><strong>متطلبات المختبرات المسبقة</strong></p>
<p>يحرّر هذا الحل الملف <code>tests/rate-book.spec.ts</code>، وهو الملف الذي ينتجه <a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-harden-the-flaky-rate-book-test">مختبر تقوية اختبار تقييم الكتاب المتذبذب</a>. ويستدعي أيضًا <code>resetShelfContent</code> من <code>tests/helpers/seed.ts</code>، وهو موصول عبر <a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-refactor-shelf-fixtures">مختبر إعادة هيكلة التجهيزات</a>؛ ويشحن البادئ بديلًا يرمي استثناءً. فإن لم تكن قد أنجزت هذين المختبرين بعد، فتعامل مع الشيفرة أدناه كهدف طموح لا كشيء تلصقه مباشرةً فوق البادئ الحالي.</p>
</blockquote>
<h2 id="commit-1-steps-in-the-book-rating-test-الإيداع-1-خطوات-في-اختبار-تقييم-الكتاب"><bdi>Commit 1: steps in the book-rating test </bdi>(الإيداع 1: خطوات في اختبار تقييم الكتاب)</h2>
<p>أربع مراحل طبيعية في التدفق: الوصول إلى الرف، وفتح النافذة الحوارية، وإرسال التقييم، والتحقق من بقاء التقييم. كل واحدة منها تصبح <code>test.step</code>.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { expect, test } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@playwright/test&#x27;</span>;
<span class="hljs-keyword">import</span> { resetShelfContent } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./helpers/seed&#x27;</span>;

test.<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;rate a book on your shelf&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  test.<span class="hljs-title function_">beforeEach</span>(<span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">await</span> <span class="hljs-title function_">resetShelfContent</span>();
  });

  <span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;user can rate Station Eleven&#x27;</span>, { <span class="hljs-attr">tag</span>: [<span class="hljs-string">&#x27;@critical&#x27;</span>] }, <span class="hljs-title function_">async</span> ({ page, request }) =&gt; {
    <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;open the shelf page&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
      <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/shelf&#x27;</span>);
    });

    <span class="hljs-keyword">const</span> stationEleven = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;article&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Station Eleven/</span> });

    <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;open the rate-book dialog for Station Eleven&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
      <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(stationEleven).<span class="hljs-title function_">toBeVisible</span>();
      <span class="hljs-keyword">await</span> stationEleven.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Rate this book&#x27;</span> }).<span class="hljs-title function_">click</span>();
    });

    <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;submit 4 stars&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
      <span class="hljs-keyword">const</span> dialog = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;dialog&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Rate Station Eleven/</span> });
      <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(dialog).<span class="hljs-title function_">toBeVisible</span>();
      <span class="hljs-keyword">await</span> dialog.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;radio&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;4 stars&#x27;</span> }).<span class="hljs-title function_">check</span>();

      <span class="hljs-comment">// The \`/api/shelf/*\` PATCH endpoint is built out in the rate-book</span>
      <span class="hljs-comment">// hardening lab; the current Shelf starter intentionally does not ship</span>
      <span class="hljs-comment">// persisted-rating routes. Treat this block as future-state until</span>
      <span class="hljs-comment">// that lab has landed.</span>
      <span class="hljs-keyword">const</span> ratingResponse = page.<span class="hljs-title function_">waitForResponse</span>(
        <span class="hljs-function">(<span class="hljs-params">response</span>) =&gt;</span>
          <span class="hljs-regexp">/\\/api\\/shelf\\/.+/</span>.<span class="hljs-title function_">test</span>(response.<span class="hljs-title function_">url</span>()) &amp;&amp; response.<span class="hljs-title function_">request</span>().<span class="hljs-title function_">method</span>() === <span class="hljs-string">&#x27;PATCH&#x27;</span>,
      );
      <span class="hljs-keyword">await</span> dialog.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Save rating&#x27;</span> }).<span class="hljs-title function_">click</span>();
      <span class="hljs-keyword">const</span> savedResponse = <span class="hljs-keyword">await</span> ratingResponse;
      <span class="hljs-title function_">expect</span>(savedResponse.<span class="hljs-title function_">ok</span>()).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);
    });

    <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;verify the rating persists on the shelf and via API&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
      <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;status&#x27;</span>)).<span class="hljs-title function_">toHaveText</span>(<span class="hljs-regexp">/Thanks/</span>);
      <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(stationEleven.<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Rated: 4/5&#x27;</span>)).<span class="hljs-title function_">toBeVisible</span>();

      <span class="hljs-keyword">const</span> shelfResponse = <span class="hljs-keyword">await</span> request.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;/api/shelf&#x27;</span>);
      <span class="hljs-title function_">expect</span>(shelfResponse.<span class="hljs-title function_">ok</span>()).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>);
      <span class="hljs-keyword">const</span> body = (<span class="hljs-keyword">await</span> shelfResponse.<span class="hljs-title function_">json</span>()) <span class="hljs-keyword">as</span> {
        <span class="hljs-attr">entries</span>: <span class="hljs-title class_">Array</span>&lt;{ <span class="hljs-attr">book</span>: { <span class="hljs-attr">title</span>: <span class="hljs-built_in">string</span> }; <span class="hljs-attr">rating</span>: <span class="hljs-built_in">number</span> | <span class="hljs-literal">null</span> }&gt;;
      };
      <span class="hljs-keyword">const</span> entry = body.<span class="hljs-property">entries</span>.<span class="hljs-title function_">find</span>(<span class="hljs-function">(<span class="hljs-params">e</span>) =&gt;</span> e.<span class="hljs-property">book</span>.<span class="hljs-property">title</span> === <span class="hljs-string">&#x27;Station Eleven&#x27;</span>);
      <span class="hljs-title function_">expect</span>(entry?.<span class="hljs-property">rating</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">4</span>);
    });
  });
});
</code></pre>
<p>لاحظ ما لم أغيّره: كل تحقّق ما زال يفحص الشيء نفسه بالترتيب نفسه. والشيء الوحيد الذي تضيفه الخطوات هو تسمية تحيط بالمجموعات. شغّل <code>npm run test</code>، وأكّد الخضرة، وأودِع.</p>
<h2 id="commit-2-tag-the-smoke-tests-and-document-their-steps-الإيداع-2-وسم-اختبارات-الدخان-ووثق-خطواتها"><bdi>Commit 2: tag the smoke tests and document their steps </bdi>(الإيداع 2: وسّم اختبارات الدخان ووثّق خطواتها)</h2>
<p>اختبارا الدخان في البادئ كلاهما <code>@critical</code>. أحدهما الوجه العام للبادئ؛ والآخر يُثبت أن المسارات المحمية ما زالت تعيد التوجيه على نحو صحيح حين يكون القارئ مجهولًا. وكلاهما يستحق البقاء في البوابة السريعة.</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(
  <span class="hljs-string">&#x27;home page introduces Shelf and exposes the public starter navigation&#x27;</span>,
  { <span class="hljs-attr">tag</span>: [<span class="hljs-string">&#x27;@critical&#x27;</span>] },
  <span class="hljs-title function_">async</span> ({ page }) =&gt; {
    <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;open the home page&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
      <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/&#x27;</span>);
    });

    <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;verify the hero message and primary navigation&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
      <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(
        page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;heading&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-regexp">/Build a shelf that remembers what you actually read/i</span> }),
      ).<span class="hljs-title function_">toBeVisible</span>();

      <span class="hljs-keyword">const</span> primaryNavigation = page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;navigation&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Primary&#x27;</span> });

      <span class="hljs-keyword">await</span> expect
        .<span class="hljs-title function_">soft</span>(primaryNavigation.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;link&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Search&#x27;</span> }))
        .<span class="hljs-title function_">toHaveAttribute</span>(<span class="hljs-string">&#x27;href&#x27;</span>, <span class="hljs-string">&#x27;/search&#x27;</span>);
      <span class="hljs-keyword">await</span> expect
        .<span class="hljs-title function_">soft</span>(primaryNavigation.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;link&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Design system&#x27;</span> }))
        .<span class="hljs-title function_">toHaveAttribute</span>(<span class="hljs-string">&#x27;href&#x27;</span>, <span class="hljs-string">&#x27;/design-system&#x27;</span>);
      <span class="hljs-keyword">await</span> expect
        .<span class="hljs-title function_">soft</span>(primaryNavigation.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;link&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Playground&#x27;</span> }))
        .<span class="hljs-title function_">toHaveAttribute</span>(<span class="hljs-string">&#x27;href&#x27;</span>, <span class="hljs-string">&#x27;/playground&#x27;</span>);
      <span class="hljs-keyword">await</span> expect
        .<span class="hljs-title function_">soft</span>(page.<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;banner&#x27;</span>).<span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;link&#x27;</span>, { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Sign in&#x27;</span> }))
        .<span class="hljs-title function_">toHaveAttribute</span>(<span class="hljs-string">&#x27;href&#x27;</span>, <span class="hljs-string">&#x27;/login&#x27;</span>);
    });
  },
);
</code></pre>
<p>حدثت ثلاثة أشياء هنا:</p>
<ol>
<li>صار اختبار الدخان الآن <code>@critical</code> — سطر واحد على التوقيع.</li>
<li>صار لاختبار الصفحة الرئيسية تسميات خطوات صريحة تحيط بالمراحل المرئية للمستخدم.</li>
<li>صارت فحوص روابط التنقل الآن <code>expect.soft</code>، فلا يخفي رابط مكسور واحد بقية حالة الترويسة.</li>
</ol>
<p>ويتبع اختبار الدخان الخاص بإعادة التوجيه النمط نفسه:</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(
  <span class="hljs-string">&#x27;protected routes redirect unauthenticated readers to login&#x27;</span>,
  { <span class="hljs-attr">tag</span>: [<span class="hljs-string">&#x27;@critical&#x27;</span>] },
  <span class="hljs-title function_">async</span> ({ page }) =&gt; {
    <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;verify search redirects to login&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
      <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/search&#x27;</span>);
      <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page).<span class="hljs-title function_">toHaveURL</span>(<span class="hljs-regexp">/\\/login\\?returnTo=%2Fsearch$/</span>);
    });

    <span class="hljs-keyword">await</span> test.<span class="hljs-title function_">step</span>(<span class="hljs-string">&#x27;verify shelf redirects to login&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
      <span class="hljs-keyword">await</span> page.<span class="hljs-title function_">goto</span>(<span class="hljs-string">&#x27;/shelf&#x27;</span>);
      <span class="hljs-keyword">await</span> <span class="hljs-title function_">expect</span>(page).<span class="hljs-title function_">toHaveURL</span>(<span class="hljs-regexp">/\\/login\\?returnTo=%2Fshelf$/</span>);
    });
  },
);
</code></pre>
<p>ويحتفظ اختبار تقييم الكتاب بتعليق المسألة التوضيحي:</p>
<pre><code class="language-typescript"><span class="hljs-title function_">test</span>(<span class="hljs-string">&#x27;user can rate Station Eleven&#x27;</span>, { <span class="hljs-attr">tag</span>: [<span class="hljs-string">&#x27;@critical&#x27;</span>] }, <span class="hljs-title function_">async</span> ({ page, request }) =&gt; {
  test.<span class="hljs-title function_">info</span>().<span class="hljs-property">annotations</span>.<span class="hljs-title function_">push</span>({
    <span class="hljs-attr">type</span>: <span class="hljs-string">&#x27;issue&#x27;</span>,
    <span class="hljs-attr">description</span>: <span class="hljs-string">&#x27;https://github.com/stevekinney/shelf-life/issues/TBD&#x27;</span>,
  });

  <span class="hljs-comment">// ...the stepped rate-book flow from Commit 1...</span>
});
</code></pre>
<p>شغّل المجموعة كاملة. خضراء. أودِع.</p>
<h2 id="commit-3-verify-the-tag-filter-works-الإيداع-3-تحقق-من-عمل-مرشح-الوسوم"><bdi>Commit 3: verify the tag filter works </bdi>(الإيداع 3: تحقّق من عمل مرشّح الوسوم)</h2>
<pre><code class="language-bash">npx playwright <span class="hljs-built_in">test</span> --grep @critical
</code></pre>
<p>ينبغي أن يعرض ثلاثة اختبارات (اختبار تقييم الكتاب، مع اختباري الدخان). فإن ظهر شيء لم توسمه، فعندك تسريب في التعبير النمطي. وإن لم يظهر شيء <em>وسمته</em>، فمصفوفة الوسوم خطأ.</p>
<h2 id="what-failure-looks-like-now-كيف-يبدو-الفشل-الآن"><bdi>What failure looks like now </bdi>(كيف يبدو الفشل الآن)</h2>
<p>اكسر اختبار تقييم الكتاب عمدًا — غيّر <code>4</code> إلى <code>5</code> في التحقّق — وشغّله. يقرأ تقرير الفشل الآن:</p>
<pre><code>1) [authenticated] › rate-book.spec.ts:10 › user can rate Station Eleven
   Error in step: verify the rating persists on the shelf and via API
   expected 5 but received 4
</code></pre>
<p>(تظهر بادئة المشروع <code>[authenticated]</code> بمجرد أن يضيف مختبر حالة التخزين مشروع <code>authenticated</code> إلى <code>playwright.config.ts</code>. وإن كنت تشغّل هذا قبل أن يُنجَز ذلك المختبر، فستبدو بادئة مشروعك مختلفة.)</p>
<p>قارن ذلك بما كان قبل، حين كان يقول:</p>
<pre><code>1) [authenticated] › rate-book.spec.ts:42
   expected 5 but received 4
</code></pre>
<p>التباين نفسه، لكن الحكاية مختلفة جذريًا. فالوكيل الذي يقرأ ملف الأدلة يعرف أن الفشل في مرحلة «التحقق من بقاء التقييم»، ما يعني أن طلب PATCH قد مرّ (وإلا لانفجرت خطوة أبكر)، ما يعني أن المشكلة إما في تحليل الاستجابة أو في أي شيء أعاده الخادم. فتلك ثلاثة أسباب محتملة من فضاء ابتدائي هو «أي واحد من الأشياء الاثني عشر التي يفعلها هذا الاختبار».</p>
<p>أزل الكسر عن الاختبار. شغّل المجموعة كاملة. أودِع الفرق.</p>
<h2 id="bonus-the-steps-only-reporter-إضافي-المبلغ-الخاص-بالخطوات-فقط"><bdi>Bonus: the steps-only reporter </bdi>(إضافي: المُبلِّغ الخاص بالخطوات فقط)</h2>
<p>المُبلِّغ المخصّص في المختبر نحو 30 سطرًا. ألقِه في <code>tests/reporters/step-reporter.ts</code>، وأضفه إلى إعداد Playwright مؤقت خاص بالمختبر أو إلى إعدادك الرئيسي أثناء تجريبك، وسيطبع تشغيل المختبر الفاشل التالي أسماء الخطوات ومددها للاختبارات الفاشلة بالضبط — لا شيء غير ذلك. وتلك المخرجات هي أنظف مدخل ممكن لـ<a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملخِّص ملف أدلة الفشل</a>، الذي عليه الآن أن يحلّل مخرجات مُبلِّغ JSON كاملة ليستخرج المعلومة نفسها.</p>
<p>والأرجح أنك لن تشحن المُبلِّغ الخاص بالخطوات فقط إلى الإنتاج. ستستخدمه محليًا حين تنقّح سلسلة طويلة.</p>
<h2 id="additional-reading-قراءات-إضافية"><bdi>Additional reading </bdi>(قراءات إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/test-step-tags-annotations">test.step والوسوم والتعليقات التوضيحية</a> — الدرس الذي يمشي عليه هذا الحل.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build">ملفات أدلة الفشل: ما يحتاجه الوكلاء فعلًا من بناء أحمر</a> — ملف الأدلة الذي صار يُقرأ أفضل الآن لأن لكل خطوة تسمية.</li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/lab-refactor-shelf-fixtures">مختبر: إعادة هيكلة تجهيزات Shelf</a> — نوع مختلف من إعادة الهيكلة، والروح نفسها.</li>
</ul>
`,i={book:s,chapter:n,chapterTitle:a,slug:t,title:e,headings:l,html:p};export{s as book,n as chapter,a as chapterTitle,i as default,l as headings,p as html,t as slug,e as title};
