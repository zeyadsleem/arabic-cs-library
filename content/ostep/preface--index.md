---
title: "Preface (تمهيد)"
lang: ar
source: https://pages.cs.wisc.edu/~remzi/OSTEP/
---

# Preface (تمهيد)

## To Everyone (إلى الجميع)

مرحبًا بكم في هذا الكتاب! نأمل أن تستمتعوا بقراءته كما استمتعنا بكتابته. عنوان الكتاب «Operating Systems: Three Easy Pieces (أنظمة التشغيل: ثلاث قطع سهلة)» (متاح على http://ostep.org)، والعنوان تحية صريحة إلى واحدة من أعظم مجموعات المحاضرات التي كُتبت يومًا، وهي محاضرات ريتشارد فاينمان في الفيزياء [F96]. ومع أن هذا الكتاب سيقصّر بلا شك عن المعيار الرفيع الذي وضعه ذلك الفيزيائي الشهير، فربما يكفيك في سعيك إلى فهم ما تدور حوله **operating systems (أنظمة التشغيل)** (وبوجه أعم: الأنظمة).

تشير «القطع الثلاث السهلة» إلى العناصر الموضوعية الكبرى الثلاثة التي يقوم عليها الكتاب: **virtualization (الافتراضية)**، و**concurrency (التزامن)**، و**persistence (الاستمرارية)**. وفي أثناء مناقشة هذه المفاهيم سننتهي إلى مناقشة معظم ما يفعله الـ operating system فعلًا؛ ونأمل أن تستمتعوا بالطريق أيضًا. تعلّم الأشياء الجديدة ممتع، أليس كذلك؟ على الأقل ينبغي أن يكون كذلك (في الغالب).

ينقسم كل مفهوم كبير إلى مجموعة فصول، يعرض معظمها مشكلة بعينها ثم يبيّن كيف تُحلّ. والفصول قصيرة، وتحاول (قدر المستطاع) أن تعود إلى المصادر التي جاءت منها الأفكار فعلًا. ومن أهدافنا في كتابة هذا الكتاب أن نجعل مسارات التاريخ أوضح ما يمكن، لأننا نرى أن ذلك يساعد الطالب على فهم ما هو كائن، وما كان، وما سيكون، على نحو أوضح. وفي هذه الحالة، فإن رؤية كيف صُنع النقانق تكاد تكون أهم من فهم ما يصلح له النقانق[^1].

ثمّة أداتان نستعملهما في الكتاب كله، ويحسن التعريف بهما هنا. الأولى هي **The Crux of the Problem (جوهر المسألة)**: كلما حاولنا حلّ مشكلة، بدأنا بتحديد أهم قضية فيها؛ وهذا الجوهر يُصرَّح به في النص، ويُحلّ — كما نأمل — بالأدوات والخوارزميات والأفكار التي تعرضها بقية النص.

وسنشرح في مواضع كثيرة كيف يعمل نظام ما بعرض سلوكه عبر الزمن. وهذه المخطّطات الزمنية جوهر الفهم؛ فإن عرفت ما يحدث، مثلًا، حين يقع **page fault (خطأ صفحة)** في **process (عملية)** ما، فأنت في طريقك إلى الفهم الحقيقي لكيفية عمل الـ **virtual memory (الذاكرة الافتراضية)**. وإن

استوعبت ما يجري حين يكتب **journaling file system (نظام ملفات سجلّي)** كتلة إلى القرص، فقد خطوت الخطوات الأولى نحو إتقان أنظمة التخزين.

وثمّة أيضًا **asides (استطرادات)** و**tips (نصائح)** كثيرة في النص، تضفي بعض الألوان على العرض الأساسي. تناقش الـ asides أمرًا ذا صلة (لا جوهريًا بالضرورة) بالنص الأساسي؛ أما الـ tips فهي عمومًا دروس عامة يمكن تطبيقها على الأنظمة التي تبنيها. وفي آخر الكتاب فهرس يسرد كل هذه الـ tips والـ asides (وكذلك «جواهر المسائل»، جمع «جوهر» على غير قياس) رفقًا بكم.

ونستعمل واحدة من أقدم الطرائق التعليمية، وهي الحوار، في الكتاب كله، لعرض بعض المادة في ضوء مختلف. تُستعمل هذه الحوارات لتقديم المفاهيم الموضوعية الكبرى (على نحو مرح، كما سنرى)، ولمراجعة المادة بين الحين والآخر. وهي أيضًا فرصة للكتابة بأسلوب أكثر طرافة. أما إن وجدتموها مفيدة أو طريفة، فذلك أمر آخر تمامًا.

في بداية كل قسم كبير سنعرض أولًا **abstraction (تجريدًا)** يقدّمه الـ operating system، ثم نعمل في الفصول التالية على **mechanisms (الآليات)** و**policies (السياسات)** وغيرها من الدعم اللازم لتقديم ذلك الـ abstraction. الـ abstractions أساسية في كل جوانب علوم الحاسوب، فلا عجب أن تكون أساسية في الـ operating systems أيضًا.

نحاول في الفصول كله أن نستعمل شيفرة حقيقية (لا شيفرة زائفة) حيث أمكن، بحيث تستطيعون كتابة كل الأمثلة تقريبًا وتشغيلها بأنفسكم. تشغيل شيفرة حقيقية على أنظمة حقيقية هو أفضل طريق لتعلّم أنظمة التشغيل، لذا نشجّعكم على ذلك كلما أمكن. وقد أتحنا الشيفرة لاطلاعكم أيضًا[^2].

وقد بثثنا في مواضع متفرقة من النص بعض الواجبات للتأكد من فهمكم لما يجري. كثير من هذه الواجبات **simulation (محاكاة)** صغيرة لأجزاء من الـ operating system؛ فعليكم تنزيل الواجبات وتشغيلها لاختبار أنفسكم. ولمحاكيات الواجبات ميزة هي: أنكم إذا أعطيتموها **random seed (بذرة عشوائية)** مختلفة تولّد مجموعة لا نهائية تقريبًا من المسائل؛ ويمكن أيضًا أن تُطلب منها حلّ المسائل عنكم. وهكذا يمكنكم اختبار أنفسكم وإعادة الاختبار حتى تبلغوا مستوى فهم جيدًا.

وأهم ملحق لهذا الكتاب مجموعة مشاريع تتعلّمون فيها كيف تعمل الأنظمة الحقيقية بتصميم شيفرتكم وتنفيذها واختبارها. وكل المشاريع (وكذلك أمثلة الشيفرة المذكورة أعلاه) بلغة البرمجة C [KR88]؛ وC لغة بسيطة وقوية تقوم عليها معظم الـ operating systems، فتستحق أن تُضاف إلى صندوق أدواتكم اللغوية. ونوعان من المشاريع متاحان (انظروا الملحق الإلكتروني للأفكار). النوع الأول مشاريع برمجة أنظمة؛ وهي ممتازة لمن

جديدٌ على C وUNIX ويريد أن يتعلّم البرمجة بلغة C في المستوى المنخفض. والنوع الثاني قائم على نواة نظام تشغيل حقيقية طُوّرت في معهد ماساتشوستس للتقنية تُسمّى xv6 [CK+08]؛ وهي ممتازة للطلاب الذين لديهم بعض معرفة بـ C ويريدون أن يوسّخوا أيديهم داخل نظام التشغيل. وقد قدّمنا المقرر في ويسكونسن بثلاث طرائق: برمجة أنظمة فقط، أو برمجة xv6 فقط، أو مزيجًا منهما.

ونحن نتيح أوصاف المشاريع وإطار اختبار ببطء. انظروا مستودعنا[^3] لمزيد من المعلومات. وإن لم تكن ضمن صفّ دراسي، فستجد هنا فرصة لإنجاز هذه المشاريع بنفسك لتتعلّم المادة على نحو أفضل. لسوء الحظ لن يكون لديك مساعد تعليمي تُزعجه حين تتعطّل، لكن ليس كل شيء في الحياة مجانيًا (أما الكتب فبلى!).

## To Educators (إلى المعلّمين)

إن كنت مدرّسًا أو أستاذًا ترغب في استعمال هذا الكتاب، فتفضّل بلا تردّد. وكما لاحظت على الأرجح، فالكتاب مجاني ومتاح على الشبكة من الصفحة التالية:

http://www.ostep.org

ويمكنك أيضًا شراء نسخة مطبوعة من http://lulu.com أو http://amazon.com. ابحث عنها في الصفحة أعلاه.

والاقتباس (الحالي) الصحيح للكتاب هو الآتي:

Operating Systems: Three Easy Pieces Remzi H. Arpaci-Dusseau and Andrea C. Arpaci-Dusseau Arpaci-Dusseau Books August, 2018 (Version 1.00) or July, 2019 (Version 1.01)

or October, 2023 (Version 1.10)

http://www.ostep.org

وينقسم المقرر قسمة حسنة على فصل دراسي من 15 أسبوعًا يمكنك فيه تغطية معظم الموضوعات بعمق معقول. أما حشر المقرر في ربع دراسي من 10 أسابيع فيتطلب على الأرجح إسقاط بعض التفاصيل من كل قطعة. وثمّة أيضًا بضعة فصول عن **virtual machine monitors (مراقبات الآلات الافتراضية)**، نضغطها عادة في وقت ما من الفصل، إما في نهاية القسم الكبير عن الـ virtualization أو قرب النهاية كاستطراد.

وثمّة وجه غير معتاد قليلًا في الكتاب: أن الـ concurrency، وهو موضوع في صدر كثير من كتب الـ operating systems، مؤجَّل فيه إلى أن يبني الطالب فهمًا لافتراضية الـ **CPU (المعالج)** والـ **memory (الذاكرة)**. فقد لاحظنا في تدريس هذا المقرر قرابة عشرين عامًا أن الطلاب يجدون صعوبة في فهم كيف تنشأ مشكلة الـ concurrency، أو لماذا يحاولون حلّها، إن كانوا لا يفهمون بعد ما **address space (فضاء العناوين)**، ولا ما الـ process، ولا لماذا يمكن أن تحدث **context switches (تبديلات السياق)** في نقاط اعتباطية من الزمن. أما متى فهموا هذه المفاهيم، فإن تقديم فكرة **threads (الخيوط)** والمشكلات الناشئة عنها يصبح سهلًا، أو أسهل على الأقل.

نستعمل، بأقصى ما أمكن، لوحًا (أو لوحًا أبيض) لإلقاء المحاضرة. في هذه الأيام الأكثر مفاهيمية، نجيء إلى الصفّ وفي ذهننا بضعة أفكار وأمثلة كبرى، ونستعمل اللوح لعرضها. وتفيد الأوراق الموزّعة في إعطاء الطلاب مسائل ملموسة يحلّونها انطلاقًا من المادة. وفي الأيام الأكثر تطبيقًا، نوصّل حاسوبًا محمولًا بالمسلاط ونعرض شيفرة حقيقية؛ وهذا الأسلوب ينجح خاصة في محاضرات الـ concurrency وفي أي حصة تناقش فيها مع الطلاب شيفرة ذات صلة بمشاريعهم. ولا نستعمل الشرائح عمومًا لعرض المادة، لكننا أتحنا الآن مجموعة منها لمن يفضّل هذا الأسلوب.

وإن أردت نسخة من أي من هذه المواد، راسلنا بالبريد الإلكتروني. فقد شاركناها بالفعل مع كثيرين في أنحاء العالم، وأسهم آخرون بموادهم أيضًا.

وطلب أخير: إن استعملت الفصول الإلكترونية المجانية، فاكتفِ بوضع رابط إليها بدلًا من صنع نسخة محلية. فهذا يساعدنا على تتبّع الاستعمال (ملايين الفصول تُنزَّل كل شهر) ويضمن أن يحصل الطلاب على أحدث نسخة (وأفضلها؟).

## To Students (إلى الطلاب)

إن كنت طالبًا يقرأ هذا الكتاب، فشكرًا لك! إنه لشرف لنا أن نوفّر بعض المادة التي تعينك في سعيك إلى المعرفة بالـ operating systems. وكلانا يتذكّر بمحبة بعض كتب المرحلة الجامعية (مثل هينيسي وباترسون [HP90]، الكتاب الكلاسيكي في **computer architecture (معمارية الحواسيب)**) ونأمل أن يصير هذا الكتاب واحدة من تلك الذكريات الطيبة لديك.

لعلك لاحظت أن هذا الكتاب مجاني ومتاح على الشبكة[^4]. وثمّة سبب كبير واحد لذلك: الكتب الدراسية غالية جدًا عمومًا. ونأمل أن يكون هذا الكتاب أول موجة جديدة من المواد المجانية التي تعين الساعين إلى تعليمهم، أيًّا كان الجزء الذي يأتون منه من العالم أو مقدار ما يرغبون في دفعه ثمنًا لكتاب. وإن لم يتحقق ذلك، فهو كتاب مجاني واحد، وهذا خير من لا شيء.

ونأمل أيضًا، حيث أمكن، أن نوجهك إلى المصادر الأصلية لكثير من مادة الكتاب: الأوراق العظيمة والأشخاص العظماء الذين شكّلوا ميدان الـ operating systems على مرّ السنين. فالأفكار لا تُنتزع من الهواء؛ بل تأتي من أناس أذكياء مجتهدين (منهم عدد من الفائزين بجائزة تورينغ[^5])، ولذا ينبغي أن نسعى إلى الاحتفاء بتلك الأفكار وأولئك الأشخاص حيث أمكن. وبذلك نستطيع، كما نأمل، أن نفهم الثورات التي حدثت على نحو أفضل، بدلًا من كتابة نصوص كأن تلك الأفكار كانت حاضرة دومًا [K62]. وربما شجّعتك هذه الإحالات، فوق ذلك، على التعمّق بنفسك؛ فقراءة الأوراق الشهيرة في ميداننا من أفضل طرائق التعلّم بلا شك.

## Acknowledgments (شكر وتقدير)

سيحتوي هذا القسم على شكر من ساعدونا في جمع الكتاب. والمهم الآن: أن اسمك يمكن أن يكون هنا! لكن عليك أن تساعد. فأرسل إلينا بعض الملاحظات وساعدنا في تنقيح هذا الكتاب. وقد تصبح مشهورًا! أو على الأقل يظهر اسمك في كتاب ما.

ومن ساعدوا حتى الآن:

> Aaron Gember (Colgate), Aashrith H Govindraj (USF), Abdallah Ahmed, Abhinav Mehra, Abhinay Reddy, Abhirami Senthilkumaran*, Abhishek Bhattacherjee (NITR), Adam Drescher* (WUSTL), Adam Eggum, Adam Morrison, Aditya Venkataraman, Adriana Iamnitchi and class (USF), Ahmad Jarara, Ahmed Fikri*, Aisha Atif, Ajaykrishna Raghavan, Akiel Khan, Alain Clark (github), Alex Curtis, Alex Giorev, Alex Wyler, Alex Zhao (U. Colorado at Colorado Springs), Alexander Nordin (MIT), Ali Razeen (Duke), Alistair Martin, Amila Senadheera, AmirBehzad Eslami, Anand Mundada, Andrei Bozăntan, Andrew Thomas Chan, Andrew Mahler, Andrew Moss, Andrew Valencik (Saint Mary's), Angela Demke Brown (Toronto), Antonella Bernobich (UoPeople)*, Arek Bulski, Arman Jasuja, Arun Rajan (Stonybrook), Aryan Arora, Axel Solis Trompler (KIT), B. Brahmananda Reddy (Minnesota), Bala Subrahmanyam Kambala, Bart Miller (Wisconsin), Basti Ortiz (github), Ben Kushigian (U. Mass), Benita Bose, Benjamin Wilhelm (Konstanz), BigAPG (github), Bill Yang, Biswajit Mazumder (Clemson), Bo Liu (UCSD), Bobby Adashev, Bobby Jack, Björn Lindberg, Brad Spendlove (Randolph), Brandon Harshe (U. Minn), Brennan Payne, Brian Gorman, Brian Kroth, Burak Gorduk, Calder White (University of Waterloo), Caleb Sumner (Southern Adventist), Cara Lauritzen, Charlotte Kissinger, Chen Huo (Shippensburg University), Chris Simionovici (U. Toronto), Cheng Su, Chien Chi, Chien-Chung Shen (Delaware)*, chriskorosu (github), Christian Stober, Christoph Jaeger (HTWK Leipzig), C.J. Stanbridge (Memorial U. of Newfoundland), Cody Hanson, Constantinos Georgiades, Dakota Cookenmaster (Southern Adventist), Dakota Crane (U. Washington-Tacoma), Dan Soendergaard (U. Aarhus), Dan Tsafrir (Technion), Daniel J Williams (IBM)*, Daniela Ferreira Franco Moura, Danilo Bruschi (Universita Degli Studi Di Milano), Darby Asher Noam Haller, David Hanle (Grinnell), David Hartman, Dawn Flood, Deepika Muthukumar, Demir Delic, Dennis Zhou, Dheeraj Shetty (North Carolina State), Diego Oleiarz (FaMAF UNC), dominikw1 (github), Dominic White, Dorian Arnold (New Mexico), Dustin Metzler, Dustin Passofaro, Dylan Kaplan, Eduardo Stelmaszczyk, Efkan S. Goktepe, Emad Sadeghi, Emil Hessman, Emily Jacobson, Emmett Witchel (Texas), Eric Freudenthal (UTEP), Erik Hjelmås, Eric Kleinberg, Eric Johansson, Erik Turk, Ernst Biersack (France), Ethan Wood, Evan Leung, Fangjun Kuang (U. Stuttgart), Feng Zhang (IBM), Finn Kuusisto*, Francesco Piccoli, Gavin Inglis (Notre Dame), Gia Hoang Tran, Giovanni Di Santi, Giovanni Lagorio (DIBRIS), Giovanni Moricca, Glenn Bruns (CSU Monterey Bay), Glen Granzow (College of Idaho), Greggory Van Dycke, Guilherme Baptista, gurugio (github), Tian Guo (WPI), Hamid Reza Ghasemi, Hao Chen, Hao Liu, Hein Meling (Stavanger), Helen Gaiser (HTWG Konstanz), Henry Abbey, Hilmar Gústafsson (Aalborg University), Holly Johnson (USF), Hrishikesh Amur, Huanchen Zhang*, Huseyin Sular, Hugo Diaz, Hyrum Carroll (Columbus State), Ilya Oblomkov, Immacolata Fasano, Itai Hass (Toronto), Jack Xu (Wisconsin), Jackson "Jake" Haenchen (Texas), Jacob Levinson (UCLA), Jaeyoung Cho (SKKU), Jagannathan Eachambadi, Jake Gillberg, Jakob Olandt, James Earley, James Perry (U. Michigan-Dearborn)*, Jan Reineke (Universität des Saarlandes), Jason MacLafferty (Southern Adventist), Jason Waterman (Vassar), Jay Lim, Jeremiah Ryan Buizon, Jerod Weinman (Grinnell), Jersey Deng (UCLA), Jhih-Cheng Luo, Jiao Dong (Rutgers), Jia-Shen Boon, Jiawen Bao, Jidong Xiao (Boise State), Jingxin Li, jmcruzGH (github), Joe Jean (NYU), Joel Kuntz (Saint Mary's), Joel Hassan (U. Helsinki), Joel Sommers (Colgate), Johannes Kinder, John Brady (Grinnell), John Komenda, John McEachen (NPS), John Shawger (Wisconsin), Jonathan Perry (MIT), Joshua Carpenter (NCSU), Josip Cavar, Jun He, Justinas Petuchovas, k4lizen, Kai Mast (Wisconsin), Karl Schultheisz, Karl Wallinger, Kartik Singhal, Katherine Dudenas, Katie Coyle (Georgia Tech), Kaushik Kannan, Kemal Bıçakcı, Kevin Liu*, Khaled Emara, Kyle Hale (Illinois Institute of Technology), KyoungSoo Park (KAIST), Kyu-tae Lee*, Lanyue Lu, Laura Xu, legate (github), Lei Tian (U. Nebraska-Lincoln), Leonardo Medici (U. Milan), Leslie Schultz, Liang Yin, Lihao Wang, Looserof, Louie Lu, Luigi Finetti (FaMAF, UNC) Luna Gal (Wooster), lyazj (github), Manav Batra (IIIT-Delhi), Manu Awasthi (Samsung), Marcel van der Holst, Marco Guazzone (U. Piemonte Orientale), Marco Pedrinazzi (Universita Degli Studi Di Milano), Marius Rodi, Mart Oskamp, Martha Ferris, Martinho Macedo, Masashi Kishikawa (Sony), Matt Reichoff, Matías De Pascuale (FaMAF Universidad Nacional De Cordoba), Matthew Prinz, Matthias St. Pierre, Mattia Monga (U. Milan), Matty Williams, Megan Cutrofello, Meng Huang, Michael Machtel (Hochschule Konstanz), Michael Walfish (NYU), Michael Wu (UCLA), Mike Griepentrog, Ming Chen (Stonybrook), Mohammed Alali (Delaware), Mohamed Omran (GUST), Mondo Gao (Wisconsin), Muhammad Mobeen Movania, Muhammad Yasoob Ullah Khalid, Murat Kerim Aslan, Murugan Kandaswamy, Nadeem Shaikh, Nan Xiao, Natasha Eilbert, Natasha Stopa, Nathan Dipiazza, Nathan Sullivan, Neeraj Badlani (N.C. State), Neil Perry, Nelson Gomez, Neven Sajko, Nghia Huynh (Texas), Ngu (Nicholas) Q. Truong, Nicholas Mandal, Nick Weinandt, Nishin Shouzab, Nitin Puranik, Nizare Leonetti, Noah Jackson, Otto Sievert, ParagDixit (github), Patel Pratyush Ashesh (BITS-Pilani), Patricio Jara, Patrick Elsen, Patrizio Palmisano, Pavle Kostovic, Perry Kivolowitz, Peter Peterson (Minnesota), Phani Karan, Pieter Kockx, Po-Hao Su (Taiwan) Prabhsimrandeep Singh, Prairie Rose Goodwin, Radford Smith, Raunak Seksaria, Repon Kumar Roy, Reynaldo H. Verdejo Pinochet, Riccardo Mutschlechner, Rick Perry, Richard Campanha (Georgia Tech), Ripudaman Singh, Rita Pia Folisi, Robert Ordóñez and class (Southern Adventist), Robin Li (Cornell), Roger Wattenhofer (ETH), Rohan Das (Toronto)*, Rohan Pasalkar (Minnesota), Rohan Puri, Roman Bureacov, Ross Aiken, Ruslan Kiselev, Ryan Albrecht, Ryland Herrick, Sam Kelly, Sam Noh (UNIST), Sameer Punjal, Samer Al-Kiswany, Sandeep Ummadi (Minnesota), Santiago Marini, Sankaralingam Panneerselvam, Sarvesh Tandon (Wisconsin), Satish Chebrolu (NetApp), Satyanarayana Shanmugam*, Scott Catlin, Scott Clark, Scott Lee (UCLA), Scott Schoeller, sepehr541 (github), Seth Pollen, Sharad Punganti, Shawn Ge, Shivaram Venkataraman, Shreevatsa R., Simon Pratt (University of Waterloo), Sirui Chen, Sivaraman Sivaraman*, Song Jiang (Wayne State), Spencer Harston (Weber State), Srinivasan Thirunarayanan*, stadtz (github), Stardustman (github), Stefan Dekanski, Stephen Bye, Stephen Schaub, Suriyhaprakhas Balaram Sankari, Sy Jin Cheah, Teri Zhao (EMC), Thanumalayan S. Pillai, thasinaz (github), Thomas Griebel, Thomas John Lesniak (Wisconsin), Thomas Scrace, Tianxia Bai, Tobi Popoola (Boise State), Tong He, Tongxin Zheng, Tony Adkins, Torin Rudeen (Princeton), Tuo Wang, Tyler Couto, Varun Vats, Veera Sivarajan, Vegard Stikbakke, Victor Chernyakin, Vikas Goel, Waciuma Wanjohi, William Royle (Grinnell), Winson Huang (github), Wojciech Rok (AGH University of Kraków), Xiang Peng, Xu Di, Yanjun Wen, Yanyan Jiang, Yifan Hao, Yuanyuan Chen, Yubin Ruan, Yudong Sun, Yue Zhuo (Texas A&M), Yufeng Zhang (UCLA), Yufui Ren, Yuxing Xiang (Peking), Zef RosnBrick, Zeyuan Hu (Texas), Zhengguang Zhou (Wisconsin), ZiHan Zheng (USTC), zino23 (github), Zuyu Zhang.

وشكر خاص لمن وُضعت أسماؤهم بنجمة أعلاه، وقد تجاوزوا الواجب في اقتراحاتهم للتحسين.

وفضلًا عن ذلك، شكر جزيل للأستاذ جو ميهان (لينشبرغ) على ملاحظاته المفصّلة على كل فصل، وللأستاذ جيرود واينمان (غرينيل) وصفّه كله على كتيّباتهم المذهلة، وللأستاذ تشين-تشونغ شين (ديلاوير) على قراءته وتعليقاته المفصّلة التي لا تُقدَّر بثمن، ولآدم دريشر (WUSTL) على قراءته الدقيقة واقتراحاته، ولغلين غرانزو (كلية أيداهو) على تعليقاته ونصائحه المفصّلة بشكل لا يصدّق، ومايكل والفِش (NYU) على حماسه واقتراحاته المفصّلة للتحسين، وبيتر بيترسون (UMD) على كثير من الملاحظات والتعليقات المفيدة، ومارك كامبي (بومونا) على نقده المفصّل (نتمنى فقط أن نستطيع تنفيذ كل الاقتراحات!)، ويوجيب وون (هانيانغ) على عمله في الترجمة إلى الكورية (!) واقتراحاته الثاقبة الكثيرة، وتيرنس كيلي على استطراده عن تعيين الذاكرة. لقد ساعد هؤلاء المؤلفين مساعدة لا تُقاس!

وشكر خاص للأستاذ بيتر رايهر (UCLA) على كتابة مجموعة رائعة من فصول الأمن، على أسلوب هذا الكتاب كله. فقد حالفنا الحظ بلقاء بيتر قبل سنوات طويلة، ولم نكن ندري أننا سنتعاون بهذه الطريقة بعد عقدين. عمل مذهل!

وأيضًا، شكر كبير للمئات من الطلاب الذين درسوا المقرر 537 على مرّ السنين. وبخاصة صفّ خريف 2008 الذي شجّع أول صيغة مكتوبة من هذه الملاحظات (سئموا ألّا يكون لديهم أي كتاب يقرؤونه — طلاب مُلحّون!)، ثم أثنوا عليها بما يكفي لنواصل (ومن ذلك تعليق طريف جدًا في تقييمات المقرر ذلك العام: «يا إلهي! يجب أن تكتبا كتابًا دراسيًا فعلًا!»).

وندين بشكر كبير للقلة الشجاعة الذين أخذوا مقرر معمل مشروع xv6، وقد دُمج كثير منه الآن في مقرر 537 الأساسي. من ربيع 2009: جاستن تشيرنياك، باتريك ديلاين، مات تشيك، توني غريغرسون، مايكل غريبينتروغ، تايلر هارتر، رايان كرويس، إريك رادزيكوفسكي، ويزلي رياردان، راجيف فايدياناتان، وكريستوفر واكلاويك. ومن خريف 2009: نيك بيرسون، آرون براون، أليكس بيرد، ديفيد كابل، كيث غولد، توم غريم، جيفري هيوغو، براندون جونسون، جون كجيل، بويان لي، جيمس لوثين، ويل مكارديل، رايان سزاروليتا، سايمون تسو، وبن يول. ومن ربيع 2010: باتريك بليسي، أيدان دينيس-أويلينغ، باراس دوشي، جيك فريدمان، بنجامين فريش، إيفان هانسون، بيكيلي هيمانت، مايكل جيونغ، أليكس لانغنفيلد، سكوت ريك، مايك تريفيرت، غاريت ستاوس، برينان وول، هانز فيرنر، سو-يونغ يانغ، وكارلوس غريفين (تقريبًا).

ومع أنهم لا يساعدون في الكتاب مباشرة، فقد علّمنا طلاب الدكتوراه عندنا كثيرًا مما نعرفه عن الأنظمة. نتحدث معهم بانتظام وهم في ويسكونسن، لكنهم هم من يقومون بالعمل الحقيقي — وبإخبارنا بما يفعلونه نتعلّم أشياء جديدة كل أسبوع. وتضم هذه القائمة مجموعة حاملي الدكتوراه السابقين: نيتين أغروال، رام ألاغابان، ليو أرولراج، لاكشمي بايرافاسونارام، جون بنت، ناثان بورنيت، تايلر كارازا-هارتر، فيجاي تشيدامبارام، تيموثي دينيهي، ثانه دو، أيشواريا غانيسان، هاريادي غوناوي، جون هي، تود جونز، جينغ ليو، لانيوي لو، جو ميهان، يوفارج باتيل، ثانو بيلاي، فلورنتينا بوبوفيتشي، فيجايا برابهاكاران، أنتوني ريبيلو، موثيان سيفاثانو، سريرام سوبرامانيان، سوامي سوندارارامان، زيف فايس، كان وو، سولي يانغ، ييينغ جانغ، يوبو جانغ، يفان داي، غوانجو هو. وتضم أيضًا طلاب ما بعد الدكتوراه: شاوهوا دوان، سامر الكيسواني، سودارسون كانان، كاي ماست.

وبالطبع، شارك كثير من الطلاب الآخرين (في المرحلتين الجامعية والماجستير) ومتعاونون في كتابة أوراق معنا. نشكرهم أيضًا؛ انظروا صفحاتنا على الشبكة أو DBLP لمعرفة من هم.

وقد مُوّلت أبحاث طلاب الدراسات العليا عندنا في معظمها من المؤسسة الوطنية للعلوم (NSF)، ومن مكتب العلوم في وزارة الطاقة (DOE)، ومن هبات ومنح صناعية. ونحن ممتنون خاصة لـ NSF على دعمها على مرّ سنوات كثيرة، إذ شكّل بحثنا مضمون فصول عديدة هنا.

ونشكر توماس غريبيل، الذي طالب بغلاف أفضل للكتاب. ومع أننا لم نأخذ باقتراحه المحدد (ديناصور، هل تصدّقون؟)، فلن تكون صورة مذنّب هالي الجميلة على الغلاف لولا هو.

وندين بشكر أخير لآرون براون، الذي أخذ هذا المقرر أول مرة قبل سنوات كثيرة (ربيع 2009)، ثم أخذ مقرر معمل xv6 (خريف 2009)، وأخيرًا كان مساعدًا تعليميًا للدراسات العليا في المقرر نحو عامين (من خريف 2010 إلى ربيع 2012). وقد حسّن عمله الدؤوب حال المشاريع كثيرًا (وخاصة في أرض xv6)، ومن ثمّ حسّن تجربة التعلّم لعدد لا يحصى من الطلاب الجامعيين والخريجين هنا في ويسكونسن. وكما يقول آرون (على طريقته الموجزة المعتادة): «شكرًا.»

## Final Words (كلمة أخيرة)

قال ييتس قولته الشهيرة: «التعليم ليس ملء دلو، بل إشعال نار.» وقد كان محقًا ومخطئًا في الوقت نفسه[^6]. فأنت بحاجة فعلًا إلى «ملء الدلو» قليلًا، وهذه الملاحظات حاضرة بالتأكيد للمساعدة في هذا الجزء من تعليمك؛ فحين تذهب إلى مقابلة في غوغل ويسألونك سؤالًا مخادعًا عن كيفية استعمال الـ **semaphores (الإشارات)**، فقد يكون من الجيد أن تعرف ما الـ semaphore فعلًا، أليس كذلك؟

لكن نقطة ييتس الأكبر على الصواب بوضوح: فالمقصود الحقيقي من التعليم أن يجعلك مهتمًا بشيء، وأن تتعلّم المزيد عن الموضوع بنفسك لا مجرّد ما عليك استيعابه لتأخذ درجة جيدة في صفّ ما. وكما اعتاد أحد آبائنا (والد رمزي، ڤيدات أرپاتشي) أن يقول: «تعلّم خارج الصفّ».

لقد أنشأنا هذه الملاحظات لشعل اهتمامك بالـ operating systems، ولتقرأ أكثر عن الموضوع بنفسك، ولتتحدث إلى أستاذك عن البحث المثير الجاري في الميدان، بل ولتشارك في ذلك البحث. إنه ميدان عظيم (!)، مليء بالأفكار المثيرة والرائعة التي شكّلت تاريخ الحوسبة على نحو عميق ومهم. ومع أننا ندرك أن هذه النار لن تشتعل لكم جميعًا، نأمل أن تشتعل لكثيرين، أو حتى لقلة. لأن النار متى اشتعلت، فحينها تصبح حقًا قادرًا على فعل شيء عظيم. ومن ثمّ المقصود الحقيقي من عملية التعليم: أن تمضي قدمًا، وتدرس موضوعات جديدة ساحرة كثيرة، وتتعلّم، وتنضج، والأهم أن تجد شيئًا يشعل فيك نارًا.

أندريا ورمزي زوجان أستاذان لعلوم الحاسوب في جامعة ويسكونسن، يشعلان النيران كما نأمل[^7]

## References (المراجع)

> [CK+08] «The xv6 Operating System» لروس كوكس وفرانس كاشوك وروبرت موريس ونيكولاي زيلدوفيتش. من: http://pdos.csail.mit.edu/6.828/2008/index.html. طُوّر xv6 نقلًا للنسخة السادسة الأصلية من UNIX، ويمثّل طريقًا جميلًا نظيفًا بسيطًا لفهم نظام تشغيل حديث.

> [F96] «Six Easy Pieces: Essentials Of Physics Explained By Its Most Brilliant Teacher» لريتشارد ب. فاينمان. Basic Books، 1996. يعيد هذا الكتاب طبع أسهل ستة فصول من محاضرات فاينمان في الفيزياء من 1963. إن كنت تحب الفيزياء، فهذا كتاب رائع للقراءة.

> [HP90] «Computer Architecture a Quantitative Approach» (الطبعة الأولى) لديفيد أ. باترسون وجون ل. هينيسي. Morgan-Kaufman، 1990. كتاب شجّع كلًّا منا في مؤسسته الجامعية على متابعة الدراسات العليا؛ وقد سعدنا لاحقًا بالعمل مع باترسون، الذي شكّل أساسيات مسيرتنا البحثية شكّلًا كبيرًا.

> [KR88] «The C Programming Language» لبريان كيرنيغان ودينيس ريتشي. Prentice-Hall، أبريل 1988. مرجع C الذي ينبغي أن يكون عند الجميع، من الأشخاص الذين اخترعوا اللغة.

> [K62] «The Structure of Scientific Revolutions» لتوماس س. كون. University of Chicago Press، 1962. قراءة عظيمة وشهيرة في أساسيات العملية العلمية. أعمال التمشيط، والشذوذ، والأزمة، والثورة. ونحن في الأغلب مقدر لنا أن نقوم بعمل التمشيط، للأسف.

[^1]: تلميح: أكْله! أو إن كنت نباتيًا، فاهرب منه.

[^2]: https://github.com/remzi-arpacidusseau/ostep-code

[^3]: https://github.com/remzi-arpacidusseau/ostep-projects

[^4]: استطراد هنا: «مجاني» بالمعنى الذي نستعمله هنا لا يعني مفتوح المصدر، ولا يعني أن الكتاب غير محمي بحقوق النشر المعتادة — بل هو محمي! وما يعنيه أنك تستطيع تنزيل الفصول واستعمالها لتتعلّم عن أنظمة التشغيل. ولماذا لا يكون كتابًا مفتوح المصدر، كما أن لينكس نواة مفتوحة المصدر؟ لأننا نرى أنه مهم لكتاب أن يكون بصوت واحد في كل صفحاته، وقد عملنا بجد على توفير ذلك الصوت. فحين تقرؤه ينبغي أن يشعرك الكتاب نوعًا ما كأنه حوار مع شخص يشرح لك شيئًا. ومن ثمّ نهجنا.

[^5]: جائزة تورينغ أرفع جائزة في علوم الحاسوب؛ وهي كجائزة نوبل، إلا أنك لم تسمع بها قط.

[^6]: إن كان قد قالها فعلًا؛ وكما هو الحال مع كثير من الاقتباسات الشهيرة، فتاريخ هذه الجوهرة غامض.

[^7]: إن بدا هذا إقرارًا بتاريخ سابق لنا كمحرّقي حرائق، فأنت على الأرجح تخفق في فهم المقصود. على الأرجح. وإن بدا هذا مبتذلًا، فلأنه كذلك، لكن عليك ببساطة أن تسامحنا على ذلك.
