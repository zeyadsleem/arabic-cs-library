const s="backend-first-principles",n="auth",t="المصادقة والتصريح",a="sessions-and-jwt",e="HTTP بلا حالة، والجلسات، والرموز JWT",p=[{depth:2,id:"the-memory-problem-مشكلة-الذاكرة",text:"The memory problem (مشكلة الذاكرة)"},{depth:2,id:"the-limits-of-sessions-حدود-الجلسات",text:"The limits of sessions (حدود الجلسات)"},{depth:2,id:"the-structure-of-a-jwt-بنية-الرمز-jwt-رأسه-وحمولته-وتوقيعه",text:"The structure of a JWT (بنية الرمز JWT: رأسه وحمولته وتوقيعه)"},{depth:2,id:"why-tokens-لماذا-الرموز",text:"Why tokens? (لماذا الرموز؟)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],o=`<h2 id="the-memory-problem-مشكلة-الذاكرة"><bdi>The memory problem </bdi>(مشكلة الذاكرة)</h2>
<p><code>HTTP</code> بلا حالة: كل طلب يقف وحده. لكن المتاجر تحتاج أن تتذكر سلّة الشراء، والمواقع أن تُبقي المستخدم داخلًا. فأين تُحفظ هذه الذاكرة؟</p>
<p>الحل الأول: الجلسة. يتلقى الخادم بيانات الدخول، فإن صحّت أنشأ معرّف جلسة، وحفظ بيانات المستخدم في مخزن دائم، ثم أعاد المعرّف إلى العميل. وفي كل طلب تالٍ يرسل العميل المعرّف، فيجد الخادم بيانات صاحبه.</p>
<pre><code class="language-http"><span class="hljs-attribute">Cookie</span><span class="hljs-punctuation">: </span>sessionId=abc123xyz456
</code></pre>
<p>ثم صار المخزن في الذاكرة السريعة (<code>Redis</code>) بدل الملفات، لأنه أسرع وأقرب إلى كل نسخة من الخادم.</p>
<h2 id="the-limits-of-sessions-حدود-الجلسات"><bdi>The limits of sessions </bdi>(حدود الجلسات)</h2>
<p>لكن هذا يضعف حين يكبر النظام: كل خادم يحتاج أن يصل إلى المخزن نفسه، فيزيد زمن التحقق، ويظهر عبء التزامن بين النسخ. ومن هنا جاءت الرموز.</p>
<h2 id="the-structure-of-a-jwt-بنية-الرمز-jwt-رأسه-وحمولته-وتوقيعه"><bdi>The structure of a JWT </bdi>(بنية الرمز JWT: رأسه وحمولته وتوقيعه)</h2>
<p>الرمز ثلاث قطع مفصولة بنقاط: رأس، وحمولة، وتوقيع.</p>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;alg&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;HS256&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;typ&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;JWT&quot;</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<pre><code class="language-json"><span class="hljs-punctuation">{</span>
  <span class="hljs-attr">&quot;sub&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;1234567890&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;name&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-string">&quot;John Doe&quot;</span><span class="hljs-punctuation">,</span>
  <span class="hljs-attr">&quot;iat&quot;</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1516239022</span>
<span class="hljs-punctuation">}</span>
</code></pre>
<p>الرأس يحمل معطيات عن الرمز نفسه، وأهمها خوارزمية التوقيع. والحمولة تحمل ما تريد من معطيات عن المستخدم. والتوقيع يُحسب من الرأس والحمولة مع مفتاح سرّي يحتفظ به الخادم وحده:</p>
<pre><code class="language-text">HMACSHA256(base64UrlEncode(header) + &quot;.&quot; + base64UrlEncode(payload), secret)
</code></pre>
<p>فإن غيّر أحد حرفًا في الحمولة تغيّر الحساب ولم يطابق التوقيع، فيعرف الخادم أن الرمز عُبث به. ويعرض المؤلف ذلك في أداة فكّ الرمز، فيظهر الرأس والحمولة مقروءين والتوقيع متحقّقًا.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/auth--sessions-and-jwt--jwt.jpg" alt="أداة فكّ الرمز تعرض القطع الثلاث، والتوقيع متحقّق"></p>
<h2 id="why-tokens-لماذا-الرموز"><bdi>Why tokens? </bdi>(لماذا الرموز؟)</h2>
<p>لأن الخادم لا يحتاج إلى مخزن جلسات: يكفيه أن يتحقق من التوقيع بمفتاحه. فإذا كثرت النسخ، كثرت معها بلا عبء مشترك، ولا سؤال عن أي نسخة تحمل جلسة المستخدم.</p>
<p>وللثمن وجه آخر: المفتاح واحد. فإن غيّر الخادم السرّ ليُبطل رمزًا واحدًا، بطلت رموز المستخدمين جميعًا. ولهذا تُدار المفاتيح بحكمة، وتُضاف إليها آليات مثل قوائم الإبطال.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=A95rliroC8Q&amp;t=1200s">الفيديو على يوتيوب</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc7519.html">مواصفة JWT، RFC 7519</a></li>
<li><a href="https://oauth.net/2/">عن OAuth 2.0</a></li>
</ul>
`,c={book:s,chapter:n,chapterTitle:t,slug:a,title:e,headings:p,html:o};export{s as book,n as chapter,t as chapterTitle,c as default,p as headings,o as html,a as slug,e as title};
