const e="go-production",n="go",o="برمجة Go الاحترافية من الصفر",c="spec-scope",d="النطاق والمعرّفات والتصريحات",t=[{depth:2,id:"الكتل",text:"الكتل"},{depth:2,id:"التصريح",text:"التصريح"},{depth:2,id:"المعرفات-المعرفة-مسبقا",text:"المعرّفات المعرَّفة مسبقًا"},{depth:2,id:"التصدير",text:"التصدير"},{depth:2,id:"الثوابت-وiota",text:"الثوابت وiota"},{depth:2,id:"تعريف-النوع-والاسم-المستعار",text:"تعريف النوع والاسم المستعار"},{depth:2,id:"المراجع",text:"المراجع"}],s=`<h2 id="الكتل">الكتل</h2>
<p>كل ما بين قوسين معقوفين كتلة صريحة: جسم دالة، جسم <code>if</code>، جسم <code>for</code>. وإلى جانبها كتل ضمنية لا أقواس لها: كتلة الكون (كل شيفرة Go)، وكتلة الحزمة (كل ملفات الحزمة)، وكتلة الملف، وكتلة كل <code>if</code> أو <code>for</code> أو <code>switch</code> أو <code>select</code>. النطاق (scope) يُبنى على هذه الكتل: اسم معرَّف في كتلة يُرى داخلها وحدها.</p>
<p>ولهذا كان <code>i</code> في <code>for i := 0; ...</code> غير موجود بعد الحلقة، و<code>v</code> في <code>if v := f(); v &gt; 0</code> غير موجود في <code>else</code> الخارجي. النطاق ليس تفصيلًا نحويًا؛ هو ما يمنع تسرّب الأسماء ويجعل الشيفرة الطويلة قابلة للقراءة.</p>
<h2 id="التصريح">التصريح</h2>
<p>التصريح يربط اسمًا بقيمة أو نوع أو دالة. وثلاث قواعد: كل معرّف يُصرَّح قبل استخدامه، ولا يُصرَّح اسم مرتين في الكتلة نفسها، ولا يُصرَّح اسم في كتلة الملف وكتلة الحزمة معًا.</p>
<p>و<code>_</code> (المعرّف الفارغ) يُستخدم في التصريح ولا يربط شيئًا، فتُهمَل القيمة ولا تُخزَّن. ولهذا يظهر في <code>for _, v := range</code>، وفي <code>v, _ := f()</code>.</p>
<p>و<code>init</code> محجوز: لا يصلح اسمًا لمتغيّر، ويُستخدم فقط لدالة <code>init()</code> تُنفَّذ تلقائيًا عند تهيئة الحزمة. في <a href="https://github.com/getfider/fider">Fider</a> مثلًا تفتح دالة <code>init</code> في حزمة <code>dbx</code> اتصال Postgres وتضبط إعداداته، لأنها تعمل قبل أي دالة أخرى في الحزمة.</p>
<h2 id="المعرفات-المعرفة-مسبقا">المعرّفات المعرَّفة مسبقًا</h2>
<p>هذه أسماء موجودة في كتلة الكون قبل أن تكتب سطرًا: الأنواع (<code>int</code>, <code>string</code>, <code>error</code>, <code>any</code>, <code>comparable</code>...)، والثوابت (<code>true</code>, <code>false</code>, <code>iota</code>)، و<code>nil</code>، والدوال المدمجة (<code>append</code>, <code>cap</code>, <code>clear</code>, <code>close</code>, <code>delete</code>, <code>len</code>, <code>make</code>, <code>new</code>, <code>panic</code>, <code>recover</code>, <code>print</code>). وهي ليست كلمات محجوزة: يمكنك تسمية متغيّر <code>len</code>، لكنك عندها تُخفي الدالة المدمجة في نطاقك، وهذا مصدر أخطاء غامضة.</p>
<h2 id="التصدير">التصدير</h2>
<p>المعرّف يُصدَّر إلى الحزم الأخرى بشرطين: أن يبدأ حرفه الأول بحرف كبير، وأن يُصرَّح في كتلة الحزمة. الحقل أو الطريقة يُصدَّران بالحرف الكبير أيضًا. وما كان داخل دالة لا يُصدَّر أبدًا. وهذه هي القاعدة نفسها التي رأيناها في درس الحزم، وها هي في المواصفة صريحة.</p>
<h2 id="الثوابت-وiota">الثوابت وiota</h2>
<pre><code class="language-go"><span class="hljs-keyword">const</span> (
	A = <span class="hljs-literal">iota</span> <span class="hljs-comment">// 0</span>
	B        <span class="hljs-comment">// 1</span>
	C        <span class="hljs-comment">// 2</span>
)
</code></pre>
<p><code>iota</code> مولّد تسلسل: قيمته رقم السطر داخل كتلة الثوابت، يبدأ من صفر ويزيد واحدًا. وكتابة <code>iota</code> في السطر الأول تكفي، والأسطر التالية تكرّر التعبير نفسه ضمنًا. وبهذه الطريقة تُبنى التعدادات في Go، وهي الطريقة الاصطلاحية لها.</p>
<h2 id="تعريف-النوع-والاسم-المستعار">تعريف النوع والاسم المستعار</h2>
<pre><code class="language-go"><span class="hljs-keyword">type</span> EmailVerificationKind <span class="hljs-type">int</span>   <span class="hljs-comment">// نوع جديد</span>
<span class="hljs-keyword">type</span> MyInt = <span class="hljs-type">int</span>                 <span class="hljs-comment">// اسم مستعار</span>
</code></pre>
<p>الفرق جوهري: النوع الجديد (<code>type X int</code>) نوع مستقل، لا يساوي <code>int</code>، ولا يرث طرائقها، ويمكن أن تُضاف إليه طرائق. والاسم المستعار (<code>type X = int</code>) ليس نوعًا جديدًا، بل اسم آخر للنوع نفسه، ويُستخدم للتوافق أو للقراءة. ومن لا يفرّق بينهما يقع في أخطاء إسناد لا يفهم سببها.</p>
<p><img src="/arabic-cs-library/images/go-production/spec-scope.webp" alt="لقطة من الفيديو: النطاق والمعرّفات والتصريحات"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=DlRXQNOK4m8&amp;t=2606s">The GO programming language specification</a> — أقسام «Declarations and scope» و«Identifiers and constants» و«Type declarations»</li>
<li><a href="https://go.dev/ref/spec#Declarations_and_scope">المواصفة: Declarations and scope</a> و<a href="https://go.dev/ref/spec#Blocks">Blocks</a></li>
<li><a href="https://go.dev/ref/spec#Constant_declarations">المواصفة: Constant declarations</a> و<a href="https://go.dev/ref/spec#Iota">Iota</a></li>
<li><a href="https://go.dev/ref/spec#Type_definitions">المواصفة: Type definitions</a> و<a href="https://go.dev/ref/spec#Alias_declarations">Alias declarations</a></li>
</ul>
`,a={book:e,chapter:"go",chapterTitle:o,slug:c,title:d,headings:t,html:s};export{e as book,n as chapter,o as chapterTitle,a as default,t as headings,s as html,c as slug,d as title};
