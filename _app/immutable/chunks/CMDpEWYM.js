const e="backend-first-principles",t="concurrency",s="التزامن والتوازي: العمل المحظور بالمدخلات والمخرجات مقابل المحظور بالمعالج",n="threads",a="الخيوط: ما تدفعه مقابل التزامن",i=[{depth:2,id:"a-thread-is-a-unit-the-operating-system-runs-الخيط-وحدة-يشغلها-نظام-التشغيل",text:"A thread is a unit the operating system runs (الخيط وحدة يشغّلها نظام التشغيل)"},{depth:2,id:"switching-has-a-cost-التبديل-له-كلفة",text:"Switching has a cost (التبديل له كلفة)"},{depth:2,id:"sharing-is-the-most-dangerous-part-of-threads-المشاركة-أخطر-ما-في-الخيوط",text:"Sharing is the most dangerous part of threads (المشاركة أخطر ما في الخيوط)"},{depth:2,id:"when-they-suit-you-متى-تناسبك",text:"When they suit you (متى تناسبك)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],h=`<h2 id="a-thread-is-a-unit-the-operating-system-runs-الخيط-وحدة-يشغلها-نظام-التشغيل"><bdi>A thread is a unit the operating system runs </bdi>(الخيط وحدة يشغّلها نظام التشغيل)</h2>
<p>الطريقة الأولى للتزامن أن تعطي كل مهمّة خيطًا، والخيط وحدة يعرفها نظام التشغيل: له مكدّس خاص، وله حالة، ويوقفه المخطِّط ويعيده بحسب أولوية أو شرط.</p>
<p>وعمليًّا هذا يعني أن الخيوط ليست مجانية: كل خيط يحمل مكدّسه، وقد يبلغ ميغابايتات، فيقلّ عدد الخيوط التي تتحمّلها ذاكرتك قبل أن تنفد.</p>
<h2 id="switching-has-a-cost-التبديل-له-كلفة"><bdi>Switching has a cost </bdi>(التبديل له كلفة)</h2>
<p>حين ينتظر خيط على القرص أو الشبكة، يوسمه المخطِّط بأنه محجوب وينتقل إلى خيط آخر. والانتقال نفسه ليس مجانيًّا: حفظ حالة، واستعادة أخرى، وتنظيف ذاكرة مؤقّتة، في حدود أجزاء من الميكروثانية في العتاد الحديث.</p>
<p>تبدو كلفة صغيرة، لكنها تتكرّر ملايين المرات في الثانية الواحدة. ولهذا فإن مضاعفة عدد الخيوط لا تضاعف الإنتاج: بعد حدّ معيّن يذهب وقت المعالج في التبديل بين الخيوط بدل تنفيذ العمل.</p>
<h2 id="sharing-is-the-most-dangerous-part-of-threads-المشاركة-أخطر-ما-في-الخيوط"><bdi>Sharing is the most dangerous part of threads </bdi>(المشاركة أخطر ما في الخيوط)</h2>
<p>الخيوط تتواصل بمشاركة الذاكرة نفسها: متغيّر عام، أو كائن في الكومة، يراه كل الخيوط. وهذه هي القوة والفتك في الوقت نفسه: سرعة بلا نسخ، وخطر بأن يقرأ خيط قيمة في أثناء تعديلها خيط آخر.</p>
<p>ومن هنا تأتي أدوات القفل، وهي ليست حلًّا مجانيًّا: القفل الزائد يُبطئ ويصنع اختناقًا، والقفل الناقص يصنع نتائج غريبة يصعب تكرارها.</p>
<pre><code class="language-go"><span class="hljs-comment">// خيط لكل طلب: بسيط، لكن الكلفة مكدّس وتبديل عند نظام التشغيل</span>
<span class="hljs-keyword">for</span> {
    conn, _ := listener.Accept()
    <span class="hljs-keyword">go</span> handle(conn)
}
</code></pre>
<h2 id="when-they-suit-you-متى-تناسبك"><bdi>When they suit you </bdi>(متى تناسبك)</h2>
<p>الخيوط مناسبة حين تحتاج توازيًا حقيقيًّا في عمل محظور بالمعالج، وحين تكون الشيفرة متسلسلة يصعب تحويلها إلى ردود نداء. أما حين يكون العمل كله انتظارًا، فالخيوط حمل زائد على نظام التشغيل، وهنا يأتي النموذج الثاني.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/concurrency--threads--scheduler.jpg" alt="رسم المؤلف على السبورة يكتب فيه المخطِّط وهو يوزّع الخيوط على المعالجات"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=bs9MEYRTA30&amp;t=1200s">الفيديو على يوتيوب</a></li>
<li><a href="https://go.dev/tour/concurrency/1">جولة في تزامن جو</a></li>
</ul>
`,r={book:e,chapter:t,chapterTitle:s,slug:n,title:a,headings:i,html:h};export{e as book,t as chapter,s as chapterTitle,r as default,i as headings,h as html,n as slug,a as title};
