const s="go-production",r="go",n="برمجة Go الاحترافية من الصفر",a="orms-vs-sql",e="ORM أم SQL مباشر",t=[{depth:2,id:"جدل-يومي",text:"جدل يومي"},{depth:2,id:"لماذا-orm-في-go-متعب",text:"لماذا ORM في Go متعب"},{depth:2,id:"الفرق-عن-typescript-وpython",text:"الفرق عن TypeScript وPython"},{depth:2,id:"الشكل-الذي-يفضله",text:"الشكل الذي يفضّله"},{depth:2,id:"الحجة-القديمة-لم-تعد-قائمة",text:"الحجة القديمة لم تعد قائمة"},{depth:2,id:"القرار-العملي",text:"القرار العملي"},{depth:2,id:"المراجع",text:"المراجع"}],p=`<h2 id="جدل-يومي">جدل يومي</h2>
<p>هل تستخدم ORM أم لا؟ وأي ORM أفضل؟ الأسئلة تتكرّر كل يوم على Reddit وHacker News، ولها أسبابها. والرأي في هذا الدرس واضح من البداية: جرّب بنفسك. الأمر subjective في جزء كبير منه، ولا يصح أن تأخذ كلام أحد كقاعدة.</p>
<p>لكن هناك ملاحظة موضوعية يمكن الدفاع عنها: Go هو النظام البيئي الوحيد للباك-إند الذي تزيد فيه الـ ORM الأمور تعقيدًا وتقلّل القراءة، مقارنة بـ SQL مباشر. وهذا ليس حكمًا مسبقًا؛ صاحبه بدأ بـ GORM وXORM، وجرّب Jet وBun وEnt وSquirrel وsqlc، ثم وصل إلى هذا الاستنتاج.</p>
<h2 id="لماذا-orm-في-go-متعب">لماذا ORM في Go متعب</h2>
<p>انظر إلى نموذج في GORM:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> User <span class="hljs-keyword">struct</span> {
	ID        <span class="hljs-type">string</span> <span class="hljs-string">\`gorm:&quot;primaryKey;type:varchar(36);not null&quot;\`</span>
	Email     <span class="hljs-type">string</span> <span class="hljs-string">\`gorm:&quot;type:varchar(255);not null;uniqueIndex&quot;\`</span>
	Bio       <span class="hljs-type">string</span> <span class="hljs-string">\`gorm:&quot;type:text&quot;\`</span>
	CreatedAt time.Time
}
</code></pre>
<p>كل قيود قاعدة البيانات مكتوبة داخل وسوم على البنية. بعض الناس يحب هذا: ترى المفتاح الأساسي والقيود من نظرة واحدة. وآخرون، ومنهم صاحب الفيديو، لا يحبون تعريف قيود قاعدة البيانات داخل شيفرة Go. لكن المشكلة الأكبر أن هذه الوسوم لغة جديدة تتعلمها، وأن كل من يعمل معك في الفريق عليه تعلّمها أيضًا.</p>
<p>ثم تأتي الاستعلامات:</p>
<pre><code class="language-go">tx := db.Begin()
<span class="hljs-keyword">if</span> err := tx.Create(&amp;user).Error; err != <span class="hljs-literal">nil</span> {
	tx.Rollback()
	<span class="hljs-keyword">return</span> err
}
<span class="hljs-keyword">if</span> err := tx.Model(&amp;user).Association(<span class="hljs-string">&quot;Accounts&quot;</span>).Append(account); err != <span class="hljs-literal">nil</span> {
	tx.Rollback()
	<span class="hljs-keyword">return</span> err
}
<span class="hljs-keyword">return</span> tx.Commit().Error
</code></pre>
<p>هذا يعمل، لكنه يحتاج منك أن تعرف دلالات <code>Association</code> و<code>Model</code> و<code>Begin</code> في هذا الـ ORM تحديدًا، وأن تتذكّر <code>Rollback</code> في كل مسار خطأ. وهذه المعرفة لا تنتقل معك إلى مشروع آخر بلغة أخرى.</p>
<h2 id="الفرق-عن-typescript-وpython">الفرق عن TypeScript وPython</h2>
<p>في هذين النظامين، الـ ORM جيد فعلًا: نظام أنواع قوي، وتكامل مع المحرّر، وسنوات من التجربة المجتمعية، فتشعر أن الكتابة طبيعية. أما في Go فما يجعل الـ ORM مريحًا في بيئات أخرى غير موجود: ما يحدث تحت الغلاف يعتمد على الانعكاس، والأنواع لا تحمل أسماء الحقول كما في TypeScript، فيبقى الإحساس بالثقل.</p>
<h2 id="الشكل-الذي-يفضله">الشكل الذي يفضّله</h2>
<p>الترحيلات مكتوبة بـ SQL عادي، والبنى في Go للتحويل فقط:</p>
<pre><code class="language-sql"><span class="hljs-keyword">CREATE TABLE</span> users (
	id          UUID <span class="hljs-keyword">PRIMARY KEY</span> <span class="hljs-keyword">DEFAULT</span> gen_random_uuid(),
	email       TEXT <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">UNIQUE</span>,
	created_at  TIMESTAMPTZ <span class="hljs-keyword">NOT NULL</span> <span class="hljs-keyword">DEFAULT</span> now()
);
</code></pre>
<p>والاستعلامات تُكتب كـ SQL، وتُنفَّذ بمشغّل مثل pgx:</p>
<pre><code class="language-go"><span class="hljs-keyword">const</span> getUserQuery = <span class="hljs-string">\`
SELECT u.id, u.email, a.provider, p.display_name
FROM users u
LEFT JOIN user_accounts a ON a.user_id = u.id
LEFT JOIN user_profiles p ON p.user_id = u.id
WHERE u.id = $1\`</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(r *UserRepo)</span></span> GetByID(ctx context.Context, id <span class="hljs-type">string</span>) (*User, <span class="hljs-type">error</span>) {
	<span class="hljs-keyword">var</span> u User
	err := r.db.QueryRow(ctx, getUserQuery, id).
		Scan(&amp;u.ID, &amp;u.Email, &amp;u.Provider, &amp;u.DisplayName)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>, fmt.Errorf(<span class="hljs-string">&quot;get user %s: %w&quot;</span>, id, err)
	}
	<span class="hljs-keyword">return</span> &amp;u, <span class="hljs-literal">nil</span>
}
</code></pre>
<p>من يعرف SQL يقرأ هذا فورًا. لا تسميات جديدة، ولا وسوم، ولا شيء مخفي. والبنية هنا لا تحمل أي قيود قاعدة بيانات؛ هي فقط شكل النتيجة.</p>
<h2 id="الحجة-القديمة-لم-تعد-قائمة">الحجة القديمة لم تعد قائمة</h2>
<p>كانت الحجة أن كتابة SQL المباشر تستغرق وقتًا في الطباعة. في زمن المساعدين البرمجيين هذا لم يبقَ منه شيء: كتابة استعلام SQL جيد وسريع وخالٍ من الأخطاء بمساعدة نموذج لغوي أسهل من تعلّم واجهة ORM. والأهم أن معرفة SQL تنتقل معك إلى أي مشروع وأي لغة، أما معرفة ORM فتبقى في إطاره.</p>
<h2 id="القرار-العملي">القرار العملي</h2>
<p>سنستخدم في هذا الكورس PostgreSQL مع pgx وSQL مباشر، وترحيلات مكتوبة يدويًا. وليس في ذلك دعوة إلى إلغاء الـ ORM من العالم. من يجد نفسه أسرع معه، أو يعمل في فريق يفضّله، فليستخدمه. الشرط أن يكون القرار تجربة لا شعارًا.</p>
<p><img src="/arabic-cs-library/images/go-production/orms-vs-sql.webp" alt="لقطة من الفيديو: ORM مقابل SQL مباشر"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=wqL6h5n0tq0&amp;t=1731s">Why Learning Go Feels Slow?</a> — قسم «ORM vs raw SQL»</li>
<li><a href="https://gorm.io/docs/">GORM</a> و<a href="https://github.com/jackc/pgx">jackc/pgx</a></li>
<li><a href="https://go.dev/doc/database/sql">Go: Accessing relational databases</a> و<a href="https://go.dev/doc/database/transaction">Managing transactions</a></li>
<li><a href="https://sqlc.dev/">sqlc</a> — بديل يولّد شيفرة Go من SQL</li>
</ul>
`,l={book:s,chapter:"go",chapterTitle:n,slug:a,title:e,headings:t,html:p};export{s as book,r as chapter,n as chapterTitle,l as default,t as headings,p as html,a as slug,e as title};
