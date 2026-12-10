const n="dive-into-systems",s="c3-debug",e="3. أدوات تنقيح C",a="index",t="3. أدوات تنقيح C",o=[{depth:3,id:"311-getting-started-with-gdb-البدء-بـ-gdb",text:"3.1.1. Getting Started with GDB (البدء بـ GDB)"},{depth:3,id:"312-example-gdb-sessions-جلستا-gdb-مثاليتان",text:"3.1.2. Example GDB Sessions (جلستا GDB مثاليتان)"},{depth:3,id:"321-keyboard-shortcuts-in-gdb-اختصارات-لوحة-المفاتيح-في-gdb",text:"3.2.1. Keyboard Shortcuts in GDB (اختصارات لوحة المفاتيح في GDB)"},{depth:3,id:"322-common-gdb-commands-أوامر-gdb-الشائعة",text:"3.2.2. Common GDB Commands (أوامر GDB الشائعة)"},{depth:3,id:"331-an-example-program-with-a-heap-memory-access-error-برنامج-مثال-به-خطأ-وصول-إلى-ذاكرة-الكومة",text:"3.3.1. An Example Program with a Heap Memory Access Error (برنامج مثال به خطأ وصول إلى ذاكرة الكومة)"},{depth:3,id:"332-how-to-use-memcheck-كيفية-استخدام-memcheck",text:"3.3.2. How to Use Memcheck (كيفية استخدام Memcheck)"},{depth:3,id:"341-gdb-and-make-gdb-وmake",text:"3.4.1. GDB and make (GDB وmake)"},{depth:3,id:"342-attaching-gdb-to-a-running-process-إرفاق-gdb-بعملية-قيد-التشغيل",text:"3.4.2. Attaching GDB to a Running Process (إرفاق GDB بعملية قيد التشغيل)"},{depth:3,id:"343-following-a-process-on-a-fork-متابعة-عملية-عند-fork",text:"3.4.3. Following a Process on a Fork (متابعة عملية عند fork)"},{depth:3,id:"344-signal-control-التحكم-في-الإشارات",text:"3.4.4. Signal Control (التحكم في الإشارات)"},{depth:3,id:"345-ddd-settings-and-bug-fixes-إعدادات-ddd-وإصلاح-الأخطاء",text:"3.4.5. DDD Settings and Bug Fixes (إعدادات DDD وإصلاح الأخطاء)"},{depth:3,id:"351-using-gdb-to-examine-binary-code-استخدام-gdb-لفحص-الشيفرة-الثنائية",text:"3.5.1. Using GDB to Examine Binary Code (استخدام GDB لفحص الشيفرة الثنائية)"},{depth:3,id:"352-using-ddd-to-debug-at-the-assembly-level-استخدام-ddd-للتنقيح-على-مستوى-لغة-التجميع",text:"3.5.2. Using DDD to Debug at the Assembly Level (استخدام DDD للتنقيح على مستوى لغة التجميع)"},{depth:3,id:"353-gdb-assembly-code-debugging-commands-and-examples-أوامر-وأمثلة-تنقيح-شيفرة-لغة-التجميع-في-gdb",text:"3.5.3. GDB Assembly Code Debugging Commands and Examples (أوامر وأمثلة تنقيح شيفرة لغة التجميع في GDB)"},{depth:3,id:"354-quick-summary-of-common-commands-for-assembly-debugging-ملخص-سريع-للأوامر-الشائعة-لتنقيح-لغة-التجميع",text:"3.5.4. Quick Summary of Common Commands for Assembly Debugging (ملخص سريع للأوامر الشائعة لتنقيح لغة التجميع)"},{depth:3,id:"361-gdb-and-pthreads-gdb-وpthreads",text:"3.6.1. GDB and Pthreads (GDB وPthreads)"},{depth:3,id:"362-gdb-thread-specific-commands-أوامر-gdb-الخاصة-بالخيوط",text:"3.6.2. GDB Thread-Specific Commands: (أوامر GDB الخاصة بالخيوط)"},{depth:3,id:"363-examples-أمثلة",text:"3.6.3. Examples: (أمثلة)"}],d=`<p>نقدّم في هذا القسم أداتين للتنقيح: منقّح GNU <a href="https://www.gnu.org/software/gdb">(GDB)</a>، المفيد لفحص الحالة وقت تشغيل البرنامج، و<a href="http://valgrind.org/info/tools.html">Valgrind</a> (وتُلفظ «Val-grinned»)، وهي مجموعة أدوات شائعة لتحليل أداء الشيفرة. وتحديداً، نقدّم أداة <a href="https://valgrind.org/docs/manual/mc-manual.html">Memcheck</a> من Valgrind، التي تحلل وصولات ذاكرة البرنامج لكشف استخدام ذاكرة غير صالح واستخدام ذاكرة غير مهيّأة وتسريبات الذاكرة.</p>
<p>يتضمن قسم GDB جلستي GDB مثاليتين توضحان أوامر GDB شائعة الاستخدام لإيجاد الأخطاء في البرامج. ونناقش أيضاً بعض ميزات GDB المتقدمة، منها إرفاق GDB بعملية قيد التشغيل، وGDB وملفات Makefile، والتحكم في الإشارات في GDB، والتنقيح على مستوى شيفرة لغة التجميع، وتنقيح برامج Pthreads متعددة الخيوط.</p>
<p>يناقش قسم Valgrind أخطاء الوصول إلى الذاكرة وسبب صعوبة كشفها الشديدة. ويتضمن أيضاً تشغيلاً مثالياً لأداة Memcheck على برنامج به بعض أخطاء الوصول إلى الذاكرة السيئة. وتتضمن مجموعة Valgrind أدوات أخرى لتحليل البرامج وتنقيحها، نغطيها في فصول لاحقة. فمثلاً، نغطي أداة تحليل الذاكرة المؤقتة <a href="https://valgrind.org/docs/manual/cg-manual.html">Cachegrind</a> في <a href="https://diveintosystems.org/book/C11-MemHierarchy/cachegrind.html#_cache_analysis_and_valgrind">الفصل 11</a> وأداة تحليل استدعاءات الدوال <a href="http://valgrind.org/docs/manual/cl-manual.html">Callgrind</a> في <a href="https://diveintosystems.org/book/C12-CodeOpt/basic.html#_using_callgrind_to_profile">الفصل 12</a>.</p>
<p>يستطيع <a href="https://www.gnu.org/software/gdb/">GDB</a> مساعدة المبرمجين في إيجاد الأخطاء في برامجهم وإصلاحها. ويعمل GDB مع برامج مصرَّفة بلغات متنوعة، لكننا نركّز هنا على C. والمنقّح (debugger) برنامج يتحكم في تنفيذ برنامج آخر (البرنامج الجاري تنقيحه) — وهو يتيح للمبرمجين رؤية ما تفعله برامجهم أثناء تشغيلها. وقد يساعد استخدام المنقّح المبرمجين في اكتشاف الأخطاء وتحديد أسباب الأخطاء التي يجدونها. وفيما يلي بعض الإجراءات المفيدة التي يستطيع GDB تنفيذها:</p>
<ul>
<li>بدء برنامج والتقدم خلاله سطراً سطراً</li>
<li>إيقاف تنفيذ برنامج مؤقتاً عند وصوله إلى نقاط معينة في شيفرته</li>
<li>إيقاف تنفيذ برنامج مؤقتاً عند شروط يحددها المستخدم</li>
<li>عرض قيم المتغيّرات عند النقطة التي يتوقف فيها تنفيذ البرنامج</li>
<li>متابعة تنفيذ البرنامج بعد الإيقاف</li>
<li>فحص حالة تنفيذ البرنامج عند انهياره</li>
<li>فحص محتويات أي إطار مكدّس في مكدّس الاستدعاء</li>
</ul>
<p>يضع مستخدمو GDB عادةً <strong>نقاط توقّف</strong> (breakpoints) في برامجهم. وتحدد نقطة التوقّف نقطة في البرنامج يوقف GDB تنفيذ البرنامج عندها مؤقتاً. وعندما يصادف البرنامج الجاري تنفيذه نقطة توقّف، يوقف GDB تنفيذه ويتيح للمستخدم إدخال أوامر GDB لفحص متغيّرات البرنامج ومحتويات المكدّس، والتقدم خلال تنفيذ البرنامج سطراً واحداً في كل مرة، وإضافة نقاط توقّف جديدة، ومتابعة تنفيذ البرنامج حتى يصادف نقطة التوقّف التالية.</p>
<p>كما توفّر كثير من أنظمة Unix <a href="https://www.gnu.org/software/ddd/">منقّح عرض البيانات (DDD)</a>، وهو غلاف رسومي سهل الاستخدام يحيط ببرنامج تنقيح بسطر الأوامر (GDB مثلاً). ويقبل برنامج DDD الوسائط والأوامر نفسها التي يقبلها GDB، لكنه يوفّر واجهة رسومية بخيارات قائمة التنقيح إضافة إلى واجهة سطر الأوامر الخاصة بـ GDB.</p>
<p>بعد مناقشة بعض المقدمات عن كيفية <a href="#_getting_started_with_gdb">البدء بـ GDB</a>، نعرض جلستي تنقيح مثاليتين بـ GDB تقدّمان أوامر GDB شائعة الاستخدام في سياق إيجاد أنواع مختلفة من الأخطاء. وتوضح الجلسة الأولى (<a href="#_example_gdb_sessions">GDB على badprog.c</a>) كيفية استخدام أوامر GDB لإيجاد أخطاء منطقية في برنامج C. وتوضح الجلسة الثانية (<a href="#_segfaulter_">GDB على segfaulter.c</a>) مثالاً على استخدام أوامر GDB لفحص حالة تنفيذ البرنامج عند انهياره من أجل اكتشاف سبب الانهيار.</p>
<p>وفي قسم <a href="https://diveintosystems.org/book/C3-C_debug/gdb_commands.html#_common_gdb_commands">أوامر GDB الشائعة</a>، نصف أوامر GDB شائعة الاستخدام بمزيد من التفصيل، مع عرض مزيد من الأمثلة على بعض الأوامر. وفي أقسام لاحقة، نناقش بعض ميزات GDB المتقدمة.</p>
<h3 id="311-getting-started-with-gdb-البدء-بـ-gdb"><bdi>3.1.1. Getting Started with GDB </bdi>(البدء بـ GDB) <span class="content-anchor" id="_getting_started_with_gdb"></span></h3>
<p>عند تنقيح برنامج، يساعد تصريفه بخيار <code>-g</code>، الذي يضيف معلومات تنقيح إضافية إلى الملف التنفيذي الثنائي. وتساعد هذه المعلومات الإضافية المنقّح في إيجاد متغيّرات البرنامج ودواله في الملف التنفيذي الثنائي وتمكّنه من ربط تعليمات شيفرة الآلة بأسطر شيفرة C المصدرية (أي الصورة التي يفهمها مبرمج C من البرنامج). كذلك، عند التصريف للتنقيح، تجنّب تحسينات المصرّف (فمثلاً، لا تبنِ باستخدام <code>-O2</code>). فشيفرة المصرّف المحسَّنة كثيراً ما يصعب تنقيحها جداً لأن تسلسلات شيفرة الآلة المحسَّنة لا ترتبط غالباً بوضوح بشيفرة C المصدرية. ورغم أننا نغطي استخدام العلامة <code>-g</code> في الأقسام التالية، فقد يحصل بعض المستخدمين على نتائج أفضل مع العلامة <code>-g3</code>، التي قد تكشف معلومات تنقيح إضافية.</p>
<p>وفيما يلي أمر <code>gcc</code> مثال يبني ملفاً تنفيذياً مناسباً للتنقيح بـ GDB:</p>
<pre><code class="language-bash">$ gcc -g myprog.c
</code></pre>
<p>لبدء GDB، استدعِه على الملف التنفيذي. فمثلاً:</p>
<pre><code class="language-bash">$ gdb a.out
(gdb)          <span class="hljs-comment"># the gdb command prompt</span>
</code></pre>
<p>عند بدء GDB، يطبع موجّه <code>(gdb)</code> الذي يتيح للمستخدم إدخال أوامر GDB (مثل ضبط نقاط التوقّف) قبل أن يبدأ تشغيل برنامج <code>a.out</code>.</p>
<p>وبالمثل، لاستدعاء DDD على الملف التنفيذي:</p>
<pre><code class="language-bash">$ ddd a.out
</code></pre>
<p>أحياناً، عند إنهاء برنامج بخطأ، يفرّغ نظام التشغيل ملف core يحتوي معلومات عن حالة البرنامج عند انهياره. ويمكن فحص محتويات ملف core هذا في GDB بتشغيل GDB مع ملف core والملف التنفيذي الذي أنشأه:</p>
<pre><code class="language-bash">$ gdb core a.out
(gdb) <span class="hljs-built_in">where</span>       <span class="hljs-comment"># the where command shows point of crash</span>
</code></pre>
<h3 id="312-example-gdb-sessions-جلستا-gdb-مثاليتان"><bdi>3.1.2. Example GDB Sessions </bdi>(جلستا GDB مثاليتان) <span class="content-anchor" id="_example_gdb_sessions"></span></h3>
<p>نعرض ميزات GDB الشائعة عبر جلستين مثاليتين لاستخدام GDB في تنقيح البرامج. الأولى مثال على استخدام GDB لإيجاد خطأين في برنامج وإصلاحهما، والثانية مثال على استخدام GDB لتنقيح برنامج ينهار. وتشمل مجموعة أوامر GDB التي نعرضها في هاتين الجلستين المثاليتين:</p>
<table>
<thead>
<tr>
<th>الأمر</th>
<th>الوصف</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>break</code></td>
<td>ضبط نقطة توقّف</td>
</tr>
<tr>
<td><code>run</code></td>
<td>بدء تشغيل البرنامج من البداية</td>
</tr>
<tr>
<td><code>cont</code></td>
<td>متابعة تنفيذ البرنامج حتى يصادف نقطة توقّف</td>
</tr>
<tr>
<td><code>quit</code></td>
<td>الخروج من جلسة GDB</td>
</tr>
<tr>
<td><code>next</code></td>
<td>السماح للبرنامج بتنفيذ سطر C التالي ثم إيقافه مؤقتاً</td>
</tr>
<tr>
<td><code>step</code></td>
<td>السماح للبرنامج بتنفيذ سطر C التالي؛ وإذا احتوى السطر التالي استدعاء دالة، فادخل إلى الدالة وأوقف التنفيذ مؤقتاً</td>
</tr>
<tr>
<td><code>list</code></td>
<td>سرد شيفرة C المصدرية حول نقطة الإيقاف أو نقطة محددة</td>
</tr>
<tr>
<td><code>print</code></td>
<td>طباعة قيمة متغيّر برنامج (أو تعبير)</td>
</tr>
<tr>
<td><code>where</code></td>
<td>طباعة مكدّس الاستدعاء</td>
</tr>
<tr>
<td><code>frame</code></td>
<td>الانتقال إلى سياق إطار مكدّس محدد</td>
</tr>
</tbody>
</table>
<h4><bdi>Example Using GDB to Debug a Program (badprog.c) </bdi>(مثال على استخدام GDB لتنقيح برنامج) <span class="content-anchor" id="badprog"></span></h4>
<p>تنقّح جلسة GDB المثالية الأولى برنامج <a href="https://diveintosystems.org/book/C3-C_debug/_attachments/badprog.c">badprog.c</a>. من المفترض أن يجد هذا البرنامج أكبر قيمة في مصفوفة من قيم <code>int</code>. غير أنه عند التشغيل، يجد خطأً أن 17 هي أكبر قيمة في المصفوفة بدلاً من القيمة الصحيحة وهي 60. ويوضح هذا المثال كيف يستطيع GDB فحص الحالة وقت تشغيل البرنامج لتحديد سبب عدم حساب البرنامج النتيجة المتوقعة. وبشكل خاص، تكشف جلسة التنقيح المثالية هذه خطأين:</p>
<ol>
<li>خطأ في حدود الحلقة يؤدي إلى وصول البرنامج إلى عناصر تتجاوز حدود المصفوفة.</li>
<li>خطأ في دالة لا ترجع القيمة الصحيحة إلى مستدعيها.</li>
</ol>
<p>لفحص برنامج بـ GDB، صرّف البرنامج أولاً بـ <code>-g</code> لإضافة معلومات تنقيح إلى الملف التنفيذي:</p>
<pre><code class="language-bash">$ gcc -g badprog.c
</code></pre>
<p>بعد ذلك، شغّل GDB على البرنامج التنفيذي الثنائي (<code>a.out</code>). يهيّئ GDB نفسه ويطبع موجّه <code>(gdb)</code> حيث يمكن للمستخدم إدخال أوامر GDB:</p>
<pre><code class="language-bash">$ gdb ./a.out

GNU gdb (Ubuntu 8.1-0ubuntu3) 8.1.0.20180409-git
Copyright (C) 2018 Free Software Foundation, Inc.
  ...
(gdb)
</code></pre>
<p>عند هذه النقطة لم يبدأ GDB تشغيل البرنامج بعد. وخطوة أولى شائعة في التنقيح هي ضبط نقطة توقّف في الدالة <code>main()</code> لإيقاف تنفيذ البرنامج مؤقتاً قبل تنفيذه للتعليمة الأولى في <code>main()</code> مباشرة. ويضبط الأمر <code>break</code> «نقطة توقّف» (أي يوقف البرنامج مؤقتاً) عند موقع محدد (في هذه الحالة عند بداية دالة <code>main()</code>):</p>
<pre><code>(gdb) break main

Breakpoint 1 at 0x8048436: file badprog.c, line 36.
</code></pre>
<p>يأمر الأمر <code>run</code> GDB ببدء البرنامج:</p>
<pre><code>(gdb) run
Starting program: ./a.out
</code></pre>
<p>إذا أخذ البرنامج وسائط سطر أوامر، فوفّرها بعد الأمر <code>run</code> (فمثلاً، سيشغّل <code>run 100 200</code> الملف <code>a.out</code> بوسيطي سطر الأوامر <code>100</code> و<code>200</code>).</p>
<p>بعد إدخال <code>run</code>، يبدأ GDB تنفيذ البرنامج من بدايته، ويستمر حتى يصادف نقطة توقّف. وعند الوصول إلى نقطة توقّف، يوقف GDB البرنامج مؤقتاً قبل تنفيذ سطر الشيفرة عند نقطة التوقّف، ويطبع رقم نقطة التوقّف وسطر الشيفرة المصدرية المرتبط بها. وفي هذا المثال، يوقف GDB البرنامج مؤقتاً قبل تنفيذ السطر 36 من البرنامج مباشرة. ثم يطبع موجّه <code>(gdb)</code> وينتظر تعليمات إضافية:</p>
<pre><code>Breakpoint 1, main (argc=1, argv=0x7fffffffe398) at badprog.c:36
36     int main(int argc, char *argv[]) {

(gdb)
</code></pre>
<p>غالباً ما يريد المستخدم، عند توقف البرنامج عند نقطة توقّف، رؤية شيفرة C المصدرية حول نقطة التوقّف. ويعرض أمر GDB <code>list</code> الشيفرة المحيطة بنقطة التوقّف:</p>
<pre><code>(gdb) list
29	    }
30	    return 0;
31	}
32
33	/***************************************/
34	int main(int argc, char *argv[]) {
35
36	    int arr[5] = { 17, 21, 44, 2, 60 };
37
38	    int max = arr[0];
</code></pre>
<p>تعرض الاستدعاءات اللاحقة لـ <code>list</code> أسطر الشيفرة المصدرية التالية لهذه. ويمكن أيضاً استخدام <code>list</code> برقم سطر محدد (مثلاً <code>list 11</code>) أو باسم دالة لسرد الشيفرة المصدرية عند جزء محدد من البرنامج. فمثلاً:</p>
<pre><code>(gdb) list findAndReturnMax
12	 * 	array: array of integer values
13	 * 	len: size of the array
14	 * 	max: set to the largest value in the array
15	 *  	returns: 0 on success and non-zero on an error
16	 */
17	int findAndReturnMax(int *array1, int len, int max) {
18
19	    int i;
20
21	    if (!array1 || (len &lt;=0) ) {
</code></pre>
<p>قد يريد المستخدم تنفيذ سطر شيفرة واحد في كل مرة بعد مصادفة نقطة توقّف، فاحصاً حالة البرنامج بعد تنفيذ كل سطر. وينفّذ أمر GDB <code>next</code> سطر C التالي مباشرةً فقط. وبعد أن ينفّذ البرنامج سطر الشيفرة هذا، يوقف GDB البرنامج مؤقتاً مرة أخرى. ويطبع الأمر <code>print</code> قيم متغيّرات البرنامج. وفيما يلي بضعة استدعاءات لـ <code>next</code> و<code>print</code> لإظهار آثارها في السطرين التاليين من التنفيذ. لاحظ أن سطر الشيفرة المصدرية المسرود بعد <code>next</code> لم يُنفَّذ بعد — فهو يعرض السطر الذي توقف عنده البرنامج مؤقتاً، أي السطر الذي سيُنفَّذ تالياً:</p>
<pre><code>(gdb) next
36	  int arr[5] = { 17, 21, 44, 2, 60 };
(gdb) next
38	  int max = arr[0];
(gdb) print max
$3 = 0
(gdb) print arr[3]
$4 = 2
(gdb) next
40	  if ( findAndReturnMax(arr, 5, max) != 0 ) {
(gdb) print max
$5 = 17
(gdb)
</code></pre>
<p>عند هذه النقطة من تنفيذ البرنامج، هيّأ main متغيّريه المحليين <code>arr</code> و<code>max</code> وهو على وشك استدعاء الدالة <code>findAndReturnMax()</code>. وينفّذ أمر GDB <code>next</code> سطر شيفرة C المصدرية التالي كاملاً. وإذا تضمن ذلك السطر استدعاء دالة، فنُفِّذ استدعاء الدالة كاملاً وعودته ضمن أمر <code>next</code> واحد. أما المستخدم الذي يريد ملاحظة تنفيذ الدالة، فينبغي أن يصدر أمر GDB <code>step</code> بدلاً من الأمر <code>next</code>: فـ <code>step</code> يدخل إلى استدعاء الدالة، ويوقف البرنامج مؤقتاً قبل تنفيذ السطر الأول من الدالة.</p>
<p>ولأننا نشتبه في أن الخطأ في هذا البرنامج يتعلق بالدالة <code>findAndReturnMax()</code>، نريد الدخول إلى تنفيذ الدالة بدلاً من تجاوزها. فبعد التوقف عند السطر 40، سيوقف الأمر <code>step</code> البرنامج مؤقتاً تالياً عند بداية <code>findAndReturnMax()</code> (أو يمكن للمستخدم بدلاً من ذلك ضبط نقطة توقّف عند <code>findAndReturnMax()</code> لإيقاف تنفيذ البرنامج مؤقتاً عند تلك النقطة):</p>
<pre><code>(gdb) next
40	  if ( findAndReturnMax(arr, 5, max) != 0 ) {
(gdb) step
findAndReturnMax (array1=0x7fffffffe290, len=5, max=17) at badprog.c:21
21	  if (!array1 || (len &lt;=0) ) {
(gdb)
</code></pre>
<p>البرنامج الآن متوقف داخل الدالة <code>findAndReturnMax</code> التي أصبحت متغيّراتها المحلية ووسائطها في النطاق. ويعرض الأمر <code>print</code> قيمها، و<code>list</code> شيفرة C المصدرية حول نقطة الإيقاف:</p>
<pre><code>(gdb) print array1[0]
$6 = 17
(gdb) print max
$7 = 17
(gdb) list
16	 */
17	int findAndReturnMax(int *array1, int len, int max) {
18
19	    int i;
20
21	    if (!array1 || (len &lt;=0) ) {
22	        return -1;
23	    }
24	    max = array1[0];
25	    for (i=1; i &lt;= len; i++) {
(gdb) list
26	        if(max &lt; array1[i]) {
27	            max = array1[i];
28	        }
29	    }
30	    return 0;
31	}
32
33	/***************************************/
34	int main(int argc, char *argv[]) {
35
</code></pre>
<p>ولأننا نظن أن هناك خطأً يتعلق بهذه الدالة، فقد نريد ضبط نقطة توقّف داخل الدالة لنفحص الحالة وقت التشغيل أثناء تنفيذها. وبشكل خاص، قد يساعدنا ضبط نقطة توقّف عند السطر الذي يتغير فيه <code>max</code> على رؤية ما تفعله هذه الدالة.</p>
<p>يمكننا ضبط نقطة توقّف عند رقم سطر محدد في البرنامج (السطر 27) واستخدام الأمر <code>cont</code> لإخبار GDB بالسماح لتنفيذ التطبيق بالمتابعة من نقطة إيقافه. ولن يوقف GDB البرنامج ويستعيد السيطرة إلا عندما يصادف البرنامج نقطة توقّف، ليتيح للمستخدم إدخال أوامر GDB أخرى.</p>
<pre><code>(gdb) break 27
Breakpoint 2 at 0x555555554789: file badprog.c, line 27.

(gdb) cont
Continuing.

Breakpoint 2, findAndReturnMax (array1=0x...e290,len=5,max=17) at badprog.c:27
27	      max = array1[i];
(gdb) print max
$10 = 17
(gdb) print i
$11 = 1
</code></pre>
<p>يطلب الأمر <code>display</code> من GDB طباعة المجموعة نفسها من متغيّرات البرنامج تلقائياً في كل مرة تُصادف فيها نقطة توقّف. فمثلاً، سنعرض قيم <code>i</code> و<code>max</code> و<code>array1[i]</code> في كل مرة يصادف فيها البرنامج نقطة توقّف (في كل تكرار لحلقة <code>findAndReturnMax()</code>):</p>
<pre><code>(gdb) display i
1: i = 1
(gdb) display max
2: max = 17
(gdb) display array1[i]
3: array1[i] = 21

(gdb) cont
Continuing.

Breakpoint 2, findAndReturnMax (array1=0x7fffffffe290, len=5, max=21)
    at badprog.c:27
27	      max = array1[i];
1: i = 2
2: max = 21
3: array1[i] = 44

(gdb) cont
Continuing.

Breakpoint 2, findAndReturnMax (array1=0x7fffffffe290, len=5, max=21)
    at badprog.c:27
27	      max = array1[i];
1: i = 3
2: max = 44
3: array1[i] = 2

(gdb) cont

Breakpoint 2, findAndReturnMax (array1=0x7fffffffe290, len=5, max=44)
    at badprog.c:27
27	      max = array1[i];
1: i = 4
2: max = 44
3: array1[i] = 60

(gdb) cont
Breakpoint 2, findAndReturnMax (array1=0x7fffffffe290, len=5, max=60)
    at badprog.c:27
27	      max = array1[i];
1: i = 5
2: max = 60
3: array1[i] = 32767

(gdb)
</code></pre>
<p>وجدنا خطأنا الأول! قيمة <code>array1[i]</code> هي 32767، وهي قيمة ليست في المصفوفة الممرَّرة، وقيمة <code>i</code> هي 5، لكن 5 ليس فهرساً صالحاً في هذه المصفوفة. اكتشفنا عبر GDB أن حدود حلقة <code>for</code> تحتاج إلى إصلاح لتصبح <code>i &lt; len</code>.</p>
<p>عند هذه النقطة، يمكننا الخروج من جلسة GDB وإصلاح هذا الخطأ في الشيفرة. وللخروج من جلسة GDB، اكتب <code>quit</code>:</p>
<pre><code>(gdb) quit
The program is running.  Exit anyway? (y or n) y
$
</code></pre>
<p>بعد إصلاح هذا الخطأ وإعادة التصريف وتشغيل البرنامج، لا يجد البرنامج القيمة العظمى الصحيحة بعد (فلا يزال يجد أن 17 هي القيمة العظمى لا 60). وبناءً على تشغيلنا السابق في GDB، قد نشتبه في وجود خطأ في استدعاء الدالة <code>findAndReturnMax()</code> أو العودة منها. نعيد تشغيل النسخة الجديدة من برنامجنا في GDB، وهذه المرة نضبط نقطة توقّف عند مدخل الدالة <code>findAndReturnMax()</code>:</p>
<pre><code class="language-bash">$ gdb ./a.out
...
(gdb) <span class="hljs-built_in">break</span> main
Breakpoint 1 at 0x7c4: file badprog.c, line 36.

(gdb) <span class="hljs-built_in">break</span> findAndReturnMax
Breakpoint 2 at 0x748: file badprog.c, line 21.

(gdb) run
Starting program: ./a.out

Breakpoint 1, main (argc=1, argv=0x7fffffffe398) at badprog.c:36
36	int main(int argc, char *argv[]) {
(gdb) cont
Continuing.

Breakpoint 2, findAndReturnMax (array1=0x7fffffffe290, len=5, max=17)
    at badprog.c:21
21	  <span class="hljs-keyword">if</span> (!array1 || (len &lt;=0) ) {
(gdb)
</code></pre>
<p>إذا اشتبهنا في وجود خطأ في وسائط دالة أو قيمتها المرجَعة، فقد يكون من المفيد فحص محتويات المكدّس. ويعرض أمر GDB <code>where</code> (أو <code>bt</code>، اختصاراً لـ «backtrace») الحالة الحالية للمكدّس. وفي هذا المثال، الدالة <code>main()</code> في أسفل المكدّس (في الإطار 1) وتنفّذ استدعاءً لـ <code>findAndReturnMax()</code> عند السطر 40. والدالة <code>findAndReturnMax()</code> في أعلى المكدّس (في الإطار 0)، وهي متوقفة حالياً عند السطر 21:</p>
<pre><code>(gdb) where
#0  findAndReturnMax (array1=0x7fffffffe290, len=5, max=17) at badprog.c:21
#1  0x0000555555554810 in main (argc=1, argv=0x7fffffffe398) at badprog.c:40
</code></pre>
<p>ينقل أمر GDB <code>frame</code> إلى سياق أي إطار في المكدّس. ويمكن للمستخدم داخل سياق كل إطار مكدّس فحص المتغيّرات المحلية والوسائط في ذلك الإطار. وفي هذا المثال، ننتقل إلى إطار المكدّس 1 (سياق المستدعي) ونطبع قيم الوسائط التي تمرّرها الدالة <code>main()</code> إلى <code>findAndReturnMax()</code> (مثلاً <code>arr</code> و<code>max</code>):</p>
<pre><code>(gdb) frame 1
#1  0x0000555555554810 in main (argc=1, argv=0x7fffffffe398) at badprog.c:40
40	  if ( findAndReturnMax(arr, 5, max) != 0 ) {
(gdb) print arr
$1 = {17, 21, 44, 2, 60}
(gdb) print max
$2 = 17
(gdb)
</code></pre>
<p>تبدو قيم الوسائط جيدة، فلنفحص القيمة المرجَعة للدالة <code>findAndReturnMax()</code>. وللقيام بذلك، نضيف نقطة توقّف قبل عودة <code>findAndReturnMax()</code> مباشرة لنرى ما القيمة التي تحسبها لـ <code>max</code>:</p>
<pre><code>(gdb) break 30
Breakpoint 3 at 0x5555555547ae: file badprog.c, line 30.
(gdb) cont
Continuing.

Breakpoint 3, findAndReturnMax (array1=0x7fffffffe290, len=5, max=60)
    at badprog.c:30
30	  return 0;

(gdb) print max
$3 = 60
</code></pre>
<p>يوضح هذا أن الدالة وجدت القيمة العظمى الصحيحة (60). لننفّذ الأسطر القليلة التالية من الشيفرة ونرى أي قيمة تستقبلها الدالة <code>main()</code>:</p>
<pre><code>(gdb) next
31	}
(gdb) next
main (argc=1, argv=0x7fffffffe398) at badprog.c:44
44	  printf(&quot;max value in the array is %d\\n&quot;, max);

(gdb) where
#0  main (argc=1, argv=0x7fffffffe398) at badprog.c:44

(gdb) print max
$4 = 17
</code></pre>
<p>وجدنا الخطأ الثاني! تحدد الدالة <code>findAndReturnMax()</code> أكبر قيمة صحيحة في المصفوفة الممرَّرة (60)، لكنها لا ترجع تلك القيمة إلى الدالة <code>main()</code>. ولإصلاح هذا الخطأ، نحتاج إما إلى تغيير <code>findAndReturnMax()</code> لترجع قيمة <code>max</code> أو إلى إضافة وسيط «تمرير بالمؤشّر» تستخدمه الدالة لتعديل قيمة المتغيّر المحلي <code>max</code> في الدالة <code>main()</code>.</p>
<h4><bdi>Example Using GDB to Debug a Program That Crashes (segfaulter.c) </bdi>(مثال على استخدام GDB لتنقيح برنامج ينهار) <span class="content-anchor" id="_segfaulter_"></span></h4>
<p>توضح جلسة GDB المثالية الثانية (المشغَّلة على برنامج <a href="https://diveintosystems.org/book/C3-C_debug/_attachments/segfaulter.c">segfaulter.c</a>) كيف يتصرف GDB عند انهيار برنامج، وكيف يمكننا استخدام GDB للمساعدة في اكتشاف سبب الانهيار.</p>
<p>في هذا المثال، نشغّل برنامج <code>segfaulter</code> في GDB فقط ونتركه ينهار:</p>
<pre><code class="language-bash">$ gcc -g -o segfaulter segfaulter.c
$ gdb ./segfaulter

(gdb) run
Starting program: ./segfaulter

Program received signal SIGSEGV, Segmentation fault.
0x00005555555546f5 <span class="hljs-keyword">in</span> initfunc (array=0x0, len=100) at segfaulter.c:14
14	    array[i] = i;
</code></pre>
<p>بمجرد انهيار البرنامج، يوقف GDB تنفيذ البرنامج عند نقطة انهياره ويستعيد السيطرة. ويتيح GDB للمستخدم إصدار أوامر لفحص حالة البرنامج وقت التشغيل عند نقطة الانهيار، وهو ما يؤدي غالباً إلى اكتشاف سبب انهيار البرنامج وكيفية إصلاح سببه. وأمرا GDB <code>where</code> و<code>list</code> مفيدان بوجه خاص لتحديد أين ينهار البرنامج:</p>
<pre><code>(gdb) where
#0 0x00005555555546f5 in initfunc (array=0x0, len=100) at segfaulter.c:14
#1 0x00005555555547a0 in main (argc=1, argv=0x7fffffffe378) at segfaulter.c:37

(gdb) list
9	int initfunc(int *array, int len) {
10
11	    int i;
12
13	    for(i=1; i &lt;= len; i++) {
14	        array[i] = i;
15	    }
16	    return 0;
17	}
18
</code></pre>
<p>يخبرنا هذا الناتج أن البرنامج ينهار عند السطر 14 في الدالة <code>initfunc()</code>. وقد يخبرنا فحص قيم الوسائط والمتغيّرات المحلية عند السطر 14 بسبب انهياره:</p>
<pre><code>(gdb) print i
$2 = 1
(gdb) print array[i]
Cannot access memory at address 0x4
</code></pre>
<p>تبدو قيمة <code>i</code> جيدة، لكننا نرى خطأً عند محاولة الوصول إلى الفهرس <code>i</code> من <code>array</code>. لنطبع قيمة <code>array</code> (قيمة عنوان أساس المصفوفة) لنرى إن كان ذلك يخبرنا بشيء:</p>
<pre><code>(gdb) print array
$3 = (int *) 0x0
</code></pre>
<p>وجدنا سبب الانهيار! عنوان أساس المصفوفة صفر (أو <code>NULL</code>)، ونعرف أن إلغاء الإشارة إلى مؤشّر فارغ (عبر <code>array[i]</code>) يجعل البرامج تنهار.</p>
<p>لنرَ إن كان يمكننا اكتشاف سبب كون الوسيط <code>array</code> هو <code>NULL</code> بالنظر في إطار مكدّس المستدعي:</p>
<pre><code>(gdb) frame 1
#1 0x00005555555547a0 in main (argc=1, argv=0x7fffffffe378) at segfaulter.c:37
37	  if(initfunc(arr, 100) != 0 ) {
(gdb) list
32	int main(int argc, char *argv[]) {
33
34	    int *arr = NULL;
35	    int max = 6;
36
37	    if(initfunc(arr, 100) != 0 ) {
38	        printf(&quot;init error\\n&quot;);
39	        exit(1);
40	    }
41
(gdb) print arr
$4 = (int *) 0x0
(gdb)
</code></pre>
<p>يُظهر الانتقال إلى إطار مكدّس المستدعي وطباعة قيمة الوسائط التي تمرّرها <code>main()</code> إلى <code>initfunc()</code> أن الدالة <code>main()</code> تمرّر مؤشّراً فارغاً إلى الدالة <code>initfunc()</code>. وبعبارة أخرى، نسي المستخدم تخصيص مصفوفة <code>arr</code> قبل الاستدعاء <code>initfunc()</code>. والإصلاح هو استخدام الدالة <code>malloc()</code> لتخصيص بعض المساحة لـ <code>arr</code> عند السطر 34.</p>
<p>توضح جلسة GDB المثالية هاتان أوامر شائعة الاستخدام لإيجاد الأخطاء في البرامج. وفي القسم التالي، نناقش هذه الأوامر وأوامر GDB أخرى بمزيد من التفصيل.</p>
<p>نُدرج في هذا القسم أوامر GDB الشائعة ونعرض بعض ميزاتها بأمثلة. نناقش أولاً بعض اختصارات لوحة المفاتيح الشائعة التي تجعل استخدام GDB أسهل.</p>
<h3 id="321-keyboard-shortcuts-in-gdb-اختصارات-لوحة-المفاتيح-في-gdb"><bdi>3.2.1. Keyboard Shortcuts in GDB </bdi>(اختصارات لوحة المفاتيح في GDB) <span class="content-anchor" id="_keyboard_shortcuts_in_gdb"></span></h3>
<p>يدعم GDB <strong>إكمال سطر الأوامر</strong>. ويمكن للمستخدم إدخال بادئة فريدة لأمر ما والضغط على مفتاح <code>TAB</code>، وسيحاول GDB إكمال سطر الأمر. كما يمكن استخدام <strong>اختصار قصير</strong> فريد لإصدار كثير من أوامر GDB الشائعة. فمثلاً، بدلاً من إدخال الأمر <code>print x</code>، يمكن للمستخدم إدخال <code>p x</code> فقط لطباعة قيمة <code>x</code>، أو يمكن استخدام <code>l</code> للأمر <code>list</code>، أو <code>n</code> للأمر <code>next</code>.</p>
<p><em>مفتاحا السهمين لأعلى ولأسفل</em> يتنقلان في أسطر أوامر GDB السابقة، ما يلغي الحاجة إلى إعادة كتابتها في كل مرة.</p>
<p>الضغط على مفتاح <code>RETURN</code> في موجّه GDB ينفّذ <em>أحدث أمر سابق</em>. وهذا مفيد بوجه خاص عند التقدم خلال التنفيذ بسلسلة من أوامر <code>next</code> أو <code>step</code>؛ اضغط <code>RETURN</code> فقط وسينفّذ GDB التعليمة التالية.</p>
<h3 id="322-common-gdb-commands-أوامر-gdb-الشائعة"><bdi>3.2.2. Common GDB Commands </bdi>(أوامر GDB الشائعة) <span class="content-anchor" id="_common_gdb_commands"></span></h3>
<p>نلخّص هنا أوامر GDB الأكثر شيوعاً، مجموعةً بحسب وظائفها المتشابهة: أوامر التحكم في تنفيذ البرنامج؛ وأوامر تقييم نقطة تنفيذ البرنامج؛ وأوامر ضبط نقاط التوقّف والتحكم فيها؛ وأوامر طباعة حالة البرنامج وتقييم التعبيرات. ويوفّر أمر GDB <code>help</code> معلومات عن جميع أوامر GDB:</p>
<p><strong><code>help</code></strong>: وثائق المساعدة للموضوعات وأوامر GDB.</p>
<pre><code>help &lt;topic or command&gt;   Shows help available for topic or command

help breakpoints    Shows help information about breakpoints
help print          Shows help information about print command
</code></pre>
<h4><bdi>Commands for Execution Control Flow </bdi>(أوامر التحكم في مسار التنفيذ) <span class="content-anchor" id="_commands_for_execution_control_flow"></span></h4>
<p><strong><code>break</code></strong>: ضبط نقطة توقّف.</p>
<pre><code class="language-javascript"><span class="hljs-keyword">break</span> &lt;func-name&gt;   <span class="hljs-title class_">Set</span> breakpoint at start <span class="hljs-keyword">of</span> <span class="hljs-keyword">function</span> &lt;func-name&gt;
<span class="hljs-keyword">break</span> &lt;line&gt;        <span class="hljs-title class_">Set</span> breakpoint at line number &lt;line&gt;
<span class="hljs-keyword">break</span> &lt;<span class="hljs-attr">filename</span>:&gt;&lt;line&gt;  <span class="hljs-title class_">Set</span> breakpoint at &lt;line&gt; <span class="hljs-keyword">in</span> file &lt;filename&gt;

<span class="hljs-keyword">break</span> main          <span class="hljs-title class_">Set</span> breakpoint at beginning <span class="hljs-keyword">of</span> main
<span class="hljs-keyword">break</span> <span class="hljs-number">13</span>            <span class="hljs-title class_">Set</span> breakpoint at line <span class="hljs-number">13</span>
<span class="hljs-keyword">break</span> gofish.<span class="hljs-property">c</span>:<span class="hljs-number">34</span>   <span class="hljs-title class_">Set</span> breakpoint at line <span class="hljs-number">34</span> <span class="hljs-keyword">in</span> gofish.<span class="hljs-property">c</span>
<span class="hljs-keyword">break</span> main.<span class="hljs-property">c</span>:<span class="hljs-number">34</span>     <span class="hljs-title class_">Set</span> breakpoint at line <span class="hljs-number">34</span> <span class="hljs-keyword">in</span> main.<span class="hljs-property">c</span>
</code></pre>
<p>تحديد سطر في ملف محدد (كما في <code>break gofish.c:34</code>) يتيح للمستخدم ضبط نقاط توقّف في برامج C تمتد عبر عدة ملفات شيفرة مصدرية C (ملفات .c). وهذه الميزة مفيدة بوجه خاص عندما لا تكون نقطة التوقّف المضبوطة في الملف نفسه الذي فيه الشيفرة عند نقطة إيقاف البرنامج.</p>
<p><strong><code>run</code></strong>: بدء تشغيل البرنامج الجاري تنقيحه من البداية.</p>
<pre><code>run &lt;command line arguments&gt;

run             Run with no command line arguments
run 2 40 100    Run with 3 command line arguments: 2, 40, 100
</code></pre>
<p><strong><code>continue</code></strong> (<code>cont</code>): متابعة التنفيذ من نقطة توقّف</p>
<pre><code>continue
</code></pre>
<p><strong><code>step</code></strong> (<code>s</code>): تنفيذ السطر (الأسطر) التالية من شيفرة C المصدرية للبرنامج، مع الدخول إلى دالة إذا نُفِّذ استدعاء دالة في الأسطر.</p>
<pre><code>step          Execute next line (stepping into a function)
step &lt;count&gt;  Executes next &lt;count&gt; lines of program code

step 10       Executes the next 10 lines (stepping into functions)
</code></pre>
<p>في حالة الأمر <code>step </code>، إذا احتوى سطر على استدعاء دالة، تُحتسب أسطر الدالة المستدعاة في المجموع <code>count</code> للأسطر المطلوب التقدم خلالها. وبذلك قد يؤدي <code>step </code> إلى توقف البرنامج داخل دالة استُدعيت من نقطة الإيقاف التي صدر عندها الأمر <code>step </code>.</p>
<p><strong><code>next</code></strong> (<code>n</code>): يشبه الأمر <code>step</code>، لكنه يعامل استدعاء الدالة كسطر واحد. وبعبارة أخرى، عندما تحتوي التعليمة التالية استدعاء دالة، لا يدخل <code>next</code> إلى تنفيذ الدالة بل يوقف البرنامج بعد عودة استدعاء الدالة (أي يوقف البرنامج عند السطر التالي في الشيفرة بعد السطر الذي فيه استدعاء الدالة).</p>
<pre><code>next            Execute the next line
next &lt;count&gt;    Executes next &lt;count&gt; instructions
</code></pre>
<p><strong><code>until</code></strong>: تنفيذ البرنامج حتى يبلغ رقم سطر الشيفرة المصدرية المحدد.</p>
<pre><code>until &lt;line&gt;    Executes until hit line number &lt;line&gt;
</code></pre>
<p><strong><code>quit</code></strong>: الخروج من GDB</p>
<pre><code>quit
</code></pre>
<h4><bdi>Commands for Examining the Execution Point and Listing Program Code </bdi>(أوامر فحص نقطة التنفيذ وسرد شيفرة البرنامج) <span class="content-anchor" id="_commands_for_examining_the_execution_point_and_listing_program_code"></span></h4>
<p><strong><code>list</code></strong>: سرد شيفرة البرنامج المصدرية.</p>
<pre><code class="language-javascript">list                <span class="hljs-title class_">Lists</span> next few lines <span class="hljs-keyword">of</span> program source code
list &lt;line&gt;         <span class="hljs-title class_">Lists</span> lines around line number &lt;line&gt; <span class="hljs-keyword">of</span> program
list &lt;start&gt; &lt;end&gt;  <span class="hljs-title class_">Lists</span> line numbers &lt;start&gt; through &lt;end&gt;
list &lt;func-name&gt;    <span class="hljs-title class_">Lists</span> lines around beginning <span class="hljs-keyword">of</span> <span class="hljs-keyword">function</span> &lt;func-name&gt;

list <span class="hljs-number">30</span> <span class="hljs-number">100</span>         <span class="hljs-title class_">List</span> source code lines <span class="hljs-number">30</span> to <span class="hljs-number">100</span>
</code></pre>
<p><strong><code>where</code></strong> (<code>backtrace</code>، <code>bt</code>): عرض محتويات المكدّس (تسلسل استدعاءات الدوال عند النقطة الحالية من تنفيذ البرنامج). ويساعد الأمر <code>where</code> في تحديد موقع انهيار برنامج بدقة وفي فحص الحالة عند الواجهة بين استدعاءات الدوال وعودتها، مثل قيم الوسائط الممرَّرة إلى الدوال.</p>
<pre><code>where
</code></pre>
<p><strong><code>frame</code> <frame-num></strong>: الانتقال إلى سياق إطار المكدّس رقم <frame-num>. وبشكل افتراضي، يكون البرنامج متوقفاً في سياق الإطار 0، أي الإطار في أعلى المكدّس. ويمكن استخدام الأمر <code>frame</code> للانتقال إلى سياق إطار مكدّس آخر. وكثيراً ما ينتقل مستخدمو GDB إلى إطار مكدّس آخر لطباعة قيم وسائط ومتغيّرات محلية لدالة أخرى.</p>
<pre><code>frame &lt;frame-num&gt;   Sets current stack frame to &lt;frame-num&gt;
info frame          Show state about current stack frame

frame 3             Move into stack frame 3's context (0 is top frame)
</code></pre>
<h4><bdi>Commands for Setting and Manipulating Breakpoints </bdi>(أوامر ضبط نقاط التوقّف والتلاعب بها) <span class="content-anchor" id="_commands_for_setting_and_manipulating_breakpoints"></span></h4>
<p><strong><code>break</code></strong>: ضبط نقطة توقّف (يوجد مزيد من الشرح عن هذا الأمر في <a href="#_commands_for_execution_control_flow">قسم أوامر التحكم في مسار التنفيذ</a> أعلاه.)</p>
<pre><code>break &lt;func-name&gt;   Set a breakpoint at start of a function
break &lt;line&gt;        Set a breakpoint at a line number

break main          Set a breakpoint at start of main
break 12            Set a breakpoint at line 12
break file.c:34     Set a breakpoint at line 34 of file.c
</code></pre>
<p><strong><code>enable</code></strong>، <strong><code>disable</code></strong>، <strong><code>ignore</code></strong>، <strong><code>delete</code></strong>، <strong><code>clear</code></strong>: تمكين نقطة توقّف أو أكثر أو تعطيلها أو تجاهلها عدداً من المرات أو حذفها. ويحذف الأمر <code>delete</code> نقطة توقّف برقمها. وفي المقابل، يؤدي استخدام الأمر <code>clear</code> إلى حذف نقطة توقّف عند موقع معيّن في الشيفرة المصدرية.</p>
<pre><code class="language-sql">disable <span class="hljs-operator">&lt;</span>bnums ...<span class="hljs-operator">&gt;</span>    Disable <span class="hljs-keyword">one</span> <span class="hljs-keyword">or</span> more breakpoints
enable  <span class="hljs-operator">&lt;</span>bnums ...<span class="hljs-operator">&gt;</span>    Enable <span class="hljs-keyword">one</span> <span class="hljs-keyword">or</span> more breakpoints
ignore  <span class="hljs-operator">&lt;</span>bpnum<span class="hljs-operator">&gt;</span> <span class="hljs-operator">&lt;</span>num<span class="hljs-operator">&gt;</span>  Don<span class="hljs-string">&#x27;t pause at breakpoint &lt;bpnum&gt;
                         the next &lt;num&gt; times it&#x27;</span>s hit
<span class="hljs-keyword">delete</span>  <span class="hljs-operator">&lt;</span>bpnum<span class="hljs-operator">&gt;</span>        <span class="hljs-keyword">Delete</span> breakpoint number <span class="hljs-operator">&lt;</span>bpnum<span class="hljs-operator">&gt;</span>
<span class="hljs-keyword">delete</span>                 Deletes <span class="hljs-keyword">all</span> breakpoints
clear <span class="hljs-operator">&lt;</span>line<span class="hljs-operator">&gt;</span>           <span class="hljs-keyword">Delete</span> breakpoint <span class="hljs-keyword">at</span> line <span class="hljs-operator">&lt;</span>line<span class="hljs-operator">&gt;</span>
clear <span class="hljs-operator">&lt;</span>func<span class="hljs-operator">-</span>name<span class="hljs-operator">&gt;</span>      <span class="hljs-keyword">Delete</span> breakpoint <span class="hljs-keyword">at</span> <span class="hljs-keyword">function</span> <span class="hljs-operator">&lt;</span>func<span class="hljs-operator">-</span>name<span class="hljs-operator">&gt;</span>

info break      List breakpoint info (including breakpoint bnums)
disable <span class="hljs-number">3</span>       Disable breakpoint number <span class="hljs-number">3</span>
ignore  <span class="hljs-number">2</span>  <span class="hljs-number">5</span>    Ignore the next <span class="hljs-number">5</span> times breakpoint <span class="hljs-number">2</span> <span class="hljs-keyword">is</span> hit
enable  <span class="hljs-number">3</span>       Enable breakpoint number <span class="hljs-number">3</span>
<span class="hljs-keyword">delete</span>  <span class="hljs-number">1</span>       <span class="hljs-keyword">Delete</span> breakpoint number <span class="hljs-number">1</span>
clear   <span class="hljs-number">124</span>     <span class="hljs-keyword">Delete</span> breakpoint <span class="hljs-keyword">at</span> source code line <span class="hljs-number">124</span>
</code></pre>
<p><strong><code>condition</code></strong>: ضبط شروط على نقاط التوقّف. ونقطة التوقّف الشرطية هي التي لا تنقل السيطرة إلى GDB إلا عندما يتحقق شرط معيّن. ويمكن استخدامها للتوقف عند نقطة توقّف داخل حلقة فقط بعد عدد معيّن من التكرارات (بإضافة شرط على متغيّر عدّاد الحلقة)، أو لإيقاف البرنامج عند نقطة توقّف فقط عندما تكون لقيمة متغيّر قيمة مهمة لأغراض التنقيح (بتجنّب إيقاف البرنامج في أوقات أخرى).</p>
<pre><code class="language-javascript">condition &lt;bpnum&gt; &lt;exp&gt;    <span class="hljs-title class_">Sets</span> breakpoint number &lt;bpnum&gt; to <span class="hljs-keyword">break</span>
                           only when expression &lt;exp&gt; is <span class="hljs-literal">true</span>

<span class="hljs-keyword">break</span> <span class="hljs-number">28</span>            <span class="hljs-title class_">Set</span> breakpoint at line <span class="hljs-number">28</span> (<span class="hljs-keyword">in</span> <span class="hljs-keyword">function</span> play)
info <span class="hljs-keyword">break</span>          <span class="hljs-title class_">Lists</span> information about all breakpoints
  <span class="hljs-title class_">Num</span> <span class="hljs-title class_">Type</span>           <span class="hljs-title class_">Disp</span> <span class="hljs-title class_">Enb</span> <span class="hljs-title class_">Address</span>    <span class="hljs-title class_">What</span>
   <span class="hljs-number">1</span>   breakpoint    keep y   <span class="hljs-number">0x080483a3</span> <span class="hljs-keyword">in</span> play at gofish.<span class="hljs-property">c</span>:<span class="hljs-number">28</span>

condition <span class="hljs-number">1</span> (i &gt; <span class="hljs-number">1000</span>)     <span class="hljs-title class_">Set</span> condition on breakpoint <span class="hljs-number">1</span>
</code></pre>
<h4><bdi>Commands for Examining and Evaluating Program State and Expressions </bdi>(أوامر فحص حالة البرنامج والتعبيرات وتقييمها) <span class="content-anchor" id="_commands_for_examining_and_evaluating_program_state_and_expressions"></span></h4>
<p><strong><code>print</code></strong> (<code>p</code>): عرض قيمة تعبير. ورغم أن مستخدمي GDB يطبعون عادةً قيمة متغيّر برنامج، فإن GDB سيطبع قيمة أي تعبير C (حتى التعبيرات غير الموجودة في شيفرة البرنامج). ويدعم أمر print الطباعة بصيغ مختلفة ويدعم معاملات بتمثيلات عددية مختلفة.</p>
<pre><code>print &lt;exp&gt;     Display the value of expression &lt;exp&gt;

p i             print the value of i
p i+3           print the value of (i+3)
</code></pre>
<p>للطباعة بصيغ مختلفة:</p>
<pre><code>print    &lt;exp&gt;     Print value of the expression as unsigned int
print/x  &lt;exp&gt;     Print value of the expression in hexadecimal
print/t  &lt;exp&gt;     Print value of the expression in binary
print/d  &lt;exp&gt;     Print value of the expression as signed int
print/c  &lt;exp&gt;     Print ASCII value of the expression
print  (int)&lt;exp&gt;  Print value of the expression as unsigned int

print/x 123        Prints  0x7b
print/t 123        Print  1111011
print/d 0x1c       Prints 28
print/c 99         Prints 'c'
print (int)'c'     Prints  99
</code></pre>
<p>لتحديد تمثيلات عددية مختلفة في التعبير (التمثيل الافتراضي للأعداد هو التمثيل العشري):</p>
<pre><code>0x prefix for hex: 0x1c
0b prefix for binary: 0b101

print 0b101        Prints 5 (default format is decimal)
print 0b101 + 3    Prints 8
print 0x12  + 2    Prints 20 (hex 12 is 18 in decimal)
print/x 0x12  + 2  Prints 0x14 (decimal 20 in hexadecimal format)
</code></pre>
<p>أحياناً، قد تتطلب التعبيرات تحويل نوع صريحاً لإخبار <code>print</code> كيفية تفسيرها. فمثلاً هنا، إعادة تحويل قيمة عنوان إلى نوع محدد (<code>int *</code>) ضرورية قبل إمكانية إلغاء الإشارة إلى العنوان (وإلا فلا يعرف GDB كيفية إلغاء الإشارة إلى العنوان):</p>
<pre><code>print *(int *)0x8ff4bc10   Print int value at address 0x8ff4bc10
</code></pre>
<p>عند استخدام <code>print</code> لعرض قيمة متغيّر مؤشّر بعد إلغاء الإشارة، لا يكون تحويل النوع ضرورياً، لأن GDB يعرف نوع متغيّر المؤشّر ويعرف كيفية إلغاء الإشارة إلى قيمته. فمثلاً، إذا أُعلن <code>ptr</code> كـ <code>int *</code> فيمكن عرض القيمة الصحيحة التي يشير إليها هكذا:</p>
<pre><code>print *ptr      Print the int value pointed to by ptr
</code></pre>
<p>لطباعة قيمة مخزّنة في سجل عتادي:</p>
<pre><code>print $eax      Print the value stored in the eax register
</code></pre>
<p><strong><code>display</code></strong>: عرض قيمة تعبير تلقائياً عند الوصول إلى نقطة توقّف. وصياغة التعبير هي نفسها صياغة الأمر <code>print</code>.</p>
<pre><code>display &lt;exp&gt;   Display value of &lt;exp&gt; at every breakpoint

display i
display array[i]
</code></pre>
<p><strong><code>x</code></strong> (فحص الذاكرة): عرض محتويات موقع ذاكرة. ويشبه هذا الأمر <code>print</code> لكنه يفسّر وسيطته كقيمة عنوان يُلغي الإشارة إليها لطباعة القيمة المخزّنة عند العنوان.</p>
<pre><code>x &lt;memory address expression&gt;

x  0x5678       Examine the contents of memory location 0x5678
x  ptr          Examine the contents of memory that ptr points to
x  &amp;temp        Can specify the address of a variable
                 (this command is equivalent to: print temp)
</code></pre>
<p>مثل <code>print</code> يستطيع <code>x</code> عرض القيم بصيغ مختلفة (مثلاً كـ <code>int</code> أو <code>char</code> أو سلسلة نصية).</p>
<p><strong>تحذير — تنسيق أمر examine ثابت (sticky)</strong></p>
<blockquote>
<p><em>التنسيق الثابت</em> يعني أن GDB يتذكر إعداد التنسيق الحالي ويطبقه على الاستدعاءات اللاحقة لـ <code>x</code> التي لا تحدد تنسيقاً. فمثلاً، إذا أدخل المستخدم الأمر <code>x/c</code> فإن جميع التنفيذات اللاحقة لـ <code>x</code> دون تنسيق ستستخدم صيغة <code>/c</code>. ونتيجةً لذلك، لا تحتاج خيارات التنسيق إلى تحديد صريح بأمر <code>x</code> إلا عندما يرغب المستخدم في تغييرات في وحدات عنوان الذاكرة أو التكرار أو صيغة العرض الخاصة بأحدث استدعاء لـ <code>x</code>.</p>
</blockquote>
<p>بشكل عام، يأخذ <code>x</code> ما يصل إلى ثلاثة وسائط تنسيق (<code>x/nfu </code>)؛ ولا يهم ترتيب سردها:</p>
<ol>
<li>
<p>n: عدد التكرار (قيمة صحيحة موجبة)</p>
</li>
<li>
<p>f: صيغة العرض (s: سلسلة نصية، i: تعليمة، x: ست عشري، d: عشري، t: ثنائي، a: عنوان، …)</p>
</li>
<li>
<p>u: صيغة الوحدات (عدد البايتات) (b: بايت، h: بايتان، w: 4 بايتات، g: 8 بايتات)</p>
</li>
</ol>
<p>وفيما يلي بعض الأمثلة (افترض أن <code>s1 = &quot;Hello There&quot;</code> عند عنوان الذاكرة <code>0x40062d</code>):</p>
<pre><code class="language-javascript">x/d   ptr       <span class="hljs-title class_">Print</span> value stored at what ptr points to, <span class="hljs-keyword">in</span> decimal
x/a   &amp;ptr      <span class="hljs-title class_">Print</span> value stored at address <span class="hljs-keyword">of</span> ptr, <span class="hljs-keyword">as</span> an address
x/wx  &amp;temp     <span class="hljs-title class_">Print</span> <span class="hljs-number">4</span>-byte value at address <span class="hljs-keyword">of</span> temp, <span class="hljs-keyword">in</span> hexadecimal
x/10dh  <span class="hljs-number">0x1234</span>  <span class="hljs-title class_">Print</span> <span class="hljs-number">10</span> short values starting at address <span class="hljs-number">0x1234</span>, <span class="hljs-keyword">in</span> decimal

x/4c s1         <span class="hljs-title class_">Examine</span> the first <span class="hljs-number">4</span> chars <span class="hljs-keyword">in</span> s1
    <span class="hljs-number">0x40062d</span>   <span class="hljs-number">72</span> <span class="hljs-string">&#x27;H&#x27;</span>  <span class="hljs-number">101</span> <span class="hljs-string">&#x27;e&#x27;</span>  <span class="hljs-number">108</span> <span class="hljs-string">&#x27;l&#x27;</span>  <span class="hljs-number">108</span> <span class="hljs-string">&#x27;l&#x27;</span>

x/s s1         <span class="hljs-title class_">Examine</span> memory location associated <span class="hljs-keyword">with</span> <span class="hljs-keyword">var</span> s1 <span class="hljs-keyword">as</span> a string
    <span class="hljs-number">0x40062d</span>   <span class="hljs-string">&quot;Hello There&quot;</span>

x/wd s1        <span class="hljs-title class_">Examine</span> the memory location assoc <span class="hljs-keyword">with</span> <span class="hljs-keyword">var</span> s1 <span class="hljs-keyword">as</span> an <span class="hljs-title function_">int</span>
                (because formatting is sticky, need to explicitly set
                units to <span class="hljs-title function_">word</span> (w) after x/s command sets units to byte)
    <span class="hljs-number">0x40062d</span>   <span class="hljs-number">72</span>

x/8d s1        <span class="hljs-title class_">Examine</span> <span class="hljs-variable constant_">ASCII</span> values <span class="hljs-keyword">of</span> the first <span class="hljs-number">8</span> chars <span class="hljs-keyword">of</span> s1
    <span class="hljs-number">0x40062d</span>:  <span class="hljs-number">72</span>  <span class="hljs-number">101</span> <span class="hljs-number">108</span> <span class="hljs-number">108</span> <span class="hljs-number">111</span> <span class="hljs-number">32</span>  <span class="hljs-number">84</span>  <span class="hljs-number">104</span>
</code></pre>
<p><strong><code>whatis</code></strong>: عرض نوع تعبير.</p>
<pre><code>whatis &lt;exp&gt;       Display the data type of an expression

whatis (x + 3.4)   Displays:  type = double
</code></pre>
<p><strong><code>set</code></strong>: إسناد/تغيير قيمة متغيّر برنامج، أو إسناد قيمة لتُخزَّن عند عنوان ذاكرة محدد، أو في سجل آلة محدد.</p>
<pre><code class="language-javascript">set &lt;variable&gt; = &lt;exp&gt;   <span class="hljs-title class_">Sets</span> variable &lt;variable&gt; to expression &lt;exp&gt;

set x = <span class="hljs-number">123</span> * y   <span class="hljs-title class_">Set</span> <span class="hljs-keyword">var</span> x<span class="hljs-string">&#x27;s value to (123 * y)
</span></code></pre>
<p><strong><code>info</code></strong>: يسرد معلومات عن حالة البرنامج وحالة المنقّح. وهناك عدد كبير من خيارات <code>info</code> للحصول على معلومات عن حالة تنفيذ البرنامج الحالية وعن المنقّح. ومن الأمثلة القليلة:</p>
<pre><code>help info       Shows all the info options
help status     Lists more info and show commands

info locals     Shows local variables in current stack frame
info args       Shows the argument variable of current stack frame
info break      Shows breakpoints
info frame      Shows information about the current stack frame
info registers    Shows register values
info breakpoints  Shows the status of all breakpoints
</code></pre>
<p>لمزيد من المعلومات عن هذه الأوامر وأوامر GDB أخرى، انظر صفحة دليل GDB (<code>man gdb</code>) و<a href="https://www.gnu.org/software/gdb/">الصفحة الرئيسية لمنقّح GNU</a>.</p>
<p>تسلّط أداة Memcheck من Valgrind الضوء على أخطاء ذاكرة الكومة في البرامج. وذاكرة الكومة هي جزء ذاكرة البرنامج قيد التشغيل الذي يُخصَّص ديناميكياً باستدعاءات <code>malloc()</code> ويُحرَّر باستدعاءات <code>free()</code> في برامج C. وتشمل أنواع أخطاء الذاكرة التي يجدها Valgrind:</p>
<p>قراءة (جلب) قيمة من ذاكرة غير مهيّأة. فمثلاً:</p>
<pre><code class="language-c"><span class="hljs-type">int</span> *ptr, x;
ptr = <span class="hljs-built_in">malloc</span>(<span class="hljs-keyword">sizeof</span>(<span class="hljs-type">int</span>) * <span class="hljs-number">10</span>);
x = ptr[<span class="hljs-number">3</span>];    <span class="hljs-comment">// reading from uninitialized memory</span>
</code></pre>
<p>قراءة (جلب) أو كتابة (ضبط) قيمة عند موقع ذاكرة غير مخصَّص، وهو ما يشير غالباً إلى خطأ تجاوز حدود المصفوفة. فمثلاً:</p>
<pre><code class="language-c">ptr[<span class="hljs-number">11</span>] = <span class="hljs-number">100</span>;  <span class="hljs-comment">// writing to unallocated memory (no 11th element)</span>
x = ptr[<span class="hljs-number">11</span>];    <span class="hljs-comment">// reading from unallocated memory</span>
</code></pre>
<p>تحرير ذاكرة محرَّرة سابقاً. فمثلاً:</p>
<pre><code class="language-c"><span class="hljs-built_in">free</span>(ptr);
<span class="hljs-built_in">free</span>(ptr); <span class="hljs-comment">// freeing the same pointer a second time</span>
</code></pre>
<p>تسريبات الذاكرة. و<strong>تسريب الذاكرة</strong> (memory leak) قطعة من مساحة ذاكرة الكومة المخصَّصة لا يشير إليها أي متغيّر مؤشّر في البرنامج، وبالتالي لا يمكن تحريرها. أي أن تسريب الذاكرة يحدث عندما يفقد البرنامج عنوان قطعة مخصَّصة من مساحة الكومة. فمثلاً:</p>
<pre><code class="language-c">ptr = <span class="hljs-built_in">malloc</span>(<span class="hljs-keyword">sizeof</span>(<span class="hljs-type">int</span>) * <span class="hljs-number">10</span>);
ptr = <span class="hljs-built_in">malloc</span>(<span class="hljs-keyword">sizeof</span>(<span class="hljs-type">int</span>) * <span class="hljs-number">5</span>);  <span class="hljs-comment">// memory leak of first malloc of 10 ints</span>
</code></pre>
<p>قد تؤدي تسريبات الذاكرة في النهاية إلى نفاد مساحة ذاكرة الكومة من البرنامج، ما يؤدي إلى فشل استدعاءات لاحقة لـ <code>malloc()</code>. أما أنواع أخطاء الوصول إلى الذاكرة الأخرى، مثل القراءات والكتابات غير الصالحة، فقد تؤدي إلى انهيار البرنامج أو إلى تعديل محتويات ذاكرة البرنامج بطرق تبدو غامضة.</p>
<p>أخطاء الوصول إلى الذاكرة من أصعب الأخطاء إيجاداً في البرامج. فكثيراً ما لا يؤدي خطأ الوصول إلى الذاكرة فوراً إلى خطأ ملحوظ في تنفيذ البرنامج. بل قد يطلق خطأً يحدث لاحقاً في التنفيذ، غالباً في جزء من البرنامج لا علاقة ظاهرية له بمصدر الخطأ. وفي أوقات أخرى، قد يعمل برنامج به خطأ وصول إلى الذاكرة بصورة صحيحة على بعض المدخلات وينهار على مدخلات أخرى، ما يجعل سبب الخطأ صعب الإيجاد والإصلاح.</p>
<p>تساعد أداة Valgrind المبرمج على تحديد أخطاء الوصول إلى ذاكرة الكومة الصعبة الإيجاد والإصلاح هذه، موفّرةً قدراً كبيراً من وقت وجهد التنقيح. كما تساعد Valgrind المبرمج في تحديد أي أخطاء كامنة في ذاكرة الكومة لم تُكتشف في اختبار شيفرته وتنقيحها.</p>
<h3 id="331-an-example-program-with-a-heap-memory-access-error-برنامج-مثال-به-خطأ-وصول-إلى-ذاكرة-الكومة"><bdi>3.3.1. An Example Program with a Heap Memory Access Error </bdi>(برنامج مثال به خطأ وصول إلى ذاكرة الكومة) <span class="content-anchor" id="_an_example_program_with_a_heap_memory_access_error"></span></h3>
<p>كمثال على صعوبة اكتشاف برامج بها أخطاء وصول إلى الذاكرة وإصلاحها، تأمّل البرنامج الصغير التالي (<a href="https://diveintosystems.org/book/C3-C_debug/_attachments/bigfish.c">bigfish.c</a>). يعرض هذا البرنامج خطأ «كتابة إلى ذاكرة كومة غير مخصَّصة» في حلقة <code>for</code> الثانية، عندما يسنِد قيماً تتجاوز حدود مصفوفة <code>bigfish</code> (ملاحظة: تتضمن القائمة أرقام أسطر الشيفرة المصدرية، وتعريف الدالة <code>print_array()</code> غير معروض، لكنه يتصرف كما هو موصوف):</p>
<pre><code class="language-c"> <span class="hljs-number">1</span>  <span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;stdio.h&gt;</span></span>
 <span class="hljs-number">2</span>  <span class="hljs-meta">#<span class="hljs-keyword">include</span> <span class="hljs-string">&lt;stdlib.h&gt;</span></span>
 <span class="hljs-number">3</span>
 <span class="hljs-number">4</span>  <span class="hljs-comment">/* print size elms of array p with name name */</span>
 <span class="hljs-number">5</span>  <span class="hljs-type">void</span> <span class="hljs-title function_">print_array</span><span class="hljs-params">(<span class="hljs-type">int</span> *p, <span class="hljs-type">int</span> size, <span class="hljs-type">char</span> *name)</span> ;
 <span class="hljs-number">6</span>
 <span class="hljs-number">7</span>  <span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">(<span class="hljs-type">int</span> argc, <span class="hljs-type">char</span> *argv[])</span> {
 <span class="hljs-number">8</span>      <span class="hljs-type">int</span> *bigfish, *littlefish, i;
 <span class="hljs-number">9</span>
<span class="hljs-number">10</span>      <span class="hljs-comment">// allocate space for two int arrays</span>
<span class="hljs-number">11</span>      bigfish = (<span class="hljs-type">int</span> *)<span class="hljs-built_in">malloc</span>(<span class="hljs-keyword">sizeof</span>(<span class="hljs-type">int</span>) * <span class="hljs-number">10</span>);
<span class="hljs-number">12</span>      littlefish = (<span class="hljs-type">int</span> *)<span class="hljs-built_in">malloc</span>(<span class="hljs-keyword">sizeof</span>(<span class="hljs-type">int</span>) * <span class="hljs-number">10</span>);
<span class="hljs-number">13</span>      <span class="hljs-keyword">if</span> (!bigfish || !littlefish) {
<span class="hljs-number">14</span>          <span class="hljs-built_in">printf</span>(<span class="hljs-string">&quot;Error: malloc failed\\n&quot;</span>);
<span class="hljs-number">15</span>          <span class="hljs-built_in">exit</span>(<span class="hljs-number">1</span>);
<span class="hljs-number">16</span>      }
<span class="hljs-number">17</span>      <span class="hljs-keyword">for</span> (i=<span class="hljs-number">0</span>; i &lt; <span class="hljs-number">10</span>; i++) {
<span class="hljs-number">18</span>          bigfish[i] = <span class="hljs-number">10</span> + i;
<span class="hljs-number">19</span>          littlefish[i] = i;
<span class="hljs-number">20</span>      }
<span class="hljs-number">21</span>      print_array(bigfish,<span class="hljs-number">10</span>, <span class="hljs-string">&quot;bigfish&quot;</span>);
<span class="hljs-number">22</span>      print_array(littlefish,<span class="hljs-number">10</span>, <span class="hljs-string">&quot;littlefish&quot;</span>);
<span class="hljs-number">23</span>
<span class="hljs-number">24</span>      <span class="hljs-comment">// here is a heap memory access error</span>
<span class="hljs-number">25</span>      <span class="hljs-comment">// (write beyond bounds of allocated memory):</span>
<span class="hljs-number">26</span>      <span class="hljs-keyword">for</span> (i=<span class="hljs-number">0</span>; i &lt; <span class="hljs-number">13</span>; i++) {
<span class="hljs-number">27</span>          bigfish[i] = <span class="hljs-number">66</span> + i;
<span class="hljs-number">28</span>      }
<span class="hljs-number">29</span>      <span class="hljs-built_in">printf</span>(<span class="hljs-string">&quot;\\nafter loop:\\n&quot;</span>);
<span class="hljs-number">30</span>      print_array(bigfish,<span class="hljs-number">10</span>, <span class="hljs-string">&quot;bigfish&quot;</span>);
<span class="hljs-number">31</span>      print_array(littlefish,<span class="hljs-number">10</span>, <span class="hljs-string">&quot;littlefish&quot;</span>);
<span class="hljs-number">32</span>
<span class="hljs-number">33</span>      <span class="hljs-built_in">free</span>(bigfish);
<span class="hljs-number">34</span>      <span class="hljs-built_in">free</span>(littlefish);  <span class="hljs-comment">// program will crash here</span>
<span class="hljs-number">35</span>      <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;
<span class="hljs-number">36</span>  }
</code></pre>
<p>في الدالة <code>main()</code>، تسبب حلقة <code>for</code> الثانية خطأ وصول إلى ذاكرة الكومة عند كتابتها إلى ثلاثة فهارس تتجاوز حدود مصفوفة <code>bigfish</code> (الفهارس 10 و11 و12). ولا ينهار البرنامج عند نقطة وقوع الخطأ (عند تنفيذ حلقة <code>for</code> الثانية)؛ بل ينهار لاحقاً في تنفيذه عند الاستدعاء <code>free(littlefish)</code>:</p>
<pre><code>bigfish:
 10  11  12  13  14  15  16  17  18  19
littlefish:
  0   1   2   3   4   5   6   7   8   9

after loop:
bigfish:
 66  67  68  69  70  71  72  73  74  75
littlefish:
 78   1   2   3   4   5   6   7   8   9
Segmentation fault (core dumped)
</code></pre>
<p>يشير تشغيل هذا البرنامج في GDB إلى انهيار البرنامج بخطأ segfault عند الاستدعاء <code>free(littlefish)</code>. وقد يجعل الانهيار عند هذه النقطة المبرمج يشتبه في وجود خطأ في الوصولات إلى مصفوفة <code>littlefish</code>. غير أن سبب الخطأ يعود إلى كتابات في مصفوفة <code>bigfish</code> ولا علاقة له بأخطاء في كيفية وصول البرنامج إلى مصفوفة <code>littlefish</code>.</p>
<p>السبب الأرجح لانهيار البرنامج أن حلقة <code>for</code> تتجاوز حدود مصفوفة <code>bigfish</code> وتكتب فوق الذاكرة بين موقع ذاكرة الكومة لآخر عنصر مخصَّص في <code>bigfish</code> وأول عنصر مخصَّص في <code>littlefish</code>. وتستخدم <code>malloc()</code> مواقع ذاكرة الكومة بينهما (ومباشرة قبل العنصر الأول من <code>littlefish</code>) لتخزين بيانات وصفية عن ذاكرة الكومة المخصَّصة لمصفوفة <code>littlefish</code>. وداخلياً، تستخدم الدالة <code>free()</code> هذه البيانات الوصفية لتحديد مقدار ذاكرة الكومة المطلوب تحريرها. وتكتب التعديلات على الفهرس <code>10</code> والفهرس <code>11</code> من <code>bigfish</code> فوق قيم البيانات الوصفية هذه، ما يؤدي إلى انهيار البرنامج عند الاستدعاء <code>free(littlefish)</code>. ونلاحظ، مع ذلك، أن ليست كل تطبيقات الدالة <code>malloc()</code> تستخدم هذه الاستراتيجية.</p>
<p>ولأن البرنامج يتضمن شيفرة لطباعة <code>littlefish</code> بعد خطأ الوصول إلى الذاكرة في <code>bigfish</code>، فقد يكون سبب الخطأ أوضح للمبرمج: فحلقة <code>for</code> الثانية تعدّل بطريقة ما محتويات مصفوفة <code>littlefish</code> (فتتغير قيمة عنصرها 0 «بشكل غامض» من <code>0</code> إلى <code>78</code> بعد الحلقة). غير أنه حتى في هذا البرنامج الصغير جداً، قد يكون إيجاد الخطأ الحقيقي صعباً: فلو لم يطبع البرنامج <code>littlefish</code> بعد حلقة <code>for</code> الثانية التي بها خطأ الوصول إلى الذاكرة، أو لو كان الحد الأعلى لحلقة <code>for</code> هو <code>12</code> بدلاً من <code>13</code>، لما ظهر أي تغيير غامض مرئي في قيم متغيّرات البرنامج يساعد المبرمج على رؤية أن هناك خطأً في كيفية وصول البرنامج إلى مصفوفة <code>bigfish</code>.</p>
<p>وفي البرامج الأكبر، قد يكون خطأ وصول إلى الذاكرة من هذا النوع في جزء مختلف جداً من شيفرة البرنامج عن الجزء الذي ينهار. وقد لا توجد أيضاً علاقة منطقية بين المتغيّرات المستخدمة للوصول إلى ذاكرة كومة فُسدت والمتغيّرات التي استُخدمت لكتابة فوق الذاكرة نفسها عن طريق الخطأ؛ بل علاقتهما الوحيدة أنهما يشيران إلى عناوين ذاكرة مخصَّصة متقاربة في الكومة. ولاحظ أن هذا الوضع قد يختلف من تشغيل لآخر للبرنامج وأن هذا السلوك غالباً ما يكون مخفياً عن المبرمج. وبالمثل، قد لا يكون لبعض الوصولات السيئة إلى الذاكرة أي أثر ملحوظ في إحدى تشغيلات البرنامج، ما يجعل هذه الأخطاء صعبة الاكتشاف. وكلما بدا أن برنامجك يعمل جيداً على بعض المدخلات لكنه ينهار على مدخلات أخرى، فهذه علامة على خطأ وصول إلى الذاكرة في البرنامج.</p>
<p>قد توفّر أدوات مثل Valgrind أياماً من وقت التنقيح بتوجيه المبرمجين سريعاً إلى مصدر أخطاء الوصول إلى ذاكرة الكومة في شيفرتهم وأنواعها. وفي البرنامج السابق، يحدد Valgrind النقطة التي يقع فيها الخطأ (عندما يصل البرنامج إلى عناصر تتجاوز حدود مصفوفة <code>bigfish</code>). وتتضمن رسالة خطأ Valgrind نوع الخطأ، والنقطة في البرنامج التي يقع فيها الخطأ، ومكان تخصيص ذاكرة الكومة القريبة من الوصول السيئ إلى الذاكرة في البرنامج. فمثلاً، فيما يلي المعلومات التي سيعرضها Valgrind عند تنفيذ البرنامج للسطر 27 (تُحذف بعض التفاصيل من رسالة خطأ Valgrind الفعلية):</p>
<pre><code>Invalid write
 at main (bigfish.c:27)
 Address is 0 bytes after a block of size 40 alloc'd
   by main (bigfish.c:11)
</code></pre>
<p>تقول رسالة خطأ Valgrind هذه إن البرنامج يكتب إلى ذاكرة كومة غير صالحة (غير مخصَّصة) عند السطر 27، وإن هذه الذاكرة غير الصالحة تقع مباشرة بعد كتلة ذاكرة خُصِّصت عند السطر 11، ما يشير إلى أن الحلقة تصل إلى بعض العناصر التي تتجاوز حدود الذاكرة المخصَّصة في مساحة الكومة التي يشير إليها <code>bigfish</code>. ومن الإصلاحات المحتملة لهذا الخطأ زيادة عدد البايتات الممرَّرة إلى <code>malloc()</code> أو تغيير حدود حلقة <code>for</code> الثانية لتجنّب الكتابة بما يتجاوز حدود مساحة ذاكرة الكومة المخصَّصة.</p>
<p>إضافةً إلى إيجاد أخطاء الوصول إلى ذاكرة الكومة، يستطيع Valgrind أيضاً إيجاد بعض الأخطاء المتعلقة بالوصول إلى ذاكرة المكدّس، مثل استخدام متغيّرات محلية غير مهيّأة أو محاولة الوصول إلى مواقع ذاكرة مكدّس تتجاوز حدود المكدّس الحالي. غير أن Valgrind لا يكشف أخطاء الوصول إلى ذاكرة المكدّس بالتفصيل نفسه الذي يكشف به أخطاء ذاكرة الكومة، ولا يكشف أخطاء الوصول إلى ذاكرة البيانات العامة.</p>
<p>قد يكون في برنامج أخطاء وصول إلى ذاكرة المكدّس والذاكرة العامة لا يستطيع Valgrind إيجادها. غير أن هذه الأخطاء تؤدي إلى سلوك برنامج خاطئ أو انهيار برنامج شبيه بالسلوك الذي قد يحدث مع أخطاء الوصول إلى ذاكرة الكومة. فمثلاً، قد تؤدي الكتابة فوق مواقع ذاكرة تتجاوز حدود مصفوفة معلَنة ساكنةً على المكدّس إلى تغيير قيم متغيّرات محلية أخرى «بشكل غامض» أو إلى الكتابة فوق حالة محفوظة على المكدّس تُستخدم للعودة من استدعاء دالة، ما يؤدي إلى انهيار عند عودة الدالة. وقد تساعد خبرة استخدام Valgrind لأخطاء ذاكرة الكومة المبرمجَ على تحديد أخطاء مشابهة في الوصول إلى ذاكرة المكدّس والذاكرة العامة وإصلاحها.</p>
<h3 id="332-how-to-use-memcheck-كيفية-استخدام-memcheck"><bdi>3.3.2. How to Use Memcheck </bdi>(كيفية استخدام Memcheck) <span class="content-anchor" id="_how_to_use_memcheck"></span></h3>
<p>نوضح بعض الميزات الرئيسية لأداة تحليل الذاكرة Memcheck من Valgrind على برنامج مثال، <a href="https://diveintosystems.org/book/C3-C_debug/_attachments/valgrindbadprog.c">valgrindbadprog.c</a>، يحتوي عدة أخطاء سيئة في الوصول إلى الذاكرة (تصف التعليقات في الشيفرة نوع الخطأ). ويشغّل Valgrind أداة Memcheck افتراضياً؛ ونعتمد على هذا السلوك الافتراضي في مقتطفات الشيفرة التالية. ويمكنك تحديد أداة Memcheck صراحةً باستخدام الخيار <code>--tool=memcheck</code>. وفي أقسام لاحقة، سنستدعي أدوات تحليل أخرى من Valgrind باستدعاء الخيار <code>--tool</code>.</p>
<p>لتشغيل Memcheck، صرّف برنامج <code>valgrindbadprog.c</code> أولاً بالعلامة <code>-g</code> لإضافة معلومات تنقيح إلى الملف التنفيذي (مثل ملف <code>a.out</code>). ثم شغّل الملف التنفيذي بـ <code>valgrind</code>. ولاحظ أنه في البرامج غير التفاعلية، قد يكون من المفيد إعادة توجيه ناتج Valgrind إلى ملف لعرضه بعد خروج البرنامج:</p>
<pre><code class="language-bash">$ gcc -g valgrindbadprog.c
$ valgrind -v ./a.out

<span class="hljs-comment"># re-direct valgrind (and a.out) output to file &#x27;output.txt&#x27;</span>
$ valgrind -v ./a.out &gt;&amp; output.txt

<span class="hljs-comment"># view program and valgrind output saved to out file</span>
$ vim output.txt
</code></pre>
<p>تطبع أداة Memcheck من Valgrind أخطاء الوصول إلى الذاكرة وتحذيراتها عند وقوعها أثناء تنفيذ البرنامج. وفي نهاية تنفيذ البرنامج، تطبع Memcheck أيضاً ملخصاً عن أي تسريبات ذاكرة في البرنامج. ورغم أن إصلاح تسريبات الذاكرة مهم، فإن الأنواع الأخرى من أخطاء الوصول إلى الذاكرة أكثر حرجاً بكثير لصحة البرنامج. ونتيجةً لذلك، وما لم تكن تسريبات الذاكرة تسبب نفاد مساحة ذاكرة الكومة من البرنامج وانهياره، ينبغي للمبرمج أن يركّز أولاً على إصلاح هذه الأنواع الأخرى من أخطاء الوصول إلى الذاكرة قبل التفكير في تسريبات الذاكرة. ولعرض تفاصيل تسريبات الذاكرة الفردية، استخدم الخيار <code>--leak-check=yes</code>.</p>
<p>عند استخدام Valgrind أول مرة، قد يبدو ناتجه صعب التحليل بعض الشيء. غير أن الناتج كله يتبع الصيغة الأساسية نفسها، وبعد معرفتك بهذه الصيغة يصبح فهم المعلومات التي يعرضها Valgrind عن أخطاء الوصول إلى ذاكرة الكومة وتحذيراتها أسهل. وفيما يلي خطأ Valgrind مثال من تشغيل برنامج <code>valgrindbadprog.c</code>:</p>
<pre><code>==31059== Invalid write of size 1
==31059==    at 0x4006C5: foo (valgrindbadprog.c:29)
==31059==    by 0x40079A: main (valgrindbadprog.c:56)
==31059==  Address 0x52045c5 is 0 bytes after a block of size 5 alloc'd
==31059==    at 0x4C2DB8F: malloc (in /usr/lib/valgrind/...)
==31059==    by 0x400660: foo (valgrindbadprog.c:18)
==31059==    by 0x40079A: main (valgrindbadprog.c:56)
</code></pre>
<p>كل سطر من ناتج Valgrind مسبوق برقم معرّف العملية (PID) (31059 في هذا المثال):</p>
<pre><code>==31059==
</code></pre>
<p>لمعظم أخطاء Valgrind وتحذيراته الصيغة التالية:</p>
<ol>
<li>نوع الخطأ أو التحذير.</li>
<li>مكان وقوع الخطأ (تتبّع مكدّس عند نقطة تنفيذ البرنامج التي يقع فيها الخطأ.)</li>
<li>مكان تخصيص ذاكرة الكومة حول الخطأ (عادةً تخصيص الذاكرة المرتبط بالخطأ.)</li>
</ol>
<p>في مثال الخطأ السابق، يشير السطر الأول إلى كتابة غير صالحة إلى الذاكرة (الكتابة إلى ذاكرة غير مخصَّصة في الكومة — خطأ سيئ جداً!):</p>
<pre><code>==31059== Invalid write of size 1
</code></pre>
<p>تعرض الأسطر القليلة التالية تتبّع المكدّس حيث وقع الخطأ. وتشير هذه الأسطر إلى وقوع كتابة غير صالحة عند السطر 29 في الدالة <code>foo()</code> التي استُدعيت من الدالة <code>main()</code> عند السطر 56:</p>
<pre><code>==31059== Invalid write of size 1
==31059==    at 0x4006C5: foo (valgrindbadprog.c:29)
==31059==    by 0x40079A: main (valgrindbadprog.c:56)
</code></pre>
<p>تشير الأسطر المتبقية إلى مكان تخصيص مساحة الكومة القريبة من الكتابة غير الصالحة في البرنامج. ويقول هذا القسم من ناتج Valgrind إن الكتابة غير الصالحة حدثت مباشرة بعد (<code>0 bytes after</code>) كتلة من 5 بايتات من مساحة ذاكرة الكومة خصّصها استدعاء <code>malloc()</code> عند السطر 18 في الدالة <code>foo()</code> التي استدعتها <code>main()</code> عند السطر 56:</p>
<pre><code>==31059==  Address 0x52045c5 is 0 bytes after a block of size 5 alloc'd
==31059==    at 0x4C2DB8F: malloc (in /usr/lib/valgrind/...)
==31059==    by 0x400660: foo (valgrindbadprog.c:18)
==31059==    by 0x40079A: main (valgrindbadprog.c:56)
</code></pre>
<p>تحدد المعلومات من هذا الخطأ وجود خطأ كتابة إلى ذاكرة كومة غير مخصَّصة في البرنامج، وتوجّه المستخدم إلى أجزاء محددة في البرنامج يقع فيها الخطأ (السطر 29) ويُخصَّص فيها الذاكرة حول الخطأ (السطر 18). وبالنظر إلى هاتين النقطتين في البرنامج، قد يرى المبرمج سبب الخطأ وإصلاحه:</p>
<pre><code class="language-c"> <span class="hljs-number">18</span>   c = (<span class="hljs-type">char</span> *)<span class="hljs-built_in">malloc</span>(<span class="hljs-keyword">sizeof</span>(<span class="hljs-type">char</span>) * <span class="hljs-number">5</span>);
 ...
 <span class="hljs-number">22</span>   <span class="hljs-built_in">strcpy</span>(c, <span class="hljs-string">&quot;cccc&quot;</span>);
 ...
 <span class="hljs-number">28</span>   <span class="hljs-keyword">for</span> (i = <span class="hljs-number">0</span>; i &lt;= <span class="hljs-number">5</span>; i++) {
 <span class="hljs-number">29</span>       c[i] = str[i];
 <span class="hljs-number">30</span>   }
</code></pre>
<p>السبب أن حلقة <code>for</code> تُنفَّذ مرة زائدة، فتصل إلى <code>c[5]</code> الذي يتجاوز نهاية المصفوفة <code>c</code>. والإصلاح إما تغيير حدود الحلقة عند السطر 29 أو تخصيص مصفوفة أكبر عند السطر 18.</p>
<p>إذا لم يكن فحص الشيفرة حول خطأ Valgrind كافياً للمبرمج لفهم الخطأ أو إصلاحه، فقد يكون استخدام GDB مفيداً. ويمكن أن يساعد ضبط نقاط توقّف حول النقاط في الشيفرة المرتبطة بأخطاء Valgrind المبرمجَ على تقييم حالة البرنامج وقت التشغيل وفهم سبب خطأ Valgrind. فمثلاً، بوضع نقطة توقّف عند السطر 29 وطباعة قيمتي <code>i</code> و<code>str</code>، يستطيع المبرمج رؤية خطأ تجاوز حدود المصفوفة عندما يكون <code>i</code> مساوياً 5. وفي هذه الحالة، يساعد الجمع بين استخدام Valgrind وGDB المبرمج على تحديد كيفية إصلاح أخطاء الوصول إلى الذاكرة التي يجدها Valgrind.</p>
<p>ورغم أن هذا الفصل ركّز على أداة Memcheck الافتراضية لـ Valgrind، فإننا نوصّف بعض قدرات Valgrind الأخرى لاحقاً في الكتاب، منها <a href="https://diveintosystems.org/book/C11-MemHierarchy/cachegrind.html#_cache_analysis_and_valgrind">أداة تحليل الذاكرة المؤقتة Cachegrind (الفصل 11)</a>، و<a href="https://diveintosystems.org/book/C12-CodeOpt/basic.html#_using_callgrind_to_profile">أداة تحليل الشيفرة Callgrind (الفصل 12)</a>، و<a href="https://diveintosystems.org/book/C12-CodeOpt/memory_considerations.html#_memory_profiling_with_massif">أداة تحليل الذاكرة Massif (الفصل 12)</a>. ولمزيد من المعلومات عن استخدام Valgrind، انظر <a href="http://valgrind.org">الصفحة الرئيسية لـ Valgrind</a> و<a href="http://valgrind.org/docs/manual/">دليلها الإلكتروني</a>.</p>
<p>يعرض هذا القسم ميزات GDB المتقدمة، وقد لا يكون بعضها مفهوماً إلا بعد قراءة <a href="https://diveintosystems.org/book/C13-OS/index.html#_the_operating_system">فصل أنظمة التشغيل</a>.</p>
<h3 id="341-gdb-and-make-gdb-وmake"><bdi>3.4.1. GDB and make </bdi>(GDB وmake) <span class="content-anchor" id="_gdb_and_make"></span></h3>
<p>يقبل GDB الأمر <code>make</code> لإعادة بناء ملف تنفيذي أثناء جلسة تنقيح، وإذا نجح البناء فسيشغّل البرنامج المبني حديثاً (عند إصدار الأمر <code>run</code>).</p>
<pre><code>(gdb) make
(gdb) run
</code></pre>
<p>البناء من داخل GDB ملائم للمستخدم الذي ضبط نقاط توقّف كثيرة وأصلح خطأً واحداً ويريد متابعة جلسة التنقيح. وفي هذه الحالة، بدلاً من الخروج من GDB وإعادة التصريف وإعادة تشغيل GDB بالملف التنفيذي الجديد وإعادة ضبط جميع نقاط التوقّف، يستطيع مستخدم GDB تشغيل <code>make</code> وبدء تنقيح النسخة الجديدة من البرنامج مع بقاء جميع نقاط التوقّف مضبوطة. لكن ضع في اعتبارك أن تعديل شيفرة C المصدرية وإعادة التصريف بتشغيل <code>make</code> من داخل GDB قد يؤدي إلى عدم وقوع نقاط التوقّف عند الموقع المنطقي نفسه في النسخة الجديدة من البرنامج كما في النسخة القديمة إذا أُضيفت أسطر شيفرة مصدرية أو حُذفت. وعند حدوث هذه المشكلة، إما اخرج من GDB وأعد تشغيل جلسة GDB على الملف التنفيذي الجديد، أو استخدم <code>disable</code> أو <code>delete</code> لتعطيل نقاط التوقّف القديمة أو حذفها ثم <code>break</code> لضبط نقاط توقّف جديدة عند المواقع الصحيحة في النسخة المصرَّفة حديثاً من البرنامج.</p>
<h3 id="342-attaching-gdb-to-a-running-process-إرفاق-gdb-بعملية-قيد-التشغيل"><bdi>3.4.2. Attaching GDB to a Running Process </bdi>(إرفاق GDB بعملية قيد التشغيل) <span class="content-anchor" id="_attaching_gdb_to_a_running_process"></span></h3>
<p>يدعم GDB تنقيح برنامج قيد التشغيل بالفعل (بدلاً من بدء برنامج ليعمل من داخل جلسة GDB) بـ<em>إرفاق</em> GDB بعملية قيد التشغيل. وللقيام بذلك، يحتاج المستخدم إلى الحصول على قيمة معرّف العملية (PID):</p>
<p>احصل على PID العملية باستخدام أمر الصدفة <code>ps</code>:</p>
<pre><code class="language-bash"><span class="hljs-comment"># ps to get process&#x27;s PID (lists all processes started in current shell):</span>
$ ps

<span class="hljs-comment"># list all processes and pipe through grep for just those named a.out:</span>
$ ps -A | grep a.out
   PID TTY          TIME CMD
   12345 pts/3     00:00:00 a.out
</code></pre>
<p>ابدأ GDB وأرفقه بالعملية المحددة قيد التشغيل (بمعرّف العملية 12345):</p>
<pre><code class="language-bash"><span class="hljs-comment"># gdb &lt;executable&gt; &lt;pid&gt;</span>
$ gdb a.out 12345
(gdb)

<span class="hljs-comment"># OR alternative syntax: gdb attach &lt;pid&gt;  &lt;executable&gt;</span>
$ gdb attach 12345 a.out
(gdb)
</code></pre>
<p>إرفاق GDB بعملية يوقفها مؤقتاً، ويمكن للمستخدم إصدار أوامر GDB قبل متابعة تنفيذها.</p>
<p>بدلاً من ذلك، يمكن لبرنامج أن يوقف نفسه صراحةً لانتظار التنقيح باستدعاء <code>kill(getpid(), SIGSTOP)</code> (كما في مثال <a href="https://diveintosystems.org/book/C3-C_debug/_attachments/attach_example.c">attach_example.c</a>). وعندما يتوقف البرنامج عند هذه النقطة، يستطيع المبرمج إرفاق GDB بالعملية لتنقيحها.</p>
<p>بغض النظر عن كيفية توقف البرنامج، بعد أن يُرفق GDB ويدخل المستخدم بعض أوامر GDB، يستمر تنفيذ البرنامج من نقطة إرفاقه باستخدام <code>cont</code>. وإذا لم ينجح <code>cont</code>، فقد يحتاج GDB إلى إرسال إشارة <code>SIGCONT</code> إلى العملية صراحةً لمتابعة تنفيذها:</p>
<pre><code>(gdb) signal SIGCONT
</code></pre>
<h3 id="343-following-a-process-on-a-fork-متابعة-عملية-عند-fork"><bdi>3.4.3. Following a Process on a Fork </bdi>(متابعة عملية عند fork) <span class="content-anchor" id="_following_a_process_on_a_fork"></span></h3>
<p>عندما ينقّح GDB برنامجاً يستدعي الدالة <code>fork()</code> لإنشاء عملية فرعية جديدة، يمكن ضبط GDB لمتابعة (تنقيح) العملية الأب أو العملية الفرعية، مع ترك تنفيذ العملية الأخرى دون تأثر بـ GDB. وبشكل افتراضي، يتبع GDB العملية الأب بعد استدعاء <code>fork()</code>. ولضبط GDB ليتبع العملية الفرعية بدلاً من ذلك، استخدم الأمر <code>set follow-fork-mode</code>:</p>
<pre><code>(gdb) set follow-fork-mode child    # Set gdb to follow child on fork

(gdb) set follow-fork-mode parent   # Set gdb to follow parent on fork
(gdb) show follow-fork-mode         # Display gdb's follow mode
</code></pre>
<p>ضبط نقاط توقّف عند استدعاءات <code>fork()</code> في البرنامج مفيد عندما يريد المستخدم تغيير هذا السلوك أثناء جلسة GDB.</p>
<p>يوضح مثال <a href="https://diveintosystems.org/book/C3-C_debug/_attachments/attach_example.c">attach_example.c</a> طريقة لإتباع كلتا العمليتين عند fork: يتبع GDB العملية الأب بعد fork، وترسل العملية الفرعية لنفسها إشارة <code>SIGSTOP</code> لتوقف نفسها صراحةً بعد fork، ما يتيح للمبرمج إرفاق عملية GDB ثانية بالعملية الفرعية قبل متابعتها.</p>
<h3 id="344-signal-control-التحكم-في-الإشارات"><bdi>3.4.4. Signal Control </bdi>(التحكم في الإشارات) <span class="content-anchor" id="_signal_control"></span></h3>
<p>تستطيع عملية GDB إرسال إشارات إلى العملية الهدف التي ينقّحها واستقبال الإشارات التي تستقبلها العملية الهدف.</p>
<p>يستطيع GDB إرسال إشارات إلى العملية التي ينقّحها باستخدام الأمر <code>signal</code>:</p>
<pre><code>(gdb) signal SIGCONT
(gdb) signal SIGALARM
...
</code></pre>
<p>أحياناً يريد المستخدم أن ينفّذ GDB بعض الإجراءات عند استقبال العملية الجاري تنقيحها إشارة ما. فمثلاً، إذا حاول برنامج الوصول إلى ذاكرة بعنوان ذاكرة غير مصفوف (misaligned) للنوع الذي يصل إليه، فإنه يستقبل إشارة <code>SIGBUS</code> ويخرج عادةً. والسلوك الافتراضي لـ GDB عند <code>SIGBUS</code> هو أيضاً ترك العملية تخرج. أما إذا أردت أن يفحص GDB حالة البرنامج عند استقباله <code>SIGBUS</code>، فيمكنك تحديد أن يعالج GDB إشارة <code>SIGBUS</code> بصورة مختلفة باستخدام الأمر <code>handle</code> (ويعرض الأمر <code>info</code> معلومات إضافية عن كيفية معالجة GDB للإشارات التي تستقبلها العملية أثناء التنقيح):</p>
<pre><code>(gdb) handle SIGBUS stop    # if program gets a SIGBUS, gdb gets control

(gdb) info signal           # list info on all signals
(gdb) info SIGALRM          # list info just for the SIGALRM signal
</code></pre>
<h3 id="345-ddd-settings-and-bug-fixes-إعدادات-ddd-وإصلاح-الأخطاء"><bdi>3.4.5. DDD Settings and Bug Fixes </bdi>(إعدادات DDD وإصلاح الأخطاء) <span class="content-anchor" id="_ddd_settings_and_bug_fixes"></span></h3>
<p>يؤدي تشغيل DDD إلى إنشاء مجلد <code>.ddd</code> في مجلدك الرئيسي، يستخدمه لتخزين إعداداته حتى لا يحتاج المستخدمون إلى إعادة ضبط جميع تفضيلاتهم من الصفر في كل استدعاء. ومن أمثلة الإعدادات المحفوظة أحجام النوافذ الفرعية وخيارات عرض القوائم وتمكين نوافذ عرض قيم السجلات وشيفرة لغة التجميع.</p>
<p>أحياناً يتوقف DDD عند بدء التشغيل برسالة «Waiting until GDB ready». ويشير هذا غالباً إلى خطأ في ملفات إعداداته المحفوظة. وأسهل طريقة لإصلاح ذلك إزالة مجلد <code>.ddd</code> (ستفقد كل إعداداتك المحفوظة وتحتاج إلى إعادة ضبطها عند بدء تشغيله مرة أخرى):</p>
<pre><code class="language-bash">$ <span class="hljs-built_in">rm</span> -rf ~/.ddd  <span class="hljs-comment"># Be careful when entering this command!</span>
$ ddd ./a.out
</code></pre>
<p>إضافةً إلى التنقيح عالي المستوى بلغتي C وC++، يستطيع GDB تنقيح برنامج على مستوى شيفرة لغة التجميع. ويمكّنه ذلك من سرد تسلسلات الشيفرة المفككة من الدوال، وضبط نقاط توقّف على مستوى تعليمة لغة التجميع، والتقدم خلال تنفيذ البرنامج تعليمة تجميع واحدة في كل مرة، وفحص القيم المخزّنة في سجلات الآلة وعناوين ذاكرة المكدّس والكومة وقت التشغيل. نستخدم IA32 كلغة تجميع مثال في هذا القسم، لكن أوامر GDB المعروضة هنا تنطبق على أي لغة تجميع يدعمها GCC. ونلاحظ أن القرّاء قد يجدون هذا القسم الفرعي أكثر فائدة بعد قراءة المزيد عن شيفرة لغة التجميع في فصول لاحقة.</p>
<p>نستخدم برنامج C القصير التالي كمثال:</p>
<pre><code class="language-c"><span class="hljs-type">int</span> <span class="hljs-title function_">main</span><span class="hljs-params">(<span class="hljs-type">void</span>)</span> {
    <span class="hljs-type">int</span> x, y;

    x = <span class="hljs-number">1</span>;
    x = x + <span class="hljs-number">2</span>;
    x = x - <span class="hljs-number">14</span>;
    y = x * <span class="hljs-number">100</span>;
    x = x + y * <span class="hljs-number">6</span>;

    <span class="hljs-keyword">return</span> <span class="hljs-number">0</span>;
}
</code></pre>
<p>للتصريف إلى ملف تنفيذي IA32، استخدم العلامة <code>-m32</code>:</p>
<pre><code class="language-bash">$ gcc -m32 -o simpleops simpleops.c
</code></pre>
<p>ويمكن اختيارياً أن يؤدي التصريف بخيار سطر الأوامر <code>-fno-asynchronous-unwind-tables</code> لـ <code>gcc</code> إلى توليد شيفرة IA32 أسهل قليلاً على المبرمج في القراءة والفهم:</p>
<pre><code class="language-bash">$ gcc -m32 -fno-asynchronous-unwind-tables -o simpleops simpleops.c
</code></pre>
<h3 id="351-using-gdb-to-examine-binary-code-استخدام-gdb-لفحص-الشيفرة-الثنائية"><bdi>3.5.1. Using GDB to Examine Binary Code </bdi>(استخدام GDB لفحص الشيفرة الثنائية) <span class="content-anchor" id="_using_gdb_to_examine_binary_code"></span></h3>
<p>نعرض في هذا القسم بعض أوامر GDB المثالية لتنقيح برنامج C القصير على مستوى شيفرة لغة التجميع. ويلخّص الجدول التالي كثيراً من الأوامر التي يعرضها هذا القسم:</p>
<table>
<thead>
<tr>
<th>أمر GDB</th>
<th>الوصف</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>break sum</code></td>
<td>ضبط نقطة توقّف عند بداية الدالة <code>sum</code></td>
</tr>
<tr>
<td><code>break *0x0804851a</code></td>
<td>ضبط نقطة توقّف عند عنوان الذاكرة 0x0804851a</td>
</tr>
<tr>
<td><code>disass main</code></td>
<td>تفكيك الدالة <code>main</code></td>
</tr>
<tr>
<td><code>ni</code></td>
<td>تنفيذ التعليمة التالية</td>
</tr>
<tr>
<td><code>si</code></td>
<td>الدخول إلى استدعاء دالة (تعليمة الخطوة)</td>
</tr>
<tr>
<td><code>info registers</code></td>
<td>سرد محتويات السجلات</td>
</tr>
<tr>
<td><code>p $eax</code></td>
<td>طباعة القيمة المخزّنة في السجل %eax</td>
</tr>
<tr>
<td><code>p *(int *)($ebp+8)</code></td>
<td>طباعة قيمة عدد صحيح عند عنوان (%ebp+8)</td>
</tr>
<tr>
<td><code>x/d $ebp+8</code></td>
<td>فحص محتويات الذاكرة عند عنوان</td>
</tr>
</tbody>
</table>
<p>أولاً، صرّف إلى لغة تجميع IA32 وشغّل GDB على برنامج IA32 التنفيذي <code>simpleops</code>:</p>
<pre><code class="language-bash">$ gcc -m32 -fno-asynchronous-unwind-tables -o simpleops simpleops.c
$ gdb ./simpleops
</code></pre>
<p>بعد ذلك، اضبط نقطة توقّف في <code>main</code>، ثم ابدأ تشغيل البرنامج بالأمر <code>run</code>:</p>
<pre><code>(gdb) break main
(gdb) run
</code></pre>
<p>يفكّك الأمر <code>disass</code> (يسرد شيفرة لغة التجميع المرتبطة بـ) أجزاء من البرنامج. فمثلاً، لعرض تعليمات لغة التجميع للدالة main:</p>
<pre><code>(gdb) disass main         # Disassemble the main function
</code></pre>
<p>يتيح GDB للمبرمج ضبط نقاط توقّف عند تعليمات لغة تجميع فردية بإلغاء الإشارة إلى عنوان ذاكرة التعليمة:</p>
<pre><code>(gdb) break *0x080483c1   # Set breakpoint at instruction at 0x080483c1
</code></pre>
<p>يمكن تنفيذ البرنامج تعليمة تجميع واحدة في كل مرة باستخدام <code>si</code> أو <code>ni</code> للدخول إلى التعليمة التالية أو تنفيذها:</p>
<pre><code>(gdb) ni     # Execute the next instruction

(gdb) si     # Execute next instruction; if it is a call instruction,
             # then step into the function
</code></pre>
<p>يدخل الأمر <code>si</code> إلى استدعاءات الدوال، أي أن GDB سيوقف البرنامج عند التعليمة الأولى في الدالة المستدعاة. أما الأمر <code>ni</code> فيتجاوزها، أي أن GDB سيوقف البرنامج عند التعليمة التالية بعد تعليمة الاستدعاء (بعد أن تنفَّذ الدالة وتعود إلى المستدعي).</p>
<p>يمكن للمبرمج طباعة القيم المخزّنة في سجلات الآلة باستخدام الأمر <code>print</code> واسم السجل مسبوقاً بـ <code>$</code>:</p>
<pre><code>(gdb) print $eax    # print the value stored in register eax
</code></pre>
<p>يعرض الأمر <code>display</code> القيم تلقائياً عند الوصول إلى نقطة توقّف:</p>
<pre><code>(gdb) display $eax
(gdb) display $edx
</code></pre>
<p>يعرض الأمر <code>info registers</code> جميع القيم المخزّنة في سجلات الآلة:</p>
<pre><code>(gdb) info registers
</code></pre>
<h3 id="352-using-ddd-to-debug-at-the-assembly-level-استخدام-ddd-للتنقيح-على-مستوى-لغة-التجميع"><bdi>3.5.2. Using DDD to Debug at the Assembly Level </bdi>(استخدام DDD للتنقيح على مستوى لغة التجميع) <span class="content-anchor" id="_using_ddd_to_debug_at_the_assembly_level"></span></h3>
<p>يوفّر منقّح DDD واجهة رسومية فوق منقّح آخر (GDB في هذه الحالة). ويوفّر واجهة جميلة لعرض شيفرة لغة التجميع وعرض السجلات والتقدم خلال تنفيذ تعليمات IA32. ولأن DDD له نوافذ منفصلة لعرض الشيفرة المفككة وقيم السجلات وموجّه أوامر GDB، فكثيراً ما يكون استخدامه أسهل من GDB عند التنقيح على مستوى شيفرة لغة التجميع.</p>
<p>للتنقيح بـ DDD، استبدل <code>ddd</code> بـ <code>gdb</code>:</p>
<pre><code class="language-bash">$ ddd ./simpleops
</code></pre>
<p>يظهر موجّه GDB في النافذة السفلية حيث يقبل أوامر GDB. ورغم أنه يوفّر خيارات قائمة وأزراراً لبعض أوامر GDB، فكثيراً ما يكون موجّه GDB في الأسفل أسهل استخداماً.</p>
<p>يعرض DDD عرض شيفرة لغة التجميع للبرنامج باختيار خيار القائمة <em>View</em> ← <em>Machine Code Window</em>. وينشئ هذا الخيار نافذة فرعية جديدة بها قائمة شيفرة لغة التجميع للبرنامج (قد ترغب على الأرجح في تغيير حجم هذه النافذة لتكبيرها).</p>
<p>لعرض جميع قيم سجلات البرنامج في نافذة منفصلة، فعّل خيار القائمة <em>Status</em> ← <em>Registers</em>.</p>
<h3 id="353-gdb-assembly-code-debugging-commands-and-examples-أوامر-وأمثلة-تنقيح-شيفرة-لغة-التجميع-في-gdb"><bdi>3.5.3. GDB Assembly Code Debugging Commands and Examples </bdi>(أوامر وأمثلة تنقيح شيفرة لغة التجميع في GDB) <span class="content-anchor" id="_gdb_assembly_code_debugging_commands_and_examples"></span></h3>
<p>وفيما يلي بعض التفاصيل والأمثلة على أوامر GDB المفيدة للتنقيح على مستوى شيفرة لغة التجميع (انظر <a href="https://diveintosystems.org/book/C3-C_debug/gdb_commands.html#_common_gdb_commands">قسم أوامر GDB الشائعة</a> لمزيد من التفاصيل عن بعض هذه الأوامر، وخصوصاً خيارات التنسيق <code>print</code> و<code>x</code>):</p>
<p><code>disass</code>: تفكيك شيفرة دالة أو مجال عناوين.</p>
<pre><code>disass &lt;func_name&gt;   # Lists assembly code for function
disass &lt;start&gt; &lt;end&gt; # Lists assembly instructions between start &amp; end address

disass main          # Disassemble main function
disass 0x1234 0x1248 # Disassemble instructions between addr 0x1234 &amp; 0x1248
</code></pre>
<p><code>break</code>: ضبط نقطة توقّف عند عنوان تعليمة.</p>
<pre><code>break *0x80dbef10  # Sets breakpoint at the instruction at address 0x80dbef10
</code></pre>
<p><code>stepi</code> (<code>si</code>)، <code>nexti</code> (<code>ni</code>):</p>
<pre><code class="language-javascript">stepi, si          # <span class="hljs-title class_">Execute</span> next machine code instruction,
                   # stepping into <span class="hljs-keyword">function</span> call <span class="hljs-keyword">if</span> it is a call instr
nexti,  ni         # <span class="hljs-title class_">Execute</span> next machine code instruction,
                   # treating <span class="hljs-keyword">function</span> call <span class="hljs-keyword">as</span> a single instruction
</code></pre>
<p><code>info registers</code>: يسرد جميع قيم السجلات.</p>
<p><code>print</code>: عرض قيمة تعبير.</p>
<pre><code>print $eax                # Print the value stored in the eax register
print *(int *)0x8ff4bc10  # Print int value stored at memory addr 0x8ff4bc10
</code></pre>
<p><code>x</code> عرض محتويات موقع الذاكرة عند إعطاء عنوان. وتذكّر أن صيغة <code>x</code> ثابتة، لذا يجب تغييرها صراحةً.</p>
<pre><code>(gdb) x $ebp-4      # Examine memory at address: (contents of register ebp)-4
                    # if the location stores an address x/a, an int x/wd, ...

(gdb) x/s 0x40062d  # Examine the memory location 0x40062d as a string
0x40062d   &quot;Hello There&quot;

(gdb) x/4c 0x40062d # Examine the first 4 char memory locations
                    # starting at address 0x40062d
0x40062d   72 'H'  101 'e' 108 'l' 108 'l'

(gdb) x/d 0x40062d  # Examine the memory location 0x40062d in decimal
0x40062d   72       # NOTE: units is 1 byte, set by previous x/4c command

(gdb) x/wd 0x400000 # Examine memory location 0x400000 as 4 bytes in decimal
0x400000   100      # NOTE: units was 1 byte set, need to reset to w
</code></pre>
<p><code>set</code>: ضبط محتويات مواقع الذاكرة والسجلات.</p>
<pre><code>set $eax = 10                 Set the value of register eax to 10
set $esp = $esp + 4           Pop a 4-byte value off the stack
set *(int *)0x8ff4bc10 = 44   Store 44 at address 0x8ff4bc10
</code></pre>
<p><code>display</code>: طباعة تعبير في كل مرة تُصادف فيها نقطة توقّف.</p>
<pre><code>display $eax         Display value of register eax
</code></pre>
<h3 id="354-quick-summary-of-common-commands-for-assembly-debugging-ملخص-سريع-للأوامر-الشائعة-لتنقيح-لغة-التجميع"><bdi>3.5.4. Quick Summary of Common Commands for Assembly Debugging </bdi>(ملخص سريع للأوامر الشائعة لتنقيح لغة التجميع) <span class="content-anchor" id="_quick_summary_of_common_commands_for_assembly_debugging"></span></h3>
<pre><code class="language-bash">$ ddd ./a.out
(gdb) <span class="hljs-built_in">break</span> main
(gdb) run

(gdb) disass main         <span class="hljs-comment"># Disassemble the main function</span>
(gdb) <span class="hljs-built_in">break</span> <span class="hljs-built_in">sum</span>           <span class="hljs-comment"># Set a breakpoint at the beginning of a function</span>
(gdb) cont                <span class="hljs-comment"># Continue execution of the program</span>
(gdb) <span class="hljs-built_in">break</span> *0x0804851a   <span class="hljs-comment"># Set a breakpoint at memory address 0x0804851a</span>
(gdb) ni                  <span class="hljs-comment"># Execute the next instruction</span>
(gdb) si                  <span class="hljs-comment"># Step into a function call (step instruction)</span>
(gdb) info registers      <span class="hljs-comment"># List the register contents</span>
(gdb) p <span class="hljs-variable">$eax</span>              <span class="hljs-comment"># Print the value stored in register %eax</span>
(gdb) p  *(int *)(<span class="hljs-variable">$ebp</span>+8) <span class="hljs-comment"># Print out value of an int at addr (%ebp+8)</span>
(gdb) x/d <span class="hljs-variable">$ebp</span>+8          <span class="hljs-comment"># Examine the contents of memory at the given</span>
                          <span class="hljs-comment">#  address (/d: prints the value as an int)</span>
(gdb) x/s 0x0800004       <span class="hljs-comment"># Examine contents of memory at address as a string</span>
(gdb) x/wd 0xff5634       <span class="hljs-comment"># After x/s, the unit size is 1 byte, so if want</span>
                          <span class="hljs-comment"># to examine as an int specify both the width w &amp; d</span>
</code></pre>
<p>قد يكون تنقيح البرامج متعددة الخيوط صعباً بسبب تدفقات التنفيذ المتعددة وبسبب التفاعلات بين الخيوط المنفَّذة تزامنياً. وبشكل عام، إليك بعض الأمور التي تسهّل قليلاً تنقيح البرامج متعددة الخيوط:</p>
<ul>
<li>حاول، كلما أمكن، تنقيح نسخة من البرنامج بأقل عدد ممكن من الخيوط.</li>
<li>عند إضافة عبارات <code>printf</code> للتنقيح إلى الشيفرة، اطبع معرّف الخيط الجاري تنفيذه لتحديد الخيط الذي يطبع، وأنهِ السطر بـ <code>\\n</code>.</li>
<li>حدّ من كمية إخراج التنقيح بجعل خيط واحد فقط يطبع معلوماته والمعلومات المشتركة. فمثلاً، إذا خزّن كل خيط معرّفه المنطقي في متغيّر محلي باسم <code>my_tid</code>، فيمكن استخدام عبارة شرطية على قيمة <code>my_tid</code> لقصر طباعة إخراج التنقيح على خيط واحد، كما هو موضح في المثال التالي:</li>
</ul>
<pre><code class="language-c"><span class="hljs-keyword">if</span> (my_tid == <span class="hljs-number">1</span>) {
    <span class="hljs-built_in">printf</span>(<span class="hljs-string">&quot;Tid:%d: value of count is %d and my i is %d\\n&quot;</span>, my_tid, count, i);
    fflush(<span class="hljs-built_in">stdout</span>);
}
</code></pre>
<h3 id="361-gdb-and-pthreads-gdb-وpthreads"><bdi>3.6.1. GDB and Pthreads </bdi>(GDB وPthreads) <span class="content-anchor" id="_gdb_and_pthreads"></span></h3>
<p>يمتلك منقّح GDB دعماً خاصاً لتنقيح البرامج متعددة الخيوط، بما في ذلك ضبط نقاط توقّف لخيوط فردية وفحص مكدّسات خيوط فردية. ومن الأمور التي يجب ملاحظتها عند تنقيح برامج Pthreads في GDB وجود ثلاثة معرّفات على الأقل لكل خيط:</p>
<ul>
<li>معرّف مكتبة Pthreads للخيط (قيمة <code>pthread_t</code>).</li>
<li>قيمة معرّف العملية الخفيفة (LWP) للخيط في نظام التشغيل. ويُستخدم هذا المعرّف جزئياً ليتمكن نظام التشغيل من تتبع هذا الخيط لأغراض الجدولة.</li>
<li>معرّف GDB للخيط. وهذا هو المعرّف الذي يُستخدم عند تحديد خيط معيّن في أوامر GDB.</li>
</ul>
<p>قد تختلف العلاقة المحددة بين معرّفات الخيوط من نظام تشغيل وتنفيذ مكتبة Pthreads إلى آخر، لكن على معظم الأنظمة توجد مقابلة واحد لواحد لواحد بين معرّف Pthreads ومعرّف LWP ومعرّف خيط GDB.</p>
<p>نعرض بعض أساسيات GDB لتنقيح البرامج متعددة الخيوط في GDB. انظر ما يلي لمزيد من المعلومات عن <a href="http://www.sourceware.org/gdb/current/onlinedocs/gdb/Threads.html#Threads">تنقيح البرامج متعددة الخيوط في GDB</a>.</p>
<h3 id="362-gdb-thread-specific-commands-أوامر-gdb-الخاصة-بالخيوط"><bdi>3.6.2. GDB Thread-Specific Commands: </bdi>(أوامر GDB الخاصة بالخيوط) <span class="content-anchor" id="_gdb_thread_specific_commands"></span></h3>
<p>تمكين طباعة أحداث بدء الخيوط وخروجها:</p>
<pre><code>set print thread-events
</code></pre>
<p>سرد جميع الخيوط الموجودة في البرنامج (رقم خيط GDB هو القيمة الأولى المسرودة، ويُشار إلى الخيط الذي صادف نقطة التوقّف بـ <code>*</code>):</p>
<pre><code>info threads
</code></pre>
<p>للتبديل إلى سياق تنفيذ خيط معيّن (مثلاً لفحص مكدّسه عند تنفيذ <code>where</code>)، حدد الخيط بمعرّفه:</p>
<pre><code>thread &lt;threadno&gt;

thread 12        # Switch to thread 12's execution context
where            # Thread 12's stack trace
</code></pre>
<p>ضبط نقطة توقّف لخيط معيّن فقط. ولن تؤدي الخيوط الأخرى الجارية عند النقطة في الشيفرة التي ضُبطت فيها نقطة التوقّف إلى تفعيل نقطة التوقّف لإيقاف البرنامج وطباعة موجّه GDB:</p>
<pre><code class="language-javascript"><span class="hljs-keyword">break</span> &lt;where&gt; thread &lt;threadno&gt;

<span class="hljs-keyword">break</span> foo thread <span class="hljs-number">12</span>    # <span class="hljs-title class_">Break</span> when thread <span class="hljs-number">12</span> executes <span class="hljs-keyword">function</span> foo
</code></pre>
<p>لتطبيق أمر GDB محدد على جميع الخيوط أو على مجموعة فرعية منها، بإضافة البادئة <code>thread apply </code> إلى أمر GDB، حيث يشير <code>threadno</code> إلى معرّف خيط GDB:</p>
<pre><code>thread apply &lt;threadno|all&gt; command
</code></pre>
<p>لا يعمل هذا مع كل أوامر GDB، وخصوصاً ضبط نقاط التوقّف، لذا استخدم هذه الصياغة بدلاً من ذلك لضبط نقاط توقّف خاصة بخيط:</p>
<pre><code>break &lt;where&gt; thread &lt;threadno&gt;
</code></pre>
<p>عند الوصول إلى نقطة توقّف، يوقف GDB افتراضياً جميع الخيوط حتى يكتب المستخدم <code>cont</code>. ويمكن للمستخدم تغيير السلوك ليطلب من GDB إيقاف الخيوط التي صادفت نقطة التوقّف فقط، مع السماح للخيوط الأخرى بمتابعة التنفيذ.</p>
<h3 id="363-examples-أمثلة"><bdi>3.6.3. Examples: </bdi>(أمثلة) <span class="content-anchor" id="_examples"></span></h3>
<p>نعرض بعض أوامر GDB وناتجاً من تشغيل GDB على ملف تنفيذي متعدد الخيوط مصرَّف من الملف <a href="https://diveintosystems.org/book/C3-C_debug/_attachments/racecond.c">racecond.c</a>.</p>
<p>يفتقر هذا البرنامج الخاطئ إلى التزامن حول الوصولات إلى المتغيّر المشترك <code>count</code>. ونتيجةً لذلك، تنتج تشغيلات مختلفة للبرنامج قيماً نهائية مختلفة لـ <code>count</code> دلالةً على حالة سباق (race condition). فمثلاً، فيما يلي تشغيلان للبرنامج بخمسة خيوط ينتجان نتيجتين مختلفتين:</p>
<pre><code>./a.out 5
hello I'm thread 0 with pthread_id 139673141077760
hello I'm thread 3 with pthread_id 139673115899648
hello I'm thread 4 with pthread_id 139673107506944
hello I'm thread 1 with pthread_id 139673132685056
hello I'm thread 2 with pthread_id 139673124292352
count = 159276966

./a.out 5
hello I'm thread 0 with pthread_id 140580986918656
hello I'm thread 1 with pthread_id 140580978525952
hello I'm thread 3 with pthread_id 140580961740544
hello I'm thread 2 with pthread_id 140580970133248
hello I'm thread 4 with pthread_id 140580953347840
count = 132356636
</code></pre>
<p>الإصلاح هو وضع الوصولات إلى <code>count</code> داخل قسم حرج (critical section) باستخدام متغيّر <code>pthread_mutex_t</code>. وإذا لم يستطع المستخدم رؤية هذا الإصلاح بفحص شيفرة C وحدها، فقد يساعد التشغيل في GDB ووضع نقاط توقّف حول الوصولات إلى متغيّر <code>count</code> المبرمجَ على اكتشاف المشكلة.</p>
<p>وفيما يلي بعض الأوامر المثالية من تشغيل GDB لهذا البرنامج:</p>
<pre><code>(gdb) break worker_loop   # Set a breakpoint for all spawned threads
(gdb) break 77 thread 4   # Set a breakpoint just for thread 4
(gdb) info threads        # List information about all threads
(gdb) where               # List stack of thread that hit the breakpoint
(gdb) print i             # List values of its local variable i
(gdb) thread 2            # Switch to different thread's (2) context
(gdb) print i             # List thread 2's local variables i
</code></pre>
<p>يُعرض في المثال التالي ناتج جزئي من تشغيل GDB لبرنامج <code>racecond</code> بثلاثة خيوط (<code>run 3</code>)، مع أمثلة على أوامر خيوط GDB في سياق جلسة تنقيح GDB. والخيط الرئيسي دائماً هو خيط GDB رقم 1، والخيوط الثلاثة المنشأة هي خيوط GDB من 2 إلى 4.</p>
<p>عند تنقيح البرامج متعددة الخيوط، يجب على مستخدم GDB تتبع الخيوط الموجودة عند إصدار الأوامر. فمثلاً، عند مصادفة نقطة التوقّف في <code>main</code>، لا يوجد إلا الخيط 1 (الخيط الرئيسي). ونتيجةً لذلك، يجب على مستخدم GDB الانتظار حتى إنشاء الخيوط قبل ضبط نقطة توقّف لخيط معيّن فقط (يوضح هذا المثال ضبط نقطة توقّف للخيط 4 فقط عند السطر 77 في البرنامج). وعند مشاهدة هذا الناتج، لاحظ متى تُضبط نقاط التوقّف وتُحذف، ولاحظ قيمة المتغيّر المحلي <code>i</code> لكل خيط عند تبديل سياقات الخيوط بأمر GDB <code>thread</code>:</p>
<pre><code class="language-bash">$ gcc -g racecond.c -pthread

$ gdb ./a.out
(gdb) <span class="hljs-built_in">break</span> main
Breakpoint 1 at 0x919: file racecond.c, line 28.
(gdb) run 3
Starting program: ...
[Thread debugging using libthread_db enabled] ...

Breakpoint 1, main (argc=2, argv=0x7fffffffe388) at racecond.c:28
28	    <span class="hljs-keyword">if</span> (argc != 2) {
(gdb) list 76
71	  myid = *((int *)arg);
<span class="hljs-number">72</span>
<span class="hljs-number">73</span>	  printf(&quot;hello I&#x27;m thread %d with pthread_id %lu\\n&quot;,
<span class="hljs-number">74</span>	      myid, pthread_self());
75
76	  <span class="hljs-keyword">for</span> (i = 0; i &lt; 10000; i++) {
77	      count += i;
78	  }
79
80	  <span class="hljs-built_in">return</span> (void *)0;

(gdb) <span class="hljs-built_in">break</span> 76
Breakpoint 2 at 0x555555554b06: file racecond.c, line 76.
(gdb) cont
Continuing.

[New Thread 0x7ffff77c4700 (LWP 5833)]
hello I<span class="hljs-string">&#x27;m thread 0 with pthread_id 140737345505024
[New Thread 0x7ffff6fc3700 (LWP 5834)]
hello I&#x27;</span>m thread 1 with pthread_id 140737337112320
[New Thread 0x7ffff67c2700 (LWP 5835)]
[Switching to Thread 0x7ffff77c4700 (LWP 5833)]

Thread 2 <span class="hljs-string">&quot;a.out&quot;</span> hit Breakpoint 2, worker_loop (arg=0x555555757280)
    at racecond.c:76
76	  <span class="hljs-keyword">for</span> (i = 0; i &lt; 10000; i++) {
(gdb) delete 2

(gdb) <span class="hljs-built_in">break</span> 77 thread 4
Breakpoint 3 at 0x555555554b0f: file racecond.c, line 77.
(gdb) cont
Continuing.

hello I<span class="hljs-string">&#x27;m thread 2 with pthread_id 140737328719616
[Switching to Thread 0x7ffff67c2700 (LWP 5835)]

Thread 4 &quot;a.out&quot; hit Breakpoint 3, worker_loop (arg=0x555555757288)
    at racecond.c:77
77	      count += i;
(gdb) print i
$2 = 0
(gdb) cont
Continuing.
[Switching to Thread 0x7ffff67c2700 (LWP 5835)]

Thread 4 &quot;a.out&quot; hit Breakpoint 3, worker_loop (arg=0x555555757288)
    at racecond.c:77
77	      count += i;
(gdb) print i
$4 = 1

(gdb) thread 3
[Switching to thread 3 (Thread 0x7ffff6fc3700 (LWP 5834))]
#0  0x0000555555554b12 in worker_loop (arg=0x555555757284) at racecond.c:77
77	      count += i;
(gdb) print i
$5 = 0

(gdb) thread 2
[Switching to thread 2 (Thread 0x7ffff77c4700 (LWP 5833))]
#0  worker_loop (arg=0x555555757280) at racecond.c:77
77	      count += i;
(gdb) print i
$6 = 1
</span></code></pre>
<p>يختم هذا الفصل تغطيتنا للغة البرمجة C. ومقارنةً بلغات البرمجة عالية المستوى الأخرى، فإن C لغة برمجة صغيرة نسبياً بتراكيب أساسية قليلة يبني منها المبرمج برنامجه. ولأن تجريدات لغة C أقرب إلى شيفرة الآلة الأساسية التي ينفّذها الحاسوب، يستطيع مبرمج C كتابة شيفرة تعمل بكفاءة أعلى بكثير من الشيفرة المكافئة المكتوبة بالتجريدات عالية المستوى التي توفّرها لغات برمجة أخرى. وبشكل خاص، يمتلك مبرمج C تحكماً أكبر بكثير في كيفية استخدام برنامجه للذاكرة، وهو ما قد يكون له أثر كبير في أداء البرنامج. وC لغة برمجة أنظمة الحاسوب (systems programming) حيث يكون التحكم منخفض المستوى والكفاءة أمرين حاسمين.</p>
<p>نستخدم في الفصول التالية أمثلة بلغة C لتوضيح كيفية تصميم نظام حاسوب لتشغيل برنامج.</p>
`,c={book:n,chapter:s,chapterTitle:e,slug:a,title:t,headings:o,html:d};export{n as book,s as chapter,e as chapterTitle,c as default,o as headings,d as html,a as slug,t as title};
