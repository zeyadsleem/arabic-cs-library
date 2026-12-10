const s="kinney",a="storybook",n="بناء أنظمة التصميم في Storybook",t="adding-variants",l="إضافة متغيّرات إلى قصة",p=[{depth:2,id:"using-a-prop-to-set-the-variant-استخدام-خاصية-لتعيين-المتغير",text:"Using a prop to set the variant (استخدام خاصية لتعيين المتغيّر)"},{depth:2,id:"using-boolean-props-استخدام-الخصائص-المنطقية",text:"Using boolean props (استخدام الخصائص المنطقية)"},{depth:2,id:"implementing-a-variant-prop-تنفيذ-خاصية-متغير",text:"Implementing a variant prop (تنفيذ خاصية متغيّر)"},{depth:3,id:"designing-the-button-تصميم-الزر",text:"Designing the button (تصميم الزر)"},{depth:3,id:"designing-our-variants-تصميم-متغيراتنا",text:"Designing our variants (تصميم متغيّراتنا)"},{depth:3,id:"using-clsx-to-compose-class-names-استخدام-clsx-لتركيب-أسماء-الأصناف",text:"Using clsx to compose class names (استخدام clsx لتركيب أسماء الأصناف)"}],e=`<p>لنصبح فلسفيين قليلًا. هناك <em>الكثير</em> من أنواع الأزرار في العالم. ولمقاصدنا، سنسمّي هذه <strong>variants (المتغيّرات)</strong>. ومن أكثر <strong>variants (المتغيّرات)</strong> شيوعًا التي نراها في الميدان فكرة وجود أزرار أساسية وأزرار ثانوية. ومن الأمثلة الإضافية الأزرار المدمِّرة والأزرار المعطّلة، وما إلى ذلك.</p>
<h2 id="using-a-prop-to-set-the-variant-استخدام-خاصية-لتعيين-المتغير"><bdi>Using a prop to set the variant </bdi>(استخدام خاصية لتعيين المتغيّر)</h2>
<p>إذا راجعنا مجموعة مختارة من تطبيقات أنظمة التصميم القائمة، سنرى أن الطريقة الأكثر شيوعًا بفارق كبير للسماح لمستهلكي مكتبة مكوّناتك بتعيين <strong>variant (المتغيّر)</strong> هي توفير خاصية (prop). أما ما تختار أن تسمّي به تلك الخاصية بالضبط وما القيم التي تقبلها فمتروك لك. وكما سترى، فإن <code>variant</code> خيار شائع إلى حد كبير، لكن <code>appearance</code> و<code>kind</code> تُستخدمان أيضًا.</p>
<ul>
<li><a href="https://react.fluentui.dev/?path=/docs/components-button-button--default">نظام Fluent التصميمي من Microsoft</a> يستخدم خاصية <code>appearance</code> تكون إحدى الـ variants التالية: <code>primary</code>، و<code>secondary</code>، و<code>subtle</code>، و<code>outline</code>، و<code>transparent</code>.</li>
<li><a href="https://atlassian.design/components/button/examples#appearance">نظام التصميم من Atlassian</a> يستخدم أيضًا خاصية <code>appearance</code> التي يمكن أن تكون <code>primary</code> أو <code>subtle</code> أو <code>link</code> أو <code>subtle-link</code> أو <code>warning</code> أو <code>danger</code>.</li>
<li><a href="https://react.carbondesignsystem.com/?path=/story/components-button--default">نظام Carbon التصميمي من IBM</a> يستخدم خاصية <code>kind</code> التي يمكن تعيينها إلى <code>primary</code> أو <code>secondary</code> أو <code>danger</code> أو <code>ghost</code> أو <code>tertiary</code> أو <code>danger--primary</code> أو <code>danger--ghost</code> أو <code>danger--tertiary</code>.</li>
<li><a href="https://primer.style/components/button/react/alpha">نظام Primer التصميمي من GitHub</a> يستخدم خاصية <code>variant</code> التي يمكن أن تكون <code>default</code> أو <code>primary</code> أو <code>danger</code> أو <code>invisible</code>.</li>
<li><a href="https://paste.twilio.design/components/button">نظام Paste التصميمي من Twilio</a> يستخدم خاصية <code>variant</code> أيضًا مع الـ variants التالية: <code>primary</code>، و<code>primary_icon</code>، و<code>secondary</code>، و<code>secondary_icon</code>، و<code>destructive</code>، و<code>destructive_icon</code>، و<code>destructive_link</code>، و<code>destructive_secondary</code>، و<code>link</code>، و<code>inverse_link</code>، و<code>inverse</code>.</li>
<li><a href="https://polaris.shopify.com/components/actions/button">نظام Polaris التصميمي من Shopify</a> يستخدم خاصية <code>variant</code> تتكوّن من <code>plain</code>، و<code>primary</code>، و<code>secondary</code>، و<code>tertiary</code>، و<code>monochromePlain</code>.</li>
<li><a href="https://design.gitlab.com/components/button/code">نظام Pajamas التصميمي من GitLab</a> يستخدم أيضًا خاصية <code>variant</code> تكون إحدى ما يلي: <code>default</code>، و<code>confirm</code>، و<code>info</code>، و<code>success</code>، و<code>danger</code>، و<code>dashed</code>، و<code>link</code>، و<code>reset</code>.</li>
<li><a href="https://react-spectrum.adobe.com/react-spectrum/Button.html">نظام Spectrum التصميمي من Adobe</a> يستخدم أيضًا خاصية <code>variant</code> التي يمكن أن تكون <code>primary</code> أو <code>secondary</code> أو <code>negative</code>. وفي نظامهم، <code>negative</code> مشابه لـ <code>destructive</code> أو <code>danger</code> في بعض الأنظمة الأخرى. ولديهم <em>أيضًا</em> نمطان: <code>fill</code> و<code>outline</code>، وهما أقرب إلى <code>primary</code> و<code>secondary</code> في الأنظمة الأخرى.</li>
</ul>
<p>والنتيجة النهائية شيء يشبه هذا:</p>
<pre><code class="language-typescript">&lt;<span class="hljs-title class_">Button</span> variant=<span class="hljs-string">&quot;primary&quot;</span>&gt;<span class="hljs-title class_">Button</span>&lt;/<span class="hljs-title class_">Button</span>&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Button</span> <span class="hljs-attr">kind</span>=<span class="hljs-string">&quot;primary&quot;</span>&gt;</span>Button<span class="hljs-tag">&lt;/<span class="hljs-name">Button</span>&gt;</span></span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Button</span> <span class="hljs-attr">appearance</span>=<span class="hljs-string">&quot;primary&quot;</span>&gt;</span>Button<span class="hljs-tag">&lt;/<span class="hljs-name">Button</span>&gt;</span></span>
</code></pre>
<h2 id="using-boolean-props-استخدام-الخصائص-المنطقية"><bdi>Using boolean props </bdi>(استخدام الخصائص المنطقية)</h2>
<p><a href="https://firefoxux.github.io/firefox-desktop-components/?path=/story/ui-widgets-button--regular-button">نظام Acorn التصميمي من Mozilla</a> يستخدم خاصية <code>primary</code> وخاصية <code>disabled</code>، وكلٌّ منهما قيمة منطقية. وسيبدو هذا الأسلوب شيئًا كهذا:</p>
<pre><code class="language-typescript">&lt;<span class="hljs-title class_">Button</span> primary&gt;<span class="hljs-title class_">Button</span>&lt;/<span class="hljs-title class_">Button</span>&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Button</span> <span class="hljs-attr">secondary</span>&gt;</span>Button<span class="hljs-tag">&lt;/<span class="hljs-name">Button</span>&gt;</span></span>
</code></pre>
<p>هذه الصيغة جميلة فعلًا، لكنك تخاطر بأن ينتهي بك الأمر إلى شخص يمرّر مجموعة variants متعارضة.</p>
<pre><code class="language-typescript">&lt;<span class="hljs-title class_">Button</span> primary secondary&gt;
  <span class="hljs-title class_">Button</span>
&lt;/<span class="hljs-title class_">Button</span>&gt;
</code></pre>
<p>نستطيع <em>أن</em> نحتمي من هذا السلوك بأمان الأنواع وفحوص زمن التشغيل معًا، لكنه بالتأكيد أكثر تعقيدًا. وبما أن الأسلوب الأول أكثر شيوعًا، فلننظر في تنفيذه أولًا.</p>
<h2 id="implementing-a-variant-prop-تنفيذ-خاصية-متغير"><bdi>Implementing a variant prop </bdi>(تنفيذ خاصية متغيّر)</h2>
<p>لنستخدم <code>variant</code> كخاصيتنا، فهذا يبدو أسلوبًا مجرَّبًا وموثوقًا، وربما الأكثر شيوعًا استنادًا إلى بحثي العابر جدًا أعلاه. وكبداية، ستكون لدينا الـ variants التالية:</p>
<ul>
<li><code>primary</code></li>
<li><code>secondary</code></li>
<li><code>destructive</code></li>
</ul>
<p>سنبدأ بمكوّن الزر البسيط جدًا من <a href="https://stevekinney.com/courses/storybook/writing-stories">الفصل السابق</a>.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">ComponentProps</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react&#x27;</span>;

<span class="hljs-keyword">type</span> <span class="hljs-title class_">ButtonProps</span> = <span class="hljs-title class_">ComponentProps</span>&lt;<span class="hljs-string">&#x27;button&#x27;</span>&gt;;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params"><span class="hljs-attr">props</span>: <span class="hljs-title class_">ButtonProps</span></span>) =&gt; {
  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> {<span class="hljs-attr">...props</span>} /&gt;</span></span>;
};
</code></pre>
<p>أولًا، سنضيف خاصيتنا الجديدة وقيمها المقبولة إلى النوع <code>ButtonProps</code>.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">type</span> <span class="hljs-title class_">ButtonProps</span> = <span class="hljs-title class_">ComponentProps</span>&lt;<span class="hljs-string">&#x27;button&#x27;</span>&gt; &amp; {
  <span class="hljs-attr">variant</span>?: <span class="hljs-string">&#x27;primary&#x27;</span> | <span class="hljs-string">&#x27;secondary&#x27;</span> | <span class="hljs-string">&#x27;destructive&#x27;</span>;
};
</code></pre>
<h3 id="designing-the-button-تصميم-الزر"><bdi>Designing the button </bdi>(تصميم الزر)</h3>
<blockquote>
<p><strong>كلمة مختصرة عن التصميم</strong></p>
<p>سنبدأ الآن باستخدام CSS العادي ووحدات CSS. ولاحقًا، سنستخدم <a href="https://tailwindcss.com/">Tailwind</a> في محاولة لتسهيل حياتنا والتركيز على تفاصيل Storybook نفسها بدلًا من CSS. لكن لك أن تستخدم أي أدوات تصميم تُسعدك أكثر. وليس لـ Storybook حصان في هذا السباق.</p>
</blockquote>
<p>لنبدأ بتصميم الزر. لم ننفّذ أي من هذه الـ variants بعد، لذا سنعمل على تصميم الزر الأساسي أولًا ثم نمضي من هناك. وفي <code>button.module.css</code>، لدي الأنماط التالية في انتظارك.</p>
<pre><code class="language-css"><span class="hljs-selector-class">.button</span> {
  <span class="hljs-attribute">align-items</span>: center;
  <span class="hljs-attribute">background-color</span>: <span class="hljs-number">#4f46e5</span>;
  <span class="hljs-attribute">border-color</span>: transparent;
  <span class="hljs-attribute">border-radius</span>: <span class="hljs-number">0.25rem</span>;
  <span class="hljs-attribute">border-width</span>: <span class="hljs-number">1px</span>;
  <span class="hljs-attribute">box-shadow</span>: <span class="hljs-number">0</span> <span class="hljs-number">1px</span> <span class="hljs-number">2px</span> <span class="hljs-number">0</span> <span class="hljs-built_in">rgba</span>(<span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0.05</span>);
  <span class="hljs-attribute">color</span>: white;
  <span class="hljs-attribute">cursor</span>: pointer;
  <span class="hljs-attribute">display</span>: inline-flex;
  <span class="hljs-attribute">font-weight</span>: <span class="hljs-number">600</span>;
  <span class="hljs-attribute">gap</span>: <span class="hljs-number">0.375rem</span>;
  <span class="hljs-attribute">padding</span>: <span class="hljs-number">0.375rem</span> <span class="hljs-number">0.75rem</span>;
  <span class="hljs-attribute">transition</span>: background-color <span class="hljs-number">0.2s</span>;
}

<span class="hljs-comment">/* Focus visible styles */</span>
<span class="hljs-selector-class">.button</span><span class="hljs-selector-pseudo">:focus-visible</span> {
  <span class="hljs-attribute">outline</span>: <span class="hljs-number">2px</span> solid;
  <span class="hljs-attribute">outline-offset</span>: <span class="hljs-number">2px</span>;
}

<span class="hljs-comment">/* Disabled styles */</span>
<span class="hljs-selector-class">.button</span><span class="hljs-selector-pseudo">:disabled</span> {
  <span class="hljs-attribute">opacity</span>: <span class="hljs-number">0.5</span>;
  <span class="hljs-attribute">cursor</span>: not-allowed;
}

<span class="hljs-selector-class">.button</span><span class="hljs-selector-pseudo">:hover</span> {
  <span class="hljs-attribute">background-color</span>: <span class="hljs-number">#4338ca</span>;
}

<span class="hljs-selector-class">.button</span><span class="hljs-selector-pseudo">:active</span> {
  <span class="hljs-attribute">background-color</span>: <span class="hljs-number">#3730a3</span>;
}

<span class="hljs-comment">/* Variant: secondary */</span>
<span class="hljs-selector-class">.secondary</span> {
  <span class="hljs-attribute">background-color</span>: white;
  <span class="hljs-attribute">color</span>: <span class="hljs-number">#1f2937</span>;
  <span class="hljs-attribute">border-color</span>: <span class="hljs-number">#94a3b8</span>;
}

<span class="hljs-selector-class">.secondary</span><span class="hljs-selector-pseudo">:hover</span> {
  <span class="hljs-attribute">background-color</span>: <span class="hljs-number">#f1f5f9</span>;
}

<span class="hljs-selector-class">.secondary</span><span class="hljs-selector-pseudo">:active</span> {
  <span class="hljs-attribute">background-color</span>: <span class="hljs-number">#e2e8f0</span>;
}

<span class="hljs-comment">/* Variant: destructive */</span>
<span class="hljs-selector-class">.destructive</span> {
  <span class="hljs-attribute">background-color</span>: <span class="hljs-number">#dc2626</span>;
  <span class="hljs-attribute">color</span>: white;
  <span class="hljs-attribute">border-color</span>: transparent;
}

<span class="hljs-selector-class">.destructive</span><span class="hljs-selector-pseudo">:hover</span> {
  <span class="hljs-attribute">background-color</span>: <span class="hljs-number">#b91c1c</span>;
}

<span class="hljs-selector-class">.destructive</span><span class="hljs-selector-pseudo">:active</span> {
  <span class="hljs-attribute">background-color</span>: <span class="hljs-number">#991b1b</span>;
}

<span class="hljs-comment">/* Variant: ghost */</span>
<span class="hljs-selector-class">.ghost</span> {
  <span class="hljs-attribute">background-color</span>: transparent;
  <span class="hljs-attribute">color</span>: <span class="hljs-number">#4f46e5</span>;
  <span class="hljs-attribute">border-color</span>: transparent;
  <span class="hljs-attribute">box-shadow</span>: none;
}

<span class="hljs-selector-class">.ghost</span><span class="hljs-selector-pseudo">:hover</span> {
  <span class="hljs-attribute">background-color</span>: <span class="hljs-number">#f1f5f9</span>;
}

<span class="hljs-selector-class">.ghost</span><span class="hljs-selector-pseudo">:active</span> {
  <span class="hljs-attribute">background-color</span>: <span class="hljs-number">#e2e8f0</span>;
}
</code></pre>
<p>سنضيف النمط إلى مكوّننا ثم نستمتع بثمار عملنا.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> styles <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./button.module.css&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params"><span class="hljs-attr">props</span>: <span class="hljs-title class_">ButtonProps</span></span>) =&gt; {
  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">className</span>=<span class="hljs-string">{styles.button}</span> {<span class="hljs-attr">...props</span>} /&gt;</span></span>;
};
</code></pre>
<p>صار زرنا الآن أجمل قليلًا.</p>
<p><img src="/arabic-cs-library/images/kinney/9539156f5cfd5695.webp" alt="إضافة variants إلى مكوّن الزر"></p>
<p>حتى الآن، أجرينا التغييرات التالية على شيفرتنا.</p>
<pre><code class="language-diff"><span class="hljs-comment">diff --git a/src/components/button/button.tsx b/src/components/button/button.tsx</span>
<span class="hljs-comment">index 578f1d2..a6632c5 100644</span>
<span class="hljs-comment">--- a/src/components/button/button.tsx</span>
<span class="hljs-comment">+++ b/src/components/button/button.tsx</span>
<span class="hljs-meta">@@ -1,9 +1,11 @@</span>
 import { ComponentProps } from &#x27;react&#x27;;

<span class="hljs-addition">+import styles from &#x27;./button.module.css&#x27;;</span>
<span class="hljs-addition">+</span>
 type ButtonProps = ComponentProps&lt;&#x27;button&#x27;&gt; &amp; {
   variant?: &#x27;primary&#x27; | &#x27;secondary&#x27; | &#x27;destructive&#x27;;
 };

 export const Button = (props: ButtonProps) =&gt; {
<span class="hljs-deletion">-  return &lt;button {…props} /&gt;;</span>
<span class="hljs-addition">+  return &lt;button className={styles.button} {…props} /&gt;;</span>
 };
</code></pre>
<h3 id="designing-our-variants-تصميم-متغيراتنا"><bdi>Designing our variants </bdi>(تصميم متغيّراتنا)</h3>
<p>لقد وفّرت بالفعل بعض الأصناف لمتغيّراتنا، لكننا نحتاج إلى إضافتها ديناميكيًا إلى مكوّننا. وإحدى الطرق البسيطة—والمُمِلّة—لفعل ذلك هي إلحاقها بسلسلة <code>className</code> فحسب. وقد يبدو هذا شيئًا كهذا:</p>
<pre><code class="language-typescript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params">{ variant = <span class="hljs-string">&#x27;primary&#x27;</span>, ...props }: <span class="hljs-title class_">ButtonProps</span></span>) =&gt; {
  <span class="hljs-keyword">let</span> className = styles.<span class="hljs-property">button</span>;
  <span class="hljs-keyword">if</span> (variant === <span class="hljs-string">&#x27;secondary&#x27;</span>) className += <span class="hljs-string">\` <span class="hljs-subst">\${styles.secondary}</span>\`</span>;
  <span class="hljs-keyword">if</span> (variant === <span class="hljs-string">&#x27;destructive&#x27;</span>) className += <span class="hljs-string">\` <span class="hljs-subst">\${styles.destructive}</span>\`</span>;

  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">className</span>=<span class="hljs-string">{className}</span> {<span class="hljs-attr">...props</span>} /&gt;</span></span>;
};
</code></pre>
<h4><bdi>Adding stories for our variants </bdi>(إضافة قصص لمتغيّراتنا)</h4>
<p>إذا أردنا أن نرى كلًّا من هذه الـ variants بسهولة في Storybook، فسنحتاج إلى إضافة قصص إضافية لكل variant.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">Primary</span>: <span class="hljs-title class_">Story</span> = {
  <span class="hljs-attr">args</span>: {
    <span class="hljs-attr">children</span>: <span class="hljs-string">&#x27;Button&#x27;</span>,
    <span class="hljs-attr">variant</span>: <span class="hljs-string">&#x27;primary&#x27;</span>,
  },
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">Secondary</span>: <span class="hljs-title class_">Story</span> = {
  <span class="hljs-attr">args</span>: {
    <span class="hljs-attr">children</span>: <span class="hljs-string">&#x27;Button&#x27;</span>,
    <span class="hljs-attr">variant</span>: <span class="hljs-string">&#x27;secondary&#x27;</span>,
  },
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">Destructive</span>: <span class="hljs-title class_">Story</span> = {
  <span class="hljs-attr">args</span>: {
    <span class="hljs-attr">children</span>: <span class="hljs-string">&#x27;Button&#x27;</span>,
    <span class="hljs-attr">variant</span>: <span class="hljs-string">&#x27;destructive&#x27;</span>,
  },
};
</code></pre>
<p>سنرى الآن كل variant في Storybook لدينا، إضافة إلى أداة تحكم إضافية للتبديل بين الـ variants.</p>
<p><img src="/arabic-cs-library/images/kinney/7d48f6d7198d8b75.webp" alt="زر أساسي مع الـ variants"></p>
<h3 id="using-clsx-to-compose-class-names-استخدام-clsx-لتركيب-أسماء-الأصناف"><bdi>Using <code>clsx</code> to compose class names </bdi>(استخدام <code>clsx</code> لتركيب أسماء الأصناف)</h3>
<blockquote>
<p><strong>تثبيت <code>clsx</code></strong></p>
<p>قد تحتاج إلى تثبيت <code>clsx</code> كاعتماد باستخدام <code>npm install clsx</code>. وإذا كنت تتابع مع المستودع المثال، فقد أدرجته بالفعل في <code>package.json</code>.</p>
</blockquote>
<p>في مثالنا البسيط جدًا، نجح إلحاق السلسلة لتركيب قائمة الأصناف التي نريد تطبيقها على زرنا، لكنه سيصبح مُمِلًّا مع نمو تعقيد زرنا. ويمكننا استخدام <a href="https://www.npmjs.com/package/clsx"><code>clsx</code></a>، وهي أداة مفيدة لتطبيق الأصناف ديناميكيًا، لجعل حياتنا المستقبلية أسهل قليلًا.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">ComponentProps</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react&#x27;</span>;
<span class="hljs-keyword">import</span> clsx <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;clsx&#x27;</span>;

<span class="hljs-keyword">import</span> styles <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./button.module.css&#x27;</span>;

<span class="hljs-keyword">type</span> <span class="hljs-title class_">ButtonProps</span> = <span class="hljs-title class_">ComponentProps</span>&lt;<span class="hljs-string">&#x27;button&#x27;</span>&gt; &amp; {
  <span class="hljs-attr">variant</span>?: <span class="hljs-string">&#x27;primary&#x27;</span> | <span class="hljs-string">&#x27;secondary&#x27;</span> | <span class="hljs-string">&#x27;destructive&#x27;</span>;
};

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params">{ variant = <span class="hljs-string">&#x27;primary&#x27;</span>, ...props }: <span class="hljs-title class_">ButtonProps</span></span>) =&gt; {
  <span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span>
      <span class="hljs-attr">className</span>=<span class="hljs-string">{clsx(</span>
        <span class="hljs-attr">styles.button</span>,
        <span class="hljs-attr">variant</span> === <span class="hljs-string">&#x27;secondary&#x27;</span> &amp;&amp; <span class="hljs-attr">styles.secondary</span>,
        <span class="hljs-attr">variant</span> === <span class="hljs-string">&#x27;destructive&#x27;</span> &amp;&amp; <span class="hljs-attr">styles.destructive</span>,
      )}
      {<span class="hljs-attr">...props</span>}
    /&gt;</span></span>
  );
};
</code></pre>
<p>يدعم <code>clsx</code> أيضًا صيغة الكائن التي يمكنك استخدامها إن فضّلت.</p>
<pre><code class="language-typescript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">Button</span> = (<span class="hljs-params">{ variant = <span class="hljs-string">&#x27;primary&#x27;</span>, ...props }: <span class="hljs-title class_">ButtonProps</span></span>) =&gt; {
  <span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span>
      <span class="hljs-attr">className</span>=<span class="hljs-string">{clsx(styles.button,</span> {
        [<span class="hljs-attr">styles.secondary</span>]<span class="hljs-attr">:</span> <span class="hljs-attr">variant</span> === <span class="hljs-string">&#x27;secondary&#x27;</span>,
        [<span class="hljs-attr">styles.destructive</span>]<span class="hljs-attr">:</span> <span class="hljs-attr">variant</span> === <span class="hljs-string">&#x27;destructive&#x27;</span>,
      })}
      {<span class="hljs-attr">...props</span>}
    /&gt;</span></span>
  );
};
</code></pre>
<p><code>clsx</code> مفيد بعض الشيء في هذا المثال، لكنه يصبح <em>أكثر</em> فائدة بكثير عندما يكون لدينا منطق أكثر تعقيدًا ولو قليلًا.</p>
<p>وبعد أن صارت متغيّراتنا الأولية في مكانها، لنعبث قليلًا بـ <a href="https://stevekinney.com/courses/storybook/controls">أدوات التحكم</a>.</p>
`,c={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,e as html,t as slug,l as title};
