const e="aosabook",o="v2-moodle",n="Moodle",t="index",d="Moodle",s=[{depth:2,id:"131-an-overview-of-how-moodle-works-نظرة-عامة-على-كيفية-عمل-moodle",text:"13.1. An Overview of How Moodle Works (نظرة عامة على كيفية عمل Moodle)"},{depth:3,id:"request-dispatching-توجيه-الطلبات",text:"Request Dispatching (توجيه الطلبات)"},{depth:3,id:"plugins-الإضافات",text:"Plugins (الإضافات)"},{depth:3,id:"an-example-plugin-إضافة-نموذجية",text:"An Example Plugin (إضافة نموذجية)"},{depth:3,id:"line-1-bootstrapping-moodle-السطر-1-إقلاع-moodle",text:"Line 1: Bootstrapping Moodle (السطر 1: إقلاع Moodle)"},{depth:3,id:"line-2-checking-the-user-is-logged-in-السطر-2-التحقق-من-أن-المستخدم-مسجل-الدخول",text:"Line 2: Checking the User Is Logged In (السطر 2: التحقّق من أنّ المستخدم مسجَّل الدخول)"},{depth:2,id:"132-moodles-roles-and-permissions-system-نظام-الأدوار-والصلاحيات-في-moodle",text:"13.2. Moodle's Roles and Permissions System (نظام الأدوار والصلاحيات في Moodle)"},{depth:3,id:"line-3-getting-the-context-السطر-3-الحصول-على-السياق",text:"Line 3: Getting the Context (السطر 3: الحصول على السياق)"},{depth:3,id:"line-4-checking-the-user-has-permission-to-use-this-script-السطر-4-التحقق-من-أن-المستخدم-يملك-صلاحية-استخدام-هذا-السكربت",text:"Line 4: Checking the User Has Permission to Use This Script (السطر 4: التحقّق من أنّ المستخدم يملك صلاحية استخدام هذا السكربت)"},{depth:3,id:"defining-capabilities-تعريف-القدرات",text:"Defining Capabilities (تعريف القدرات)"},{depth:3,id:"roles-الأدوار",text:"Roles (الأدوار)"},{depth:3,id:"permissions-الصلاحيات",text:"Permissions (الصلاحيات)"},{depth:3,id:"permission-aggregation-تجميع-الصلاحيات",text:"Permission Aggregation (تجميع الصلاحيات)"},{depth:2,id:"133-back-to-our-example-script-العودة-إلى-سكربتنا-النموذجي",text:"13.3. Back to Our Example Script (العودة إلى سكربتنا النموذجي)"},{depth:3,id:"line-5-get-data-from-the-request-السطر-5-جلب-البيانات-من-الطلب",text:"Line 5: Get Data From the Request (السطر 5: جلب البيانات من الطلب)"},{depth:3,id:"line-6-global-variables-السطر-6-المتغيرات-العامة",text:"Line 6: Global Variables (السطر 6: المتغيّرات العامة)"},{depth:3,id:"nothing-is-simple-لا-شيء-بسيط",text:"Nothing is Simple (لا شيء بسيط)"},{depth:3,id:"line-7-logging-السطر-7-التسجيل",text:"Line 7: Logging (السطر 7: التسجيل)"},{depth:2,id:"134-generating-output-توليد-المخرجات",text:"13.4. Generating Output (توليد المخرجات)"},{depth:3,id:"line-8-the-page-global-السطر-8-المتغير-العام-page",text:"Line 8: The $PAGE Global (السطر 8: المتغيّر العام $PAGE)"},{depth:3,id:"line-9-moodle-url-السطر-9-رابط-moodle",text:"Line 9: Moodle URL (السطر 9: رابط Moodle)"},{depth:3,id:"line-10-internationalisation-السطر-10-التعريب-internationalisation",text:"Line 10: Internationalisation (السطر 10: التعريب (Internationalisation))"},{depth:3,id:"line-11-starting-output-السطر-11-بدء-إخراج-المخرجات",text:"Line 11: Starting Output (السطر 11: بدء إخراج المخرجات)"},{depth:3,id:"line-12-outputting-the-body-of-the-page-السطر-12-إخراج-جسم-الصفحة",text:"Line 12: Outputting the Body of the Page (السطر 12: إخراج جسم الصفحة)"},{depth:3,id:"line-13-finishing-output-السطر-13-إنهاء-إخراج-المخرجات",text:"Line 13: Finishing Output (السطر 13: إنهاء إخراج المخرجات)"},{depth:3,id:"should-this-script-mix-logic-and-output-هل-ينبغي-أن-يمزج-هذا-السكربت-المنطق-بالمخرجات",text:"Should This Script Mix Logic and Output? (هل ينبغي أن يمزج هذا السكربت المنطق بالمخرجات؟)"},{depth:2,id:"135-database-abstraction-التجريد-فوق-قواعد-البيانات",text:"13.5. Database Abstraction (التجريد فوق قواعد البيانات)"},{depth:3,id:"the-moodledatabase-class-الصنف-moodledatabase",text:"The moodle_database Class (الصنف moodle_database)"},{depth:3,id:"defining-the-database-structure-تعريف-بنية-قاعدة-البيانات",text:"Defining the Database Structure (تعريف بنية قاعدة البيانات)"},{depth:2,id:"136-what-has-not-been-covered-ما-لم-يتناوله-هذا-الفصل",text:"13.6. What Has Not Been Covered (ما لم يتناوله هذا الفصل)"},{depth:2,id:"137-lessons-learned-الدروس-المستفادة",text:"13.7. Lessons Learned (الدروس المستفادة)"}],a=`<p>معمارية تطبيقات المصادر المفتوحة (المجلد الثاني)Moodle</p>
<h1><bdi>The Architecture of Open Source Applications (Volume 2) Moodle (معمارية تطبيقات المصادر المفتوحة </bdi>(المجلد الثاني) Moodle)</h1>
<p>Tim Hunt</p>
<p>إذا استمتعت بهذه الكتب، فقد يعجبك أيضًا <a href="https://third-bit.com/sdxpy/">التصميم البرمجي بالأمثلة في بايثون (Software Design by Example in Python)</a> و<a href="https://third-bit.com/sdxjs/">التصميم البرمجي بالأمثلة في جافاسكربت (Software Design by Example in JavaScript)</a>.</p>
<p><a href="http://moodle.org/">Moodle</a> هو تطبيق ويب يُستخدم في البيئات التعليمية. وبينما يحاول هذا الفصل تقديم نظرة عامة على جميع جوانب كيفية عمل Moodle، فإن تركيزه يقع على المجالات التي يكون فيها تصميم Moodle مثيرًا للاهتمام بصفة خاصة:</p>
<ul>
<li>طريقة تقسيم التطبيق إلى إضافات (plugins)؛</li>
<li>نظام الصلاحيات، الذي يتحكّم في أي المستخدمين يمكنهم تنفيذ أي الإجراءات في مختلف أنحاء النظام؛</li>
<li>طريقة توليد المخرجات، بحيث يمكن استخدام سمات (themes) مختلفة لإعطاء مظاهر مختلفة، وبذلك يمكن تعريب الواجهة.</li>
<li>طبقة تجريد قاعدة البيانات (database abstraction layer).</li>
</ul>
<p>يوفّر Moodle مكانًا على الشبكة يلتقي فيه الطلاب والمعلّمون للتعليم والتعلّم. يُقسَّم موقع Moodle إلى <em>مقرّرات</em> (courses). ولكل مقرر <em>مستخدمون</em> (users) مسجَّلون فيه بأدوار مختلفة، مثل <em>طالب</em> (Student) أو <em>معلّم</em> (Teacher). ويضمّ كل مقرر عددًا من <em>الموارد</em> (resources) و<em>الأنشطة</em> (activities). قد يكون المورد ملف PDF أو صفحة HTML داخل Moodle أو رابطًا إلى شيء آخر على الويب. وقد يكون النشاط منتدى (forum) أو اختبارًا (quiz) ويكي (wiki). وداخل المقرر تُنظَّم هذه الموارد والأنشطة بطريقة ما؛ فمثلًا قد تُجمَّع في مواضيع منطقية، أو في أسابيع على تقويم.</p>
<p><img src="/arabic-cs-library/images/aosabook/v2-moodle-course.webp" alt="" id="fig.moodle.course"> الشكل 13.1: مقرر في Moodle</p>
<p>يمكن استخدام Moodle كتطبيق مستقل (standalone). فإذا رغبت في تدريس مقرّرات عن معمارية البرمجيات (مثلًا) فيمكنك تنزيل Moodle إلى خادم الويب لديك، وتثبيته، والشروع في إنشاء المقرّرات، ثم انتظار قدوم الطلاب لتسجيل أنفسهم ذاتيًا. وبدلًا من ذلك، إذا كنت مؤسسة كبيرة، فسيكون Moodle مجرد أحد الأنظمة التي تشغّلها. ومن المرجَّح أيضًا أن تكون لديك البنية التحتية المبيَّنة في <a href="#fig.moodle.uni">الشكل 13.2</a>.</p>
<p><img src="/arabic-cs-library/images/aosabook/v2-moodle-university.webp" alt="" id="fig.moodle.uni"> الشكل 13.2: معمارية أنظمة جامعة نموذجية</p>
<ul>
<li>مزوّد مصادقة/هوية (مثل LDAP) للتحكّم في حسابات المستخدمين عبر جميع أنظمتك.</li>
<li>نظام معلومات الطلاب؛ أي قاعدة بيانات تضمّ جميع طلابك، وبرنامج الدراسة الذي يلتحقون به، وبالتالي المقرّرات التي عليهم إكمالها؛ وسجلّهم الأكاديمي (transcript)—ملخّص عام لنتائج المقرّرات التي أتمّوها. كما يتولّى هذا النظام الوظائف الإدارية الأخرى، مثل تتبّع ما إذا كان قد سدّدوا الرسوم الجامعية.</li>
<li>مستودع مستندات (مثل Alfresco) لتخزين الملفات وتتبّع سير العمل عندما يتعاون المستخدمون على إنشاء الملفات.</li>
<li>ملف إنجاز إلكتروني (ePortfolio)؛ وهو مكان يجمّع فيه الطلاب الأصول والمواد، إمّا لبناء سيرة ذاتية (CV)، أو لتقديم دليل على استيفائهم متطلّبات مقرر قائم على التطبيق العملي.</li>
<li>أداة تقارير أو تحليلات (analytics) لتوليد معلومات عامة عمّا يجري في مؤسستك.</li>
</ul>
<p>يركّز Moodle على توفير مساحة على الشبكة للتعليم والتعلّم، لا على أيٍّ من الأنظمة الأخرى التي قد تحتاجها مؤسسة تعليمية. ويوفّر Moodle تنفيذًا أساسيًا للوظائف الأخرى، بحيث يعمل إمّا كنظام مستقل أو مدمجًا مع أنظمة أخرى. أما الدور الذي يؤديه Moodle فيُعرف عادةً باسم <em>بيئة التعلّم الافتراضية</em> (virtual learning environment، VLE)، أو نظام إدارة التعلّم أو المقرّرات (learning or course management system، أي LMS أو CMS أو حتى LCMS).</p>
<p>Moodle برمجية مفتوحة المصدر أو برمجية حرة (GPL). وهي مكتوبة بـ PHP. وستعمل على معظم خوادم الويب الشائعة وعلى المنصّات الشائعة. وهي تتطلّب قاعدة بيانات، وتعمل مع MySQL أو PostgreSQL أو Microsoft SQL Server أو Oracle.</p>
<p>بدأ مشروع Moodle على يد Martin Dougiamas عام 1999، بينما كان يعمل في جامعة Curtin في أستراليا. صدر الإصدار 1.0 عام 2002، وفي ذلك الوقت كانت التقنيات المتاحة هي PHP4.2 و MySQL 3.23. وقد حدّ ذلك نوع المعمارية الممكنة في البداية، لكن الكثير قد تغيّر منذ ذلك الحين. والإصدار الحالي هو سلسلة Moodle 2.2.x.</p>
<h2 id="131-an-overview-of-how-moodle-works-نظرة-عامة-على-كيفية-عمل-moodle"><bdi>13.1. An Overview of How Moodle Works </bdi>(نظرة عامة على كيفية عمل Moodle)</h2>
<p>يتألّف تثبيت Moodle من ثلاثة أجزاء:</p>
<ol>
<li>الشيفرة، عادةً في مجلد مثل <code>/var/www/moodle</code> أو <code>~/htdocs/moodle</code>. ويجب ألّا يكون هذا المجلد قابلًا للكتابة من قِبل خادم الويب.</li>
<li>قاعدة البيانات، التي يديرها أحد أنظمة إدارة قواعد البيانات المدعومة (RDMSs). وفي الواقع، يضيف Moodle بادئةً (prefix) إلى جميع أسماء الجداول، لذا يمكنه مشاركة قاعدة البيانات مع تطبيقات أخرى عند الحاجة.</li>
<li>المجلد <code>moodledata</code>. وهو المجلد الذي يخزّن فيه Moodle الملفات المرفوعة والمُولَّدة، لذا يجب أن يكون قابلًا للكتابة من قِبل خادم الويب. ولأسباب أمنية، ينبغي أن يكون خارج جذر الويب (web root).</li>
</ol>
<p>يمكن أن تكون هذه الأجزاء الثلاثة على خادم واحد. وبدلًا من ذلك، في إعداد موزون على الحِمل (load-balanced)، توجد نسخ متعددة من الشيفرة على كل خادم ويب، لكن توجد نسخة واحدة مشتركة فقط من قاعدة البيانات و <code>moodledata</code>، على خوادم أخرى غالبًا.</p>
<p>تُخزَّن معلومات الإعداد الخاصة بهذه الأجزاء الثلاثة في ملف اسمه <code>config.php</code> في جذر المجلد <code>moodle</code> عند تثبيت Moodle.</p>
<h3 id="request-dispatching-توجيه-الطلبات"><bdi>Request Dispatching </bdi>(توجيه الطلبات)</h3>
<p>Moodle تطبيق ويب، لذا يتفاعل معه المستخدمون عبر متصفّح الويب ومن منظور Moodle يعني ذلك الاستجابة لطلبات HTTP. ومن ثم فإن أحد جوانب تصميم Moodle المهمة هو نطاق أسماء الروابط (URL namespace)، وكيف تُوجَّه الروابط إلى السكربتات المختلفة.</p>
<p>يستخدم Moodle الأسلوب القياسي في PHP لهذا الغرض. فلمشاهدة الصفحة الرئيسية لمقرر، يكون الرابط <code>.../course/view.php?id=123</code>، حيث <code>123</code> هو المعرّف الفريد للمقرر في قاعدة البيانات. ولمشاهدة نقاش في منتدى، يكون الرابط شيئًا مثل <code>.../mod/forum/discuss.php?id=456789</code>. أي أن هذين السكربتين بعينهما، <code>course/view.php</code> أو <code>mod/forum/discuss.php</code>، هما اللتان تتعاملان مع هذين الطلبين.</p>
<p>الأمر بسيط بالنسبة إلى المطوِّر. إذ لفهم كيفية تعامل Moodle مع طلب بعينه، تنظر إلى الرابط وتبدأ بقراءة الشيفرة من هناك. لكنه قبيح من وجهة نظر المستخدم. غير أن هذه الروابط دائمة. فهي لا تتغيّر إذا أُعيدت تسمية المقرر، أو إذا نقل مشرف نقاشًا إلى منتدى آخر. (وهذه خاصية جيّدة تُعدّ من مزايا الروابط، كما يشرحه مقال Tim Berners-Lee <em><a href="http://www.w3.org/Provider/Style/URI.html">عناوين URI الجيّدة لا تتغيّر</a></em>.)</p>
<p>أما الأسلوب البديل الذي يمكن اتّباعه فهو اعتماد نقطة دخول واحدة <code>&amp;hellip;/index.php/[extra-information-to-make-the-request-unique]</code>، حيث يتولّى السكربت الواحد <code>index.php</code> توجيه الطلبات بطريقة ما. يضيف هذا الأسلوب طبقة تجريد غير مباشرة (indirection)، وهو شيء يحبّه مطوّرو البرمجيات دائمًا. ويبدو أن غياب هذه الطبقة غير المباشرة لا يضرّ Moodle.</p>
<h3 id="plugins-الإضافات"><bdi>Plugins </bdi>(الإضافات)</h3>
<p>مثل كثير من مشاريع المصادر المفتوحة الناجحة، بُني Moodle من إضافات كثيرة تعمل معًا مع نواة النظام. وهذا نهج جيد لأنه يسمح للناس بتغيير Moodle وتحسينه بطرق محدّدة. ومن مزايا النظام المفتوح المهمة أنك تستطيع تخصيصه وفق احتياجاتك الخاصة. غير أن إجراء تعديلات واسعة على الشيفرة قد يؤدي إلى مشكلات كبيرة حين يأتي وقت الترقية، حتى مع استعمال نظام إدارة إصدارات جيد. ومن خلال السماح بتنفيذ أكبر عدد ممكن من التخصيصات والميزات الجديدة كإضافات مكتتفية بذاتها تتفاعل مع نواة Moodle عبر واجهة برمجية محدّدة (API)، يصبح تخصيص Moodle وفق احتياجات المستخدم، ومشاركة تلك التخصيصات، أمرًا أسهل، مع القدرة في الوقت نفسه على ترقية نظام Moodle الأساسي.</p>
<p>هناك طرائق عدّة يمكن بها بناء نظام كأنّه نواة محاطة بإضافات. ولدى Moodle نواة سميكة نسبيًا (fat core)، والإضافات فيه مُنمَّطة الأنواع بقوة (strongly-typed). وحين أقول «نواة سميكة» فإنني أعني أن في النواة قدرًا كبيرًا من الوظائف. ويقابل ذلك ذلك النوع من المعمارية الذي يكون فيه كل شيء تقريبًا — باستثناء شفرة صغيرة محمِّلة للإضافات — إضافةً.</p>
<p>وحين أقول إن الإضافات مُنمَّطة الأنواع بقوة فأعني أنك، تبعًا لنوع الوظيفة التي تريد تنفيذها، مضطر لكتابة نوع مختلف من الإضافات، ولتنفيذ واجهة برمجية مختلفة. فمثلًا، تكون إضافة وحدة نشاط جديدة مختلفة كلّيًا عن إضافة مصادقة جديدة أو نوع سؤال جديد. وفي آخر إحصاء ثمّة نحو 35 نوعًا مختلفًا من الإضافات. (هناك <a href="http://docs.moodle.org/dev/Plugins">قائمة كاملة بأنواع إضافات Moodle</a>.) ويقابل ذلك ذلك النوع من المعمارية الذي تستخدم فيه جميع الإضافات الواجهة البرمجية نفسها في الجوهر، ثم تشترك —ربما— في المجموعة الجزئية من الخطّافات (hooks) أو الأحداث التي تهمّها.</p>
<p>عمومًا، اتّجه Moodle إلى محاولة تقليص النواة بنقل المزيد من الوظائف إلى الإضافات. غير أن هذا الجهد لم ينجح إلا جزئيًا، لأن مجموعة الميزات المتنامية تميل إلى توسيع النواة. أمّا الاتجاه الآخر فقد كان محاولة توحيد أنواع الإضافات المختلفة قدر الإمكان، بحيث تعمل جميع أنواع الإضافات بالطريقة نفسها في مجالات الوظائف المشتركة، مثل التثبيت والترقية.</p>
<p>تأخذ الإضافة في Moodle شكل مجلد يحتوي على ملفات. للإضافة نوع واسم، يُشكّلان معًا اسم المكوّن بصيغة «Frankenstyle». (ونشأ مصطلح «Frankenstyle» من جدل في قناة Jabber الخاصة بالمطوّرين، لكنّ الجميع أحبّه فبقي.) يحدّد نوع الإضافة واسمها المسار إلى مجلد الإضافة. فنوع الإضافة يعطي البادئة، واسم المجلد هو اسم الإضافة. وفيما يلي بعض الأمثلة:</p>
<table>
<thead>
<tr>
<th><strong>نوع الإضافة</strong></th>
<th><strong>اسم الإضافة</strong></th>
<th><strong>Frankenstyle</strong></th>
<th><strong>المجلد</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>mod (وحدة نشاط)</td>
<td><code>forum</code></td>
<td><code>mod_forum</code></td>
<td><code>mod/forum</code></td>
</tr>
<tr>
<td>mod (وحدة نشاط)</td>
<td><code>quiz</code></td>
<td><code>mod_quiz</code></td>
<td><code>mod/quiz</code></td>
</tr>
<tr>
<td>block (كتلة جانبية)</td>
<td><code>navigation</code></td>
<td><code>block_navigation</code></td>
<td><code>blocks/navigation</code></td>
</tr>
<tr>
<td>qtype (نوع سؤال)</td>
<td><code>shortanswer</code></td>
<td><code>qtype_shortanswer</code></td>
<td><code>question/type</code>/shortanswer</td>
</tr>
<tr>
<td>quiz (تقرير اختبار)</td>
<td><code>statistics</code></td>
<td><code>quiz_statistics</code></td>
<td><code>mod/quiz/report/statistics</code></td>
</tr>
</tbody>
</table>
<p>يُظهر المثال الأخير أن وحدات النشاط يُسمح لها بأن تُعلن أنواعًا من الإضافات الفرعية. وفي الوقت الحالي لا تستطيع سوى وحدات النشاط فعل ذلك، ولسببين. فلو أُتيحت لجميع الإضافات إضافات فرعية، لكان ذلك سببًا في مشكلات في الأداء. ووحدات النشاط هي الأنشطة التعليمية الرئيسية في Moodle، وبالتالي هي أهم أنواع الإضافات، لذا تحظى بامتيازات خاصة.</p>
<h3 id="an-example-plugin-إضافة-نموذجية"><bdi>An Example Plugin </bdi>(إضافة نموذجية)</h3>
<p>سأشرح الكثير من تفاصيل معمارية Moodle بالاستعانة بإضافة بعينها. وكما جرت العادة، اخترت أن أنفّذ إضافة تطبع «Hello world».</p>
<p>هذه الإضافة لا تنتمي طبيعيًا إلى أيٍّ من أنواع إضافات Moodle المعيارية. فهي مجرّد سكربت، بلا أي صلة بشيء آخر، لذا سأقرّر تنفيذها كإضافة «local». وهذا نوع إضافات شامل (catch-all) مخصَّص للوظائف المتفرّقة التي لا تنتمي إلى أي مكان أفضل. وسأسمّي إضافتي <code>greet</code>، فيكون لها اسم Frankenstyle هو <code>local_greet</code>، ومسار مجلد هو <code>local/greet</code>. (شيفرة الإضافة <a href="https://github.com/timhunt/moodle-local_greet">يمكن تنزيلها</a>.)</p>
<p>يجب أن تحتوي كل إضافة على ملف اسمه <code>version.php</code> يعرّف بعض البيانات الوصفية الأساسية عن الإضافة. ويستخدم هذا الملف نظام تثبيت الإضافات في Moodle لتثبيت الإضافة وترقيتها. فمثلًا، يحتوي <code>local/greet/version.php</code> على:</p>
<pre><code>&lt;?php
$plugin-&gt;component    = 'local_greet';
$plugin-&gt;version      = 2011102900;
$plugin-&gt;requires     = 2011102700;
$plugin-&gt;maturity     = MATURITY_STABLE;
</code></pre>
<p>قد يبدو تكرار اسم المكوّن زائدًا عن الحاجة، إذ يمكن استنتاجه من المسار، لكن المُثبِّت يستخدمه للتحقّق من أنّ الإضافة ثُبِّتت في المكان الصحيح. وحقل <code>version</code> هو إصدار هذه الإضافة. و<code>maturity</code> إحدى القيم ALPHA أو BETA أو RC (مرشّح إصدار) أو STABLE. و<code>requires</code> هو أدنى إصدار من Moodle متوافق مع هذه الإضافة. ويمكن، إن لزم الأمر، توثيق الإضافات الأخرى التي تعتمد عليها هذه الإضافة.</p>
<p>وفيما يلي السكربت الرئيسي لهذه الإضافة البسيطة (المخزَّن في <code>local/greet/index.php</code>):</p>
<pre><code class="language-bash">&lt;?php
require_once(<span class="hljs-built_in">dirname</span>(__FILE__) . <span class="hljs-string">&#x27;/../../config.php&#x27;</span>);        // 1

require_login();                                              // 2
<span class="hljs-variable">$context</span> = context_system::instance();                        // 3
require_capability(<span class="hljs-string">&#x27;local/greet:begreeted&#x27;</span>, <span class="hljs-variable">$context</span>);        // 4

<span class="hljs-variable">$name</span> = optional_param(<span class="hljs-string">&#x27;name&#x27;</span>, <span class="hljs-string">&#x27;&#x27;</span>, PARAM_TEXT);               // 5
<span class="hljs-keyword">if</span> (!<span class="hljs-variable">$name</span>) {
    <span class="hljs-variable">$name</span> = fullname(<span class="hljs-variable">$USER</span>);                                  // 6
}

add_to_log(SITEID, <span class="hljs-string">&#x27;local_greet&#x27;</span>, <span class="hljs-string">&#x27;begreeted&#x27;</span>,
        <span class="hljs-string">&#x27;local/greet/index.php?name=&#x27;</span> . urlencode(<span class="hljs-variable">$name</span>));    // 7

<span class="hljs-variable">$PAGE</span>-&gt;set_context(<span class="hljs-variable">$context</span>);                                 // 8
<span class="hljs-variable">$PAGE</span>-&gt;set_url(new moodle_url(<span class="hljs-string">&#x27;/local/greet/index.php&#x27;</span>),
        array(<span class="hljs-string">&#x27;name&#x27;</span> =&gt; <span class="hljs-variable">$name</span>));                              // 9
<span class="hljs-variable">$PAGE</span>-&gt;set_title(get_string(<span class="hljs-string">&#x27;welcome&#x27;</span>, <span class="hljs-string">&#x27;local_greet&#x27;</span>));       // 10

<span class="hljs-built_in">echo</span> <span class="hljs-variable">$OUTPUT</span>-&gt;header();                                       // 11
<span class="hljs-built_in">echo</span> <span class="hljs-variable">$OUTPUT</span>-&gt;box(get_string(<span class="hljs-string">&#x27;greet&#x27;</span>, <span class="hljs-string">&#x27;local_greet&#x27;</span>,
        format_string(<span class="hljs-variable">$name</span>)));                               // 12
<span class="hljs-built_in">echo</span> <span class="hljs-variable">$OUTPUT</span>-&gt;footer();                                       // 13
</code></pre>
<h3 id="line-1-bootstrapping-moodle-السطر-1-إقلاع-moodle"><bdi>Line 1: Bootstrapping Moodle </bdi>(السطر 1: إقلاع Moodle)</h3>
<pre><code>require_once(dirname(__FILE__) . '/../../config.php');        // 1
</code></pre>
<p>السطر الوحيد في هذا السكربت الذي يقوم بأكبر قدر من العمل هو السطر الأول. فقد أوضحت أعلاه أنّ <code>config.php</code> يحتوي التفاصيل التي يحتاجها Moodle للاتصال بقاعدة البيانات والعثور على مجلد moodledata. غير أنّه ينتهي بالسطر <code>require_once('lib/setup.php')</code>، وهذا السطر:</p>
<ol>
<li>يحمّل جميع مكتبات Moodle القياسية باستخدام <code>require_once</code>؛</li>
<li>يبدأ معالجة الجلسة (session)؛</li>
<li>يتصل بقاعدة البيانات؛ و</li>
<li>يهيّئ عددًا من المتغيّرات العامة التي سنلتقي بها لاحقًا.</li>
</ol>
<h3 id="line-2-checking-the-user-is-logged-in-السطر-2-التحقق-من-أن-المستخدم-مسجل-الدخول"><bdi>Line 2: Checking the User Is Logged In </bdi>(السطر 2: التحقّق من أنّ المستخدم مسجَّل الدخول)</h3>
<pre><code>require_login();                                              // 2
</code></pre>
<p>يؤدي هذا السطر إلى جعل Moodle يتحقّق من أنّ المستخدم الحالي مسجَّل الدخول، باستخدام إضافة المصادقة التي يكون قد اضبطها المدير. وإن لم يكن كذلك، فسيُعاد توجيه المستخدم إلى نموذج تسجيل الدخول، ولن تعود هذه الدالة قطّيت.</p>
<p>أما السكربت المدمج أكثر في Moodle فسيسمِّر وسائط إضافية هنا ليبيّن أي مقرر أو نشاط تنتمي إليه هذه الصفحة، ثم يتحقّق <code>require_login</code> أيضًا من أنّ المستخدم مسجَّل في هذا المقرر أو مسموح له بالوصول إليه بغير ذلك، وأنّه مسموح له برؤية هذا النشاط. وإن لم يكن الأمر كذلك، فسيُعرض خطأ مناسب.</p>
<h2 id="132-moodles-roles-and-permissions-system-نظام-الأدوار-والصلاحيات-في-moodle"><bdi>13.2. Moodle's Roles and Permissions System </bdi>(نظام الأدوار والصلاحيات في Moodle)</h2>
<p>يبيّن السطران التاليان من الشيفرة كيفية التحقّق من أنّ المستخدم يملك صلاحية فعل شيء ما. وكما ترى، فمن وجهة نظر المطوِّر تبدو الواجهة البرمجية بسيطة جدًّا. لكنّ خلف الكواليس يوجد نظام وصول متطوّر يمنح المدير مرونة كبيرة في التحكّم في مَن يستطيع ماذا.</p>
<h3 id="line-3-getting-the-context-السطر-3-الحصول-على-السياق"><bdi>Line 3: Getting the Context </bdi>(السطر 3: الحصول على السياق)</h3>
<pre><code>$context = context_system::instance();                        // 3
</code></pre>
<p>في Moodle يمكن أن تكون للمستخدمين صلاحيات مختلفة في أماكن مختلفة. فمثلًا قد يكون المستخدم معلّمًا في مقرر وطالبًا في مقرر آخر، وبالتالي تكون له صلاحيات مختلفة في كل موضع. وتُسمّى هذه المواضع <em>سياقات</em> (contexts). أمّا سياقات Moodle فتشكّل تسلسلًا هرميًا (hierarchy) أشبه ما يكون بتسلسل مجلدات في نظام ملفات. وفي المستوى الأعلى يقع سياق النظام (System context)، وبما أنّ هذا السكربت غير مدمج كثيرًا في Moodle، فإنه يستخدم ذلك السياق.</p>
<p>داخل سياق النظام توجد عدّة سياقات للفئات المختلفة التي أُنشئت لتنظيم المقرّرات. ويمكن أن تكون هذه متداخلة، بحيث تحتوي فئةٌ على فئات أخرى. كما يمكن أن تحتوي سياقات الفئات على سياقات مقرّرات. وأخيرًا، لكل نشاط داخل مقرر سياق وحدة خاص به (Module context).</p>
<p><img src="/arabic-cs-library/images/aosabook/v2-moodle-contexts.webp" alt="" id="fig.moodle.contexts"> الشكل 13.3: السياقات</p>
<h3 id="line-4-checking-the-user-has-permission-to-use-this-script-السطر-4-التحقق-من-أن-المستخدم-يملك-صلاحية-استخدام-هذا-السكربت"><bdi>Line 4: Checking the User Has Permission to Use This Script </bdi>(السطر 4: التحقّق من أنّ المستخدم يملك صلاحية استخدام هذا السكربت)</h3>
<pre><code>require_capability('local/greet:begreeted', $context);        // 4
</code></pre>
<p>بعد الحصول على السياق — أي المنطقة المعنية من Moodle — يمكن التحقّق من الصلاحية. وتُسمّى كل وحدة وظيفية قد يملك المستخدم صلاحيتها أو لا يملكها <em>قدرة</em> (capability). ويوفّر التحقّق من قدرة تحكّمًا في الوصول أدقّ (finer-grained) من الفحوص الأساسية التي يجريها <code>require_login</code>. ولدى إضافتنا النموذجية البسيطة قدرة واحدة فقط: <code>local/greet:begreeted</code>.</p>
<p>يتمّ الفحص باستخدام الدالة <code>require_capability</code> التي تأخذ اسم القدرة والسياق. ومثل دوال <code>require_&amp;hellip;</code> الأخرى، فلن تعود هذه الدالة إن لم تكن لدى المستخدم تلك القدرة، بل ستعرض خطأً بدلًا من ذلك. وفي مواضع أخرى تُستخدَم الدالة غير القاتلة <code>has_capability</code> التي تعيد قيمة منطقية (Boolean)، مثلًا لتحديد ما إذا كان ينبغي عرض رابط إلى هذا السكربت من صفحة أخرى.</p>
<p>كيف يضبط المدير أيّ المستخدمين يملك أيّ صلاحية؟ وفيما يلي الحساب الذي تجريه <code>has_capability</code> (على الأقل من حيث المفهوم):</p>
<ol>
<li>ابدأ من السياق الحالي.</li>
<li>احصل على قائمة الأدوار التي يملكها المستخدم في هذا السياق.</li>
<li>ثم استخرج ما هي صلاحية كل دور في هذا السياق.</li>
<li>اجمع تلك الصلاحيات للحصول على جواب نهائي.</li>
</ol>
<h3 id="defining-capabilities-تعريف-القدرات"><bdi>Defining Capabilities </bdi>(تعريف القدرات)</h3>
<p>كما يبيّن المثال، تستطيع الإضافة أن تعرّف قدرات جديدة تتعلّق بالوظيفة التي تقدّمها على وجه التحديد. وداخل كل إضافة في Moodle يوجد مجلد فرعي من الشيفرة اسمه <code>db</code>، ويحتوي على جميع المعلومات اللازمة لتثبيت الإضافة أو ترقيتها. ومن تلك المعلومات ملف اسمه <code>access.php</code> يعرّف القدرات. وفيما يلي ملف <code>access.php</code> الخاص بإضافتنا، وهو موجود في <code>local/greet/db/access.php</code>:</p>
<pre><code>&lt;?php
$capabilities = array('local/greet:begreeted' =&gt; array(
    'captype' =&gt; 'read',
    'contextlevel' =&gt; CONTEXT_SYSTEM,
    'archetypes' =&gt; array('guest' =&gt; CAP_ALLOW, 'user' =&gt; CAP_ALLOW)
));
</code></pre>
<p>وهذا يعطي بعض البيانات الوصفية عن كل قدرة تُستخدَم عند بناء واجهة المستخدم الخاصة بإدارة الصلاحيات. كما أنه يعطي صلاحيات افتراضية لأنواع الأدوار الشائعة.</p>
<h3 id="roles-الأدوار"><bdi>Roles </bdi>(الأدوار)</h3>
<p>الجزء التالي من نظام صلاحيات Moodle هو الأدوار. و<em>الدور</em> (role) ليس سوى مجموعة صلاحيات مسمّاة. وحين تسجّل الدخول إلى Moodle، يكون لديك دور «المستخدم الموثَّق» (Authenticated user) في سياق النظام، وبما أنّ سياق النظام هو جذر التسلسل الهرمي، فإنّ ذلك الدور يسري في كل مكان.</p>
<p>داخل مقرر بعينه قد تكون طالبًا، وسيُطبَّق ذلك الإسناد للدور في سياق المقرر وفي كل سياقات الوحدات بداخله. غير أنّك في مقرر آخر قد يكون لك دور مختلف. فمثلًا قد يكون السيد Gradgrind معلّمًا في مقرر «Facts, Facts, Facts»، لكنّه طالب في مقرر التطوير المهني «Facts Aren't Everything». وأخيرًا، قد يُمنح المستخدم دور الإشراف (Moderator) في منتدى بعينه (سياق وحدة).</p>
<h3 id="permissions-الصلاحيات"><bdi>Permissions </bdi>(الصلاحيات)</h3>
<p>يعرّف كل دور <em>صلاحية</em> (permission) لكل قدرة. فمثلًا سيمنح دور المعلّم على الأرجح صلاحية ALLOW لـ <code>moodle/course:manage</code>، في حين لا يمنحها دور الطالب. لكنّ الطالب والمعلّم معًا يتيحان <code>mod/forum:startdiscussion</code>.</p>
<p>تُعرَّف الأدوار عادةً على المستوى العام، لكن يمكن إعادة تعريفها في كل سياق. فمثلًا يمكن جعل ويكي ما بعينه للقراءة فقط أمام الطلاب عبر تجاوز صلاحية قدرة <code>mod/wiki:edit</code> لدور الطالب في سياق تلك الويكي (سياق الوحدة) وتعيينها إلى PREVENT.</p>
<p>ثَمّة أربع صلاحيات:</p>
<ul>
<li>NOT SET/INHERIT (الافتراضية)</li>
<li>ALLOW</li>
<li>PREVENT</li>
<li>PROHIBIT</li>
</ul>
<p>في سياق بعينه، يملك كل دور إحدى هذه الصلاحيات الأربع لكل قدرة. ومن الفروق بين PROHIBIT و PREVENT أنّ PROHIBIT لا يمكن تجاوزها في السياقات الفرعية.</p>
<h3 id="permission-aggregation-تجميع-الصلاحيات"><bdi>Permission Aggregation </bdi>(تجميع الصلاحيات)</h3>
<p>أخيرًا، تُجمَّع الصلاحيات لكل الأدوار التي يملكها المستخدم في هذا السياق.</p>
<ul>
<li>إن منح أي دور صلاحية PROHIBIT لهذه القدرة، أعِد false.</li>
<li>وإلّا، إن منح أي دور صلاحية ALLOW لهذه القدرة، أعِد true.</li>
<li>وإلّا أعِد false.</li>
</ul>
<p>ومثال على استخدام PROHIBIT هو التالي: لنفترض أنّ مستخدمًا ما كان ينشر مشاركات مسيئة في عدد من المنتديات، ونريد إيقافه فورًا. يمكننا إنشاء دور مستخدم «مشاغب» (Naughty) يضيف قدرات مثل <code>mod/forum:post</code> إلى PROHIBIT. ثم نُسند هذا الدور إلى ذلك المستخدم المسيء في سياق النظام. وبهذه الطريقة نتيقّن من أنّ المستخدم لن يستطيع النشر في أي منتدى بعد الآن. (ثم نتحدّث مع الطالب، وبعد الوصول إلى نتيجة مُرضية نزيل ذلك الإسناد من الدور كي يتمكّن من استعمال النظام من جديد.)</p>
<p>إذن، يمنح نظام صلاحيات Moodle المديرين قدرًا هائلًا من المرونة. فبإمكانهم تعريف الأدوار التي يريدونها كيفما شاءوا بصلاحيات مختلفة لكل قدرة؛ وبإمكانهم تعديل تعريفات الأدوار في السياقات الفرعية؛ ثم إسناد أدوار مختلفة للمستخدمين في سياقات مختلفة.</p>
<h2 id="133-back-to-our-example-script-العودة-إلى-سكربتنا-النموذجي"><bdi>13.3. Back to Our Example Script </bdi>(العودة إلى سكربتنا النموذجي)</h2>
<p>يوضّح الجزء التالي من السكربت بضع نقاط متفرّقة:</p>
<h3 id="line-5-get-data-from-the-request-السطر-5-جلب-البيانات-من-الطلب"><bdi>Line 5: Get Data From the Request </bdi>(السطر 5: جلب البيانات من الطلب)</h3>
<pre><code>$name = optional_param('name', '', PARAM_TEXT);               // 5
</code></pre>
<p>ومن بين ما يجب على كل تطبيق ويب أداؤه جلب البيانات من الطلب (متغيّرات GET أو POST) دون أن يكون عرضة لهجمات حقن SQL (SQL injection) أو البرمجة النصّية العابرة للمواقع (cross-site scripting). ويوفّر Moodle طريقتين للقيام بذلك.</p>
<p>الطريقة البسيطة هي المعروضة هنا. فهي تجلب متغيّرًا واحدًا بناءً على اسم الوسيط (وهو <code>name</code> هنا) وقيمة افتراضية والنوع المتوقَّع. ويُستخدَم النوع المتوقَّع لتنظيف المُدخل من جميع المحارف غير المتوقّعة. وهناك أنواع عديدة مثل <code>PARAM_INT</code> و <code>PARAM_ALPHANUM</code> و <code>PARAM_EMAIL</code> وغيرها.</p>
<p>وثمّة أيضًا دالة مماثلة اسمها <code>required_param</code>، وهي مثل دوال <code>require_&amp;hellip;</code> الأخرى توقف التنفيذ وتعرض رسالة خطأ إن لم يُعثر على الوسيط المتوقَّع.</p>
<p>أما الآلية الأخرى التي يملكها Moodle لجلب البيانات من الطلب فهي مكتبة نماذج متكاملة. وهي غلاف حول مكتبة HTML QuickForm من PEAR. (وللمبرمجين غير المتخصّصين في PHP، تُعدّ PEAR ما يقابل CPAN في PHP.) بدا هذا خيارًا جيدًا عند اختياره، لكنه لم يعد قيد الصيانة اليوم. وفي وقت ما من المستقبل سيتعذّر علينا إلّا معالجة الانتقال إلى مكتبة نماذج جديدة، وهو ما ينتظره كثير منّا، إذ إنّ QuickForm يعاني عدّة مشكلات تصميمية مزعجة. لكنّها كافية في الوقت الحالي. ويمكن تعريف النماذج كمجموعة حقول من أنواع مختلفة (مثل مربع نص، أو قائمة اختيار منسدلة، أو منتقي تاريخ) مع تحقق في جانب العميل وجانب الخادم (بما في ذلك استخدام الأنواع <code>PARAM_&amp;hellip;</code> ذاتها).</p>
<h3 id="line-6-global-variables-السطر-6-المتغيرات-العامة"><bdi>Line 6: Global Variables </bdi>(السطر 6: المتغيّرات العامة)</h3>
<pre><code>if (!$name) {
    $name = fullname($USER);                                  // 6
}
</code></pre>
<p>يُظهر هذا المقطع أوّل متغيّر عام توفّره Moodle التي يوفّرها Moodle. فالمتغيّر <code>$USER</code> يتيح الوصول إلى معلومات عن المستخدم الذي يطّلع على هذا السكربت. ومن بين المتغيّرات العامة الأخرى:</p>
<ul>
<li><code>$CFG</code>: يحتفظ بإعدادات الإعداد المستخدَمة عادةً.</li>
<li><code>$DB</code>: اتصال قاعدة البيانات.</li>
<li><code>$SESSION</code>: غلاف حول جلسة PHP.</li>
<li><code>$COURSE</code>: المقرر الذي يتعلّق به الطلب الحالي.</li>
</ul>
<p>وغيرها من متغيّرات كثيرة، سنلتقي ببعضها أدناه.</p>
<p>وربما قريتَ عبارة «متغيّر عام» برعب. ولاحظ مع ذلك أنّ PHP يعالج طلبًا واحدًا في كل مرّة. لذلك فهذه المتغيّرات ليست «عالمية» إلى هذا الحدّ. وفي الواقع، يمكن رؤية متغيّرات PHP العامة بوصفها تطبيقًا لنمط سجلّ نطاق الخيط (thread-scoped registry pattern؛ انظر كتاب Martin Fowler <em>أنماط معمارية تطبيقات المؤسسات</em> [Patterns of Enterprise Application Architecture])، وهذه هي الطريقة التي يستعمل بها Moodle هذه المتغيّرات. وهي مريحة جدًّا لأنها تتيح الوصول إلى الكائنات المستخدَمة عادةً في أنحاء الشيفرة كلها، دون الحاجة إلى تمريرها إلى كل دالة وكل طريقة. وسوء استعمالها نادر.</p>
<h3 id="nothing-is-simple-لا-شيء-بسيط"><bdi>Nothing is Simple </bdi>(لا شيء بسيط)</h3>
<p>يخدم هذا السطر أيضًا لطرح نقطة عن مجال المشكلة: لا شيء أبسط أبدًا. فعرض اسم المستخدم أعقد من مجرد دمج <code>$USER-&gt;firstname</code> و <code>'~'</code> و <code>$USER-&gt;lastname</code>. وقد تنصّ المؤسسة على سياسات تحدّ من إظهار أيّ من جزأي الاسم، ولكل ثقافة أعرافها الخاصة في ترتيب عرض الأسماء. لذلك توجد عدة إعدادات (configurations) ودالة تُجمِّع الاسم الكامل وفق القواعد.</p>
<p>والتواريخ مشكلة مماثلة. فقد يقع المستخدمون المختلفون في المناطق الزمنية المختلفة. يخزّن Moodle جميع التواريخ في صورة ختمات زمنية من نوع Unix (Unix time-stamps) وهي أعداد صحيحة، لذا تعمل في جميع قواعد البيانات. ثم توجد دالة <code>userdate</code> تعرض الختم الزمني للمستخدم وفق إعدادات المنطقة الزمنية والمحلّ الملائمة.</p>
<h3 id="line-7-logging-السطر-7-التسجيل"><bdi>Line 7: Logging </bdi>(السطر 7: التسجيل)</h3>
<pre><code>add_to_log(SITEID, 'local_greet', 'begreeted',
        'local/greet/index.php?name=' . urlencode($name));    // 7
</code></pre>
<p>جميع الإجراءات الجوهرية في Moodle مسجَّلة. وتُكتب السجلّات في جدول داخل قاعدة البيانات. وهذه مقايضة. فهي تجعل التحليل المتطوّر سهلًا إلى حدٍّ كبير، بل إنّ Moodle يتضمّن تقارير معدّة استنادًا إلى هذه السجلّات. لكنّها في موقع كبير ومزدحم تمثّل مشكلة في الأداء. إذ يكبر جدول السجلّات حجمًا بشكل هائل، مما يجعل نسخ قاعدة البيانات الاحتياطي أصعب، ويجعل الاستعلامات على جدول السجلّات بطيئة. وقد ينشأ كذلك تعارض في الكتابة على جدول السجلّات. ويمكن التخفيف من هذه المشكلات بطرق متعدّدة، مثل تجميع عمليات الكتابة في دفعات (batching)، أو أرشفة السجلّات القديمة أو حذفها لإخراجها من قاعدة البيانات الرئيسة.</p>
<h2 id="134-generating-output-توليد-المخرجات"><bdi>13.4. Generating Output </bdi>(توليد المخرجات)</h2>
<p>تُعالَج المخرجات أساسًا عبر كائنين عامّين.</p>
<h3 id="line-8-the-page-global-السطر-8-المتغير-العام-page"><bdi>Line 8: The <code>$PAGE</code> Global </bdi>(السطر 8: المتغيّر العام <code>$PAGE</code>)</h3>
<pre><code>$PAGE-&gt;set_context($context);                                 // 8
</code></pre>
<p>يخزّن <code>$PAGE</code> معلومات الصفحة التي ستُخرَج. ثم تصبح هذه المعلومات متاحة بسهولة أمام الشيفرة التي تولّد HTML. ويحتاج هذا السكربت إلى تحديد السياق الحالي صراحةً. (وفي مواقف أخرى، كان يمكن أن يُضبط ذلك تلقائيًا بواسطة <code>require_login</code>.) ويجب أيضًا ضبط رابط هذه الصفحة صراحةً. وقد يبدو ذلك زائدًا عن الحاجة، لكنّ سبب اشتراطه هو أنك قد تصل إلى صفحة بعينها عبر أيّ عدد من الروابط المختلفة، في حين ينبغي أن يكون الرابط الممرَّر إلى <code>set_url</code> هو الرابط القانوني (canonical) لتلك الصفحة—أي رابطًا دائمًا جيّدًا إن شئت. كما يُضبط عنوان الصفحة، وهو ما سيظهر في عنصر <code>head</code> الخاص بـ HTML.</p>
<h3 id="line-9-moodle-url-السطر-9-رابط-moodle"><bdi>Line 9: Moodle URL </bdi>(السطر 9: رابط Moodle)</h3>
<pre><code>$PAGE-&gt;set_url(new moodle_url('/local/greet/index.php'),
        array('name' =&gt; $name));                              // 9
</code></pre>
<p>إنّما أردت فقط أن ألفت الانتباه إلى صنف المساعد الصغير اللطيف الذي يجعل التعامل مع الروابط أسهل بكثير. ولعلّك تذكّر أنّ استدعاء دالة <code>add_to_log</code> أعلاه لم يستعمل صنف المساعد هذا. والحقيقة أنّ واجهة السجلّات البرمجية لا تقبل كائنات <code>moodle_url</code>. وهذا النوع من عدم الاتّساق من العلامات النموذجية على قاعدة شيفرة عريقة مثل قاعدة Moodle.</p>
<h3 id="line-10-internationalisation-السطر-10-التعريب-internationalisation">Line 10: Internationalisation (السطر 10: التعريب (Internationalisation))</h3>
<pre><code>$PAGE-&gt;set_title(get_string('welcome', 'local_greet'));       // 10
</code></pre>
<p>يستخدم Moodle نظامه الخاص كي يسمح بترجمة الواجهة إلى أيّ لغة. وقد تكون هناك اليوم مكتبات تعريب جيدة في PHP، لكنّه في عام 2002 حين نُفِّذ الأمر أوّل مرّة لم تكن هناك مكتبة متاحة وكافية. يقوم النظام على أساس الدالة <code>get_string</code>. وتُحدَّد النصوص بمفتاح وباسم المكوّن بصيغة Frankenstyle. وكما يتبيّن في السطر 12، من الممكن استبدال قيم داخل النص. (وتُعالَج القيم المتعدّدة باستخدام مصفوفات أو كائنات PHP.)</p>
<p>تُبحث النصوص في ملفات لغات ليست سوى مصفوفات PHP عادية. وفيما يلي ملف اللغة <code>local/greet/lang/en/local_greet.php</code> الخاص بإضافتنا:</p>
<pre><code>&lt;?php
$string['greet:begreeted'] = 'Be greeted by the hello world example';
$string['welcome'] = 'Welcome';
$string['greet'] = 'Hello, {$a}!';
$string['pluginname'] = 'Hello world example';
</code></pre>
<p>ولاحظ أنّه إلى جانب النصّين المستخدَمين في سكربتنا، هناك أيضًا نصوص تُعطي اسمًا للقدرة، واسم الإضافة كما يظهر في واجهة المستخدم.</p>
<p>تُحدَّد اللغات المختلفة برمز الدولة المكوّن من حرفين (<code>en</code> هنا). وقد تستمدّ حزم اللغات من حزم لغات أخرى. فمثلًا تُعلن حزمة اللغة <code>fr_ca</code> (الفرنسية الكندية) اللغة <code>fr</code> (الفرنسية) لغةً أمًّا، فلا تكتفي بتعريف تلك النصوص التي تختلف عن الفرنسية. وبما أنّ Moodle بدأ في أستراليا، فإنّ <code>en</code> تعني الإنجليزية البريطانية، و <code>en_us</code> (الإنجليزية الأمريكية) مشتقّة منها.</p>
<p>ومرة أخرى، فإنّ واجهة <code>get_string</code> البسيطة المطوّرة الإضافات تخفي قدرًا كبيرًا من التعقيد، بما في ذلك تحديد اللغة الحالية (التي قد تعتمد على تفضيلات المستخدم الحالي، أو على إعدادات المقرر الذي يدرس فيه حاليًا)، ثم البحث في جميع حزم اللغات وحزم اللغات الأمّ عن النص المطلوب.</p>
<p>ويُدار إنتاج ملفات حزم اللغات وتنسيق جهد الترجمة في <a href="http://lang.moodle.org/">http://lang.moodle.org/</a>، وهو Moodle مع إضافة مخصّصة (<code>[local_amos](http://docs.moodle.org/22/en/AMOS)</code>). وهو يستعمل Git وقاعدة البيانات معًا كوحدة تخزينية لحفظ ملفات اللغات مع تاريخ إصدارات كامل.</p>
<h3 id="line-11-starting-output-السطر-11-بدء-إخراج-المخرجات"><bdi>Line 11: Starting Output </bdi>(السطر 11: بدء إخراج المخرجات)</h3>
<pre><code class="language-bash"><span class="hljs-built_in">echo</span> <span class="hljs-variable">$OUTPUT</span>-&gt;header();                                       // 11
</code></pre>
<p>وهذا سطر آخر يبدو بريئًا لكنه يفعل أكثر بكثير مما يبدو. والمقصد أنّه قبل إجراء أيّ مخرجات يجب تحديد السمة (skin) المنطبقة. وقد يعتمد ذلك على مزيج من سياق الصفحة وتفضيلات المستخدم. لكنّ <code>$PAGE-&gt;context</code> لم يُضبط إلّا في السطر 8، لذا لم يكن بإمكان المتغيّر العام <code>$OUTPUT</code> أن يكون قد تهيّأ في بداية السكربت. ولحلّ هذه المشكلة، يُستعمل بعض «السحر» في PHP لإنشاء كائن <code>$OUTPUT</code> المناسب بناءً على المعلومات الموجودة في <code>$PAGE</code> عند أول استدعاء لأيّ دالة مخرجات.</p>
<p>وهناك أمر آخر يستحقّ النظر هو أنّ كل صفحة في Moodle قد تحتوي على <em>كتل</em> (blocks). وهذه أجزاء إضافية قابلة للتهيئة من المحتوى تُعرض عادةً إلى يمين المحتوى الرئيس أو يساره. (وهي نوع من الإضافات.) ومرة أخرى، تعتمد المجموعة الدقيقة من الكتل المعروضة، بطريقة مرنة (يستطيع المدير التحكّم فيها)، على سياق الصفحة وبعض الجوانب الأخرى من هوية الصفحة. ومن ثمّ فإنّ جزءًا آخر من التحضير للإخراج هو استدعاء <code>$PAGE-&gt;blocks-&gt;load_blocks()</code>.</p>
<p>وبعد استخراج جميع المعلومات الضرورية، تُستدعى إضافة السمة (التي تتحكّم في المظهر العام للصفحة) لتوليد تخطيط الصفحة الكلّي، بما في ذلك الترويسة والتذييل المعياريَّين المطلوبَين. وهذه الاستدعاءة مسؤولة أيضًا عن إضافة مخرجات الكتل في الموضع المناسب داخل HTML. وفي منتصف التخطيط سيكون هناك عنصر <code>div</code> توضع فيه المحتويات الخاصة بهذه الصفحة. يُولَّد HTML لهذا التخطيط، ثم يُقسَّم إلى نصفين بعد بداية <code>div</code> المحتوى الرئيس. ويُعاد النصف الأول، ويُخزَّن الباقي ليُعاد عبر <code>$OUTPUT-&gt;footer()</code>.</p>
<h3 id="line-12-outputting-the-body-of-the-page-السطر-12-إخراج-جسم-الصفحة"><bdi>Line 12: Outputting the Body of the Page </bdi>(السطر 12: إخراج جسم الصفحة)</h3>
<pre><code class="language-bash"><span class="hljs-built_in">echo</span> <span class="hljs-variable">$OUTPUT</span>-&gt;box(get_string(<span class="hljs-string">&#x27;greet&#x27;</span>, <span class="hljs-string">&#x27;local_greet&#x27;</span>,
        format_string(<span class="hljs-variable">$name</span>)));                               // 12
</code></pre>
<p>يُخرج هذا السطر جسم الصفحة. وهو هنا يعرض مجرّد عبارة التحية داخل صندوق. والتحية بدورها نصّ معرَّب، وهذه المرّة استُبدلت قيمة في عنصر نائب. ويوفّر مُصيِّر النواة <code>$OUTPUT</code> طرائق راحة عديدة مثل <code>box</code> لوصف المخرجات المطلوبة بمصطلحات عالية المستوى إلى حدٍّ كبير. ويمكن للسمات المختلفة التحكّم في HTML الذي يُخرَج فعلًا لتشكيل الصندوق.</p>
<p>أما المحتوى الذي جاء أصلًا من المستخدم (<code>$name</code>) فيُخرَج عبر الدالة <code>format_string</code>. وهذا هو الجزء الآخر من توفير الحماية من XSS. كما أنّه يتيح استعمال مرشّحات النص (وهي نوع إضافات آخر). ومن أمثلة المرشّحات مرشّح LaTeX الذي يستبدل مُدخلات مثل <code>$$x + 1$$</code> بصورة للمعادلة. وسأذكر، دون شرح، أنّ هناك في الواقع ثلاث دوال مختلفة (<code>s</code>، و <code>format_string</code>، و <code>format_text</code>) تبعًا لنوع المحتوى المحدّد الذي يُخرَج.</p>
<h3 id="line-13-finishing-output-السطر-13-إنهاء-إخراج-المخرجات"><bdi>Line 13: Finishing Output </bdi>(السطر 13: إنهاء إخراج المخرجات)</h3>
<pre><code class="language-bash"><span class="hljs-built_in">echo</span> <span class="hljs-variable">$OUTPUT</span>-&gt;footer();                                       // 13
</code></pre>
<p>وأخيرًا، يُخرَج تذييل الصفحة. ولا يعرض هذا المثال ذلك، لكنّ Moodle يتتبّع جميع شيفرة JavaScript التي تحتاجها الصفحة، ويخرَج وسوم السكربتات الضرورية في التذييل. وهذه ممارسة جيّدة معيارية. فهي تتيح للمستخدم رؤية الصفحة دون انتظار تحميل كل شيفرة JavaScript. ويودّ المطوِّر تضمين شيفرة JavaScript باستدعاءات واجهة برمجية مثل <code>$PAGE-&gt;requires-&gt;js('/local/greet/cooleffect.js')</code>.</p>
<h3 id="should-this-script-mix-logic-and-output-هل-ينبغي-أن-يمزج-هذا-السكربت-المنطق-بالمخرجات"><bdi>Should This Script Mix Logic and Output? </bdi>(هل ينبغي أن يمزج هذا السكربت المنطق بالمخرجات؟)</h3>
<p>من الواضح أنّ وضع شيفرة الإخراج مباشرةً في <code>index.php</code>، حتى لو على مستوى عالٍ من التجريد، يحدّ من المرونة التي تملكها السمات للتحكّم في المخرجات. وهذه علامة أخرى على عُمر قاعدة شيفرة Moodle. فقد أُدخل المتغيّر العام <code>$OUTPUT</code> عام 2010 كخطوة تمهيدية في الطريق من الشيفرة القديمة، حيث كانت شيفرة الإخراج والمتحكّم موجودةً في الملف نفسه، إلى تصميم تُفصل فيه كل شيفرة العرض فصلًا تامًّا. ويشرح هذا أيضًا الطريقة القبيحة نوعًا ما التي يُولَّد بها تخطيط الصفحة كلّه ثم يُقسَّم إلى نصفين، بحيث يمكن وضع أيّ مخرجات من السكربت نفسه بين الترويسة والتذييل. وبعد فصل شيفرة العرض خارج السكربت — في ما سمّاه Moodle «مُصيِّرًا» (renderer) — يتسنّى للسمة أن تختار تجاوز شيفرة العرض لسكربت بعينه بشكل كامل (أو جزئي).</p>
<p>ويمكن لإعادة هيكلة (refactoring) صغيرة أن تُخرج كل شيفرة الإخراج من <code>index.php</code> الخاص بنا إلى مُصيِّر. وستصبح نهاية <code>index.php</code> (الأسطر 11 إلى 13) لتصبح:</p>
<pre><code class="language-bash"><span class="hljs-variable">$output</span> = <span class="hljs-variable">$PAGE</span>-&gt;get_renderer(<span class="hljs-string">&#x27;local_greet&#x27;</span>);
<span class="hljs-built_in">echo</span> <span class="hljs-variable">$output</span>-&gt;greeting_page(<span class="hljs-variable">$name</span>);
</code></pre>
<p>وسيكون هناك ملف جديد <code>local/greet/renderer.php</code>:</p>
<pre><code class="language-javascript">&lt;?php
<span class="hljs-keyword">class</span> <span class="hljs-title class_">local_greet_renderer</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">plugin_renderer_base</span> {
    public <span class="hljs-keyword">function</span> <span class="hljs-title function_">greeting_page</span>(<span class="hljs-params">$name</span>) {
        $output = <span class="hljs-string">&#x27;&#x27;</span>;
        $output .= $this-&gt;<span class="hljs-title function_">header</span>();
        $output .= $this-&gt;<span class="hljs-title function_">box</span>(<span class="hljs-title function_">get_string</span>(<span class="hljs-string">&#x27;greet&#x27;</span>, <span class="hljs-string">&#x27;local_greet&#x27;</span>, $name));
        $output .= $this-&gt;<span class="hljs-title function_">footer</span>();
        <span class="hljs-keyword">return</span> $output;
    }
}
</code></pre>
<p>وإذا رغبت السمة في تغيير هذه المخرجات تغييرًا تامًّا، لكانت تعرّف صنفًا فرعيًا من هذا المُصيِّر يتجاوز الدالة <code>greeting_page</code>. ويحدّد <code>$PAGE-&gt;get_renderer()</code> صنف المُصيِّر المناسب للتهيئة تبعًا السمة الحالية. وهكذا تُفصل شيفرة المخرجات (العرض) فصلًا تامًّا عن شيفرة المتحكّم في <code>index.php</code>، وقد أُعيدت إعادة هيكلة الإضافة من شيفرة Moodle قديمة نمطية إلى معمارية MVC نظيفة.</p>
<h2 id="135-database-abstraction-التجريد-فوق-قواعد-البيانات"><bdi>13.5. Database Abstraction </bdi>(التجريد فوق قواعد البيانات)</h2>
<p>كان سكربت «Hello world» بسيطًا إلى حدٍّ كافٍ فلم يكن بحاجة إلى الوصول إلى قاعدة البيانات، وإنّما كانت عدة استدعاءات من مكتبات Moodle المستخدمة تجري استعلامات على قاعدة البيانات. وسأصف الآن باختصار طبقة قواعد البيانات في Moodle.</p>
<p>كان Moodle يستخدم مكتبة ADOdb أساسًا لطبقة التجريد الخاصة بقاعدة البيانات، لكنّ ذلك أثار مشكلات بالنسبة إلينا، وكان للطبقة الإضافية من شيفرة المكتبة أثر ملحوظ على الأداء. لذلك، وفي Moodle 2.0، انتقلنا إلى طبقة تجريد خاصة بنا، وهي غلاف رقيق (thin wrapper) حول مكتبات PHP لقواعد البيانات المختلفة.</p>
<h3 id="the-moodledatabase-class-الصنف-moodledatabase"><bdi>The <code>moodle_database</code> Class </bdi>(الصنف <code>moodle_database</code>)</h3>
<p>قلب المكتبة هو الصنف <code>moodle_database</code>. وهو يعرّف الواجهة التي يوفّرها المتغيّر العام <code>$DB</code>، وهو ما يتيح الوصول إلى اتصال قاعدة البيانات. وقد يبدو الاستعمال النموذجي كالتالي:</p>
<pre><code>$course = $DB-&gt;get_record('course', array('id' =&gt; $courseid));
</code></pre>
<p>وهذا يُترجَم إلى لغة SQL التالية:</p>
<pre><code class="language-sql"><span class="hljs-keyword">SELECT</span> <span class="hljs-operator">*</span> <span class="hljs-keyword">FROM</span> mdl_course <span class="hljs-keyword">WHERE</span> id <span class="hljs-operator">=</span> $courseid;
</code></pre>
<p>ويُعيد البيانات بوصفها كائن PHP عاديًا ذو حقول عامة، تتيح لك الوصول إلى <code>$course-&gt;id</code> و <code>$course-&gt;fullname</code> وغيرها.</p>
<p>وتتعامل طرائق بسيطة كهذه مع الاستعلامات الأساسية والتحديثات والإدراجات البسيطة. وأحيانًا يلزم تنفيذ SQL أعقد، مثلًا لتشغيل التقارير. وفي تلك الحالة توجد طرائق لتنفيذ SQL عشوائي:</p>
<pre><code>$courseswithactivitycounts = $DB-&gt;get_records_sql(
   'SELECT c.id, ' . $DB-&gt;sql_concat('shortname', &quot;' '&quot;, 'fullname') . ' AS coursename,
        COUNT(1) AS activitycount
   FROM {course} c
   JOIN {course_modules} cm ON cm.course = c.id
   WHERE c.category = :categoryid
   GROUP BY c.id, c.shortname, c.fullname ORDER BY c.shortname, c.fullname',
   array('categoryid' =&gt; $category));
</code></pre>
<p>وفيما يلي بعض الأمور الواجب الانتباه إليها هناك:</p>
<ul>
<li>تُلفّ أسماء الجداول بين <code>{}</code> كي تستطيع المكتبة العثور عليها وإضافة بادئة أسماء الجداول في مقدّمتها.</li>
<li>تستخدم المكتبة العناصر النائبة لإدراج القيم في SQL. وفي بعض الحالات يستخدم هذا إمكانات مشغّل قاعدة البيانات الأساسي. وفي حالات أخرى يجب تهريب القيم وإدراجها في SQL باستخدام معالجة النصوص. تدعم المكتبة كلٌّ من العناصر النائبة المسمّاة (كما في الأعلى) والعناصر النائبة مجهولة الاسم، باستخدام <code>?</code> كعنصر نائب.</li>
<li>كي تعمل الاستعلامات على جميع قواعد البيانات التي ندعمها، يجب استعمال مجموعة آمنة من معايير SQL. فمثلًا يمكنك أن ترى أنّني استعملت الكلمة المفتاحية <code>AS</code> لأسماء الأعمدة المستعارة، لكن ليس لأسماء الجداول المستعارة. وقاعدتا الاستعمال هاتان ضروريتان.</li>
<li>ومع ذلك، هناك بعض المواقف التي لا تنجح فيها أيّ مجموعة من معايير SQL القياسية على جميع قواعد البيانات التي ندعمها؛ فمثلًا لكل قاعدة بيانات طريقة مختلفة في دمج النصوص. وفي هذه الحالات توجد دوال توافق (compatibility functions) لتوليد جملة SQL الصحيحة.</li>
</ul>
<h3 id="defining-the-database-structure-تعريف-بنية-قاعدة-البيانات"><bdi>Defining the Database Structure </bdi>(تعريف بنية قاعدة البيانات)</h3>
<p>مجال آخر تختلف فيه أنظمة إدارة قواعد البيانات اختلافًا كبيرًا هو صيغة SQL اللازمة لتعريف الجداول. وللتخلّص من هذه المشكلة، تعرّف كل إضافة في Moodle (وكذلك نواة Moodle) جداول قاعدة البيانات المطلوبة في ملف XML. يحلّل نظام تثبيت Moodle ملفات <code>install.xml</code> ويستخدم المعلومات التي تحتويها لإنشاء الجداول والفهارس المطلوبة. وهناك أداة مطوّر اسمها XMLDB مدمجة في Moodle تساعد في إنشاء ملفات التثبيت هذه وتحريرها.</p>
<p>وإذا كانت بنية قاعدة البيانات بحاجة إلى تغيير بين إصدارين من Moodle (أو من إضافة)، فعلى المطوِّر أن يكتب شيفرة (باستعمال كائن قاعدة بيانات إضافي يوفّر طرائق DDL) لتحديث بنية قاعدة البيانات، مع الحفاظ على جميع بيانات المستخدمين. وبذلك سيُحدِّث Moodle نفسه دائمًا من إصدار إلى الذي يليه، مما يبسّط الصيانة على المديرين.</p>
<p>وثمّة مسألة مثيرة للجدل، مصدرها أنّ Moodle بدأ باستخدام MySQL 3، وهي أنّ قاعدة بيانات Moodle لا تستعمل المفاتيح الأجنبية (foreign keys). ويتيح هذا بقاء بعض السلوكيات المعطوبة دون كشف، مع أنّ قواعد البيانات الحديثة قادرة على كشف المشكلة. والعُقدة أنّ الناس ظلّوا يشغّلون مواقع Moodle سنوات من دون مفاتيح أجنبية، لذا فثَمّة على الأرجح بيانات غير متّسقة موجودة فعلًا. وإضافة المفاتيح الآن ستكون مستحيلة من دون عملية تنظيف شديدة الصعوبة. ومع ذلك، ومنذ إضافة نظام XMLDB إلى Moodle 1.7 (عام 2006!)، تحتوي ملفات install.xml تعريفات المفاتيح الأجنبية التي ينبغي أن تكون موجودة، وما زلنا نأمل يومًا ما في إنجاز كل العمل الضروري كي نتمكّن من إنشائها أثناء عملية التثبيت.</p>
<h2 id="136-what-has-not-been-covered-ما-لم-يتناوله-هذا-الفصل"><bdi>13.6. What Has Not Been Covered </bdi>(ما لم يتناوله هذا الفصل)</h2>
<p>آمل أن أكون قد وفّرت لك نظرة عامة جيّدة على كيفية عمل Moodle. ولأنّ المساحة ضاقت، اضطررتُ إلى إغفال عدّة مواضيع مثيرة للاهتمام، منها كيف تتيح إضافات المصادقة والتسجيل والدرجات لـ Moodle أن يعمل بالتشابك مع أنظمة معلومات الطلاب، وكذلك الطريقة المثيرة للتخزين المعتمد على عنوان المحتوى (content-addressed) التي يخزّن بها Moodle الملفات المرفوعة. ويمكن العثور على تفاصيل هذه المواضيع، وغيرها من جوانب تصميم Moodle، في <a href="http://docs.moodle.org/dev/">وثائق المطوّرين</a>.</p>
<h2 id="137-lessons-learned-الدروس-المستفادة"><bdi>13.7. Lessons Learned </bdi>(الدروس المستفادة)</h2>
<p>أحد الجوانب المثيرة للاهتمام في العمل على Moodle هو أنّه نتج عن مشروع بحثي. فـ Moodle يتيح — من دون أن يفرض — <a href="http://docs.moodle.org/22/en/Pedagogy">بيداغوجيا البنّاء الاجتماعي (social constructivist pedagogy)</a>. أي أنّنا نتعلّم على أفضل وجه حين نصنع شيئًا بالفعل، وأنّنا نتعلّم من بعضنا بعضًا بوصفنا مجتمعًا. ولم يسأل سؤال دكتوراه Martin Dougiamas ما إذا كان هذا نموذجًا فعّالًا في التعليم، بل ما إذا كان نموذجًا فعّالًا في تشغيل مشروع مفتوح المصدر. أي: هل يمكننا أن ننظر إلى مشروع Moodle بوصفه محاولةً لتعلّم كيفية بناء بيئة تعلّم افتراضية (VLE) واستخدامها، ومحاولةً لتعلّم ذلك عبر بناء Moodle واستخدامه بالفعل بوصفه مجتمعًا يعلّم فيه المعلمون والمطوّرون والمديرون والطلاب بعضهم بعضًا؟ أجد أنّ هذا نموذج جيّد للتفكير في مشروع تطوير برمجيات مفتوحة المصدر. والمكان الرئيس الذي يتعلّم فيه المطوّرون والمستخدمون من بعضهم هو النقاشات في منتديات مشروع Moodle، وفي قاعدة بيانات الأخطاء (bug database).</p>
<p>وربما كانت أهم نتيجة لهذا النهج التعليمي هي ألّا تخاف من البدء بتنفيذ أبسط حلّ ممكن أوّلًا. فمثلًا، كانت الإصدارات المبكّرة من Moodle لا تملك سوى بضعة أدوار مكتوبة بشكل صريح (hard-coded) مثل المعلّم والطالب والمدير. وهذا يكفي لسنوات عديدة، لكنّ حدودها اضطررنا في النهاية إلى معالجتها. وحين جاء وقت تصميم نظام الأدوار لـ Moodle 1.7، كانت في المجتمع خبرة وفيرة في كيفية استعمال الناس لـ Moodle، وكانت هناك كثير من طلبات الميزات الصغيرة التي أظهرت ما يحتاج الناس إلى ضبطه باستعمال نظام تحكّم في الوصول أكثر مرونة. وقد ساعد كلّ هذا في جعل نظام الأدوار أبسط ما يمكن، ومعقّدًا بقدر ما هو ضروري. (وفي الحقيقة، انتهى الإصدار الأول من نظام الأدوار إلى أن يكون معقّدًا أكثر بقليل من اللازم، ثم بُسّط قليلًا لاحقًا في Moodle 2.0.)</p>
<p>وإن أخذتَ بأنّ البرمجة تمرينٌ على حلّ المشكلات، فقد تظنّ أنّ Moodle أخطأ في التصميم أوّلًا ثم اضطرّ إلى إضاعة وقت في تصحيحه لاحقًا. وأقترح أنّ هذه نظرة غير مفيدة عند محاولة حلّ مشكلات واقعية معقّدة. فحين بدأ Moodle، لم يكن أحد يعرف ما يكفي لتصميم نظام الأدوار الذي لدينا اليوم. وإن أخذتَ زاوية التعلّم، فإنّ المراحل المختلفة التي مرّ بها Moodle للوصول إلى التصميم الحالي كانت ضرورية وحتمية.</p>
<p>ولكي تنجح هذه النظرة، يجب أن يكون من الممكن تغيير أيّ جانب تقريبًا من معمارية نظام ما بمجرد أن تتعلّم أكثر. وأظنّ أنّ Moodle يُظهر أنّ ذلك ممكن. فمثلًا، وجدنا طريقة لإعادة هيكلة الشيفرة تدريجيًا من سكربتات قديمة إلى معمارية MVC أنظف. ويتطلب ذلك جهدًا، لكنّ يبدو أنّه عند الضرورة يمكن للعشاريع مفتوحة المصدر أن تجد الموارد اللازمة لتنفيذ هذه التغييرات. ومن وجهة نظر المستخدم، يتطوّر النظام تدريجيًا مع كل إصدار رئيسي.</p>
`,i={book:e,chapter:o,chapterTitle:n,slug:t,title:d,headings:s,html:a};export{e as book,o as chapter,n as chapterTitle,i as default,s as headings,a as html,t as slug,d as title};
