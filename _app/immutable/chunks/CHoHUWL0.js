const s="kinney",n="testing",a="مدخل إلى الاختبارات",t="snapshot-test-alternatives",e="بدائل اختبار اللقطات (Snapshot Test Alternatives)",l=[{depth:2,id:"testing-individual-pieces-of-output-اختبار-أجزاء-فردية-من-المخرجات",text:"Testing Individual Pieces of Output (اختبار أجزاء فردية من المخرجات)"},{depth:2,id:"testing-behavior-instead-of-output-اختبار-السلوك-بدلا-من-المخرجات",text:"Testing Behavior Instead of Output (اختبار السلوك بدلًا من المخرجات)"},{depth:2,id:"using-textual-assertions-not-snapshots-استخدام-تحققات-نصية-لا-اللقطات",text:"Using Textual Assertions, Not Snapshots (استخدام تحققات نصية، لا اللقطات)"},{depth:2,id:"custom-matchers-مطابقات-مخصصة",text:"Custom Matchers (مطابقات مخصصة)"},{depth:2,id:"whenif-snapshots-might-actually-help-متىإن-كانت-اللقطات-قد-تساعد-فعلا",text:"When/If Snapshots Might Actually Help (متى/إن كانت اللقطات قد تساعد فعلًا)"},{depth:2,id:"final-thoughts-أفكار-ختامية",text:"Final Thoughts (أفكار ختامية)"}],p=`<p>اختبارات اللقطات — أحببها أو اكرهها. تبدو <em>بالغة</em> الفائدة في البداية. «انظر، لقد نجحت للتو في جعل هذا الاختبار يمر بتحديث اللقطة!» لكن بعد شهر، حين تكون تلك اللقطة 1,200 سطر من JSON ولا تتذكر حتى ما تختبره؟ نعم، جميعنا مررنا بذلك. إذن، إذا أردت تجنب فخ تحوّل اختبارات اللقطات إلى كابوس صيانة، فماذا يمكنك أن تفعل بدلًا من ذلك؟ لنستكشف بعض البدائل الواقعية التي تبقي مجموعة اختباراتك مفيدة وقابلة للصيانة معًا.</p>
<h2 id="testing-individual-pieces-of-output-اختبار-أجزاء-فردية-من-المخرجات"><bdi>Testing Individual Pieces of Output </bdi>(اختبار أجزاء فردية من المخرجات)</h2>
<p>اللقطات مغرية للغاية لأنك ببساطة «تلتقط» مخرجات مكوّن دفعة واحدة. لكن في تسع حالات من عشر، من المحتمل ألا تكون مهتمًا بـ<em>كل</em> ما يخرج. ما يهمك <strong>حقًا</strong> هو تلك القطعة الصغيرة المحددة من المخرجات — صنف CSS أو وسم أو بعض النص.</p>
<p>لنفترض أن لديك مكوّن <code>Button</code>. بدلًا من أخذ لقطة للمكوّن بأكمله، لنركّز على الجزء الأساسي. على سبيل المثال، قد نريد التأكد من أن الزر يستخدم الصنف الصحيح ويعرض التسمية الصحيحة:</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> { render } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@testing-library/vue&#x27;</span>;
<span class="hljs-keyword">import</span> { describe, it, expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Button</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./Button.vue&#x27;</span>;

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;Button&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;renders with the right label and class&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-keyword">const</span> { getByRole } = <span class="hljs-title function_">render</span>(<span class="hljs-title class_">Button</span>, { <span class="hljs-attr">props</span>: { <span class="hljs-attr">label</span>: <span class="hljs-string">&#x27;Click Me&#x27;</span> } });

    <span class="hljs-keyword">const</span> button = <span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>);

    <span class="hljs-comment">// Instead of snapshotting the whole thing</span>
    <span class="hljs-title function_">expect</span>(button.<span class="hljs-property">textContent</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-string">&#x27;Click Me&#x27;</span>);
    <span class="hljs-title function_">expect</span>(button.<span class="hljs-property">classList</span>).<span class="hljs-title function_">toContain</span>(<span class="hljs-string">&#x27;btn-primary&#x27;</span>);
  });
});
</code></pre>
<p>بوم. أنت الآن تختبر بالضبط ما يهم… ولن تغرق في فروق لا نهائية عندما تتغير الحشوة (padding) على الزر.</p>
<h2 id="testing-behavior-instead-of-output-اختبار-السلوك-بدلا-من-المخرجات"><bdi>Testing Behavior Instead of Output </bdi>(اختبار السلوك بدلًا من المخرجات)</h2>
<p>تركّز اللقطات <em>بشدة</em> على «ماذا» (كيف تبدو المخرجات؟). لكن هل فكرت يومًا في «كيف»؟ أنت لا تكتب المكوّنات فقط لتبدو جميلة؛ ينبغي أن <em>تفعل</em> شيئًا، كما تعلم.</p>
<p>هنا يأتي دور اختبار السلوك. لنبقَ مع مثال <code>Button</code> ولنتخيل أن لديه معالج نقر. لا يهمنا كيف يبدو DOM بعد التصيير — يهمنا ما إذا كان ينشر حدث نقر عندما ينقر المستخدم عليه فعليًا.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> { render, fireEvent } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@testing-library/vue&#x27;</span>;
<span class="hljs-keyword">import</span> { describe, it, expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Button</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./Button.vue&#x27;</span>;

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;Button&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&#x27;emits an event when clicked&#x27;</span>, <span class="hljs-title function_">async</span> () =&gt; {
    <span class="hljs-keyword">const</span> { getByRole, emitted } = <span class="hljs-title function_">render</span>(<span class="hljs-title class_">Button</span>, {
      <span class="hljs-attr">props</span>: { <span class="hljs-attr">label</span>: <span class="hljs-string">&#x27;Click Me&#x27;</span> },
    });

    <span class="hljs-keyword">const</span> button = <span class="hljs-title function_">getByRole</span>(<span class="hljs-string">&#x27;button&#x27;</span>);

    <span class="hljs-keyword">await</span> fireEvent.<span class="hljs-title function_">click</span>(button);

    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">emitted</span>()).<span class="hljs-title function_">toHaveProperty</span>(<span class="hljs-string">&#x27;click&#x27;</span>);
  });
});
</code></pre>
<p>ها أنت ذا — تختبر السلوك، لا الترميز. إذا كان للزر الآن هوامش بكسل تتغير، أو بعض عنصر span غامض جديد متداخل، فلن تنزعج من فروق لا معنى لها.</p>
<h2 id="using-textual-assertions-not-snapshots-استخدام-تحققات-نصية-لا-اللقطات"><bdi>Using Textual Assertions, Not Snapshots </bdi>(استخدام تحققات نصية، لا اللقطات)</h2>
<p>للمكوّنات الأكبر التي تصيّر تخطيطات أكثر تعقيدًا، قد يكون التمثيل النصي أسهل في الفهم من مخرجات HTML الخام. التحققات النصية صديقتك عندما تركّز على المحتوى الموجّه للمستخدم.</p>
<p>لنفترض أننا نختبر مكوّن <code>UserProfile</code> يعرض اسم المستخدم ومسمّاه الوظيفي. بدلًا من أخذ لقطة للمكوّن بأكمله (وأن تموت موتًا بطيئًا مع كل تغيير تخطيط دقيق)، يمكنك اختبار أن المحتوى الصحيح يُصيّر:</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> { render } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@testing-library/vue&#x27;</span>;
<span class="hljs-keyword">import</span> { describe, it, expect } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;vitest&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">UserProfile</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./UserProfile.vue&#x27;</span>;

<span class="hljs-title function_">describe</span>(<span class="hljs-string">&#x27;UserProfile&#x27;</span>, <span class="hljs-function">() =&gt;</span> {
  <span class="hljs-title function_">it</span>(<span class="hljs-string">&quot;renders the user&#x27;s name and title&quot;</span>, <span class="hljs-function">() =&gt;</span> {
    <span class="hljs-keyword">const</span> { getByText } = <span class="hljs-title function_">render</span>(<span class="hljs-title class_">UserProfile</span>, {
      <span class="hljs-attr">props</span>: { <span class="hljs-attr">user</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Jane Doe&#x27;</span>, <span class="hljs-attr">title</span>: <span class="hljs-string">&#x27;Developer&#x27;</span> } },
    });

    <span class="hljs-comment">// Test user-facing text—super easy to follow and maintain</span>
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Jane Doe&#x27;</span>)).<span class="hljs-title function_">toBeTruthy</span>();
    <span class="hljs-title function_">expect</span>(<span class="hljs-title function_">getByText</span>(<span class="hljs-string">&#x27;Developer&#x27;</span>)).<span class="hljs-title function_">toBeTruthy</span>();
  });
});
</code></pre>
<p>في المرة القادمة التي يتغير فيها التخطيط، لا قلق من فروق ضخمة. أنت تتحقق من الشيء الوحيد الذي يهم المستخدمين فعلًا — ما <em>يرونه</em> و<em>يقرؤونه</em>.</p>
<h2 id="custom-matchers-مطابقات-مخصصة"><bdi>Custom Matchers </bdi>(مطابقات مخصصة)</h2>
<p>أحيانًا تتسلل لقطات JSON إلى الحفلة. إذا وجدت نفسك في ذلك السيناريو، ففكر في كتابة مطابقات مخصصة لجعل الاختبار أكثر صراحة. مع Vitest، يمكنك إنشاء مطابقات لتبسيط تلك التحققات المعقدة.</p>
<pre><code class="language-javascript">expect.<span class="hljs-title function_">extend</span>({
  <span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-params">received, argument</span>) {
    <span class="hljs-keyword">const</span> pass = received.<span class="hljs-property">textContent</span>.<span class="hljs-title function_">includes</span>(argument);
    <span class="hljs-keyword">if</span> (pass) {
      <span class="hljs-keyword">return</span> {
        <span class="hljs-attr">message</span>: <span class="hljs-function">() =&gt;</span> <span class="hljs-string">\`expected <span class="hljs-subst">\${received}</span> not to have text content <span class="hljs-subst">\${argument}</span>\`</span>,
        <span class="hljs-attr">pass</span>: <span class="hljs-literal">true</span>,
      };
    } <span class="hljs-keyword">else</span> {
      <span class="hljs-keyword">return</span> {
        <span class="hljs-attr">message</span>: <span class="hljs-function">() =&gt;</span> <span class="hljs-string">\`expected <span class="hljs-subst">\${received}</span> to have text content <span class="hljs-subst">\${argument}</span>\`</span>,
        <span class="hljs-attr">pass</span>: <span class="hljs-literal">false</span>,
      };
    }
  },
});

<span class="hljs-comment">// In your test</span>
<span class="hljs-title function_">expect</span>(button).<span class="hljs-title function_">toHaveTextContent</span>(<span class="hljs-string">&#x27;Click Me&#x27;</span>);
</code></pre>
<p>يساعد ذلك في إبقاء الأمور مقروءة — ويتجنب جحيم اللقطات.</p>
<h2 id="whenif-snapshots-might-actually-help-متىإن-كانت-اللقطات-قد-تساعد-فعلا"><bdi>When/If Snapshots Might Actually Help </bdi>(متى/إن كانت اللقطات قد تساعد فعلًا)</h2>
<p>لا أطلب منك حذف <strong>كل</strong> اللقطات من حياتك. ثمة أوقات تكون فيها مريحة جدًا — مثل تتبع كتلة ضخمة من كائنات التهيئة أو بيانات استجابة واجهة برمجة التطبيقات المُحاكاة حيث تحتاج الصورة الكاملة.</p>
<p>لكن الحيلة هي استخدامها <strong>باعتدال</strong>. ركّز اختباراتك على الأجزاء الحرجة من واجهتك وتفاعلاتك، واحفظ اللقطات للبيانات أو عندما تكون البنية <em>مهمة حقًا</em>.</p>
<h2 id="final-thoughts-أفكار-ختامية"><bdi>Final Thoughts </bdi>(أفكار ختامية)</h2>
<p>قد تبدو اللقطات جذابة لأنها تشبه شبكة أمان «اضبطها وانسها»، لكنها في كثير من الأحيان تتحول إلى كابوس «اضبطها وارجُ أن تنسى أن طلب السحب هذا حدث أصلًا». تمسّك بالبدائل: اختبر السلوك، واختبر مخرجات محددة، وإذا امتدت يدك إلى لقطة يومًا ما، فحاول اختبار الجزء الذي يهم حقًا فقط. ستشكر نفسك حين لا تغرق في فروق اللقطات في نشر ليلة الجمعة القادمة.</p>
`,c={book:s,chapter:n,chapterTitle:a,slug:t,title:e,headings:l,html:p};export{s as book,n as chapter,a as chapterTitle,c as default,l as headings,p as html,t as slug,e as title};
