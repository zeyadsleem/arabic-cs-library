const e="aosabook",t="v1-intro1",n="مقدّمة",o="index",a="مقدّمة",r=[{depth:2,id:"contributors-المساهمون",text:"Contributors (المساهمون)"},{depth:2,id:"acknowledgments-شكر-وتقدير",text:"Acknowledgments (شكر وتقدير)"},{depth:2,id:"dedication-الإهداء",text:"Dedication (الإهداء)"}],i=`<p>معمارية تطبيقات المصادر المفتوحة (المجلد الأول)مقدمة</p>
<h1><bdi>The Architecture of Open Source Applications (Volume 1) Introduction </bdi>(معمارية تطبيقات المصادر المفتوحة، المجلد الأول: مقدمة)</h1>
<p>Amy Brown وGreg Wilson</p>
<p>إذا استمتعت بهذه الكتب، فقد يعجبك أيضًا <a href="https://third-bit.com/sdxpy/">التصميم البرمجي بالأمثلة في بايثون (Software Design by Example in Python)</a> و<a href="https://third-bit.com/sdxjs/">التصميم البرمجي بالأمثلة في جافاسكربت (Software Design by Example in JavaScript)</a>.</p>
<p>النجارة حرفةٌ دقيقة، وقد يستغرق الناس حياتهم بأكملها في تعلّم كيفية إتقانها. غير أن النجارة ليست عمارةً (architecture): فإذا ابتعدنا قليلًا عن ألواح الزوايا ووصلات القطع المائلة (miter joints)، تبيّن أن المباني بوصفها كيانًا كاملًا لا بدّ من تصميمها، وأن ذلك فنٌّ مثلما هو حرفة وعلم.</p>
<p>البرمجة بدورها حرفةٌ دقيقة، وقد يستغرق الناس حياتهم بأكملها في تعلّم كيفية إتقانها. غير أن البرمجة ليست <strong>software architecture (معمارية البرمجيات)</strong>. فكثير من المبرمجين يقضون سنوات في التفكير في مسائل التصميم الكبرى (أو المصارعة معها): هل ينبغي أن يكون هذا التطبيق قابلًا للتوسعة؟ وإن كان كذلك، فهل يتحقق ذلك بتوفير واجهة سكربت، أم عبر <strong>plugin mechanism (آلية إضافات)</strong> من نوع ما، أم بطريقة مختلفة تمامًا؟ وما الذي ينبغي أن ينفّذه الـ <strong>client (العميل)</strong>، وما الذي ينبغي تركه لـ <strong>server (الخادم)</strong>؟ وهل «client-server» أصلًا طريقة مفيدة للتفكير في هذا التطبيق؟ هذه ليست أسئلة برمجية، تمامًا كما أن تحديد موضع الدرج ليس سؤالًا من أسئلة النجارة.</p>
<p>تتشارك عمارة المباني مع الـ software architecture في الكثير، غير أن بينهما فرقًا حاسمًا واحدًا. فبينما يدرس المهندسون المعماريون آلاف المباني في تكوينهم وطوال حياتهم المهنية، لا يعرف معظم مطوّري البرمجيات عن قرب إلا حفنة من البرامج الكبيرة. وغالبًا ما تكون تلك برامج كتبوها هم أنفسهم. فهم لا يطّلعون أبدًا على البرامج العظيمة في تاريخ الحوسبة، ولا يقرأون نقدًا لتصاميم تلك البرامج ألّفه ممارسون ذوو خبرة. والنتيجة أنهم يكرّرون أخطاء بعضهم بعضًا بدلًا من أن يبني بعضهم على نجاحات بعضهم.</p>
<p>هذا الكتاب هو محاولةنا لتغيير ذلك. يصف كل فصل معمارية تطبيق <strong>open source (open source)</strong>: كيف تُبنى بنيته، وكيف تتفاعل أجزاؤه، ولماذا بُني على هذا النحو، وما هي الدروس المستفادة التي يمكن تطبيقها على مسائل تصميم كبرى أخرى. وقد كتب هذه الأوصاف من يعرفون البرمجيات أكثر من غيرهم، ومن أمضوا سنوات أو عقودًا في تصميم التطبيقات المعقّدة وإعادة تصميمها. أما التطبيقات نفسها فتتراوح في حجمها من برامج رسم بسيطة وجداول بيانات عبر الويب إلى <strong>compiler toolkits (حزم أدوات المترجمين)</strong> وحزم تصوّر بصري بملايين الأسطر. بعضها لا يتجاوز عمره بضع سنوات، بينما يقترب آخر من الذكرى الثلاثين. وما يشتركون فيه هو أن أصحابها قد فكّروا طويلًا وجادّة في تصاميمها، وأنهم مستعدون لمشاركتك تلك الأفكار. نأمل أن تستمتع بما كتبوه.</p>
<h2 id="contributors-المساهمون"><bdi>Contributors </bdi>(المساهمون)</h2>
<p><em>Eric P. Allman (Sendmail)</em>: Eric Allman هو المؤلف الأصلي لـ sendmail وsyslog وtrek، وهو المؤسس المشارك لشركة Sendmail, Inc. وقد كان يكتب البرمجيات open source منذ أن كان لهذا المصطلح اسم، وقبل أن يصبح «حركة» (movement) بكثير. وهو عضو في لجنة المراجعة التحريرية (Editorial Review Board) لمجلة <em>ACM Queue</em>، وفي مجلس أمناء Cal Performances. وموقعه الشخصي على الويب هو <a href="http://www.neophilic.com/~eric">http://www.neophilic.com/~eric</a>.</p>
<p><em>Keith Bostic (Berkeley DB)</em>: كان Keith عضوًا في مجموعة أبحاث أنظمة الحاسوب (Computer Systems Research Group) بجامعة كاليفورنيا في بيركلي، حيث كان المعماري لإصدار 2.10BSD والمطوّر الرئيسي لإصدار 4.4BSD والإصدارات المرتبطة به. وقد نال جائزة USENIX التقديرية مدى الحياة (Lifetime Achievement Award) («اللهب» (The Flame))، التي تكرّم الإساءات الاستثنائية في مجتمع Unix، كما نال جائزة الإنجاز المتميّز (Distinguished Achievement Award) من جامعة كاليفورنيا في بيركلي مقابل جعل إصدار 4BSD open source. وكان Keith المعماري وأحد المطوّرين الأصليين لـ Berkeley DB، وهو نظام قواعد بيانات <strong>embedded (مضمَّن)</strong> open source.</p>
<p><em>Amy Brown (تحرير)</em>: حصلت Amy على درجة بكالوريوس في الرياضيات من جامعة ووترلو، وعملت في صناعة البرمجيات عشر سنوات. وهي الآن تكتب الكتب وتحرّرها، أحيانًا عن البرمجيات. وتقيم في تورونتو، ولها طفلان وقطّ في غاية القِدَم.</p>
<p><em>C. Titus Brown (Continuous Integration)</em>: عمل Titus في النمذجة التطورية (evolutionary modeling)، وعلم الأرصاد الفيزيائي (physical meteorology)، وعلم الأحياء التنموي (developmental biology)، وعلم الجينوم (genomics)، والمعلوماتية الحيوية (bioinformatics). وهو الآن أستاذ مساعد في جامعة ميشيغان ستيت، حيث وسّع اهتماماته لتشمل مجالات جديدة عدة، منها <strong>reproducibility (قابلية إعادة الإنتاج)</strong> و<strong>maintainability (قابلية الصيانة)</strong> للبرمجيات العلمية. وهو أيضًا عضو في مؤسسة Python، ويدوّن على مدونته في <a href="http://ivory.idyll.org">http://ivory.idyll.org</a>.</p>
<p><em>Roy Bryant (Snowflock)</em>: على مدى عشرين عامًا في العمل كمعماري برمجيات ومسؤول تنفيذي للتقنية (CTO)، صمّم Roy أنظمة من بينها Electronics Workbench (والمعروف اليوم بـ Multisim من National Instruments) وخط أنابيب بيانات Linkwalker (Linkwalker Data Pipeline)، الذي فاز بجائزة Microsoft العالمية «Winning Customer Award» في الحوسبة عالية الأداء عام 2006. وبعد أن باع شركته الناشئة الأخيرة، عاد إلى جامعة تورونتو لإكمال الدراسات العليا في علوم الحاسوب، مع تركيز بحثي على <strong>virtualization (المحاكاة الافتراضية)</strong> و<strong>cloud computing (الحوسبة السحابية)</strong>. وفي الأحدث، نشر امتداداته المسمّاة Kaleidoscope لـ Snowflock في مؤتمر Eurosys التابع لـ ACM عام 2011. وموقعه الشخصي على الويب هو <a href="http://www.roybryant.net/">http://www.roybryant.net/</a>.</p>
<p><em>Russell Bryant (Asterisk)</em>: Russell هو مدير الهندسة لفريق البرمجيات open source في شركة Digium, Inc. وقد كان عضوًا أساسيًا في فريق تطوير Asterisk منذ خريف عام 2004. ومنذ ذلك الحين أسهم في تقريب جميع مجالات تطوير Asterisk، بدءًا من إدارة المشروع ووصولًا إلى التصميم المعماري الأساسي وتنفيذه. وهو يدوّن على مدونته في <a href="http://www.russellbryant.net">http://www.russellbryant.net</a>.</p>
<p><em>Rosangela Canino-Koning (Continuous Integration)</em>: بعد ثلاثة عشر عامًا من الكدح في ميادين صناعة البرمجيات، عادت Rosangela إلى الجامعة لنيل درجة الدكتوراه في علوم الحاسوب وعلم الأحياء التطوري من جامعة ميشيغان ستيت. وفي وقتها الفارغ الوفير، تحب القراءة والمشي في الطبيعة والسفر، وإجراء تعديلات على البرمجيات open source في المعلوماتية الحيوية. وهي تدوّن على مدونتها في <a href="http://www.voidptr.net">http://www.voidptr.net</a>.</p>
<p><em>Francesco Cesarini (Riak)</em>: يستخدم Francesco Cesarini لغة Erlang يوميًا منذ عام 1995، بعد أن عمل في مشاريع متكاملة (turnkey) مختلفة في Ericsson، منها إصدار OTP R1. وهو مؤسس شركة Erlang Solutions ومؤلف مشارك لكتاب <em>Erlang Programming</em> الصادر عن O'Reilly. وهو يعمل حاليًا مديرًا تقنيًا في Erlang Solutions، لكنه لا يزال يجد وقتًا للتدريس للمتدرّسين من طلبة الدراسات العليا وطلبة البكالوريوس على السواء في جامعة أكسفورد بالمملكة المتحدة وجامعة IT في غوتنبرغ بالسمويد.</p>
<p><em>Robert Chansler (HDFS)</em>: Robert مدير أول لتطوير البرمجيات في Yahoo!. وبعد دراساته العليا في <strong>distributed systems (الأنظمة الموزعة)</strong> بجامعة كارنيغي-ميلون، عمل على <strong>compilers (المترجمين)</strong> (Tartan Labs)، وأنظمة الطباعة والتصوير (Adobe Systems)، والتجارة الإلكترونية (Adobe Systems, Impresse)، وإدارة شبكات مناطق التخزين (SAN) (SanNavigator, McDATA). وعندما عاد إلى distributed systems وHDFS، وجد Rob مشكلات مألوفة كثيرة، لكن كل الأرقام كانت قد نالت صفرين أو ثلاثة أصفار إضافية.</p>
<p><em>James Crook (Audacity)</em>: James مطوّر برمجيات متعاقد مقيم في دبلن، أيرلندا. وهو يعمل حاليًا على أدوات لتصميم الإلكترونيات، وإن كان في حياة سابقة له قد طوّر برمجيات للمعلوماتية الحيوية. ولديه خطط جريئة كثيرة لـ Audacity، وهو يأمل أن يرى بعضُها على الأقل النور.</p>
<p><em>Chris Davis (Graphite)</em>: Chris مستشار برمجيات ومهندس في Google، وقد صمّم وبنى أدوات قابلة للتوسّع للمراقبة والأتمتة على مدى أكثر من 12 عامًا. كتب Chris الشيفرة الأصلية لـ Graphite عام 2006، وقد قاد المشروع open source منذ ذلك الحين. وحين لا يكون يكتب الشيفرة، يستمتع بالطبخ وصناعة الموسيقى وإجراء البحوث. وتشمل اهتماماته البحثية نمذجة المعرفة (knowledge modeling)، ونظرية المجموعات (group theory)، ونظرية المعلومات (information theory)، ونظرية الفوضى (chaos theory)، والأنظمة المعقّدة (complex systems).</p>
<p><em>Juliana Freire (VisTrails)</em>: Juliana أستاذة مشاركة في علوم الحاسوب بجامعة يوتا. وقبل ذلك كانت عضوًا في الطاقم الفني بقسم أبحاث أنظمة قواعد البيانات في مختبرات بِل (Lucent Technologies)، وأستاذة مساعدة في OGI/OHSU. وتشمل اهتماماتها البحثية <strong>provenance (تتبُّع المصدر)</strong>، وإدارة البيانات العلمية، وتكامل المعلومات، واستخراج البيانات من الويب (Web mining). وهي حاصلة على منحة NSF CAREER ومنحة IBM Faculty. وقد موّل أبحاثها كلٌّ من مؤسسة العلوم الوطنية (National Science Foundation)، ووزارة الطاقة، والمعاهد الوطنية للصحة (National Institutes of Health)، وIBM، وMicrosoft، وYahoo!</p>
<p><em>Berk Geveci (VTK)</em>: Berk مدير الحوسبة العلمية في شركة Kitware. وهو مسؤول عن قيادة جهد تطوير ParaView، وهو تطبيق تصوّر بصري حائز على جوائز مبني على VTK. وتشمل اهتماماته البحثية الحوسبة المتوازية واسعة النطاق، والديناميكا الحسابية (computational dynamics)، والعناصر المنتهية (finite elements)، وخوارزميات التصوّر البصري.</p>
<p><em>Andy Gross (Riak)</em>: Andy Gross هو المعماري الرئيسي (Principal Architect) في Basho Technologies، حيث يدير تصميم وتطوير أنظمة تخزين البيانات open source والمؤسسية الخاصة بـ Basho. وانضم Andy إلى Basho في ديسمبر 2007 ومعه عشر سنوات من الخبرة في هندسة البرمجيات وdistributed systems. وقبل Basho، شغل Andy مناصب عليا في هندسة distributed systems لدى Mochi Media وApple, Inc. وAkamai Technologies.</p>
<p><em>Bill Hoffman (CMake)</em>: Bill هو المسؤول التنفيذي للتقنية (CTO) والمؤسس المشارك لشركة Kitware, Inc. وهو مطوّر رئيسي في مشروع CMake، وقد عمل مع الأنظمة الكبيرة المبنية بـ C++ لأكثر من 20 عامًا.</p>
<p><em>Cay Horstmann (Violet)</em>: Cay أستاذ علوم الحاسوب في جامعة سان خوسيه الحكومية، لكنه كلما حلّ الوقت أخذ إجازة من العمل لينضم إلى الصناعة أو ليُدرّس في بلد أجنبي. وهو مؤلف العديد من الكتب عن لغات البرمجة والتصميم البرمجي، والمؤلف الأصلي لبرنامجَي Violet وGridWorld مفتوحي المصدر.</p>
<p><em>Emil Ivov (Jitsi)</em>: Emil هو مؤسس مشروع Jitsi وقائده (سابقًا SIP Communicator). وهو أيضًا مشارك في مبادرات أخرى مثل مشروعَي ice4j.org وJAIN SIP. وحصل Emil على درجة الدكتوراه من جامعة ستراسبورغ في مطلع عام 2008، وقد ركّز منذ ذلك الحين بصفة أساسية على الأنشطة المرتبطة بـ Jitsi.</p>
<p><em>David Koop (VisTrails)</em>: David مرشّح لنيل درجة الدكتوراه في علوم الحاسوب بجامعة يوتا (ومن المتوقّع أن يتخرّج في صيف عام 2011). وتشمل اهتماماته البحثية التصوّر البصري، و<strong>provenance (تتبُّع المصدر)</strong>، وإدارة البيانات العلمية. وهو مطوّر رئيسي في نظام VisTrails، ومعماري برمجيات أول في شركة VisTrails, Inc.</p>
<p><em>Hairong Kuang (HDFS)</em> مساهمة و<strong>committer (مندوبة)</strong> قديمة في مشروع Hadoop، وقد عملت عليه بشغف، وهي حاليًا في Facebook وسابقًا في Yahoo!. وقبل عملها في الصناعة، كانت أستاذة مساعدة في جامعة كاليفورنيا للعلوم والتكنولوجيا في بومونا (California State Polytechnic University, Pomona). ونالت درجة الدكتوراه في علوم الحاسوب من جامعة كاليفورنيا في إرفاين (University of California at Irvine). وتشمل اهتماماتها cloud computing، و<strong>mobile agents (الوكلاء المتنقلين)</strong>، والحوسبة المتوازية، وdistributed systems.</p>
<p><em>H. Andrés Lagar-Cavilla (Snowflock)</em>: Andrés باحث في أنظمة البرمجيات، يُجري أعمالًا تجريبية في الـ virtualization، وأنظمة التشغيل، والأمن، والحوسبة التكتلية (cluster computing)، والحوسبة المتنقلة. وقد نال درجة البكالوريوس من الأرجنتين، ودرجتي الماجستير والدكتوراه في علوم الحاسوب من جامعة تورونتو، ويمكن العثور عليه على الإنترنت في <a href="http://lagarcavilla.org">http://lagarcavilla.org</a>.</p>
<p><em>Chris Lattner (LLVM)</em>: Chris مطوّر برمجيات تتنوع اهتماماته وخبراته، ولا سيما في مجالات أدوات المترجمين (compiler tool chains)، وأنظمة التشغيل، والرسوميات، وتحويل الصور (image rendering). وهو المصمم والمعماري القائد لمشروع LLVM open source. ولمزيد من المعلومات عن Chris ومشاريعه، انظر <a href="http://nondot.org/~sabre/">http://nondot.org/~sabre/</a>.</p>
<p><em>Alan Laudicina (Thousand Parsec)</em>: Alan طالب ماجستير في علوم الحاسوب بجامعة وين ستيت، حيث يدرس الحوسبة الموزعة. وفي وقته الفارغ يكتب الشيفرة ويتعلم لغات البرمجة ويلعب البوكر. ويمكنك معرفة المزيد عنه في <a href="http://alanp.ca/">http://alanp.ca/</a>.</p>
<p><em>Danielle Madeley (Telepathy)</em>: Danielle مهندسة برمجيات أسترالية تعمل على Telepathy وعلى «سحر» آخر لصالح شركة Collabora Ltd. وهي حاصلة على درجتي بكالوريوس في الهندسة الإلكترونية وفي علوم الحاسوب. ولديها أيضًا مجموعة واسعة من بطاريق القماش المحشو. وهي تدوّن على مدونتها في <a href="http://blogs.gnome.org/danni/">http://blogs.gnome.org/danni/</a>.</p>
<p><em>Adam Marcus (NoSQL)</em>: Adam طالب دكتوراه يركّز على تقاطع أنظمة قواعد البيانات مع الحوسبة الاجتماعية في مختبر علوم الحاسوب والذكاء الاصطناعي في MIT. ويربط عمله الحديث بين أنظمة قواعد البيانات التقليدية وبين <strong>social streams (التدفقات الاجتماعية)</strong> مثل Twitter، وبين منصات <strong>human computation (الحوسبة البشرية)</strong> مثل Mechanical Turk. يحب أن يبني أنظمة open source قابلة للاستخدام انطلاقًا من نماذجه الأولية البحثية، ويفضّل تتبّع أنظمة التخزين open source على التنزهات الطويلة على الشاطئ. وهو يدوّن على مدونته في <a href="http://blog.marcua.net">http://blog.marcua.net</a>.</p>
<p><em>Kenneth Martin (CMake)</em>: Ken يشغل حاليًا منصبَي رئيس مجلس الإدارة والمدير المالي (CFO) في شركة Kitware, Inc.، وهي شركة بحث وتطوير مقرّها الولايات المتحدة. وقد شارك في تأسيس Kitware عام 1998، وساعد منذ ذلك الحين على نمو الشركة حتى موقعها الحالي كإحدى شركات البحث والتطوير الرائدة التي تضمّ عملاء في قطاعات حكومية وتجارية عديدة.</p>
<p><em>Aaron Mavrinac (Thousand Parsec)</em>: Aaron مرشّح لنيل درجة الدكتوراه في الهندسة الكهربائية وهندسة الحاسوب بجامعة ويندسور، حيث يبحث في شبكات الكاميرات، والرؤية الحاسوبية، والروبوتات. وحين يتوفّر له وقت فراغ، يقضي بعضه في العمل على Thousand Parsec وبرمجيات أخرى حرة، وكتابة الشيفرة بـ Python وC، وفعل أمور كثيرة أخرى أكثر مما ينبغي، فلا يتقن أيًّا منها. وموقعه على الويب هو <a href="http://www.mavrinac.com">http://www.mavrinac.com</a>.</p>
<p><em>Kim Moir (Eclipse)</em>: تعمل Kim في مختبر IBM Rational Software في أوتاوا بوصفها قائدة هندسة الإصدار (Release Engineering) لمشروعَي Eclipse وRuntime Equinox، وهي أيضًا عضو في مجلس معمارية Eclipse. وتتمحور اهتماماتها حول <strong>build optimization (تحسين البناء)</strong>، وEquinox، وبناء البرمجيات <strong>component-based (المعتمدة على المكوّنات)</strong>. وخارج نطاق العمل يمكن العثور عليها وهي تجري مع رفاقها العدّائين استعدادًا لسباق الطريق القادم. وهي تدوّن على مدونتها في <a href="http://relengofthenerds.blogspot.com/">http://relengofthenerds.blogspot.com/</a>.</p>
<p><em>Dirkjan Ochtman (Mercurial)</em>: تخرّج Dirkjan بدرجة ماجستير في علوم الحاسوب عام 2010، وقد عمل في شركة ناشئة في القطاع المالي لثلاث سنوات. وحين لا يكون مشغولًا بإضاعة وقته، يبرمج على Mercurial وPython وGentoo Linux وعلى مكتبة CouchDB مكتوبة بـ Python. ويعيش في مدينة أمستردام الجميلة. وموقعه الشخصي على الويب هو <a href="http://dirkjan.ochtman.nl/">http://dirkjan.ochtman.nl/</a>.</p>
<p><em>Sanjay Radia (HDFS)</em>: Sanjay هو معماري مشروع Hadoop في Yahoo!، وهو أيضًا <strong>committer (مندوب)</strong> لمشروع Hadoop وعضو في لجنة إدارة المشروع (Project Management Committee) لدى مؤسسة Apache. وقبل ذلك شغل مناصب هندسية عليا في Cassatt وSun Microsystems وINRIA، حيث طوّر برمجيات لـ distributed systems وبنى تحتية <strong>grid/utility computing (الحوسبة الشبكية والخدمية)</strong>. ونال Sanjay درجة الدكتوراه في علوم الحاسوب من جامعة ووترلو في كندا.</p>
<p><em>Chet Ramey (Bash)</em>: شارك Chet في bash لأكثر من عشرين عامًا، وأهمها السبعة عشر الماضية بوصفه المطوّر الرئيسي. وهو موظف قديم في جامعة كيس ويسترن ريزرف في كليفلاند بولاية أوهايو، حيث نال درجتي البكالوريوس والماجستير. ويعيش بالقرب من كليفلاند مع عائلته وحيواناته الأليفة، ويمكن العثور عليه على الإنترنت في <a href="http://tiswww.cwru.edu/~chet">http://tiswww.cwru.edu/~chet</a>.</p>
<p><em>Emanuele Santos (VisTrails)</em>: Emanuele باحثة في جامعة يوتا. وتشمل اهتماماتها البحثية إدارة البيانات العلمية، والتصوّر البصري، و<strong>provenance (تتبُّع المصدر)</strong>. وقد نالت درجة الدكتوراه في الحوسبة من جامعة يوتا عام 2010. وهي أيضًا مطوّرة رئيسية في نظام VisTrails.</p>
<p><em>Carlos Scheidegger (VisTrails)</em>: Carlos حاصل على درجة الدكتوراه في الحوسبة من جامعة يوتا، وهو الآن باحث في AT&amp;T Labs–Research. وقد فاز Carlos بجوائز أفضل ورقة في مؤتمر IEEE Visualization عام 2007، وفي Shape Modeling International عام 2008. وتشمل اهتماماته البحثية تصوّر البيانات وتحليلها، ومعالجة الهندسة، والرسوميات الحاسوبية.</p>
<p><em>Will Schroeder (VTK)</em>: Will رئيس شركة Kitware, Inc. ومؤسسها المشارك. وقد تلقّى تكوينه كعالِم حاسوبي (computational scientist)، وكان أحد المطوّرين الرئيسيين لـ VTK. وهو يستمتع بكتابة شيفرة جميلة، ولا سيما حين تتعلّق بالهندسة الحاسوبية أو بالرسوميات.</p>
<p><em>Margo Seltzer (Berkeley DB)</em>: Margo أستاذة علوم الحاسوب المعنونة باسم Herchel Smith في كلية الهندسة والعلوم التطبيقية بجامعة هارفارد، وهي أيضًا معمارية في شركة Oracle Corporation. وكانت إحدى المصممات الرئيسيات لـ Berkeley DB، ومؤسِّسة مشاركة لشركة Sleepycat Software. وتتمحور اهتماماتها البحثية حول أنظمة الملفات، وأنظمة قواعد البيانات، و<strong>transactional systems (الأنظمة المعاملاتية)</strong>، واستخراج البيانات الطبية. ونشاطها المهني موثّق على الإنترنت في <a href="http://www.eecs.harvard.edu/~margo">http://www.eecs.harvard.edu/~margo</a>، وهي تدوّن على مدونتها في <a href="http://mis-misinformation.blogspot.com/">http://mis-misinformation.blogspot.com/</a>.</p>
<p><em>Justin Sheehy (Riak)</em>: Justin هو المسؤول التنفيذي للتقنية (CTO) في Basho Technologies، الشركة التي تقف خلف إنشاء Webmachine وRiak. وقبل انضمامه إلى Basho مباشرة، كان عالمًا رئيسيًا (principal scientist) في شركة MITRE، ومعماريًا أولًا للبنية التحتية للنظم في Akamai. وفي كلتا الشركتين ركّز على جوانب متعددة من <strong>robust distributed systems (الأنظمة الموزعة المتينة)</strong>، منها خوارزميات الجدولة، والنماذج الرسمية المعتمدة على اللغات، و<strong>resilience (القدرة على التعافي)</strong>.</p>
<p><em>Richard Shimooka (Battle for Wesnoth)</em>: Richard باحث مشارك في برنامج دراسات إدارة الدفاع (Defence Management Studies) بجامعة كوينز في كينغستون بولاية أونتاريو. وهو أيضًا نائب المدير (Deputy Administrator) وأمين السر (Secretary) لمشروع Battle for Wesnoth. وقد كتب Richard عدة أعمال تتناول الثقافات التنظيمية للمجموعات الاجتماعية، بدءًا من الحكومات ووصولًا إلى المشاريع open source.</p>
<p><em>Konstantin V. Shvachko (HDFS)</em>، مطوّر قديم في HDFS، هو معماري Hadoop رئيسي في eBay. ويتخصّص Konstantin في بنى البيانات والخوارزميات الكفؤة لأنظمة التخزين الموزعة واسعة النطاق. وقد اكتشف نوعًا جديدًا من الأشجار المتوازنة، S-Trees، للفهرسة المثلى للبيانات غير المهيكلة، وكان المطوّر الرئيسي لنظام ملفات لينكس قائم على S-tree، هو treeFS، وهو نموذج أوّلي لـ reiserFS. ونال Konstantin درجة الدكتوراه في علوم الحاسوب من جامعة دولة موسكو في روسيا. وهو أيضًا عضو في لجنة إدارة المشروع (Project Management Committee) لمشروع Apache Hadoop.</p>
<p><em>Claudio Silva (VisTrails)</em>: Claudio أستاذ كامل (full professor) في علوم الحاسوب بجامعة يوتا. وتتمحور اهتماماته البحثية حول التصوّر البصري، والحوسبة الهندسية، والرسوميات الحاسوبية، وإدارة البيانات العلمية. ونال درجة الدكتوراه في علوم الحاسوب من جامعة ولاية نيويورك في ستوني بروك عام 1996. وفي أواخر عام 2011 سينضم إلى معهد التقنية (Polytechnic Institute) التابع لجامعة نيويورك بوصفه أستاذًا كاملًا في علوم وهندسة الحاسوب.</p>
<p><em>Suresh Srinivas (HDFS)</em>: يعمل Suresh على HDFS بوصفه معماري برمجيات في Yahoo!. وهو مندوب (committer) لمشروع Hadoop وعضو في لجنة إدارة المشروع (PMC) لدى مؤسسة Apache. وقبل انضمامه إلى Yahoo!، عمل في Sylantro Systems حيث طوّر بنية تحتية قابلة للتوسّع لخدمات الاتصال المُستضافة. ونال Suresh درجة بكالوريوس في الهندسة والاتصالات من المعهد الوطني للتقنية في كارناتاكا (National Institute of Technology Karnataka)، الهند.</p>
<p><em>Simon Stewart (Selenium)</em>: يعيش Simon في لندن ويعمل مهندس برمجيات للاختبار (Software Engineer in Test) في Google. وهو مساهم أساسي في مشروع Selenium، ومنشئ WebDriver، ومتحمس لمصادر المصدر المفتوحة. ويحرص Simon على البيرة وعلى كتابة برمجيات أفضل، أحيانًا في الوقت نفسه. وصفحته الشخصية على الإنترنت هي <a href="http://www.pubbitch.org/">http://www.pubbitch.org/</a>.</p>
<p><em>Audrey Tang (SocialCalc)</em>: Audrey مبرمجة ومترجمة تعلّمت مهنتها ذاتيًا، وهي مقيمة في تايوان. تعمل حاليًا في Socialtext، حيث لقب وظيفتها هو «Untitled Page»، كما تعمل لدى Apple كمتعاقدة في التعريب وهندسة الإصدار. وقد صمّمت وقادت مشروع Pugs، وهو أول تطبيق عامل للغة Perl 6؛ كما خدمت في لجان تصميم اللغات لـ Haskell وPerl 5 وPerl 6، وأسهمت إسامات عديدة في CPAN وHackage. وهي تدوّن على مدونتها في <a href="http://pugs.blogs.com/audreyt/">http://pugs.blogs.com/audreyt/</a>.</p>
<p><em>Huy T. Vo (VisTrails)</em>: ينوي Huy نيل درجة الدكتوراه من جامعة يوتا في مايو 2011. وتشمل اهتماماته البحثية التصوّر البصري، و<strong>dataflow architecture (معمارية تدفّق البيانات)</strong>، وإدارة البيانات العلمية. وهو مطوّر أول في شركة VisTrails, Inc. كما يشغل منصب أستاذ مساعد للبحث في معهد التقنية التابع لجامعة نيويورك.</p>
<p><em>David White (Battle for Wesnoth)</em>: David هو مؤسس المشروع والمطوّر الرئيسي لـ Battle for Wesnoth. وقد شارك David في عدة مشاريع ألعاب فيديو open source، منها Frogatto التي شارك في تأسيسها أيضًا. وDavid مهندس أداء (performance engineer) في شركة Sabre Holdings، وهي من الرواد في تقنيات السفر.</p>
<p><em>Greg Wilson (تحرير)</em>: عمل Greg على مدى الخمسة والعشرين سنة الماضية في الحوسبة العلمية عالية الأداء، وتصوّر البيانات، وأمن الحاسوب، وهو مؤلف أو محرّر لعدة كتب في الحوسبة (منها <em>Beautiful Code</em> الحائز على جائزة Jolt عام 2008) وكتابَين للأطفال. ونال Greg درجة الدكتوراه في علوم الحاسوب من جامعة إدنبرة عام 1993. وهو يدوّن على مدونته في <a href="http://third-bit.com">http://third-bit.com</a> و<a href="http://software-carpentry.org">http://software-carpentry.org</a>.</p>
<p><em>Tarek Ziadé (Python Packaging)</em>: يعيش Tarek في بورغوندي بفرنسا. وهو مهندس برمجيات أول في Mozilla، يبني خوادم بـ Python. وفي وقته الفارغ يقود جهد التغليف (packaging) في Python.</p>
<h2 id="acknowledgments-شكر-وتقدير"><bdi>Acknowledgments </bdi>(شكر وتقدير)</h2>
<p>نودّ أن نشكر مراجعينا:</p>
<table>
<thead>
<tr>
<th>Eric Aderhold</th>
<th>Muhammad Ali</th>
<th>Lillian Angel</th>
</tr>
</thead>
<tbody>
<tr>
<td>Robert Beghian</td>
<td>Taavi Burns</td>
<td>Luis Pedro Coelho</td>
</tr>
<tr>
<td>David Cooper</td>
<td>Mauricio de Simone</td>
<td>Jonathan Deber</td>
</tr>
<tr>
<td>Patrick Dubroy</td>
<td>Igor Foox</td>
<td>Alecia Fowler</td>
</tr>
<tr>
<td>Marcus Hanwell</td>
<td>Johan Harjono</td>
<td>Vivek Lakshmanan</td>
</tr>
<tr>
<td>Greg Lapouchnian</td>
<td>Laurie MacDougall Sookraj</td>
<td>Josh McCarthy</td>
</tr>
<tr>
<td>Jason Montojo</td>
<td>Colin Morris</td>
<td>Christian Muise</td>
</tr>
<tr>
<td>Victor Ng</td>
<td>Nikita Pchelin</td>
<td>Andrew Petersen</td>
</tr>
<tr>
<td>Andrey Petrov</td>
<td>Tom Plaskon</td>
<td>Pascal Rapicault</td>
</tr>
<tr>
<td>Todd Ritchie</td>
<td>Samar Sabie</td>
<td>Misa Sakamoto</td>
</tr>
<tr>
<td>David Scannell</td>
<td>Clara Severino</td>
<td>Tim Smith</td>
</tr>
<tr>
<td>Kyle Spaans</td>
<td>Sana Tapal</td>
<td>Tony Targonski</td>
</tr>
<tr>
<td>Miles Thibault</td>
<td>David Wright</td>
<td>Tina Yee</td>
</tr>
</tbody>
</table>
<p>ونودّ أيضًا أن نشكر Jackie Carter، التي ساعدت في المراحل الأولى من التحرير.</p>
<p>صورة الغلاف صورة فوتوغرافية التقطها Peter Dutton للجداريات المسمّاة <em>48 Free Street Mural</em> من ابتكار Chris Denison في بورتلاند بولاية مين. والصورة مرخَّصة بموجب <a href="http://creativecommons.org/licenses/by-nc-sa">رخصة Creative Commons Attribution-NonCommercial-ShareAlike 2.0 Generic</a>.</p>
<h2 id="dedication-الإهداء"><bdi>Dedication </bdi>(الإهداء)</h2>
<p>إلى Brian Kernighan، الذي علّمنا جميعًا الكثير؛ وإلى سجناء الضمير في كل مكان.</p>
`,s={book:e,chapter:t,chapterTitle:n,slug:o,title:a,headings:r,html:i};export{e as book,t as chapter,n as chapterTitle,s as default,r as headings,i as html,o as slug,a as title};
