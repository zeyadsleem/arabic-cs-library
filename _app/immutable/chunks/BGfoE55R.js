const s="kinney",a="visual-studio-code",n="Visual Studio Code",t="vscode-snippets-solutions",p="حلول تمارين مقاطع الشيفرة في Visual Studio Code",l=[{depth:2,id:"basic-function-دالة-أساسية-بسيطة",text:"Basic Function (دالة أساسية بسيطة)"},{depth:2,id:"arrow-function-دالة-سهمية-مختصرة",text:"Arrow Function (دالة سهمية مختصرة)"},{depth:2,id:"async-function-دالة-غير-متزامنة",text:"Async Function (دالة غير متزامنة)"},{depth:2,id:"basic-class-صنف-أساسي-بسيط",text:"Basic Class (صنف أساسي بسيط)"},{depth:2,id:"class-method-تابع-داخل-الصنف",text:"Class Method (تابع داخل الصنف)"},{depth:2,id:"private-property-خاصية-خاصة-بالصنف",text:"Private Property (خاصية خاصة بالصنف)"},{depth:2,id:"basic-import-استيراد-أساسي-بسيط",text:"Basic Import (استيراد أساسي بسيط)"},{depth:2,id:"import-all-استيراد-كل-الصادرات",text:"Import All (استيراد كل الصادرات)"},{depth:2,id:"type-alias-اسم-نوع-بديل",text:"Type Alias (اسم نوع بديل)"},{depth:2,id:"promise-كائن-الوعد",text:"Promise (كائن الوعد)"},{depth:2,id:"basic-workspace-request-طلب-workspace-أساسي",text:"Basic Workspace Request (طلب Workspace أساسي)"},{depth:2,id:"import-default-export-استيراد-التصدير-الافتراضي-للملف",text:"Import Default Export (استيراد التصدير الافتراضي للملف)"},{depth:2,id:"basic-express-route-مسار-أساسي-في-express",text:"Basic Express Route (مسار أساسي في Express)"},{depth:2,id:"basic-react-component-مكون-أساسي-في-react",text:"Basic React Component (مكوّن أساسي في React)"},{depth:2,id:"file-header-snippet-مقطع-ترويسة-الملف",text:"File Header Snippet (مقطع ترويسة الملف)"},{depth:2,id:"transform-to-uppercase-التحويل-إلى-أحرف-كبيرة",text:"Transform to Uppercase (التحويل إلى أحرف كبيرة)"},{depth:2,id:"surround-with-trycatch-الإحاطة-بـ-trycatch",text:"Surround with try…catch (الإحاطة بـ try…catch)"}],u=`<p>في ما يلي بعض الحلول الممكنة <a href="https://stevekinney.com/courses/visual-studio-code/vscode-snippet-exercises">لهذه التمارين حول إنشاء المقاطع في Visual Studio Code</a>.</p>
<h2 id="basic-function-دالة-أساسية-بسيطة"><bdi>Basic Function </bdi>(دالة أساسية بسيطة)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Basic Function&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;func&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;function \${1:functionName}(\${2:parameters}): \${3:returnType} {&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;\\t\${4}&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;}&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Basic function declaration&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="arrow-function-دالة-سهمية-مختصرة"><bdi>Arrow Function </bdi>(دالة سهمية مختصرة)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Arrow Function&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;arrfunc&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;const \${1:variableName} = (\${2:parameters}): \${3:returnType} =&gt; {&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;\\t\${4}&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;};&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Basic arrow function declaration&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="async-function-دالة-غير-متزامنة"><bdi>Async Function </bdi>(دالة غير متزامنة)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Async Function&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;asyncfunc&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
      <span class="hljs-string">&quot;async function \${1:functionName}(\${2:parameters}): Promise&lt;\${3:returnType}&gt; {&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\t\${4}&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;}&quot;</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Asynchronous function declaration&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="basic-class-صنف-أساسي-بسيط"><bdi>Basic Class </bdi>(صنف أساسي بسيط)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Basic Class&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;class&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;class \${1:ClassName} {&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;\\tconstructor(\${2:parameters}) {&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;\\t\\t\${3}&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;\\t}&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;}&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Basic class declaration&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="class-method-تابع-داخل-الصنف"><bdi>Class Method </bdi>(تابع داخل الصنف)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Class Method&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;classmethod&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;public \${1:methodName}(\${2:parameters}): \${3:returnType} {&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;\\t\${4}&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;}&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Public method within a class&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="private-property-خاصية-خاصة-بالصنف"><bdi>Private Property </bdi>(خاصية خاصة بالصنف)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Private Property&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;privateprop&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;private \${1:propertyName}: \${2:propertyType};&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Private property declaration in a class&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="basic-import-استيراد-أساسي-بسيط"><bdi>Basic Import </bdi>(استيراد أساسي بسيط)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Basic Import&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;import&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;import { \${1:module} } from &#x27;\${2:path}&#x27;;&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Basic import statement&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="import-all-استيراد-كل-الصادرات"><bdi>Import All </bdi>(استيراد كل الصادرات)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Import All&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;importall&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;import * as \${1:alias} from &#x27;\${2:path}&#x27;;&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Import all modules with an alias&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="type-alias-اسم-نوع-بديل"><bdi>Type Alias </bdi>(اسم نوع بديل)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Type Alias&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;typealias&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;type \${1:TypeName} = \${2:Type};&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Type alias declaration&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="promise-كائن-الوعد"><bdi>Promise </bdi>(كائن الوعد)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Promise&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;promise&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;new Promise&lt;\${1:Type}&gt;((resolve, reject) =&gt; {&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;\\t\${2}&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;});&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Basic Promise structure&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="basic-workspace-request-طلب-workspace-أساسي"><bdi>Basic <code>Workspace</code> Request </bdi>(طلب <code>Workspace</code> أساسي)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Basic fetch Request&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;ffetch&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
      <span class="hljs-string">&quot;try {&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\tconst response = await fetch(&#x27;\${1:url}&#x27;, {&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\t\\tmethod: &#x27;\${2|POST,PUT,PATCH,DELETE,GET|}&#x27;,&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\t\\tbody: \${3:JSON.stringify(data)}&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\t});&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\tconst data = await response.json();&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\tconsole.log(data);&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;} catch (error) {&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\tconsole.error(&#x27;Error fetching data:&#x27;, error);&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;}&quot;</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Basic fetch request with error handling&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="import-default-export-استيراد-التصدير-الافتراضي-للملف"><bdi>Import Default Export </bdi>(استيراد التصدير الافتراضي للملف)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Import Default Export&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;importdef&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;import \${1:defaultExport} from &#x27;\${2:modulePath}&#x27;;&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Import default export&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="basic-express-route-مسار-أساسي-في-express"><bdi>Basic Express Route </bdi>(مسار أساسي في Express)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Basic Express Route&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;expressroute&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
      <span class="hljs-string">&quot;app.\${1|get,post,put,patch,delete|}(&#x27;\${2:path}&#x27;, (req: Request, res: Response, next: NextFunction) =&gt; {&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\t\${3}&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\tres.send(&#x27;\${4:Hello World!}&#x27;);&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;});&quot;</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Basic Express route handler&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="basic-react-component-مكون-أساسي-في-react"><bdi>Basic React Component </bdi>(مكوّن أساسي في React)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Basic React Component&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;rc&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
      <span class="hljs-string">&quot;import React from &#x27;react&#x27;;&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;interface \${1:Props} {}&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;const \${2:ComponentName}: React.FC&lt;\${1:Props}&gt; = ({}) =&gt; {&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\treturn (&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\t\\t&lt;div&gt;&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\t\\t\\t\${3}&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\t\\t&lt;/div&gt;&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;\\t);&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;};&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;export default \${2:ComponentName};&quot;</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Basic functional React component&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="file-header-snippet-مقطع-ترويسة-الملف"><bdi>File Header Snippet </bdi>(مقطع ترويسة الملف)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;File Header Snippet&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;fileheader&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
      <span class="hljs-string">&quot;/**&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot; * File: $TM_FILENAME&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot; * Date: $CURRENT_YEAR-$CURRENT_MONTH-$CURRENT_DATE&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot; */&quot;</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Standard file header comment&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="transform-to-uppercase-التحويل-إلى-أحرف-كبيرة"><bdi>Transform to Uppercase </bdi>(التحويل إلى أحرف كبيرة)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Transform to Uppercase&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;toupper&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
      <span class="hljs-string">&quot;const originalWord = \\&quot;\${1:word}\\&quot;;&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-string">&quot;const upperCaseWord = \\&quot;\${1/(.*)/\${1:/upcase}/}\\&quot;;&quot;</span>
    <span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Transform placeholder text to uppercase&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="surround-with-trycatch-الإحاطة-بـ-trycatch"><bdi>Surround with <code>try…catch</code> </bdi>(الإحاطة بـ <code>try…catch</code>)</h2>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;Surround with try/catch&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span>
    <span class="hljs-attr">&quot;prefix&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;trycatch&quot;</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;body&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">&quot;try {&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;\\t$TM_SELECTED_TEXT&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;} catch (error) {&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;\\tconsole.error(error);&quot;</span><span class="hljs-punctuation">,</span> <span class="hljs-string">&quot;}&quot;</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span>
    <span class="hljs-attr">&quot;description&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Wrap selected code with try/catch&quot;</span>
  <span class="hljs-punctuation">}</span>
<span class="hljs-punctuation">}</span>
</code></pre>
`,c={book:s,chapter:a,chapterTitle:n,slug:t,title:p,headings:l,html:u};export{s as book,a as chapter,n as chapterTitle,c as default,l as headings,u as html,t as slug,p as title};
