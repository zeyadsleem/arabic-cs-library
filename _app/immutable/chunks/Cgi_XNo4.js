const o="ocaml-manual",e="ch33",s="مكتبة str: التعابير النمطية ومعالجة السلاسل",t="index",c="33 The str library: regular expressions and string processing (مكتبة str: التعابير النمطية ومعالجة السلاسل)",n=[],r=`<h1><bdi>33 The str library: regular expressions and string processing </bdi>(مكتبة str: التعابير النمطية ومعالجة السلاسل)</h1>
<p>توفّر مكتبة <code>str</code> دوال عالية المستوى لمعالجة السلاسل، بعضها قائم على التعابير النمطية. والغرض منها دعم نوع معالجة الملفات الذي يُجرى عادةً بلغات البرمجة النصية مثل <code>awk</code> أو <code>perl</code> أو <code>sed</code>.</p>
<p>ويجب ربط البرامج التي تستعمل مكتبة <code>str</code> على النحو التالي:</p>
<pre><code class="language-text">        ocamlc other options -I +str str.cma other files
        ocamlopt other options  -I +str str.cmxa other files
</code></pre>
<p>ولااستعمال مكتبة <code>str</code> استعمالًا تفاعليًا، افعل ما يلي:</p>
<pre><code class="language-text">        ocamlmktop -o mytop str.cma
        ./mytop
</code></pre>
<p>أو (إذا كان الربط الدينامي لمكتبات C مدعومًا على منصّتك) ابدأ <code>ocaml</code> واكتب</p>
<pre><code class="language-ocaml"># #directory <span class="hljs-string">&quot;+str&quot;</span>;;

# #load  <span class="hljs-string">&quot;str.cma&quot;</span>;;
</code></pre>
<ul>
<li>الوحدة <code>Str</code>: التعابير النمطية ومعالجة السلاسل</li>
</ul>
`,a={book:o,chapter:e,chapterTitle:s,slug:t,title:c,headings:n,html:r};export{o as book,e as chapter,s as chapterTitle,a as default,n as headings,r as html,t as slug,c as title};
