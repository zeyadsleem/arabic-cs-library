const s="patterns-dev",a="react",n="أنماط React وNext.js",l="render-props-pattern",p="نمط خصائص العرض (render props)",t=[{depth:2,id:"مشهد-يحفز-الحاجة-إلى-هذا-النمط",text:"مشهد يحفّز الحاجة إلى هذا النمط"}],r=`<h2 id="مشهد-يحفز-الحاجة-إلى-هذا-النمط">مشهد يحفّز الحاجة إلى هذا النمط</h2>
<p>أنت تبني <code>GeolocationProvider</code> لتطبيق الخرائط. يحتاج المزوّد إلى أن يطلب الإذن من المتصفح، ويشترك في تحديثات الموقع، ويتعامل مع الأخطاء عندما يكون المستخدم غير متصل، وينظّف المراقب عندما يفكّ المستهلك تركيب المكوّن. <em>المنطق</em> متطابق في كل مكان يظهر فيه داخل التطبيق، لكن واجهة المستخدم المحيطة به تختلف في كل شاشة: لافتة في صفحة، وعلامة خريطة في أخرى، ولوحة تشخيص مخفية أثناء التطوير.</p>
<p>كيف تنشر المنطق مرة واحدة وتترك لكل مستهلك أن يقرّر ما الذي يُعرض؟</p>
<p><strong>نمط خصائص العرض (render props)</strong> إحدى الإجابات. لا يقرّر المكوّن الذي يغلّف السلوك كيفية عرض النتيجة. بل يقبل دالة كخاصية، ويستدعي تلك الدالة بالبيانات المتوفرة لديه، ويعرض ما تعيده الدالة بصيغة JSX.</p>
<pre><code class="language-javascript">type <span class="hljs-title class_">RenderProp</span>&lt;T&gt; = <span class="hljs-function">(<span class="hljs-params">value: T</span>) =&gt;</span> <span class="hljs-title class_">React</span>.<span class="hljs-property">ReactNode</span>;
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Geolocation</span>(<span class="hljs-params">{ render }: { render: RenderProp&lt;GeoState&gt; }</span>) {
<span class="hljs-keyword">const</span> state = <span class="hljs-title function_">useGeolocation</span>(); <span class="hljs-comment">// does the actual work</span>
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;&gt;</span>{render(state)}<span class="hljs-tag">&lt;/&gt;</span></span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يوصل المستهلك هذا المكوّن عند موضع الاستدعاء، ويقرّر شكل واجهة المستخدم في *هذه* الصفحة:

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;<span class="hljs-title class_">Geolocation</span>
render={<span class="hljs-function">(<span class="hljs-params">{ coords, error, status }</span>) =&gt;</span> {
<span class="hljs-keyword">if</span> (status === <span class="hljs-string">&quot;pending&quot;</span>) <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Spinner</span> /&gt;</span></span>;
<span class="hljs-keyword">if</span> (error) <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">PermissionPrompt</span> <span class="hljs-attr">error</span>=<span class="hljs-string">{error}</span> /&gt;</span></span>;
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">MapMarker</span> <span class="hljs-attr">lat</span>=<span class="hljs-string">{coords.latitude}</span> <span class="hljs-attr">lng</span>=<span class="hljs-string">{coords.longitude}</span> /&gt;</span></span>;
}}
/&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لا يلزم أن تسمى خاصية العرض باسم \`</span>render<span class="hljs-string">\`. أي خاصية تكون قيمتها دالة تعيد JSX تنطبق عليها هذه القاعدة، سواء كانت \`</span>children<span class="hljs-string">\` أو \`</span>renderItem<span class="hljs-string">\` أو \`</span>renderEmpty<span class="hljs-string">\` أو أي اسم آخر.

## مثال كامل: مدقّق نموذج قابل لإعادة الاستخدام

تخيّل مكوّنًا \`</span><span class="hljs-string">\` يملك القواعد وحالة (state) الحقول، لكنه يترك للصفحة المستدعية أن تقرّر شكل حقول الإدخال ورسائل الخطأ.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { useState } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
type <span class="hljs-title class_">Errors</span>&lt;T&gt; = <span class="hljs-title class_">Partial</span>&lt;<span class="hljs-title class_">Record</span>&lt;keyof T, string&gt;&gt;;
type <span class="hljs-title class_">FormApi</span>&lt;T&gt; = {
<span class="hljs-attr">values</span>: T;
<span class="hljs-attr">errors</span>: <span class="hljs-title class_">Errors</span>&lt;T&gt;;
<span class="hljs-attr">isValid</span>: boolean;
<span class="hljs-attr">setField</span>: &lt;K <span class="hljs-keyword">extends</span> keyof T&gt;<span class="hljs-function">(<span class="hljs-params">key: K, value: T[K]</span>) =&gt;</span> <span class="hljs-keyword">void</span>;
<span class="hljs-attr">submit</span>: <span class="hljs-function">() =&gt;</span> <span class="hljs-keyword">void</span>;
};
type <span class="hljs-title class_">Props</span>&lt;T&gt; = {
<span class="hljs-attr">initialValues</span>: T;
<span class="hljs-attr">validate</span>: <span class="hljs-function">(<span class="hljs-params">values: T</span>) =&gt;</span> <span class="hljs-title class_">Errors</span>&lt;T&gt;;
<span class="hljs-attr">onSubmit</span>: <span class="hljs-function">(<span class="hljs-params">values: T</span>) =&gt;</span> <span class="hljs-keyword">void</span>;
<span class="hljs-attr">children</span>: <span class="hljs-function">(<span class="hljs-params">api: FormApi&lt;T&gt;</span>) =&gt;</span> <span class="hljs-title class_">React</span>.<span class="hljs-property">ReactNode</span>;
};
<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title class_">FormValidator</span>&lt;T <span class="hljs-keyword">extends</span> <span class="hljs-title class_">Record</span>&lt;string, unknown&gt;&gt;({
initialValues,
validate,
onSubmit,
children,
}: <span class="hljs-title class_">Props</span>&lt;T&gt;) {
<span class="hljs-keyword">const</span> [values, setValues] = useState&lt;T&gt;(initialValues);
<span class="hljs-keyword">const</span> errors = <span class="hljs-title function_">validate</span>(values);
<span class="hljs-keyword">const</span> isValid = <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">keys</span>(errors).<span class="hljs-property">length</span> === <span class="hljs-number">0</span>;
<span class="hljs-keyword">const</span> setField = &lt;K <span class="hljs-keyword">extends</span> keyof T&gt;<span class="hljs-function">(<span class="hljs-params">key: K, value: T[K]</span>) =&gt;</span>
<span class="hljs-title function_">setValues</span>(<span class="hljs-function">(<span class="hljs-params">prev</span>) =&gt;</span> ({ ...prev, [key]: value }));
<span class="hljs-keyword">const</span> <span class="hljs-title function_">submit</span> = (<span class="hljs-params"></span>) =&gt; {
<span class="hljs-keyword">if</span> (isValid) <span class="hljs-title function_">onSubmit</span>(values);
};
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;&gt;</span>{children({ values, errors, isValid, setField, submit })}<span class="hljs-tag">&lt;/&gt;</span></span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

المستهلك حر في عرض النموذج كيفما يشاء، سواء باستخدام نظام تصميم أو تخطيط مخصص أو غلاف معروض على الخادم أو أي شيء آخر:

\`</span><span class="hljs-string">\`\`</span>javascript
&lt;<span class="hljs-title class_">FormValidator</span>
initialValues={{ <span class="hljs-attr">email</span>: <span class="hljs-string">&quot;&quot;</span>, <span class="hljs-attr">password</span>: <span class="hljs-string">&quot;&quot;</span> }}
validate={<span class="hljs-function">(<span class="hljs-params">v</span>) =&gt;</span> ({
<span class="hljs-attr">email</span>: v.<span class="hljs-property">email</span>.<span class="hljs-title function_">includes</span>(<span class="hljs-string">&quot;@&quot;</span>) ? <span class="hljs-literal">undefined</span> : <span class="hljs-string">&quot;Not an email&quot;</span>,
<span class="hljs-attr">password</span>: v.<span class="hljs-property">password</span>.<span class="hljs-property">length</span> &gt;= <span class="hljs-number">8</span> ? <span class="hljs-literal">undefined</span> : <span class="hljs-string">&quot;Too short&quot;</span>,
})}
onSubmit={<span class="hljs-function">(<span class="hljs-params">v</span>) =&gt;</span> <span class="hljs-title function_">signIn</span>(v)}
&gt;
{<span class="hljs-function">(<span class="hljs-params">{ values, errors, isValid, setField, submit }</span>) =&gt;</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span>
<span class="hljs-attr">onSubmit</span>=<span class="hljs-string">{(e)</span> =&gt;</span> {
e.preventDefault();
submit();
}}
&gt;
<span class="hljs-tag">&lt;<span class="hljs-name">TextField</span>
<span class="hljs-attr">label</span>=<span class="hljs-string">&quot;Email&quot;</span>
<span class="hljs-attr">value</span>=<span class="hljs-string">{values.email}</span>
<span class="hljs-attr">error</span>=<span class="hljs-string">{errors.email}</span>
<span class="hljs-attr">onChange</span>=<span class="hljs-string">{(v)</span> =&gt;</span> setField(&quot;email&quot;, v)}
/&gt;
<span class="hljs-tag">&lt;<span class="hljs-name">TextField</span>
<span class="hljs-attr">label</span>=<span class="hljs-string">&quot;Password&quot;</span>
<span class="hljs-attr">type</span>=<span class="hljs-string">&quot;password&quot;</span>
<span class="hljs-attr">value</span>=<span class="hljs-string">{values.password}</span>
<span class="hljs-attr">error</span>=<span class="hljs-string">{errors.password}</span>
<span class="hljs-attr">onChange</span>=<span class="hljs-string">{(v)</span> =&gt;</span> setField(&quot;password&quot;, v)}
/&gt;
<span class="hljs-tag">&lt;<span class="hljs-name">PrimaryButton</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;submit&quot;</span> <span class="hljs-attr">disabled</span>=<span class="hljs-string">{!isValid}</span>&gt;</span>
Sign in
<span class="hljs-tag">&lt;/<span class="hljs-name">PrimaryButton</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span>
)}
&lt;/<span class="hljs-title class_">FormValidator</span>&gt;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لاحظ أن \`</span><span class="hljs-title class_">FormValidator</span><span class="hljs-string">\` لا يعرض حقول الإدخال أو التسميات أو الأزرار. فهو منطق خالص مع منفذ عرض.

## صيغة «الأبناء في صورة دالة»

يستخدم المثال أعلاه أصلًا صيغة الأبناء في صورة دالة. وهي أكثر الصيغتين ملاءمة؛ إذ تختارها معظم المكتبات الحديثة لأن تمرير JSX بين وسمَي البداية والنهاية يُقرأ بطبيعية أكثر من خاصية \`</span>render={...}<span class="hljs-string">\` الصريحة. والآلية متطابقة: \`</span>children<span class="hljs-string">\` مجرد خاصية تكون قيمتها الدالة التي تمررها بين الوسمين.

سترى الصيغتين في الاستخدامات العملية:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// Explicit render prop</span>
&lt;<span class="hljs-title class_">Subscribe</span> topic=<span class="hljs-string">&quot;orders&quot;</span> render={<span class="hljs-function">(<span class="hljs-params">orders</span>) =&gt;</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">OrderList</span> <span class="hljs-attr">orders</span>=<span class="hljs-string">{orders}</span> /&gt;</span></span>} /&gt;
<span class="hljs-comment">// children-as-function</span>
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Subscribe</span> <span class="hljs-attr">topic</span>=<span class="hljs-string">&quot;orders&quot;</span>&gt;</span>
{(orders) =&gt; <span class="hljs-tag">&lt;<span class="hljs-name">OrderList</span> <span class="hljs-attr">orders</span>=<span class="hljs-string">{orders}</span> /&gt;</span>}
<span class="hljs-tag">&lt;/<span class="hljs-name">Subscribe</span>&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

تعرض بعض المكتبات، مثل Formik تاريخيًا و[Downshift](https://github.com/downshift-js/downshift)، الصيغتين كلتيهما من أجل التوافق مع الإصدارات السابقة. اختر أسلوبًا واحدًا لكل قاعدة شيفرة والتزم به.

## عدة خصائص عرض في مكوّن واحد

يمكن أن يقبل المكوّن عدة خصائص عرض، تكون كل واحدة مسؤولة عن موضع مختلف. هذا في جوهره واجهة «مواضع» (slots) مكتوبة الأنواع:

\`</span><span class="hljs-string">\`\`</span>javascript
type <span class="hljs-title class_">ListProps</span>&lt;T&gt; = {
<span class="hljs-attr">items</span>: T[];
<span class="hljs-attr">renderItem</span>: <span class="hljs-function">(<span class="hljs-params">item: T, index: number</span>) =&gt;</span> <span class="hljs-title class_">React</span>.<span class="hljs-property">ReactNode</span>;
renderEmpty?: <span class="hljs-function">() =&gt;</span> <span class="hljs-title class_">React</span>.<span class="hljs-property">ReactNode</span>;
renderHeader?: <span class="hljs-function">() =&gt;</span> <span class="hljs-title class_">React</span>.<span class="hljs-property">ReactNode</span>;
};
<span class="hljs-keyword">function</span> <span class="hljs-title class_">List</span>&lt;T&gt;({ items, renderItem, renderEmpty, renderHeader }: <span class="hljs-title class_">ListProps</span>&lt;T&gt;) {
<span class="hljs-keyword">if</span> (items.<span class="hljs-property">length</span> === <span class="hljs-number">0</span>) <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;&gt;</span>{renderEmpty?.()}<span class="hljs-tag">&lt;/&gt;</span></span>;
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span>
{renderHeader?.()}
<span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span>{items.map((it, i) =&gt; <span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{i}</span>&gt;</span>{renderItem(it, i)}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>)}<span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

صمد هذا الأسلوب، الذي يعتمد على مواضع عرض صغيرة ومكتوبة أنواعها جيدًا، صمودًا أفضل من أغلفة خصائص العرض الاحادية. وهو في جوهره الأسلوب الذي تعمل به \`</span><span class="hljs-string">\` في React Native (\`</span>renderItem<span class="hljs-string">\` و\`</span><span class="hljs-title class_">ListEmptyComponent</span><span class="hljs-string">\` و\`</span><span class="hljs-title class_">ListHeaderComponent</span><span class="hljs-string">\`) منذ سنوات.

## أين تظل خصائص العرض مفيدة

في قاعدة شيفرة عام 2025، لم تعد خصائص العرض الأداة الافتراضية لمشاركة المنطق؛ أصبحت الخطافات (hooks) هي كذلك. لكن النمط يظل مفيدًا في بعض الحالات التي تواجه فيها الخطافات صعوبة:

- **المكوّنات التي تحتاج إلى امتلاك شجرة فرعية وإدراج JSX الخاص بالمستهلك فيها.** فكّر في أغلفة السحب والإفلات مثل [\`</span>react-beautiful-dnd<span class="hljs-string">\`](https://github.com/atlassian/react-beautiful-dnd)، التي تتيح لك وسيطي \`</span>provided<span class="hljs-string">\` و\`</span>snapshot<span class="hljs-string">\` لربطهما بـ JSX الخاص بك. يمكن للخطاف أن يوفّر لك الحالة، لكنه لا يستطيع التفاف JSX داخل حدود \`</span><span class="hljs-string">\`/\`</span><span class="hljs-string">\`.
- **مكتبات المكوّنات بلا واجهة.** تستخدم [Downshift](https://github.com/downshift-js/downshift) و[React Aria](https://react-spectrum.adobe.com/react-aria/) (واجهات \`</span>*<span class="hljs-title class_">Builder</span><span class="hljs-string">\` فيها) و[TanStack Table](https://tanstack.com/table) كلها خصائص العرض أو الأبناء في صورة دوال، حتى تتمكن من توفير *السلوك* (إمكانية الوصول، ومعالجة لوحة المفاتيح، وإدارة التركيز) من دون فرض ترميز محدد.
- **عناصر الحركة الأساسية.** يستخدم \`</span><span class="hljs-string">\` من [Framer Motion](https://www.framer.com/motion/) و\`</span><span class="hljs-title class_">Transition</span><span class="hljs-string">\` من React Spring الأبناء في صورة دوال لتمرير القيم المستقيمة إلى JSX الخاص بك في كل إطار.

القاسم المشترك: تتفوق خصائص العرض عندما يحتاج الغلاف إلى أن *يكون* جزءًا من شجرتك (لأنه يوفّر سياقًا أو مراجع أو بوابة) *وأيضًا* عندما يحتاج المستهلك إلى كتابة JSX داخله.

## متى لا تستخدم خصائص العرض

- **لمشاركة البيانات الخالصة.** إذا لم يكن وجود مكوّن غلاف إلا لاستدعاء \`</span>props.<span class="hljs-title function_">children</span>(data)<span class="hljs-string">\`، فسيكون الخطاف المخصص أنظف على نحو شبه دائم. فـ\`</span><span class="hljs-keyword">const</span> data = <span class="hljs-title function_">useThing</span>()<span class="hljs-string">\` أفضل من \`</span>{<span class="hljs-function">(<span class="hljs-params">data</span>) =&gt;</span> ...}<span class="hljs-string">\` من حيث سهولة القراءة.
- **عندما تضطر إلى تداخل عدة منها.** يصبح مكوّن \`</span><span class="hljs-string">\` داخل مكوّن \`</span><span class="hljs-string">\` سريعًا [ألم أهرامات الاستدعاءات](https://en.wikipedia.org/wiki/Pyramid_of_doom_(programming)) التي صُممت الخطافات جزئيًا لحلها.
- **عندما يعرض المستهلك الشيء نفسه دائمًا.** هذا هو غرض المكوّن العادي مع الخصائص. لا تكلّف خصائص العرض ثمنها إلا عندما يختلف الناتج المعروض على نحو مشروع بين مواضع الاستدعاء.

## تحديث خصائص العرض إلى الصيغة الحديثة باستخدام الخطافات

شجعت معظم المكتبات التي روّجت لنمط خصائص العرض على إطلاق واجهة للخطافات إلى جانبها. ما زالت مكوّنات \`</span><span class="hljs-string">\` و\`</span><span class="hljs-string">\` في Apollo مصدَّرة، لكن الوثائق تبدأ الآن بـ\`</span>useQuery<span class="hljs-string">\` و\`</span>useMutation<span class="hljs-string">\`. واستبدل React Router مكوّن \`</span><span class="hljs-string">\` بمكوّن \`</span><span class="hljs-string">\` وخطافي \`</span>useParams<span class="hljs-string">\` و\`</span>useLoaderData<span class="hljs-string">\`. وانتقل مستخدمو Formik إلى حد كبير إلى واجهة React Hook Form التي تبدأ بالخطافات.

إليك مشكلة \`</span><span class="hljs-title class_">Geolocation</span><span class="hljs-string">\` نفسها في أعلى هذه المقالة، لكن هذه المرة في صورة خطاف مخصص:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">function</span> <span class="hljs-title function_">useGeolocation</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> [state, setState] = useState&lt;<span class="hljs-title class_">GeoState</span>&gt;({ <span class="hljs-attr">status</span>: <span class="hljs-string">&quot;pending&quot;</span> });
<span class="hljs-title function_">useEffect</span>(<span class="hljs-function">() =&gt;</span> {
<span class="hljs-keyword">if</span> (!(<span class="hljs-string">&quot;geolocation&quot;</span> <span class="hljs-keyword">in</span> navigator)) {
<span class="hljs-title function_">setState</span>({ <span class="hljs-attr">status</span>: <span class="hljs-string">&quot;error&quot;</span>, <span class="hljs-attr">error</span>: <span class="hljs-keyword">new</span> <span class="hljs-title class_">Error</span>(<span class="hljs-string">&quot;Unsupported&quot;</span>) });
<span class="hljs-keyword">return</span>;
}
<span class="hljs-keyword">const</span> id = navigator.<span class="hljs-property">geolocation</span>.<span class="hljs-title function_">watchPosition</span>(
<span class="hljs-function">(<span class="hljs-params">pos</span>) =&gt;</span>
<span class="hljs-title function_">setState</span>({
<span class="hljs-attr">status</span>: <span class="hljs-string">&quot;ok&quot;</span>,
<span class="hljs-attr">coords</span>: { <span class="hljs-attr">latitude</span>: pos.<span class="hljs-property">coords</span>.<span class="hljs-property">latitude</span>, <span class="hljs-attr">longitude</span>: pos.<span class="hljs-property">coords</span>.<span class="hljs-property">longitude</span> },
}),
<span class="hljs-function">(<span class="hljs-params">err</span>) =&gt;</span> <span class="hljs-title function_">setState</span>({ <span class="hljs-attr">status</span>: <span class="hljs-string">&quot;error&quot;</span>, <span class="hljs-attr">error</span>: err }),
);
<span class="hljs-keyword">return</span> <span class="hljs-function">() =&gt;</span> navigator.<span class="hljs-property">geolocation</span>.<span class="hljs-title function_">clearWatch</span>(id);
}, []);
<span class="hljs-keyword">return</span> state;
}
<span class="hljs-comment">// At the call site:</span>
<span class="hljs-keyword">function</span> <span class="hljs-title function_">NearbyStores</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> geo = <span class="hljs-title function_">useGeolocation</span>();
<span class="hljs-keyword">if</span> (geo.<span class="hljs-property">status</span> === <span class="hljs-string">&quot;pending&quot;</span>) <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Spinner</span> /&gt;</span></span>;
<span class="hljs-keyword">if</span> (geo.<span class="hljs-property">status</span> === <span class="hljs-string">&quot;error&quot;</span>) <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">PermissionPrompt</span> <span class="hljs-attr">error</span>=<span class="hljs-string">{geo.error}</span> /&gt;</span></span>;
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">StoreMap</span> <span class="hljs-attr">lat</span>=<span class="hljs-string">{geo.coords.latitude}</span> <span class="hljs-attr">lng</span>=<span class="hljs-string">{geo.coords.longitude}</span> /&gt;</span></span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

طبقتان أقل من التوجيه غير المباشر، ولا عقدة إضافية في الشجرة، ولا وسائط مغلقة يلزمك استنتاجها. لهذا تواصل معظم الفرق مع استخدام الخطاف أولًا.

## المفاضلات في لمحة

**نقاط القوة**

- **لا تعارضات في الأسماء.** على خلاف المكوّنات من رتبة عليا (higher-order components، HOCs)، تمرّر خصائص العرض البيانات صراحةً كوسائط للدالة. لا يحدث دمج ضمني للخصائص، وتدفق البيانات ظاهر عند موضع الاستدعاء.
- **أقصى مرونة للمستهلك.** لا يفرض المكوّن الذي يملك المنطق أي ترميز، وهذا تحديدًا سبب حب المكتبات بلا واجهة لهذا النمط.
- **توافق ممتاز مع تعميمات TypeScript.** توفّر الصيغة \`</span> renderItem={<span class="hljs-function"><span class="hljs-params">item</span> =&gt;</span> ...}&gt;<span class="hljs-string">\` لك معامل \`</span>item<span class="hljs-string">\` مكتوب أنواعه بالكامل مجانًا.

**نقاط الضعف**

- **أهرامات الاستدعاءات.** يصبح تداخل عدة مكوّنات باستخدام خصائص عرض لمصادر بيانات متعددة صعب القراءة بسرعة؛ في المقابل، استدعاءات الخطافات المسطحة أسهل.
- **تكلفة إعادة العرض (re-render).** إنشاء دالة مضمّنة جديدة عند كل عرض من المكوّن الأصل ليس مشكلة في كل تطبيق تقريبًا، لكنه في المسارات الحرجة للأداء قد يُبطل التخزين المؤقت (memoization). يساعد مصرّف React هنا، لكنه ليس سحرًا.
- **مفهوم إضافي يجب تعليمه.** على المساهم الجديد أن يدرك أن \`</span>children<span class="hljs-string">\` يكون أحيانًا دالة.

## ما ينبغي تذكّره

- خاصية العرض خاصية قيمتها دالة تعيد JSX. المكوّن المالك يشغّل المنطق ويستدعي الخاصية لعرضه.
- يتألق النمط في المكتبات **بلا واجهة**، مثل السحب والإفلات والحركة وإمكانية الوصول وبناء الجداول، حيث لا تستطيع المكتبة فرض الترميز.
- لمشاركة البيانات العادية، يكون الخطاف المخصص عادةً أوضح وأقل تسطحًا وأكثر ملاءمة لمصرّف React.
- إذا وجدت نفسك تكتب غلافًا وظيفته الوحيدة هي \`</span><span class="hljs-keyword">return</span> props.<span class="hljs-title function_">children</span>(data)<span class="hljs-string">\`، فإن هذا الغلاف يحتاج إلى أن يكون خطافًا.

## المراجع

- [خصائص العرض — React (الوثائق القديمة)](https://legacy.reactjs.org/docs/render-props.html)
- [هل تحل الخطافات محل خصائص العرض والمكوّنات من رتبة عليا؟ — أسئلة React الشائعة](https://reactjs.org/docs/hooks-faq.html#do-hooks-replace-render-props-and-higher-order-components)
- [Downshift — مكتبة combobox بلا واجهة مبنية على خصائص العرض](https://github.com/downshift-js/downshift)
- [React Aria — عناصر وصولية تستخدم خصائص العرض للسلوك](https://react-spectrum.adobe.com/react-aria/)
</span></code></pre>
`,c={book:s,chapter:a,chapterTitle:n,slug:l,title:p,headings:t,html:r};export{s as book,a as chapter,n as chapterTitle,c as default,t as headings,r as html,l as slug,p as title};
