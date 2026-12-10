const s="backend-first-principles",e="error-handling",n="معالجة الأخطاء وبناء أنظمة تصمد للفشل",t="responding-and-mapping",a="ما تقوله للمستخدم وما لا تقوله أبدًا",l=[{depth:2,id:"why-one-handler-less-to-forget-and-less-repetition-لماذا-معالج-واحد-أقل-نسيانا-وأقل-تكرارا",text:"Why one handler: less to forget and less repetition (لماذا معالج واحد: أقل نسيانًا وأقل تكرارًا)"},{depth:2,id:"do-not-leak-the-inside-لا-تسرب-الداخل",text:"Do not leak the inside (لا تُسرّب الداخل)"},{depth:2,id:"the-login-message-the-attempt-must-not-reveal-the-account-رسالة-الدخول-لا-تدل-المحاول-على-الحساب",text:"The login message: the attempt must not reveal the account (رسالة الدخول: لا تدلّ المحاول على الحساب)"},{depth:2,id:"logs-leak-too-السجلات-أيضا-تسرب",text:"Logs leak too (السجلات أيضًا تُسرّب)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="why-one-handler-less-to-forget-and-less-repetition-لماذا-معالج-واحد-أقل-نسيانا-وأقل-تكرارا"><bdi>Why one handler: less to forget and less repetition </bdi>(لماذا معالج واحد: أقل نسيانًا وأقل تكرارًا)</h2>
<p>لو تُرك لكل طبقة أن تردّ بنفسها، لصار كل استدعاء لقاعدة البيانات مسؤولًا عن فحص كل نوع خطأ ممكن: تفرّد، ومفتاح أجنبي، ولا صفوف. وأنت تكتب الفحص نفسه في كل مكان، وتنسى واحدًا في مكان واحد، فيخرج للمستخدم خطأ 500 عام بدل رسالة مفهومة.</p>
<p>والمعالج الواحد يحلّ الأمرين معًا: كل المنطق في مكان واحد، ولا شرط يُنسى لأن الشرط مكتوب مرة. وهذه هي فكرة المصيدة الأخيرة: مكان واحد يعرف كل ما يمكن أن يقع.</p>
<h2 id="do-not-leak-the-inside-لا-تسرب-الداخل"><bdi>Do not leak the inside </bdi>(لا تُسرّب الداخل)</h2>
<p>الخطأ الذي يصعد من القاعدة يحمل تفاصيل لا تخصّ المستخدم: أسماء الجداول، وأسماء القيود، وأسماء الفهارس. ولو أرسلتها كما هي، فقد أعطيت من يبحث عن ثغرة خريطة داخلية تساعد على محاولات أدقّ.</p>
<p>ولهذا يُبنى الردّ من جديد: رسالة تخصّ المستخدم، لا نسخة من رسالة القاعدة. والخطأ 500 بالذات يجب أن يكون عامًا، لأنك وصلت إليه بعد أن فحصت كل ما تعرفه، فما بقي لا يُقال.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/error-handling--responding-and-mapping--generic.jpg" alt="رسم المؤلف على السبورة يوضح أن رسالة الخطأ العام يجب أن تكون عامة لا تحمل تفاصيل داخلية"></p>
<h2 id="the-login-message-the-attempt-must-not-reveal-the-account-رسالة-الدخول-لا-تدل-المحاول-على-الحساب"><bdi>The login message: the attempt must not reveal the account </bdi>(رسالة الدخول: لا تدلّ المحاول على الحساب)</h2>
<p>في مسار تسجيل الدخول، الخطأ الأول الذي يخطر لك أن تقول «لا يوجد مستخدم بهذا البريد» ثم «كلمة المرور خاطئة». وهذا خطأ في التصميم، لأنه يخبر المهاجم أي بريد مسجّل عندك.</p>
<p>فبمجرد أن يعرف أن البريد موجود، يبدأ في تجربة كلمات مرور شائعة على حساب حقيقي. ولهذا تكون الرسالة واحدة في الحالتين: «البريد أو كلمة المرور غير صحيحة». المستخدم الشرعي يعرف بياناته، والمهاجم لا يحصل على أي معلومة.</p>
<pre><code class="language-js"><span class="hljs-comment">// رسالة واحدة للحالتين: لا يوجد مستخدم، أو كلمة المرور خاطئة</span>
<span class="hljs-keyword">const</span> user = <span class="hljs-keyword">await</span> users.<span class="hljs-title function_">findByEmail</span>(email);
<span class="hljs-keyword">if</span> (!user || !(<span class="hljs-keyword">await</span> <span class="hljs-title function_">verify</span>(user.<span class="hljs-property">passwordHash</span>, password))) {
  <span class="hljs-keyword">return</span> res.<span class="hljs-title function_">status</span>(<span class="hljs-number">401</span>).<span class="hljs-title function_">json</span>({ <span class="hljs-attr">code</span>: <span class="hljs-number">401</span>, <span class="hljs-attr">message</span>: <span class="hljs-string">&#x27;invalid email or password&#x27;</span> });
}
</code></pre>
<h2 id="logs-leak-too-السجلات-أيضا-تسرب"><bdi>Logs leak too </bdi>(السجلات أيضًا تُسرّب)</h2>
<p>يُظنّ أن السجلّات داخلية ولا تخرج، وهذا غير صحيح. الشركات الكبيرة تجمع سجلّات بجيجابايتات يوميًا عبر خدمات متعددة، وسجلّات كثيرة سُرّبت في حوادث معروفة، وخرجت معها بيانات لا يجب أن تُسجَّل أصلًا.</p>
<p>فالقاعدة: لا تُسجّل البريد ولا كلمة المرور ولا مفاتيح الواجهات ولا أرقام البطاقات. سجّل المعرّف الداخلي للمستخدم ومعرّف تتبّع للطلب، فتحصل على ما يكفي للفهم بلا بيانات تُخشى إن تسرّبت.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=8NaM_9aKS24&amp;t=3300s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9457">تفاصيل المشكلة في أخطاء HTTP</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Status">رموز حالة HTTP على توثيق MDN</a></li>
</ul>
`,o={book:s,chapter:e,chapterTitle:n,slug:t,title:a,headings:l,html:i};export{s as book,e as chapter,n as chapterTitle,o as default,l as headings,i as html,t as slug,a as title};
