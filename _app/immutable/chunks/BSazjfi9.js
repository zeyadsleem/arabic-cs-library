const e="backend-first-principles",t="webhooks",s="الويب هوكس: حين ينادي الخادم خادمك",o="delivery-and-verification",n="التسليم والرؤوس والتوقيع",a=[{depth:2,id:"what-actually-arrives-ما-الذي-يصل-فعلا",text:"What actually arrives (ما الذي يصل فعلًا)"},{depth:2,id:"the-security-problem-https-does-not-solve-المشكلة-الأمنية-التي-لا-يحلها-https",text:"The security problem HTTPS does not solve (المشكلة الأمنية التي لا يحلّها HTTPS)"},{depth:2,id:"how-hmac-works-كيف-يعمل-الـ-hmac",text:"How HMAC works (كيف يعمل الـ HMAC)"},{depth:2,id:"time-comparison-and-a-hole-on-the-other-side-زمن-ومقارنة-وثغرة-على-الطرف-الآخر",text:"Time, comparison, and a hole on the other side (زمن ومقارنة وثغرة على الطرف الآخر)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],i=`<h2 id="what-actually-arrives-ما-الذي-يصل-فعلا"><bdi>What actually arrives </bdi>(ما الذي يصل فعلًا)</h2>
<p>طلب POST إلى عنوانك، ومعه <code>content-type: application/json</code>، ورأس يقول نوع الحدث، ورأس فيه delivery ID فريد، ورأس فيه signature، ثم body فيه بيانات الحدث كاملة. والنجاح عند المزوّد ليس شعورًا: هو رمز الحالة. كل ما في سلسلة 200 نجاح، وما عداها فشل، ثم هناك وقت: عند GitHub عشرة ثوانٍ، وعند Shopify خمس، وعند Slack ثلاث.</p>
<p>والتسجيل في المزوّد يحتاج ثلاثة أشياء: عنوانًا، وسرًّا، وقائمة أنواع أحداث. وأفضل ممارسة أن يكون لكل مزوّد عنوانه الخاص، <code>/hooks/github</code> و<code>/hooks/stripe</code>، لا عنوان واحد عامّ، لأن رؤوس كل مزوّد وتوقيعه وسياسة إعادة محاولاته مختلفة.</p>
<p>وبعض المزوّدين يضيفون مصافحة قبل أول حدث: يرسلون طلبًا إلى العنوان الجديد وينتظرون جوابًا بعينه. والسبب أمني: بلا مصافحة يستطيع أحدهم تسجيل عنوان ضحيّة عند مزوّد كبير، فيغرقها بآلاف الأحداث.</p>
<p>وأثناء التطوير على حاسوبك خلف موجّه منزلي لا تصلك طلبات من الإنترنت، ولا معنى لـ localhost عند خادم بعيد. فالحلّ tunnel يمنح منفذك عنوانًا عامًّا مؤقّتًا.</p>
<h2 id="the-security-problem-https-does-not-solve-المشكلة-الأمنية-التي-لا-يحلها-https"><bdi>The security problem HTTPS does not solve </bdi>(المشكلة الأمنية التي لا يحلّها HTTPS)</h2>
<p>عنوانك عامّ، ومن يعرف نمطه يستطيع أن يرسل body يقول إن الدفعة نجحت، فتفتح خطة مدفوعة بلا دفع. والـ HTTPS لا يعالج هذا: وظيفته أن لا يقرأ أحد البايتات أثناء الطريق، لا أن يقول من كتبها.</p>
<p>خمس آليات للتأمين، من الأضعف إلى الأقوى: رمز سرّي في العنوان نفسه، وهو يُطبع في كل سجلّ؛ ثم قائمة عناوين IP مسموحة؛ ثم mutual TLS بشهادة عميل؛ ثم توقيع بـ HMAC بمفتاح مشترك، وهي الأكثر شيوعًا؛ ثم توقيع بمفتاح عام يوقّع به المزوّد وتتحقّق أنت بمفتاحه العام.</p>
<h2 id="how-hmac-works-كيف-يعمل-الـ-hmac"><bdi>How HMAC works </bdi>(كيف يعمل الـ HMAC)</h2>
<p>يحسب المزوّد بصمة SHA-256 للـ body بالمفتاح المشترك ويضعها في رأس، فتحسب أنت الشيء نفسه على ما وصل، وتقارن. وحين تختلف البصمة، فالطلب ليس من مزوّدك.</p>
<pre><code class="language-go">mac := hmac.New(sha256.New, []<span class="hljs-type">byte</span>(secret))
mac.Write(rawBody)
want := hex.EncodeToString(mac.Sum(<span class="hljs-literal">nil</span>))
<span class="hljs-keyword">if</span> !hmac.Equal([]<span class="hljs-type">byte</span>(want), []<span class="hljs-type">byte</span>(got)) {
	http.Error(w, <span class="hljs-string">&quot;bad signature&quot;</span>, http.StatusUnauthorized)
	<span class="hljs-keyword">return</span>
}
</code></pre>
<p>وما يوقّعه المزوّد يختلف بينهم: GitHub يوقّع الـ body وحده، وStripe يوقّع time stamp ونقطة ثم الـ body، وTwilio يوقّع العنوان كاملًا مع الحقول مرتّبة. فاقرأ توثيق مزوّدك قبل أن تفترض.</p>
<p>والقاعدة التي تُنسى فتفسد كل شيء: اقرأ الـ body بايتات كما وصل، وتحقق منها، ثم فُكّها إلى كائن. من يفكّ ثم يعيد الترميز يغيّر مسافة أو ترتيبًا، فتختلف البصمة ويُرفض طلب سليم.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/webhooks--delivery-and-verification--spoofing.jpg" alt="لقطة من الفيديو تظهر رسمًا للتهديد الأمني: المزوّد يرسل إلى endpoint، والمهاجم يرسل الطلب نفسه، وتحته بدائل الحماية: رمز في العنوان، قائمة عناوين، شهادة عميل، توقيع بمفتاح مشترك، وتوقيع بمفتاح عام"></p>
<h2 id="time-comparison-and-a-hole-on-the-other-side-زمن-ومقارنة-وثغرة-على-الطرف-الآخر"><bdi>Time, comparison, and a hole on the other side </bdi>(زمن ومقارنة وثغرة على الطرف الآخر)</h2>
<p>التوقيع يثبت المصدر ولا يثبت الزمن: من يلتقط محاولة صحيحة يعيد إرسالها بعد ساعة. لذلك يدخل time stamp داخل ما يُوقَّع، ويرفض المستقبل ما تجاوز نافذة قصيرة، عند Stripe خمس دقائق.</p>
<p>والمقارنة نفسها باب تسرّب: مقارنة نصّية عادية تتوقّف عند أول بايت مختلف، فقياس الزمن على طلبات كثيرة يكشف البصمة بايتًا بايتًا. لذلك تُقارن بـ constant time، وفي جو <code>hmac.Equal</code>.</p>
<p>وثمّة ثغرة على جهة المزوّد: هو من ينادي العنوان الذي يسجّله عميل، فإن سجّل عنوان خدمة داخلية حصل على طلبات إلى شبكتك الخاصة، وهي هجمة SSRF. والدفاع أن تحلّ الاسم بنفسك وتفحص النطاقات الخاصة، وألّا تتبع أي تحويل، وأن ترسل من شبكة منفصلة عبر egress proxy.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=eWM0CVReP04&amp;t=700s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc2104">RFC 2104 عن HMAC</a></li>
</ul>
`,p={book:e,chapter:t,chapterTitle:s,slug:o,title:n,headings:a,html:i};export{e as book,t as chapter,s as chapterTitle,p as default,a as headings,i as html,o as slug,n as title};
