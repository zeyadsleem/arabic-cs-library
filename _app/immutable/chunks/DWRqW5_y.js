const t="kinney",e="enterprise-ui",n="واجهات المؤسسات",s="framework-migration-patterns",r="أنماط ترحيل أطر العمل",a=[{depth:2,id:"the-bridge-layer-طبقة-الجسر",text:"The bridge layer (طبقة الجسر)"},{depth:2,id:"dual-bootstrapping-الإقلاع-المزدوج",text:"Dual bootstrapping (الإقلاع المزدوج)"},{depth:2,id:"shared-state-across-frameworks-الحالة-المشتركة-بين-الأطر",text:"Shared state across frameworks (الحالة المشتركة بين الأطر)"},{depth:2,id:"the-quottwo-systems-taxquot-ضريبة-النظامين",text:"The &quot;two systems tax&quot; («ضريبة النظامين»)"},{depth:2,id:"the-70-stall-توقف-70",text:"The 70% stall (توقف 70%)"},{depth:2,id:"what-etsy-got-right-ما-أصاب-فيه-etsy",text:"What Etsy got right (ما أصاب فيه Etsy)"},{depth:2,id:"what-lyft-got-wrong-ما-أخطأت-فيه-lyft",text:"What Lyft got wrong (ما أخطأت فيه Lyft)"},{depth:2,id:"routing-mechanisms-for-the-bridge-آليات-التوجيه-للجسر",text:"Routing mechanisms for the bridge (آليات التوجيه للجسر)"},{depth:2,id:"piloting-the-migration-تجربة-الترحيل-الأولية",text:"Piloting the migration (تجربة الترحيل الأولية)"},{depth:2,id:"data-architecture-migration-ترحيل-معمارية-البيانات",text:"Data architecture migration (ترحيل معمارية البيانات)"},{depth:3,id:"redux-to-react-query-الانتقال-من-redux-إلى-react-query",text:"Redux to React Query (الانتقال من Redux إلى React Query)"},{depth:3,id:"rest-to-graphql-الانتقال-من-rest-إلى-graphql",text:"REST to GraphQL (الانتقال من REST إلى GraphQL)"},{depth:3,id:"the-ssr-and-server-components-frontier-حدود-التصيير-على-الخادم-ومكونات-الخادم",text:"The SSR and Server Components frontier (حدود التصيير على الخادم ومكوّنات الخادم)"},{depth:2,id:"validating-at-scale-التحقق-على-نطاق-واسع",text:"Validating at scale (التحقق على نطاق واسع)"},{depth:2,id:"the-shortest-useful-summary-أقصر-ملخص-مفيد",text:"The shortest useful summary (أقصر ملخص مفيد)"},{depth:2,id:"tldr-الخلاصة-السريعة",text:"TL;DR (الخلاصة السريعة)"},{depth:3,id:"the-bridge-layer-طبقة-الجسر-1",text:"The bridge layer (طبقة الجسر)"},{depth:3,id:"the-two-systems-tax-ضريبة-النظامين",text:"The two systems tax (ضريبة النظامين)"}],o=`<p>إذن، تطبيقك مبني على إطار عمل إما مهمَل أو غير مدعوم أو متأخر بإصدارين رئيسيين عن الإصدار الحالي. وستحب أن تكون على النسخة الحديثة — أو على إطار مختلف تمامًا — لكن التطبيق فيه مئات المسارات، وعشرات المساهمين، ومستخدمون حقيقيون يتوقعون أن يظل يعمل بينما تحلّ هذه المشكلة.</p>
<p>هذه هي مشكلة ترحيل أطر العمل، وهنا يلتقي <a href="https://stevekinney.com/courses/enterprise-ui/strangler-fig-introduction">مفهوم شجرة الخنّاق التينيّ</a> بالواقع الفوضوي لدورات التصيير والحالة المشتركة ورموز المصادقة. تمنحك شجرة الخنّاق التينيّ استراتيجية التوجيه: ضع واجهة أمامية أمام النظام، ووجّه تدريجيًا، واحذف المسار القديم عندما يثبت المسار الجديد نفسه. ويغطي هذا القسم ما يحدث <em>داخل</em> تلك الواجهة — هندسة الجسر التي تتيح لاثنين من الأطر التعايش في التطبيق نفسه دون تراجع.</p>
<h2 id="the-bridge-layer-طبقة-الجسر"><bdi>The bridge layer </bdi>(طبقة الجسر)</h2>
<p>عندما تشغّل إطارين جنبًا إلى جنب — مثلًا تطبيق شامل بـAngularJS وتطبيق React حديث — فإنهما لا يعرف أحدهما الآخر بطبيعته. فلديهما دورتا تصيير مختلفتان، ونظاما حقن تبعيات مختلفان، وتوقعان مختلفان حول من يملك DOM. و<strong>طبقة الجسر</strong> هي البنية التحتية التي تبنيها ليتعايش وقتا التشغيل هذان دون تصادم.</p>
<pre><code>flowchart TD
    Shell[&quot;Application Shell&quot;]
    Shell --&gt; Router[&quot;Route Dispatcher&quot;]
    Router --&gt;|&quot;modern routes&quot;| Modern[&quot;React App&quot;]
    Router --&gt;|&quot;legacy routes&quot;| Legacy[&quot;AngularJS App&quot;]
    Modern &lt;--&gt;|&quot;shared state&quot;| Bridge[&quot;Bridge Layer&quot;]
    Legacy &lt;--&gt;|&quot;shared state&quot;| Bridge
    Bridge --&gt; AuthStore[&quot;Shared Auth\\n(JWT in cookie)&quot;]
    Bridge --&gt; StateAdapter[&quot;State Adapter\\n(event bus / shared store)&quot;]
</code></pre>
<p>وللجسر ثلاث مهام:</p>
<ul>
<li><strong>مزامنة الحالة</strong>: إذا حدّث المستخدم بيانات في مكوّن قديم، رأى المكوّن الحديث التغيير، والعكس.</li>
<li><strong>مشاركة المصادقة</strong>: يقرأ الإطاران من رمز المصادقة نفسه فلا يؤدي التنقل بينهما إلى تسجيل دخول جديد.</li>
<li><strong>تنسيق دورة الحياة</strong>: لا تتصادم دورة الهضم (digest) القديمة مع الدورة التفاعلية الحديثة ولا تُطلقا حلقات تحديث لا نهائية.</li>
</ul>
<p>الأوليان قابلتان للحل بأنماط معروفة. أما الثالثة فهناك تعيش <strong>errors (الأخطاء)</strong> الخفية.</p>
<h2 id="dual-bootstrapping-الإقلاع-المزدوج"><bdi>Dual bootstrapping </bdi>(الإقلاع المزدوج)</h2>
<p>أكثر أنماط الجسر شيوعًا هو <strong>الإقلاع المزدوج</strong>: يهيّئ الإطاران ويُركّبان في الصفحة نفسها، وكل منهما يملك منطقة من DOM. ويوفّر هيكل رقيق — غالبًا HTML مستقل عن الأطر — الواجهة الخارجية (التنقل، والترويسة، والتذييل) ويركّب جذر الإطار النشط في <code>div</code> حاوية.</p>
<p>وفي ترحيلات AngularJS إلى Angular تحديدًا، تُنشئ مكتبة <a href="https://angular.dev/guide/upgrade">ngUpgrade</a> وضعًا هجينًا يمكن فيه «تخفيض» مكوّنات Angular لتعمل داخل قوالب AngularJS، و«ترقية» خدمات AngularJS لحقنها في مكوّنات Angular. وهذا مخرج طارئ من الجهة الأولى مصمّم لهذا النوع من الانتقال التدريجي بالضبط.</p>
<p>وفي الترحيلات إلى React أو Vue من AngularJS، يتضمن النمط عادةً لفّ مكوّنات الإطار الجديد كـ<a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_components">عناصر مخصّصة</a> (مكوّنات الويب) وتصييرها داخل توجيهات AngularJS. وتُؤتمت مكتبات مثل <code>react2angular</code> و<code>ngVue</code> الشكل المتكرر للمغلّف. ويبدو الشكل العام هكذا:</p>
<p><em>bridge/react-wrapper.directive.ts</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { createRoot } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;react-dom/client&#x27;</span>;
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">ModernDashboard</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;@app/dashboard&#x27;</span>;

angular.<span class="hljs-title function_">module</span>(<span class="hljs-string">&#x27;legacyApp&#x27;</span>).<span class="hljs-title function_">directive</span>(<span class="hljs-string">&#x27;modernDashboard&#x27;</span>, <span class="hljs-function">() =&gt;</span> ({
  <span class="hljs-attr">restrict</span>: <span class="hljs-string">&#x27;E&#x27;</span>,
  <span class="hljs-attr">link</span>: <span class="hljs-function">(<span class="hljs-params">scope, element</span>) =&gt;</span> {
    <span class="hljs-keyword">const</span> root = <span class="hljs-title function_">createRoot</span>(element[<span class="hljs-number">0</span>]);
    root.<span class="hljs-title function_">render</span>(<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ModernDashboard</span> /&gt;</span></span>);

    scope.$on(<span class="hljs-string">&#x27;$destroy&#x27;</span>, <span class="hljs-function">() =&gt;</span> root.<span class="hljs-title function_">unmount</span>());
  },
}));
</code></pre>
<p><em>ملاحظة:</em> يركّب شجرة مكوّنات React داخل توجيه AngularJS.</p>
<p><em>ملاحظة:</em> ينظّف جذر React عندما يهدم AngularJS نطاق التوجيه.</p>
<p>الانتظام الجوهري هنا هو تنظيف دورة الحياة. فإذا هُدم نطاق AngularJS (غادر المستخدم الصفحة)، يجب إلغاء تركيب جذر React. وإذا اشترك مكوّن React في مخزن مشترك، يجب تنظيف الاشتراك عند إلغاء التركيب. وتسريب الاشتراكات أو عُقد DOM المهجورة أكثر errors شيوعًا في أنظمة الإقلاع المزدوج، ويظهر كتزايد تدريجي في استهلاك الذاكرة لا يبدو إلا في الاستخدام المستمر.</p>
<h2 id="shared-state-across-frameworks-الحالة-المشتركة-بين-الأطر"><bdi>Shared state across frameworks </bdi>(الحالة المشتركة بين الأطر)</h2>
<p>عندما يصيّر الإطاران مكوّنات تعتمد على البيانات نفسها، فأنت تحتاج إلى مصدر حقيقة واحد يستطيع وقتا التشغيل القراءة منه والكتابة فيه. والنهج المعتاد هو إخراج الحالة المشتركة إلى شيء مستقل عن الأطر — ناقل أحداث عادي، أو observable مشترك، أو مكتبة مخزن صغيرة مثل <a href="https://stevekinney.com/courses/enterprise-ui/nanostores">nanostores</a> لها ارتباطات مع كلا الإطارين.</p>
<p><em>bridge/shared-state.ts</em></p>
<pre><code class="language-typescript"><span class="hljs-keyword">import</span> { atom } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;nanostores&#x27;</span>;

<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> currentUser = atom&lt;<span class="hljs-title class_">User</span> | <span class="hljs-literal">null</span>&gt;(<span class="hljs-literal">null</span>);
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> notifications = atom&lt;<span class="hljs-title class_">Notification</span>[]&gt;([]);
</code></pre>
<p><em>ملاحظة:</em> ذرّات مستقلة عن الأطر يستطيع React وAngularJS الاشتراك فيها معًا.</p>
<p>يستخدم جانب React الدالة <code>useStore(currentUser)</code>. ويستخدم جانب AngularJS خدمة تشترك في الذرّة وتُطلق <code>$scope.$apply()</code> عند تغيّر القيمة. ويرى الإطاران القيمة نفسها، وتنتشر الكتابات من أي جانب فورًا.</p>
<blockquote>
<p><strong>احترس من دورة الهضم</strong></p>
<p>يعمل كشف التغييرات في AngularJS على دورات الهضم، لا على اشتراكات تفاعلية. فعندما يُحدَّث مخزن خارجي، لن يلاحظ AngularJS ذلك إلا إذا أطلقت دورة هضم صراحةً. ولفّ نداء الاشتراك في <code>$scope.$apply()</code> يعالج ذلك، لكن نداء <code>$apply</code> أثناء دورة هضم تعمل بالفعل يُطلق خطأً. استخدم <code>$scope.$applyAsync()</code> أو افحص <code>$$phase</code> إن واجهت هذا — فهو بالضبط نوع أخطاء التوافق الخفية التي يقدمها الإقلاع المزدوج.</p>
</blockquote>
<p>المصادقة حالة خاصة من الحالة المشتركة بمخاطر أعلى. والنهج المعياري هو تخزين رمز المصادقة (عادةً JWT) في ملف تعريف <code>HttpOnly</code> أو مفتاح <code>sessionStorage</code> مشترك، ثم يفحص الإطاران ذلك المخزن المركزي. ولا «يملك» أي من الإطارين المصادقة — فهي شأن يخصّ الهيكل أو طبقة الجسر. وهذا يمنع الحالة التي يتطلب فيها التنقل من مسار React إلى مسار قديم أن يسجّل المستخدم الدخول مرة أخرى.</p>
<h2 id="the-quottwo-systems-taxquot-ضريبة-النظامين"><bdi>The &quot;two systems tax&quot; </bdi>(«ضريبة النظامين»)</h2>
<p>أثناء أي ترحيل إطار عمل، يصون فريقك وقتيْ تشغيل للتصيير، ومجموعتين من اصطلاحات الأدوات، ونموذجين ذهنيين لتدفق البيانات في التطبيق. وهذا العبء — الوقت المصروف على الجسر والمزامنة وتنقيح مشكلات التوافق والتنقل بين النماذج الذهنية — هو <strong>ضريبة النظامين</strong>.</p>
<p>إنها كلفة حقيقية، وهي سبب تعطّل كثير من الترحيلات. والضريبة في أعلى مستوياتها في البداية، حين تكون بنية الجسر قيد البناء والمطوّرون يتعلمون العمل عبر النظامين. وتنخفض مع انتقال مزيد من التطبيق إلى الإطار المستهدف وتقلّص مساحة السطح القديمة.</p>
<pre><code>flowchart LR
    subgraph Tax[&quot;Two Systems Tax Over Time&quot;]
        direction LR
        High[&quot;High overhead:\\nbuilding the bridge&quot;]
        Mid[&quot;Declining overhead:\\nmoving routes&quot;]
        Low[&quot;Minimal overhead:\\ndeleting legacy&quot;]
    end
    High --&gt; Mid --&gt; Low
</code></pre>
<p>وتدير الفرق هذه الضريبة بعدة طرق:</p>
<ul>
<li><strong>نموذج التناوب</strong>: يُخصَّص جزء من كل دورة تطوير (sprint) لعمل <strong>migration (الترحيل)</strong>، فتواصل الميزات وتيرتها بينما تتقلّص البصمة القديمة.</li>
<li><strong>فريق منصة</strong>: تتولى مجموعة مخصصة بنية الجسر وأدواته، بينما تواصل فرق الميزات التسليم على أي إطار تستخدمه مساراتها.</li>
<li><strong>قاعدة migration أولًا</strong>: الميزات الجديدة تذهب إلى الإطار الحديث، ولا تتلقى الشفرة القديمة إلا إصلاحات errors. وهذا يمنع الجانب القديم من النمو بينما تحاول تقليصه.</li>
</ul>
<p>القاعدة الثالثة هي الأهم والأكثر انتهاكًا. فكل ميزة جديدة تحلّ في قاعدة الشفرة القديمة تمدّد الجدول الزمني للترحيل وتزيد مساحة سطح الجسر. وإذا كان للترحيل أن ينجح، <em>يجب</em> أن يذهب العمل الجديد إلى النظام الجديد. وكما غطينا في <a href="https://stevekinney.com/courses/enterprise-ui/strangler-fig-introduction">مدخل شجرة الخنّاق التينيّ</a>: إذا استمر العمل الجديد في التدفق إلى الشفرة القديمة، فأنت لا تخنقها. بل تُغذّيها بالفيتامينات.</p>
<h2 id="the-70-stall-توقف-70"><bdi>The 70% stall </bdi>(توقف 70%)</h2>
<p>هناك نمط فشل شائع: تُهاجر الميزات الأكثر وضوحًا والأعلى حركة مبكرًا — الصفحة الرئيسية، ولوحة التحكم الأساسية، وتدفق إتمام الشراء — لكن الجوهر القديم المعقّد ومنخفض الحركة يبقى. فلا أحد يريد لمس لوحة الإدارة المبنية في 2017. ووحدة التقارير فيها منطق عمل غير موثّق لا يفهمه أحد تمامًا. وصفحة الإعدادات فيها نموذج بأربعين حقلًا وتحقق مخصّص أقدم من الفريق الحالي.</p>
<p>هذا هو <strong>توقف 70%</strong>: يصل migration إلى نقطة تكون فيها الـ30% المتبقية أصعب بشكل غير متناسب من كل ما سبق، فتنتقل طاقة المؤسسة إلى الميزات الجديدة بدل إتمام العمل. والنتيجة معمارية هجينة دائمة — لا كخيار متعمد بل كخيار عارض.</p>
<p>يتطلب منع التوقف تعريفًا صارمًا لـ«الانتهاء». فـ migration لا يكتمل عندما تعمل المسارات عالية الحركة في الإطار الجديد. بل يكتمل عندما لا يبقى للتطبيق القديم أي مسار، ويُوقف خادم تطويره، ويُحذف مجلده، وتُزال تبعيات بنائه من المشروع. وإذا لم يتضمن تعريف الانتهاء الحذف، فلن يحدث الحذف.</p>
<p>تميل الفرق التي تتفادى التوقف بنجاح إلى استخدام <strong>السقّاطة (ratcheting)</strong> — قواعد وقت البناء أو وقت الفحص تمنع كتابة شفرة جديدة على الطراز القديم. قاعدة ESLint تُعلّم الاستيرادات من المجلد القديم. وفحص CI يفشل إذا زاد عدد الملفات القديمة. ولوحة تحكم تتبّع تقدم migration وتُظهر العمل المتبقي. وهذه هي أنماط الفرض المعماري نفسها من <a href="https://stevekinney.com/courses/enterprise-ui/writing-eslint-rules">كتابة قواعد ESLint الخاصة بنا</a>، مطبّقة على تتبّع migration بدل حدود الحزم.</p>
<h2 id="what-etsy-got-right-ما-أصاب-فيه-etsy"><bdi>What Etsy got right </bdi>(ما أصاب فيه Etsy)</h2>
<p>يُعد ترحيل Etsy الممتد سنوات لسبعة عشر ألف ملف JavaScript إلى TypeScript من أفضل قصص النجاح توثيقًا. ويصف <a href="https://www.etsy.com/codeascraft/etsys-journey-to-typescript">مدوّنتهم الهندسية</a> استراتيجية تبنٍّ تدريجي مدفوعة بقرارات رئيسية قليلة:</p>
<ul>
<li>كتبوا أنواع الأدوات الأساسية والمكتبات المشتركة أولًا — نهج <strong>البنية التحتية أولًا</strong>. فكان لدى مطوّري الميزات أنواع عالية الجودة من اليوم الأول لتحويلاتهم.</li>
<li>ميّزوا بين ملفات <code>.ts</code> «موثوقة» (لها توقيعات أنواع دقيقة) وملفات <code>.js</code> القديمة (التي قد يكون فيها <code>any</code> في كل مكان). وهذا منح المطوّرين ثقة بأن الشفرة المكتوبة بالأنواع <em>مكتوبة بالأنواع فعلًا</em>، لا مجرد أعيدت تسميتها.</li>
<li>ركّزوا على المناطق النشطة التطوير بدل محاولة تحويل الشفرة الخاملة. فالملفات التي لم تُلمس خلال سنة كان يمكنها الانتظار.</li>
<li>فعّلوا أعلام TypeScript الصارمة تدريجيًا، مُصعِّدين الصرامة مجلدًا بمجلد بدل تبديل <code>strict: true</code> على المستوى العام والغرق في errors.</li>
</ul>
<p>نجح migration لأنه صُمّم لتحقيق قيمة تدريجيًا. فكل ملف محوّل جعل الشفرة المحيطة أسهل في التعامل. ولم يكن المطوّرون يحوّلون الملفات كعبء — بل كانوا يحسّنون بيئة عملهم.</p>
<p>وهذا هو المبدأ نفسه الذي ناقشناه في <a href="https://stevekinney.com/courses/enterprise-ui/scaling-typescript">توسيع نطاق TypeScript</a>: نظام الأنواع أنفع ما يكون عندما يكون موثوقًا، والموثوقية تأتي من الصرامة في المواضع المهمة لا من التسامح في كل مكان.</p>
<h2 id="what-lyft-got-wrong-ما-أخطأت-فيه-lyft"><bdi>What Lyft got wrong </bdi>(ما أخطأت فيه Lyft)</h2>
<p>و<a href="https://www.datafold.com/data-migration-guide/what-data-practitioners-wish-they-knew">قصة تحذيرية</a> من Lyft تُظهر المسار المعاكس. فما بدأ كترحيل منصة تضخّم حين حاول الفريق في الوقت نفسه إعادة تصميم نموذج البيانات وتحسين الأداء وإعادة هيكلة التطبيق كله. واستغرق migration وقتًا طويلًا حتى أصبحت المنصة <em>المستهدفة</em> قديمة قبل أن ينتهي migration.</p>
<p>هذه هي «الكارثة المزدوجة» للترحيلات المتأخرة: تفقد وتيرتك أثناء الانتقال <em>و</em>تتحرك الوجهة من تحت قدميك. كان يُفترض أن يستغرق migration الأصلي بضعة أرباع سنة. واستغرق سنوات. وفي النهاية بقي الفريق عالقًا على نظام قديم بعد بذل جهد هائل للوصول إليه.</p>
<p>والدرس هو انضباط النطاق. ينبغي أن يغيّر migration إطار العمل — لا نموذج البيانات، ولا مجموعة الميزات، ولا طوبولوجيا <strong>deployment (النشر)</strong>، ولا نهج إدارة الحالة. وإذا أردت تغيير كل ذلك، فافعله بالتتابع. ومحاولة تحديث كل شيء في الوقت نفسه هي كيف ينتهي بك الأمر ببناء نظام يصبح قديمًا قبل إطلاقه.</p>
<blockquote>
<p><strong>migration في مقابل التحديث</strong></p>
<p>«رحّل إطار العمل» و«حدّث المعمارية» مشروعان مختلفان يتصادف أنهما يتقاطعان زمنيًا. والخلط بينهما هو السبب الأكثر شيوعًا لفشل migration. انقل الشفرة أولًا. <em>ثم</em> أعد هيكلة المعمارية في الإطار الجديد، حيث لديك أدوات حديثة وأساس نظيف للعمل عليه.</p>
</blockquote>
<h2 id="routing-mechanisms-for-the-bridge-آليات-التوجيه-للجسر"><bdi>Routing mechanisms for the bridge </bdi>(آليات التوجيه للجسر)</h2>
<p>يغطي <a href="https://stevekinney.com/courses/enterprise-ui/strangler-fig-introduction">مدخل شجرة الخنّاق التينيّ</a> مفهوم التوجيه العام. وفي ترحيلات الأطر تحديدًا، هناك ثلاثة تنفيذات شائعة:</p>
<table>
<thead>
<tr>
<th>الآلية</th>
<th>أين تعمل</th>
<th>كيف تعمل</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>الوكيل العكسي</strong></td>
<td>البنية التحتية (NGINX، طرف شبكة توصيل المحتوى)</td>
<td>تُقسَّم المسارات بحسب مسار URI على مستوى الشبكة. وهو الخيار الأكثر فصلًا، لكن مشاركة حالة الجلسة عبر أصول مختلفة تتطلب عملًا إضافيًا.</td>
</tr>
<tr>
<td><strong>جسر التوجيه في المتصفح</strong></td>
<td>التطبيق (موجّه SPA)</td>
<td>يحمّل موجّه موحّد حزم أطر مختلفة بحسب عنوان URL. ويحافظ على إحساس الصفحة الواحدة لكنه يتطلب إدارة حذرة لـCSS العام والحالة على مستوى النافذة.</td>
</tr>
<tr>
<td><strong>الهيكل المشترك</strong></td>
<td>التطبيق (اتحاد الوحدات)</td>
<td>هيكل رقيق مستقل عن الأطر ينسّق التطبيقات الدقيقة. وهو الخيار الأكثر تطورًا — يتولى الصفحات الهجينة التي تتعايش فيها المكوّنات القديمة والحديثة في العرض نفسه.</td>
</tr>
</tbody>
</table>
<p>نهج الوكيل العكسي أبسطها تنفيذًا وأكثرها أمانًا تشغيليًا. وهو أيضًا الأسهل في الرجوع: إذا واجه مسار مهاجَر مشكلات، تغيّر إعداد الوكيل فتعود الحركة إلى التطبيق القديم. والجانب السلبي أن التنقل بين المسارات القديمة والحديثة يُطلق تحميلات كاملة للصفحة، ما يكسر وهم الصفحة الواحدة.</p>
<p>يحافظ التوجيه في المتصفح على تنقل سلس لكنه يُدخل مخاطر تصادم الأطر — تسرّب CSS عبر الحدود، وتعارض المتغيرات العامة، وتداخل معالجات الأحداث. وإذا سلكت هذا الطريق، فعزل CSS عبر Shadow DOM أو وحدات CSS أو اصطلاحات تسمية صارمة غير قابل للتفاوض.</p>
<p>نهج الهيكل المشترك، المنفّذ عادةً بـ<a href="https://stevekinney.com/courses/enterprise-ui/module-federation">اتحاد الوحدات</a>، هو الأكثر مرونة لكنه الأكثر تعقيدًا أيضًا. وهو الخيار الصحيح عندما تحتاج إلى صفحات هجينة — حيث يتعايش شريط جانبي قديم مع منطقة محتوى حديثة أثناء الانتقال — لكن العبء التشغيلي كبير. لا تلجأ إليه إلا إذا احتجت فعلًا إلى هذا المستوى من التفصيل.</p>
<pre><code>flowchart TD
    subgraph Proxy[&quot;Reverse Proxy&quot;]
        direction LR
        P_CDN[&quot;CDN / NGINX&quot;] --&gt; P_New[&quot;Modern App&quot;]
        P_CDN --&gt; P_Old[&quot;Legacy App&quot;]
    end

    subgraph ClientRouter[&quot;Client-Side Bridge&quot;]
        direction LR
        CR_Router[&quot;SPA Router&quot;] --&gt; CR_New[&quot;React Bundle&quot;]
        CR_Router --&gt; CR_Old[&quot;AngularJS Bundle&quot;]
    end

    subgraph Shell[&quot;Shared Shell&quot;]
        direction LR
        S_Shell[&quot;App Shell&quot;] --&gt; S_New[&quot;React Remote&quot;]
        S_Shell --&gt; S_Old[&quot;Legacy Remote&quot;]
        S_Shell --&gt; S_Hybrid[&quot;Hybrid Page\\n(both frameworks)&quot;]
    end
</code></pre>
<h2 id="piloting-the-migration-تجربة-الترحيل-الأولية"><bdi>Piloting the migration </bdi>(تجربة الترحيل الأولية)</h2>
<p>نصيحة Luca Mezzalira لانتقالات الواجهات الدقيقة تسري بالقدر نفسه على ترحيلات الأطر: جرّب تدفقًا من الطرف إلى الطرف بمسار مهاجَر واحد قبل الالتزام بـ migration كاملًا. اختر شيئًا مكتفيًا بذاته نسبيًا ومنخفض المخاطر — صفحة إعدادات، أو قسم مساعدة، أو لوحة تحكم داخلية — وهاجره بالكامل. واختبر التدفق كله من التطوير حتى deployment والمراقبة.</p>
<p>تتحقق التجربة الأولية من بنية الجسر، وتكشف ثغرات البنية التحتية (مثل غياب المصادقة المشتركة)، وتمنح الفريق خبرة بسير عمل الإقلاع المزدوج قبل أن ترتفع المخاطر. فإذا استغرقت التجربة أسبوعين، صار لديك أساس واقعي لتقدير الباقي. وإذا استغرقت شهرين، فقد تعلمت شيئًا مهمًا قبل أن تراهن على خارطة الطريق.</p>
<h2 id="data-architecture-migration-ترحيل-معمارية-البيانات"><bdi>Data architecture migration </bdi>(ترحيل معمارية البيانات)</h2>
<p>يحظى ترحيل إطار العمل بكل الاهتمام، لكن ترحيل معمارية البيانات — كيف يجلب تطبيقك حالة الخادم ويخزّنها مؤقتًا ويديرها — غالبًا ما يكون التغيير الأهدأ والأعلى أثرًا. فقاعدة شفرة تستبدل React بـVue لكنها تبقي طبقة البيانات المطوّلة المثقلة بالنماذج المتكررة لم تتحدّث كثيرًا. إنها نقلت الأثاث دون إصلاح السباكة.</p>
<h3 id="redux-to-react-query-الانتقال-من-redux-إلى-react-query"><bdi>Redux to React Query </bdi>(الانتقال من Redux إلى React Query)</h3>
<p>تميل تطبيقات Redux واسعة النطاق إلى تجميع نوع محدد من التضخّم: أنواع الإجراءات، ومنشئات الإجراءات، وthunks، والمخفّضات (reducers)، والمحدِّدات (selectors)، والوسيط — كل ذلك لإدارة ما هو في جوهره <em>ذاكرة مؤقتة للخادم</em>. فالبيانات ليست حالة تطبيق بالمعنى الجوهري. بل نسخة محلية من شيء يعيش على خادم، وله شؤونه الخاصة من التقادم والإبطال وإعادة الجلب.</p>
<p>ويتعامل <a href="https://tanstack.com/query/latest">React Query</a> (الآن TanStack Query) مع بيانات الخادم على أنها ذلك بالضبط — ذاكرة مؤقتة متخصصة بآليات مدمجة للإبطال وإعادة الجلب في الخلفية والتحديثات المتفائلة. ويُجرى migration من Redux إلى React Query عادةً تدريجيًا، بميزة واحدة في كل مرة:</p>
<ul>
<li>حدّد وحدة ميزة في Redux (duck) تدير أساسًا بيانات الخادم — قائمة مستخدمين، أو مجموعة طلبات، أو تدفق تغذية لوحة تحكم.</li>
<li>أعد كتابة جلب البيانات كخُطّاف <code>useQuery</code>. فيتولى الخُطّاف حالات التحميل وـ error والتخزين المؤقت وإعادة الجلب تلقائيًا.</li>
<li>أزل إجراءات Redux ومخفّضاته ومحدِّداته المقابلة.</li>
<li>وكرّر مع الميزة التالية.</li>
</ul>
<pre><code class="language-typescript"><span class="hljs-comment">// Before: Redux thunk + reducer + selector for fetching orders</span>
<span class="hljs-title function_">dispatch</span>(<span class="hljs-title function_">fetchOrders</span>());
<span class="hljs-keyword">const</span> orders = <span class="hljs-title function_">useSelector</span>(selectOrders);
<span class="hljs-keyword">const</span> isLoading = <span class="hljs-title function_">useSelector</span>(selectOrdersLoading);

<span class="hljs-comment">// After: React Query hook</span>
<span class="hljs-keyword">const</span> { <span class="hljs-attr">data</span>: orders, isLoading } = <span class="hljs-title function_">useQuery</span>({
  <span class="hljs-attr">queryKey</span>: [<span class="hljs-string">&#x27;orders&#x27;</span>],
  <span class="hljs-attr">queryFn</span>: <span class="hljs-function">() =&gt;</span> api.<span class="hljs-title function_">getOrders</span>(),
});
</code></pre>
<p>أثناء الانتقال يتعايش النظامان. فتظل الميزات القديمة تستخدم Redux بينما تستخدم الميزات الجديدة React Query. وكلما هاجرت ميزات أكثر تقلّص مخزن Redux حتى يختفي كليًا أو يُختصر إلى مخزن صغير لحالة واجهة عامة فعلًا — أشياء مثل فتح/إغلاق الشريط الجانبي، أو السمة النشطة، أو ظهور النوافذ الحوارية — وهي ليست بيانات خادم على الإطلاق.</p>
<p>وانضباط النطاق من قسم ترحيل الأطر يسري هنا أيضًا. رحّل طبقة البيانات <em>منفصلةً</em> عن إطار العمل. وإذا كنت تستبدل React بشيء آخر، وتنتقل من Redux إلى React Query، وتعيد هيكلة طبقة API في الوقت نفسه، فأنت قد بنيت فشل Lyft داخل خطة مشروعك.</p>
<h3 id="rest-to-graphql-الانتقال-من-rest-إلى-graphql"><bdi>REST to GraphQL </bdi>(الانتقال من REST إلى GraphQL)</h3>
<p>بالنسبة إلى التطبيقات التي تستهلك عشرات نقاط نهاية REST، يوفّر الانتقال إلى <a href="https://graphql.org/">GraphQL</a> طبقة تجميع واحدة تُلغي الجلب الزائد (الحصول على حقول أكثر مما تحتاج) والجلب الناقص (إجراء N+1 طلبًا لتجميع عرض واحد).</p>
<p>لا يتضمن migration تقريبًا أبدًا إعادة كتابة الواجهة الخلفية. بل يجلس خادم GraphQL بين الواجهة الأمامية وواجهات REST القائمة. فتنادي محلّلات GraphQL نقاط نهاية REST كمصدر بيانات، وتحصل الواجهة الأمامية على ميزة استعلامات تصريحية برحلة واحدة دون أن يلمس أحد الخدمات القائمة.</p>
<pre><code>Frontend  →  GraphQL Gateway  →  REST API A
                               →  REST API B
                               →  REST API C
</code></pre>
<p>تهاجر الواجهة الأمامية نقطة نهاية تلو الأخرى. فالعروض الجديدة تستخدم استعلامات GraphQL. والعروض القائمة تستمر في مناداة REST مباشرةً حتى يعيد أحدهم كتابتها. وتنمو بوابة GraphQL كلما أُضيفت محلّلات أكثر، وتتقلّص المسارات المباشرة إلى REST. إنها شجرة خنّاق تينيّ لطبقة API لديك.</p>
<p>والفخ هو migration إلى GraphQL طلبًا لوجاهة «النطاق الويبّي» دون دافع تقني واضح. فإذا كانت واجهات REST لديك مصمّمة جيدًا وواجهتك الأمامية لا تعاني من الجلب الزائد أو مشكلات N+1، فـGraphQL يضيف تعقيدًا دون حل مشكلة. رحّل لأن أنماط جلب البيانات تؤلم فعلًا، لا لأن عرض المعمارية يبدو أروع بمربع مكتوب عليه «GraphQL» في المنتصف.</p>
<h3 id="the-ssr-and-server-components-frontier-حدود-التصيير-على-الخادم-ومكونات-الخادم"><bdi>The SSR and Server Components frontier </bdi>(حدود التصيير على الخادم ومكوّنات الخادم)</h3>
<p>الحد الحالي لتحديث الواجهة الأمامية هو الانتقال من التصيير في المتصفح إلى التصيير على الخادم و<a href="https://stevekinney.com/courses/enterprise-ui/server-components-and-streaming">مكوّنات الخادم في React</a>. والدافع التجاري حقيقي: فحزم JavaScript الثقيلة في المتصفح تُضعف مؤشرات Core Web Vitals على الأجهزة المحمولة، وكلفة أداء ترطيب تطبيق SPA كبير عند كل تحميل صفحة يصعب تبريرها بشكل متزايد في الصفحات الغنية بالمحتوى.</p>
<p>migration إلى التصيير على الخادم أو RSC انتقال من نوع مختلف عن تبديلات الأطر التي ناقشناها. فهو يغيّر <em>مكان</em> تشغيل الشفرة، لا <em>أي</em> شفرة تعمل فقط. فينتقل جلب البيانات إلى الخادم. وتُصنَّف المكوّنات كخادم أو عميل. ويتحول النموذج الذهني من «تطبيق عميل واحد كبير» إلى «مُصيَّر على الخادم افتراضيًا، وتفاعلي في المتصفح حيث يلزم».</p>
<p>تبدأ معظم المؤسسات هذا الانتقال بالصفحات التي تكون فيها فائدة الأداء أعلى — صفحات التسويق عالية الحركة، أو صفحات المنتجات، أو الصفحات الرئيسية — وتعمل إلى الداخل نحو الأقسام الأكثر تفاعلية وذات الحالة. وتغطي <a href="https://stevekinney.com/courses/enterprise-ui/server-components-and-streaming">محاضرة مكوّنات الخادم والتدفق</a> النموذج التقني. ونمط migration هو نفسه الذي نناقشه: تدريجي، خلف طبقة توجيه، مع تشغيل التنفيذين القديم والجديد معًا حتى يمكن إحالة المسار القديم إلى التقاعد.</p>
<h2 id="validating-at-scale-التحقق-على-نطاق-واسع"><bdi>Validating at scale </bdi>(التحقق على نطاق واسع)</h2>
<p>عندما يخدم التطبيق ملايين المستخدمين، لا يمكنك تحمّل اكتشاف أخطاء migration في الإنتاج. والفلسفة التدريجية نفسها التي تحكم migration ينبغي أن تحكم التحقق.</p>
<p><strong>المنطق الظلّي (shadow logic)</strong> أأمن تقنية تحقق للترحيلات عالية المخاطر. شغّل التنفيذين القديم والحديث بالتوازي، وقارن مخرجاتهما، وسجّل الفروق — دون كشف المسار الحديث للمستخدمين. فيُختبر التنفيذ الحديث في ظروف إنتاج حقيقية، لكن يبقى النظام القديم مصدر الحقيقة حتى تُثبت نتائج الظل صحة المسار الجديد.</p>
<p><strong>الإطلاقات المرحلية</strong> تكمّل المنطق الظلّي بتعريض مستخدمين حقيقيين. وجّه 1% من المستخدمين إلى التنفيذ الحديث، وراقب معدلات errors ومقاييس الأداء، وتوسّع تدريجيًا. ومع أعلام الميزات من <a href="https://stevekinney.com/courses/enterprise-ui/deployment-and-release-patterns">محاضرة أنماط النشر والإصدار</a>، يمنحك ذلك حلقة تغذية راجعة مستمرة بين تقدم migration وصحة الإنتاج.</p>
<p><strong>خطوط أنابيب الانحدار</strong> تلتقط الانحدارات البصرية والوظيفية قبل وصولها إلى الإنتاج. ومقارنة اللقطات الآلية ومراجعات إمكانية الوصول واختبارات من الطرف إلى الطرف ينبغي أن تعمل على كل مسار مهاجَر في CI. وكلفة هذه الفحوصات هامشية مقابل كلفة انحدار يصل إلى مليون مستخدم.</p>
<h2 id="the-shortest-useful-summary-أقصر-ملخص-مفيد"><bdi>The shortest useful summary </bdi>(أقصر ملخص مفيد)</h2>
<p>ترحيل إطار العمل شجرة خنّاق تينيّ بخطوات إضافية. فاستراتيجية التوجيه هي نفسها: ضع واجهة أمامية، وانقل مسارًا واحدًا في كل مرة، واحذف المسار القديم عندما يعمل الجديد. وطبقة الجسر هي الجزء الذي يجعل ذلك <em>ممكنًا</em> — حالة مشتركة، ومصادقة مشتركة، وتنسيق دورة الحياة. والانتظام التنظيمي هو الجزء الذي يجعله <em>ينتهي</em> — العمل الجديد يذهب إلى النظام الجديد، ويُتبَّع تقدم migration ويُفرض، و«الانتهاء» يعني الحذف لا الخمود.</p>
<p>ويتبع ترحيل معمارية البيانات النمط نفسه — تدريجي، ومتوازٍ، مع تعايش النظامين حتى إحالة المسار القديم إلى التقاعد. وتبنّي TypeScript يتبعه أيضًا، بدءًا من البنية التحتية والتحرك إلى الخارج. والمبدأ واحد دائمًا: تعايش مضبوط، وتحوّل تدريجي، وحذف المسار القديم عندما يثبت الجديد نفسه.</p>
<p>إذا بدأ migration يبدو بلا نهاية في الأفق، فابحث عن تمدد النطاق. وإذا انتهت المسارات السهلة وظلّت المسارات الصعبة تُؤجَّل، فابحث عن توقف 70%. وإذا ظلت الميزات الجديدة تحلّ في الشفرة القديمة، فافحص قاعدة migration أولًا. وكل هذه إخفاقات إدارية متخفية في زي تعقيد تقني.</p>
<p>وسنطبّق هذه الأنماط عمليًا في <a href="https://stevekinney.com/courses/enterprise-ui/strangler-fig-and-codemods-exercise">التمرين 9</a>، حيث ستهيّئ شجرة خنّاق تينيّ على مستوى التوجيه وتستخدم <a href="https://stevekinney.com/courses/enterprise-ui/codemods-at-scale">أدوات التحويل البرمجي</a> لأتمتة الأجزاء الميكانيكية من migration.</p>
<hr>
<h2 id="tldr-الخلاصة-السريعة"><bdi>TL;DR </bdi>(الخلاصة السريعة)</h2>
<h3 id="the-bridge-layer-طبقة-الجسر-1"><bdi>The bridge layer </bdi>(طبقة الجسر)</h3>
<blockquote>
<p>إطاران يتعايشان — والجسر يجعلهما يتحدثان.</p>
</blockquote>
<ul>
<li><strong>React ↔ Angular:</strong> توجيهات محوّل <code>react2angular</code> / <code>angular2react</code>.</li>
<li><strong>React ↔ jQuery:</strong> ركّب مكوّنات React في مناطق DOM التي تديرها jQuery.</li>
<li><strong>أي إطار ↔ أي إطار:</strong> مكوّنات الويب كجسر عالمي — لفّ مكوّنات الأطر في عناصر مخصّصة.</li>
</ul>
<p><strong>الحالة المشتركة بين الأطر:</strong></p>
<ul>
<li>مخازن مستقلة عن الأطر (nanostores، وبواعث أحداث JavaScript العادية).</li>
<li><em>ليست</em> Redux أو Vuex أو أي مخزن خاص بإطار — فهذه لا تعبر الجسر.</li>
</ul>
<hr>
<h3 id="the-two-systems-tax-ضريبة-النظامين"><bdi>The two systems tax </bdi>(ضريبة النظامين)</h3>
<blockquote>
<p>تشغيل إطارين في الوقت نفسه له كلفة.</p>
</blockquote>
<ul>
<li>ضعف حجم الحزمة حتى يكتمل migration.</li>
<li>نموذجان ذهنيان للمطوّرين.</li>
<li>مجموعتان من الأدوات وسير عمل الاختبار والتنقيح.</li>
<li>مسارا ترقية يجب صيانتهما.</li>
</ul>
<p><strong>إدارة الضريبة:</strong></p>
<ul>
<li><strong>نموذج التناوب</strong> — كل فريق يصرف نسبة من دوراته على migration.</li>
<li><strong>فريق منصة</strong> — فريق مخصص يتولى الجسر وأدوات migration.</li>
<li><strong>قاعدة migration أولًا</strong> — الميزات الجديدة تُبنى في الإطار الجديد فقط.</li>
</ul>
<p><strong>توقف 70%:</strong> معظم الترحيلات تتوقف عند نحو 70% لأن الـ30% المتبقية هي أصعب شفرة. استخدم نهج السقّاطة (ratcheting) — فبمجرد هجرة وحدة، لا يمكنها الرجوع أبدًا.</p>
`,i={book:t,chapter:e,chapterTitle:n,slug:s,title:r,headings:a,html:o};export{t as book,e as chapter,n as chapterTitle,i as default,a as headings,o as html,s as slug,r as title};
