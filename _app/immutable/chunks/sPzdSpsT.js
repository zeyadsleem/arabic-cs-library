const s="kinney",e="visual-studio-code",a="Visual Studio Code",t="vscode-emmet-solutions",n="Emmet في Visual Studio Code: الحلول",i=[{depth:2,id:"basic-paragraph-فقرة-أساسية",text:"Basic Paragraph (فقرة أساسية)"},{depth:2,id:"simple-unordered-list-قائمة-غير-مرتبة-بسيطة",text:"Simple Unordered List (قائمة غير مرتّبة بسيطة)"},{depth:2,id:"image-element-with-attributes-عنصر-صورة-مع-خصائص",text:"Image Element with Attributes (عنصر صورة مع خصائص)"},{depth:2,id:"nested-div-structure-بنية-div-متداخلة",text:"Nested Div Structure (بنية div متداخلة)"},{depth:2,id:"header-with-navigation-ترويسة-مع-تنقل",text:"Header with Navigation (ترويسة مع تنقّل)"}],l=`<p>إليك بعض الحلول الممكنة <a href="https://stevekinney.com/courses/visual-studio-code/vscode-emmet-exercises">لهذه التمارين</a>.</p>
<h2 id="basic-paragraph-فقرة-أساسية"><bdi>Basic Paragraph </bdi>(فقرة أساسية)</h2>
<pre><code class="language-css"><span class="hljs-selector-tag">p</span>{Hello, world!}
</code></pre>
<p>عبارة كلاسيكية — يمكنك استبدال النص بأي شيء يروق لك.</p>
<h2 id="simple-unordered-list-قائمة-غير-مرتبة-بسيطة"><bdi>Simple Unordered List </bdi>(قائمة غير مرتّبة بسيطة)</h2>
<pre><code class="language-css"><span class="hljs-selector-tag">ul</span>&gt;<span class="hljs-selector-tag">li</span>{Item}*<span class="hljs-number">3</span>
</code></pre>
<p>يمنحك هذا ثلاثة عناصر قائمة تهتف «Item» — مثالي عندما تحتاج إلى تكرار بسيط.</p>
<h2 id="image-element-with-attributes-عنصر-صورة-مع-خصائص"><bdi>Image Element with Attributes </bdi>(عنصر صورة مع خصائص)</h2>
<pre><code class="language-css"><span class="hljs-selector-tag">img</span><span class="hljs-selector-attr">[src=<span class="hljs-string">&#x27;image.jpg&#x27;</span>]</span><span class="hljs-selector-attr">[alt=<span class="hljs-string">&#x27;Placeholder Image&#x27;</span>]</span>
</code></pre>
<p>لا زخرفة هنا: وسم صورة مع المصدر والنص البديل. إنه مثل الزيّ الأساسي لصور HTML.</p>
<h2 id="nested-div-structure-بنية-div-متداخلة"><bdi>Nested Div Structure </bdi>(بنية div متداخلة)</h2>
<pre><code class="language-css"><span class="hljs-selector-tag">div</span>&gt;<span class="hljs-selector-tag">div</span>
</code></pre>
<p>div أب يحوي div ابنًا. الأمر بسيط كتداخل آمالك في حلم.</p>
<h2 id="header-with-navigation-ترويسة-مع-تنقل"><bdi>Header with Navigation </bdi>(ترويسة مع تنقّل)</h2>
<pre><code class="language-css"><span class="hljs-selector-tag">header</span>&gt;<span class="hljs-selector-tag">nav</span>&gt;<span class="hljs-selector-tag">ul</span>&gt;<span class="hljs-selector-tag">li</span>*<span class="hljs-number">2</span>
</code></pre>
<p>ترويسة مع nav يلتفّ حول قائمة من عنصرين. إنه تخطيط مصغّر بأبسط ما يكون.</p>
`,d={book:s,chapter:e,chapterTitle:a,slug:t,title:n,headings:i,html:l};export{s as book,e as chapter,a as chapterTitle,d as default,i as headings,l as html,t as slug,n as title};
