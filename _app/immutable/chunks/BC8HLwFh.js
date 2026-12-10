const t="backend-first-principles",a="twelve-factor",s="منهجية التطبيقات ذات الاثني عشر عاملاً",e="logs-and-admin",i="logs تيّار لا ملف، وadmin tasks تُنفَّذ مرّة",n=[{depth:2,id:"the-file-was-only-an-output-format-الملف-كان-مجرد-صيغة-إخراج",text:"The file was only an output format (الملف كان مجرّد صيغة إخراج)"},{depth:2,id:"why-this-split-لماذا-هذا-التقسيم",text:"Why this split (لماذا هذا التقسيم)"},{depth:2,id:"what-was-added-after-that-ما-أضيف-بعد-ذلك",text:"What was added after that (ما أُضيف بعد ذلك)"},{depth:2,id:"admin-tasks-عملية-منفردة",text:"admin tasks عملية منفردة"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="the-file-was-only-an-output-format-الملف-كان-مجرد-صيغة-إخراج"><bdi>The file was only an output format </bdi>(الملف كان مجرّد صيغة إخراج)</h2>
<p>حين نقول الـ logs (السجلّات) يذهب الذهن إلى ملف، لأن التاريخ عالجها هكذا. لكن الملف لم يكن الـ log يومًا، بل صيغة من صيغ إخراجه. الـ log في حقيقته stream (تيّار) أحداث مرتّبة بالزمن، يتدفّق ما دام تطبيقك يعمل، بلا بداية ولا نهاية.</p>
<p>وحين تراه stream تفهم العامل الحادي عشر: لا شأن لتطبيقك بتوجيه هذا التيّار ولا بتخزينه. يكتب كل حادثة إلى الـ stdout (المخرج القياسي)، بلا تخزين وسيط، ثم تنتهي مسؤوليته. والمنصّة تلتقط التيّار وتقرّر مصيره: ملفًّا أو log drain أو نظام تحليل.</p>
<h2 id="why-this-split-لماذا-هذا-التقسيم"><bdi>Why this split </bdi>(لماذا هذا التقسيم)</h2>
<p>لأن حاجات الـ logs صارت من شأن الـ config لا الشيفرة، فلا يتغيّر كودك حين تنشر في بيئة أخرى. في ٢٠١١ كان الـ stdout يذهب إلى سجلّ النظام، واليوم يذهب إلى خدمات التحليل، والنمط واحد.</p>
<p>والفائدة الثانية أن الـ stream يُركَّب: على حاسوبك تراه في الطرفية، وفي حاوية يلتقطه المشغّل ويختمه باسم process، وفي الإنتاج تدمج المنصّة streams كل النسخ في stream واحد مرتّب بالزمن، فلا تسأل من أي نسخة جاء السطر، بل متى وقع الحدث.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/twelve-factor--logs-and-admin--log-stream.jpg" alt="لقطة من الفيديو تظهر رسمًا للسجلّ كتيّار: صيغة إخراج واحدة في الأعلى، ثم خطّ أفقي ممتدّ لا نهاية له"></p>
<h2 id="what-was-added-after-that-ما-أضيف-بعد-ذلك"><bdi>What was added after that </bdi>(ما أُضيف بعد ذلك)</h2>
<p>الوثيقة الأصلية ذكرت الـ logs وحدها، لأن metrics وtraces لم تكن ممارسة معتادة سنة ٢٠١١. فمجال الـ observability اليوم ثلاثة: logs وmetrics وtraces. خذ الاثنين الأخيرين إضافةً إلى العامل، لا خروجًا عنه.</p>
<h2 id="admin-tasks-عملية-منفردة">admin tasks عملية منفردة</h2>
<p>العامل الثاني عشر: نفّذ الـ admin tasks (مهام الإدارة) وmigrations كعمليات تُنفَّذ مرّة واحدة ثم تخرج. الـ migration قاعدة البيانات، وسكربت يصلح بيانات في الإنتاج، وحساب يُنشأ باليد: كلها عمليات تُشغّل بجانب تطبيقك ثم تنتهي.</p>
<p>والشرط ألّا تكون استثناءً: الشيفرة نفسها، وcommit نفسه، وconfig نفسه، ونموذج الـ isolation نفسه. لماذا هذا التشديد؟ لأن الطريقة القديمة كانت الدخول إلى الخادم وتنفيذ استعلام تعديل أو حذف مباشرة، بلا مراجعة ولا سجلّ ولا أثر، فيزداد البُعد بين ما في الإنتاج وما في المستودع.</p>
<p>وفي تطبيق المهام من هذه السلسلة يظهر ذلك عمليًّا: procfile يعلن أنواع العمليات، ومدير عمليات يُقلع التشكيلة، فتفحص الشيفرة المخطّط ثم يُقلع خادم المهام ثم يربط الخادم نفسه بالمنفذ المُعطى له. وفي لوحة ثانية تُشغّل مهمّة أرشفة تلقائية من الشيفرة وconfig والبيئة نفسها ثم تخرج. وعند الإيقاف يُغلق الـ connection pool، وينتظر خادم المهام عماله حتى ينتهوا، ثم يعلن خروجًا نظيفًا. هذه هي العوامل الثامن والتاسع والثاني عشر تعمل معًا.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=2_fcv3-XfN4&amp;t=4800s">الفيديو على يوتيوب</a></li>
<li><a href="https://12factor.net/">نصّ التطبيق ذي الاثني عشر عاملاً</a></li>
</ul>
`,d={book:t,chapter:a,chapterTitle:s,slug:e,title:i,headings:n,html:o};export{t as book,a as chapter,s as chapterTitle,d as default,n as headings,o as html,e as slug,i as title};
