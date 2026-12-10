const s="backend-first-principles",n="devops",a="ديف أوبس لمهندسي الخلفية",t="continuous-integration",e="خط الأنابيب داخل المستودع",p=[{depth:2,id:"ci-is-a-practice-not-a-server-الـ-ci-ممارسة-لا-خادم",text:"CI is a practice, not a server (الـ CI ممارسة لا خادم)"},{depth:2,id:"the-build-then-the-pipeline-الـ-build-أولا-ثم-الـ-pipeline-كاملا",text:"The build, then the pipeline (الـ build أولًا ثم الـ pipeline كاملًا)"},{depth:2,id:"cloud-keys-and-the-release-build-مفاتيح-الغيمة-ونسخة-النشرة",text:"Cloud keys and the release build (مفاتيح الغيمة ونسخة النشرة)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],l=`<h2 id="ci-is-a-practice-not-a-server-الـ-ci-ممارسة-لا-خادم"><bdi>CI is a practice, not a server </bdi>(الـ CI ممارسة لا خادم)</h2>
<p>continuous integration أن يدمج كل مطوّر عمله في الفرع المشترك مرة في اليوم على الأقل، وأن يفحص كل دمج بناء آلي يشغّل الاختبارات. وحين يقول الناس CI فهم يقصدون الخادم الذي يشغّل الاختبارات عند كل دفع، لكن الخادم أداة تفرض الممارسة ولا تصنعها.</p>
<p>والسبب في «مرة في اليوم» هو الانحراف: فرعان يُعمل عليهما ثلاثة أسابيع يتفرّقان حتى يحتاج دمجهما ساعات، بينما دمج يوم واحد يعني أنك تقيس تغييرك على ما في الفرع المشترك الآن، والتعارض إن وقع يُحلّ في دقائق. ومن هنا يأتي سؤال نموذج التفرّع: نموذج develop وrelease وhotfix وmain صُمّم لبرامج تُسلَّم بنسخ يثبّتها العملاء، كتطبيقات سطح المكتب والهاتف حيث تدعم الإصدار الثاني وأنت تكتب الثالث. أما خدمة الويب فلا تعرف إلا نسخة واحدة في الإنتاج، فالأنسب trunk-based development: فرع رئيسي واحد، وفروع ميزات عمرها يوم أو يومان ثم تُحذف، والميزة الطويلة تعبر خلف feature flag.</p>
<h2 id="the-build-then-the-pipeline-الـ-build-أولا-ثم-الـ-pipeline-كاملا"><bdi>The build, then the pipeline </bdi>(الـ build أولًا ثم الـ pipeline كاملًا)</h2>
<p>الـ build هو ما يحوّل الكود المصدري إلى شيء قابل للتشغيل: يترجمه، وينزّل اعتمادياته، ويحزمه في artifact. وشرطه أن لا يعتمد على ما صادف أنه مثبّت على الآلة: نسخة مترجم محددة، ونسخ اعتماديات محددة، فالنتيجة نفسها للكود نفسه في كل مرة. في Go هذا <code>go build</code> بنسخة Go مثبّتة مع <code>go.sum</code> داخل المستودع، وفي Node هذا <code>npm ci</code> مع lock file.</p>
<pre><code class="language-yaml"><span class="hljs-attr">jobs:</span>
  <span class="hljs-attr">test:</span>
    <span class="hljs-attr">runs-on:</span> <span class="hljs-string">ubuntu-latest</span>
    <span class="hljs-attr">steps:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">uses:</span> <span class="hljs-string">actions/checkout@v4</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">uses:</span> <span class="hljs-string">actions/setup-go@v5</span>
        <span class="hljs-attr">with:</span>
          <span class="hljs-attr">go-version:</span> <span class="hljs-string">&#x27;1.23&#x27;</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">run:</span> <span class="hljs-string">go</span> <span class="hljs-string">test</span> <span class="hljs-string">./...</span>
  <span class="hljs-attr">build:</span>
    <span class="hljs-attr">needs:</span> <span class="hljs-string">test</span>
    <span class="hljs-attr">runs-on:</span> <span class="hljs-string">ubuntu-latest</span>
    <span class="hljs-attr">steps:</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">uses:</span> <span class="hljs-string">actions/checkout@v4</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">run:</span> <span class="hljs-string">go</span> <span class="hljs-string">build</span> <span class="hljs-string">-o</span> <span class="hljs-string">app</span> <span class="hljs-string">./cmd/server</span>
      <span class="hljs-bullet">-</span> <span class="hljs-attr">uses:</span> <span class="hljs-string">actions/upload-artifact@v4</span>
        <span class="hljs-attr">with:</span>
          <span class="hljs-attr">name:</span> <span class="hljs-string">app</span>
          <span class="hljs-attr">path:</span> <span class="hljs-string">app</span>
</code></pre>
<p>وبناءٌ واختبارات متتالية هو deployment pipeline: مراحل يمرّ بها الكود، الأولى سريعة رخيصة كالترجمة واختبارات الوحدة، ثم أغلى كاختبارات التكامل وقاعدة بيانات حقيقية، ثم النشر. وإن فشلت مرحلة توقّف الأنبوب وأُبلغ صاحب الكوميت فورًا.</p>
<p>وفي GitHub Actions خمس كلمات: workflow ملف YAML في <code>.github/workflows</code>، و event ما يشغّله من دفع أو طلب دمج أو جدولة أو ضغطة يد، و job مجموعة خطوات على آلة واحدة، و runner تلك الآلة وهي نظيفة في كل مرة فلذلك يبدأ كل workflow بـ checkout، و step أمر واحد داخل الـ job.</p>
<h2 id="cloud-keys-and-the-release-build-مفاتيح-الغيمة-ونسخة-النشرة"><bdi>Cloud keys and the release build </bdi>(مفاتيح الغيمة ونسخة النشرة)</h2>
<p>ليصل الـ artifact إلى سحابتك يحتاج الـ pipeline اعتماديات، و repository secret يحلّها لكنه متاح لكل job ولكل action، فإن تسرّب بقي صالحًا حتى تُدوّره. والأفضل OIDC: هوية GitHub تصدر توكنًا موقّعًا قصير العمر يقول إن هذا الـ job من هذا المستودع على هذا الفرع، وسحابتك تثق بهذا الموقّع وبالشروط المكتوبة فيها، فتعطيك اعتماديات تنتهي بانتهاء الـ job.</p>
<p>أما النسخة فليست للعملاء هنا: العملاء مجرد HTTP clients لا يهمّهم رقم النشرة. فالنسخة لنا، وعلامتها هي hash الكوميت مع build ID، تُختم في الـ artifact وفي tag الـ image، وتُعرض من endpoint فحص صحة الخدمة بعد النشر لتعرف أي كود يعمل الآن.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/devops--continuous-integration--pipeline.jpg" alt="لقطة من الفيديو تظهر مراحل الـ deployment pipeline مرتّبة من الأرخص إلى الأغلى: ترجمة واختبارات وحدة، ثم اختبارات تكامل مع قاعدة بيانات، ثم staging، ثم الإنتاج"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=_E8X5RIJfQ4&amp;t=800s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.github.com/en/actions">توثيق GitHub Actions</a></li>
</ul>
`,i={book:s,chapter:n,chapterTitle:a,slug:t,title:e,headings:p,html:l};export{s as book,n as chapter,a as chapterTitle,i as default,p as headings,l as html,t as slug,e as title};
