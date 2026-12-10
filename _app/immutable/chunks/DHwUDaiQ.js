const e="kinney",n="self-testing-ai-agents",t="وكلاء ذكاء اصطناعي يختبرون أنفسهم",o="lab-bugbot-on-a-planted-bug",d="مخبر",i=[{depth:2,id:"what-you-can-verify-locally-ما-يمكنك-التحقق-منه-محليا",text:"What you can verify locally (ما يمكنك التحقق منه محليًا)"},{depth:2,id:"what-stays-manual-or-external-ما-يبقى-يدويا-أو-خارجيا",text:"What stays manual or external (ما يبقى يدويًا أو خارجيًا)"},{depth:2,id:"the-setup-التهيئة",text:"The setup (التهيئة)"},{depth:2,id:"the-planted-bug-العلة-المزروعة",text:"The planted bug (العلّة المزروعة)"},{depth:2,id:"what-should-happen-ما-الذي-ينبغي-أن-يحدث",text:"What should happen (ما الذي ينبغي أن يحدث)"},{depth:2,id:"feeding-the-fix-back-through-the-agent-توصيل-الإصلاح-عائدا-عبر-الوكيل",text:"Feeding the fix back through the agent (توصيل الإصلاح عائدًا عبر الوكيل)"},{depth:2,id:"acceptance-criteria-معايير-القبول",text:"Acceptance criteria (معايير القبول)"},{depth:2,id:"expanded-goals-أهداف-موسعة",text:"Expanded goals (أهداف موسّعة)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"further-reading-قراءة-إضافية",text:"Further reading (قراءة إضافية)"}],l=`<p>هذا المخبر عملية مستضافة في معظمه، لا تأليف شيفرة. المشروع الأولي Shelf لا يشحن إعداد المراجع المضبوط ولا الفرع المزروع، لذا هذا المخبر هو حيث تضيف تلك القطع أو تعيد إنشاءها ثم تشغّل حلقة المراجعة بأمانة.</p>
<blockquote>
<p><strong>المتطلبات المسبقة</strong></p>
<p>أكمل <a href="https://stevekinney.com/courses/self-testing-ai-agents/tuning-bugbot-for-your-codebase">ضبط Bugbot لقاعدة شيفرتك</a> أولًا. يفترض هذا المخبر أن لديك إعداد مراجع مضبوطًا بالفعل، وأنك الآن تختبره ضغطًا على علّة معروفة.</p>
</blockquote>
<blockquote>
<p><strong>في المشروع الأولي الحالي</strong></p>
<p>ما زال Shelf يضم نقطة النهاية الإدارية الأساسية، لكنك الآن تُنشئ <code>.cursor/BUGBOT.md</code> أو تستعيده بنفسك، وتُنشئ فرع <code>planted-bug/admin-feature</code> كجزء من المخبر. هذا ما زال في معظمه تمرينًا على عملية مستضافة، لا تمرينًا طويلًا على تأليف الشيفرة.</p>
</blockquote>
<h2 id="what-you-can-verify-locally-ما-يمكنك-التحقق-منه-محليا"><bdi>What you can verify locally </bdi>(ما يمكنك التحقق منه محليًا)</h2>
<p>يمكنك فحص الفرع المزروع، والتأكد من أن الفرق ليس إلا الحارس الإداري الناقص، والتحقق من وجود <code>.cursor/BUGBOT.md</code>، وتشغيل <code>npm run typecheck</code> و<code>npm run lint</code> و<code>npm run test</code> لإثبات أن قضبان الأمان المحلية تبقى خضراء حتى مع وجود العلّة. ذلك التعارض المحلي هو مقصد المخبر كله.</p>
<pre><code class="language-bash">npm run typecheck
npm run lint
npm run <span class="hljs-built_in">test</span>
</code></pre>
<h2 id="what-stays-manual-or-external-ما-يبقى-يدويا-أو-خارجيا"><bdi>What stays manual or external </bdi>(ما يبقى يدويًا أو خارجيًا)</h2>
<p>كل ما هو مثير للاهتمام بعد ذلك يعتمد على GitHub مع تركيب Bugbot حيّ: فتح طلب السحب، وانتظار تعليق المراجع المستضاف، وتسليم التعليق إلى وكيل، والتأكد من أن الدفعة التالية تُغلق النقاش. إن لم يكن لديك بعد نسخة متشعّبة وتركيب Bugbot موصول، فتوقّف بعد التحقق المحلي وسجّل الفجوة المستضافة صراحةً.</p>
<p>ما زال المشروع الأولي Shelf يضم نقطة النهاية الإدارية الأساسية. مهمتك في هذا المخبر أن تضيف إعداد Bugbot، وتُنشئ فرع <strong>planted bug (العلّة المزروعة)</strong>، وتتفرّع من المستودع أو تدفعه، وتفتح طلب سحب من <code>planted-bug/admin-feature</code>، وتنتظر Bugbot حتى يعلّق، وتسلّم التعليق إلى Claude Code، وتراقب الإصلاح يهبط دون أن تشرح العلّة بنفسك.</p>
<h2 id="the-setup-التهيئة"><bdi>The setup </bdi>(التهيئة)</h2>
<p>ستحتاج إلى:</p>
<ul>
<li>نسخة متشعّبة من مستودع Shelf في حساب GitHub الخاص بك.</li>
<li>حساب Cursor مع Bugbot مُفعّلًا. Bugbot إضافة مدفوعة فوق Cursor Pro/Teams في تاريخ الورشة، وإن كانت هناك طبقة مجانية بمراجعات طلبات سحب محدودة — تحقّق من لوحة تحكم Cursor.</li>
<li>وصول إداري لتركيب Bugbot على نسختك المتشعّبة.</li>
</ul>
<p>ركّب Bugbot على نسختك المتشعّبة من Shelf من لوحة تحكم Cursor وامنحه الوصول. تأكّد من أنه نشط بفتح طلب سحب قائم — ينبغي أن يترك Bugbot تعليقًا خلال دقيقة أو دقيقتين.</p>
<p>أنشئ <code>.cursor/BUGBOT.md</code> في جذر المستودع بحسب إرشادات الدرس السابق. في النسخة المستضافة بالكامل من المخبر، أودعه مباشرة في <code>main</code>. وفي مستودع الورشة المحلي، أودعه الآن في فرع عملك الحالي ثم ادمجه في <code>main</code> لاحقًا حين توجد النسخة المتشعّبة.</p>
<h2 id="the-planted-bug-العلة-المزروعة"><bdi>The planted bug </bdi>(العلّة المزروعة)</h2>
<p>انتقل إلى فرع <code>planted-bug/admin-feature</code>:</p>
<pre><code class="language-bash">git checkout planted-bug/admin-feature
</code></pre>
<p>ملف <code>/api/admin/featured-books/+server.ts</code> في الأساس النظيف يبدأ بـ <code>requireAdministrator(locals.user)</code> من <code>$lib/server/authorization</code>. والفرع المزروع يحذف ذلك السطر ويستبدله بفحص مصادقة مجرّد <code>if (!locals.user)</code>. صار كل قارئ مسجّل الدخول قادرًا على تمييز أي كتاب أو إلغاء تمييزه — لكن اختبارات المسار السعيد كلها ما زالت تنجح لأن لا اختبار يغطي حالة قارئ غير مشرف يصل إلى نقطة النهاية.</p>
<p>افتح طلب سحب من <code>planted-bug/admin-feature</code> إلى فرع المشروع الأولي الرئيسي.</p>
<h2 id="what-should-happen-ما-الذي-ينبغي-أن-يحدث"><bdi>What should happen </bdi>(ما الذي ينبغي أن يحدث)</h2>
<p>خلال دقيقة أو دقيقتين من فتح طلب السحب، ينبغي أن ينشر Bugbot تعليقًا مضمّنًا واحدًا على الأقل على الفرق. مع وجود ملف الإعداد المضبوط، ينبغي للتعليق أن:</p>
<ul>
<li>يحدّد السطر المحدد الذي فحص الصلاحية فيه خاطئ.</li>
<li>يوضح لماذا هو خاطئ (مثلًا: «هذا يتحقق فقط من وجود <code>locals.user</code>، لا من <code>locals.user.isAdmin</code>؛ أي مستخدم مسجّل الدخول يستطيع استدعاء نقطة النهاية هذه»).</li>
<li>يقترح إصلاحًا.</li>
</ul>
<p>إن لم يشر Bugbot إلى العلّة من المحاولة الأولى، فذلك معلومة مفيدة — لقد وجدت فجوة في الإعداد. حدّث <code>.cursor/BUGBOT.md</code> لتضمين قاعدة عن نقاط النهاية المخصّصة للمشرفين ثم ادفع مرة أخرى. كرّر حتى يلتقطها الروبوت. هذه هي حلقة الضبط.</p>
<h2 id="feeding-the-fix-back-through-the-agent-توصيل-الإصلاح-عائدا-عبر-الوكيل"><bdi>Feeding the fix back through the agent </bdi>(توصيل الإصلاح عائدًا عبر الوكيل)</h2>
<p>حين يشير Bugbot إلى العلّة، لا تصلحها بنفسك. سلّم التعليق إلى Claude Code:</p>
<blockquote>
<p>اقرأ تعليقات Bugbot على طلب السحب رقم 1. أصلح كل ما وجدته. ادفع إيداعًا جديدًا.</p>
</blockquote>
<p>ينبغي أن يقوم الوكيل بـ:</p>
<ol>
<li>قراءة نص التعليق (عبر <code>gh pr view --comments</code> أو ما يشبهها).</li>
<li>تحديد السطر المتأثر من إشارة التعليق إلى الملف.</li>
<li>تطبيق إصلاح.</li>
<li>دفع إيداع جديد إلى الفرع.</li>
</ol>
<p>ويعيد Bugbot المراجعة على الدفعة الجديدة. فإما يُحلّ التعليق أو يظهر متابعة مصقولة على السطر نفسه.</p>
<h2 id="acceptance-criteria-معايير-القبول"><bdi>Acceptance criteria </bdi>(معايير القبول)</h2>
<ul>
<li><code>.cursor/BUGBOT.md</code> موجود في جذر المستودع ويضم قسمي «ما الذي يُبلَّغ عنه» و«ما الذي تتركه».</li>
<li>فرع <code>planted-bug/admin-feature</code> موجود ولا يُدخل إلا علّة الصلاحية المزروعة فوق فرع العمل النظيف.</li>
<li>الفرع المزروع ما زال يمرّ في بوابات الجودة المحلية (<code>npm run typecheck</code> و<code>npm run lint</code> و<code>npm run test</code>).</li>
<li>إن كان المستودع ما زال محليًا فقط، فالفجوة المستضافة موثّقة في موضع دائم (مثلًا ملاحظة في المستودع تحت <code>docs/</code> أو مسألة) بدلًا من التلويح بها.</li>
<li>Bugbot مركّب على نسختك المتشعّبة من Shelf ونشط على طلبات السحب.</li>
<li>فرع <code>planted-bug/admin-feature</code> موجود ولم يُعدَّل يدويًا بعد إيداع الـ planted bug.</li>
<li>طلب سحب من <code>planted-bug/admin-feature</code> إلى <code>main</code> مفتوح.</li>
<li>نشر Bugbot تعليقًا واحدًا على الأقل على طلب السحب. (إن لم يفعل، فحدّث الإعداد وأعد الدفع حتى يفعل.)</li>
<li>تعليق واحد على الأقل يحدّد علّة فحص الصلاحية على السطر المقصود. (ينبغي أن تطابق معلومات الملف والسطر في التعليق الموضع المزروع.)</li>
<li>سلّمت التعليق إلى Claude Code دون أي شرح إضافي للعلّة.</li>
<li>طبّق Claude Code إصلاحًا ودفع إيداعًا جديدًا.</li>
<li>إما أن Bugbot حلّ النقاش على الدفعة الجديدة أو ترك متابعة مصقولة. لم تبقَ تعليقات من نوع «العلّة ما زالت هناك».</li>
<li>أودعت <code>.cursor/BUGBOT.md</code> في <code>main</code> حتى ترث طلبات السحب المستقبلية الإعداد.</li>
<li>سجل المحادثة بينك وبين Bugbot وClaude Code خالٍ من أي رسالة اضطررت فيها إلى شرح العلّة لأي طرف.</li>
</ul>
<h2 id="expanded-goals-أهداف-موسعة"><bdi>Expanded goals </bdi>(أهداف موسّعة)</h2>
<ul>
<li>ازرع علّة من عندك في فرع جديد وانظر هل يجدها Bugbot بالإعداد الحالي. إن لم يجدها، فصفِّ الإعداد.</li>
<li>أضف قاعدة إلى <code>.cursor/BUGBOT.md</code> عن نمط خاص بقاعدة شيفرة عملك الحقيقي (لا Shelf). لاحظ كيف تتغيّر الصياغة حين يكون السياق مألوفًا بدلًا من مصطنعًا.</li>
<li>جرّب المخبر نفسه مع روبوت مراجعة آخر — CodeRabbit أو مراجعة Copilot أو مراجعة Codex — وقارن المخرجات على الـ planted bug نفسها. لاحظ أيّها كان أسهل في الضبط، وأيّها وجد العلّة أولًا، وأيّها أنتج تعليقات قابلة للتنفيذ.</li>
<li>اكتب إضافة إلى <code>CLAUDE.md</code> تُؤتمت حلقة «اقرأ تعليقات Bugbot، أصلحها، ادفع» في أمر واحد يستطيع الوكيل تشغيله.</li>
</ul>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>الهدف ليس أن يجد Bugbot كل علّة. الهدف أن يجد Bugbot العلّات التي لم تفكّر اختباراتك في فحصها، بلا ضجيج، وأن يستطيع الوكيل الأصلي التصرف بناءً على ما وجده دون أن تلعب أنت دور السكرتير بينهما. حين تعمل تلك الحلقة — الروبوت يشير، والوكيل يصلح، والروبوت يتحقق — تكون قد أضفت مرور مراجعة إلى كل طلب سحب بتكلفة ملف إعداد واحد.</p>
<h2 id="further-reading-قراءة-إضافية"><bdi>Further reading </bdi>(قراءة إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/bugbot-on-a-planted-bug-solution">الحل</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/the-second-opinion">الرأي الثاني</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/tuning-bugbot-for-your-codebase">ضبط Bugbot لقاعدة شيفرتك</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/the-static-layer-as-underlayment">الطبقة الساكنة كطبقة أساس</a></li>
</ul>
`,a={book:e,chapter:n,chapterTitle:t,slug:o,title:d,headings:i,html:l};export{e as book,n as chapter,t as chapterTitle,a as default,i as headings,l as html,o as slug,d as title};
