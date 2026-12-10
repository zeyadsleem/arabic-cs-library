const s="patterns-dev",a="react",n="أنماط React وNext.js",l="hoc-pattern",t="نمط المكوّن من رتبة عليا (HOC)",p=[{depth:2,id:"مشهد-يحفز-الحاجة-إلى-هذا-النمط",text:"مشهد يحفّز الحاجة إلى هذا النمط"}],c=`<h2 id="مشهد-يحفز-الحاجة-إلى-هذا-النمط">مشهد يحفّز الحاجة إلى هذا النمط</h2>
<p>لديك قاعدة شيفرة React واسعة النطاق. تحتاج كل شاشة إلى إطلاق حدث تحليلي عند التركيب (mount)، لكن فقط عندما يكون المستخدم الحالي قد وافق على التتبّع. رشّ هذا المنطق في كل مكوّن صفحة سيكون مكررًا وسهل النسيان وكارثةً حين تتحدّث حزمة التحليلات.</p>
<p>نمط المكوّن من رتبة عليا (Higher-Order Component، HOC) هو أحد أقدم الحلول في React لمعالجة هذه المشكلات العابرة للطبقات. المكوّن من رتبة عليا مجرد دالة: يقبل مكوّنًا ويعيد مكوّنًا جديدًا يلفّ المكوّن الأصلي بسلوك إضافي. فكّر فيه كأنّه مزخرف (decorator) للمكوّنات.</p>
<pre><code class="language-javascript"><span class="hljs-comment">// The shape of every HOC</span>
type <span class="hljs-variable constant_">HOC</span>&lt;P&gt; = <span class="hljs-function">(<span class="hljs-params">Wrapped: React.ComponentType&lt;P&gt;</span>) =&gt;</span> <span class="hljs-title class_">React</span>.<span class="hljs-property">ComponentType</span>&lt;P&gt;;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لا يحتاج المكوّن الملفوف إلى معرفة أي شيء عن السلوك الذي يضيفه HOC. هذا الفصل هو جوهر الأمر كله: يركّز مكوّن \`</span><span class="hljs-title class_">Page</span><span class="hljs-string">\` على العرض، ويتولى \`</span><span class="hljs-title function_">withAnalytics</span>(<span class="hljs-title class_">Page</span>)<span class="hljs-string">\` التتبّع بهدوء.

&gt; **تنبيه:** في قاعدة شيفرة جديدة تمامًا، ستستخدم عادةً خطافًا مخصصًا (custom hook) قبل HOC. لا يزال هذا النمط حاضرًا في شيفرة الإنتاج طويلة العمر (\`</span>withAuth<span class="hljs-string">\` و\`</span>withTranslation<span class="hljs-string">\` و\`</span>withRouter<span class="hljs-string">\` و\`</span>connect<span class="hljs-string">\` من React Redux)، ولذلك يستحق الفهم العميق حتى لو كتبت القليل منه بنفسك. سنغطي البدائل الحديثة في نهاية هذه المقالة.

## بناء أول HOC الخاص بك

لننفّذ \`</span>withAnalytics<span class="hljs-string">\`. ينبغي له أن:

- يُطلق حدث \`</span>page_view<span class="hljs-string">\` عند تركيب المكوّن الملفوف للمرة الأولى.
- يقبل \`</span>eventName<span class="hljs-string">\` حتى يمكن إعادة استخدام HOC نفسه لأي شاشة.
- يمرّر كل خاصية إلى المكوّن الملفوف دون تغيير.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { useEffect } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">import</span> { track } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./analytics&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> withAnalytics&lt;P <span class="hljs-keyword">extends</span> object&gt;(
<span class="hljs-title class_">Wrapped</span>: <span class="hljs-title class_">React</span>.<span class="hljs-property">ComponentType</span>&lt;P&gt;,
<span class="hljs-attr">eventName</span>: string,
) {
<span class="hljs-keyword">function</span> <span class="hljs-title function_">WithAnalytics</span>(<span class="hljs-params">props: P</span>) {
<span class="hljs-title function_">useEffect</span>(<span class="hljs-function">() =&gt;</span> {
<span class="hljs-title function_">track</span>(eventName, { <span class="hljs-attr">path</span>: <span class="hljs-variable language_">window</span>.<span class="hljs-property">location</span>.<span class="hljs-property">pathname</span> });
}, []);
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Wrapped</span> {<span class="hljs-attr">...props</span>} /&gt;</span></span>;
}
<span class="hljs-comment">// Helpful in React DevTools</span>
<span class="hljs-title class_">WithAnalytics</span>.<span class="hljs-property">displayName</span> = <span class="hljs-string">\`withAnalytics(<span class="hljs-subst">\${
Wrapped.displayName ?? Wrapped.name ?? <span class="hljs-string">&quot;Component&quot;</span>
}</span>)\`</span>;
<span class="hljs-keyword">return</span> <span class="hljs-title class_">WithAnalytics</span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

الاستخدام عبارة عن سطر واحد عند التصدير:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">function</span> <span class="hljs-title function_">CheckoutPage</span>(<span class="hljs-params">props: CheckoutPageProps</span>) {
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span>{/* ...checkout UI... */}<span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span>;
}
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">withAnalytics</span>(<span class="hljs-title class_">CheckoutPage</span>, <span class="hljs-string">&quot;checkout_viewed&quot;</span>);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

هناك بعض التفاصيل التي يوضحها المثال أعلاه وستنسخها في كل HOC تكتبه تقريبًا:

- **التعميمات (generics) على الخصائص.** يقيّد \`</span>P <span class="hljs-keyword">extends</span> object<span class="hljs-string">\` أنواع المكوّن الملفوف. يحصل مستهلكو \`</span><span class="hljs-title function_">withAnalytics</span>(<span class="hljs-title class_">CheckoutPage</span>, ...)<span class="hljs-string">\` على IntelliSense كامل لـ\`</span><span class="hljs-title class_">CheckoutPageProps</span><span class="hljs-string">\`.
- **\`</span>displayName<span class="hljs-string">\` لأغراض التصحيح.** من دونه، تعرض React DevTools شجرة مليئة بالغلّافات مجهولة الهوية، وهي مشكلة «ما الذي أنظر إليه؟» تحديدًا التي يفترض أن يتجنبها هذا النمط.
- **نشر \`</span>{...props}<span class="hljs-string">\` في النهاية (أو في البداية، عن قصد).** الترتيب الذي تنشر به الخصائص يحدّد أيهما يفوز عند التعارض. نتناول هذه الفخ أكثر من ذلك.

## إضافة السلوك، لا مجرد الآثار الجانبية

يصبح HOCs أكثر إثارة للاهتمام عندما يحقن خصائص (props) يستطيع المكوّن الملفوف قراءتها. يعد \`</span>withFeatureFlag<span class="hljs-string">\` مثالًا كلاسيكيًا: يوفّر متغيرين من المكوّن، ويدع HOC يقرّر أيّهما يُعرض استنادًا إلى خدمة رايات بعيدة.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { useFlag } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./flagsClient&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> withFeatureFlag&lt;P <span class="hljs-keyword">extends</span> object&gt;(
<span class="hljs-attr">flagKey</span>: string,
<span class="hljs-title class_">Treatment</span>: <span class="hljs-title class_">React</span>.<span class="hljs-property">ComponentType</span>&lt;P&gt;,
<span class="hljs-title class_">Control</span>: <span class="hljs-title class_">React</span>.<span class="hljs-property">ComponentType</span>&lt;P&gt;,
) {
<span class="hljs-keyword">return</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">WithFeatureFlag</span>(<span class="hljs-params">props: P</span>) {
<span class="hljs-keyword">const</span> enabled = <span class="hljs-title function_">useFlag</span>(flagKey);
<span class="hljs-keyword">return</span> enabled ? <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Treatment</span> {<span class="hljs-attr">...props</span>} /&gt;</span></span> : <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Control</span> {<span class="hljs-attr">...props</span>} /&gt;</span></span>;
};
}
<span class="hljs-comment">// At the call site:</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">PricingPage</span> = <span class="hljs-title function_">withFeatureFlag</span>(
<span class="hljs-string">&quot;pricing_redesign_2025&quot;</span>,
<span class="hljs-title class_">PricingPageNew</span>,
<span class="hljs-title class_">PricingPageLegacy</span>,
);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لاحظ أن \`</span>withFeatureFlag<span class="hljs-string">\` لا يعرض أي شيء بنفسه. فهو محضّر تبديل (switch). هذا مقبول؛ إذ يمكن أن يكون «السلوك الإضافي» في HOC أثرًا جانبيًا، أو خاصية محقونة، أو عرضًا شرطيًا، أو الثلاثة معًا.

## تركيب HOCs

الغرض الكامل من هذا النمط هو أن HOCs مجرد دوال، والدوال قابلة للتركيب. تبدو طبقة إنتاجية شائعة بالشكل الآتي:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">withErrorBoundary</span>(
<span class="hljs-title function_">withAuthorization</span>(
<span class="hljs-title function_">withAnalytics</span>(<span class="hljs-title class_">CheckoutPage</span>, <span class="hljs-string">&quot;checkout_viewed&quot;</span>),
{ <span class="hljs-attr">requiredRole</span>: <span class="hljs-string">&quot;customer&quot;</span> },
),
{ <span class="hljs-attr">fallback</span>: <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">SomethingWentWrong</span> /&gt;</span></span> },
);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

فور بدء تداخل ثلاثة أو أربعة منها، يصبح موضع الاستدعاء صعب القراءة. وفي ما يلي طريقتان شائعتان لتنظيفه:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// 1. Pipe-style composition with a tiny helper</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">compose</span> =
(<span class="hljs-params">...hocs</span>) =&gt;
<span class="hljs-function">(<span class="hljs-params">Component</span>) =&gt;</span>
hocs.<span class="hljs-title function_">reduceRight</span>(<span class="hljs-function">(<span class="hljs-params">acc, hoc</span>) =&gt;</span> <span class="hljs-title function_">hoc</span>(acc), <span class="hljs-title class_">Component</span>);
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">compose</span>(
<span class="hljs-title function_">withErrorBoundary</span>({ <span class="hljs-attr">fallback</span>: <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">SomethingWentWrong</span> /&gt;</span></span> }),
<span class="hljs-title function_">withAuthorization</span>({ <span class="hljs-attr">requiredRole</span>: <span class="hljs-string">&quot;customer&quot;</span> }),
<span class="hljs-title function_">withAnalyticsEvent</span>(<span class="hljs-string">&quot;checkout_viewed&quot;</span>),
)(<span class="hljs-title class_">CheckoutPage</span>);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// 2. A decorator-like factory: each HOC takes its config first,</span>
<span class="hljs-comment">//    returns the actual (Component) =&gt; Component function.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">withAnalyticsEvent</span> = (<span class="hljs-params">eventName: string</span>) =&gt;
&lt;P <span class="hljs-keyword">extends</span> object&gt;<span class="hljs-function">(<span class="hljs-params">C: React.ComponentType&lt;P&gt;</span>) =&gt;</span>
<span class="hljs-title function_">withAnalytics</span>(C, eventName);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

شاع هذا الأسلوب عبر المكتبة [\`</span>recompose<span class="hljs-string">\`](https://github.com/acdlite/recompose). ويوصي ملف README الخاص بها الآن باستخدام الخطافات (hooks) للشيفرة الجديدة، وقد توقّفت صيانة الحزمة منذ سنوات، وهي إشارة مفيدة إلى المكان الذي تبوأه مجتمع React.

## الفخاخ في الإنتاج

يحتوي نمط HOC على عدد قليل من أنماط الفشل التي يسهل الوقوع فيها. معرفتها أكثر فائدة من حفظ النمط نفسه.

### تعارضات أسماء الخصائص

إذا كان HOC الخاص بك يحقن خاصية تحمل الاسم نفسه الذي يمرّره أحد الوالدين، فهناك خاسر. يعتمد السلوك على ترتيب نشر الخصائص:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">function</span> withTheme&lt;P <span class="hljs-keyword">extends</span> { theme?: <span class="hljs-title class_">Theme</span> }&gt;(<span class="hljs-title class_">Wrapped</span>: <span class="hljs-title class_">React</span>.<span class="hljs-property">ComponentType</span>&lt;P&gt;) {
<span class="hljs-keyword">return</span> <span class="hljs-function">(<span class="hljs-params">props: Omit&lt;P, <span class="hljs-string">&quot;theme&quot;</span>&gt;</span>) =&gt;</span> {
<span class="hljs-keyword">const</span> theme = <span class="hljs-title function_">useTheme</span>();
<span class="hljs-comment">// Parent-supplied props win because they are spread last</span>
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Wrapped</span> <span class="hljs-attr">theme</span>=<span class="hljs-string">{theme}</span> {<span class="hljs-attr">...</span>(<span class="hljs-attr">props</span> <span class="hljs-attr">as</span> <span class="hljs-attr">P</span>)} /&gt;</span></span>;
};
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

في قاعدة شيفرة صغيرة، هذا مقبول. وفي قاعدة كبيرة، فضّل وضع الخصائص المحقونة تحت خاصية نطاق مثل \`</span>analytics={...}<span class="hljs-string">\` و\`</span>auth={...}<span class="hljs-string">\` حتى تصبح التعارضات مستحيلة.

### الدوال الساكنة والمراجع لا تمر عبر الغلاف

إن لف \`</span><span class="hljs-title class_">MyComponent</span><span class="hljs-string">\` بـHOC ينتج مكوّنًا جديدًا تمامًا. لن توجد أي دالة ساكنة مثل \`</span><span class="hljs-title class_">MyComponent</span>.<span class="hljs-property">fetchData</span><span class="hljs-string">\` على الغلاف، ولن يمرّ إليه أي \`</span>ref<span class="hljs-string">\` موجَّه، ما لم تتخذ إجراءات إضافية. استخدم [\`</span><span class="hljs-title class_">React</span>.<span class="hljs-property">forwardRef</span><span class="hljs-string">\`](https://react.dev/reference/react/forwardRef) (أو انتظر سلوك React 19+ حيث يصبح \`</span>ref<span class="hljs-string">\` مجرد خاصية في المكوّنات الدالية)، وأداة مثل \`</span>hoist-non-react-statics<span class="hljs-string">\` إذا احتجت إليها.

### جحيم الغلّافات

يضيف كل HOC عقدة أخرى إلى شجرة المكوّنات. عادةً ما تكون ثلاث أو أربع طبقات مقبولة؛ أما عشر طبقات فيبدأ DevTools فيبدو كدمية روسية وتصبح آثار المكدس مستعصية على الفهم.

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;<span class="hljs-title class_">WithRouter</span>&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">WithAuth</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">WithTheme</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">WithAnalytics</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">CheckoutPage</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">WithAnalytics</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">WithTheme</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">WithAuth</span>&gt;</span></span>
&lt;/<span class="hljs-title class_">WithRouter</span>&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

هذا هو أكبر سبب وحيد جعل الخطافات المخصصة تحلّ إلى حد كبير محل HOCs في الشيفرة الجديدة: الخطاف لا يضيف أي عقدة إلى الشجرة.

### HOCs ومصرّف React

يعمل [مصرّف React](https://react.dev/learn/react-compiler) (المحسّن الذي كان يُعرف سابقًا باسم «React Forget») بأفضل صورة عندما يستطيع تحليل جسم المكوّن تحليلًا ساكنًا. تخفي الطبقات الكثيفة من HOCs المنطق خلف استدعاءات دوال معتمة، مما يمنح المصرّف قدرًا أقل من المادة للعمل عليها.

## متى لا تستخدم HOC

استخدم أداة أخرى عندما:

- **يحتاج السلوك إلى تخصيص في كل موضع استدعاء.** الخطاف أكثر صدقًا في ذلك؛ فهو يعيش داخل المكوّن ويظهر التخصيص من الأعلى إلى الأسفل.
- **لا تحتاج إليه إلا في موضع أو موضعين.** لا تبرر التكلفة الإضافية لـHOC (مكوّن إضافي وتوجيه إضافي) إلا عندما تكون إعادة الاستخدام حقيقية.
- **تكون «المنطق المشترك» مجرد غلاف منسّق.** هذا هو الغرض من التركيب باستخدام \`</span>children<span class="hljs-string">\`؛ إذ تتفوق \`</span>{...}<span class="hljs-string">\` على \`</span><span class="hljs-title function_">withCard</span>(...)<span class="hljs-string">\` في كل مرة.
- **تستخدمه لمشاركة الحالة (state).** إن تجمع بين Context وخطاف مخصص (\`</span><span class="hljs-keyword">const</span> { user } = <span class="hljs-title function_">useAuth</span>()<span class="hljs-string">\`) فسيكون أوضح على نحو شبه دائم من \`</span><span class="hljs-title function_">withAuth</span>(<span class="hljs-title class_">Component</span>)<span class="hljs-string">\`.

## البديل الحديث: الخطافات المخصصة

إليك فكرة \`</span>useFeatureFlag<span class="hljs-string">\` نفسها، معادة صياغتها في صورة خطاف:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">function</span> <span class="hljs-title function_">PricingPage</span>(<span class="hljs-params">props: PricingPageProps</span>) {
<span class="hljs-keyword">const</span> showRedesign = <span class="hljs-title function_">useFlag</span>(<span class="hljs-string">&quot;pricing_redesign_2025&quot;</span>);
<span class="hljs-keyword">return</span> showRedesign ? <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">PricingPageNew</span> {<span class="hljs-attr">...props</span>} /&gt;</span></span> : <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">PricingPageLegacy</span> {<span class="hljs-attr">...props</span>} /&gt;</span></span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

الفروق لافتة:

- لا يوجد مكوّن غلاف، لذا لا توجد عقدة إضافية في الشجرة ولا حاجة إلى إدارة \`</span>displayName<span class="hljs-string">\`.
- منطق التفريع ظاهر *داخل* جسم المكوّن، مما يسهل العثور عليه وتنفيذه خطوة بخطوة في مصحّح الأخطاء.
- الاستدلال على الأنواع في TypeScript تلقائي، ولا حاجة إلى تمارين تعميم معقدة للحفاظ على خصائص المكوّن الملفوف.

تنص وثائق React على ذلك صراحةً: *«في معظم الحالات، تكون الخطافات (Hooks) كافية ويمكن أن تساعد على تقليل التداخل في شجرة المكوّنات.»* ([reactjs.org](https://reactjs.org/docs/hooks-faq.html#do-hooks-replace-render-props-and-higher-order-components))

ومع ذلك، ما زالت HOCs تستحق مكانها في بعض المواقف:

- **واجهات مكتبات تحتاج إلى لف أي شكل من المكوّنات.** يعمل \`</span>withTranslation<span class="hljs-string">\` من [react-i18next](https://react.i18next.com/) و\`</span>withRouter<span class="hljs-string">\` الخاص بـReact Router (لا يزال مستخدمًا في قواعد شيفرة \`</span>v5<span class="hljs-string">\`) من دون أن يضطر المستهلك إلى إعادة كتابة مكوّنه على هيئة دالة.
- **المكوّنات الصنفية.** إذا كنت تصون قاعدة شيفرة قديمة لا تزال تشحن مكوّنات صنفية، فـHOC هو الخيار المريح الوحيد لمشاركة المنطق معها.
- **اللف بحدود خطأ أو حدود Suspense.** لا يزال كليهما بحاجة إلى أن يوجد كمكوّن في الشجرة، لذا يُعدّ تغليف HOC معقولًا تمامًا عبر \`</span>withErrorBoundary<span class="hljs-string">\`.

## دراسة حالة واقعية: React Redux

يعد React Redux المثال المرجعي لاستخدام HOC في العالم الحقيقي. طوال عقد من الزمن، كانت طريقة منح مكوّن وصولًا إلى المخزن هي [\`</span>connect<span class="hljs-string">\`](https://react-redux.js.org/api/connect):

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">function</span> <span class="hljs-title function_">CartSummary</span>(<span class="hljs-params">{ itemCount, total, checkout }</span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">onClick</span>=<span class="hljs-string">{checkout}</span>&gt;</span>
Checkout ({itemCount}) — \${total}
<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
);
}
<span class="hljs-keyword">const</span> <span class="hljs-title function_">mapState</span> = (<span class="hljs-params">state</span>) =&gt; ({
<span class="hljs-attr">itemCount</span>: state.<span class="hljs-property">cart</span>.<span class="hljs-property">items</span>.<span class="hljs-property">length</span>,
<span class="hljs-attr">total</span>: <span class="hljs-title function_">selectCartTotal</span>(state),
});
<span class="hljs-keyword">const</span> mapDispatch = { <span class="hljs-attr">checkout</span>: checkoutAction };
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">connect</span>(mapState, mapDispatch)(<span class="hljs-title class_">CartSummary</span>);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

إن \`</span>connect<span class="hljs-string">\` مصنع HOC؛ فـ\`</span><span class="hljs-title function_">connect</span>(mapState, mapDispatch)<span class="hljs-string">\` يعيد دالة تلتف مكوّنك. كانت هذه الواجهة المهيمنة في تطبيقات React من نحو 2015 إلى 2019.

بعد React 16.8، أطلقت React Redux واجهة قائمة على الخطافات. ويصبح المكوّن نفسه:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">function</span> <span class="hljs-title function_">CartSummary</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> itemCount = <span class="hljs-title function_">useSelector</span>(<span class="hljs-function">(<span class="hljs-params">state</span>) =&gt;</span> state.<span class="hljs-property">cart</span>.<span class="hljs-property">items</span>.<span class="hljs-property">length</span>);
<span class="hljs-keyword">const</span> total = <span class="hljs-title function_">useSelector</span>(selectCartTotal);
<span class="hljs-keyword">const</span> dispatch = <span class="hljs-title function_">useDispatch</span>();
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">onClick</span>=<span class="hljs-string">{()</span> =&gt;</span> dispatch(checkoutAction())}&gt;
Checkout ({itemCount}) — \${total}
<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لا يزال \`</span>connect<span class="hljs-string">\` يعمل ومن المرجح ألّا يُحذف أبدًا، لأن هناك قدرًا كبيرًا من الشيفرة في العالم الحقيقي، لكن كل مثال في وثائق Redux الحديثة يستخدم صيغة الخطاف. هذا الاتجاه نموذجي: تقدّم مكتبة ناجحة HOC، ثم تطلق نسخة قائمة على الخطافات بعد انتشار الخطافات بوصفها الطريقة المعتادة، ثم توصي بهدوء باستخدام الخطاف في الشيفرة الجديدة.

## ما ينبغي تذكّره

- HOC دالة تأخذ مكوّنًا وتعيد مكوّنًا جديدًا مدمجًا فيه سلوك إضافي.
- استخدمه لـ**الاهتمامات العابرة للطبقات غير المخصصة**، مثل المصادقة والتحليلات وحدود الأخطاء ورايات الميزات والقياسات، عبر مواضع استدعاء كثيرة.
- اضبط \`</span>displayName<span class="hljs-string">\` دائمًا، وقرّر استراتيجية للتعامل مع تعارض الخصائص، وفكّر في توجيه المراجع قبل شحن HOC داخل مكتبة.
- فضّل الخطاف المخصص عندما يُستهلك المنطق في موضع أو موضعين فقط، أو عندما يحتاج المستهلك إلى تخصيصه.

## المراجع

- [المكوّنات من رتبة عليا — React (الوثائق القديمة)](https://legacy.reactjs.org/docs/higher-order-components.html)
- [هل تحل الخطافات محل خصائص العرض والمكوّنات من رتبة عليا؟ — أسئلة React الشائعة](https://reactjs.org/docs/hooks-faq.html#do-hooks-replace-render-props-and-higher-order-components)
- [\`</span>connect<span class="hljs-string">\` — React Redux](https://react-redux.js.org/api/connect)
- [مصرّف React](https://react.dev/learn/react-compiler)
</span></code></pre>
`,e={book:s,chapter:a,chapterTitle:n,slug:l,title:t,headings:p,html:c};export{s as book,a as chapter,n as chapterTitle,e as default,p as headings,c as html,l as slug,t as title};
