const e="backend-first-principles",n="security",s="أمن الخلفية: ما تحتاج معرفته كله",t="authorization",i="الصلاحيات: الملكية والأدوار والمنع افتراضيًّا",a=[{depth:2,id:"rate-limiting-authentication-is-not-enough-الحد-على-المصادقة-لا-يكفي",text:"Rate limiting authentication is not enough (الحدّ على المصادقة لا يكفي)"},{depth:2,id:"ownership-is-checked-at-every-layer-ملكية-الشيء-تفحص-عند-كل-طبقة",text:"Ownership is checked at every layer (ملكية الشيء تُفحص عند كل طبقة)"},{depth:2,id:"404-beats-403-أربع-مئة-وأربعة-أفضل-من-أربع-مئة-وثلاثة",text:"404 beats 403 (أربع مئة وأربعة أفضل من أربع مئة وثلاثة)"},{depth:2,id:"sensitive-functions-are-not-protected-by-hiding-their-link-الوظائف-الحسية-لا-تحمى-بإخفاء-رابطها",text:"Sensitive functions are not protected by hiding their link (الوظائف الحسّية لا تُحمى بإخفاء رابطها)"},{depth:2,id:"deny-by-default-المنع-افتراضيا",text:"Deny by default (المنع افتراضيًّا)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],p=`<h2 id="rate-limiting-authentication-is-not-enough-الحد-على-المصادقة-لا-يكفي"><bdi>Rate limiting authentication is not enough </bdi>(الحدّ على المصادقة لا يكفي)</h2>
<p>أول حماية تفكّر فيها هي حدّ يمنع غير المسجّلين: وسيط يتحقّق من التوكن أو الجلسة، فإن لم يجدها ردّ برفض. وهذا يحمي الباب، لكنه لا يحمي ما خلفه.</p>
<p>المشكلة الشائعة أن الفريق يضع هذا الحدّ عند المسار، ثم يظنّ أن كل من دخل صار له كل شيء. وهذا خلط بين سؤالين: من أنت؟ وماذا يُسمح لك أن تفعل؟</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/security--authorization--ownership.jpg" alt="رسم المؤلف على السبورة يوضح قراءة وكتابة سجلّ، وتحته مسار يطلب سجلًّا بمعرّفه"></p>
<h2 id="ownership-is-checked-at-every-layer-ملكية-الشيء-تفحص-عند-كل-طبقة"><bdi>Ownership is checked at every layer </bdi>(ملكية الشيء تُفحص عند كل طبقة)</h2>
<p>تخيّل مسارًا يعيد بيانات سجلّ بمعرّفه. الواجهة تعرض للمستخدم سجلّاته وحدها، والمسار يقبل المعرّف. فماذا لو غيّر المستخدم الرقم في الطلب؟ إن لم يكن الاستعلام مقيّدًا بصاحبه، عاد إليه سجلّ ليس له.</p>
<p>والحلّ ليس فحصًا واحدًا في المتحكّم، بل أن يكون القيد داخل الاستعلام نفسه: اجلب السجلّ الذي معرّفه كذا وصاحبه المستخدم الحالي. فحتى لو مرّ الطلب بطبقات عدة، لا يمكن أن يعود ببيانات غير مالكها.</p>
<pre><code class="language-js"><span class="hljs-comment">// the query itself carries the ownership check</span>
<span class="hljs-keyword">const</span> book = <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">query</span>(
  <span class="hljs-string">&#x27;SELECT * FROM books WHERE id = $1 AND user_id = $2&#x27;</span>,
  [req.<span class="hljs-property">params</span>.<span class="hljs-property">id</span>, ctx.<span class="hljs-property">user</span>.<span class="hljs-property">id</span>]
);

<span class="hljs-keyword">if</span> (!book) <span class="hljs-keyword">return</span> res.<span class="hljs-title function_">status</span>(<span class="hljs-number">404</span>).<span class="hljs-title function_">end</span>();
</code></pre>
<h2 id="404-beats-403-أربع-مئة-وأربعة-أفضل-من-أربع-مئة-وثلاثة"><bdi>404 beats 403 </bdi>(أربع مئة وأربعة أفضل من أربع مئة وثلاثة)</h2>
<p>حين يطلب مستخدم سجلًّا ليس له، فالأفضل أن تردّ بأنه غير موجود لا بأنه محرّم. لأن الردّ الثاني يخبره أن السجلّ موجود عند أحد آخر، وهذا معلومة مجانية تُغري بالمحاولة.</p>
<p>والردّ الأول يقطع الطريق: لا يوجد شيء هنا، لا شيء تعرفه، لا شيء تجرّبه.</p>
<h2 id="sensitive-functions-are-not-protected-by-hiding-their-link-الوظائف-الحسية-لا-تحمى-بإخفاء-رابطها"><bdi>Sensitive functions are not protected by hiding their link </bdi>(الوظائف الحسّية لا تُحمى بإخفاء رابطها)</h2>
<p>الخطأ القديم نفسه يتكرّر: لوحة إدارة في مسار مثل «لوحة الإدارة»، محمية بأن أحدًا لا يعرف المسار. والحقيقة أن المسار يُشارَك في محادثة، أو يظهر في سجلّ، أو يُخمَّن.</p>
<p>الحماية أن يتحقّق الخادم من الدور في كل طلب، لا أن يخفي العنوان. وإخفاء العنوان يُبطئ من يبحث، ولا يمنعه.</p>
<h2 id="deny-by-default-المنع-افتراضيا"><bdi>Deny by default </bdi>(المنع افتراضيًّا)</h2>
<p>القاعدة التي تُنهي كثيرًا من هذه الأخطاء: ابدأ بالمنع، وافتح ما تحتاجه صراحةً. كل مسار جديد مغلق حتى تُعلن من يحقّ له، وكل استعلام مقيّد بصاحبه حتى تثبت غير ذلك.</p>
<p>بهذا لا يعتمد أمانك على أن يتذكّر أحدهم إضافة الفحص في كل مرة، بل على أن النسيان يترك الباب مغلقًا.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=xB1C1xZZW4k&amp;t=6300s">الفيديو على يوتيوب</a></li>
<li><a href="https://owasp.org/www-project-top-ten/">قائمة أشهر عشر مخاطر في تطبيقات الويب</a></li>
</ul>
`,r={book:e,chapter:n,chapterTitle:s,slug:t,title:i,headings:a,html:p};export{e as book,n as chapter,s as chapterTitle,r as default,a as headings,p as html,t as slug,i as title};
