const n="kinney",t="visual-studio-code",e="Visual Studio Code",s="debugging-web-applications",a="تنقيح تطبيقات الويب",o=[{depth:2,id:"add-the-configuration-إضافة-الإعداد",text:"Add the Configuration (إضافة الإعداد)"},{depth:2,id:"run-the-application-تشغيل-التطبيق",text:"Run the application (تشغيل التطبيق)"},{depth:2,id:"example-debugging-scenarios-أمثلة-على-سيناريوهات-التنقيح",text:"Example Debugging Scenarios (أمثلة على سيناريوهات التنقيح)"},{depth:3,id:"debugging-additem-تنقيح-additem",text:"Debugging addItem (تنقيح addItem)"},{depth:3,id:"debugging-calculatetotal-تنقيح-calculatetotal",text:"Debugging calculateTotal (تنقيح calculateTotal)"},{depth:3,id:"debugging-removeitem-تنقيح-removeitem",text:"Debugging removeItem (تنقيح removeItem)"},{depth:3,id:"debugging-the-useeffect-تنقيح-useeffect",text:"Debugging the useEffect (تنقيح useEffect)"},{depth:3,id:"inspecting-react-component-state-فحص-حالة-مكونات-react",text:"Inspecting React component state (فحص حالة مكوّنات React)"}],c=`<p>يمكنك أيضًا الإرفاق بتطبيقات الويب قيد التشغيل بسهولة عبر Visual Studio Code.</p>
<h2 id="add-the-configuration-إضافة-الإعداد"><bdi>Add the Configuration </bdi>(إضافة الإعداد)</h2>
<p><strong>أضف إعداد تشغيل للتنقيح إلى <code>.vscode/launch.json</code>:</strong> إن لم يكن مجلد <code>.vscode</code> موجودًا فأنشئه، ثم أنشئ ملف <code>launch.json</code>.</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;version&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;0.2.0&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;configurations&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span>
    <span class="hljs-punctuation">{</span>
      <span class="hljs-attr">&quot;type&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;chrome&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;request&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;launch&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;name&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;Launch Chrome against localhost&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;url&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;http://localhost:5173&quot;</span><span class="hljs-punctuation">,</span>
      <span class="hljs-attr">&quot;webRoot&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;\${workspaceFolder}&quot;</span>
    <span class="hljs-punctuation">}</span>
  <span class="hljs-punctuation">]</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<h2 id="run-the-application-تشغيل-التطبيق"><bdi>Run the application </bdi>(تشغيل التطبيق)</h2>
<ul>
<li>في الطرفية، شغّل <code>npm run dev</code>.</li>
<li>في عرض Debug في Visual Studio Code، اختر “Launch Chrome against localhost” (أو “Launch Edge against localhost”) واضغط F5.</li>
</ul>
<h2 id="example-debugging-scenarios-أمثلة-على-سيناريوهات-التنقيح"><bdi>Example Debugging Scenarios </bdi>(أمثلة على سيناريوهات التنقيح)</h2>
<h3 id="debugging-additem-تنقيح-additem"><bdi>Debugging <code>addItem</code> </bdi>(تنقيح <code>addItem</code>)</h3>
<ul>
<li>ضع نقطة توقّف داخل دالة <code>addItem</code>.</li>
<li>أضف عنصرًا إلى القائمة.</li>
<li>تقدّم في الشيفرة سطرًا بسطر وافحص المتغيّرات <code>newItem</code> و<code>items</code> و<code>setItems</code>.</li>
</ul>
<h3 id="debugging-calculatetotal-تنقيح-calculatetotal"><bdi>Debugging <code>calculateTotal</code> </bdi>(تنقيح <code>calculateTotal</code>)</h3>
<ul>
<li>ضع نقطة توقّف داخل دالة <code>calculateTotal</code>.</li>
<li>أضف عناصر أو احذفها لتحفيز إعادة الحساب.</li>
<li>افحص المتغيّرات <code>sum</code> و<code>items</code> و<code>total</code>.</li>
</ul>
<h3 id="debugging-removeitem-تنقيح-removeitem"><bdi>Debugging <code>removeItem</code> </bdi>(تنقيح <code>removeItem</code>)</h3>
<ul>
<li>ضع نقطة توقّف داخل دالة removeItem.</li>
<li>احذف عنصرًا من القائمة.</li>
<li>تحقّق من محتوى المصفوفة <code>newItems</code>.</li>
</ul>
<h3 id="debugging-the-useeffect-تنقيح-useeffect"><bdi>Debugging the useEffect </bdi>(تنقيح useEffect)</h3>
<ul>
<li>ضع نقطة توقّف داخل دالة الاستدعاء الخاصة بـ useEffect.</li>
<li>أضف عناصر إلى القائمة أو احذفها، وتحقق من استدعاء useEffect.</li>
<li>تحقّق من تحديث المجموع بشكل صحيح.</li>
</ul>
<h3 id="inspecting-react-component-state-فحص-حالة-مكونات-react"><bdi>Inspecting React component state </bdi>(فحص حالة مكوّنات React)</h3>
<ul>
<li>استخدم إضافة React Developer Tools في Chrome أو Edge لفحص حالة المكوّن وخصائصه. وهذا يتيح لك ملاحظة كيف تتغيّر الحالة بمرور الوقت.</li>
</ul>
`,i={book:n,chapter:t,chapterTitle:e,slug:s,title:a,headings:o,html:c};export{n as book,t as chapter,e as chapterTitle,i as default,o as headings,c as html,s as slug,a as title};
