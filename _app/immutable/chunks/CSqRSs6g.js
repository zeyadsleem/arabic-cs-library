const e="backend-first-principles",t="real-time",i="الخلفية في الزمن الحقيقي",s="fanout-and-reconnect",n="التوزيع وإعادة الاتصال",h=[{depth:2,id:"publish-and-subscribe-نشر-واشتراك",text:"Publish and subscribe (نشر واشتراك)"},{depth:2,id:"the-gap-the-newsletter-exposes-الفجوة-التي-تظهرها-النشرة",text:"The gap the newsletter exposes (الفجوة التي تُظهرها النشرة)"},{depth:2,id:"how-the-gap-is-handled-كيف-تعالج-الفجوة",text:"How the gap is handled (كيف تُعالَج الفجوة)"},{depth:2,id:"the-limit-of-what-you-promise-حد-ما-تعد-به",text:"The limit of what you promise (حدّ ما تعِد به)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],p=`<h2 id="publish-and-subscribe-نشر-واشتراك"><bdi>Publish and subscribe </bdi>(نشر واشتراك)</h2>
<p>حين يكون عندك عشرات النسخ وآلاف القنوات، لا يمكن أن يعرف كل خادم ما يحدث عند الآخر. فتُفصل المسؤولية: من ينتج الحدث ينشره في وسيط، ومن يهمّه الحدث يشترك فيه، والوسيط يوزّعه على المشتركين.</p>
<p>والفكرة الأساسية أن النشر لا ينتظر أحدًا: يُرسل الحدث ويُنسى. وهذا ما يجعل النظام يتوسّع، وهو أيضًا ما يجعل الفقدان ممكنًا.</p>
<h2 id="the-gap-the-newsletter-exposes-الفجوة-التي-تظهرها-النشرة"><bdi>The gap the newsletter exposes </bdi>(الفجوة التي تُظهرها النشرة)</h2>
<p>في الفيديو مخطّط صريح: نسخة تعمل، ثم تسقط الحاوية، فلا يوجد مشترك يستقبل ما يُنشر في تلك الفترة، ثم تعود نسخة بديلة وتبدأ الخدمة من جديد.</p>
<p>وما نُشر في الفجوة لم يذهب إلى أحد. والأسوأ أن من كان متصلًا لم يعرف أنه فقد شيئًا، لأن قناته أعيد فتحها بلا ذاكرة لما فاتها.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/real-time--fanout-and-reconnect--no-subscriber.jpg" alt="رسم المؤلف على السبورة يكتب فيه النشر والاشتراك، ومخططًا زمنيًّا فيه حاوية ساقطة وفترة بلا مشترك ثم نسخة بديلة تعود للخدمة"></p>
<h2 id="how-the-gap-is-handled-كيف-تعالج-الفجوة"><bdi>How the gap is handled </bdi>(كيف تُعالَج الفجوة)</h2>
<p>العلاج ليس في الوسيط، بل في تصميم الرسائل: لكل حدث موضع في تسلسل، ويحفظ العميل آخر موضع رآه، وعند إعادة الاتصال يطلبه، فيُعاد إليه ما فاته من مخزن أو من سجلّ.</p>
<p>وإلى جانب ذلك سياسة إعادة اتصال: انتظار متزايد بين المحاولات، وسقف، وتوقّف عند خطأ دائم كصلاحية منتهية، حتى لا يتحوّل انقطاع عند الخادم إلى عاصفة طلبات منه.</p>
<h2 id="the-limit-of-what-you-promise-حد-ما-تعد-به"><bdi>The limit of what you promise </bdi>(حدّ ما تعِد به)</h2>
<p>آخر ما يقوله الفيديو بصراحة: ما بُني في هذه الجلسة أساس يُفهم، لا خدمة جاهزة للإنتاج. الخدمة الحقيقية تحتاج تخزينًا للتسلسل، ومراقبة لعدد القنوات، وخطة لسقوط نسخة، واختبارًا لسلوك العميل عند الانقطاع.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=wUQryt697cs&amp;t=2400s">الفيديو على يوتيوب</a></li>
<li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events">مقدّمة إلى الأحداث المُرسَلة من الخادم في توثيق الويب</a></li>
</ul>
`,a={book:e,chapter:t,chapterTitle:i,slug:s,title:n,headings:h,html:p};export{e as book,t as chapter,i as chapterTitle,a as default,h as headings,p as html,s as slug,n as title};
