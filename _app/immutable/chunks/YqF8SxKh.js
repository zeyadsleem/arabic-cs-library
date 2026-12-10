const s="kinney",a="tailwind",n="Tailwind CSS",t="in-utility",e="أداة in-*",l=[{depth:2,id:"basic-usage-الاستخدام-الأساسي",text:"Basic Usage (الاستخدام الأساسي)"},{depth:2,id:"common-patterns-الأنماط-الشائعة",text:"Common Patterns (الأنماط الشائعة)"},{depth:3,id:"nested-hover-effects-تأثيرات-التمرير-المتداخلة",text:"Nested hover effects (تأثيرات التمرير المتداخلة)"},{depth:3,id:"form-field-focus-states-حالات-تركيز-حقول-النماذج",text:"Form field focus states (حالات تركيز حقول النماذج)"},{depth:2,id:"key-differences-from-group-الفروق-الجوهرية-مقارنة-بـ-group",text:"Key Differences from group (الفروق الجوهرية مقارنة بـ group)"},{depth:2,id:"when-to-use-each-متى-تستخدم-كلا-منهما",text:"When to Use Each (متى تستخدم كلًا منهما)"},{depth:2,id:"composability-قابلية-التركيب",text:"Composability (قابلية التركيب)"}],p=`<p>ينسّق <strong>variant (تنويع)</strong> <code>in-*</code> (الجديد في Tailwind 4) العناصر اعتمادًا على حالة <em>أي</em> <strong>ancestor (سلف)</strong>. لا حاجة إلى صنف <code>group</code>!</p>
<h2 id="basic-usage-الاستخدام-الأساسي"><bdi>Basic Usage </bdi>(الاستخدام الأساسي) <span class="content-anchor" id="basic-usage"></span></h2>
<p><em>الاستخدام الأساسي — المثال 1 — <a href="https://stevekinney.com/generated/playgrounds/626687c96f03213893ec6242ce64858f1228f399bfb3eb7680e8018fab709830.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
  <span class="hljs-comment">&lt;!-- No group class needed --&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">button</span>&gt;</span>
    <span class="hljs-tag">&lt;<span class="hljs-name">span</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;in-[:hover]:text-blue-500&quot;</span>&gt;</span> Changes when <span class="hljs-tag">&lt;<span class="hljs-name">em</span>&gt;</span>any<span class="hljs-tag">&lt;/<span class="hljs-name">em</span>&gt;</span> ancestor is hovered<span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
  <span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
<h2 id="common-patterns-الأنماط-الشائعة"><bdi>Common Patterns </bdi>(الأنماط الشائعة)</h2>
<h3 id="nested-hover-effects-تأثيرات-التمرير-المتداخلة"><bdi>Nested hover effects </bdi>(تأثيرات التمرير المتداخلة)</h3>
<p><em>تأثيرات التمرير المتداخلة — المثال 2 — <a href="https://stevekinney.com/generated/playgrounds/85103b389955a8491e59c55d0c6911443b635666e5406aa32420cad9acc4257b.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">article</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">h2</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;in-[:hover]:underline&quot;</span>&gt;</span>Title<span class="hljs-tag">&lt;/<span class="hljs-name">h2</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;in-[:hover]:text-gray-600&quot;</span>&gt;</span>Description<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">article</span>&gt;</span>
</code></pre>
<h3 id="form-field-focus-states-حالات-تركيز-حقول-النماذج"><bdi>Form field focus states </bdi>(حالات تركيز حقول النماذج)</h3>
<p><em>حالات تركيز حقول النماذج — المثال 3 — <a href="https://stevekinney.com/generated/playgrounds/686fc35f43b517b850ec9ec6c8fe9f00ab14792a39c5587faec0b473b7d47b3a.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">label</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">span</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;in-[:focus]:text-blue-600&quot;</span>&gt;</span>Email<span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
  <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;email&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>
</code></pre>
<h2 id="key-differences-from-group-الفروق-الجوهرية-مقارنة-بـ-group"><bdi>Key Differences from <code>group</code> </bdi>(الفروق الجوهرية مقارنة بـ <code>group</code>)</h2>
<table>
<thead>
<tr>
<th>الميزة</th>
<th><code>group</code></th>
<th><code>in-*</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>الحاجة إلى صنف للأب</td>
<td>نعم</td>
<td>لا</td>
</tr>
<tr>
<td>استهداف أب معيّن</td>
<td>نعم (بأسماء)</td>
<td>لا (أي أب)</td>
</tr>
<tr>
<td>التحكّم الدقيق</td>
<td>أكثر دقّة</td>
<td>أقلّ دقّة</td>
</tr>
</tbody>
</table>
<h2 id="when-to-use-each-متى-تستخدم-كلا-منهما"><bdi>When to Use Each </bdi>(متى تستخدم كلًا منهما)</h2>
<p>استخدم <code>in-*</code> عندما:</p>
<ul>
<li>تريد تفاعلات بسيطة مع حالة الأب</li>
<li>لا تحتاج إلى التمييز بين آباء مختلفين</li>
<li>تريد <strong>markup (ترميزًا)</strong> أنظف</li>
</ul>
<p>استخدم <code>group</code> عندما:</p>
<ul>
<li>تحتاج إلى استهداف أب معيّن</li>
<li>لديك عناصر تفاعلية متداخلة</li>
<li>تحتاج إلى مجموعات مسمّاة من أجل الوضوح</li>
</ul>
<h2 id="composability-قابلية-التركيب"><bdi>Composability </bdi>(قابلية التركيب)</h2>
<p>اجمعه مع variants أخرى:</p>
<p><em>قابلية التركيب — المثال 4 — <a href="https://stevekinney.com/generated/playgrounds/9f564618d5f7ddd0f249fc6dbcb74021d815a748f8b6054a5892f15d81ec52e7.html">افتح المثال</a></em></p>
<pre><code class="language-html"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;in-[:focus]:not-[:disabled]:ring-2&quot;</span>&gt;</span>...<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
</code></pre>
`,c={book:s,chapter:a,chapterTitle:n,slug:t,title:e,headings:l,html:p};export{s as book,a as chapter,n as chapterTitle,c as default,l as headings,p as html,t as slug,e as title};
