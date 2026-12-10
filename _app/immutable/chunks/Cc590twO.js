const t="dive-into-systems",e="c10-asm-takeaways",s="10. أبرز خلاصات لغة التجميع",n="index",r="10. خلاصات أساسية في لغة التجميع",a=[{depth:3,id:"common-features-سمات-مشتركة",text:"Common features (سمات مشتركة)"},{depth:3,id:"further-reading-قراءة-إضافية",text:"Further reading (قراءة إضافية)"}],o=`<p>غطّى هذا الجزء من الكتاب أساسيات <strong>assembly (لغة التجميع)</strong>. ومع أن معظم الناس اليوم يبرمجون بلغة عالية المستوى، فإن فهم الـ assembly يزيد قدرة المبرمج على إدراك ما تفعله برامجه والـ <strong>compilers (المصرّفات)</strong> بشكل أفضل. ومعرفة الـ assembly ضرورية أيضًا لكل من يصمّم البرمجيات للـ <strong>embedded systems (الأنظمة المدمجة)</strong> والبيئات الأخرى المحدودة الموارد، ولمن يعمل في تحليل الثغرات. وقد امتدّت فصول جزء الـ assembly في هذا الكتاب عبر 64-bit Intel assembly (x86-64)، و32-bit Intel Assembly (IA32)، و64-bit ARM assembly (ARMv8-A).</p>
<h3 id="common-features-سمات-مشتركة"><bdi>Common features </bdi>(سمات مشتركة)</h3>
<p>أيًا كانت الـ assembly language المحددة التي يتعلمها المرء، ثمة سمات مشتركة بين <em>جميع</em> الـ assembly languages تستحق الإبراز.</p>
<p>The ISA defines the assembly language (تعريف معمارية مجموعة التعليمات)</p>
<p>تُحدَّد الـ assembly language المحددة المتاحة على آلة ما بواسطة <strong>instruction set architecture (معمارية مجموعة التعليمات، ISA)</strong> لتلك الآلة. لتحديد الـ architecture الكامنة وراء آلة Linux معينة، استخدم الأمر <code>uname -m</code>.</p>
<p>Registers hold data (السجلات تحمل البيانات)</p>
<p>تعرّف كل ISA مجموعة من <strong>registers (السجلات)</strong> الأساسية التي يستخدمها <strong>CPU (المعالج)</strong> للعمل على الـ <strong>data (البيانات)</strong>. بعض الـ registers <strong>general purpose (عامة الغرض)</strong> ويمكنها حمل أي نوع من الـ data، بينما بعضها الآخر <strong>special purpose (خاصة الغرض)</strong> ويحتفظ به الـ compiler عادةً لاستخدامات محددة (مثل <strong>stack pointer (مؤشر المكدّس)</strong>، و<strong>base pointer (مؤشر القاعدة)</strong>). وبينما يمكن القراءة من الـ general purpose registers والكتابة فيها، فإن بعض الـ special purpose registers للقراءة فقط (مثل <strong>instruction pointer (مؤشر التعليمة)</strong>).</p>
<p>Instructions specify what the CPU can do (التعليمات تحدد ما يمكن للمعالج فعله)</p>
<p>تعرّف الـ ISA أيضًا سلسلة من <strong>instructions (التعليمات)</strong> التي تحدد العمليات التي يمكن للـ CPU تنفيذها. ولكل instruction <strong>operation code (رمز عملية، opcode)</strong> يحدد ما تفعله الـ instruction، و<strong>operand (مُعامِل)</strong> واحد أو أكثر يحدد الـ data المستخدمة. وتوثّق الـ ISA instructions محددة لنقل البيانات والعمليات الحسابية والشروط والتفرعات والوصول إلى الذاكرة. وغالبًا ما تُدمج هذه الـ instructions الأساسية لتمثيل بنى بيانات أكثر تعقيدًا مثل الـ arrays والـ <strong>structs (البنى)</strong> والـ <strong>matrices (المصفوفات الرياضية)</strong>.</p>
<p>The program stack holds local variables associated with a particular function (مكدّس البرنامج يحمل المتغيرات المحلية المرتبطة بدالة معينة)</p>
<p>يستخدم الـ compiler الـ stack (أو الـ stack memory) فضاء العنوان الافتراضي للـ <strong>process (العملية)</strong> لتخزين بيانات مؤقتة. وفي جميع الأنظمة الحديثة، ينمو الـ program stack نحو عناوين ذاكرة <em>أدنى</em>. ويستخدم الـ compiler الـ stack pointer والـ base pointer لتحديد <strong>stack frame (إطار المكدّس)</strong> الذي يعرّف منطقة المكدّس المرتبطة بدالة أو إجراء معين. ويُضاف stack frame جديد إلى الـ stack مع كل نداء دالة، ويحدد منطقة المكدّس المرتبطة بالدالة المستدعاة. ويُزال الـ stack frame المرتبط بدالة معينة من الـ stack عند عودة تلك الدالة. وعادةً يعود مؤشرا المكدّس والقاعدة إلى قيمتيهما الأصلية عند انتهاء الدالة. ومع أن هذه المسكّات الحسابية توحي بأن الـ <strong>local variables (المتغيرات المحلية)</strong> «تُنظَّف» من الـ stack، فإن الـ data القديمة تبقى غالبًا على شكل قيم نفايات، وهو ما قد يؤدي أحيانًا إلى سلوكيات عسيرة التنقيح. ويمكن للفاعلين الخبثاء أيضًا استخدام معرفة بمسكّات حساب الـ stack في الـ ISA لإنشاء استغلالات أمنية خطيرة، مثل <strong>buffer overflows (فيض المكدّس)</strong>.</p>
<p>Security (الأمن)</p>
<p>مع أن جميع الأنظمة عرضة لثغرات أمنية مثل الـ buffer overflow، فقد أتيح لمعمارية ARMv8-A الأحدث نسبيًا أن تتعلم من بعض العيوب الأمنية التي أصابت معماريات Intel الأقدم. لكن خط الدفاع الأول هو المبرمج دائمًا. وحتى مع حمايات إضافية، لا توجد ISA محصّنة ضد العيوب الأمنية المحتملة. وعند البرمجة بلغة C، ينبغي للمبرمجين استخدام <strong>length specifiers (محدِّدات الطول)</strong> كلما أمكن لتقليل احتمال الثغرات الأمنية الناتجة عن تجاوز الحدود (انظر <a href="#specifiersSummary">الجدول 1</a>).</p>
<table>
<thead>
<tr>
<th>بدلًا من:</th>
<th>استخدم:</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>gets(buf)</code></td>
<td><code>fgets(buf, 12, stdin)</code></td>
</tr>
<tr>
<td><code>scanf(&quot;%s&quot;, buf)</code></td>
<td><code>scanf(&quot;%12s&quot;, buf)</code></td>
</tr>
<tr>
<td><code>strcpy(buf2, buf)</code></td>
<td><code>strncpy(buf2, buf, 12)</code></td>
</tr>
<tr>
<td><code>strcat(buf2, buf)</code></td>
<td><code>strncat(buf2, buf, 12)</code></td>
</tr>
<tr>
<td><code>sprintf(buf, &quot;%d&quot;, num)</code></td>
<td><code>snprintf(buf, 12, &quot;%d&quot;, num)</code></td>
</tr>
</tbody>
</table>
<h3 id="further-reading-قراءة-إضافية"><bdi>Further reading </bdi>(قراءة إضافية)</h3>
<p>يقدّم هذا الكتاب مجرد تذوّق لبعض أشهر الـ assembly languages المستخدمة. ولمزيد من الفهم المتعمق للـ assembly، نشجعك على الاطلاع على مواصفات معماريات الـ ISA:</p>
<ul>
<li><a href="https://software.intel.com/en-us/articles/intel-sdm#architecture">أدلة Intel 64 و‏IA32</a></li>
<li><a href="https://developer.arm.com/docs/den0024/a/preface">دليل مبرمج ARM Cortex-A</a></li>
</ul>
<p>وقد تفيد المصادر المجانية التالية أيضًا من يرغبون في تعلم الـ 32-bit assembly:</p>
<ul>
<li><a href="http://csapp.cs.cmu.edu/3e/waside/waside-ia32.pdf">ملحق ويب لبرمجة IA32</a> (Randal Bryant وDavid O’Hallaron)</li>
<li><a href="https://azeria-labs.com/writing-arm-assembly-part-1/">تجميع ARM باثنين وثلاثين بتًا</a> (Azeria Labs)</li>
</ul>
<p>كما تتضمن الكتب التالية مناقشات متعمقة للـ assembly؛ وهي ليست مجانية، لكنها مصادر ممتازة لمزيد من القراءة:</p>
<ul>
<li>أنظمة Intel: <a href="http://csapp.cs.cmu.edu/"><em>Computer Systems: A Programmer’s Perspective</em></a> (Randal Bryant وDavid O’Hallaron)</li>
<li>ARMv8: <a href="https://textbooks.elsevier.com/web/product_details.aspx?isbn=9780128017333"><em>Computer Organization and Design</em></a> (David Patterson وJohn Hennessy)</li>
</ul>
`,i={book:t,chapter:e,chapterTitle:s,slug:n,title:r,headings:a,html:o};export{t as book,e as chapter,s as chapterTitle,i as default,a as headings,o as html,n as slug,r as title};
