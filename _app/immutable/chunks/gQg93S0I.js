const e="kinney",t="self-testing-ai-agents",i="وكلاء ذكاء اصطناعي يختبرون أنفسهم",n="lab-translate-the-shelf-loop-to-your-stack",l="تمرين تطبيقي",o=[{depth:2,id:"the-task-المهمة",text:"The task (المهمة)"},{depth:2,id:"step-1-create-the-porting-document-الخطوة-1-أنشئ-وثيقة-الترجمة",text:"Step 1: create the porting document (الخطوة 1: أنشئ وثيقة الترجمة)"},{depth:2,id:"step-2-fill-in-the-exact-paths-and-commands-الخطوة-2-املأ-المسارات-والأوامر-الدقيقة",text:"Step 2: fill in the exact paths and commands (الخطوة 2: املأ المسارات والأوامر الدقيقة)"},{depth:2,id:"step-3-name-the-weakest-link-الخطوة-3-حدد-أضعف-حلقة",text:"Step 3: name the weakest link (الخطوة 3: حدّد أضعف حلقة)"},{depth:2,id:"step-4-add-one-proof-of-life-command-الخطوة-4-أضف-أمرا-واحدا-لإثبات-الحياة",text:"Step 4: add one proof-of-life command (الخطوة 4: أضف أمرًا واحدًا لإثبات الحياة)"},{depth:2,id:"acceptance-criteria-معايير-القبول",text:"Acceptance criteria (معايير القبول)"},{depth:2,id:"troubleshooting-استكشاف-الأخطاء-وإصلاحها",text:"Troubleshooting (استكشاف الأخطاء وإصلاحها)"},{depth:2,id:"extra-goals-أهداف-إضافية",text:"Extra goals (أهداف إضافية)"},{depth:2,id:"the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره",text:"The one thing to remember (الشيء الوحيد الذي يجب تذكّره)"},{depth:2,id:"further-reading-قراءة-إضافية",text:"Further reading (قراءة إضافية)"}],a=`<p>هذا التمرين الملحق هو الجسر العائد إلى الحياة الواقعية.</p>
<p>ستأخذ الحلقات من Shelf وتربطها بالتقنية التي تستخدمها فعلًا، أو بتقنية مرجعية مثل Next.js أو Rails إن أردت تجربة جافة أولًا.</p>
<blockquote>
<p><strong>متطلب سابق</strong></p>
<p>أكمل <a href="https://stevekinney.com/courses/self-testing-ai-agents/porting-the-shelf-loop-to-another-stack">نقل حلقة Shelf إلى تقنية أخرى</a> أولًا. يفترض هذا التمرين أنك تنقل مسؤوليات، لا أنك تنسخ أسماء ملفات على العمياء.</p>
</blockquote>
<h2 id="the-task-المهمة"><bdi>The task </bdi>(المهمة)</h2>
<p>أنشئ خريطة ترجمة ملموسة من حلقة ورشة Shelf إلى تقنية أخرى تهمك.</p>
<h2 id="step-1-create-the-porting-document-الخطوة-1-أنشئ-وثيقة-الترجمة"><bdi>Step 1: create the porting document </bdi>(الخطوة 1: أنشئ وثيقة الترجمة)</h2>
<p>أنشئ <code>LOOP_TRANSLATION.md</code> في جذر المستودع الهدف، أو في مجلد مؤقت إن كنت تفعل هذا كتمرين تخطيط.</p>
<p>ينبغي أن يحتوي الملف على صف واحد لكل من:</p>
<ul>
<li>تعليمات الوكيل</li>
<li>اختبارات الوحدات والتكامل</li>
<li>التحقق عند مستوى المتصفح</li>
<li>تهيئة المصادقة</li>
<li>إعادة ضبط البيانات حتميًا</li>
<li>فحوص وقت التشغيل</li>
<li>وثائق ملف الإخفاق</li>
<li>الطبقة الساكنة</li>
<li>سير عمل التكامل المستمر</li>
<li>فحوص الفحص السريع بعد النشر</li>
<li>حلقة المراجعة</li>
</ul>
<h2 id="step-2-fill-in-the-exact-paths-and-commands-الخطوة-2-املأ-المسارات-والأوامر-الدقيقة"><bdi>Step 2: fill in the exact paths and commands </bdi>(الخطوة 2: املأ المسارات والأوامر الدقيقة)</h2>
<p>لا تتوقف عند التسميات المفاهيمية. اكتب مسارات الملفات والأوامر الفعلية.</p>
<p>سيئ:</p>
<ul>
<li>«سيكون لدينا بعض الاختبارات هنا»</li>
</ul>
<p>جيد:</p>
<ul>
<li>«<code>apps/web/playwright.config.ts</code>»</li>
<li>«<code>bin/rails test:system</code>»</li>
<li>«<code>pnpm lint &amp;&amp; pnpm typecheck</code>»</li>
<li>«<code>test/fixtures/users.yml</code>»</li>
</ul>
<p>إن لم يكن في المستودع الهدف ذلك الجزء بعد، فاكتب الملف أو الأمر الناقص صراحةً كإضافة مقترحة.</p>
<h2 id="step-3-name-the-weakest-link-الخطوة-3-حدد-أضعف-حلقة"><bdi>Step 3: name the weakest link </bdi>(الخطوة 3: حدّد أضعف حلقة)</h2>
<p>اختر الفجوة التي يُرجَّح أكثر من غيرها أن تعيد الإنسان إلى دور المرحّل.</p>
<p>أمثلة:</p>
<ul>
<li>لا تهيئة مصادقة حتمية</li>
<li>لا اختبار فحص سريع عند مستوى المتصفح</li>
<li>مخرجات الإخفاق أرقّ من أن يصلحها الوكيل</li>
<li>لا تعليمات مراجعة للحصول على رأي ثانٍ</li>
</ul>
<p>اكتب أول تغيير ملموس من شأنه أن يضيّق تلك الفجوة.</p>
<h2 id="step-4-add-one-proof-of-life-command-الخطوة-4-أضف-أمرا-واحدا-لإثبات-الحياة"><bdi>Step 4: add one proof-of-life command </bdi>(الخطوة 4: أضف أمرًا واحدًا لإثبات الحياة)</h2>
<p>اختر حلقة واحدة من الخريطة وأثبت فعليًا أنها تستطيع العمل.</p>
<p>أمثلة:</p>
<ul>
<li>شغّل مجموعة اختبارات الوحدات</li>
<li>شغّل اختبار الفحص السريع في المتصفح</li>
<li>شغّل الفحوص الساكنة</li>
<li>أنشئ وثيقة الإخفاق من إخفاق متعمّد</li>
</ul>
<p>هذا يمنع التمرين من أن يتحول إلى خيال معماري.</p>
<h2 id="acceptance-criteria-معايير-القبول"><bdi>Acceptance criteria </bdi>(معايير القبول)</h2>
<ul>
<li>وجود <code>LOOP_TRANSLATION.md</code></li>
<li>لكل حلقة أساسية في Shelf مسؤولية مربوطة في التقنية الهدف</li>
<li>تتضمن الوثيقة مسارات وأوامر دقيقة، لا مفاهيم فقط</li>
<li>تحديد أضعف حلقة حالية صراحةً</li>
<li>تسمية الوثيقة تحسين أول ملموس واحد لتلك الحلقة الضعيفة</li>
<li>تشغيل أمر تحقق واحد مربوط على الأقل أو التحقق منه بتجربة جافة</li>
</ul>
<h2 id="troubleshooting-استكشاف-الأخطاء-وإصلاحها"><bdi>Troubleshooting </bdi>(استكشاف الأخطاء وإصلاحها)</h2>
<ul>
<li>إن وجدت نفسك تنسخ أسماء الملفات آليًا، فارجع وترجم المسؤولية بدلًا من ذلك.</li>
<li>إن كان للتقنية الهدف موضعان محتملان لحلقة واحدة، فاختر واحدًا وبرّر اختياره. الغموض هو العدو هنا.</li>
<li>إن كان المستودع يفتقد نصف الحلقات، فلا بأس. المقصود هو جعل الأجزاء الناقصة صريحة ومرتبة.</li>
</ul>
<h2 id="extra-goals-أهداف-إضافية"><bdi>Extra goals </bdi>(أهداف إضافية)</h2>
<ul>
<li>ترجم الحلقة مرتين: مرة لتقنية JavaScript ومرة لتقنية بنمط Rails.</li>
<li>أضف عمودًا ثانيًا إلى <code>LOOP_TRANSLATION.md</code> يبيّن أي الحلقات مؤتمتة بالفعل وأيها لا يزال يدويًا.</li>
<li>حوّل ملف الترجمة إلى قائمة أعمال للربع القادم من عمل التحقق.</li>
</ul>
<h2 id="the-one-thing-to-remember-الشيء-الوحيد-الذي-يجب-تذكره"><bdi>The one thing to remember </bdi>(الشيء الوحيد الذي يجب تذكّره)</h2>
<p>خريطة الترجمة قيّمة عندما تخبر المهندس التالي بالضبط أين تعيش كل حلقة وأي أمر يثبتها. وأي شيء أكثر ضبابية من ذلك يبقى مجرد إحساس.</p>
<h2 id="further-reading-قراءة-إضافية"><bdi>Further reading </bdi>(قراءة إضافية)</h2>
<ul>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/translate-the-shelf-loop-to-your-stack-solution">الحل</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/porting-the-shelf-loop-to-another-stack">نقل حلقة Shelf إلى تقنية أخرى</a></li>
<li><a href="https://stevekinney.com/courses/self-testing-ai-agents/the-hypothesis">الفرضية</a></li>
</ul>
`,s={book:e,chapter:t,chapterTitle:i,slug:n,title:l,headings:o,html:a};export{e as book,t as chapter,i as chapterTitle,s as default,o as headings,a as html,n as slug,l as title};
