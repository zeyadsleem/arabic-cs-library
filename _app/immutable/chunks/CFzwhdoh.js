const s="backend-first-principles",t="testing",n="الاختبار لمهندسي الخلفية: البدائل والتطوير المدفوع بالاختبار والتغطية",e="index",a="غاية الاختبار: منع الارتداد",i=[{depth:2,id:"why-no-test-was-written-in-twenty-five-videos-لماذا-لم-يكتب-اختبار-في-خمسة-وعشرين-فيديو",text:"Why no test was written in twenty-five videos (لماذا لم يُكتب اختبار في خمسة وعشرين فيديو)"},{depth:2,id:"the-minimum-الحد-الأدنى",text:"The minimum (الحدّ الأدنى)"},{depth:2,id:"what-the-runner-gives-you-ما-يعطيه-المشغل",text:"What the runner gives you (ما يعطيه المشغّل)"},{depth:2,id:"the-real-purpose-الغاية-الحقيقية",text:"The real purpose (الغاية الحقيقية)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],p=`<h2 id="why-no-test-was-written-in-twenty-five-videos-لماذا-لم-يكتب-اختبار-في-خمسة-وعشرين-فيديو"><bdi>Why no test was written in twenty-five videos </bdi>(لماذا لم يُكتب اختبار في خمسة وعشرين فيديو)</h2>
<p>لم يُكتب اختبار واحد في السلسلة حتى هذه الحلقة، وكان ذلك اختيارًا لا سهوًا. والسبب أن الاختبار المتعجَّل أو الناقص أضرّ من غيابه: يعطيك ثقة زائفة في كودك، فتظنّ ما لم تُثبته.</p>
<p>والاختبار في أبسط تعريفه برنامج آخر يشغّل برنامجك، ويقول ما حدث: يُعطي مدخلات قرّرتها سابقًا، وينظر في المخرجات، فإن خالفت ما تتوقّعه صرخ.</p>
<h2 id="the-minimum-الحد-الأدنى"><bdi>The minimum </bdi>(الحدّ الأدنى)</h2>
<p>لو لم تكن هناك أي مكتبة، لكفى أن تكتب دالّة تُنادي جزءًا من خدمتك، ثم شرطًا يقول: إن لم يكن الناتج كذا فارجع خطأً. هذا اختبار.</p>
<p>وما جاءت المكتبات إلا لأن كتابة الشروط وأدوات التشغيل والبدائل يدويًّا في كل مرّة لا تتوسّع. فالمكتبة تحلّ المشكلة مرّة، وتترك لك مشكلتك.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">TestMoveChangesColumn</span><span class="hljs-params">(t *testing.T)</span></span> {
	b := New(<span class="hljs-number">50</span>)
	ev, err := b.Move(<span class="hljs-string">&quot;t_1&quot;</span>, <span class="hljs-string">&quot;doing&quot;</span>, <span class="hljs-string">&quot;ava&quot;</span>)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> { t.Fatalf(<span class="hljs-string">&quot;move returned %v&quot;</span>, err) }
	<span class="hljs-keyword">if</span> ev.Task.Column != <span class="hljs-string">&quot;done&quot;</span> {
		t.Errorf(<span class="hljs-string">&quot;task t_1 is in %q, want %q&quot;</span>, ev.Task.Column, <span class="hljs-string">&quot;done&quot;</span>)
	}
}
</code></pre>
<h2 id="what-the-runner-gives-you-ما-يعطيه-المشغل"><bdi>What the runner gives you </bdi>(ما يعطيه المشغّل)</h2>
<p>المشغّل يجد ملفات الاختبار في المستودع كله، ويبني منها برنامجًا له دالّة رئيسية، ثم يشغّله ويجمع النتائج. ولذلك يطبع لك عند الفشل اسم الملف والسطر، وما أراده وما وجده.</p>
<h2 id="the-real-purpose-الغاية-الحقيقية"><bdi>The real purpose </bdi>(الغاية الحقيقية)</h2>
<p>كل ما سيأتي في هذا الفصل تفريع على غاية واحدة: منع الارتداد. أي أن شيئًا أصلحته سابقًا يعود فيكسر بصمت. ومع مجموعة اختبارات تعمل في التكامل المستمر، تعرف لحظة فتح التغيير أنه يكسر ما كان سليمًا، لا حين يشكو مستخدم.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/testing--index--failing-test.jpg" alt="لقطة من الفيديو تظهر ملف اختبار بلغة جو ومخرجات تشغيل فاشلة، تحتها اسم الملف والسطر والفرق بين ما كان وما كان يجب"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=HgVrfHX92y4&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://go.dev/doc/tutorial/add-a-test">إضافة اختبار في توثيق جو</a></li>
</ul>
`,r={book:s,chapter:t,chapterTitle:n,slug:e,title:a,headings:i,html:p};export{s as book,t as chapter,n as chapterTitle,r as default,i as headings,p as html,e as slug,a as title};
