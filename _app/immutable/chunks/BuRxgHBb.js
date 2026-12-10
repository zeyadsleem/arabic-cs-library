const s="patterns-dev",a="vanilla",n="أنماط JavaScript",t="virtual-lists",l="افتراضية القوائم (List Virtualization)",p=[{depth:2,id:"كيف-تعمل-افتراضية-القوائم",text:"كيف تعمل افتراضية القوائم؟"},{depth:2,id:"بديل-أصغر-لـ-react-virtualized",text:"بديل أصغر لـ react-virtualized"},{depth:3,id:"القائمة",text:"القائمة"}],e=`<p>في هذا الدليل، سنناقش افتراضية القوائم (list virtualization)، المعروفة أيضًا باسم النوافذ (windowing). الفكرة هي عرض الصفوف المرئية فقط من قائمة ديناميكية بدلًا من القائمة كاملة. وتكون الصفوف المعروضة جزءًا صغيرًا فقط، مع تحريك الجزء المرئي (النافذة) عندما يمرر المستخدم. ويمكن أن يحسّن هذا أداء العرض (rendering performance).</p>
<p>إذا كنت تستخدم React وتحتاج إلى <strong>عرض قائمة كبيرة من البيانات بكفاءة</strong>، فقد تكون على دراية بـ <a href="https://bvaughn.github.io/react-virtualized/">react-virtualized</a>. هذه مكتبة نوافذ أنشأها <a href="https://twitter.com/brian_d_vaughn">Brian Vaughn</a>، وتعرض العناصر المرئية فقط داخل قائمة قابلة للتمرير. هذا يعني أنك لا تدفع تكلفة عرض آلاف الصفوف مرة واحدة. ويرافق هذا الدليل <a href="https://www.youtube.com/embed/QhPn6hLGljU">فيديو</a> عن افتراضية القوائم باستخدام react-window.</p>
<h2 id="كيف-تعمل-افتراضية-القوائم">كيف تعمل افتراضية القوائم؟</h2>
<ul> تعني «افتراضية» قائمة العناصر **الحفاظ على نافذة** و**تحريك هذه النافذة حول القائمة**. تعمل النوافذ في react-virtualized بطريقتين:
<ul>
<li>وجود عنصر DOM صغير (مثل \`\`) بموضع نسبي (النافذة)</li>
<li>وجود عنصر DOM كبير للتمرير</li>
<li>وضع عناصر DOM داخل الحاوية بموضع مطلق، وضبط أنماط <code>top</code> و<code>left</code> و<code>width</code> و<code>height</code>.</li>
</ul>
<p>بدلًا من عرض آلاف العناصر دفعة واحدة، وهو ما قد يبطئ العرض الأولي أو يؤثر في أداء التمرير، <strong>ركز الافتراضية على عرض العناصر المرئية للمستخدم فقط</strong>.</p>
<p>يمكن أن يساعد ذلك في الحفاظ على سرعة عرض القوائم على الأجهزة متوسطة الأدئة ومنخفضة المواصفات. يمكنك جلب عناصر وعرضها أكثر مع تمرير المستخدم، مع تفريغ العناصر السابقة واستبدالها بأخرى جديدة.</p>
<h2 id="بديل-أصغر-لـ-react-virtualized">بديل أصغر لـ react-virtualized</h2>
<p><a href="https://react-window.now.sh/">react-window</a> هو إعادة كتابة لـ react-virtualized من المؤلف نفسه، ويهدف إلى أن يكون <strong>أصغر</strong> وأسرع وأكثر <a href="https://developers.google.com/web/fundamentals/performance/optimizing-javascript/tree-shaking/">قابلية لإزالة الشيفرة الميتة</a>.</p>
<p>في مكتبة قابلة لإزالة الشيفرة الميتة، يعتمد الحجم على واجهات API التي تختار استخدامها. لوحظ توفير نحو 20–30KB بعد الضغط عند استخدامه بدلًا من react-virtualized:</p>
<p>واجهات API في الحزمتين متشابهة، ويميل react-window إلى البساطة عند اختلافهما. تتضمن مكوّنات react-window:</p>
<h3 id="القائمة">القائمة</h3>
<p>تعرض القوائم <strong>قائمة نوافذ من العناصر</strong>، أي أن الصفوف المرئية فقط تظهر للمستخدم، مثل <a href="https://react-window.now.sh/#/examples/list/fixed-size">FixedSizeList</a> و<a href="https://react-window.now.sh/#/examples/list/variable-size">VariableSizeList</a>. تستخدم القوائم Grid داخليًا لعرض الصفوف وتمرير الخصائص إلى الشبكة الداخلية.</p>
<p><strong>عرض قائمة بيانات باستخدام React</strong></p>
<p>إليك مثالًا لعرض قائمة بيانات بسيطة (<code>itemsArray</code>) باستخدام React:</p>
<pre><code class="language-javascript"><span class="hljs-keyword">import</span> <span class="hljs-title class_">React</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">ReactDOM</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react-dom&quot;</span>;
<span class="hljs-keyword">const</span> itemsArray = [
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Drake&quot;</span> },
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Halsey&quot;</span> },
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Camillo Cabello&quot;</span> },
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Travis Scott&quot;</span> },
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Bazzi&quot;</span> },
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Flume&quot;</span> },
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Nicki Minaj&quot;</span> },
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Kodak Black&quot;</span> },
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Tyga&quot;</span> },
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Buno Mars&quot;</span> },
{ <span class="hljs-attr">name</span>: <span class="hljs-string">&quot;Lil Wayne&quot;</span> }, ...
]; <span class="hljs-comment">// our data</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Row</span> = (<span class="hljs-params">{ index, style }</span>) =&gt; (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">className</span>=<span class="hljs-string">{index</span> % <span class="hljs-attr">2</span> ? &quot;<span class="hljs-attr">ListItemOdd</span>&quot; <span class="hljs-attr">:</span> &quot;<span class="hljs-attr">ListItemEven</span>&quot;} <span class="hljs-attr">style</span>=<span class="hljs-string">{style}</span>&gt;</span>
{itemsArray[index].name}
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
);
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Example</span> = (<span class="hljs-params"></span>) =&gt; (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>
<span class="hljs-attr">style</span>=<span class="hljs-string">{{</span>
<span class="hljs-attr">height:</span> <span class="hljs-attr">150</span>,
<span class="hljs-attr">width:</span> <span class="hljs-attr">300</span>
}}
<span class="hljs-attr">class</span>=<span class="hljs-string">&quot;List&quot;</span>
&gt;</span>
{itemsArray.map((item, index) =&gt; Row({ index }))}
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
);
<span class="hljs-title class_">ReactDOM</span>.<span class="hljs-title function_">render</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Example</span> /&gt;</span></span>, <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">getElementById</span>(<span class="hljs-string">&quot;root&quot;</span>));<span class="hljs-string">\`\`</span><span class="hljs-string">\`

**عرض قائمة باستخدام react-window**

وهذا هو المثال نفسه باستخدام \`</span><span class="hljs-title class_">FixedSizeList</span><span class="hljs-string">\` من react-window، الذي يأخذ بعض الخصائص (\`</span>width<span class="hljs-string">\` و\`</span>height<span class="hljs-string">\` و\`</span>itemCount<span class="hljs-string">\` و\`</span>itemSize<span class="hljs-string">\`) ودالة عرض صف تُمرر كطفل:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">React</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">ReactDOM</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react-dom&quot;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">FixedSizeList</span> <span class="hljs-keyword">as</span> <span class="hljs-title class_">List</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react-window&quot;</span>;
<span class="hljs-keyword">const</span> itemsArray = [...]; <span class="hljs-comment">// our data</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Row</span> = (<span class="hljs-params">{ index, style }</span>) =&gt; (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">className</span>=<span class="hljs-string">{index</span> % <span class="hljs-attr">2</span> ? &quot;<span class="hljs-attr">ListItemOdd</span>&quot; <span class="hljs-attr">:</span> &quot;<span class="hljs-attr">ListItemEven</span>&quot;} <span class="hljs-attr">style</span>=<span class="hljs-string">{style}</span>&gt;</span>
{itemsArray[index].name}
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
);
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Example</span> = (<span class="hljs-params"></span>) =&gt; (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">List</span>
<span class="hljs-attr">className</span>=<span class="hljs-string">&quot;List&quot;</span>
<span class="hljs-attr">height</span>=<span class="hljs-string">{150}</span>
<span class="hljs-attr">itemCount</span>=<span class="hljs-string">{itemsArray.length}</span>
<span class="hljs-attr">itemSize</span>=<span class="hljs-string">{35}</span>
<span class="hljs-attr">width</span>=<span class="hljs-string">{300}</span>
&gt;</span>
{Row}
<span class="hljs-tag">&lt;/<span class="hljs-name">List</span>&gt;</span></span>
);
<span class="hljs-title class_">ReactDOM</span>.<span class="hljs-title function_">render</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Example</span> /&gt;</span></span>, <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">getElementById</span>(<span class="hljs-string">&quot;root&quot;</span>));<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يمكنك تجربة \`</span><span class="hljs-title class_">FixedSizeList</span><span class="hljs-string">\` على [CodeSandbox](https://codesandbox.io/s/github/bvaughn/react-window/tree/master/website/sandboxes/fixed-size-list-vertical).

### الشبكة

تعرض Grid **بيانات جدولية** مع افتراضية على المحورين الرأسي والأفقي، مثل [FizedSizeGrid](https://react-window.now.sh/#/examples/grid/fixed-size) و[VariableSizeGid](https://react-window.now.sh/#/examples/grid/variable-size). وتعرض فقط خلايا Grid اللازمة لملء نفسها وفق مواضع التمرير الحالية.


إذا أردنا عرض القائمة نفسها السابقة بتخطيط شبكي، مع افتراض أن مدخلاتنا مصفوفة متعددة الأبعاد، فيمكننا استخدام \`</span><span class="hljs-title class_">FixedSizeGrid</span><span class="hljs-string">\` كما يلي:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">React</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">ReactDOM</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react-dom&#x27;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">FixedSizeGrid</span> <span class="hljs-keyword">as</span> <span class="hljs-title class_">Grid</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react-window&#x27;</span>;
<span class="hljs-keyword">const</span> itemsArray = [
[{},{},{},...],
[{},{},{},...],
[{},{},{},...],
[{},{},{},...],
];
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Cell</span> = (<span class="hljs-params">{ columnIndex, rowIndex, style }</span>) =&gt; (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>
<span class="hljs-attr">className</span>=<span class="hljs-string">{</span>
<span class="hljs-attr">columnIndex</span> % <span class="hljs-attr">2</span>
? <span class="hljs-attr">rowIndex</span> % <span class="hljs-attr">2</span> === <span class="hljs-string">0</span>
? &#x27;<span class="hljs-attr">GridItemOdd</span>&#x27;
<span class="hljs-attr">:</span> &#x27;<span class="hljs-attr">GridItemEven</span>&#x27;
<span class="hljs-attr">:</span> <span class="hljs-attr">rowIndex</span> % <span class="hljs-attr">2</span>
? &#x27;<span class="hljs-attr">GridItemOdd</span>&#x27;
<span class="hljs-attr">:</span> &#x27;<span class="hljs-attr">GridItemEven</span>&#x27;
}
<span class="hljs-attr">style</span>=<span class="hljs-string">{style}</span>
&gt;</span>
{itemsArray[rowIndex][columnIndex].name}
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span>
);
<span class="hljs-keyword">const</span> <span class="hljs-title function_">Example</span> = (<span class="hljs-params"></span>) =&gt; (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Grid</span>
<span class="hljs-attr">className</span>=<span class="hljs-string">&quot;Grid&quot;</span>
<span class="hljs-attr">columnCount</span>=<span class="hljs-string">{5}</span>
<span class="hljs-attr">columnWidth</span>=<span class="hljs-string">{100}</span>
<span class="hljs-attr">height</span>=<span class="hljs-string">{150}</span>
<span class="hljs-attr">rowCount</span>=<span class="hljs-string">{5}</span>
<span class="hljs-attr">rowHeight</span>=<span class="hljs-string">{35}</span>
<span class="hljs-attr">width</span>=<span class="hljs-string">{300}</span>
&gt;</span>
{Cell}
<span class="hljs-tag">&lt;/<span class="hljs-name">Grid</span>&gt;</span></span>
);
<span class="hljs-title class_">ReactDOM</span>.<span class="hljs-title function_">render</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Example</span> /&gt;</span></span>, <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">getElementById</span>(<span class="hljs-string">&#x27;root&#x27;</span>));<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يمكنك أيضًا تجربة \`</span><span class="hljs-title class_">FixedSizeGrid</span><span class="hljs-string">\` على [CodeSandbox](https://codesandbox.io/s/github/bvaughn/react-window/tree/master/website/sandboxes/fixed-size-grid).

## أمثلة react-window الأكثر تفصيلًا

نفّذ [Scott Taylor](https://github.com/staylor) أداة [Pitchfork music reviews scraper](http://pitchfork.highforthis.com/) مفتوحة المصدر [(المصدر)](https://github.com/staylor/pitchfork-scraper) باستخدام \`</span>react-<span class="hljs-variable language_">window</span><span class="hljs-string">\` و\`</span><span class="hljs-title class_">FixedSizeGrid</span><span class="hljs-string">\`. وفيما يلي فيديو للتطبيق أثناء عمله:

يستخدم Pitchfork scraper مكتبة [react-window-infinite-loader](https://github.com/bvaughn/react-window-infinite-loader) ([عرض تجريبي](https://codesandbox.io/s/5wqo7z2np4))، التي تساعد على تقسيم مجموعات البيانات الكبيرة إلى أجزاء يمكن تحميلها عند التمرير إليها.

إليك مقطعًا من طريقة دمج react-window-infinite-loader في هذا التطبيق:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">React</span>, { <span class="hljs-title class_">Component</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react&#x27;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">FixedSizeGrid</span> <span class="hljs-keyword">as</span> <span class="hljs-title class_">Grid</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react-window&#x27;</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">InfiniteLoader</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react-window-infinite-loader&#x27;</span>;
...
<span class="hljs-title function_">render</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">InfiniteLoader</span>
<span class="hljs-attr">isItemLoaded</span>=<span class="hljs-string">{this.isItemLoaded}</span>
<span class="hljs-attr">loadMoreItems</span>=<span class="hljs-string">{this.loadMoreItems}</span>
<span class="hljs-attr">itemCount</span>=<span class="hljs-string">{this.state.count</span> + <span class="hljs-attr">1</span>}
&gt;</span>
{({ onItemsRendered, ref }) =&gt; (
<span class="hljs-tag">&lt;<span class="hljs-name">Grid</span>
<span class="hljs-attr">onItemsRendered</span>=<span class="hljs-string">{this.onItemsRendered(onItemsRendered)}</span>
<span class="hljs-attr">columnCount</span>=<span class="hljs-string">{COLUMN_SIZE}</span>
<span class="hljs-attr">columnWidth</span>=<span class="hljs-string">{180}</span>
<span class="hljs-attr">height</span>=<span class="hljs-string">{800}</span>
<span class="hljs-attr">rowCount</span>=<span class="hljs-string">{Math.max(this.state.count</span> / <span class="hljs-attr">COLUMN_SIZE</span>)}
<span class="hljs-attr">rowHeight</span>=<span class="hljs-string">{220}</span>
<span class="hljs-attr">width</span>=<span class="hljs-string">{1024}</span>
<span class="hljs-attr">ref</span>=<span class="hljs-string">{ref}</span>
&gt;</span>
{this.renderCell}
<span class="hljs-tag">&lt;/<span class="hljs-name">Grid</span>&gt;</span>
)}
<span class="hljs-tag">&lt;/<span class="hljs-name">InfiniteLoader</span>&gt;</span></span>
);
}
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

قد تجد [الالتزام](https://github.com/staylor/pitchfork-scraper/commit/d9bff69e332ad9de8351c67f4848fc7968209eff) الذي نقل التطبيق من \`</span>react-virtualized<span class="hljs-string">\` مفيدًا.

تتوفر أيضًا تنفيذات لـ Pitchfork scraper تستخدم \`</span><span class="hljs-title class_">FixedSizeList</span><span class="hljs-string">\` ([عرض تجريبي](https://node-ntdprbnulc.now.sh)، [عرض على Pixel](https://youtu.be/CImWBbBeQXU)):

وهذا مقطع من التنفيذ:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">InfiniteLoader</span>
<span class="hljs-attr">isItemLoaded</span>=<span class="hljs-string">{this.isItemLoaded}</span>
<span class="hljs-attr">loadMoreItems</span>=<span class="hljs-string">{this.loadMoreItems}</span>
<span class="hljs-attr">itemCount</span>=<span class="hljs-string">{this.state.count}</span>
&gt;</span>
{({ onItemsRendered, ref }) =&gt; (
<span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">FixedSizeList</span>
<span class="hljs-attr">itemCount</span>=<span class="hljs-string">{this.state.count}</span>
<span class="hljs-attr">itemSize</span>=<span class="hljs-string">{ROW_HEIGHT}</span>
<span class="hljs-attr">onItemsRendered</span>=<span class="hljs-string">{onItemsRendered}</span>
<span class="hljs-attr">height</span>=<span class="hljs-string">{this.state.height}</span>
<span class="hljs-attr">width</span>=<span class="hljs-string">{this.state.width}</span>
<span class="hljs-attr">ref</span>=<span class="hljs-string">{ref}</span>
&gt;</span>
{this.renderCell}
<span class="hljs-tag">&lt;/<span class="hljs-name">FixedSizeList</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span>
)}
<span class="hljs-tag">&lt;/<span class="hljs-name">InfiniteLoader</span>&gt;</span></span>
);<span class="hljs-string">\`\`</span><span class="hljs-string">\`

ماذا كانت احتياجاتنا أكثر تعقيدًا لحل افتراضية شبكية؟ وجدنا [The Movie Database](https://www.themoviedb.org/) و[تطبيق العرض](https://tmdb-viewer.surge.sh/) الذي استخدم react-virtualized وInfinite Loader في الداخل.

لم يستغرق [نقله](https://github.com/addyosmani/tmdb-viewer/blob/master/src/components/InfiniteMoviesList.js) إلى react-window وreact-window-infinite-loader وقتًا طويلًا، لكننا اكتشفنا أن بعض المكونات غير مدعومة بعد. ومع ذلك، كانت الوظيفة النهائية [قريبة جدًا](https://tmdb-viewer.firebaseapp.com/).

[](https://tmdb-viewer.firebaseapp.com/)

كانت المكونات الناقصة هي WindowScroller وAutoSizer، وسننظر إليها تاليًا.

\`</span><span class="hljs-string">\`\`</span>javascript
...
<span class="hljs-keyword">return</span> (
&lt;section&gt;
&lt;AutoSizer disableHeight&gt;
{({width}) =&gt; {
const {movies, hasMore} = this.props;
const rowCount = getRowsAmount(width, movies.length, hasMore);
...
return (
&lt;InfiniteLoader
ref={this.infiniteLoaderRef}
...
{({onRowsRendered, registerChild}) =&gt; (
&lt;WindowScroller&gt;
{({height, scrollTop}) =&gt; (\`\`\`

## ما الذي ينقص react-window؟

لا يملك react-window بعد واجهة API الكاملة الخاصة بـ react-virtualized، لذا راجع [وثائق المقارنة](https://github.com/bvaughn/react-window#how-is-react-window-different-from-react-virtualized) إذا كنت تفكر فيه. ما الذي ينقص؟

- [WindowScroller](https://github.com/bvaughn/react-virtualized/blob/master/docs/WindowScroller.md) — مكوّن في \`react-virtualized\` يتيح تمرير القوائم وفق مواضع تمرير النافذة. لا توجد حاليًا [خطط](https://github.com/bvaughn/react-window/issues/30) لتنفيذه في react-window، لذا ستحل المشكلة في userland.
- [AutoSizer](https://github.com/bvaughn/react-virtualized/blob/master/docs/AutoSizer.md) — HOC يتمدد ليملأ المساحة المتاحة ويضبط عرض وارتفاع الطفل تلقائيًا. نفّذ Brian هذا كحزمة [مستقلة](https://www.npmjs.com/package/react-virtualized-auto-sizer). اتبع [المشكلة](https://github.com/bvaughn/react-window/issues/5) لمعرفة آخر تحديث.
- [CellMeasurer](https://github.com/bvaughn/react-virtualized/blob/master/docs/CellMeasurer.md) — HOC يقيس محتوى الخلية تلقائيًا عبر عرضه بطريقة غير مرئية للمستخدم. اتبع [هنا](https://github.com/bvaughn/react-window/issues/6) للمناقشة.

ومع ذلك، وجدنا react-window كافيًا لمعظم احتياجاتنا بما يوفره افتراضيًا.

## التحسينات في منصة الويب

تدعم بعض المتصفحات الحديثة الآن خاصية [CSS content-visibility](https://web.dev/content-visibility/). تتيح \`content-visibility:auto\` تخطي عرض المحتوى خارج الشاشة ورسمه حتى الحاجة إليه. إذا كان لديك مستند HTML طويلًا مكلف العرض، فجرّب هذه الخاصية.

لعرض القوائم ذات المحتوى الديناميكي، ما زلت أنصح باستخدام مكتبة مثل react-window. يصعب أن تتغلب نسخة تستخدم \`content-visbility:hidden\` على نسخة تستخدم \`display:none\` بشدة أو إزالة عُقد DOM خارج الشاشة كما تفعل مكتبات افتراضية القوائم اليوم.

## قراءة إضافية

لمزيد من القراءة عن react-window وreact-virtualized، راجع:

- [عرض القوائم عالية الأداء باستخدام react-window](https://alligator.io/react/lists-with-react-window/)
- [إنشاء عروض React أكثر كفاءة باستخدام Windowing](https://www.youtube.com/watch?v=t4tuhg7b50I)
- [عرض القوائم باستخدام react-virtualized](https://css-tricks.com/rendering-lists-using-react-virtualized/)
- [عرض القوائم الكبيرة باستخدام react-virtualized](https://blog.logrocket.com/rendering-large-lists-with-react-virtualized-82741907a6b3)

![أثر افترافية القوائم: معدل إطارات أعلى مقارنةً بالعرض دفعة واحدة](/images/patterns-dev/vanilla-virtual-lists-0-frame_rate_10k_2x.webp)

![حجم حزمة react-virtualized (34 كيلوبايت مضغوطة) مقابل react-window (5 كيلوبايت)](/images/patterns-dev/vanilla-virtual-lists-1-bundlephobia_2x.webp)

![محلّل حزم Webpack يُظهر فرقاً يقارب 20 كيلوبايت](/images/patterns-dev/vanilla-virtual-lists-2-wbpa_2x.webp)

![عارض TMDB يعرض آلاف العناصر](/images/patterns-dev/vanilla-virtual-lists-3-tmdb_2x.webp)
</code></pre>
`,i={book:s,chapter:a,chapterTitle:n,slug:t,title:l,headings:p,html:e};export{s as book,a as chapter,n as chapterTitle,i as default,p as headings,e as html,t as slug,l as title};
