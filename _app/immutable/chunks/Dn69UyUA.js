const t="kinney",e="full-stack-typescript",c="TypeScript للويب الكامل",r="what-is-trpc",n="ما هو tRPC؟",o=[{depth:2,id:"project-structure-بنية-المشروع",text:"Project structure (بنية المشروع)"}],p=`<p>يمنحك tRPC (استدعاء الإجراء عن بُعد في TypeScript، TypeScript Remote Procedure Call) ما يلي:</p>
<ul>
<li><strong>استنتاج الأنواع في العميل والخادم.</strong> تُغيّر اسم حقل على الخادم، فيتعطّل العميل عند التصريف. إنه حلم أي مطوّر (أو حلم مطوّر كسول، حسب وجهة نظرك).</li>
<li><strong>بلا توليد شيفرة.</strong> لا يلزمك كتابة مخطط REST أو GraphQL منفصل ثم توليد أنواع العميل. كل شيء في الشيفرة، بفضل TypeScript وقوة tRPC.</li>
<li><strong>شيفرة متكررة أقل</strong> (مقارنةً بمزيج «مخطط API + خادم + عميل» المعتاد).</li>
</ul>
<p>في المجمل، يحوّل tRPC مشهد «عذرًا، غيّر الخادم اسم الحقل من <code>name</code> إلى <code>fullName</code> ونسينا تحديث العميل» المؤلم إلى خطأ فوري عند التصريف. الأمر أشبه بزميل ودود شديد اليقظة لا ينام أبدًا.</p>
<h2 id="project-structure-بنية-المشروع"><bdi>Project structure </bdi>(بنية المشروع)</h2>
<p>النهج المعتاد هو أسلوب «المستودع الأحادي» (monorepo) بالشكل:</p>
<pre><code class="language-typescript">root/
 ┣ server/
 ┗ client/
</code></pre>
<p>سنضع خادم tRPC القائم على Express في <code>server/</code>، وأي شيفرة عميل في <code>client/</code>. وسيتشاركان الأنواع فنحصل على سلامة الأنواع من الطرف إلى الطرف.</p>
`,s={book:t,chapter:e,chapterTitle:c,slug:r,title:n,headings:o,html:p};export{t as book,e as chapter,c as chapterTitle,s as default,o as headings,p as html,r as slug,n as title};
