const e="backend-first-principles",t="webhooks",n="الويب هوكس: حين ينادي الخادم خادمك",r="idempotency-and-replay",s="معرّفات التسليم والتكرار وإعادة الإرسال",i=[{depth:2,id:"the-200-that-got-lost-الـ-200-التي-ضاعت",text:"The 200 that got lost (الـ 200 التي ضاعت)"},{depth:2,id:"the-key-the-delivery-id-المفتاح-هو-الـ-delivery-id-الذي-يوحد-المحاولات",text:"The key: the delivery ID (المفتاح هو الـ delivery ID الذي يوحّد المحاولات)"},{depth:2,id:"ordering-is-not-guaranteed-الترتيب-ليس-مضمونا",text:"Ordering is not guaranteed (الترتيب ليس مضمونًا)"},{depth:2,id:"every-retry-policy-differs-سياسات-إعادة-المحاولة-تختلف-كلها",text:"Every retry policy differs (سياسات إعادة المحاولة تختلف كلها)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],d=`<h2 id="the-200-that-got-lost-الـ-200-التي-ضاعت"><bdi>The 200 that got lost </bdi>(الـ 200 التي ضاعت)</h2>
<p>نفّذت العمل، وكتبت ما يجب كتابته، وأجبت بـ 200، لكن الجواب ضاع في الشبكة: انقطع اتصال أو أُعيد تشغيل موازن الحمل. من جهة المزوّد تلك المحاولة فاشلة، فيعيد الإرسال بالـ payload نفسه، بعد ثوانٍ أو دقائق وبترتيب لا تعرفه مسبقًا.</p>
<p>ولهذا تقول كل وثائق المزوّدين: at least once. الحدث سيصل مرة على الأقل، وقد يصل أكثر، ولا يصل مرة واحدة بالضبط. فالمستقبل يجب أن يكون آمنًا أمام الحدث نفسه مهما تكرّر، والأثر الجانبي يقع مرة واحدة.</p>
<h2 id="the-key-the-delivery-id-المفتاح-هو-الـ-delivery-id-الذي-يوحد-المحاولات"><bdi>The key: the delivery ID </bdi>(المفتاح هو الـ delivery ID الذي يوحّد المحاولات)</h2>
<p>لكل حدث معرّف تسليم ثابت في كل المحاولات: في GitHub رأس <code>X-GitHub-Delivery</code>، وفي Stripe حقل <code>event id</code> في الـ body، وفي المواصفة القياسية <code>webhook-id</code>. فأنشئ جدولًا يسجّل ما عالجته، ومعرّف التسليم فيه قيد فريد، فلا يكون صفّان بالمعرّف نفسه.</p>
<pre><code class="language-go">tx, _ := db.Begin(ctx)
<span class="hljs-keyword">defer</span> tx.Rollback(ctx)
<span class="hljs-keyword">if</span> _, err := tx.Exec(ctx,
	<span class="hljs-string">\`INSERT INTO webhook_deliveries (delivery_id) VALUES ($1)\`</span>, id); err != <span class="hljs-literal">nil</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-comment">// already processed: unique violation</span>
}
<span class="hljs-keyword">if</span> err := applyEvent(ctx, tx, event); err != <span class="hljs-literal">nil</span> {
	<span class="hljs-keyword">return</span>
}
<span class="hljs-keyword">return</span> tx.Commit(ctx)
</code></pre>
<p>وشرطٌ ثانٍ لا يقلّ أهمية: أن يكون تسجيل المعرّف والأثر الجانبي في معاملة واحدة. من يعمل أولًا ثم يسجّل، فقد يعمل ثم ينهار قبل التسجيل فيعمل مرّتين. ومن يسجّل أولًا ثم يعمل، فقد يسجّل ثم يفشل العمل فيظنّ نفسه منتهيًا. الإثنان معًا أو لا شيء.</p>
<h2 id="ordering-is-not-guaranteed-الترتيب-ليس-مضمونا"><bdi>Ordering is not guaranteed </bdi>(الترتيب ليس مضمونًا)</h2>
<p>حدثان لجسم واحد: إنشاء ثم حذف. تسليم «الإنشاء» فشل وأُعيد بعد خمس دقائق، و«الحذف» نجح في الثانية. فيصل الحذف أولًا، ثم الإنشاء، فتصنع صفًّا لشيء محذوف.</p>
<p>ثلاثة علاجات. الأول أن تأخذ الحدث إشارةً لا بيانات: تقرأ المعرّف منه ثم تجلب الحالة الحالية من واجهة المزوّد، فتصير الحقيقة هي الحالة الحاضرة. والثاني أن تحمل نسخة أو <code>updated_at</code> ولا تطبّق إلا الأحدث مما عندك. والثالث أن تحتفظ بذاكرة مؤقّتة حتى تصل الأحداث الأقدم، وهو أقلّها قابلية للتنبؤ. وبعض المزوّدين يبيعون ترتيبًا صارمًا مقابل ثمن.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/webhooks--idempotency-and-replay--retry.jpg" alt="لقطة من الفيديو تظهر مسار إعادة التسليم: التوقيع صحيح لكن الردّ لم يصل، فيعيد المزوّد الـ payload نفسه عبر الشبكة، وتحته خيارات المستقبل: تجاهل المكرّر، أو تسجيل المعرّف ثم الرفض، أو تطبيق الحالة الحالية"></p>
<h2 id="every-retry-policy-differs-سياسات-إعادة-المحاولة-تختلف-كلها"><bdi>Every retry policy differs </bdi>(سياسات إعادة المحاولة تختلف كلها)</h2>
<p>Stripe يعيد بتراجع أُسّي حتى ثلاثة أيام، ثم يعطّل العنوان ويرسل بريدًا. Svix يعيد فورًا ثم بعد ٥ ثوانٍ ثم ٥ دقائق ثم ٣٠ ثم ساعتين ثم ٥ ثم ١٠. وGitHub لا يعيد أصلًا: إن كان خادمك متوقّفًا فالتسليم ضاع، وعليك أن تضغط زرّ إعادة التسليم أو تكتب سكربتًا ينادي واجهته.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=eWM0CVReP04&amp;t=1400s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc2104">RFC 2104 عن HMAC</a></li>
</ul>
`,a={book:e,chapter:t,chapterTitle:n,slug:r,title:s,headings:i,html:d};export{e as book,t as chapter,n as chapterTitle,a as default,i as headings,d as html,r as slug,s as title};
