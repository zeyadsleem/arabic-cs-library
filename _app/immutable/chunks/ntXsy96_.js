const t="backend-first-principles",e="testing",n="الاختبار لمهندسي الخلفية: البدائل والتطوير المدفوع بالاختبار والتغطية",i="unit-and-integration",d="الوحدة والتكامل والطرفان",s=[{depth:2,id:"no-single-definition-of-a-unit-لا-تعريف-موحد-للوحدة",text:"No single definition of a unit (لا تعريف موحّد للوحدة)"},{depth:2,id:"what-it-actually-costs-ما-يكلف-فعلا",text:"What it actually costs (ما يكلّف فعلًا)"},{depth:2,id:"integration-and-the-two-sides-التكامل-والطرفان",text:"Integration and the two sides (التكامل والطرفان)"},{depth:2,id:"the-model-i-recommend-النموذج-الذي-أنصح-به",text:"The model I recommend (النموذج الذي أنصح به)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],a=`<h2 id="no-single-definition-of-a-unit-لا-تعريف-موحد-للوحدة"><bdi>No single definition of a unit </bdi>(لا تعريف موحّد للوحدة)</h2>
<p>السؤال الأول في أي حديث عن اختبار الوحدة: ما الوحدة؟ دالّة، أم بنية، أم حزمة، أم خدمة كاملة؟ والجواب الصريح في الفيديو: لا يوجد تعريف موحّد، وإنما تعرفه بالتجربة.</p>
<p>والدليل عملي: دالّة تنادي ثلاث دوال أخرى. إن تركتها تنادي الحقيقية فهذا اختبار وحدة، وإن أعطيتها بدائل فهو اختبار وحدة أيضًا. الاثنان يُقبلان تحت الاسم نفسه.</p>
<h2 id="what-it-actually-costs-ما-يكلف-فعلا"><bdi>What it actually costs </bdi>(ما يكلّف فعلًا)</h2>
<p>في الفيديو أربع طرق لاختبار السلوك نفسه: ببديل للناقل، ثم بالناقل والحافلة الحقيقيين، ثم بخادم نقل حقيقي على منفذ، ثم بقاعدة بيانات حقيقية. الأولى ثلاث تكلفتها صفر تقريبًا، والرابعة كلّفت قرابة عشر ثوانٍ.</p>
<p>والدرس أن الكلفة لم تأتِ من مقدار المنطق الذي جرى، بل من الخروج من العملية: كل ما بقي داخل برنامجك كان مجانيًّا، وما خرج إلى قاعدة بيانات صار هو الثمن.</p>
<pre><code class="language-text">in process        : microseconds
same machine      : milliseconds (container, port)
outside machine   : seconds and flakiness
</code></pre>
<h2 id="integration-and-the-two-sides-التكامل-والطرفان"><bdi>Integration and the two sides </bdi>(التكامل والطرفان)</h2>
<p>اختبار التكامل يفحص جزأين يعملان معًا، وأحدهما عادة شيء لم تكتبه أنت، كقاعدة بيانات. واختبار الطرفين يمشي في المسار الذي يمشيه المستخدم كاملًا، بدءًا من المصادقة، فيحترم كل خطوة يمرّ بها.</p>
<p>والفرق العملي أن اختبار التكامل يستطيع أن يتجاوز المصادقة لأنه يملك منطقك الداخلي، أما اختبار الطرفين فلا يتجاوز شيئًا.</p>
<h2 id="the-model-i-recommend-النموذج-الذي-أنصح-به"><bdi>The model I recommend </bdi>(النموذج الذي أنصح به)</h2>
<p>الهرم المألوف يقول: كثير من اختبارات الوحدة، وقليل من التكامل، وأقلّ من الطرفين، لأن الكلفة تزيد صعودًا. وهذا صحيح لكنه رأي.</p>
<p>البديل الذي يستخدمه المؤلف سؤال واحد: ما الذي يُسمح لهذا الاختبار أن يلمسه؟ اختبار صغير لا يفتح مقبسًا ولا يلمس قرصًا ولا ينام نومًا مصطنعًا. ومتوسط يلمس ما هو على الجهاز نفسه. وكبير يلمس ما يشاء.</p>
<p>والفرق أن الجهاز يستطيع أن يتحقّق من هذا الشرط، بخلاف كونه «وحدة» أو غيرها. ومع هذا النموذج يختفي أيضًا ما يسمّى الاختبار المتذبذب، لأن التذبذب يأتي من الخارج: من خدمات لها ساعاتها وتأخيرها.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/testing--unit-and-integration--pyramid.jpg" alt="رسم المؤلف على السبورة يكتب فيه هرم الاختبار بثلاث طبقات، وتحت كل طبقة ما تلمسه من عملية أو جهاز أو شبكة"></p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=HgVrfHX92y4&amp;t=900s">الفيديو على يوتيوب</a></li>
<li><a href="https://go.dev/doc/tutorial/add-a-test">إضافة اختبار في توثيق جو</a></li>
</ul>
`,o={book:t,chapter:e,chapterTitle:n,slug:i,title:d,headings:s,html:a};export{t as book,e as chapter,n as chapterTitle,o as default,s as headings,a as html,i as slug,d as title};
