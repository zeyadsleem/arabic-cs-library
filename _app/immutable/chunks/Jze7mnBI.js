const o="kinney",e="visual-studio-code",d="Visual Studio Code",c="vscode-multiple-cursors",n="المؤشرات المتعددة",t=[{depth:2,id:"column-selection-تحديد-الأعمدة",text:"Column Selection (تحديد الأعمدة)"},{depth:2,id:"keyboard-shortcuts-for-additional-cursors-اختصارات-لوحة-المفاتيح-للمؤشرات-الإضافية",text:"Keyboard Shortcuts for Additional Cursors (اختصارات لوحة المفاتيح للمؤشرات الإضافية)"},{depth:2,id:"select-all-occurrences-تحديد-كل-الحالات",text:"Select All Occurrences (تحديد كل الحالات)"},{depth:2,id:"insert-cursor-at-end-of-each-line-إدراج-مؤشر-في-نهاية-كل-سطر",text:"Insert Cursor at End of Each Line (إدراج مؤشر في نهاية كل سطر)"},{depth:2,id:"undoing-a-cursor-التراجع-عن-مؤشر",text:"Undoing a Cursor (التراجع عن مؤشر)"}],s=`<p>هل تريد أن تعرف أسرع طريق لتصبح مطوّرًا بعشرة أضعاف؟ <strong>عشرة مؤشرات</strong>.</p>
<p>تتيح لك المؤشرات المتعددة تعديل الشيفرة في عدة مواضع في وقت واحد. وهذه الميزة مثالية لإعادة تسمية متغيّرات متكرّرة، أو إدراج المقتطف نفسه في عدة أسطر، أو تطبيق إصلاحات سريعة في مواضع متعددة. وإليك كيف تُطلق قواها.</p>
<p>عندما تضغط باستمرار على <code>Alt</code> في Windows/Linux أو <code>Option</code> على macOS وتنقر في مواضع مختلفة، يضع Visual Studio Code مؤشرات منفصلة حيثما تنقر. وأي شيء تكتبه بعد ذلك يظهر في كل تلك المواضع في الوقت نفسه. ويمكنك أيضًا وضع مؤشرات في عمود رأسي بالضغط باستمرار على <code>Shift + Alt</code> (Windows/Linux) أو <code>Shift + Option</code> (macOS) أثناء سحب الفأرة رأسيًا.</p>
<p>وإن أردت تحديد نص متكرّر، فأبرز كلمة واضغط <code>Ctrl+D</code> (Windows/Linux) أو <code>Cmd+D</code> (macOS) لإضافة التكرار التالي إلى تحديدك. وواصل الضغط على الاختصار نفسه لتضمين كل تكرار تالٍ. وبعد تحديد كل الحالات، يمكنك الكتابة فوقها دفعة واحدة — وهذا رائع لإعادة التسمية السريعة أو التنسيق المتسق.</p>
<pre><code class="language-typescript"><span class="hljs-comment">// Example: Quickly rename \`foo\` to \`bar\`</span>
<span class="hljs-keyword">const</span> foo = <span class="hljs-number">1</span>;
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(foo, foo + <span class="hljs-number">1</span>);
</code></pre>
<p>أبرز <code>foo</code> واضغط <code>Ctrl+D</code> أو <code>Cmd+D</code> مرارًا حتى تُحدَّد كل الحالات. وابدأ بكتابة <code>bar</code>، وستتغيّر كل كلمة مبرزة في الوقت نفسه.</p>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>إن حدّدت بالخطأ حالة إضافية، فاضغط <code>Ctrl+U</code> (Windows/Linux) أو <code>Cmd+U</code> (macOS) للتراجع عن آخر إجراء تحديد. وهذا يتيح لك ضبط الحالات التي تتغيّر بدقة.</p>
</blockquote>
<p>وتمتد المؤشرات المتعددة أيضًا إلى أوامر تحرير أخرى. فمثلًا، يمكنك إزاحة عدة أسطر أو إلغاء تعليقها في وقت واحد، أو استخدام اختصارات مثل <code>Ctrl+Shift+K</code> (Windows/Linux) أو <code>Cmd+Shift+K</code> (macOS) لحذف كل الأسطر التي توجد فيها مؤشرات. وبمجرد أن تعتاد هذه التقنيات، ستنجز بسرعة مهام كانت تُعدّل يدويًا سطرًا سطرًا.</p>
<h2 id="column-selection-تحديد-الأعمدة"><bdi>Column Selection </bdi>(تحديد الأعمدة)</h2>
<p>إذا ضغطت باستمرار على <code>Shift-Option</code> على macOS أو <code>Shift-Alt</code> — أي الشيء نفسه تقريبًا — يمكنك السحب لتحديد منطقة كاملة. ولم أجد فعلًا سببًا لفعل ذلك. لكني أتخيّل أني سأحتاجه يومًا ما وسيكون مفيدًا.</p>
<h2 id="keyboard-shortcuts-for-additional-cursors-اختصارات-لوحة-المفاتيح-للمؤشرات-الإضافية"><bdi>Keyboard Shortcuts for Additional Cursors </bdi>(اختصارات لوحة المفاتيح للمؤشرات الإضافية)</h2>
<p>يمكنك تعزيز سير عملك بالمؤشرات المتعددة باستخدام اختصارات مخصّصة لإضافة مؤشرات دون مدّ يدك إلى الفأرة. على Windows/Linux، اضغط <code>Ctrl+Alt+Down</code> أو <code>Ctrl+Alt+Up</code> لإدراج مؤشرات إضافية في السطر أسفل سطرك الحالي أو أعلى منه. ولمستخدمي macOS، جرّب <code>Cmd+Option+Down</code> أو <code>Cmd+Option+Up</code>. وهذه الاختصارات مفيدة خصوصًا عندما تحتاج إلى تعديل أسطر متجاورة سريعًا.</p>
<h2 id="select-all-occurrences-تحديد-كل-الحالات"><bdi>Select All Occurrences </bdi>(تحديد كل الحالات)</h2>
<p>هل تحتاج إلى تغيير كل حالة لكلمة دفعة واحدة؟ بدلًا من الضغط مرارًا على <code>Ctrl+D</code> أو <code>Cmd+D</code>، يمكنك تحديد كل حالات الكلمة الحالية باستخدام <code>Ctrl+F2</code> (Windows/Linux) أو <code>Cmd+F2</code> (macOS). وهذا يضع فورًا مؤشرًا على كل مطابقة في الملف، فيجعل التعديلات الشاملة سهلة.</p>
<h2 id="insert-cursor-at-end-of-each-line-إدراج-مؤشر-في-نهاية-كل-سطر"><bdi>Insert Cursor at End of Each Line </bdi>(إدراج مؤشر في نهاية كل سطر)</h2>
<p>عند العمل بتحديدات كتلية، قد تريد إضافة مؤشر في نهاية كل سطر داخل تحديد متعدد الأسطر. ويوفّر VS Code الأمر <strong>“Insert Cursor at End of Each Line Selected”</strong>. ويمكنك الوصول إليه عبر لوحة الأوامر أو تعيين اختصار مخصّص له. وهذه التقنية مثالية لإلحاق نص بأسطر متعددة في وقت واحد.</p>
<blockquote>
<p><strong>اجمع هذه الاختصارات مع إدراج المقتطفات وأوامر التحرير القياسية لتجربة تحرير قوية وسلسة تحوّل المهام المتكرّرة إلى عمليات فائقة السرعة.</strong></p>
</blockquote>
<h2 id="undoing-a-cursor-التراجع-عن-مؤشر"><bdi>Undoing a Cursor </bdi>(التراجع عن مؤشر)</h2>
<p>عند العمل بمؤشرات متعددة، يسهل إضافة مؤشر زائد لا تحتاجه. ولحسن الحظ، يوفّر Visual Studio Code طريقة بسيطة لإزالة المؤشر المضاف أخيرًا. ما عليك سوى الضغط على <code>Ctrl+U</code> في Windows/Linux أو <code>Cmd+U</code> على macOS، وسيُلغى آخر مؤشر وضعته. وهذا يتيح لك ضبط تحديدك المتعدد المؤشرات حتى تُضمَّن الحالات المطلوبة فقط. استخدم هذا الاختصار بقدر ما تحتاج لضمان بقاء تحريرك دقيقًا ومنضبطًا.</p>
`,i={book:o,chapter:e,chapterTitle:d,slug:c,title:n,headings:t,html:s};export{o as book,e as chapter,d as chapterTitle,i as default,t as headings,s as html,c as slug,n as title};
