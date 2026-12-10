const s="backend-first-principles",n="devops",a="ديف أوبس لمهندسي الخلفية",e="deployment-strategies",t="بلا توقّف ومع تراجع",p=[{depth:2,id:"delivery-then-deployment-التسليم-ثم-النشر",text:"Delivery, then deployment (التسليم ثم النشر)"},{depth:2,id:"recreate-و-rolling-update",text:"recreate و rolling update"},{depth:2,id:"blue-green-then-canary-أزرق-وأخضر-ثم-كناري",text:"Blue-green, then canary (أزرق وأخضر ثم كناري)"},{depth:2,id:"gitops",text:"GitOps"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],l=`<h2 id="delivery-then-deployment-التسليم-ثم-النشر"><bdi>Delivery, then deployment </bdi>(التسليم ثم النشر)</h2>
<p>مرحلتان تتكرّران في آخر خط الأنبوب. continuous delivery أن يبقى الكود في حالة قابلة للنشر دائمًا: كل كوميت يمرّ بالأنبوب كاملًا، وفي أي لحظة يضغط أحد زرًّا فينشر بلا قلق. و continuous deployment أن يضغط الأنبوب الزرّ بنفسه، فما ينجح في كل الفحوص يذهب إلى الإنتاج بلا إنسان. الأولى خاصية تقنية، والثانية قرار منتج: فريق قد يملك الأولى ويختار نشرة أسبوعية لأن عملاءه يريدون سجلّ تغييرات، أو لأن عندهم متطلبات امتثال. ولا يصحّ العكس: لا continuous deployment بلا continuous delivery.</p>
<h2 id="recreate-و-rolling-update">recreate و rolling update</h2>
<p>أبسط طريقة لتبديل النسخة recreate: أوقف القديم كله وشغّل الجديد كله. والفجوة بينهما توقّف، ولو ثوانٍ، ويراه المستخدم صفحة خطأ أو حالة فارغة. ولهذا صار الافتراضي في Kubernetes هو rolling update: تُستبدل نسخة واحدة في كل خطوة، ويُتحقّق من كل خطوة بفحص الجهوزية. وفي المثال ثلاث نسخ: ينشئ controller مجموعة جديدة للنسخة الجديدة، ويحرّك العدد بينهما بقيدين: maxSurge أي كم pod زائدًا عن العدد المطلوب يُسمح به أثناء التغيير، و maxUnavailable أي كم pod ناقصًا يُسمح به، وكلاهما 25% افتراضيًّا.</p>
<pre><code class="language-yaml"><span class="hljs-attr">apiVersion:</span> <span class="hljs-string">apps/v1</span>
<span class="hljs-attr">kind:</span> <span class="hljs-string">Deployment</span>
<span class="hljs-attr">metadata:</span>
  <span class="hljs-attr">name:</span> <span class="hljs-string">api</span>
<span class="hljs-attr">spec:</span>
  <span class="hljs-attr">replicas:</span> <span class="hljs-number">3</span>
  <span class="hljs-attr">strategy:</span>
    <span class="hljs-attr">type:</span> <span class="hljs-string">RollingUpdate</span>
    <span class="hljs-attr">rollingUpdate:</span>
      <span class="hljs-attr">maxSurge:</span> <span class="hljs-number">1</span>
      <span class="hljs-attr">maxUnavailable:</span> <span class="hljs-number">0</span>
  <span class="hljs-attr">template:</span>
    <span class="hljs-attr">spec:</span>
      <span class="hljs-attr">containers:</span>
        <span class="hljs-bullet">-</span> <span class="hljs-attr">name:</span> <span class="hljs-string">api</span>
          <span class="hljs-attr">image:</span> <span class="hljs-string">ghcr.io/acme/api:1a2b3c4</span>
          <span class="hljs-attr">readinessProbe:</span>
            <span class="hljs-attr">httpGet:</span> { <span class="hljs-attr">path:</span> <span class="hljs-string">/health</span>, <span class="hljs-attr">port:</span> <span class="hljs-number">8080</span> }
</code></pre>
<p>وأمانان هنا: النسخة الجديدة لا تستقبل حركة حتى تعلن جهوزيتها، فالصورة المعطوبة لا تُسقط الخدمة بل تؤخّر النشر فقط؛ ومجموعة النسخة القديمة تبقى بصفر نسخ ولا تُحذف، فالتراجع جاهز في لحظة. والثمن أن النسختين تعملان معًا دقائق، فأي طلب قد يقع على هذه أو تلك، وهذا مقبول فقط حين يكون مقبولًا.</p>
<h2 id="blue-green-then-canary-أزرق-وأخضر-ثم-كناري"><bdi>Blue-green, then canary </bdi>(أزرق وأخضر ثم كناري)</h2>
<p>blue-green يضمن الأمرين: بلا توقّف وبنسخة واحدة فقط. تُشغّل بيئتين كاملتين، الزرقاء تخدم كل الحركة والخضراء تُنشر عليها الجديدة بلا حركة، تُختبر الخضراء ثم يُحوَّل الموجّه، فتصير الخضراء هي الحيّة وتبقى الزرقاء تحمل النسخة السابقة، فإن ظهر خطأ بعد دقائق يُعاد التحويل فورًا. والثمن ضعف البنية التحتية ما دام الاثنان يعملان.</p>
<p>والـ canary يشبه اختبار A/B: انشر الجديدة على pod واحد من عشرة، ووجّه إليه 10% من الحركة، وراقب معدّل الأخطاء والكمون مقارنة بالقديمة، فإن كانت الأرقام طبيعية وسّع إلى 20% ثم 50% ثم 100%، وإن ساءت أعد التوجيه. و progressive delivery أتمتة ذلك: controller يوسّع الجدول ويقارن الأرقام برمجيًّا ويرجع عند الفشل.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/devops--deployment-strategies--delivery-vs-deployment.jpg" alt="لقطة من الفيديو تظهر الفرق بين المرحلتين: continuous delivery تعني أن كل كوميت يمرّ بكل الفحوص وأن إنسانًا يضغط الزرّ، و continuous deployment تعني أن الـ pipeline نفسه يضغطه؛ فالتحقق تقني والقرار قرار منتج"></p>
<h2 id="gitops">GitOps</h2>
<p>استراتيجية ثانية يستعملها كثير من الفرق الكبيرة، وهي أقرب إلى ممارسة منها إلى أداة. الحالة المرجوّة للنظام كله تُكتب في ملفات declarative، وتلك الملفات تعيش في Git فيُؤرشَف كل تغيير ويُراجَع ويُرجَع عنه. وعامل داخل المجموعة يسحب الملفات ويحدّث المجموعة، فإن غُيّر شيء في البنية التحتية بلا تغيير في الملفات أعاد العامل الحالة، فالملف هو المصدر الوحيد للحقيقة.</p>
<p>وميزته أن كل نشر يصير طلب دمج يغيّر بصمة الصورة، وأن الأنبوب لا يحمل أي اعتماديات للمجموعة لأنه لا يلمسها أصلًا: يدفع الصورة ويفتح طلب الدمج فقط. وأشهر أدواته ArgoCD وFlux، وهما controllers في هذا السياق.</p>
<p>وبين هذا وذاك بيئات: تطوير واختبار وإنتاج، كلها الصورة نفسها بإعدادات مختلفة. ومن المصطلحات هنا preview environment، وهي بيئة مؤقّتة تُنشأ لكل طلب دمج ليُجرَّب التغيير حيًّا لا بالقراءة، وتُدمَّر عند الدمج أو الإغلاق؛ و promotion، أي نقل الـ artifact نفسه من بيئة إلى التالية، وغالبًا خلف بوّابة موافقة بشرية.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=_E8X5RIJfQ4&amp;t=4100s">الفيديو على يوتيوب</a></li>
<li><a href="https://docs.github.com/en/actions">توثيق GitHub Actions</a></li>
</ul>
`,r={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:p,html:l};export{s as book,n as chapter,a as chapterTitle,r as default,p as headings,l as html,e as slug,t as title};
