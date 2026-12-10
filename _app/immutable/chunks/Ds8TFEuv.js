const e="backend-first-principles",t="testing",n="الاختبار لمهندسي الخلفية: البدائل والتطوير المدفوع بالاختبار والتغطية",i="fakes-and-mocks",c="البدائل الخمسة والتحقّق من الحالة",s=[{depth:2,id:"five-names-people-all-call-quotmockquot-خمسة-أسماء-يسميها-الناس-كلها-موك",text:"Five names people all call &quot;mock&quot; (خمسة أسماء يسمّيها الناس كلها «موك»)"},{depth:2,id:"checking-state-or-checking-interaction-التحقق-من-الحالة-أم-من-التفاعل",text:"Checking state or checking interaction (التحقّق من الحالة أم من التفاعل)"},{depth:2,id:"two-rules-قاعدتان",text:"Two rules (قاعدتان)"},{depth:2,id:"what-to-do-instead-ما-تفعله-بدلا-من-ذلك",text:"What to do instead (ما تفعله بدلًا من ذلك)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],a=`<h2 id="five-names-people-all-call-quotmockquot-خمسة-أسماء-يسميها-الناس-كلها-موك"><bdi>Five names people all call &quot;mock&quot; </bdi>(خمسة أسماء يسمّيها الناس كلها «موك»)</h2>
<p>حين تحتاج دالّتك إلى قاعدة بيانات أو مزوّد دفع أو خدمة بريد، تعطيها شيئًا يشبه الخدمة ويتصرّف مثلها. وهذا الشيء يسمّى بديلًا، واستعير اسمه من بدلاء المشاهد الخطرة في الأفلام.</p>
<p>وله خمسة أنواع: البديل الساكن قيمة تُمرَّر لأن التوقيع يطلبها ولا تُستخدم؛ والمُجيب الذي يعطي الجواب نفسه كل مرّة؛ والجاسوس وهو مُجيب يسجّل ما طُلب منه؛ والموك الذي له شروط مكتوبة سلفًا يفشل إن لم تحدث؛ والبديل الوظيفي وهو تنفيذ كامل لكنه ليس للإنتاج، يحفظ في ذاكرة بدل قاعدة البيانات.</p>
<h2 id="checking-state-or-checking-interaction-التحقق-من-الحالة-أم-من-التفاعل"><bdi>Checking state or checking interaction </bdi>(التحقّق من الحالة أم من التفاعل)</h2>
<p>في اختبار واحد لمعالج الانتقال طريقان للفحص: أن تسأل الحالة الآن، هل صارت المهمّة في العمود المطلوب؟ أو أن تسأل البديل ماذا رأى، هل نُودي على النشر مرّة واحدة بحدث من نوع كذا؟</p>
<p>والثاني يسمّى التحقّق من التفاعل. وهو خطر لأن التغيير الذي لا يبدّل السلوك من الخارج قد يوقعه: لو دُمج حدثان في حدث واحد، فالمستخدم يرى الشيء نفسه، لكن عدّ النداءات تغيّر فيسقط الاختبار.</p>
<pre><code class="language-text">state check      : is the task in &quot;done&quot;?
interaction check: was Publish called once with kind=task?
</code></pre>
<h2 id="two-rules-قاعدتان"><bdi>Two rules </bdi>(قاعدتان)</h2>
<p>الأولى: افحص ما صار عليه النظام، لا كيف صار. ولا تلجأ إلى التحقّق من التفاعل إلا حين يكون هو المقصود، كالتأكّد من أن رسالة بريد أُرسلت مرّة واحدة لا مرّتين.</p>
<p>والثانية: لا تصنع بديلًا لشيء لا تملكه. من يكتب موكًا لمزوّد دفع يكتب توقّعاته هو، فينجح الاختبار ويفشل الإنتاج، لأن شكل النجاح والفشل عنده لم يُختبر أصلًا.</p>
<h2 id="what-to-do-instead-ما-تفعله-بدلا-من-ذلك"><bdi>What to do instead </bdi>(ما تفعله بدلًا من ذلك)</h2>
<p>تغلّف المزوّد في واجهة صغيرة تملكها أنت، بأنواعك أنت، ثم تختبر الواجهة اختبارات قليلة على بيئة المزوّد التجريبية، وتستخدم الواجهة نفسها في الإنتاج وفي الاختبار.</p>
<p>وبهذا تصير الحاجة إلى البديل محصورة في طبقة رقيقة، وهذا يفتح الباب إلى القسمة التي يُسمّيها المؤلف نواة وظيفية وقشرة: منطق نقي في الوسط لا يحتاج بديلًا، وقشرة رقيقة حوله تكلّم العالم الخارجي.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/testing--fakes-and-mocks--doubles.jpg" alt="رسم المؤلف على السبورة يكتب فيه أنواع البدائل الخمسة في صناديق متجاورة، وتعليقًا يقول إنها عادةً تُسمّى كلها موك"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=HgVrfHX92y4&amp;t=1800s">الفيديو على يوتيوب</a></li>
<li><a href="https://martinfowler.com/articles/mocksArentStubs.html">البدائل ليست كذّابات، مقال مارتن فاولر</a></li>
</ul>
`,o={book:e,chapter:t,chapterTitle:n,slug:i,title:c,headings:s,html:a};export{e as book,t as chapter,n as chapterTitle,o as default,s as headings,a as html,i as slug,c as title};
