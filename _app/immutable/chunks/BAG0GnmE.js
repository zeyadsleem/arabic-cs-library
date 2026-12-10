const s="500-lines",a="cluster",n="التجميع بالتوافق",l="index",e="Introduction (التجميع بالتوافق)",p=[{depth:2,id:"introduction-مقدمة",text:"Introduction (مقدّمة)"},{depth:2,id:"motivating-example-مثال-تحفيزي",text:"Motivating Example (مثال تحفيزي)"},{depth:2,id:"distributed-state-machines-آلات-الحالة-الموزعة",text:"Distributed State Machines (آلات الحالة الموزّعة)"},{depth:2,id:"consensus-by-paxos-التوافق-عبر-paxos",text:"Consensus by Paxos (التوافق عبر Paxos)"},{depth:3,id:"simple-paxos-paxos-البسيط",text:"Simple Paxos (Paxos البسيط)"},{depth:3,id:"multi-paxos",text:"Multi-Paxos"},{depth:3,id:"paxos-made-pretty-hard-paxos-المصعب",text:"Paxos Made Pretty Hard (Paxos المصعَّب)"},{depth:2,id:"introducing-cluster-تقديم-cluster",text:"Introducing Cluster (تقديم Cluster)"},{depth:3,id:"types-and-constants-الأنواع-والثوابت",text:"Types and Constants (الأنواع والثوابت)"},{depth:3,id:"component-model-نموذج-المكونات",text:"Component Model (نموذج المكوّنات)"},{depth:3,id:"application-interface-واجهة-التطبيق",text:"Application Interface (واجهة التطبيق)"},{depth:3,id:"role-classes-أصناف-الأدوار",text:"Role Classes (أصناف الأدوار)"},{depth:3,id:"summary-خلاصة",text:"Summary (خلاصة)"},{depth:2,id:"network",text:"Network"},{depth:2,id:"debugging-support",text:"Debugging Support"},{depth:2,id:"testing",text:"Testing"},{depth:2,id:"power-struggles-صراع-السلطة",text:"Power Struggles (صراع السلطة)"},{depth:2,id:"further-extensions-امتدادات-أخرى",text:"Further Extensions (امتدادات أخرى)"},{depth:3,id:"catching-up-اللحاق-بالركب",text:"Catching Up (اللحاق بالركب)"},{depth:3,id:"consistent-memory-usage-استخدام-الذاكرة-المتسق",text:"Consistent Memory Usage (استخدام الذاكرة المتّسق)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],t=`<p><em>داستن مطوّر برمجيات مفتوحة المصدر ومهندس إصدارات في موزيلا. عمل على مشاريع متنوّعة كتظام إعدادات مضيف في Puppet، وإطار عمل ويب مبني على Flask، واختبارات وحدات لإعدادات الجُدُر النارية، وإطار تكامل مستمر في Python التوأم. تجده على GitHub باسم <a href="http://github.com/djmitche">@djmitche</a> أو على <a href="https://github.com/aosabook/500lines/blob/master/mailto:dustin@mozilla.com">dustin@mozilla.com</a>.</em></p>
<h2 id="introduction-مقدمة"><bdi>Introduction </bdi>(مقدّمة)</h2>
<p>في هذا الفصل، سنستكشف تنفيذ بروتوكول شبكي مصمَّم لدعم الحوسبة الموزّعة الموثوقة. وقد يكون من الصعب تنفيذ بروتوكولات الشبكة تنفيذاً صحيحاً، لذا سننظر في بعض التقنيات لتقليل الأخطاء وللالتقاط ما تبقى منها وإصلاحه. كما يتطلّب بناء برمجيات موثوقة بدورها بعض التقنيات الخاصة في التطوير والتنقيح.</p>
<h2 id="motivating-example-مثال-تحفيزي"><bdi>Motivating Example </bdi>(مثال تحفيزي)</h2>
<p>يركّز هذا الفصل على تنفيذ البروتوكول، لكن دعنا نتأمّل، كمثال تحفيزي، خدمة بسيطة لإدارة الحسابات المصرفية. في هذه الخدمة، لكل حساب رصيد حالي ويُعرَّف برقم حساب. يصل إليها المستخدمون بطلب عمليات مثل «إيداع» أو «تحويل» أو «جلب الرصيد». وتعمل عملية «التحويل» على حسابين في الوقت نفسه - حساب المصدر وحساب الوجهة - ويجب رفضها إذا كان رصيد حساب المصدر منخفضاً جداً.</p>
<p>إن كانت الخدمة مستضافة على خادم واحد، فتنفيذ ذلك سهل: استخدم قفلاً (lock) للتأكّد من أن عمليات التحويل لا تعمل على التوازي، وتحقّق من رصيد حساب المصدر داخل تلك الدالة. لكن لا يمكن المصرفي الاعتماد على خادم واحد لأرصدة حساباته الحرجة. بدلاً من ذلك، تكون الخدمة <em>موزَّعة</em> على عدة خوادم، يعمل كل منها نسخة منفصلة من الشيفرة نفسها بالضبط. ويمكن للمستخدمين عندئذٍ الاتصال بأي خادم لتنفيذ عملية.</p>
<p>في تنفيذي ساذج للمعالجة الموزّعة، سيحتفظ كل خادم بنسخة محلية من رصيد كل حساب. وسيعالج أي عمليات يتلقّاها، ويرسل تحديثات لأرصدة الحسابات إلى الخوادم الأخرى. لكن هذا النهج يقدّم وضع فشل خطيراً: إذا عالج خادمان عمليات للحساب نفسه في الوقت نفسه، فأي رصيد جديد هو الصحيح؟ وحتى لو تبادل الخوادم العمليات فيما بينها بدلاً من الأرصدة، فإن تحولين متزامنين من حساب واحد قد يُفرِغان الحساب إلى ما دون الصفر.</p>
<p>في جوهرها، تحدث هذه الإخفاقات عندما تستخدم الخوادم حالتها المحلية لتنفيذ العمليات، دون التأكّد أولاً من أن الحالة المحلية تطابق الحالة على الخوادم الأخرى. فمثلاً، تخيّل أن الخادم A يتلقّى عملية تحويل من الحساب 101 إلى الحساب 202، بينما يكون الخادم B قد عالج بالفعل تحويلاً آخر لرصيد الحساب 101 كاملاً إلى الحساب 202، دون أن يكون قد أخبر الخادم A بعد. الحالة المحلية على الخادم A تختلف عن نظيرتها على الخادم B، لذا يسمح الخادم A خطأً بإتمام التحويل، رغم أن النتيجة هي سحب رصيد الحساب 101 إلى ما دون الصفر.</p>
<h2 id="distributed-state-machines-آلات-الحالة-الموزعة"><bdi>Distributed State Machines </bdi>(آلات الحالة الموزّعة)</h2>
<p>تُسمّى التقنية التي تتجنّب هذه المشاكل «آلة حالة موزّعة» (distributed state machine). والفكرة أن كل خادم ينفّذ آلة حالة حتمية (deterministic) نفسها تماماً على المدخلات نفسها تماماً. وبطبيعة آلات الحالة، سي يرى كل خادم المخرجات نفسها تماماً. وتمثّل عمليات مثل «التحويل» أو «جلب الرصيد»، مع وسائطها (أرقام الحسابات والمبالغ)، المدخلات الخاصة بآلة الحالة.</p>
<p>آلة الحالة لهذا التطبيق بسيطة:</p>
<pre><code class="language-python">    <span class="hljs-keyword">def</span> <span class="hljs-title function_">execute_operation</span>(<span class="hljs-params">state, operation</span>):
        <span class="hljs-keyword">if</span> operation.name == <span class="hljs-string">&#x27;deposit&#x27;</span>:
            <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> verify_signature(operation.deposit_signature):
                <span class="hljs-keyword">return</span> state, <span class="hljs-literal">False</span>
            state.accounts[operation.destination_account] += operation.amount
            <span class="hljs-keyword">return</span> state, <span class="hljs-literal">True</span>
        <span class="hljs-keyword">elif</span> operation.name == <span class="hljs-string">&#x27;transfer&#x27;</span>:
            <span class="hljs-keyword">if</span> state.accounts[operation.source_account] &lt; operation.amount:
                <span class="hljs-keyword">return</span> state, <span class="hljs-literal">False</span>
            state.accounts[operation.source_account] -= operation.amount
            state.accounts[operation.destination_account] += operation.amount
            <span class="hljs-keyword">return</span> state, <span class="hljs-literal">True</span>
        <span class="hljs-keyword">elif</span> operation.name == <span class="hljs-string">&#x27;get-balance&#x27;</span>:
            <span class="hljs-keyword">return</span> state, state.accounts[operation.account]
</code></pre>
<p>لاحظ أن تنفيذ عملية «جلب الرصيد» لا يعدّل الحالة، لكنه مع ذلك منفَّذ كانتقال حالة. وهذا يضمن أن الرصيد المُرجَع هو أحدث معلومة في مجموعة الخوادم (cluster)، وليس مستمدّاً من الحالة المحلية (والتي قد تكون قديمة) على خادم واحد.</p>
<p>قد يبدو هذا مختلفاً عن آلة الحالة المعتادة التي ستتعلّمها في دورة علوم حاسوب. فبدلاً من مجموعة منتهية من الحالات المسمّاة ذات انتقالات موسومة، تكون حالة هذه الآلة هي مجموعة أرصدة الحسابات، لذا فهناك عدد لا نهائي من الحالات الممكنة. ومع ذلك، تنطبق القواعد المعتادة لآلات الحالة الحتمية: البدء بالحالة نفسها ومعالجة العمليات نفسها سينتج دائماً المخرجات نفسها.</p>
<p>إذن، تقنية آلة الحالة الموزّعة تضمن أن العمليات نفسها تحدث على كل مضيف. لكن المشكلة تبقى في ضمان أن يتفق كل خادم على مدخلات آلة الحالة. وهذه مسألة <em>توافق</em> (consensus)، وسنعالجها باستخدام اشتقاق من خوارزمية Paxos.</p>
<h2 id="consensus-by-paxos-التوافق-عبر-paxos"><bdi>Consensus by Paxos </bdi>(التوافق عبر Paxos)</h2>
<p>صَفَ Leslie Lamport خوارزمية Paxos في ورقة خيالية، قُدِّمت أول مرة عام 1990 ونُشرت في النهاية عام 1998، بعنوان «البرلمان بدوام جزئي»<sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup>. وتتضمّن ورقة Lamport تفصيلاً أكبر بكثير مما سنُغوص فيه هنا، وهي قراءة ممتعة. وتصف المراجع في نهاية الفصل بعض امتدادات الخوارزمية التي تبنّينا عليها في هذا التنفيذ.</p>
<p>تقدّم أبسط صيغة لـ Paxos طريقةً لمجموعة من الخوادم للاتفاق على قيمة واحدة، إلى الأبد. وتبني Multi-Paxos على هذه الأساس بالتّفق على تسلسل مرقّم من الوقائع، واحداً تلو الآخر. ولتنفيذ آلة حالة موزّعة، نستخدم Multi-Paxos للاتفاق على كل مُدخَل من مُدخلات آلة الحالة، ثم ننفّذها بالتسلسل.</p>
<h3 id="simple-paxos-paxos-البسيط"><bdi>Simple Paxos </bdi>(Paxos البسيط)</h3>
<p>لنبدأ إذن بـ «Paxos البسيط»، المعروف أيضاً ببروتوكول Synod، الذي يوفّر طريقة للاتفاق على قيمة واحدة لا يمكن أن تتغيّر أبداً. واسم Paxos يأتي من الجزيرة الخيالية في «البرلمان بدوام جزئي»، حيث يصوّت المشرّعون على التشريعات عبر عملية سماّاها Lamport بروتوكول Synod.</p>
<p>الخوارزمية لبنة بناء لخوارزميات أعقد، كما سنرى أدناه. والقيمة الوحيدة التي سنتفق عليها في هذا المثال هي أول معاملة يعالجها مصرفنا الافتراضي. فبينما سيعالج المصرف المعاملات كل يوم، فإن أول معاملة ستحدث مرة واحدة فقط ولن تتغيّر أبداً، ولذلك يمكننا استخدام Paxos البسيط للاتفاق على تفاصيلها.</p>
<p>يعمل البروتوكول عبر سلسلة من جولات الاقتراع (ballots)، يقود كل منها عضو واحد من مجموعة الخوادم، ويُسمّى مقدِّم الاقتراع (proposer). ولكل جولة اقتراع رقم اقتراع فريد قائم على عدد صحيح وهوية مقدّم الاقتراع. والهدف من المقدّم أن يحصل على قبول عدد من أعضاء مجموعة الخوادم، مجتمعين بصفتهم قابلين للقبول (acceptors)، لقيمته، لكن فقط إذا لم تكن هناك قيمة أخرى قد حُسمت بالفعل.</p>
<p><img src="/arabic-cs-library/images/500-lines/cluster-0-ballot.webp" alt="جولة اقتراع"></p>
<p>تبدأ جولة الاقتراع بأن يرسل المقدّم رسالة <code>Prepare</code> تحمل رقم الاقتراع <em>N</em> إلى القابلين للقبول وينتظر أن يسمع منهم الأغلبية (ballot.)</p>
<p>وتُعدّ رسالة <code>Prepare</code> طلباً للقيمة المقبولة (إن وُجدت) ذات أعلى رقم اقتراع أصغر من <em>N</em>. ويستجيب القابلون للقبول برسالة <code>Promise</code> تتضمّن أي قيمة سبق أن قبلوها، مع وعد بألّا يقبلوا في المستقبل أي جولة اقتراع رقمها أصغر من <em>N</em>. وإذا كان القابل للقبول قد وعد مسبقاً برقم اقتراع أكبر، فإنه يدرج ذلك الرقم في <code>Promise</code>، مما يدل على أن المقدّم قد سبقَه غيره. وفي هذه الحالة تكون جولة الاقتراع قد انتهت، لكن يبقى للمقدّم أن يحاول مرة أخرى في جولة أخرى (لكن برقم اقتراع أكبر).</p>
<p>وحين يسمع المقدّم ردوداً من أغلبية القابلين للقبول، يرسل رسالة <code>Accept</code> تتضمّن رقم الاقتراع والقيمة إلى جميع القابلين للقبول. فإن لم يتلقَّ المقدّم أي قيمة موجودة من أي قابل للقبول، فإنه يرسل قيمته التي يريدها. وإلا فإنه يرسل القيمة الواردة في الوعد ذو الرقم الأعلى.</p>
<p>ما لم يكن في ذلك انتهاك لوعد، يسجّل كل قابل للقبول القيمة الواردة في رسالة <code>Accept</code> على أنها مقبولة ويرد برسالة <code>Accepted</code>. وتصبح جولة الاقتراع مكتملة وتُحسم القيمة حين يسمع المقدّم رقم جولته من أغلبية القابلين للقبول.</p>
<p>والعودة إلى المثال، لن تكون هناك أي قيمة أخرى مقبولة في البداية، لذا سيرد جميع القابلين للقبول برسالة <code>Promise</code> بلا قيمة، ويرسل المقدّم رسالة <code>Accept</code> تتضمّن قيمته، لنقل:</p>
<pre><code class="language-python">    operation(name=<span class="hljs-string">&#x27;deposit&#x27;</span>, amount=<span class="hljs-number">100.00</span>, destination_account=<span class="hljs-string">&#x27;Mike DiBernardo&#x27;</span>)
</code></pre>
<p>إذا بدأ مقدّم آخر لاحقاً جولة اقتراع برقم اقتراع أصغر وبعملية مختلفة (لنقل تحويلاً إلى حساب <code>'Dustin J. Mitchell'</code>)، فسيرفض القابلون للقبول ببساطة قبولها. أما إذا كانت تلك الجولة تحمل رقم اقتراع أكبر، فستخبر رسالة <code>Promise</code> القادمة من القابلين للقبول المقدّم بعملية إيداع مايكل بمبلغ 100.00 دولار، وسيرسل المقدّم تلك القيمة في رسالة <code>Accept</code> بدلاً من التحويل إلى داستن. وستُقبَل جولة الاقتراع الجديدة، لكن لصالح القيمة نفسها التي افترضتها جولة الاقتراع الأولى.</p>
<p>في الواقع، لن يسمح البروتوكول أبداً بحسم قيمتين مختلفتين، حتى لو تداخلت جولات الاقتراع أو تأخّرت الرسائل أو فشل عدد قليل من القابلين للقبول.</p>
<p>حين يقدّم عدة مقدّمين جولات اقتراع في الوقت نفسه، من السهل ألا تُقبَل أيّ من الجولتين. عندئذٍ يعيد المقدّمان تقديم اقتراحيهما، ونأمل أن يفوز أحدهما، لكن التجمّد (deadlock) قد يستمر إلى ما لا نهاية إذا كان التوقيت مناسباً تماماً.</p>
<p>تأمّل تسلسل الأحداث التالي:</p>
<ul>
<li>يؤدّي المقدّم A مرحلة <code>Prepare</code>/<code>Promise</code> لجولة الاقتراع رقم 1.</li>
<li>قبل أن يتمكّن المقدّم A من جعل اقتراحه مقبولاً، يؤدّي المقدّم B مرحلة \\newline <code>Prepare</code>/<code>Promise</code> لجولة الاقتراع رقم 2.</li>
<li>حين يرسل المقدّم A أخيراً رسالة <code>Accept</code> برقم الاقتراع 1، يرفضها القابلون للقبول لأنهم وعدوا فعلاً برقم الاقتراح 2.</li>
<li>يتفاعل المقدّم A فوراً بإرسال <code>Prepare</code> برقم اقتراع أعلى (3)، قبل أن يتمكّن المقدّم B من إرسال رسالة <code>Accept</code> الخاصة به.</li>
<li>تُرفض <code>Accept</code> التالية للمقدّم B، وتتكرّر العملية.</li>
</ul>
<p>مع توقيت محظوظ المعاكس - وهو أشيع على الاتصالات بعيدة المدى حيث يكون الوقت بين إرسال الرسالة وتلقّي الرد طويلاً - يمكن أن يستمر هذا التجمّد (deadlock) لجولات عديدة.</p>
<h3 id="multi-paxos">Multi-Paxos</h3>
<p>الوصول إلى توافق على قيمة ساكنة واحدة ليس ذا فائدة كبيرة بحد ذاته. فالأنظمة المُجمَّعة (clustered) مثل خدمة الحسابات المصرفية تريد أن تتفق على حالة بعينها (أرصدة الحسابات) تتغيّر مع الزمن. ونستخدم Paxos للاتفاق على كل عملية، باعتبارها انتقالاً في آلة الحالة.</p>
<p>Multi-Paxos هو، في فعليته، تسلسل من نسخ Paxos البسيطة (خانات/ slots) مرقّمة بالتسلسل. ويُسنَد لكل انتقال حالة «رقم خانة»، وينفّذ كل عضو في المجموعة الانتقالات بترتيب عددي صارم. ولتغيير حالة المجموعة (لتنفيذ عملية تحويل مثلاً)، نحاول تحقيق التوافق على تلك العملية في الخانة التالية. وبعبارات ملموسة، يعني هذا إضافة رقم خانة إلى كل رسالة، مع تتبّع كل حالة البروتوكول على أساس لكل خانة على حدة.</p>
<p>تشغيل Paxos لكل خانة، بما يتطلّبه من ذهاب وإياب لا يقلّ عن جولتين، سيكون بطيئاً أكثر من اللازم. ويحسّن Multi-Paxos الأداء باستخدام مجموعة أرقام الاقتراع نفسها لكل الخانات، وبإجراء مرحلة <code>Prepare</code>/<code>Promise</code> لكل الخانات دفعة واحدة.</p>
<h3 id="paxos-made-pretty-hard-paxos-المصعب"><bdi>Paxos Made Pretty Hard </bdi>(Paxos المصعَّب)</h3>
<p>تنفيذ Multi-Paxos في برمجيات عملية مشهود بالصعوبة، وقد أنتج عدد من الأوراق البحثية الذي يسخر من «Paxos Made Simple» لريفس، بعناوين مثل «Paxos Made Practical».</p>
<p>أولاً، يمكن أن تُصبح مشكلة تعدّد المقدّمين الموصوفة أعلاه مشكلة حقيقية في بيئة مزدحمة، إذ يحاول كل عضو في المجموعة جعل عملية آلة الحالة الخاصة به محسومة في كل خانة. والحل هو انتخاب «قائد» (leader) مسؤول عن تقديم جولات الاقتراع لكل خانة. وتُرسل عندئذٍ عُقد المجموعة الأخرى كل عملياتها الجديدة إلى القائد لتنفيذها. وهكذا، في التشغيل الطبيعي بقائد واحد فقط، لا تحدث تعارضات في جولات الاقتراع.</p>
<p>يمكن أن تعمل مرحلة <code>Prepare</code>/<code>Promise</code> كنوع من انتخاب القائد: وأي عضو في المجموعة يملك رقم الاقتراع الذي وُعد به في الآخرة يُعدّ القائد. وعندئذٍ يبقى للقائد أن ينفّذ مرحلة <code>Accept</code>/<code>Accepted</code> مباشرةً دون تكرار المرحلة الأولى. وكما سنرى أدناه، فإن انتخاب القائد أمر معقّد في الواقع.</p>
<p>على الرغم من أن Paxos البسيط يضمن أن المجموعة لن تصل إلى قرارات متعارضة، فإنه لا يستطيع ضمان أن أي قرار سيُتَّخذ. فمثلاً، إذا فُقدت رسالة <code>Prepare</code> الأولية ولم تصل إلى القابلين للقبول، فإن المقدّم سينتظر رسالة <code>Promise</code> لن تصل أبداً. وإصلاح هذا يستلزم إعادة إرسال منسّقة بعناية: بقدر يكفي لتحقيق التقدّم في النهاية، لا بقدر يغرق المجموعة في عاصفة من الحزم.</p>
<p>وتتمثّل مشكلة أخرى في نشر القرارات. فبثّ بسيط لرسالة <code>Decision</code> سيفي بالغرض في الحالة العادية. لكن إذا فُقدت الرسالة، فقد تبقى عقدة ما جاهلة بالقرار بشكل دائم وعاجزة عن تطبيق انتقالات آلة الحالة للخانات اللاحقة. ولذلك يحتاج التنفيذ إلى آلية لمشاركة معلومات عن المقترحات المحسومة.</p>
<p>أما استخدامنا لآلة حالة موزّعة فيقدّم تحدّياً مثيراً للاهتمام آخر: بدء التشغيل. فحين تبدأ عقدة جديدة، عليها أن تلحق بالحالة القائمة للمجموعة. ورغم أنها تستطيع أن تفعل ذلك بلحاق القرارات الخاصة بكل الخانات منذ الخانة الأولى، فإن هذا في مجموعة ناضجة قد يشمل ملايين الخانات. وإضافةً إلى ذلك، نحتاج إلى بعض طريقة لتهيئة مجموعة جديدة.</p>
<p>لكننا كفاية عن النظرية والخوارزميات - فلننظر إلى الشيفرة.</p>
<h2 id="introducing-cluster-تقديم-cluster"><bdi>Introducing Cluster </bdi>(تقديم Cluster)</h2>
<p>تنفّذ مكتبة <em>Cluster</em> في هذا الفصل صيغة مبسّطة من Multi-Paxos. وقد صُمّمت بوصفها مكتبة لتوفير خدمة توافق لتطبيق أكبر.</p>
<p>سيعتمد مستخدمو هذه المكتبة على صحّتها، لذا من المهم تنظيم الشيفرة بحيث نتمكّن من رؤية - واختبار - تطابقها مع المواصفة. للبروتوكولات المعقّدة أن تُظهر إخفاقات معقّدة، ولذلك سنبني دعماً لإعادة إنتاج الإخفاقات النادرة وتنقيحها.</p>
<p>التنفيذ في هذا الفصل هو شيفرة إثبات للمفهوم (proof-of-concept): كافية لبيان أن المفهوم الأساسي عملي، لكنها تفتقر إلى كل التجهيزات المطلوبة للاستخدام في الإنتاج. وقد رُتّبت الشيفرة بحيث يمكن إضافة تلك التجهيزات لاحقاً بأقل تغيير ممكن في التنفيذ الأساسي.</p>
<p>لنبدأ.</p>
<h3 id="types-and-constants-الأنواع-والثوابت"><bdi>Types and Constants </bdi>(الأنواع والثوابت)</h3>
<p>يستخدم بروتوكول Cluster خمسة عشر نوعاً مختلفاً من الرسائل، كلٌّ منها معرَّف كـ <a href="https://docs.python.org/3/library/collections.html"><code>namedtuple</code></a> في Python.</p>
<pre><code class="language-python">    Accepted = namedtuple(<span class="hljs-string">&#x27;Accepted&#x27;</span>, [<span class="hljs-string">&#x27;slot&#x27;</span>, <span class="hljs-string">&#x27;ballot_num&#x27;</span>])
    Accept = namedtuple(<span class="hljs-string">&#x27;Accept&#x27;</span>, [<span class="hljs-string">&#x27;slot&#x27;</span>, <span class="hljs-string">&#x27;ballot_num&#x27;</span>, <span class="hljs-string">&#x27;proposal&#x27;</span>])
    Decision = namedtuple(<span class="hljs-string">&#x27;Decision&#x27;</span>, [<span class="hljs-string">&#x27;slot&#x27;</span>, <span class="hljs-string">&#x27;proposal&#x27;</span>])
    Invoked = namedtuple(<span class="hljs-string">&#x27;Invoked&#x27;</span>, [<span class="hljs-string">&#x27;client_id&#x27;</span>, <span class="hljs-string">&#x27;output&#x27;</span>])
    Invoke = namedtuple(<span class="hljs-string">&#x27;Invoke&#x27;</span>, [<span class="hljs-string">&#x27;caller&#x27;</span>, <span class="hljs-string">&#x27;client_id&#x27;</span>, <span class="hljs-string">&#x27;input_value&#x27;</span>])
    Join = namedtuple(<span class="hljs-string">&#x27;Join&#x27;</span>, [])
    Active = namedtuple(<span class="hljs-string">&#x27;Active&#x27;</span>, [])
    Prepare = namedtuple(<span class="hljs-string">&#x27;Prepare&#x27;</span>, [<span class="hljs-string">&#x27;ballot_num&#x27;</span>])
    Promise = namedtuple(<span class="hljs-string">&#x27;Promise&#x27;</span>, [<span class="hljs-string">&#x27;ballot_num&#x27;</span>, <span class="hljs-string">&#x27;accepted_proposals&#x27;</span>])
    Propose = namedtuple(<span class="hljs-string">&#x27;Propose&#x27;</span>, [<span class="hljs-string">&#x27;slot&#x27;</span>, <span class="hljs-string">&#x27;proposal&#x27;</span>])
    Welcome = namedtuple(<span class="hljs-string">&#x27;Welcome&#x27;</span>, [<span class="hljs-string">&#x27;state&#x27;</span>, <span class="hljs-string">&#x27;slot&#x27;</span>, <span class="hljs-string">&#x27;decisions&#x27;</span>])
    Decided = namedtuple(<span class="hljs-string">&#x27;Decided&#x27;</span>, [<span class="hljs-string">&#x27;slot&#x27;</span>])
    Preempted = namedtuple(<span class="hljs-string">&#x27;Preempted&#x27;</span>, [<span class="hljs-string">&#x27;slot&#x27;</span>, <span class="hljs-string">&#x27;preempted_by&#x27;</span>])
    Adopted = namedtuple(<span class="hljs-string">&#x27;Adopted&#x27;</span>, [<span class="hljs-string">&#x27;ballot_num&#x27;</span>, <span class="hljs-string">&#x27;accepted_proposals&#x27;</span>])
    Accepting = namedtuple(<span class="hljs-string">&#x27;Accepting&#x27;</span>, [<span class="hljs-string">&#x27;leader&#x27;</span>])
</code></pre>
<p>يساعد استخدام الصفوف المسمّاة (named tuples) لوصف كل نوع من الرسائل في إبقاء الشيفرة نظيفة ويساعد على تجنّب بعض الأخطاء البسيطة. فباني الصف المسمّى سيرفع استثناءً إن لم تُعطَ الصفات الدقيقة تماماً، ما يجعل الأخطاء الإملائية بارزة. كما تُنسَّق هذه الصفوف بنفسها في رسائل السجل، وكميزة إضافية لا تستهلك من الذاكرة بقدر ما يستهلكه القاموس (dictionary).</p>
<p>وإنشاء رسالة أمر بديهي بطبع:</p>
<pre><code class="language-python">    msg = Accepted(slot=<span class="hljs-number">10</span>, ballot_num=<span class="hljs-number">30</span>)
</code></pre>
<p>وتكون حقول تلك الرسالة متاحة بأقل قدر ممكن من الكتابة الإضافية:</p>
<pre><code class="language-python">    got_ballot_num = msg.ballot_num
</code></pre>
<p>وسنرى ما تعنيه هذه الرسائل في الأقسام التالية. وتقدّم الشيفرة أيضاً بعض الثوابت، معظمها يعرّف مهلاً زمنية لرسائل مختلفة:</p>
<pre><code class="language-python">    JOIN_RETRANSMIT = <span class="hljs-number">0.7</span>
    CATCHUP_INTERVAL = <span class="hljs-number">0.6</span>
    ACCEPT_RETRANSMIT = <span class="hljs-number">1.0</span>
    PREPARE_RETRANSMIT = <span class="hljs-number">1.0</span>
    INVOKE_RETRANSMIT = <span class="hljs-number">0.5</span>
    LEADER_TIMEOUT = <span class="hljs-number">1.0</span>
    NULL_BALLOT = Ballot(-<span class="hljs-number">1</span>, -<span class="hljs-number">1</span>)  <span class="hljs-comment"># sorts before all real ballots</span>
    NOOP_PROPOSAL = Proposal(<span class="hljs-literal">None</span>, <span class="hljs-literal">None</span>, <span class="hljs-literal">None</span>)  <span class="hljs-comment"># no-op to fill otherwise empty slots</span>
</code></pre>
<p>وأخيراً، يستخدم Cluster نوعَي بيانات سُمّيا بحيث بحيث يطابقان وصف البروتوكول:</p>
<pre><code class="language-python">    Proposal = namedtuple(<span class="hljs-string">&#x27;Proposal&#x27;</span>, [<span class="hljs-string">&#x27;caller&#x27;</span>, <span class="hljs-string">&#x27;client_id&#x27;</span>, <span class="hljs-string">&#x27;input&#x27;</span>])
    Ballot = namedtuple(<span class="hljs-string">&#x27;Ballot&#x27;</span>, [<span class="hljs-string">&#x27;n&#x27;</span>, <span class="hljs-string">&#x27;leader&#x27;</span>])
</code></pre>
<h3 id="component-model-نموذج-المكونات"><bdi>Component Model </bdi>(نموذج المكوّنات)</h3>
<p>يحدّ البشر بما نستطيع حمله في ذاكرتهم العاملة. فنحن لا نستطيع أن نستنتج تنفيذ Cluster كله دفعة واحدة - فهو كثير جداً - ومن السهل أن تفوتنا تفاصيل. ولأسباب مشابهة، يصعب اختبار قواعد الشيفرة الكبيرة الأحادية: إذ يجب على حالات الاختبار أن تتعامل مع قطع متحرّكة كثيرة وهي هشّة، وتفشل عند أي تغيير تقريباً في الشيفرة.</p>
<p>ولتشجيع قابلية الاختبار وإبقاء الشيفرة مقروءة، نقسّم Cluster إلى حفنة من الأصناف (classes) المطابقة للأدوار الموصوفة في البروتوكول. وكل منها صنف فرعي من <code>Role</code>.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Role</span>(<span class="hljs-title class_ inherited__">object</span>):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, node</span>):
        <span class="hljs-variable language_">self</span>.node = node
        <span class="hljs-variable language_">self</span>.node.register(<span class="hljs-variable language_">self</span>)
        <span class="hljs-variable language_">self</span>.running = <span class="hljs-literal">True</span>
        <span class="hljs-variable language_">self</span>.logger = node.logger.getChild(<span class="hljs-built_in">type</span>(<span class="hljs-variable language_">self</span>).__name__)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">set_timer</span>(<span class="hljs-params">self, seconds, callback</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.node.network.set_timer(<span class="hljs-variable language_">self</span>.node.address, seconds,
                                           <span class="hljs-keyword">lambda</span>: <span class="hljs-variable language_">self</span>.running <span class="hljs-keyword">and</span> callback())

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">stop</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.running = <span class="hljs-literal">False</span>
        <span class="hljs-variable language_">self</span>.node.unregister(<span class="hljs-variable language_">self</span>)
</code></pre>
<p>تُلحم مجموعة الأدوار التي تمتلكها عقدة المجموعة معاً بواسطة الصنف <code>Node</code>، الذي يمثّل عقدة واحدة على الشبكة. وتُضاف الأدوار إلى العقدة وتُزال منها مع تقدّم التنفيذ. أما الرسائل التي تصل إلى العقدة فتُمرَّر إلى جميع الأدوار النشطة، مع استدعاء دالة اسمها اسم نوع الرسالة مع بادئة <code>do_</code>. وتتلقّى دوال <code>do_</code> هذه صفات الرسالة كوسائط مسمّاة لسهولة الوصول. ويوفّر الصنف <code>Node</code> أيضاً دالة <code>send</code> للراحة، مستخدماً <code>functools.partial</code> لتزويد بعض الوسائط إلى الدوال نفسها في الصنف <code>Network</code>.</p>
<pre><code class="language-python">
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Node</span>(<span class="hljs-title class_ inherited__">object</span>):
    unique_ids = itertools.count()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, network, address</span>):
        <span class="hljs-variable language_">self</span>.network = network
        <span class="hljs-variable language_">self</span>.address = address <span class="hljs-keyword">or</span> <span class="hljs-string">&#x27;N%d&#x27;</span> % <span class="hljs-variable language_">self</span>.unique_ids.<span class="hljs-built_in">next</span>()
        <span class="hljs-variable language_">self</span>.logger = SimTimeLogger(
            logging.getLogger(<span class="hljs-variable language_">self</span>.address), {<span class="hljs-string">&#x27;network&#x27;</span>: <span class="hljs-variable language_">self</span>.network})
        <span class="hljs-variable language_">self</span>.logger.info(<span class="hljs-string">&#x27;starting&#x27;</span>)
        <span class="hljs-variable language_">self</span>.roles = []
        <span class="hljs-variable language_">self</span>.send = functools.partial(<span class="hljs-variable language_">self</span>.network.send, <span class="hljs-variable language_">self</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">register</span>(<span class="hljs-params">self, roles</span>):
        <span class="hljs-variable language_">self</span>.roles.append(roles)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">unregister</span>(<span class="hljs-params">self, roles</span>):
        <span class="hljs-variable language_">self</span>.roles.remove(roles)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">receive</span>(<span class="hljs-params">self, sender, message</span>):
        handler_name = <span class="hljs-string">&#x27;do_%s&#x27;</span> % <span class="hljs-built_in">type</span>(message).__name__

        <span class="hljs-keyword">for</span> comp <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.roles[:]:
            <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> <span class="hljs-built_in">hasattr</span>(comp, handler_name):
                <span class="hljs-keyword">continue</span>
            comp.logger.debug(<span class="hljs-string">&quot;received %s from %s&quot;</span>, message, sender)
            fn = <span class="hljs-built_in">getattr</span>(comp, handler_name)
            fn(sender=sender, **message._asdict())
    
</code></pre>
<h3 id="application-interface-واجهة-التطبيق"><bdi>Application Interface </bdi>(واجهة التطبيق)</h3>
<p>ينشئ التطبيق كائن <code>Member</code> ويشغّله على كل عضو في مجموعة الخوادم، موفّراً آلة حالة خاصة بالتطبيق وقائمة بالأقران. يضيف كائن العضو دور bootstrap إلى العقدة إذا كان ينضم إلى مجموعة قائمة، أو دور seed إذا كان ينشئ مجموعة جديدة. ثم يشغّل البروتوكول (عبر <code>Network.run</code>) في خيط منفصل.</p>
<p>يتفاعل التطبيق مع المجموعة عبر الدالة <code>invoke</code>، التي تبدأ اقتراحاً بانتقال حالة. وبمجرد حسم ذلك الاقتراح وتشغيل آلة الحالة، تُرجع <code>invoke</code> مخرجات الآلة. وتستخدم الدالة طابور <code>Queue</code> متزامناً بسيطاً لانتظار النتيجة من خيط البروتوكول.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Member</span>(<span class="hljs-title class_ inherited__">object</span>):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, state_machine, network, peers, seed=<span class="hljs-literal">None</span>,
                 seed_cls=Seed, bootstrap_cls=Bootstrap</span>):
        <span class="hljs-variable language_">self</span>.network = network
        <span class="hljs-variable language_">self</span>.node = network.new_node()
        <span class="hljs-keyword">if</span> seed <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">None</span>:
            <span class="hljs-variable language_">self</span>.startup_role = seed_cls(<span class="hljs-variable language_">self</span>.node, initial_state=seed, peers=peers,
                                      execute_fn=state_machine)
        <span class="hljs-keyword">else</span>:
            <span class="hljs-variable language_">self</span>.startup_role = bootstrap_cls(<span class="hljs-variable language_">self</span>.node,
                                      execute_fn=state_machine, peers=peers)
        <span class="hljs-variable language_">self</span>.requester = <span class="hljs-literal">None</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">start</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.startup_role.start()
        <span class="hljs-variable language_">self</span>.thread = threading.Thread(target=<span class="hljs-variable language_">self</span>.network.run)
        <span class="hljs-variable language_">self</span>.thread.start()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">invoke</span>(<span class="hljs-params">self, input_value, request_cls=Requester</span>):
        <span class="hljs-keyword">assert</span> <span class="hljs-variable language_">self</span>.requester <span class="hljs-keyword">is</span> <span class="hljs-literal">None</span>
        q = Queue.Queue()
        <span class="hljs-variable language_">self</span>.requester = request_cls(<span class="hljs-variable language_">self</span>.node, input_value, q.put)
        <span class="hljs-variable language_">self</span>.requester.start()
        output = q.get()
        <span class="hljs-variable language_">self</span>.requester = <span class="hljs-literal">None</span>
        <span class="hljs-keyword">return</span> output
</code></pre>
<h3 id="role-classes-أصناف-الأدوار"><bdi>Role Classes </bdi>(أصناف الأدوار)</h3>
<p>لننظر إلى كل صنف من أصناف الأدوار في المكتبة واحداً تلو الآخر.</p>
<h4>Acceptor</h4>
<p>ينفّذ <code>Acceptor</code> دور القابل للقبول في البروتوكول، لذا يجب أن يخزّن رقم الاقتراع الذي يمثّل أحدث وعدٍ قطعه، إلى جانب مجموعة المقترحات المقبولة لكل خانة. ثم يستجيب لرسالتَي <code>Prepare</code> و<code>Accept</code> وفق البروتوكول. والنتيجة صنف قصير يسهل مقارنته بالبروتوكول.</p>
<p>وبالنسبة إلى القابلين للقبول، يبدو Multi-Paxos أشبه كثيراً بـ Paxos البسيط، مع إضافة أرقام الخانات إلى الرسائل.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Acceptor</span>(<span class="hljs-title class_ inherited__">Role</span>):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, node</span>):
        <span class="hljs-built_in">super</span>(Acceptor, <span class="hljs-variable language_">self</span>).__init__(node)
        <span class="hljs-variable language_">self</span>.ballot_num = NULL_BALLOT
        <span class="hljs-variable language_">self</span>.accepted_proposals = {}  <span class="hljs-comment"># {slot: (ballot_num, proposal)}</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Prepare</span>(<span class="hljs-params">self, sender, ballot_num</span>):
        <span class="hljs-keyword">if</span> ballot_num &gt; <span class="hljs-variable language_">self</span>.ballot_num:
            <span class="hljs-variable language_">self</span>.ballot_num = ballot_num
            <span class="hljs-comment"># we&#x27;ve heard from a scout, so it might be the next leader</span>
            <span class="hljs-variable language_">self</span>.node.send([<span class="hljs-variable language_">self</span>.node.address], Accepting(leader=sender))

        <span class="hljs-variable language_">self</span>.node.send([sender], Promise(
            ballot_num=<span class="hljs-variable language_">self</span>.ballot_num, 
            accepted_proposals=<span class="hljs-variable language_">self</span>.accepted_proposals
        ))

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Accept</span>(<span class="hljs-params">self, sender, ballot_num, slot, proposal</span>):
        <span class="hljs-keyword">if</span> ballot_num &gt;= <span class="hljs-variable language_">self</span>.ballot_num:
            <span class="hljs-variable language_">self</span>.ballot_num = ballot_num
            acc = <span class="hljs-variable language_">self</span>.accepted_proposals
            <span class="hljs-keyword">if</span> slot <span class="hljs-keyword">not</span> <span class="hljs-keyword">in</span> acc <span class="hljs-keyword">or</span> acc[slot][<span class="hljs-number">0</span>] &lt; ballot_num:
                acc[slot] = (ballot_num, proposal)

        <span class="hljs-variable language_">self</span>.node.send([sender], Accepted(
            slot=slot, ballot_num=<span class="hljs-variable language_">self</span>.ballot_num))

</code></pre>
<h4>Replica</h4>
<p><span class="content-anchor" id="sec.cluster.replica"></span></p>
<p>الصنف <code>Replica</code> هو أصعب أصناف الأدوار، إذ له مسؤوليات مترابطة عن قرب:</p>
<ul>
<li>تقديم مقترحات جديدة؛</li>
<li>استدعاء آلة الحالة المحلية حين تُحسم المقترحات؛</li>
<li>تتبّع القائد الحالي؛ و</li>
<li>إضافة العقد التي بدأت حديثاً إلى المجموعة.</li>
</ul>
<p>ينشئ الـ replica مقترحات جديدة استجابةً لرسائل <code>Invoke</code> القادمة من العملاء، ويختار ما يعتقد أنه خانة غير مستعملة ويرسل رسالة <code>Propose</code> إلى القائد الحالي (replica.) وإضافةً إلى ذلك، إذا كان التوافق على الخانة المختارة من أجل مقترح مختلف، فيجب على الـ replica أن يعيد اقتراحه في خانة جديدة.</p>
<p><img src="/arabic-cs-library/images/500-lines/cluster-1-replica.webp" alt="تدفّق التحكّم في دور Replica"></p>
<p>تمثّل رسائل <code>Decision</code> الخانات التي توصلت المجموعة إلى توافق بشأنها. وهنا تخزّن الـ replicas القرار الجديد، ثم تشغّل آلة الحالة حتى تبلغ خانة غير محسومة. وتميّز الـ replicas بين الخانات <em>المحسومة</em> (decided) التي اتفقت المجموعة عليها، والخانات <em>المثبَّتة</em> (committed) التي عالجتها آلة الحالة المحلية. وحين تُحسم الخانات بترتيب مختلف، قد تتأخّر المقترحات المثبَّتة في انتظار أن تُحسم الخانة التالية. وحين تُثبَّت خانة، ترسل كل replica رسالة <code>Invoked</code> إلى الطالب مع نتيجة العملية.</p>
<p>في بعض الظروف، قد تكون هناك خانة بلا مقترحات نشطة ولا قرار. آلة الحالة ملزَمة بتنفيذ الخانات واحدةً تلو الأخرى، لذا يجب أن توصل المجموعة إلى توافق على شيء يملأ الخانة. وللتحمي من هذا الاحتمال، تقدّم الـ replicas مقترحاً «بلا أثر» (no-op) كلما لحقت بخانة. فإذا حُسم هذا المقترح في النهاية، فإن آلة الحالة لا تفعل شيئاً بالنسبة إلى تلك الخانة.</p>
<p>وكذلك، من الممكن أن يُحسم المقترح نفسه مرتين. ويتخطّى الـ replica استدعاء آلة الحالة لأي مقترحات مكرّرة من هذا النوع، فلا ينفّذ أي انتقال بالنسبة إلى تلك الخانة.</p>
<p>تحتاج الـ replicas إلى معرفة أي عقدة هي القائد النشط كي ترسل إليها رسائل <code>Propose</code>. وهناك مقدار مفاجئ من الدقّة والعناية مطلوب لإتمام هذا على النحو الصحيح، كما سنرى لاحقاً. وتتتبّع كل replica القائد النشط بثلاثة مصادر للمعلومات.</p>
<p>حين يصبح دور القائد نشطاً، يرسل رسالة <code>Adopted</code> إلى الـ replica الموجودة على العقدة نفسها (adopted.)</p>
<p><img src="/arabic-cs-library/images/500-lines/cluster-2-adopted.webp" alt="حالة Adopted"></p>
<p>وحين يرسل دور القابل للقبول رسالة <code>Promise</code> إلى قائد جديد، فإنه يرسل رسالة <code>Accepting</code> إلى الـ replica المحلية (accepting.)</p>
<p><img src="/arabic-cs-library/images/500-lines/cluster-3-accepting.webp" alt="حالة Accepting"></p>
<p>يرسل القائد النشط رسائل <code>Active</code> بوصفها نبضاً للحياة (active.) فإذا لم تصل أي رسالة من هذا النوع قبل انتهاء صلاحية <code>LEADER_TIMEOUT</code>، تفترض الـ replica أن القائد قد مات وتنتقل إلى القائد التالي. وفي هذه الحالة، من المهم أن تختار جميع الـ replicas القائد الجديد <em>نفسه</em>، وهو ما نحققه بترتيب الأعضاء واختيار التالي في القائمة.</p>
<p><img src="/arabic-cs-library/images/500-lines/cluster-4-active.webp" alt="حالة Active"></p>
<p>وأخيراً، حين تنضم عقدة إلى الشبكة، يرسل دور bootstrap رسالة <code>Join</code> (bootstrap.) وتستجيب الـ replica برسالة <code>Welcome</code> تحتوي على أحدث حالة لها، مما يتيح للعقدة الجديدة أن تلحق بالركب بسرعة.</p>
<p><img src="/arabic-cs-library/images/500-lines/cluster-5-bootstrap.webp" alt="حالة Bootstrap"></p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Replica</span>(<span class="hljs-title class_ inherited__">Role</span>):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, node, execute_fn, state, slot, decisions, peers</span>):
        <span class="hljs-built_in">super</span>(Replica, <span class="hljs-variable language_">self</span>).__init__(node)
        <span class="hljs-variable language_">self</span>.execute_fn = execute_fn
        <span class="hljs-variable language_">self</span>.state = state
        <span class="hljs-variable language_">self</span>.slot = slot
        <span class="hljs-variable language_">self</span>.decisions = decisions
        <span class="hljs-variable language_">self</span>.peers = peers
        <span class="hljs-variable language_">self</span>.proposals = {}
        <span class="hljs-comment"># next slot num for a proposal (may lead slot)</span>
        <span class="hljs-variable language_">self</span>.next_slot = slot
        <span class="hljs-variable language_">self</span>.latest_leader = <span class="hljs-literal">None</span>
        <span class="hljs-variable language_">self</span>.latest_leader_timeout = <span class="hljs-literal">None</span>

    <span class="hljs-comment"># making proposals</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Invoke</span>(<span class="hljs-params">self, sender, caller, client_id, input_value</span>):
        proposal = Proposal(caller, client_id, input_value)
        slot = <span class="hljs-built_in">next</span>((s <span class="hljs-keyword">for</span> s, p <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.proposals.iteritems() <span class="hljs-keyword">if</span> p == proposal), <span class="hljs-literal">None</span>)
        <span class="hljs-comment"># propose, or re-propose if this proposal already has a slot</span>
        <span class="hljs-variable language_">self</span>.propose(proposal, slot)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">propose</span>(<span class="hljs-params">self, proposal, slot=<span class="hljs-literal">None</span></span>):
        <span class="hljs-string">&quot;&quot;&quot;Send (or resend, if slot is specified) a proposal to the leader&quot;&quot;&quot;</span>
        <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> slot:
            slot, <span class="hljs-variable language_">self</span>.next_slot = <span class="hljs-variable language_">self</span>.next_slot, <span class="hljs-variable language_">self</span>.next_slot + <span class="hljs-number">1</span>
        <span class="hljs-variable language_">self</span>.proposals[slot] = proposal
        <span class="hljs-comment"># find a leader we think is working - either the latest we know of, or</span>
        <span class="hljs-comment"># ourselves (which may trigger a scout to make us the leader)</span>
        leader = <span class="hljs-variable language_">self</span>.latest_leader <span class="hljs-keyword">or</span> <span class="hljs-variable language_">self</span>.node.address
        <span class="hljs-variable language_">self</span>.logger.info(
            <span class="hljs-string">&quot;proposing %s at slot %d to leader %s&quot;</span> % (proposal, slot, leader))
        <span class="hljs-variable language_">self</span>.node.send([leader], Propose(slot=slot, proposal=proposal))

    <span class="hljs-comment"># handling decided proposals</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Decision</span>(<span class="hljs-params">self, sender, slot, proposal</span>):
        <span class="hljs-keyword">assert</span> <span class="hljs-keyword">not</span> <span class="hljs-variable language_">self</span>.decisions.get(<span class="hljs-variable language_">self</span>.slot, <span class="hljs-literal">None</span>), \\
                <span class="hljs-string">&quot;next slot to commit is already decided&quot;</span>
        <span class="hljs-keyword">if</span> slot <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.decisions:
            <span class="hljs-keyword">assert</span> <span class="hljs-variable language_">self</span>.decisions[slot] == proposal, \\
                <span class="hljs-string">&quot;slot %d already decided with %r!&quot;</span> % (slot, <span class="hljs-variable language_">self</span>.decisions[slot])
            <span class="hljs-keyword">return</span>
        <span class="hljs-variable language_">self</span>.decisions[slot] = proposal
        <span class="hljs-variable language_">self</span>.next_slot = <span class="hljs-built_in">max</span>(<span class="hljs-variable language_">self</span>.next_slot, slot + <span class="hljs-number">1</span>)

        <span class="hljs-comment"># re-propose our proposal in a new slot if it lost its slot and wasn&#x27;t a no-op</span>
        our_proposal = <span class="hljs-variable language_">self</span>.proposals.get(slot)
        <span class="hljs-keyword">if</span> (our_proposal <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">None</span> <span class="hljs-keyword">and</span> 
            our_proposal != proposal <span class="hljs-keyword">and</span> our_proposal.caller):
            <span class="hljs-variable language_">self</span>.propose(our_proposal)

        <span class="hljs-comment"># execute any pending, decided proposals</span>
        <span class="hljs-keyword">while</span> <span class="hljs-literal">True</span>:
            commit_proposal = <span class="hljs-variable language_">self</span>.decisions.get(<span class="hljs-variable language_">self</span>.slot)
            <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> commit_proposal:
                <span class="hljs-keyword">break</span>  <span class="hljs-comment"># not decided yet</span>
            commit_slot, <span class="hljs-variable language_">self</span>.slot = <span class="hljs-variable language_">self</span>.slot, <span class="hljs-variable language_">self</span>.slot + <span class="hljs-number">1</span>

            <span class="hljs-variable language_">self</span>.commit(commit_slot, commit_proposal)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">commit</span>(<span class="hljs-params">self, slot, proposal</span>):
        <span class="hljs-string">&quot;&quot;&quot;Actually commit a proposal that is decided and in sequence&quot;&quot;&quot;</span>
        decided_proposals = [p <span class="hljs-keyword">for</span> s, p <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.decisions.iteritems() <span class="hljs-keyword">if</span> s &lt; slot]
        <span class="hljs-keyword">if</span> proposal <span class="hljs-keyword">in</span> decided_proposals:
            <span class="hljs-variable language_">self</span>.logger.info(
                <span class="hljs-string">&quot;not committing duplicate proposal %r, slot %d&quot;</span>, proposal, slot)
            <span class="hljs-keyword">return</span>  <span class="hljs-comment"># duplicate</span>

        <span class="hljs-variable language_">self</span>.logger.info(<span class="hljs-string">&quot;committing %r at slot %d&quot;</span> % (proposal, slot))
        <span class="hljs-keyword">if</span> proposal.caller <span class="hljs-keyword">is</span> <span class="hljs-keyword">not</span> <span class="hljs-literal">None</span>:
            <span class="hljs-comment"># perform a client operation</span>
            <span class="hljs-variable language_">self</span>.state, output = <span class="hljs-variable language_">self</span>.execute_fn(<span class="hljs-variable language_">self</span>.state, proposal.<span class="hljs-built_in">input</span>)
            <span class="hljs-variable language_">self</span>.node.send([proposal.caller], 
                Invoked(client_id=proposal.client_id, output=output))

    <span class="hljs-comment"># tracking the leader</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Adopted</span>(<span class="hljs-params">self, sender, ballot_num, accepted_proposals</span>):
        <span class="hljs-variable language_">self</span>.latest_leader = <span class="hljs-variable language_">self</span>.node.address
        <span class="hljs-variable language_">self</span>.leader_alive()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Accepting</span>(<span class="hljs-params">self, sender, leader</span>):
        <span class="hljs-variable language_">self</span>.latest_leader = leader
        <span class="hljs-variable language_">self</span>.leader_alive()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Active</span>(<span class="hljs-params">self, sender</span>):
        <span class="hljs-keyword">if</span> sender != <span class="hljs-variable language_">self</span>.latest_leader:
            <span class="hljs-keyword">return</span>
        <span class="hljs-variable language_">self</span>.leader_alive()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">leader_alive</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.latest_leader_timeout:
            <span class="hljs-variable language_">self</span>.latest_leader_timeout.cancel()

        <span class="hljs-keyword">def</span> <span class="hljs-title function_">reset_leader</span>():
            idx = <span class="hljs-variable language_">self</span>.peers.index(<span class="hljs-variable language_">self</span>.latest_leader)
            <span class="hljs-variable language_">self</span>.latest_leader = <span class="hljs-variable language_">self</span>.peers[(idx + <span class="hljs-number">1</span>) % <span class="hljs-built_in">len</span>(<span class="hljs-variable language_">self</span>.peers)]
            <span class="hljs-variable language_">self</span>.logger.debug(<span class="hljs-string">&quot;leader timed out; tring the next one, %s&quot;</span>, 
                <span class="hljs-variable language_">self</span>.latest_leader)
        <span class="hljs-variable language_">self</span>.latest_leader_timeout = <span class="hljs-variable language_">self</span>.set_timer(LEADER_TIMEOUT, reset_leader)

    <span class="hljs-comment"># adding new cluster members</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Join</span>(<span class="hljs-params">self, sender</span>):
        <span class="hljs-keyword">if</span> sender <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.peers:
            <span class="hljs-variable language_">self</span>.node.send([sender], Welcome(
                state=<span class="hljs-variable language_">self</span>.state, slot=<span class="hljs-variable language_">self</span>.slot, decisions=<span class="hljs-variable language_">self</span>.decisions))
</code></pre>
<h4><bdi>Leader, Scout, and Commander </bdi>(القائد والكشّاف والقائد المأمور)</h4>
<p>المهمة الأساسية للقائد هي تلقّي رسائل <code>Propose</code> التي تطلب جولات اقتراع جديدة وإنتاج القرارات. يكون القائد «نشطاً» عندما ينفّذ بنجاح الجزء <code>Prepare</code>/<code>Promise</code> من البروتوكول. ويستطيع القائد النشط أن يرسل رسالة <code>Accept</code> فوراً استجابةً لـ <code>Propose</code>.</p>
<p>وفي إطار نموذج «صنف لكل دور»، يفوّض القائد دورَي scout (الكشّاف) وcommander (القائد المأمور) لتنفيذ كل جزء من البروتوكول.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Leader</span>(<span class="hljs-title class_ inherited__">Role</span>):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, node, peers, commander_cls=Commander, scout_cls=Scout</span>):
        <span class="hljs-built_in">super</span>(Leader, <span class="hljs-variable language_">self</span>).__init__(node)
        <span class="hljs-variable language_">self</span>.ballot_num = Ballot(<span class="hljs-number">0</span>, node.address)
        <span class="hljs-variable language_">self</span>.active = <span class="hljs-literal">False</span>
        <span class="hljs-variable language_">self</span>.proposals = {}
        <span class="hljs-variable language_">self</span>.commander_cls = commander_cls
        <span class="hljs-variable language_">self</span>.scout_cls = scout_cls
        <span class="hljs-variable language_">self</span>.scouting = <span class="hljs-literal">False</span>
        <span class="hljs-variable language_">self</span>.peers = peers

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">start</span>(<span class="hljs-params">self</span>):
        <span class="hljs-comment"># reminder others we&#x27;re active before LEADER_TIMEOUT expires</span>
        <span class="hljs-keyword">def</span> <span class="hljs-title function_">active</span>():
            <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.active:
                <span class="hljs-variable language_">self</span>.node.send(<span class="hljs-variable language_">self</span>.peers, Active())
            <span class="hljs-variable language_">self</span>.set_timer(LEADER_TIMEOUT / <span class="hljs-number">2.0</span>, active)
        active()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">spawn_scout</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">assert</span> <span class="hljs-keyword">not</span> <span class="hljs-variable language_">self</span>.scouting
        <span class="hljs-variable language_">self</span>.scouting = <span class="hljs-literal">True</span>
        <span class="hljs-variable language_">self</span>.scout_cls(<span class="hljs-variable language_">self</span>.node, <span class="hljs-variable language_">self</span>.ballot_num, <span class="hljs-variable language_">self</span>.peers).start()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Adopted</span>(<span class="hljs-params">self, sender, ballot_num, accepted_proposals</span>):
        <span class="hljs-variable language_">self</span>.scouting = <span class="hljs-literal">False</span>
        <span class="hljs-variable language_">self</span>.proposals.update(accepted_proposals)
        <span class="hljs-comment"># note that we don&#x27;t re-spawn commanders here; if there are undecided</span>
        <span class="hljs-comment"># proposals, the replicas will re-propose</span>
        <span class="hljs-variable language_">self</span>.logger.info(<span class="hljs-string">&quot;leader becoming active&quot;</span>)
        <span class="hljs-variable language_">self</span>.active = <span class="hljs-literal">True</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">spawn_commander</span>(<span class="hljs-params">self, ballot_num, slot</span>):
        proposal = <span class="hljs-variable language_">self</span>.proposals[slot]
        <span class="hljs-variable language_">self</span>.commander_cls(<span class="hljs-variable language_">self</span>.node, ballot_num, slot, proposal, <span class="hljs-variable language_">self</span>.peers).start()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Preempted</span>(<span class="hljs-params">self, sender, slot, preempted_by</span>):
        <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> slot:  <span class="hljs-comment"># from the scout</span>
            <span class="hljs-variable language_">self</span>.scouting = <span class="hljs-literal">False</span>
        <span class="hljs-variable language_">self</span>.logger.info(<span class="hljs-string">&quot;leader preempted by %s&quot;</span>, preempted_by.leader)
        <span class="hljs-variable language_">self</span>.active = <span class="hljs-literal">False</span>
        <span class="hljs-variable language_">self</span>.ballot_num = Ballot((preempted_by <span class="hljs-keyword">or</span> <span class="hljs-variable language_">self</span>.ballot_num).n + <span class="hljs-number">1</span>, 
                                 <span class="hljs-variable language_">self</span>.ballot_num.leader)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Propose</span>(<span class="hljs-params">self, sender, slot, proposal</span>):
        <span class="hljs-keyword">if</span> slot <span class="hljs-keyword">not</span> <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.proposals:
            <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.active:
                <span class="hljs-variable language_">self</span>.proposals[slot] = proposal
                <span class="hljs-variable language_">self</span>.logger.info(<span class="hljs-string">&quot;spawning commander for slot %d&quot;</span> % (slot,))
                <span class="hljs-variable language_">self</span>.spawn_commander(<span class="hljs-variable language_">self</span>.ballot_num, slot)
            <span class="hljs-keyword">else</span>:
                <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> <span class="hljs-variable language_">self</span>.scouting:
                    <span class="hljs-variable language_">self</span>.logger.info(<span class="hljs-string">&quot;got PROPOSE when not active - scouting&quot;</span>)
                    <span class="hljs-variable language_">self</span>.spawn_scout()
                <span class="hljs-keyword">else</span>:
                    <span class="hljs-variable language_">self</span>.logger.info(<span class="hljs-string">&quot;got PROPOSE while scouting; ignored&quot;</span>)
        <span class="hljs-keyword">else</span>:
            <span class="hljs-variable language_">self</span>.logger.info(<span class="hljs-string">&quot;got PROPOSE for a slot already being proposed&quot;</span>)
</code></pre>
<p>ينشئ القائد دور scout عندما يريد أن يصبح نشطاً، استجابةً لتلقّيه رسالة <code>Propose</code> وهو غير نشط (leaderscout.) ويرسل scout رسالة <code>Prepare</code> (ويعيد إرسالها عند الحاجة) ويجمع ردود <code>Promise</code> حتى يسمع من أغلبية أقرانه أو حتى يُسبقَه غيره. ثم يتواصل مع القائد عبر <code>Adopted</code> أو <code>Preempted</code> على التوالي.</p>
<p><img src="/arabic-cs-library/images/500-lines/cluster-6-leaderscout.webp" alt="دور Scout"></p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Scout</span>(<span class="hljs-title class_ inherited__">Role</span>):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, node, ballot_num, peers</span>):
        <span class="hljs-built_in">super</span>(Scout, <span class="hljs-variable language_">self</span>).__init__(node)
        <span class="hljs-variable language_">self</span>.ballot_num = ballot_num
        <span class="hljs-variable language_">self</span>.accepted_proposals = {}
        <span class="hljs-variable language_">self</span>.acceptors = <span class="hljs-built_in">set</span>([])
        <span class="hljs-variable language_">self</span>.peers = peers
        <span class="hljs-variable language_">self</span>.quorum = <span class="hljs-built_in">len</span>(peers) / <span class="hljs-number">2</span> + <span class="hljs-number">1</span>
        <span class="hljs-variable language_">self</span>.retransmit_timer = <span class="hljs-literal">None</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">start</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.logger.info(<span class="hljs-string">&quot;scout starting&quot;</span>)
        <span class="hljs-variable language_">self</span>.send_prepare()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">send_prepare</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.node.send(<span class="hljs-variable language_">self</span>.peers, Prepare(ballot_num=<span class="hljs-variable language_">self</span>.ballot_num))
        <span class="hljs-variable language_">self</span>.retransmit_timer = <span class="hljs-variable language_">self</span>.set_timer(PREPARE_RETRANSMIT, <span class="hljs-variable language_">self</span>.send_prepare)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">update_accepted</span>(<span class="hljs-params">self, accepted_proposals</span>):
        acc = <span class="hljs-variable language_">self</span>.accepted_proposals
        <span class="hljs-keyword">for</span> slot, (ballot_num, proposal) <span class="hljs-keyword">in</span> accepted_proposals.iteritems():
            <span class="hljs-keyword">if</span> slot <span class="hljs-keyword">not</span> <span class="hljs-keyword">in</span> acc <span class="hljs-keyword">or</span> acc[slot][<span class="hljs-number">0</span>] &lt; ballot_num:
                acc[slot] = (ballot_num, proposal)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Promise</span>(<span class="hljs-params">self, sender, ballot_num, accepted_proposals</span>):
        <span class="hljs-keyword">if</span> ballot_num == <span class="hljs-variable language_">self</span>.ballot_num:
            <span class="hljs-variable language_">self</span>.logger.info(<span class="hljs-string">&quot;got matching promise; need %d&quot;</span> % <span class="hljs-variable language_">self</span>.quorum)
            <span class="hljs-variable language_">self</span>.update_accepted(accepted_proposals)
            <span class="hljs-variable language_">self</span>.acceptors.add(sender)
            <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(<span class="hljs-variable language_">self</span>.acceptors) &gt;= <span class="hljs-variable language_">self</span>.quorum:
                <span class="hljs-comment"># strip the ballot numbers from self.accepted_proposals, now that it</span>
                <span class="hljs-comment"># represents a majority</span>
                accepted_proposals = \\ 
                    <span class="hljs-built_in">dict</span>((s, p) <span class="hljs-keyword">for</span> s, (b, p) <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.accepted_proposals.iteritems())
                <span class="hljs-comment"># We&#x27;re adopted; note that this does *not* mean that no other</span>
                <span class="hljs-comment"># leader is active.  # Any such conflicts will be handled by the</span>
                <span class="hljs-comment"># commanders.</span>
                <span class="hljs-variable language_">self</span>.node.send([<span class="hljs-variable language_">self</span>.node.address],
                    Adopted(ballot_num=ballot_num, 
                            accepted_proposals=accepted_proposals))
                <span class="hljs-variable language_">self</span>.stop()
        <span class="hljs-keyword">else</span>:
            <span class="hljs-comment"># this acceptor has promised another leader a higher ballot number,</span>
            <span class="hljs-comment"># so we&#x27;ve lost</span>
            <span class="hljs-variable language_">self</span>.node.send([<span class="hljs-variable language_">self</span>.node.address], 
                Preempted(slot=<span class="hljs-literal">None</span>, preempted_by=ballot_num))
            <span class="hljs-variable language_">self</span>.stop()
</code></pre>
<p>وينشئ القائد دور commander (القائد المأمور) لكل خانة لديه فيها مقترح نشط (leadercommander.) ومثل scout، يرسل commander رسائل <code>Accept</code> ويعيد إرسالها وينتظر ردّ أغلبية القابلين للقبول بـ <code>Accepted</code>، أو خبراً بتوقّفه. وحين يُقبَل مقترح، يبثّ commander رسالة <code>Decision</code> إلى جميع العقد. ويستجيب للقائد بـ <code>Decided</code> أو <code>Preempted</code>.</p>
<p><img src="/arabic-cs-library/images/500-lines/cluster-7-leadercommander.webp" alt="دور Commander"></p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Commander</span>(<span class="hljs-title class_ inherited__">Role</span>):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, node, ballot_num, slot, proposal, peers</span>):
        <span class="hljs-built_in">super</span>(Commander, <span class="hljs-variable language_">self</span>).__init__(node)
        <span class="hljs-variable language_">self</span>.ballot_num = ballot_num
        <span class="hljs-variable language_">self</span>.slot = slot
        <span class="hljs-variable language_">self</span>.proposal = proposal
        <span class="hljs-variable language_">self</span>.acceptors = <span class="hljs-built_in">set</span>([])
        <span class="hljs-variable language_">self</span>.peers = peers
        <span class="hljs-variable language_">self</span>.quorum = <span class="hljs-built_in">len</span>(peers) / <span class="hljs-number">2</span> + <span class="hljs-number">1</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">start</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.node.send(<span class="hljs-built_in">set</span>(<span class="hljs-variable language_">self</span>.peers) - <span class="hljs-variable language_">self</span>.acceptors, Accept(
            slot=<span class="hljs-variable language_">self</span>.slot, ballot_num=<span class="hljs-variable language_">self</span>.ballot_num, proposal=<span class="hljs-variable language_">self</span>.proposal))
        <span class="hljs-variable language_">self</span>.set_timer(ACCEPT_RETRANSMIT, <span class="hljs-variable language_">self</span>.start)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">finished</span>(<span class="hljs-params">self, ballot_num, preempted</span>):
        <span class="hljs-keyword">if</span> preempted:
            <span class="hljs-variable language_">self</span>.node.send([<span class="hljs-variable language_">self</span>.node.address], 
                           Preempted(slot=<span class="hljs-variable language_">self</span>.slot, preempted_by=ballot_num))
        <span class="hljs-keyword">else</span>:
            <span class="hljs-variable language_">self</span>.node.send([<span class="hljs-variable language_">self</span>.node.address], 
                           Decided(slot=<span class="hljs-variable language_">self</span>.slot))
        <span class="hljs-variable language_">self</span>.stop()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Accepted</span>(<span class="hljs-params">self, sender, slot, ballot_num</span>):
        <span class="hljs-keyword">if</span> slot != <span class="hljs-variable language_">self</span>.slot:
            <span class="hljs-keyword">return</span>
        <span class="hljs-keyword">if</span> ballot_num == <span class="hljs-variable language_">self</span>.ballot_num:
            <span class="hljs-variable language_">self</span>.acceptors.add(sender)
            <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(<span class="hljs-variable language_">self</span>.acceptors) &lt; <span class="hljs-variable language_">self</span>.quorum:
                <span class="hljs-keyword">return</span>
            <span class="hljs-variable language_">self</span>.node.send(<span class="hljs-variable language_">self</span>.peers, Decision(
                           slot=<span class="hljs-variable language_">self</span>.slot, proposal=<span class="hljs-variable language_">self</span>.proposal))
            <span class="hljs-variable language_">self</span>.finished(ballot_num, <span class="hljs-literal">False</span>)
        <span class="hljs-keyword">else</span>:
            <span class="hljs-variable language_">self</span>.finished(ballot_num, <span class="hljs-literal">True</span>)
</code></pre>
<p>وللإشارة، ظهر هنا خلل دقيق إلى حدٍّ مفاجئ أثناء التطوير. ففي ذلك الوقت، كان محاكي الشبكة يُدخل فقد الحزم (packet loss) حتى على الرسائل داخل العقدة الواحدة. وحين كانت جميع رسائل <code>Decision</code> تضيع، لا يستطيع البروتوكول أن يتقدّم. وواصلت الـ replica إعادة إرسال رسائل <code>Propose</code>، لكن القائد تجاهلها لأنه كان لديه مقترح لتلك الخانة أصلاً. ولم تكن عملية الالتحاق لدى الـ replica قادرة على إيجاد النتيجة، إذ لم تسمع أي replica بالقرار. وكان الحل هو ضمان تسليم الرسائل المحلية دائماً، كما هو الحال في حزم الشبكات الحقيقية.</p>
<h4>Bootstrap</h4>
<p>حين تنضم عقدة إلى المجموعة، عليها أن تحدّد حالة المجموعة الحالية قبل أن تتمكّن من المشاركة. ويتعامل دور bootstrap مع ذلك بإرسال رسائل <code>Join</code> إلى كل أقران واحداً تلو الآخر حتى يتلقّى <code>Welcome</code>. ويظهر مخطّط اتصال bootstrap أعلاه في \\aosasecref{sec.cluster.replica}.</p>
<p>وقد بدأ إصدار مبكر من التنفيذ تشغيل كل عقدة بمجموعة كاملة من الأدوار (replica وleader وacceptor)، كلٌّ منها يبدأ في مرحلة «بدء تشغيل» منتظراً معلومات من رسالة <code>Welcome</code>. وقد شتّت ذلك منطق التهيئة على كل دور، فكان يلزم اختبار كل منها على حدة. أمّا التصميم النهائي فيضيف دور bootstrap بقية الأدوار الأخرى إلى العقدة بمجرد اكتمال بدء التشغيل، ممرّراً الحالة الأولية إلى بانياتها.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Bootstrap</span>(<span class="hljs-title class_ inherited__">Role</span>):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, node, peers, execute_fn,
                 replica_cls=Replica, acceptor_cls=Acceptor, leader_cls=Leader,
                 commander_cls=Commander, scout_cls=Scout</span>):
        <span class="hljs-built_in">super</span>(Bootstrap, <span class="hljs-variable language_">self</span>).__init__(node)
        <span class="hljs-variable language_">self</span>.execute_fn = execute_fn
        <span class="hljs-variable language_">self</span>.peers = peers
        <span class="hljs-variable language_">self</span>.peers_cycle = itertools.cycle(peers)
        <span class="hljs-variable language_">self</span>.replica_cls = replica_cls
        <span class="hljs-variable language_">self</span>.acceptor_cls = acceptor_cls
        <span class="hljs-variable language_">self</span>.leader_cls = leader_cls
        <span class="hljs-variable language_">self</span>.commander_cls = commander_cls
        <span class="hljs-variable language_">self</span>.scout_cls = scout_cls

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">start</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.join()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">join</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.node.send([<span class="hljs-built_in">next</span>(<span class="hljs-variable language_">self</span>.peers_cycle)], Join())
        <span class="hljs-variable language_">self</span>.set_timer(JOIN_RETRANSMIT, <span class="hljs-variable language_">self</span>.join)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Welcome</span>(<span class="hljs-params">self, sender, state, slot, decisions</span>):
        <span class="hljs-variable language_">self</span>.acceptor_cls(<span class="hljs-variable language_">self</span>.node)
        <span class="hljs-variable language_">self</span>.replica_cls(<span class="hljs-variable language_">self</span>.node, execute_fn=<span class="hljs-variable language_">self</span>.execute_fn, peers=<span class="hljs-variable language_">self</span>.peers,
                         state=state, slot=slot, decisions=decisions)
        <span class="hljs-variable language_">self</span>.leader_cls(<span class="hljs-variable language_">self</span>.node, peers=<span class="hljs-variable language_">self</span>.peers, commander_cls=<span class="hljs-variable language_">self</span>.commander_cls,
                        scout_cls=<span class="hljs-variable language_">self</span>.scout_cls).start()
        <span class="hljs-variable language_">self</span>.stop()
</code></pre>
<h4>Seed</h4>
<p>في التشغيل الطبيعي، حين تنضم عقدة إلى المجموعة، فإنها تتوقّع أن تجد المجموعة قيد العمل بالفعل، مع عقدة واحدة على الأقل مستعدة للاستجابة لرسالة <code>Join</code>. لكن كيف تُشغَّل المجموعة؟ أحد الخيارات أن يحدّد دور bootstrap - بعد أن يحاول الاتصال بكل عقدة أخرى - أنه الأول في المجموعة. لكن لهذا مشكلتان. الأولى، أنه في مجموعة كبيرة يعني ذلك انتظاراً طويلاً بينما تنتهي مهلة كل <code>Join</code> على حدة. والأهم، أنه في حال انقسام الشبكة، قد تعجز عقدة جديدة عن الاتصال بأي عقدة أخرى فتشغّل مجموعة جديدة.</p>
<p>تُعدّ انقسامات الشبكة أصعب حالات الإخفاق في التطبيقات المُجمَّعة. ففي انقسام الشبكة، تبقى جميع أعضاء المجموعة أحياء، لكن الاتصال يفشل بين بعض الأعضاء. فمثلاً، إذا فشل وصلة الشبكة التي تربط مجموعة فيها عقد في برلين وتايبيه، فإن الشبكة تكون منقسمة. وإذا واصل جزآا المجموعة العمل أثناء الانقسام، فإن إعادة ضمّ الجزأين بعد استعادة وصلة الشبكة قد تكون صعبة. وفي حالة Multi-Paxos، فإن الشبكة المُرمَّمة كانت ستحتضن مجموعتين لهما قرارات مختلفة على أرقام الخانات نفسها.</p>
<p>ولتجنّب هذه النتيجة، فإن إنشاء مجموعة جديدة عملية يحدّدها المستخدم. فالعقدة الواحدة بالضبط في المجموعة تشغّل دور seed، بينما تشغّل البقية دور bootstrap كالمعتاد. وينتظر seed حتى يتلقّى رسائل <code>Join</code> من أغلبية أقرانه، ثم يرسل <code>Welcome</code> تحمل حالة أولية لآلة الحالة ومجموعة فارغة من القرارات. ثم يوقف دور seed نفسه ويشغّل دور bootstrap للانضمام إلى المجموعة التي جُذِعت حديثاً.</p>
<p>يحاكي seed جزء <code>Join</code>/<code>Welcome</code> من تفاعل bootstrap/replica، لذا فإن مخطّط اتصاله هو نفسه مخطّط دور replica.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Seed</span>(<span class="hljs-title class_ inherited__">Role</span>):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, node, initial_state, execute_fn, peers, 
                 bootstrap_cls=Bootstrap</span>):
        <span class="hljs-built_in">super</span>(Seed, <span class="hljs-variable language_">self</span>).__init__(node)
        <span class="hljs-variable language_">self</span>.initial_state = initial_state
        <span class="hljs-variable language_">self</span>.execute_fn = execute_fn
        <span class="hljs-variable language_">self</span>.peers = peers
        <span class="hljs-variable language_">self</span>.bootstrap_cls = bootstrap_cls
        <span class="hljs-variable language_">self</span>.seen_peers = <span class="hljs-built_in">set</span>([])
        <span class="hljs-variable language_">self</span>.exit_timer = <span class="hljs-literal">None</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Join</span>(<span class="hljs-params">self, sender</span>):
        <span class="hljs-variable language_">self</span>.seen_peers.add(sender)
        <span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(<span class="hljs-variable language_">self</span>.seen_peers) &lt;= <span class="hljs-built_in">len</span>(<span class="hljs-variable language_">self</span>.peers) / <span class="hljs-number">2</span>:
            <span class="hljs-keyword">return</span>

        <span class="hljs-comment"># cluster is ready - welcome everyone</span>
        <span class="hljs-variable language_">self</span>.node.send(<span class="hljs-built_in">list</span>(<span class="hljs-variable language_">self</span>.seen_peers), Welcome(
            state=<span class="hljs-variable language_">self</span>.initial_state, slot=<span class="hljs-number">1</span>, decisions={}))

        <span class="hljs-comment"># stick around for long enough that we don&#x27;t hear any new JOINs from</span>
        <span class="hljs-comment"># the newly formed cluster</span>
        <span class="hljs-keyword">if</span> <span class="hljs-variable language_">self</span>.exit_timer:
            <span class="hljs-variable language_">self</span>.exit_timer.cancel()
        <span class="hljs-variable language_">self</span>.exit_timer = <span class="hljs-variable language_">self</span>.set_timer(JOIN_RETRANSMIT * <span class="hljs-number">2</span>, <span class="hljs-variable language_">self</span>.finish)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">finish</span>(<span class="hljs-params">self</span>):
        <span class="hljs-comment"># bootstrap this node into the cluster we just seeded</span>
        bs = <span class="hljs-variable language_">self</span>.bootstrap_cls(<span class="hljs-variable language_">self</span>.node, 
                                peers=<span class="hljs-variable language_">self</span>.peers, execute_fn=<span class="hljs-variable language_">self</span>.execute_fn)
        bs.start()
        <span class="hljs-variable language_">self</span>.stop()
</code></pre>
<h4>Requester</h4>
<p>يدير دور requester طلباً موجّهاً إلى آلة الحالة الموزّعة. ويكتفي صنف الدور ببساطة بإرسال رسائل <code>Invoke</code> إلى الـ replica المحلية حتى يتلقّى <code>Invoked</code> مقابلة. انظر قسم «Replica» أعلاه للحصول على مخطّط اتصال هذا الدور.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Requester</span>(<span class="hljs-title class_ inherited__">Role</span>):

    client_ids = itertools.count(start=<span class="hljs-number">100000</span>)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, node, n, callback</span>):
        <span class="hljs-built_in">super</span>(Requester, <span class="hljs-variable language_">self</span>).__init__(node)
        <span class="hljs-variable language_">self</span>.client_id = <span class="hljs-variable language_">self</span>.client_ids.<span class="hljs-built_in">next</span>()
        <span class="hljs-variable language_">self</span>.n = n
        <span class="hljs-variable language_">self</span>.output = <span class="hljs-literal">None</span>
        <span class="hljs-variable language_">self</span>.callback = callback

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">start</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.node.send([<span class="hljs-variable language_">self</span>.node.address], 
                       Invoke(caller=<span class="hljs-variable language_">self</span>.node.address, 
                              client_id=<span class="hljs-variable language_">self</span>.client_id, input_value=<span class="hljs-variable language_">self</span>.n))
        <span class="hljs-variable language_">self</span>.invoke_timer = <span class="hljs-variable language_">self</span>.set_timer(INVOKE_RETRANSMIT, <span class="hljs-variable language_">self</span>.start)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">do_Invoked</span>(<span class="hljs-params">self, sender, client_id, output</span>):
        <span class="hljs-keyword">if</span> client_id != <span class="hljs-variable language_">self</span>.client_id:
            <span class="hljs-keyword">return</span>
        <span class="hljs-variable language_">self</span>.logger.debug(<span class="hljs-string">&quot;received output %r&quot;</span> % (output,))
        <span class="hljs-variable language_">self</span>.invoke_timer.cancel()
        <span class="hljs-variable language_">self</span>.callback(output)
        <span class="hljs-variable language_">self</span>.stop()
</code></pre>
<h3 id="summary-خلاصة"><bdi>Summary </bdi>(خلاصة)</h3>
<p>ولإعادة التلخيص، فإن أدوار مجموعة الخوادم (cluster) هي:</p>
<ul>
<li>Acceptor -- تقديم الوعود وقبول المقترحات</li>
<li>Replica -- إدارة آلة الحالة الموزّعة: تقديم المقترحات، وتثبيت القرارات، والاستجابة للطالبين</li>
<li>Leader -- قيادة جولات خوارزمية Multi-Paxos</li>
<li>Scout -- تنفيذ الجزء <code>Prepare</code>/<code>Promise</code> من خوارزمية Multi-Paxos نيابةً عن القائد</li>
<li>Commander -- تنفيذ الجزء <code>Accept</code>/<code>Accepted</code> من خوارزمية Multi-Paxos نيابةً عن القائد</li>
<li>Bootstrap -- تقديم عقدة جديدة إلى مجموعة قائمة</li>
<li>Seed -- إنشاء مجموعة خوادم جديدة</li>
<li>Requester -- طلب عملية على آلة الحالة الموزّعة</li>
</ul>
<p>ويبقى هناك قطع واحدة أخرى فقط من التجهيزات مطلوبة كي تعمل Cluster، وهي الشبكة التي تتواصل عبرها جميع العقد.</p>
<h2 id="network">Network</h2>
<p>يحتاج أي بروتوكول شبكي القدرة على إرسال الرسائل وتلقّيها، وإلى وسيلة لاستدعاء الدوال في وقت مستقبلي.</p>
<p>يوفّر الصنف <code>Network</code> شبكة محاكاة بسيطة بهذه القدرات، كما يحاكي فقد الحزم وتأخيرات انتشار الرسائل.</p>
<p>تُعالَج المؤقتات (timers) باستخدام وحدة <code>heapq</code> في Python، مما يسمح باختيار الحدث التالي بكفاءة. ويقوم ضبط المؤقت بدفع كائن <code>Timer</code> إلى الكومة (heap). ولأن إزالة العناصر من الكومة غير فعّالة، فإن المؤقتات الملغاة تُترك في مكانها لكن تُوسم كملغاة.</p>
<p>ويستخدم إرسال الرسائل وظيفة المؤقت لجدولة تسليم لاحق للرسالة عند كل عقدة، مستخدماً تأخيراً محاكى عشوائياً. ونستخدم <code>functools.partial</code> مرة أخرى لإعداد استدعاء مستقبلي لدالة <code>receive</code> في عقدة الوجهة مع وسائط مناسبة.</p>
<p>ولا يتطلّب تشغيل المحاكاة سوى إخراج المؤقتات من الكومة وتنفيذها إن لم تكن ملغاة وإن كانت عقدة الوجهة ما زالت نشطة.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Timer</span>(<span class="hljs-title class_ inherited__">object</span>):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, expires, address, callback</span>):
        <span class="hljs-variable language_">self</span>.expires = expires
        <span class="hljs-variable language_">self</span>.address = address
        <span class="hljs-variable language_">self</span>.callback = callback
        <span class="hljs-variable language_">self</span>.cancelled = <span class="hljs-literal">False</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__cmp__</span>(<span class="hljs-params">self, other</span>):
        <span class="hljs-keyword">return</span> cmp(<span class="hljs-variable language_">self</span>.expires, other.expires)

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">cancel</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.cancelled = <span class="hljs-literal">True</span>

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Network</span>(<span class="hljs-title class_ inherited__">object</span>):
    PROP_DELAY = <span class="hljs-number">0.03</span>
    PROP_JITTER = <span class="hljs-number">0.02</span>
    DROP_PROB = <span class="hljs-number">0.05</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, seed</span>):
        <span class="hljs-variable language_">self</span>.nodes = {}
        <span class="hljs-variable language_">self</span>.rnd = random.Random(seed)
        <span class="hljs-variable language_">self</span>.timers = []
        <span class="hljs-variable language_">self</span>.now = <span class="hljs-number">1000.0</span>

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">new_node</span>(<span class="hljs-params">self, address=<span class="hljs-literal">None</span></span>):
        node = Node(<span class="hljs-variable language_">self</span>, address=address)
        <span class="hljs-variable language_">self</span>.nodes[node.address] = node
        <span class="hljs-keyword">return</span> node

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">run</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">while</span> <span class="hljs-variable language_">self</span>.timers:
            next_timer = <span class="hljs-variable language_">self</span>.timers[<span class="hljs-number">0</span>]
            <span class="hljs-keyword">if</span> next_timer.expires &gt; <span class="hljs-variable language_">self</span>.now:
                <span class="hljs-variable language_">self</span>.now = next_timer.expires
            heapq.heappop(<span class="hljs-variable language_">self</span>.timers)
            <span class="hljs-keyword">if</span> next_timer.cancelled:
                <span class="hljs-keyword">continue</span>
            <span class="hljs-keyword">if</span> <span class="hljs-keyword">not</span> next_timer.address <span class="hljs-keyword">or</span> next_timer.address <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.nodes:
                next_timer.callback()

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">stop</span>(<span class="hljs-params">self</span>):
        <span class="hljs-variable language_">self</span>.timers = []

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">set_timer</span>(<span class="hljs-params">self, address, seconds, callback</span>):
        timer = Timer(<span class="hljs-variable language_">self</span>.now + seconds, address, callback)
        heapq.heappush(<span class="hljs-variable language_">self</span>.timers, timer)
        <span class="hljs-keyword">return</span> timer

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">send</span>(<span class="hljs-params">self, sender, destinations, message</span>):
        sender.logger.debug(<span class="hljs-string">&quot;sending %s to %s&quot;</span>, message, destinations)
        <span class="hljs-comment"># avoid aliasing by making a closure containing distinct deep copy of</span>
        <span class="hljs-comment"># message for each dest</span>
        <span class="hljs-keyword">def</span> <span class="hljs-title function_">sendto</span>(<span class="hljs-params">dest, message</span>):
            <span class="hljs-keyword">if</span> dest == sender.address:
                <span class="hljs-comment"># reliably deliver local messages with no delay</span>
                <span class="hljs-variable language_">self</span>.set_timer(sender.address, <span class="hljs-number">0</span>,  
                               <span class="hljs-keyword">lambda</span>: sender.receive(sender.address, message))
            <span class="hljs-keyword">elif</span> <span class="hljs-variable language_">self</span>.rnd.uniform(<span class="hljs-number">0</span>, <span class="hljs-number">1.0</span>) &gt; <span class="hljs-variable language_">self</span>.DROP_PROB:
                delay = <span class="hljs-variable language_">self</span>.PROP_DELAY + <span class="hljs-variable language_">self</span>.rnd.uniform(-<span class="hljs-variable language_">self</span>.PROP_JITTER, 
                                                           <span class="hljs-variable language_">self</span>.PROP_JITTER)
                <span class="hljs-variable language_">self</span>.set_timer(dest, delay, 
                               functools.partial(<span class="hljs-variable language_">self</span>.nodes[dest].receive, 
                                                 sender.address, message))
        <span class="hljs-keyword">for</span> dest <span class="hljs-keyword">in</span> (d <span class="hljs-keyword">for</span> d <span class="hljs-keyword">in</span> destinations <span class="hljs-keyword">if</span> d <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.nodes):
            sendto(dest, copy.deepcopy(message))
</code></pre>
<p>رغم أنه غير مشمول في هذا التنفيذ، فإن نموذج المكوّنات يتيح لنا استبدال تنفيذ شبكي حقيقي، يتواصل بين خوادم فعلية على شبكة فعلية، من دون أي تغيير في بقية المكوّنات. ويمكن إجراء الاختبار والتنقيح باستخدام الشبكة المحاكاة، بينما يعمل استخدام المكتبة في الإنتاج فوق أجهزة شبكة حقيقية.</p>
<h2 id="debugging-support">Debugging Support</h2>
<p>عند تطوير نظام معقّد مثل هذا، تنتقل الأخطاء سريعاً من أخطاء تافهة، مثل <code>NameError</code> بسيط، إلى إخفاقات غامضة لا تظهر إلا بعد عدة دقائق من تشغيل البروتوكول (المحاكى). وتتبّع أخطاء كهذه ينطوي على العمل انطلاقاً من النقطة التي صار فيها الخطأ واضحاً. والمفكّكات التفاعلية عديمة الفائدة هنا، لأنها لا تستطيع إلا أن تتقدّم بالزمن إلى الأمام.</p>
<p>وأهم ميزة تنقيح في Cluster هي محاكٍ <em>حتمي</em> (deterministic). فبخلاف الشبكة الحقيقية، سيتصرّف تماماً بالطريقة نفسها في كل جولة، معطَىً البذرة نفسها لمولّد الأعداد العشوائية. وهذا يعني أننا نستطيع إضافة فحوص أو مخرجات تنقيح إضافية إلى الشيفرة وإعادة تشغيل المحاكاة لنرى الإخفاق نفسه بتفصيل أكبر.</p>
<p>بالطبع، فإن الكثير من ذلك التفصيل يكمن في الرسائل المتبادلة بين العقد في المجموعة، لذا فتلك الرسائل تُسجَّل تلقائياً بكاملها. ويشمل ذلك التسجيل صنف الدور الذي أرسل الرسالة أو تلقّاها، وكذلك الختم الزمني المحاكى الذي يُحقَن عبر الصنف <code>SimTimeLogger</code>.</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">SimTimeLogger</span>(logging.LoggerAdapter):

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">process</span>(<span class="hljs-params">self, msg, kwargs</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;T=%.3f %s&quot;</span> % (<span class="hljs-variable language_">self</span>.extra[<span class="hljs-string">&#x27;network&#x27;</span>].now, msg), kwargs

    <span class="hljs-keyword">def</span> <span class="hljs-title function_">getChild</span>(<span class="hljs-params">self, name</span>):
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">self</span>.__class__(<span class="hljs-variable language_">self</span>.logger.getChild(name),
                              {<span class="hljs-string">&#x27;network&#x27;</span>: <span class="hljs-variable language_">self</span>.extra[<span class="hljs-string">&#x27;network&#x27;</span>]})
</code></pre>
<p>وغالباً ما يستطيع بروتوكول مرن مثل هذا أن يعمل مدة طويلة بعد إشعال خلل فيه. فمثلاً، أثناء التطوير، سبّب خطأ في الأسماء المستعارة (aliasing) للبيانات إلى أن تتشارك جميع الـ replicas القاموس <code>decisions</code> نفسه. وهذا يعني أن بمجرد معالجة قرار على عقدة ما، رأته جميع العقد الأخرى قراراً محسوماً بالفعل. وبرغم هذا الخلل الجسيم، أنتجت المجموعة نتائج صحيحة لعدة معاملات قبل أن تتجمّد.</p>
<p>والتحققات (assertions) أداة مهمة لالتقاط هذا النوع من الأخطاء مبكراً. وينبغي أن تشمل التحققات أي ثوابت (invariants) ناتجة عن تصميم الخوارزمية، لكن حين لا تتصرّف الشيفرة كما نتوقّع، فإن التحقّق من توقّعاتنا طريقة ممتازة لرؤية أين ذهبت الأمور على غير ما يرام.</p>
<pre><code class="language-python">    <span class="hljs-keyword">assert</span> <span class="hljs-keyword">not</span> <span class="hljs-variable language_">self</span>.decisions.get(<span class="hljs-variable language_">self</span>.slot, <span class="hljs-literal">None</span>), \\
            <span class="hljs-string">&quot;next slot to commit is already decided&quot;</span>
    <span class="hljs-keyword">if</span> slot <span class="hljs-keyword">in</span> <span class="hljs-variable language_">self</span>.decisions:
        <span class="hljs-keyword">assert</span> <span class="hljs-variable language_">self</span>.decisions[slot] == proposal, \\
            <span class="hljs-string">&quot;slot %d already decided with %r!&quot;</span> % (slot, <span class="hljs-variable language_">self</span>.decisions[slot])
</code></pre>
<p>وتحديد الافتراضات الصحيحة التي نحرص عليها أثناء قراءة الشيفرة جزء من فن التنقيح. ففي هذه الشيفرة من <code>Replica.do_Decision</code>، كانت المشكلة أن <code>Decision</code> الخاصة بالخانة التالية المطلوب تثبيتها كانت تُتجاهَل لأنها موجودة بالفعل في <code>self.decisions</code>. والافتراض الأساسي المنتهك كان أن الخانة التالية المطلوب تثبيتها لم تُحسم بعد. والتحقّق من هذا في بداية <code>do_Decision</code> كشف الخلل وأدى سريعاً إلى الإصلاح. وعلى نحو مماثل، أدّت أخطاء أخرى إلى حالات حُسم فيها مقترحات مختلفة في الخانة نفسها - وهو خطأ جسيم.</p>
<p>وأُضيفت التحققات كثيرة أخرى أثناء تطوير البروتوكول، لكن تلافياً للإطالة لم يبقَ سوى قليل منها.</p>
<h2 id="testing">Testing</h2>
<p>في وقت ما خلال السنوات العشر الماضية، صار البرمجة دون اختبارات جنوناً في نهاية المطاف، كالقيادة دون حزام أمان. فالشيفرة دون اختبارات على الأرجح غير صحيحة، وتعديل الشيفرة محفوف بالمخاطر ما لم تكن هناك طريقة لمعرفة ما إذا كان سلوكها قد تغيّر.</p>
<p>وتكون الاختبارات أكثر فاعلية عندما تُنظَّم الشيفرة لأغراض قابلية الاختبار. وهناك مدارس فكرية نشطة قليلة في هذا المجال، لكن النهج الذي اتّخذناه هو تقسيم الشيفرة إلى وحدات صغيرة مترابطة بأقل قدر ممكن، ويمكن اختبارها بمعزل عن بعضها. وهذا يتّفق في جماله مع نموذج الأدوار، حيث يكون لكل دور غرض محدّد ويمكن أن يعمل بمعزل عن الأدوار الأخرى، مما ينتج صنفاً مضغوطاً مكتفياً بذاته.</p>
<p>وكُتب Cluster على نحو يزيد هذا العزل إلى أقصى حد: فكل التواصل بين الأدوار يتم عبر الرسائل، باستثناء إنشاء الأدوار الجديدة. وبذلك، يمكن إلى حدّ كبير اختبار الأدوار بإرسال رسائل إليها ومراقبة استجاباتها.</p>
<h4><bdi>Unit Testing </bdi>(اختبار الوحدة)</h4>
<p>الاختبارات الوحدوية لـ Cluster بسيطة وقصيرة:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Tests</span>(utils.ComponentTestCase):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">test_propose_active</span>(<span class="hljs-params">self</span>):
        <span class="hljs-string">&quot;&quot;&quot;A PROPOSE received while active spawns a commander.&quot;&quot;&quot;</span>
        <span class="hljs-variable language_">self</span>.activate_leader()
        <span class="hljs-variable language_">self</span>.node.fake_message(Propose(slot=<span class="hljs-number">10</span>, proposal=PROPOSAL1))
        <span class="hljs-variable language_">self</span>.assertCommanderStarted(Ballot(<span class="hljs-number">0</span>, <span class="hljs-string">&#x27;F999&#x27;</span>), <span class="hljs-number">10</span>, PROPOSAL1)
</code></pre>
<p>تختبر هذه الدالة سلوكاً واحداً (إطلاق commander) لوحدة واحدة (الصنف <code>Leader</code>). وهي تتبع النمط المعروف «رتّب، نفّذ، تحقّق»: هيّئ قائداً نشطاً، وأرسل إليه رسالة، ثم افحص النتيجة.</p>
<h4><bdi>Dependency Injection </bdi>(حقن الاعتماديات)</h4>
<p>نستخدم تقنية تُسمّى «حقن الاعتماديات» (dependency injection) للتعامل مع إنشاء الأدوار الجديدة. يأخذ كل صنف دور يضيف أدواراً أخرى إلى الشبكة قائمةً من كائنات الأصناف كوسائط للبناء، مع القيم الافتراضية المساوية للأصناف الفعلية. فمثلاً، يبدو باني <code>Leader</code> هكذا:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Leader</span>(<span class="hljs-title class_ inherited__">Role</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">__init__</span>(<span class="hljs-params">self, node, peers, commander_cls=Commander, scout_cls=Scout</span>):
        <span class="hljs-built_in">super</span>(Leader, <span class="hljs-variable language_">self</span>).__init__(node)
        <span class="hljs-variable language_">self</span>.ballot_num = Ballot(<span class="hljs-number">0</span>, node.address)
        <span class="hljs-variable language_">self</span>.active = <span class="hljs-literal">False</span>
        <span class="hljs-variable language_">self</span>.proposals = {}
        <span class="hljs-variable language_">self</span>.commander_cls = commander_cls
        <span class="hljs-variable language_">self</span>.scout_cls = scout_cls
        <span class="hljs-variable language_">self</span>.scouting = <span class="hljs-literal">False</span>
        <span class="hljs-variable language_">self</span>.peers = peers
</code></pre>
<p>وتنشئ الدالة <code>spawn_scout</code> (وكذلك <code>spawn_commander</code>) كائن الدور الجديد باستخدام <code>self.scout_cls</code>:</p>
<pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Leader</span>(<span class="hljs-title class_ inherited__">Role</span>):
    <span class="hljs-keyword">def</span> <span class="hljs-title function_">spawn_scout</span>(<span class="hljs-params">self</span>):
        <span class="hljs-keyword">assert</span> <span class="hljs-keyword">not</span> <span class="hljs-variable language_">self</span>.scouting
        <span class="hljs-variable language_">self</span>.scouting = <span class="hljs-literal">True</span>
        <span class="hljs-variable language_">self</span>.scout_cls(<span class="hljs-variable language_">self</span>.node, <span class="hljs-variable language_">self</span>.ballot_num, <span class="hljs-variable language_">self</span>.peers).start()
</code></pre>
<p>وتسحر هذه التقنية في أنه، أثناء الاختبار، يمكن إعطاء <code>Leader</code> أصنافاً وهمية، وبالتالي اختباره بمعزل عن <code>Scout</code> و<code>Commander</code>.</p>
<h4><bdi>Interface Correctness </bdi>(صحة الواجهة)</h4>
<p>ومن محاذير التركيز على الوحدات الصغيرة أنها لا تختبر الواجهات بين الوحدات. فمثلاً، تتحقّق اختبارات الوحدة لدور القابل للقبول من صيغة الصفة <code>accepted</code> في رسالة <code>Promise</code>، وتقدّم اختبارات الوحدة لدور scout قيماً مصاغة على نحو سليم لتلك الصفة. ولا يتحقّق أيّ من الاختبارين من تطابق تلك الصيغ.</p>
<p>وأحد الحلول لهذه المشكلة هو جعل الواجهات تفرض نفسها. وفي Cluster، يتجنّب استخدام الصفوف المسمّاة والوسائط المسمّاة أي خلاف حول صفات الرسائل. ولأن التفاعل الوحيد بين أصناف الأدوار يتم عبر الرسائل، فإن هذا يغطي جزءاً كبيراً من الواجهة.</p>
<p>وللمشكلات المحدّدة مثل صيغة <code>accepted_proposals</code>، يمكن التحقّق من البيانات الحقيقية والبيانات الاختبارية باستخدام الدالة نفسها، وفي حالتنا <code>verifyPromiseAccepted</code>. وتستخدم اختبارات القابل للقبول هذه الدالة للتحقّق من كل <code>Promise</code> مُرجَعة، وتستخدم اختبارات scout منها للتحقّق من كل <code>Promise</code> وهمي.</p>
<h4><bdi>Integration Testing </bdi>(اختبار التكامل)</h4>
<p>وآخر حصن ضد مشكلات الواجهة وأخطاء التصميم هو اختبار التكامل. يجمع اختبار التكامل عدة وحدات معاً ويختبر أثرها المُجمَع. وفي حالتنا، يعني ذلك بناء شبكة من عدة عقد، وحقن بعض الطلبات فيها، والتحقّق من النتائج. وإن كانت هناك أي مشكلات في الواجهة لم تُكتشف في اختبارات الوحدة، فينبغي أن تجعل اختبارات التكامل تفشل بسرعة.</p>
<p>ولأن البروتوكول مصمَّم للتعامل مع تعطّل العقد بأمان، فإننا نختبر أيضاً بعض سيناريوهات الإخفاق، بما في ذلك التعطّل المبكر للقائد النشط.</p>
<p>واختبارات التكامل أصعب في الكتابة من اختبارات الوحدة، لأنها أقلّ عزلاً. بالنسبة إلى Cluster، يتّضح هذا في اختبار القائد الفاشل، إذ يمكن لأي عقدة أن تكون القائد النشط. وحتى مع شبكة حتمية، فإن تغيير رسالة واحدة يغيّر حالة مولّد الأعداد العشوائية، وبدذلك يغيّر الأحداث اللاحقة بشكل غير متوقّع. وبدلاً من تثبيت القائد المتوقّع كتابةً، يجب أن تنقّب شيفرة الاختبار في الحالة الداخلية لكل قائد لتجد واحداً يعتقد نفسه نشطاً.</p>
<h4><bdi>Fuzz Testing </bdi>(اختبار الضباب)</h4>
<p>من الصعب جداً اختبار شيفرة متينة: فمن المرجّح أنها متينة تجاه أخطائها هي، لذا قد لا تكتشف اختبارات التكامل أخطاء خطيرة جداً. كما يصعب تخيل اختبارات وبناؤها لكل وضع فشل ممكن.</p>
<p>ومن الأساليب الشائعة لهذه النوعية من المشكلات «اختبار الضباب» (fuzz testing): تشغيل الشيفرة مراراً بمدخلات متغيّرة عشوائياً حتى ينكسر شيء ما. وحين ينكسر شيء ما <em>فعلاً</em>، تصبح كل وسائل التنقيح حيوية: فإذا تعذّر إعادة إنتاج الإخفاق، وكانت معلومات التسجيل غير كافية لإيجاد الخلل، فستعجز عن إصلاحه!</p>
<p>وقد أجريت بعض اختبارات الضباب اليدوية للمجموعة أثناء التطوير، لكن بنية اختبار ضباب كاملة تتجاوز نطاق هذا المشروع.</p>
<h2 id="power-struggles-صراع-السلطة"><bdi>Power Struggles </bdi>(صراع السلطة)</h2>
<p>المجموعة التي فيها قادة نشطون كثيرون مكان صاخب جداً، إذ يرسل الكشّافون أرقام اقتراعات متزايدة أبداً إلى القابلين للقبول، دون حسم أي جولات اقتراع. أما المجموعة التي لا قائد نشط فيها فهي هادئة، لكنها معطّلة بالقدر نفسه. وفموازنة التنفيذ بحيث تتفق المجموعة على قائد واحد بالضبط في كل وقت أمر لافت للنظر في صعوبته.</p>
<p>ومن السهل بما يكفي تجنّب القادة المتنازعين: فحين يُسبق القائد، لا بدّ أن يقبل حالة عدم نشطه الجديدة. لكن هذا يقود بسهولة إلى حالة لا يوجد فيها قادة نشطون، بحيث يحاول القائد غير النشط أن يصبح نشطاً في كل مرة يتلقّى فيها رسالة <code>Propose</code>.</p>
<p>وإن لم تتفق المجموعة كلها على أي عضو هو القائد النشط، فالوضع سيئ: فالـ replicas المختلفة ترسل رسائل <code>Propose</code> إلى قادة مختلفين، مما يقود إلى كشّافين يتحاربان. ولهذا من المهم أن تُحسم انتخابات القادة بسرعة، وأن يطّلع جميع أعضاء المجموعة على النتيجة في أقرب وقت ممكن.</p>
<p>وتتعامل Cluster مع ذلك بكشف تغيّر القائد في أقرب وقت ممكن: فحين يرسل قابل للقبول رسالة <code>Promise</code>، فإن فرص أن يكون العضو المُوعود به هو القائد التالي جيدة. وتُكتشف الإخفاقات عبر بروتوكول نبض للحياة.</p>
<h2 id="further-extensions-امتدادات-أخرى"><bdi>Further Extensions </bdi>(امتدادات أخرى)</h2>
<p>بالطبع، هناك طرق كثيرة يمكننا بها توسيع هذا التنفيذ وتحسينه.</p>
<h3 id="catching-up-اللحاق-بالركب"><bdi>Catching Up </bdi>(اللحاق بالركب)</h3>
<p>في Multi-Paxos «الخالص»، قد تكون العقد التي تفشل في تلقّي الرسائل متأخّرة عن بقية المجموعة بعدد كبير من الخانات. وما دام لا تُطالَب حالة آلة الحالة الموزّعة إلا عبر انتقالات آلة الحالة، فإن هذا التصميم صالح. أما لقراءة الحالة، فيطلب العميل انتقالاً في آلة الحالة لا يغيّر الحالة فعلاً، لكنه يُرجع القيمة المطلوبة. ويُنفَّذ هذا الانتقال على كامل المجموعة، مما يضمن أنه يُرجع القيمة نفسها في كل مكان، بالاستناد إلى الحالة عند الخانة التي اقترح فيها.</p>
<p>وحتى في الحالة المثلى، هذا بطيء، إذ يتطلّب عدة عمليات ذهاب وإياب لمجرد قراءة قيمة. ولو كان متجر كائنات موزّع يقدّم مثل هذا الطلب لكل وصول إلى كائن، فإن أداءه سيكون بائساً. لكن حين تكون العقدة التي تتلقّى الطلب متأخّرة، فإن تأخّر الطلب أكبر بكثير، إذ يجب على تلك العقدة أن تلحق ببقية المجموعة قبل أن تقدّم اقتراحاً ناجحاً.</p>
<p>ومن الحلول البسيطة تنفيذ بروتوكول بنمط الثرثرة (gossip)، حيث تتواصل كل replica دورياً مع الـ replicas الأخرى لمشاركة أعلى خانة تعرفها ولطلب معلومات عن الخانات المجهولة. وعندئذٍ، حتى لو ضاعت رسالة <code>Decision</code>، ستسرع الـ replica في معرفة القرار من أحد أقرانها.</p>
<h3 id="consistent-memory-usage-استخدام-الذاكرة-المتسق"><bdi>Consistent Memory Usage </bdi>(استخدام الذاكرة المتّسق)</h3>
<p>تقدّم مكتبة إدارة المجموعات موثوقية في حضور مكوّنات غير موثوقة. ولا ينبغي أن تضيف هي عدم موثوقية خاصة بها. وللأسف، لن تعمل Cluster طويلاً دون أن تتعطّل بسبب النمو المتواصل في استخدام الذاكرة وحجم الرسائل.</p>
<p>وفي تعريف البروتوكول، يشكّل القابلون للقبول والـ replicas «ذاكرة» البروتوكول، لذا عليهم أن يتذكّروا كل شيء. فهذه الأصناف لا تعرف أبداً متى ستتلقّى طلباً يخصّ خانة قديمة، ربما من replica أو قائد متأخّر. ولصيانة الصحّة، تحتفظ بقائمة بكل قرار أُخذ منذ بدء المجموعة. والأسوأ أن هذه القرارات تُنقل بين الـ replicas في رسائل <code>Welcome</code>، ما يجعل هذه الرسائل هائلة في مجموعة طويلة العمر.</p>
<p>ومن التقنيات لمعالجة هذه المشكلة أن نأخذ «نقطة تحقّق» (checkpoint) دورية لحالة كل عقدة، مع الاحتفاظ بمعلومات عن عدد محدود من القرارات. أما العقد التي تأخّرت بحيث لم تثبّت كل الخانات حتى نقطة التحقّق، فعليها أن «تعيد ضبط» نفسها بمغادرة المجموعة والانضمام إليها من جديد.</p>
<h4><bdi>Persistent Storage </bdi>(التخزين الدائم)</h4>
<p>على حين أن تعطّل أقلية من أعضاء المجموعة مقبول، فإن سماح القابل للقبول بأن «ينسى» أي قيمة قبلها أو أي وعد قطعه ليس مقبولاً.</p>
<p>وللأسف، هذا هو بالضبط ما يحدث حين يعجز عضو مجموعة ويعيد التشغيل: فنسخة Acceptor المُهيّأة حديثاً لا تملك أي سجل بالوعود التي قطعها سابقتها. والمشكلة في أن النسخة التي بدأت حديثاً تحلّ محل القديمة.</p>
<p>وهناك طريقتان لحل هذه المشكلة. أما الحل الأبسط فيتضمّن كتابة حالة القابل للقبول على القرص وإعادة قراءة تلك الحالة عند بدء التشغيل. أما الحل الأعقد فيتمثّل في إزالة أعضاء المجموعة الفاشلين من المجموعة، واشتراط أن تُضاف أعضاء جدد إليها. وهذا النوع من التعديل الديناميكي لعضوية المجموعة يسمّى «تغيير المشهد» (view change).</p>
<h4><bdi>View Changes </bdi>(تغييرات المشهد)</h4>
<p>يحتاج مهندسو العمليات إلى القدرة على تغيير حجم المجموعات لتلبية متطلبات الحمل والإتاحة. فقد يبدأ مشروع اختبار بسيط بمجموعة مصغّرة من ثلاث عقد، يمكن لأيٍّ منها أن تتعطّل دون أثر. لكن حين ينتقل المشروع إلى «التشغيل الفعلي» (live)، فإن الحمل الإضافي سيتطلّب مجموعة أكبر.</p>
<p>وCluster، على نحوها مكتوبة الآن، لا تستطيع تغيير مجموعة الأقران في مجموعة خوادم دون إعادة تشغيل المجموعة بأكملها. والأفضل لو تستطيع المجموعة الحفاظ على توافق بشأن عضويتها، تماماً كما تفعل بشأن انتقالات آلة الحالة. وهذا يعني أن مجموعة أعضاء المجموعة (أي <em>المشهد</em> view) يمكن تغييرها بمقترحات خاصة لتغيير المشهد. لكن خوارزمية Paxos تعتمد على اتفاق عام بشأن أعضاء المجموعة، لذا علينا تعريف المشهد لكل خانة.</p>
<p>وتعالج Lamport هذا التحدّي في الفقرة الأخيرة من «Paxos Made Simple»:</p>
<blockquote>
<p>We can allow a leader to get <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>α</mi></mrow><annotation encoding="application/x-tex">\\alpha</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0037em;">α</span></span></span></span> commands ahead by letting the set of servers that execute instance <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>i</mi><mo>+</mo><mi>α</mi></mrow><annotation encoding="application/x-tex">i+\\alpha</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.7429em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">i</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0037em;">α</span></span></span></span> of the consensus algorithm be specified by the state after execution of the <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>i</mi></mrow><annotation encoding="application/x-tex">i</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.6595em;"></span><span class="mord mathnormal">i</span></span></span></span>th state machine command.  (Lamport, 2001)</p>
</blockquote>
<p>والفكرة أن كل نسخة من Paxos (خانة) تستخدم المشهد من <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>α</mi></mrow><annotation encoding="application/x-tex">\\alpha</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0037em;">α</span></span></span></span> خانة أسبق. وهذا يتيح للمجموعة أن تعمل على <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>α</mi></mrow><annotation encoding="application/x-tex">\\alpha</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0037em;">α</span></span></span></span> خانة كحد أقصى في أي لحظة، لذا فإن قيمة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>α</mi></mrow><annotation encoding="application/x-tex">\\alpha</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0037em;">α</span></span></span></span> صغيرة جداً تحدّ من التوازي، بينما قيمة <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>α</mi></mrow><annotation encoding="application/x-tex">\\alpha</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0037em;">α</span></span></span></span> كبيرة جداً تجعل تغييرات المشهد بطيئة الأثر.</p>
<p>وفي المسودّات المبكرة لهذا التنفيذ (محفوظة بعناية في تاريخ git!)، نفّذت دعماً لتغييرات المشهد (باستخدام <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>α</mi></mrow><annotation encoding="application/x-tex">\\alpha</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0037em;">α</span></span></span></span> بدلاً من 3). وأدت هذه البسيطة ظاهرياً إلى قدر هائل من التعقيد:</p>
<ul>
<li>تتبّع المشهد لكل واحد من آخر <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>α</mi></mrow><annotation encoding="application/x-tex">\\alpha</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="katex-base"><span class="katex-strut" style="height:0.4306em;"></span><span class="mord mathnormal" style="margin-right:0.0037em;">α</span></span></span></span> خانة مثبَّتة ومشاركته على نحو صحيح مع العقد الجديدة،</li>
<li>تجاهل المقترحات التي لا تتوفّر لها خانة،</li>
<li>كشف العقد الفاشلة،</li>
<li>التسلسل الصحيح لعدة تغييرات مشهد متنافسة، و</li>
<li>نقل معلومات المشهد بين القائد والـ replica.</li>
</ul>
<p>وكانت النتيجة أكبر بكثير من أن تتّسع لهذا الكتاب!</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<p>إلى جانب ورقة Paxos الأصلية وورقة Lamport اللاحقة «Paxos Made Simple»<sup class="footnote-ref"><a href="#fn2" id="fnref2">[2]</a></sup>، أضاف تنفيذنا امتدادات استلهمناها من عدة مصادر أخرى. وأُخذت أسماء الأدوار من «Paxos Made Moderately Complex»<sup class="footnote-ref"><a href="#fn3" id="fnref3">[3]</a></sup>. وكان «Paxos Made Live»<sup class="footnote-ref"><a href="#fn4" id="fnref4">[4]</a></sup> مفيداً بقدر ما يخصّ اللقطات تحديداً، بينما وصف <a href="http://www.scs.stanford.edu/~dm/home/papers/paxos.pdf">«Paxos Made Practical»</a> تغييرات المشهد (وإن لم يكن من النوع الموصوف هنا). ووفّرت ورقة Liskov «From Viewstamped Replication to Byzantine Fault Tolerance»<sup class="footnote-ref"><a href="#fn5" id="fnref5">[5]</a></sup> منظوراً آخر لتغييرات المشهد. وأخيراً، كان <a href="http://stackoverflow.com/questions/21353312/in-part-time-parliament-why-does-using-the-membership-from-decree-n-3-work-to">نقاش على Stack Overflow</a> مفيداً في تعلّم كيفية إضافة الأعضاء وإزالتها من النظام.</p>
<hr class="footnotes-sep">
<section class="footnotes">
<ol class="footnotes-list">
<li id="fn1" class="footnote-item"><p>L. Lamport, &quot;The Part-Time Parliament,&quot; ACM Transactions on Computer Systems, 16(2):133–169, May 1998. <a href="#fnref1" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn2" class="footnote-item"><p>L. Lamport, &quot;Paxos Made Simple,&quot; ACM SIGACT News (Distributed Computing Column) 32, 4 (Whole Number 121, December 2001) 51-58. <a href="#fnref2" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn3" class="footnote-item"><p>R. Van Renese and D. Altinbuken, &quot;Paxos Made Moderately Complex,&quot; ACM Comp. Survey 47, 3, Article 42 (Feb. 2015) <a href="#fnref3" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn4" class="footnote-item"><p>T. Chandra, R. Griesemer, and J. Redstone, &quot;Paxos Made Live - An Engineering Perspective,&quot; Proceedings of the twenty-sixth annual ACM symposium on Principles of distributed computing (PODC '07). ACM, New York, NY, USA, 398-407. <a href="#fnref4" class="footnote-backref">↩︎</a></p>
</li>
<li id="fn5" class="footnote-item"><p>B. Liskov, &quot;From Viewstamped Replication to Byzantine Fault Tolerance,&quot; In <em>Replication</em>, Springer-Verlag, Berlin, Heidelberg 121-149 (2010) <a href="#fnref5" class="footnote-backref">↩︎</a></p>
</li>
</ol>
</section>
`,c={book:s,chapter:a,chapterTitle:n,slug:l,title:e,headings:p,html:t};export{s as book,a as chapter,n as chapterTitle,c as default,p as headings,t as html,l as slug,e as title};
