const s="patterns-dev",a="react",n="أنماط React وNext.js",l="compound-pattern",p="النمط المركّب",t=[{depth:2,id:"واجهة-السياق-context-api",text:"واجهة السياق (Context API)"},{depth:2,id:"reactchildrenmap",text:"React.Children.map"},{depth:2,id:"المميزات",text:"المميزات"}],c=`<p>في تطبيقنا، لدينا غالبًا مكوّنات (components) تخصّ بعضها بعضًا. فهي تعتمد على بعضها عبر الحالة (state) المشتركة، وتتشارك المنطق معًا. ونرى هذا غالبًا في مكوّنات مثل <code>select</code>، ومكوّنات القوائم المنسدلة (dropdown)، أو عناصر القوائم. يتيح لك <strong>نمط المكوّنات المركّبة (compound component pattern)</strong> إنشاء مكوّنات تعمل جميعها معًا لإنجاز مهمة واحدة.</p>
<h2 id="واجهة-السياق-context-api">واجهة السياق (Context API)</h2>
<p>لننظر إلى مثال: لدينا قائمة من صور سنجاب! إلى جانب عرض صور السنجاب فقط، نريد إضافة زر يتيح للمستخدم تحرير الصورة أو حذفها. يمكننا تنفيذ مكوّن <code>FlyOut</code> يعرض قائمة عندما يبدّل المستخدم حالة المكوّن.</p>
<p>داخل مكوّن <code>FlyOut</code> لدينا أساسًا ثلاثة أشياء:</p>
<ul>
<li>غلاف <code>FlyOut</code>، الذي يحتوي زر التبديل والقائمة</li>
<li>زر <code>Toggle</code>، الذي يبدّل حالة <code>List</code></li>
<li><code>List</code>، التي تحتوي على قائمة عناصر القائمة</li>
</ul>
<p>استخدام نمط المكوّنات المركّبة مع <a href="https://reactjs.org/docs/context.html">واجهة Context API في React</a> مثالي لهذا المثال!</p>
<p>أولًا، لنُنشئ مكوّن <code>FlyOut</code>. هذا المكوّن يحتفظ بالحالة، ويُعيد <code>FlyOutProvider</code> يحمل قيمة التبديل إلى كل الأبناء الذين يتلقاهم.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">FlyOutContext</span> = <span class="hljs-title function_">createContext</span>();
<span class="hljs-keyword">function</span> <span class="hljs-title function_">FlyOut</span>(<span class="hljs-params">props</span>) {
<span class="hljs-keyword">const</span> [open, toggle] = <span class="hljs-title function_">useState</span>(<span class="hljs-literal">false</span>);
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">FlyOutContext.Provider</span> <span class="hljs-attr">value</span>=<span class="hljs-string">{{</span> <span class="hljs-attr">open</span>, <span class="hljs-attr">toggle</span> }}&gt;</span>
{props.children}
<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOutContext.Provider</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

لدينا الآن مكوّن \`</span><span class="hljs-title class_">FlyOut</span><span class="hljs-string">\` ذو حالة يمرّر قيمتَي \`</span>open<span class="hljs-string">\` و\`</span>toggle<span class="hljs-string">\` إلى أبنائه!

لنُنشئ الآن مكوّن \`</span><span class="hljs-title class_">Toggle</span><span class="hljs-string">\`. هذا المكوّن يعرض ببساطة العنصر الذي يمكن للمستخدم النقر عليه لتبديل حالة القائمة.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Toggle</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> { open, toggle } = <span class="hljs-title function_">useContext</span>(<span class="hljs-title class_">FlyOutContext</span>);
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">onClick</span>=<span class="hljs-string">{()</span> =&gt;</span> toggle(!open)}&gt;
<span class="hljs-tag">&lt;<span class="hljs-name">Icon</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

ولكي نمنح \`</span><span class="hljs-title class_">Toggle</span><span class="hljs-string">\` فعليًا وصولًا إلى مزوّد \`</span><span class="hljs-title class_">FlyOutContext</span><span class="hljs-string">\`، علينا عرضه كابن للمكوّن \`</span><span class="hljs-title class_">FlyOut</span><span class="hljs-string">\`! -*يمكننا* ببساطة عرضه كابن للمكوّن. لكن يمكننا أيضًا جعل المكوّن \`</span><span class="hljs-title class_">Toggle</span><span class="hljs-string">\` خاصية (property) من المكوّن \`</span><span class="hljs-title class_">FlyOut</span><span class="hljs-string">\`!*

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">const</span> <span class="hljs-title class_">FlyOutContext</span> = <span class="hljs-title function_">createContext</span>();
<span class="hljs-keyword">function</span> <span class="hljs-title function_">FlyOut</span>(<span class="hljs-params">props</span>) {
<span class="hljs-keyword">const</span> [open, toggle] = <span class="hljs-title function_">useState</span>(<span class="hljs-literal">false</span>);
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">FlyOutContext.Provider</span> <span class="hljs-attr">value</span>=<span class="hljs-string">{{</span> <span class="hljs-attr">open</span>, <span class="hljs-attr">toggle</span> }}&gt;</span>
{props.children}
<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOutContext.Provider</span>&gt;</span></span>
);
}
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Toggle</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> { open, toggle } = <span class="hljs-title function_">useContext</span>(<span class="hljs-title class_">FlyOutContext</span>);
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">onClick</span>=<span class="hljs-string">{()</span> =&gt;</span> toggle(!open)}&gt;
<span class="hljs-tag">&lt;<span class="hljs-name">Icon</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
);
}
<span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">Toggle</span> = <span class="hljs-title class_">Toggle</span>;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

هذا يعني أنه إذا أردنا استخدام المكوّن \`</span><span class="hljs-title class_">FlyOut</span><span class="hljs-string">\` في أي ملف، فلن نضطر إلا إلى استيراد \`</span><span class="hljs-title class_">FlyOut</span><span class="hljs-string">\`!

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">React</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">FlyOut</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./FlyOut&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">FlyoutMenu</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">FlyOut</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Toggle</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

مجرد زر تبديل لا يكفي. نحتاج أيضًا إلى \`</span><span class="hljs-title class_">List</span><span class="hljs-string">\` تحتوي على عناصر قائمة، تُفتح وتُغلق بناءً على قيمة \`</span>open<span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">function</span> <span class="hljs-title function_">List</span>(<span class="hljs-params">{ children }</span>) {
<span class="hljs-keyword">const</span> { open } = <span class="hljs-title class_">React</span>.<span class="hljs-title function_">useContext</span>(<span class="hljs-title class_">FlyOutContext</span>);
<span class="hljs-keyword">return</span> open &amp;&amp; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span>{children}<span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span>;
}
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Item</span>(<span class="hljs-params">{ children }</span>) {
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span>{children}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span></span>;
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يعرض مكوّن \`</span><span class="hljs-title class_">List</span><span class="hljs-string">\` أبناءه بناءً على ما إذا كانت قيمة \`</span>open<span class="hljs-string">\` هي \`</span><span class="hljs-literal">true</span><span class="hljs-string">\` أو \`</span><span class="hljs-literal">false</span><span class="hljs-string">\`. لنجعل \`</span><span class="hljs-title class_">List</span><span class="hljs-string">\` و\`</span><span class="hljs-title class_">Item</span><span class="hljs-string">\` خاصيتين من المكوّن \`</span><span class="hljs-title class_">FlyOut</span><span class="hljs-string">\`، تمامًا كما فعلنا مع المكوّن \`</span><span class="hljs-title class_">Toggle</span><span class="hljs-string">\`.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">const</span> <span class="hljs-title class_">FlyOutContext</span> = <span class="hljs-title function_">createContext</span>();
<span class="hljs-keyword">function</span> <span class="hljs-title function_">FlyOut</span>(<span class="hljs-params">props</span>) {
<span class="hljs-keyword">const</span> [open, toggle] = <span class="hljs-title function_">useState</span>(<span class="hljs-literal">false</span>);
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">FlyOutContext.Provider</span> <span class="hljs-attr">value</span>=<span class="hljs-string">{{</span> <span class="hljs-attr">open</span>, <span class="hljs-attr">toggle</span> }}&gt;</span>
{props.children}
<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOutContext.Provider</span>&gt;</span></span>
);
}
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Toggle</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> { open, toggle } = <span class="hljs-title function_">useContext</span>(<span class="hljs-title class_">FlyOutContext</span>);
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">onClick</span>=<span class="hljs-string">{()</span> =&gt;</span> toggle(!open)}&gt;
<span class="hljs-tag">&lt;<span class="hljs-name">Icon</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
);
}
<span class="hljs-keyword">function</span> <span class="hljs-title function_">List</span>(<span class="hljs-params">{ children }</span>) {
<span class="hljs-keyword">const</span> { open } = <span class="hljs-title function_">useContext</span>(<span class="hljs-title class_">FlyOutContext</span>);
<span class="hljs-keyword">return</span> open &amp;&amp; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span>{children}<span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span>;
}
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Item</span>(<span class="hljs-params">{ children }</span>) {
<span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span>{children}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span></span>;
}
<span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">Toggle</span> = <span class="hljs-title class_">Toggle</span>;
<span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">List</span> = <span class="hljs-title class_">List</span>;
<span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">Item</span> = <span class="hljs-title class_">Item</span>;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يمكننا الآن استخدامها كخصائص على المكوّن \`</span><span class="hljs-title class_">FlyOut</span><span class="hljs-string">\`! وفي حالتنا هذه نريد عرض خيارين للمستخدم: **تعديل (Edit)** و**حذف (Delete)**. لنُنشئ \`</span><span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">List</span><span class="hljs-string">\` يعرض مكوّنَي \`</span><span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">Item</span><span class="hljs-string">\`، أحدهما لخيار **تعديل (Edit)** والآخر لخيار **حذف (Delete)**.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">React</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">FlyOut</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./FlyOut&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">FlyoutMenu</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">FlyOut</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Toggle</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.List</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Item</span>&gt;</span>Edit<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.Item</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Item</span>&gt;</span>Delete<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.Item</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.List</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

ممتاز! لقد أنشأنا للتو مكوّن \`</span><span class="hljs-title class_">FlyOut</span><span class="hljs-string">\` كاملًا من دون إضافة أي حالة (state) في \`</span><span class="hljs-title class_">FlyOutMenu</span><span class="hljs-string">\` نفسه!

\`</span>index.<span class="hljs-property">js</span><span class="hljs-string">\` · \`</span><span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">js</span><span class="hljs-string">\` · \`</span><span class="hljs-title class_">FlyoutMenu</span>.<span class="hljs-property">js</span><span class="hljs-string">\` · \`</span><span class="hljs-title class_">Images</span>.<span class="hljs-property">js</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">React</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;./styles.css&quot;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">FlyOut</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./FlyOut&quot;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">FlyoutMenu</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">FlyOut</span>&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Toggle</span> /&gt;</span>
      <span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.List</span>&gt;</span>
        <span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Item</span>&gt;</span>Edit<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.Item</span>&gt;</span>
        <span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Item</span>&gt;</span>Delete<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.Item</span>&gt;</span>
      <span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.List</span>&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut</span>&gt;</span></span>
  );
}
</code></pre>
<p><a href="https://codesandbox.io/embed/provider-pattern-2-ck29r">افتح CodeSandbox</a></p>
<p>النمط المركّب ممتاز عندما تبني مكتبة مكوّنات. وسترى هذا النمط كثيرًا عند استخدام مكتبات واجهة المستخدم مثل <a href="https://react.semantic-ui.com/modules/dropdown/#types-dropdown">Semantic UI</a>.</p>
<h2 id="reactchildrenmap"><a href="https://reactjs.org/docs/react-api.html#reactchildrenmap"><code>React.Children.map</code></a></h2>
<p>يمكننا أيضًا تنفيذ نمط المكوّنات المركّبة عبر المرور على أبناء المكوّن (mapping over). يمكننا إضافة قيمتَي <code>open</code> و<code>toggle</code> إلى هذه العناصر، عبر <a href="https://reactjs.org/docs/react-api.html#cloneelement">استنساخها (cloning)</a> مع الخصائص (props) الإضافية.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">FlyOut</span>(<span class="hljs-params">props</span>) {
<span class="hljs-keyword">const</span> [open, toggle] = <span class="hljs-title class_">React</span>.<span class="hljs-title function_">useState</span>(<span class="hljs-literal">false</span>);
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
{React.Children.map(props.children, (child) =&gt;
React.cloneElement(child, { open, toggle })
)}
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يتم استنساخ جميع المكوّنات الفرعية، ويُمرَّر إليها قيمتا \`</span>open<span class="hljs-string">\` و\`</span>toggle<span class="hljs-string">\`. وبدلًا من الحاجة إلى استخدام واجهة Context API كما في المثال السابق، أصبح بإمكاننا الوصول إلى هاتين القيمتين عبر \`</span>props<span class="hljs-string">\`.

\`</span>index.<span class="hljs-property">js</span><span class="hljs-string">\` · \`</span><span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">js</span><span class="hljs-string">\` · \`</span><span class="hljs-title class_">FlyoutMenu</span>.<span class="hljs-property">js</span><span class="hljs-string">\` · \`</span><span class="hljs-title class_">Images</span>.<span class="hljs-property">js</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">React</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Icon</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./Icon&quot;</span>;

<span class="hljs-keyword">const</span> <span class="hljs-title class_">FlyOutContext</span> = <span class="hljs-title class_">React</span>.<span class="hljs-title function_">createContext</span>();

<span class="hljs-keyword">export</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">FlyOut</span>(<span class="hljs-params">props</span>) {
  <span class="hljs-keyword">const</span> [open, toggle] = <span class="hljs-title class_">React</span>.<span class="hljs-title function_">useState</span>(<span class="hljs-literal">false</span>);

<span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
      {React.Children.map(props.children, child =&gt;
        React.cloneElement(child, { open, toggle })
      )}
    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
  );
}

<span class="hljs-keyword">function</span> <span class="hljs-title function_">Toggle</span>(<span class="hljs-params"></span>) {
  <span class="hljs-keyword">const</span> { open, toggle } = <span class="hljs-title class_">React</span>.<span class="hljs-title function_">useContext</span>(<span class="hljs-title class_">FlyOutContext</span>);

<span class="hljs-keyword">return</span> (
    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;flyout-btn&quot;</span> <span class="hljs-attr">onClick</span>=<span class="hljs-string">{()</span> =&gt;</span> toggle(!open)}&gt;
      <span class="hljs-tag">&lt;<span class="hljs-name">Icon</span> /&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
  );
}

<span class="hljs-keyword">function</span> <span class="hljs-title function_">List</span>(<span class="hljs-params">{ children }</span>) {
  <span class="hljs-keyword">const</span> { open } = <span class="hljs-title class_">React</span>.<span class="hljs-title function_">useContext</span>(<span class="hljs-title class_">FlyOutContext</span>);
  <span class="hljs-keyword">return</span> open &amp;&amp; <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ul</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;flyout-list&quot;</span>&gt;</span>{children}<span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span>;
}

<span class="hljs-keyword">function</span> <span class="hljs-title function_">Item</span>(<span class="hljs-params">{ children }</span>) {
  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">className</span>=<span class="hljs-string">&quot;flyout-item&quot;</span>&gt;</span>{children}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span></span>;
}

<span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">Toggle</span> = <span class="hljs-title class_">Toggle</span>;
<span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">List</span> = <span class="hljs-title class_">List</span>;
<span class="hljs-title class_">FlyOut</span>.<span class="hljs-property">Item</span> = <span class="hljs-title class_">Item</span>;
</code></pre>
<p><a href="https://codesandbox.io/embed/provider-pattern-2-j9l1k">افتح CodeSandbox</a></p>
<h2 id="المميزات">المميزات</h2>
<p>تدير المكوّنات المركّبة حالتها الداخلية الخاصة، وتشاركها بين عدة مكوّنات فرعية. وعندما ننفّذ مكوّنًا مركّبًا، لا نضطر للقلق بشأن إدارة الحالة بأنفسنا.</p>
<p>وعند استيراد مكوّن مركّب، لا نضطر إلى استيراد المكوّنات الفرعية المتاحة على ذلك المكوّن بشكل صريح.</p>
<blockquote>
<p><strong>ملاحظة (React 18+):</strong> يظل نمط المكوّنات المركّبة باستخدام واجهة Context API في React نمطًا <strong>موصى به</strong> للمكوّنات المرتبطة التي تتشارك الحالة. والتنفيذ باستخدام الخطّافات (Hooks) (<code>useState</code>، <code>useContext</code>) حديث ويتوافق مع أفضل الممارسات الحالية. وعند استخدام السياق، تجنّب عمليات إعادة العرض (re-render) غير الضرورية بعدم إعادة إنشاء قيم السياق في كل عرض. وفي السيناريوهات المعقدة، يمكنك تحسين الأداء عبر التخزين المؤقت (memoization) لقيمة السياق أو عبر تقسيم السياق (مثلًا: سياق للقيمة المنطقية <code>open</code> وآخر لدالة <code>toggle</code>). والنمط متوافق تمامًا مع ميزات React القادمة مثل مكوّنات الخادم (Server Components) — يكفي فقط أن تكون مزوّدات السياق والمستهلكون جميعها إمّا مكوّنات خادم أو مكوّنات عميل حسب الحاجة.</p>
</blockquote>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">FlyOut</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./FlyOut&quot;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">FlyoutMenu</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">FlyOut</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Toggle</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.List</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Item</span>&gt;</span>Edit<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.Item</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Item</span>&gt;</span>Delete<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.Item</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.List</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

## العيوب

عند استخدام \`</span><span class="hljs-title class_">React</span>.<span class="hljs-property">Children</span>.<span class="hljs-property">map</span><span class="hljs-string">\` لتوفير القيم، يصبح تداخل المكوّنات محدودًا. فالأبناء *المباشرة* فقط للمكوّن الأب هي التي ستحصل على الخصائص \`</span>open<span class="hljs-string">\` و\`</span>toggle<span class="hljs-string">\`، ما يعني أننا لا يمكننا تغليف أي من هذه المكوّنات داخل مكوّن آخر.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">FlyoutMenu</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">FlyOut</span>&gt;</span>
{/* This breaks */}
<span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Toggle</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.List</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Item</span>&gt;</span>Edit<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.Item</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FlyOut.Item</span>&gt;</span>Delete<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.Item</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut.List</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">FlyOut</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

استنساخ عنصر عبر \`</span><span class="hljs-title class_">React</span>.<span class="hljs-property">cloneElement</span><span class="hljs-string">\` يقوم بدمج سطحي. فالخصائص الموجودة أصلًا ستُدمج مع الخصائص الجديدة التي نمرّرها. وقد ينتهي هذا إلى تعارض في التسمية إذا كانت خاصية موجودة بالفعل تحمل الاسم نفسه مثل الخصائص التي نمرّرها إلى الدالة \`</span><span class="hljs-title class_">React</span>.<span class="hljs-property">cloneElement</span><span class="hljs-string">\`. وبما أن الدمج سطحي، فإن قيمة تلك الخاصية ستُستبدل بأحدث قيمة نمرّرها.

## المراجع

- [Render Props - React](https://reactjs.org/docs/render-props.htm)
- [React Hooks: Compound Components - Kent C. Dodds](https://kentcdodds.com/blog/compound-components-with-react-hooks)
</span></code></pre>
`,e={book:s,chapter:a,chapterTitle:n,slug:l,title:p,headings:t,html:c};export{s as book,a as chapter,n as chapterTitle,e as default,t as headings,c as html,l as slug,p as title};
