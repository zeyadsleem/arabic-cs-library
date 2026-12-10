const s="backend-first-principles",n="testing",t="الاختبار لمهندسي الخلفية: البدائل والتطوير المدفوع بالاختبار والتغطية",a="index",e="غاية الاختبار: منع الارتداد",p=[{depth:2,id:"لماذا-لم-يكتب-اختبار-في-خمسة-وعشرين-فيديو",text:"لماذا لم يُكتب اختبار في خمسة وعشرين فيديو"},{depth:2,id:"الحد-الأدنى",text:"الحدّ الأدنى"},{depth:2,id:"ما-يعطيه-المشغل",text:"ما يعطيه المشغّل"},{depth:2,id:"الغاية-الحقيقية",text:"الغاية الحقيقية"},{depth:2,id:"المراجع",text:"المراجع"}],l=`<h2 id="لماذا-لم-يكتب-اختبار-في-خمسة-وعشرين-فيديو">لماذا لم يُكتب اختبار في خمسة وعشرين فيديو</h2>
<p>لم يُكتب اختبار واحد في السلسلة حتى هذه الحلقة، وكان ذلك اختيارًا لا سهوًا. والسبب أن الاختبار المتعجَّل أو الناقص أضرّ من غيابه: يعطيك ثقة زائفة في كودك، فتظنّ ما لم تُثبته.</p>
<p>والاختبار في أبسط تعريفه برنامج آخر يشغّل برنامجك، ويقول ما حدث: يُعطي مدخلات قرّرتها سابقًا، وينظر في المخرجات، فإن خالفت ما تتوقّعه صرخ.</p>
<h2 id="الحد-الأدنى">الحدّ الأدنى</h2>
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
<h2 id="ما-يعطيه-المشغل">ما يعطيه المشغّل</h2>
<p>المشغّل يجد ملفات الاختبار في المستودع كله، ويبني منها برنامجًا له دالّة رئيسية، ثم يشغّله ويجمع النتائج. ولذلك يطبع لك عند الفشل اسم الملف والسطر، وما أراده وما وجده.</p>
<h2 id="الغاية-الحقيقية">الغاية الحقيقية</h2>
<p>كل ما سيأتي في هذا الفصل تفريع على غاية واحدة: منع الارتداد. أي أن شيئًا أصلحته سابقًا يعود فيكسر بصمت. ومع مجموعة اختبارات تعمل في التكامل المستمر، تعرف لحظة فتح التغيير أنه يكسر ما كان سليمًا، لا حين يشكو مستخدم.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/testing--index--failing-test.jpg" alt="لقطة من الفيديو تظهر ملف اختبار بلغة جو ومخرجات تشغيل فاشلة، تحتها اسم الملف والسطر والفرق بين ما كان وما كان يجب"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=HgVrfHX92y4&amp;t=0s">الفيديو على يوتيوب</a></li>
<li><a href="https://go.dev/doc/tutorial/add-a-test">إضافة اختبار في توثيق جو</a></li>
</ul>
`,i={book:s,chapter:n,chapterTitle:t,slug:a,title:e,headings:p,html:l};export{s as book,n as chapter,t as chapterTitle,i as default,p as headings,l as html,a as slug,e as title};
