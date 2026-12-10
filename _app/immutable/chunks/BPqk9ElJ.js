const e="kinney",s="aws",n="نشر تطبيقات الويب على AWS",t="creating-and-securing-an-aws-account",i="إنشاء حساب AWS وتأمينه",r=[{depth:2,id:"why-this-matters-لماذا-يهم-هذا",text:"Why this matters (لماذا يهم هذا)"},{depth:2,id:"create-the-account-إنشاء-الحساب",text:"Create the account (إنشاء الحساب)"},{depth:2,id:"lock-down-the-root-user-immediately-تأمين-المستخدم-الجذر-فورا",text:"Lock down the root user immediately (تأمين المستخدم الجذر فورًا)"},{depth:3,id:"open-security-credentials-فتح-بيانات-اعتماد-الأمان",text:"Open Security credentials (فتح بيانات اعتماد الأمان)"},{depth:3,id:"enable-mfa-تمكين-mfa",text:"Enable MFA (تمكين MFA)"},{depth:2,id:"add-the-safety-rails-you-will-want-later-أضف-حواجز-الأمان-التي-ستريدها-لاحقا",text:"Add the safety rails you will want later (أضف حواجز الأمان التي ستريدها لاحقًا)"},{depth:3,id:"set-alternate-contacts-ضبط-جهات-الاتصال-البديلة",text:"Set alternate contacts (ضبط جهات الاتصال البديلة)"},{depth:3,id:"turn-on-cloudtrail-تشغيل-cloudtrail",text:"Turn on CloudTrail (تشغيل CloudTrail)"},{depth:3,id:"enable-iam-access-to-billing-تمكين-وصول-iam-إلى-الفوترة",text:"Enable IAM access to billing (تمكين وصول IAM إلى الفوترة)"},{depth:3,id:"acknowledge-iam-identity-center-then-skip-it-for-now-إقرار-iam-identity-center-ثم-تخطيه-الآن",text:"Acknowledge IAM Identity Center, then skip it for now (إقرار IAM Identity Center ثم تخطّيه الآن)"},{depth:2,id:"create-an-everyday-admin-user-through-a-group-إنشاء-مستخدم-إداري-يومي-عبر-مجموعة",text:"Create an everyday admin user through a group (إنشاء مستخدم إداري يومي عبر مجموعة)"},{depth:3,id:"go-to-iam-الانتقال-إلى-iam",text:"Go to IAM (الانتقال إلى IAM)"},{depth:3,id:"create-an-administrators-group-إنشاء-مجموعة-administrators",text:"Create an Administrators group (إنشاء مجموعة Administrators)"},{depth:3,id:"start-the-user-creation-flow-بدء-مسار-إنشاء-المستخدم",text:"Start the user creation flow (بدء مسار إنشاء المستخدم)"},{depth:3,id:"add-the-user-to-the-group-إضافة-المستخدم-إلى-المجموعة",text:"Add the user to the group (إضافة المستخدم إلى المجموعة)"},{depth:3,id:"review-and-create-المراجعة-والإنشاء",text:"Review and create (المراجعة والإنشاء)"},{depth:3,id:"save-the-sign-in-url-حفظ-عنوان-url-لتسجيل-الدخول",text:"Save the sign-in URL (حفظ عنوان URL لتسجيل الدخول)"},{depth:2,id:"sign-in-as-admin-and-repeat-mfa-تسجيل-الدخول-باسم-admin-وتكرار-mfa",text:"Sign in as admin and repeat MFA (تسجيل الدخول باسم admin وتكرار MFA)"},{depth:2,id:"verification-التحقق",text:"Verification (التحقق)"},{depth:2,id:"common-failure-modes-أنماط-الفشل-الشائعة",text:"Common failure modes (أنماط الفشل الشائعة)"}],a=`<p>كنت تنشر على Vercel أو Cloudflare، وقد جُرّد كثير من البنية التحتية نيابة عنك. وهذا جزء من القيمة التي تقدّمها بعض هذه الأدوات. (نعم، لدى Cloudflare بنيتها التحتية الخاصة، وVercel تجريد فوق عدة مورّدين — لكنك تفهم مقصدي.) تنقر زرًا، وتربط مستودعًا، فيصبح موقعك حيًّا. أما AWS فتمنحك بنية تحتية حقيقية، ما يعني مسؤولية أمنية حقيقية. والحساب الذي أنت على وشك إنشائه يتحكم في موارد حقيقية تكلّف مالًا حقيقيًا، وإن اختُرِق، فيمكن لشخص أن يشغّل معدّنات عملات رقمية على بطاقتك الائتمانية. لذا سنفعلها «الطريقة الصحيحة™» من البداية.</p>
<blockquote>
<p><strong>ملاحظة</strong></p>
<p>سنستخدم <em>الكثير</em> من لقطات الشاشة في هذا القسم الأول. لأنني أفضّل ألا أكشف هويتي في البث المباشر. آسف — لكنني لست آسفًا.</p>
</blockquote>
<h2 id="why-this-matters-لماذا-يهم-هذا"><bdi>Why this matters </bdi>(لماذا يهم هذا)</h2>
<p>حساب AWS لديك <em>ليس</em> مجرّد تسجيل دخول آخر إلى لوحة تحكم. إنه حدود الثقة حول كل شيء آخر في هذه الدورة: <strong>IAM users (مستخدمو IAM)</strong>، و<strong>S3 buckets (حاويات S3)</strong>، و<strong>CloudFront distributions (توزيعات CloudFront)</strong>، و<strong>Lambda functions (دوال Lambda)</strong>، والفوترة، وبيانات الإنتاج. وإن أخطأت في الساعة الأولى، فكل درس لاحق يرث ذلك الخطأ.</p>
<h2 id="create-the-account-إنشاء-الحساب"><bdi>Create the account </bdi>(إنشاء الحساب)</h2>
<p>ابدأ من الصفحة الرئيسية لـ AWS. وبناءً على ما تروّج له AWS في الصفحة حاليًا، سترى عادةً إما <strong>Create account</strong> في الترويسة أو دعوة أكبر إلى الإجراء مثل <strong>Start free with AWS</strong>.</p>
<p><img src="/arabic-cs-library/images/kinney/0007bfe11776802c.webp" alt="الصفحة الرئيسية لـ AWS وهي تعرض زر Create account في الترويسة ودعوة Start free with AWS إلى الإجراء في الواجهة الرئيسية."></p>
<p>بعد أن تنقر للدخول إلى مسار التسجيل، تطلب AWS عنوان البريد الإلكتروني الذي سيملك الحساب واسم الحساب.</p>
<p><img src="/arabic-cs-library/images/kinney/6905fde4102a2890.webp" alt="شاشة تسجيل AWS وهي تطلب عنوان بريد المستخدم الجذر واسم حساب AWS."></p>
<p>ثمة قرارات هنا تهم أكثر مما تبدو:</p>
<ul>
<li><strong>استخدم عنوان بريد إلكتروني مخصّصًا.</strong> عنوان Gmail بإضافة plus أو اسم فريق بريدي مقبول. والمهم أن يظل هذا البريد قابلًا للاستعادة لسنوات.</li>
<li><strong>اختر اسم حساب لن تكرهه لاحقًا.</strong> لا يلزم أن يطابق اسم مشروع تمامًا، لكن ينبغي أن يكون معروفًا عندما تراه في ترويسة لوحة التحكم.</li>
<li><strong>تعامل مع هذا كـ root user من النقرة الأولى.</strong> يصبح هذا البريد تسجيل الدخول لـ <strong>root user (المستخدم الجذر)</strong>، وهو أعلى هوية امتيازًا في الحساب.</li>
</ul>
<p>بمجرد أن تتحقق AWS من عنوان بريدك الإلكتروني، تكون الشاشة التالية حيث تضبط كلمة مرور root user.</p>
<p><img src="/arabic-cs-library/images/kinney/cfcd3362bcb1038d.webp" alt="شاشة كلمة مرور الجذر المعروضة فور التحقق من البريد الإلكتروني في مسار تسجيل AWS."></p>
<p>استخدم كلمة مرور قوية وخزّنها في <strong>password manager (مدير كلمات المرور)</strong> فورًا. وهذه ليست كلمة مرور ينبغي أن تحفظها أو تعيد استخدامها في مكان آخر.</p>
<p>ثم تطلب AWS اختيار خطة حساب. وفي المسار الحالي المعروض هنا، تقدّم AWS خيارًا مجانيًا وخيارًا <strong>مدفوعًا</strong>. وتشمل خيارات <strong>Free Tier (الطبقة المجانية)</strong> في AWS فترة تمهيدية (تختلف مدتها — راجع العرض الحالي) ومجموعة من المخصصات المجانية الدائمة.</p>
<p><img src="/arabic-cs-library/images/kinney/685d2fc62532be96.webp" alt="شاشة اختيار خطة الحساب وهي تعرض الخطتين Free وPaid أثناء التسجيل."></p>
<p>لحساب تعليمي شخصي، اختر الخطة المجانية إن عرضتها AWS عليك. فالهدف من هذه الدورة هو تعلّم المنصة دون أن تحوّل أسبوعك الأول عن غير قصد إلى تشريح للفاتورة.</p>
<p>ثم تأتي معلومات الاتصال.</p>
<p><img src="/arabic-cs-library/images/kinney/82b24f7776f68cd5.webp" alt="نموذج معلومات الاتصال أثناء إنشاء حساب AWS وهو يطلب الاسم ورقم الهاتف والعنوان والبلد."></p>
<p>املأ هذا بدقة. فـ AWS تستخدمه لملكية الحساب والفوترة والاستعادة. وليس هذا مكان البيانات المزيفة.</p>
<p>بعد ذلك، تطلب AWS معلومات الفوترة.</p>
<p><img src="/arabic-cs-library/images/kinney/b9d742032abb43d9.webp" alt="نموذج معلومات الفوترة أثناء تسجيل AWS وهو يطلب تفاصيل البطاقة وعنوان الفوترة."></p>
<p>نعم، تشترط AWS وسيلة دفع حتى للحساب التعليمي. ولا، هذا لا يعني أنك مضمون للدفع فورًا. بل يعني أن لدى AWS طريقة لفوترتك إن أنشأت شيئًا خارج Free Tier أو تركت موارد مدفوعة تعمل بلا نهاية.</p>
<p>قد ترى أيضًا خطوة إضافية أو أكثر بعد الفوترة، مثل التحقق بالهاتف أو انتظار قصير لتفعيل الحساب. أكملها قبل المتابعة. تختلف الشاشات الدقيقة قليلًا، لكن المبدأ لا يتغيّر: أكمل مسار التسجيل، وادخل إلى لوحة التحكم، ثم أمّن الحساب قبل أن تبني أي شيء.</p>
<h2 id="lock-down-the-root-user-immediately-تأمين-المستخدم-الجذر-فورا"><bdi>Lock down the root user immediately </bdi>(تأمين المستخدم الجذر فورًا)</h2>
<p>بيانات الاعتماد التي أنشأتها للتو هي بيانات اعتماد <strong>root user</strong>. وroot user حساب بوضع الإله لبيئة AWS بأكملها. ويمكنه فعل أي شيء حرفيًا: إنشاء الموارد وحذفها، وتغيير معلومات الفوترة، وإغلاق الحساب بالكامل. ولا توجد حدود أذونات تنطبق على root user.</p>
<p>فكّر في الأمر هكذا: لو كان حساب AWS لديك بناية سكنية، فـ root user يحمل المفتاح الرئيسي لكل وحدة، وغرفة البريد، ولوحة الكهرباء، ومفتاح الهدم. وأنت لا تحمل ذلك المفتاح لجلب قهوة الصباح.</p>
<p>إليك القاعدة: استخدم root user لإكمال إعداد الحساب الأولي، وتمكين MFA، وإنشاء IAM user إداري يومي، ثم توقّف عن استخدامه.</p>
<h3 id="open-security-credentials-فتح-بيانات-اعتماد-الأمان"><bdi>Open Security credentials </bdi>(فتح بيانات اعتماد الأمان)</h3>
<p>من الصفحة الرئيسية للوحة التحكم، انقر قائمة حسابك في الزاوية العلوية اليمنى واختر <strong>Security credentials</strong>.</p>
<p><img src="/arabic-cs-library/images/kinney/5540e28ad7e00f90.webp" alt="قائمة الحساب في لوحة تحكم AWS مع إبراز Security credentials."></p>
<p>ينقلك هذا إلى صفحة أمان root user.</p>
<p><img src="/arabic-cs-library/images/kinney/51a55fa34b8a58b2.webp" alt="صفحة بيانات اعتماد أمان الجذر وهي تعرض تحذيرًا بأن MFA غير مُسنَد بعد."></p>
<p>إذا رأيت شريط تحذير يخبرك بأن MFA غير مُسنَد، فهذا جيد. يعني أنك في المكان الصحيح تمامًا.</p>
<blockquote>
<p><strong>تحذير</strong></p>
<p>لا تنشئ <strong>access keys (مفاتيح الوصول)</strong> لـ root user أبدًا. فإذا تسرّبت access keys الخاصة بـ root، حصل المهاجم على وصول غير مقيّد إلى حساب AWS بأكمله. ولا توجد سياسة IAM يمكنها إنقاذك من ذلك الخطأ.</p>
</blockquote>
<h3 id="enable-mfa-تمكين-mfa"><bdi>Enable MFA </bdi>(تمكين MFA)</h3>
<p>انقر <strong>Assign MFA</strong> وسترشدك AWS خلال اختيار نوع الجهاز. تستخدم لقطات الشاشة هنا <strong>passkey (مفتاح المرور)</strong> لأنه مقاوم للتصيّد ومرتبط بجهاز تتحكم فيه بالفعل.</p>
<p><img src="/arabic-cs-library/images/kinney/310d883071ce050d.webp" alt="شاشة Assign MFA device مع اختيار Passkey or security key كنوع جهاز MFA."></p>
<p>الخيارات الأخرى صالحة أيضًا:</p>
<ul>
<li><strong>Passkey or security key</strong>: الخيار الأفضل إن كانت أجهزتك تدعمه.</li>
<li><strong>Authenticator app (تطبيق المصادقة)</strong>: البديل الأكثر شيوعًا والمعقول تمامًا لحساب تعليمي شخصي.</li>
<li><strong>Hardware TOTP token</strong>: مفيد إن كان نموذجك الأمني يعتمد بالفعل على عتاد مخصّص.</li>
</ul>
<p>اخترت passkey، لكنك حرّ في استخدام ما يريحك. وبمجرد اكتمال المسار، تعرض AWS شريط تأكيد في صفحة أمان الجذر.</p>
<p><img src="/arabic-cs-library/images/kinney/a87181f8f01f0330.webp" alt="صفحة بيانات اعتماد أمان الجذر وهي تعرض شريط تأكيد إسناد جهاز Passkey MFA."></p>
<p>عندئذ، يتطلب كل تسجيل دخول جذري مستقبلي كلمة المرور والعامل الثاني معًا. وهذا بالضبط ما تريده.</p>
<h2 id="add-the-safety-rails-you-will-want-later-أضف-حواجز-الأمان-التي-ستريدها-لاحقا"><bdi>Add the safety rails you will want later </bdi>(أضف حواجز الأمان التي ستريدها لاحقًا)</h2>
<p>قبل أن تتقاعد عن root user، ثمة ثلاثة أمور صغيرة من نظافة الحساب تستحق المعالجة الآن.</p>
<h3 id="set-alternate-contacts-ضبط-جهات-الاتصال-البديلة"><bdi>Set alternate contacts </bdi>(ضبط جهات الاتصال البديلة)</h3>
<p>تتيح لك AWS تعريف جهات اتصال منفصلة للفوترة والعمليات وإشعارات الأمان.</p>
<p><img src="/arabic-cs-library/images/kinney/7f7d16b68ae5f0ec.webp" alt="قسم جهات الاتصال البديلة وهو يعرض جهات اتصال منفصلة للفوترة والعمليات والأمان."></p>
<p>إذا كان هذا مجرّد حسابك التعليمي الشخصي، فيمكنك تركها فارغة الآن. وإن كان لديك صندوق بريد مشترك للفوترة أو زميل ينبغي أن يتلقى إشعارات الأمان، فاضبطها الآن بينما تتذكر. فمن الأسهل بكثير فعل ذلك في اليوم الأول منه أثناء حادث.</p>
<h3 id="turn-on-cloudtrail-تشغيل-cloudtrail"><bdi>Turn on CloudTrail </bdi>(تشغيل CloudTrail)</h3>
<p>كل حساب AWS جديد لديه بالفعل <strong>event history (سجل الأحداث)</strong> لمدة 90 يومًا لإجراءات الإدارة، ممكّن افتراضيًا. وهذا يكفي لأسئلة «من فعل ماذا؟» الأساسية، لكن 90 يومًا فترة قصيرة ولا يغطّي أحداث مستوى البيانات (مثل قراءات كائنات S3). مكّن <strong>CloudTrail trail (مسار CloudTrail)</strong> على مستوى المؤسسة يكتب إلى S3 bucket الآن، بينما الحساب صغير والأثر ضئيل. ولا يمكنك إعادة بناء إجراءات لم تُسجَّل بأثر رجعي. ويرشدك <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-create-and-update-a-trail.html">دليل بدء CloudTrail</a> خلال مسار لوحة التحكم.</p>
<h3 id="enable-iam-access-to-billing-تمكين-وصول-iam-إلى-الفوترة"><bdi>Enable IAM access to billing </bdi>(تمكين وصول IAM إلى الفوترة)</h3>
<p>افتراضيًا، لا يستطيع IAM users الجدد غالبًا رؤية معلومات الفوترة. ويصبح ذلك مشكلة لاحقًا عندما تحاول إعداد الميزانيات أو فحص الرسوم دون تسجيل الدخول مجددًا كجذر.</p>
<p><img src="/arabic-cs-library/images/kinney/7c2ef8146a2fb34a.webp" alt="قسم إعدادات الفوترة وهو يعرض وصول مستخدمي وأدوار IAM إلى معلومات الفوترة معطّلًا."></p>
<p>انقر <strong>Edit</strong> ومكّن <strong>IAM user and role access to Billing information</strong> قبل أن تتابع. فمستخدم <code>admin</code> المستقبلي يحتاج هذا.</p>
<h3 id="acknowledge-iam-identity-center-then-skip-it-for-now-إقرار-iam-identity-center-ثم-تخطيه-الآن"><bdi>Acknowledge IAM Identity Center, then skip it for now </bdi>(إقرار IAM Identity Center ثم تخطّيه الآن)</h3>
<p>تعرض AWS الآن <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html"><strong>IAM Identity Center</strong></a> بشكل بارز لأنه الحل المفضّل طويل الأمد لوصول القوى العاملة وتسجيل الدخول الموحّد.</p>
<p><img src="/arabic-cs-library/images/kinney/bd072b1c0a5a5c08.webp" alt="صفحة IAM Identity Center الرئيسية وهي تدعوك إلى تمكين مثيل IAM Identity Center."></p>
<p>وهذا اتجاه جيد لفريق. وهو أيضًا نظام إضافي تفهمه في اليوم نفسه الذي ما زلت تتعلم فيه ما هو IAM user أصلًا. وفي هذه الدورة، نبقي نقطة البداية أبسط عن قصد:</p>
<ul>
<li>أنشئ IAM user يوميًا واحدًا لنفسك.</li>
<li>استخدم ذلك المستخدم للوصول إلى لوحة التحكم وإعداد CLI.</li>
<li>تعلّم مفاهيم IAM قبل إضافة أدوات الهوية على مستوى المؤسسة.</li>
</ul>
<blockquote>
<p><strong>توصية 2026</strong></p>
<p>تعلّم الدورة IAM users لأنهم أقصر طريق لفهم نموذج الأذونات. أما في حساب إنتاجي حقيقي، فتوصية 2026 هي تمكين <strong>IAM Identity Center</strong> واستخدام <code>aws configure sso</code> لتسجيل الدخول عبر جلسة SSO قصيرة الأجل بدلًا من إنشاء IAM users بـ access keys طويلة الأجل. ومفاهيم IAM نفسها تنطبق في الأساس — والفرق هو مصدر بيانات الاعتماد. وبمجرد أن تنهي الدورة، يكون <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html">دليل مستخدم AWS IAM Identity Center</a> القراءة التالية الطبيعية.</p>
</blockquote>
<p>سنتحدث عن أنماط طويلة الأمد أفضل لاحقًا. أما الآن، فأقصر طريق لفهم AWS لا يزال هو الأفضل.</p>
<h2 id="create-an-everyday-admin-user-through-a-group-إنشاء-مستخدم-إداري-يومي-عبر-مجموعة"><bdi>Create an everyday admin user through a group </bdi>(إنشاء مستخدم إداري يومي عبر مجموعة)</h2>
<p>ينبغي أن يكون root user قد تقاعد الآن عن الاستخدام اليومي. وتحتاج إلى <strong>IAM user (مستخدم IAM)</strong> منفصل بأذونات إدارية للعمل اليومي.</p>
<p>ملاحظة سريعة قبل أن تتبع لقطات الشاشة أدناه: تعرض اللقطات الحساب واسم المستخدم الذي استخدمته أثناء كتابة هذا الدرس. وللدورة، التزم بالاصطلاحات التي نستخدمها في كل مكان آخر:</p>
<ul>
<li>أنشئ IAM user يوميًا باسم <code>admin</code>.</li>
<li>استخدم معرّف حسابك في عنوان URL لتسجيل الدخول إلى IAM.</li>
</ul>
<h3 id="go-to-iam-الانتقال-إلى-iam"><bdi>Go to IAM </bdi>(الانتقال إلى IAM)</h3>
<p>ابحث عن <strong>IAM</strong> من ترويسة لوحة تحكم AWS وافتح الخدمة.</p>
<p><img src="/arabic-cs-library/images/kinney/5896180f3512b61b.webp" alt="بحث AWS العام وهو يعرض IAM كنتيجة الخدمة الأساسية."></p>
<h3 id="create-an-administrators-group-إنشاء-مجموعة-administrators"><bdi>Create an Administrators group </bdi>(إنشاء مجموعة Administrators)</h3>
<p>قبل أن تنشئ المستخدم، أنشئ <strong>group (مجموعة)</strong> باسم <code>Administrators</code> وارفق سياسة <code>AdministratorAccess</code> المُدارة من AWS بتلك group.</p>
<p><img src="/arabic-cs-library/images/kinney/328a2aa7ee2a3cf4.webp" alt="مسار إنشاء مجموعة مستخدمين في IAM مع اختيار AdministratorAccess في قائمة الأذونات."></p>
<p>هذا شكل بداية أفضل من إرفاق <strong>policy (سياسة)</strong> بالمستخدم مباشرة. فحتى في حساب صغير، يدفعك نحو عادات IAM أنظف:</p>
<ul>
<li>تعيش الأذونات على المجموعات</li>
<li>ينضم المستخدمون إلى المجموعات</li>
<li>يمكنك تحليل الوصول دون التنقيب في مرفقات السياسات لكل مستخدم</li>
</ul>
<h3 id="start-the-user-creation-flow-بدء-مسار-إنشاء-المستخدم"><bdi>Start the user creation flow </bdi>(بدء مسار إنشاء المستخدم)</h3>
<p>بعد أن توجد group، انتقل إلى <strong>Users</strong> وانقر <strong>Create user</strong>.</p>
<p><img src="/arabic-cs-library/images/kinney/3f0d456980e0d399.webp" alt="صفحة مستخدمي IAM بعد إنشاء مجموعة Administrators، مع ظهور زر Create user."></p>
<p>في شاشة تفاصيل المستخدم، أدخل <code>admin</code> كاسم مستخدم، ومكّن وصول لوحة التحكم، واضبط خيارات كلمة المرور التي تريدها.</p>
<p><img src="/arabic-cs-library/images/kinney/9620a219e712e69c.webp" alt="شاشة Specify user details في IAM وهي تعرض تمكين وصول لوحة التحكم وضبط كلمة مرور مخصّصة."></p>
<p>لحسابك التعليمي الشخصي، كلمة مرور مخصّصة مقبولة. ولو كنت تنشئ هذا المستخدم لشخص آخر، فستطلب عادةً إعادة تعيين كلمة المرور عند أول تسجيل دخول.</p>
<h3 id="add-the-user-to-the-group-إضافة-المستخدم-إلى-المجموعة"><bdi>Add the user to the group </bdi>(إضافة المستخدم إلى المجموعة)</h3>
<p>في شاشة الأذونات، اختر <strong>Add user to group</strong> وحدّد group <code>Administrators</code>.</p>
<p><img src="/arabic-cs-library/images/kinney/4b262c2762f76540.webp" alt="شاشة Set permissions مع تحديد مجموعة Administrators ضمن خيار Add user to group."></p>
<p>هنا تتباعد لقطات الشاشة واصطلاحات الدورة عن قصد. فتعرض اللقطة اسم مستخدم حقيقيًا من حسابي. وينبغي أن تنشئ أنت <code>admin</code> وتضيف ذلك المستخدم إلى group <code>Administrators</code>.</p>
<h3 id="review-and-create-المراجعة-والإنشاء"><bdi>Review and create </bdi>(المراجعة والإنشاء)</h3>
<p>تعرض لك AWS بعد ذلك شاشة مراجعة لتؤكد اسم المستخدم وإعداد كلمة مرور لوحة التحكم وإسناد group.</p>
<p><img src="/arabic-cs-library/images/kinney/ec73cd0e48a53916.webp" alt="شاشة Review and create في IAM وهي تعرض اسم المستخدم المحدّد وإسناد مجموعة Administrators."></p>
<p>إذا بدا إسناد group خاطئًا، فأصلحه هنا. فهذا أفضل بكثير من إنشاء المستخدم ثم تنظيف نموذج أذونات سيئ بعد ذلك.</p>
<h3 id="save-the-sign-in-url-حفظ-عنوان-url-لتسجيل-الدخول"><bdi>Save the sign-in URL </bdi>(حفظ عنوان URL لتسجيل الدخول)</h3>
<p>بعد إنشاء المستخدم، تعرض AWS تفاصيل تسجيل الدخول إلى لوحة تحكم IAM.</p>
<p><img src="/arabic-cs-library/images/kinney/1433595e15a5c570.webp" alt="شاشة اكتمال إنشاء المستخدم وهي تعرض عنوان URL لتسجيل الدخول إلى لوحة تحكم IAM واسم المستخدم وتفاصيل كلمة المرور الأولية."></p>
<p>أضف عنوان URL لتسجيل الدخول إلى IAM إلى الإشارات المرجعية. وهو بهذا الشكل:</p>
<pre><code>https://123456789012.signin.aws.amazon.com/console
</code></pre>
<p>من الواضح أن <code>123456789012</code> سيكون <em>شيئًا</em> آخر.</p>
<p>ستستخدم معرّف حسابك، لا المعرّف المعروض في لقطة الشاشة.</p>
<h2 id="sign-in-as-admin-and-repeat-mfa-تسجيل-الدخول-باسم-admin-وتكرار-mfa"><bdi>Sign in as <code>admin</code> and repeat MFA </bdi>(تسجيل الدخول باسم <code>admin</code> وتكرار MFA)</h2>
<p>سجّل الخروج من root user. ثم سجّل الدخول مجددًا باستخدام:</p>
<ul>
<li>معرّف حسابك أو <strong>account alias (الاسم المستعار للحساب)</strong></li>
<li>اسم IAM user وهو <code>admin</code></li>
<li>كلمة المرور التي ضبطتها للتو</li>
</ul>
<p>بمجرد دخولك، كرّر مسار MFA نفسه الذي استخدمته للجذر. افتح تبويب <strong>Security credentials</strong> للمستخدم في IAM، وأسند MFA، وتحقّق من أن تسجيلات الدخول اليومية تتطلب العامل الثاني أيضًا.</p>
<p>في هذه المرحلة، ينبغي أن ينتقل root user إلى وضع <strong>break-glass (الزجاج المكسور)</strong> للطوارئ:</p>
<ul>
<li>احفظ كلمة المرور في password manager</li>
<li>أبقِ MFA مسجّلًا</li>
<li>لا تستخدمه لعمل لوحة التحكم اليومي</li>
<li>لا تستخدمه للوصول عبر CLI</li>
</ul>
<h2 id="verification-التحقق"><bdi>Verification </bdi>(التحقق)</h2>
<p>إذا نجح كل هذا، فينبغي أن يبدو حسابك الآن هكذا:</p>
<ul>
<li>حساب AWS منشأ بعنوان بريد إلكتروني مخصّص</li>
<li>كلمة مرور root user مخزّنة في password manager</li>
<li>MFA ممكّن على root user</li>
<li>جهات الاتصال البديلة مُراجعة أو مهيّأة</li>
<li>وصول مستخدمي وأدوار IAM إلى Billing and Cost Management ممكّن</li>
<li>group <code>Administrators</code> منشأة بـ <code>AdministratorAccess</code></li>
<li>IAM user <code>admin</code> منشأ ومضاف إلى <code>Administrators</code></li>
<li>MFA ممكّن على مستخدم <code>admin</code></li>
<li>عنوان URL لتسجيل الدخول إلى IAM محفوظ في الإشارات المرجعية</li>
<li>تسجيل الدخول بنجاح باسم <code>admin</code></li>
</ul>
<blockquote>
<p><strong>نصيحة</strong></p>
<p>أعدّ <strong>billing alarm (إنذار فوترة)</strong> قبل أن تفعل أي شيء آخر. انتقل إلى <strong>Billing and Cost Management</strong> وأنشئ <strong>budget (ميزانية)</strong> صغيرة. نغطّي المسار الكامل في <a href="https://stevekinney.com/courses/aws/cost-monitoring-and-budget-alarms">مراقبة التكاليف وإنذارات الميزانية</a>، لكن النسخة المختصرة بسيطة: اقضِ خمس دقائق على الـ budgets الآن كي لا تقضي خمس ساعات تشرح فاتورة مفاجئة لاحقًا.</p>
</blockquote>
<h2 id="common-failure-modes-أنماط-الفشل-الشائعة"><bdi>Common failure modes </bdi>(أنماط الفشل الشائعة)</h2>
<ul>
<li><strong>تستمر في استخدام root user لأنه يعمل أصلًا:</strong> توقّف. root user لإدارة الحساب في حالات الطوارئ، لا لعمل CLI أو لوحة التحكم اليومي.</li>
<li><strong>تتخطّى MFA لأن هذا «مجرد حساب تجريبي»:</strong> الحسابات التجريبية لا تزال تولّد فواتير، ولا تزال تصبح إنتاجية بشكل مفاجئ أكثر مما تتوقع.</li>
<li><strong>تنشئ الحساب ببريد شخصي لا تتحكم فيه على المدى الطويل:</strong> يحوّل ذلك أعمال الاستعادة والفوترة الأساسية إلى حادث مستقبلي.</li>
</ul>
<p>أصبح لديك الآن حساب AWS مؤمّنًا بشكل صحيح. root user مقفل بـ MFA ويجمع الغبار. ومستخدم <code>admin</code> لديك جاهز للاستخدام اليومي. بعد ذلك، سنبني نموذجًا ذهنيًا لـ IAM لتفهم ما أعددته للتو ولماذا يهم.</p>
`,o={book:e,chapter:"aws",chapterTitle:n,slug:t,title:i,headings:r,html:a};export{e as book,s as chapter,n as chapterTitle,o as default,r as headings,a as html,t as slug,i as title};
