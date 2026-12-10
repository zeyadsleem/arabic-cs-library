const s="go-production",o="go",n="برمجة Go الاحترافية من الصفر",e="interfaces-and-concurrency",t="الواجهات والتزامن: متى تحتاجهما فعلًا",a=[{depth:2,id:"ضغط-الشيفرة-الاصطلاحية",text:"ضغط «الشيفرة الاصطلاحية»"},{depth:2,id:"أين-تكون-الواجهات-ضرورية",text:"أين تكون الواجهات ضرورية"},{depth:2,id:"التزامن-ما-لا-تحتاج-أن-تقلق-منه",text:"التزامن: ما لا تحتاج أن تقلق منه"},{depth:2,id:"الخبر-المطمئن-خادمك-متزامن-أصلا",text:"الخبر المطمئن: خادمك متزامن أصلًا"},{depth:2,id:"الاستخدام-الواقعي-الأول",text:"الاستخدام الواقعي الأول"},{depth:2,id:"متى-تتعلم-الباقي",text:"متى تتعلّم الباقي"},{depth:2,id:"المراجع",text:"المراجع"}],r=`<h2 id="ضغط-الشيفرة-الاصطلاحية">ضغط «الشيفرة الاصطلاحية»</h2>
<p>إن قرأت ما يُكتب في Reddit وX عن Go، أو تصفّحت مستودعات مفتوحة المصدر، فستخرج بانطباع أن شيفرتك ليست «Go اصطلاحية» حتى تضع واجهة عند كل حدّ. خدمة مستخدمين؟ واجهة. مُرسل بريد؟ واجهة. وكل واحدة لها تنفيذ واحد، ولن يأتي تنفيذ ثانٍ في أي إصدار قادم، ومع ذلك تُكتب الواجهة «لأن هذا هو الأسلوب».</p>
<p>النتيجة طبقة تجريد لا تخدم شيئًا إلا شكل الشيفرة: أطول، وأصعب في التتبّع، وأصعب على من ينضم إلى الفريق حديثًا. وهذا هو الدرس: الضغط نحو تجريد كل شيء في Go مضلّل، ومصدره خلط بين شيفرة المكتبات وشيفرة التطبيقات.</p>
<h2 id="أين-تكون-الواجهات-ضرورية">أين تكون الواجهات ضرورية</h2>
<p>في المكتبات، الواجهات ضرورية. من يكتب مكتبة مصادقة لا يعرف مزوّد المستخدم، فيصف الواجهة ويطلب التنفيذ من الخارج. ولهذا تجد الواجهات في كل مكان داخل المكتبة القياسية وفي Echo وFiber وGORM وCobra وViper: كاتب المكتبة يحتاج أكثر من تنفيذ.</p>
<p>وفي تطبيقك، الواجهات ضرورية في حالة واحدة واضحة: <strong>الاختبار</strong>. إذا كانت خدمتك تعتمد على مستودع بيانات، وتريد اختبارها بمستودع وهمي بدل قاعدة بيانات حقيقية، فالواجهة هنا هي ما يجعل ذلك ممكنًا.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> UserRepository <span class="hljs-keyword">interface</span> {
	FindByID(ctx context.Context, id <span class="hljs-type">string</span>) (*User, <span class="hljs-type">error</span>)
	Save(ctx context.Context, u *User) <span class="hljs-type">error</span>
}

<span class="hljs-keyword">type</span> Service <span class="hljs-keyword">struct</span> {
	users UserRepository
}
</code></pre>
<p>أما خارج ذلك، فمرّر البنى كما هي. إذا احتجت واجهة لاحقًا فاستخراجها من بنية موجودة عملية ميكانيكية سهلة؛ أما إزالة تجريد لا لزوم له فتُلامس كل موضع استُخدم فيه.</p>
<h2 id="التزامن-ما-لا-تحتاج-أن-تقلق-منه">التزامن: ما لا تحتاج أن تقلق منه</h2>
<p>هذه العقبة الثالثة، والأشدّ إخافة. Go تُسوَّق كلغة عالية التزامن، ومن يبدأ بها يشعر أنه إن لم يستخدم <code>goroutine</code> و<code>channel</code> فما جدوى كتابته بها أصلًا. ثم يفتح مستودعًا فيجد دالة مثل هذه:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">dispatch</span><span class="hljs-params">(workers <span class="hljs-type">int</span>, wg *sync.WaitGroup, in &lt;-<span class="hljs-keyword">chan</span> job, out []<span class="hljs-keyword">chan</span> result, counter *atomic.Int64)</span></span> {
	<span class="hljs-keyword">for</span> w := <span class="hljs-number">0</span>; w &lt; workers; w++ {
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> wg.Done()
			<span class="hljs-keyword">for</span> j := <span class="hljs-keyword">range</span> in {
				<span class="hljs-keyword">select</span> {
				<span class="hljs-keyword">case</span> out[j.shard] &lt;- process(j):
				<span class="hljs-keyword">case</span> &lt;-j.ctx.Done():
					<span class="hljs-keyword">return</span>
				}
			}
		}()
	}
}
</code></pre>
<p>ويُصيبه الذعر. والحقيقة أن حتى من يعمل بـ Go ثلاث سنوات يحتاج وقتًا ليتبّع دالة كهذه.</p>
<h2 id="الخبر-المطمئن-خادمك-متزامن-أصلا">الخبر المطمئن: خادمك متزامن أصلًا</h2>
<p>أول ما تفعله في تطبيق باك-إند هو تشغيل خادم HTTP. ومنذ تلك اللحظة، كل طلب يصل يُنفَّذ في <code>goroutine</code> مستقلة. أي أن تطبيقك متزامن عاليًا من أول سطر، وأنت لم تكتب حرفًا من التزامن.</p>
<p>وكل مكتبة تستخدمها، من المكتبة القياسية إلى Echo وFiber وCobra، تستخدم هذه الأوليات بكثافة لتقدّم لك واجهة تبدو متزامنة بسيطة. أنت لا تحتاج أن تثبت أنك تكتب Go باستخدام القنوات.</p>
<h2 id="الاستخدام-الواقعي-الأول">الاستخدام الواقعي الأول</h2>
<p>الحالة التي تظهر فعلًا في شيفرة التطبيقات هي عمل جانبي لا يحتاج أن ينتظره المستخدم. مستخدم سجّل للتوّ، وتريد إرسال بريد تحقّق. الشكل المتزامن:</p>
<pre><code class="language-go"><span class="hljs-keyword">if</span> err := h.notifier.SendVerification(ctx, user); err != <span class="hljs-literal">nil</span> {
	<span class="hljs-keyword">return</span> echo.NewHTTPError(http.StatusInternalServerError, err)
}
<span class="hljs-keyword">return</span> c.JSON(http.StatusCreated, user)
</code></pre>
<p>والشكل الآخر: أطلق الإشعار في الخلفية وأعد الرد فورًا.</p>
<pre><code class="language-go"><span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> err := h.notifier.SendVerification(context.WithoutCancel(ctx), user); err != <span class="hljs-literal">nil</span> {
		h.logger.Error(<span class="hljs-string">&quot;verification email failed&quot;</span>, <span class="hljs-string">&quot;user&quot;</span>, user.ID, <span class="hljs-string">&quot;err&quot;</span>, err)
	}
}()
<span class="hljs-keyword">return</span> c.JSON(http.StatusCreated, user)
</code></pre>
<p>الفرق في زمن الاستجابة صغير في هذه الحالة، لكنه يتراكم حين تتكرر. ولاحظ ما يجب أن يرافقه: سياق لا يُلغى بإلغاء الطلب، وتسجيل للخطأ، وإلا صار الإشعار الفاشل صامتًا. هذا هو النوع من القرارات التي تُتخذ حين تأتي الحاجة، لا قبلها.</p>
<h2 id="متى-تتعلم-الباقي">متى تتعلّم الباقي</h2>
<p>بعد وقت كافٍ من العمل، ومواقف حقيقية تفرض ذلك، ستصل إلى القنوات والـ <code>select</code> و<code>context</code> ومجاميع العمال وحدود المعدّل. هذه ليست أشياء تتعلّمها قبل أن تحتاجها، ولا شيئًا يُقاس به إتقانك للغة. معرفة أنها موجودة تكفي في البداية.</p>
<p><img src="/arabic-cs-library/images/go-production/interfaces-and-concurrency.webp" alt="لقطة من الفيديو: متى تستخدم الواجهات، وفهم التزامن"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=wqL6h5n0tq0&amp;t=515s">Why Learning Go Feels Slow?</a> — قسمَا «Interfaces» و«Concurrency»</li>
<li><a href="https://go.dev/doc/effective_go#interfaces">Effective Go: Interfaces</a> و<a href="https://go.dev/doc/effective_go#goroutines">Goroutines</a></li>
<li><a href="https://go.dev/wiki/CodeReviewComments#interfaces">Go Code Review Comments: Interfaces</a></li>
<li><a href="https://go.dev/tour/concurrency/1">A Tour of Go: Concurrency</a></li>
</ul>
`,p={book:s,chapter:"go",chapterTitle:n,slug:e,title:t,headings:a,html:r};export{s as book,o as chapter,n as chapterTitle,p as default,a as headings,r as html,e as slug,t as title};
