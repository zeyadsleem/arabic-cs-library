const s="backend-first-principles",n="concurrency",a="التزامن والتوازي: العمل المحظور بالمدخلات والمخرجات مقابل المحظور بالمعالج",e="race-conditions",t="حالة السباق لا تختفي بخيط واحد",p=[{depth:2,id:"the-counter-example-مثال-العداد",text:"The counter example (مثال العدّاد)"},{depth:2,id:"because-a-wait-is-a-hand-off-point-لأن-الانتظار-نقطة-تسليم",text:"Because a wait is a hand-off point (لأن الانتظار نقطة تسليم)"},{depth:2,id:"where-to-put-the-protection-أين-تضع-الحماية",text:"Where to put the protection (أين تضع الحماية)"},{depth:2,id:"warning-signs-علامات-تحذير",text:"Warning signs (علامات تحذير)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],l=`<h2 id="the-counter-example-مثال-العداد"><bdi>The counter example </bdi>(مثال العدّاد)</h2>
<p>الخطأ الكلاسيكي: متغيّر يبدأ بصفر، ومهمّتان تزيدانه في الوقت نفسه، فينتهي الناتج إلى واحد بدل اثنين. السبب أن كل مهمّة قرأت الصفر، ثم كتبت واحدًا، فمحا الثاني أثر الأول.</p>
<p>والحدس يقول إن هذا من مشكلات الخيوط المتعدّدة، وإن نموذج الخيط الواحد في مأمن منه. وهذا الحدس خاطئ.</p>
<h2 id="because-a-wait-is-a-hand-off-point-لأن-الانتظار-نقطة-تسليم"><bdi>Because a wait is a hand-off point </bdi>(لأن الانتظار نقطة تسليم)</h2>
<p>في الشيفرة غير المتزامنة، كل موضع انتظار نقطة يمكن أن تنتقل فيها السيطرة إلى مهمّة أخرى. فالمهمّة «أ» تقرأ الرصيد، ثم تنتظر، فتُنفَّذ «ب» من أولها، فتقرأ الرصيد نفسه، ثم يُكمل كلٌّ منهما على أساس قيمة قديمة.</p>
<p>ولهذا تظهر في الرسم عملية سحب مرّتين على رصيد مئة: كل واحدة تتحقّق من أن الرصيد يكفي، ثم تنتظر، ثم تخصم، فينتهي الرصيد سالبًا بمئة. ولا خطأ في السطر الواحد، الخطأ في المسافة بين التحقّق والخصم.</p>
<pre><code class="language-js"><span class="hljs-comment">// خطأ: التحقّق والخصم بينهما انتظار</span>
<span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">withdraw</span>(<span class="hljs-params">userId, amount</span>) {
  <span class="hljs-keyword">const</span> wallet = <span class="hljs-keyword">await</span> db.<span class="hljs-property">wallets</span>.<span class="hljs-title function_">find</span>(userId);
  <span class="hljs-keyword">if</span> (wallet.<span class="hljs-property">balance</span> &gt;= amount) {
    <span class="hljs-keyword">await</span> db.<span class="hljs-property">wallets</span>.<span class="hljs-title function_">update</span>(userId, { <span class="hljs-attr">balance</span>: wallet.<span class="hljs-property">balance</span> - amount });
  }
}

<span class="hljs-comment">// صواب: الشرط والخصم في عملية واحدة داخل قاعدة البيانات</span>
<span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">withdrawSafe</span>(<span class="hljs-params">userId, amount</span>) {
  <span class="hljs-keyword">const</span> res = <span class="hljs-keyword">await</span> db.<span class="hljs-title function_">query</span>(
    <span class="hljs-string">&#x27;UPDATE wallets SET balance = balance - $1 WHERE user_id = $2 AND balance &gt;= $1&#x27;</span>,
    [amount, userId]
  );
  <span class="hljs-keyword">if</span> (res.<span class="hljs-property">rowCount</span> === <span class="hljs-number">0</span>) <span class="hljs-keyword">throw</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Error</span>(<span class="hljs-string">&#x27;insufficient funds&#x27;</span>);
}
</code></pre>
<h2 id="where-to-put-the-protection-أين-تضع-الحماية"><bdi>Where to put the protection </bdi>(أين تضع الحماية)</h2>
<p>الحماية تكون حيث تُقرأ القيمة وتُكتب في عملية لا تتجزّأ: شرط داخل جملة التحديث نفسها، أو معاملة تقفل الصفّ حتى تنتهي، أو عملية ذرّية في المخزن. أما القفل في ذاكرة العملية فلا يحمي شيئًا إن كانت عندك نسختان من الخادم.</p>
<h2 id="warning-signs-علامات-تحذير"><bdi>Warning signs </bdi>(علامات تحذير)</h2>
<p>ثلاث علامات تكشف هذا النوع قبل أن يظهر في الإنتاج: نمط «تحقّق ثم نفّذ» بينهما انتظار، وقراءة قيمة ثم كتابتها بدل تعديلها في مكانها، وعدّاد في الذاكرة تزيده طلبات متعدّدة. وإن وجدت واحدة منها فاسأل: هل يمكن أن يتسلّل طلب آخر بين السطرين؟</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/concurrency--race-conditions--balance.jpg" alt="رسم المؤلف على السبورة يكتب فيه رصيدًا مئة وسحبتين متداخلتين، وينتهي الرصيد سالبًا بمئة"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=bs9MEYRTA30&amp;t=4800s">الفيديو على يوتيوب</a></li>
<li><a href="https://go.dev/tour/concurrency/1">جولة في تزامن جو</a></li>
</ul>
`,c={book:s,chapter:n,chapterTitle:a,slug:e,title:t,headings:p,html:l};export{s as book,n as chapter,a as chapterTitle,c as default,p as headings,l as html,e as slug,t as title};
