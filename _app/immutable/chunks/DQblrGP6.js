const s="patterns-dev",n="react",a="أنماط React وNext.js",t="react-server-components",l="مكوّنات React الخادمية",p=[{depth:2,id:"rsc-مقابل-ssr-ليسا-الشيء-نفسه",text:"RSC مقابل SSR: ليسا الشيء نفسه"},{depth:2,id:"التوجيهان",text:"التوجيهان"}],e=`<p>مكوّنات React الخادمية (React Server Components، RSC) هي مكوّنات React تعمل حصريًا على الخادم، ولا ترسل شيفرتها إلى المتصفح أبدًا، وتنتج ناتجًا تستطيع شجرة العميل عرضه ودمجه مع مكوّنات العميل العادية. وهي ليست بديلًا عن العرض في جانب الخادم (server-side rendering، SSR)؛ بل طبقة مختلفة في بنية العرض. يحوّل SSR مخرجات React إلى HTML للعرض الأول، بينما تتيح RSC لبعض أجزاء شجرتك ألا تتحول إلى JavaScript للعميل أصلًا.</p>
<p>إن التغيّر في النموذج الذهني كبير. في تطبيق React كلاسيكي يعمل كل مكوّن في المتصفح. ومع RSC تُقسَّم المكوّنات وفق <em>موضع تشغيلها</em>: خادم، وهو الوضع الافتراضي، أو عميل، ويُفعّل ذلك بـ <code>'use client'</code>. يطبق نظام البناء هذا التقسيم، والحد بين الطرفين واجهة خصائص (props) معتادة؛ إذ يمكن للمكوّن الخادمي أن يمرر خصائص، بما فيها بيانات سبق جلبها، إلى مكوّن عميل، تمامًا كما في تركيب مكوّنات React عادي.</p>
<p>هذا هو النموذج الذي وصل أولًا إلى App Router في Next.js، إذ ظهر في Next.js 13 أواخر عام 2022 وأصبحت إعداداته الافتراضية مستقرة، ثم أُضيف إلى Shopify Hydrogen، ويُعتمد الآن في Remix وTanStack Start وWaku. وهو الاتجاه الذي يسير نحوه React بوصفه الوضع الافتراضي.</p>
<h2 id="rsc-مقابل-ssr-ليسا-الشيء-نفسه">RSC مقابل SSR: ليسا الشيء نفسه</h2>
<p>يسهل الخلط بين الاثنين لأن كليهما يتطلب تشغيل React على الخادم. لكنهما يحلان مشكلتين مختلفتين.</p>
<table>
<thead>
<tr>
<th></th>
<th>SSR</th>
<th>RSC</th>
</tr>
</thead>
<tbody>
<tr>
<td>ما يعمل على الخادم</td>
<td>الشجرة كاملة، مرة لكل طلب</td>
<td>المكوّنات المعلَّمة بأنها خادمية فقط</td>
</tr>
<tr>
<td>ما يُرسَل إلى العميل</td>
<td>HTML + JS للشجرة كاملة</td>
<td>HTML + JS <em>فقط</em> لمكوّنات العميل</td>
</tr>
<tr>
<td>تكلفة الترطيب</td>
<td>الشجرة كاملة</td>
<td>مكوّنات العميل فقط</td>
</tr>
<tr>
<td>جلب البيانات</td>
<td>داخل العرض في الخادم</td>
<td>داخل المكوّنات الخادمية مع <code>await</code></td>
</tr>
<tr>
<td>موعد التشغيل</td>
<td>لكل طلب في SSR أو وقت البناء في SSG</td>
<td>نفسه — ينسجم مع كليهما</td>
</tr>
<tr>
<td>صيغة الإخراج</td>
<td>HTML</td>
<td>شجرة مكوّنات متسلسلة، وهي الحِمل (payload) الخاص بـ RSC، ثم HTML اختياريًا</td>
</tr>
</tbody>
</table>
<p>غالبًا ما تريد الاثنين معًا. تقلل RSC <em>كمية</em> JS الذي ترسله، ويقدم SSR ما ترسله من JS على هيئة HTML من أجل أول رسم سريع. في App Router، عندما تكتب مكوّنًا خادميًا غير متزامن يجلب البيانات، يفعل Next الأمرين: يعرضه على الخادم ويرسل HTML إلى المتصفح، ويرسل أيضًا حِمل RSC مضغوطًا إلى جانبه كي يحدّث العميل الشجرة في عمليات التنقل اللاحقة من دون إعادة تحميل كاملة للصفحة.</p>
<h2 id="التوجيهان">التوجيهان</h2>
<p>يحكم نظام RSC بالكامل توجيهان على مستوى الملف:</p>
<ul>
<li><strong><code>'use client'</code></strong> في أعلى ملف يحدد كل مكوّن يُصدَّر منه على أنه مكوّن عميل. مكوّنات العميل هي React التي تعرفها دائمًا؛ إذ يمكنها استخدام خطافات (hooks) مثل <code>useState</code> و<code>useEffect</code> ومعالجات الأحداث وواجهات المتصفح.</li>
<li><strong><code>'use server'</code></strong> في أعلى ملف يحدد كل دالة تُصدَّر على أنها Server Action، أي دالة آمنة للاستدعاء من مكوّن عميل لكنها تنفذ فعليًا على الخادم.</li>
</ul>
<p>في إطار عمل يفهم المكوّنات الخادمية، يصبح الملف الذي لا يحتوي أيًا من التوجيهين مكوّنًا خادميًا افتراضيًا. يمكن أن يكون <code>async</code>، ويمكنه استخدام <code>await</code> لجلب البيانات، وقراءة قاعدة البيانات مباشرة، واستخدام أسرار مخصصة للخادم، ولا يمكنه استخدام خطافات أو معالجات الأحداث.</p>
<pre><code class="language-javascript"><span class="hljs-comment">// app/posts/page.tsx  -- Server Component (no directive)</span>
<span class="hljs-keyword">import</span> <span class="hljs-title class_">LikeButton</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;./LikeButton&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Posts</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> posts = <span class="hljs-keyword">await</span> db.<span class="hljs-property">posts</span>.<span class="hljs-title function_">findMany</span>({ <span class="hljs-attr">orderBy</span>: { <span class="hljs-attr">createdAt</span>: <span class="hljs-string">&quot;desc&quot;</span> } });\\n
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span>
{posts.map((post) =&gt; (
<span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{post.id}</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">h2</span>&gt;</span>{post.title}<span class="hljs-tag">&lt;/<span class="hljs-name">h2</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{post.excerpt}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">LikeButton</span> <span class="hljs-attr">postId</span>=<span class="hljs-string">{post.id}</span> <span class="hljs-attr">initialCount</span>=<span class="hljs-string">{post.likes}</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>
))}
<span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/posts/LikeButton.tsx</span>
<span class="hljs-string">&quot;use client&quot;</span>;
<span class="hljs-keyword">import</span> { useState } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">LikeButton</span>(<span class="hljs-params">{ postId, initialCount }</span>) {
<span class="hljs-keyword">const</span> [count, setCount] = <span class="hljs-title function_">useState</span>(initialCount);
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">onClick</span>=<span class="hljs-string">{()</span> =&gt;</span> setCount((c) =&gt; c + 1)}&gt;
Likes: {count}
<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

تُعرض القائمة بالكامل على الخادم. لا تظهر شيفرتها — استعلام قاعدة البيانات و\`</span>map<span class="hljs-string">\` على المنشورات وJSX لكل \`</span><span class="hljs-string">\` — في حزمة العميل أبدًا. الشيفرة JavaScript الوحيدة التي تُرسَل هي \`</span><span class="hljs-title class_">LikeButton</span><span class="hljs-string">\` لأنها محددة بـ \`</span><span class="hljs-string">&#x27;use client&#x27;</span><span class="hljs-string">\`. وإذا كانت القائمة تضم 50 منشورًا، فلا ترسل إلا مقدار شيفرة زر واحد، لا خمسين.

## ما الذي يتغير داخل مكوّن خادمي

تتمتع المكوّنات الخادمية بإمكانية الوصول إلى بيئة الخادم، ما يعني ما يلي:

- **استعلامات قاعدة بيانات مباشرة.** لا حاجة إلى طبقة API. يمكن للمكوّن نفسه أن يستخدم \`</span><span class="hljs-keyword">await</span> db.<span class="hljs-property">users</span>.<span class="hljs-title function_">findUnique</span>(...)<span class="hljs-string">\`. ولا توجد رحلة من العميل إلى الخادم في جلب هذه البيانات؛ إذ يجري الجلب في العملية نفسها التي يجري فيها العرض.
- **أسرار مخصصة للخادم.** من الآمن الإشارة إلى متغيرات البيئة ومفاتيح API وعناوين قواعد البيانات؛ فلن تُضمَّن في حزمة المتصفح أبدًا.
- **تبعيات كبيرة دون تكلفة.** استيراد \`</span>marked<span class="hljs-string">\` أو \`</span>prismjs<span class="hljs-string">\` أو مكتبة تواريخ بحجم 600 KB داخل مكوّن خادمي يكلف صفر بايت في العميل. تعمل المكتبة على الخادم، ولا يصل إلى المستخدم إلا ناتجها المعروض.
- **\`</span><span class="hljs-keyword">await</span><span class="hljs-string">\` في المستوى الأعلى.** دوال المكوّن الخادمي غير متزامنة. يمكنك استخدام \`</span><span class="hljs-keyword">await</span><span class="hljs-string">\` مباشرة في جسم الدالة من دون حيلة \`</span>useEffect<span class="hljs-string">\` لجلب البيانات الأولية.

وهذه أشياء لا يستطيعونها:

- لا \`</span>useState<span class="hljs-string">\` ولا \`</span>useEffect<span class="hljs-string">\` ولا أي hook آخر من React يعتمد على دورة حياة العرض.
- لا معالجات أحداث مثل \`</span>onClick<span class="hljs-string">\` أو \`</span>onChange<span class="hljs-string">\`. مرر الخصائص *إلى الأسفل* إلى مكوّن عميل بدلًا من ذلك.
- لا واجهات متصفح مثل \`</span><span class="hljs-variable language_">window</span><span class="hljs-string">\` أو \`</span><span class="hljs-variable language_">localStorage</span><span class="hljs-string">\` أو \`</span><span class="hljs-title class_">IntersectionObserver</span><span class="hljs-string">\`.

## Server Actions: استدعاء الخادم من مكوّن عميل

مكوّنات الخادم تميل بطبيعتها إلى القراءة أكثر من الكتابة. أما عمليات الكتابة — إرسال نموذج أو حذف صف أو تبديل إعداد — فقد استقرت لها **Server Actions** في React 19: دوال خادم تستوردها مباشرة في مكوّنات العميل وتستدعيها كأي دالة غير متزامنة أخرى.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/posts/actions.ts</span>
<span class="hljs-string">&quot;use server&quot;</span>;
<span class="hljs-keyword">import</span> { revalidateTag } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;next/cache&quot;</span>;
<span class="hljs-keyword">import</span> { auth } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;@/lib/auth&quot;</span>;\\n
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">likePost</span>(<span class="hljs-params">postId: string</span>) {
<span class="hljs-keyword">const</span> user = <span class="hljs-keyword">await</span> <span class="hljs-title function_">auth</span>();
<span class="hljs-keyword">if</span> (!user) <span class="hljs-keyword">throw</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Error</span>(<span class="hljs-string">&quot;Not authenticated&quot;</span>);\\n
<span class="hljs-keyword">await</span> db.<span class="hljs-property">likes</span>.<span class="hljs-title function_">create</span>({ <span class="hljs-attr">data</span>: { postId, <span class="hljs-attr">userId</span>: user.<span class="hljs-property">id</span> } });
<span class="hljs-title function_">revalidateTag</span>(\\<span class="hljs-string">\`post:\\\${postId}\\\`);
}\`</span><span class="hljs-string">\`\`</span>

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
// app/posts/LikeButton.tsx
&quot;use client&quot;;
import { useTransition } from &quot;react&quot;;
import { likePost } from &quot;./actions&quot;;\\n
export default function LikeButton({ postId }) {
const [isPending, startTransition] = useTransition();\\n
return (
&lt;button
disabled={isPending}
onClick={() =&gt; startTransition(() =&gt; likePost(postId))}
&gt;
{isPending ? &quot;Liking...&quot; : &quot;Like&quot;}
&lt;/button&gt;
);
}\`</span><span class="hljs-string">\`\`</span>

هناك أمور تحدث هنا تستحق التسمية:

- تعيش الدالة <span class="hljs-string">\`likePost\`</span> على الخادم. يستبدل نظام البناء عبارة <span class="hljs-string">\`import\`</span> في العميل بإشارة، وهي معرف نصي، يستخدمها بيئة التشغيل للاستدعاء إلى الخادم.
- لا يحتاج الزر إلى مسار <span class="hljs-string">\`/api/like\`</span> مكتوب يدويًا. يتولى الإطار ربط الطلب والاستجابة.
- بعد نجاح الإجراء، يبطّل <span class="hljs-string">\`revalidateTag\`</span> كل عمليات الجلب المخزّنة التي تحمل وسم معرّف المنشور، فيعيد العرض التالي بيانات حديثة.

تعمل <span class="hljs-title class_">Server</span> <span class="hljs-title class_">Actions</span> أيضًا بوصفها قيمة <span class="hljs-string">\`action\`</span> في النموذج، وفي هذه الحالة تتراجع بسلاسة؛ إذ يظل النموذج قابلًا للإرسال حتى قبل تحميل <span class="hljs-title class_">JavaScript</span>.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
// app/comments/CommentForm.tsx
&quot;use client&quot;;
import { useActionState } from &quot;react&quot;;
import { postComment } from &quot;./actions&quot;;\\n
export function CommentForm({ postId }) {
const [state, formAction, isPending] = useActionState(postComment, null);\\n
return (
&lt;form action={formAction}&gt;
&lt;input type=&quot;hidden&quot; name=&quot;postId&quot; value={postId} /&gt;
&lt;textarea name=&quot;body&quot; required /&gt;
&lt;button disabled={isPending}&gt;
{isPending ? &quot;Posting...&quot; : &quot;Post comment&quot;}
&lt;/button&gt;
{state?.error &amp;&amp; &lt;p&gt;{state.error}&lt;/p&gt;}
&lt;/form&gt;
);
}\`</span><span class="hljs-string">\`\`</span>

<span class="hljs-string">\`useActionState\`</span> أحد خطافات <span class="hljs-title class_">React</span> <span class="hljs-number">19</span> الجديدة، و<span class="hljs-string">\`useFormStatus\`</span> خطاف آخر، وهو مفيد داخل زر الإرسال لمعرفة ما إذا كان النموذج الأب يرسل بياناته حاليًا.

## قواعد التركيب

قواعد خلط المكوّنات الخادمية بمكوّنات العميل بسيطة، لكن لها بضع زوايا حادة:

- يمكن لمكوّن خادمي أن يعرض مكوّن عميل، مع تمرير البيانات بوصفها خصائص.
- يمكن لمكوّن عميل أن يعرض مكوّنًا خادميًا **فقط إذا كان المكوّن الخادمي قد مُرر بوصفه <span class="hljs-string">\`children\`</span> أو خاصية**. لا يستطيع مكوّن العميل استيراد مكوّن خادمي مباشرة؛ فبمجرد أن تعبر شجرة إلى داخل <span class="hljs-string">\`&#x27;use client&#x27;\`</span>، يصبح كل ما يُستورد من داخل تلك الشجرة عميليًا أيضًا.
- يجب أن يكون كل ما يمر عبر هذا الحد كخصائص قابلًا للتسلسل: الأرقام والسلاسل والقيم المنطقية والمصفوفات والكائنات العادية و<span class="hljs-title class_">Dates</span> و<span class="hljs-title class_">Maps</span> و<span class="hljs-title class_">Sets</span> والوعود، إذ تسلسل <span class="hljs-title class_">React</span> الوعود المعلّقة، وعناصر <span class="hljs-variable constant_">JSX</span>. لا دوال ولا نسخ أصناف.

النمط رقم <span class="hljs-number">2</span> هو مصدر التعثر الأكثر شيوعًا. والحل هو قاعدة «الالتفاف، لا الاستيراد»:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
// Bad: ClientLayout imports a Server Component
&quot;use client&quot;;
import ServerSidebar from &quot;./ServerSidebar&quot;; // ERROR\\n
export default function ClientLayout({ children }) {
return (
&lt;div&gt;
&lt;ServerSidebar /&gt;
{children}
&lt;/div&gt;
);
}\`</span><span class="hljs-string">\`\`</span>

<span class="hljs-string">\`\`</span><span class="hljs-string">\`python
// Good: ClientLayout takes the Server Component as a child
&quot;use client&quot;;
export default function ClientLayout({ sidebar, children }) {
return (
&lt;div&gt;
{sidebar}
{children}
&lt;/div&gt;
);
}\\n
// And the parent (a Server Component) composes them:
// app/layout.tsx
import ClientLayout from &quot;./ClientLayout&quot;;
import ServerSidebar from &quot;./ServerSidebar&quot;;\\n
export default function RootLayout({ children }) {
return (

&lt;body&gt;
&lt;ClientLayout sidebar={&lt;ServerSidebar /&gt;}&gt;{children}&lt;/ClientLayout&gt;
&lt;/body&gt;

);
}\`</span><span class="hljs-string">\`\`</span>

## حجم الحزمة في الواقع

قدّرت <span class="hljs-variable constant_">RFC</span> الأصلية الخاصة بـ <span class="hljs-variable constant_">RSC</span> انخفاضًا في حجم الحزمة بنسبة <span class="hljs-number">18</span>–<span class="hljs-number">29</span>%. وتقع تقارير الفرق التي انتقلت إلى <span class="hljs-title class_">App</span> <span class="hljs-title class_">Router</span> في نطاق مشابه، إذ تسجل عادةً انخفاضًا في <span class="hljs-variable constant_">JS</span> المرسل إلى العميل يتراوح بين <span class="hljs-number">20</span>% و<span class="hljs-number">40</span>%، مع مكاسب أكبر في المسارات الغنية بالمحتوى حيث تمثل معظم الصفحة عرض بيانات بدلًا من تفاعل.

شكل المكسب:

- **الاستيرادات داخل المكوّنات الخادمية لا تساهم بشيء.** عارض <span class="hljs-title class_">Markdown</span> أو مُلوّن بناء جملة أو مكتبة تواريخ ثقيلة — لا شيء من ذلك يُرسَل.
- **يبقى شيفرة جلب البيانات في الخادم.** فحوص المصادقة وبناة الاستعلام وعملاء <span class="hljs-variable constant_">ORM</span> تبقى جميعها على الخادم.
- **تنكمش مكوّنات العميل إلى التفاعل الفعلي.** مكوّن العميل المعتاد زر أو نافذة منبثقة أو حقل إدخال، أي شيء صغير.

الأمر ليس مجانيًا. تعمل مكوّنات الخادم على الخادم، ما يكلّف دقائق في الخدمات عديمة الخوادم أو الحاويات، ويضيف حِمل <span class="hljs-variable constant_">RSC</span> نفسه بايتات إلى كل تنقل. لكن في معظم الصفحات، تتفوق <span class="hljs-title class_">JavaScript</span> الموفَّرة على البايتات المضافة.

## اصطلاحات الملفات في <span class="hljs-title class_">App</span> <span class="hljs-title class_">Router</span> الخاص بـ <span class="hljs-title class_">Next</span>.<span class="hljs-property">js</span>

يبني <span class="hljs-title class_">App</span> <span class="hljs-title class_">Router</span> نظام <span class="hljs-variable constant_">RSC</span> في نظام الملفات. ويملك المسار النموذجي ملفات خاصة كالتالي، كل منها <span class="hljs-title class_">Server</span> <span class="hljs-title class_">Component</span> ما لم يحمل <span class="hljs-string">\`&#x27;use client&#x27;\`</span>:

| الملف | الغرض |
| --- | --- |
| <span class="hljs-string">\`page.tsx\`</span> | واجهة المسار الرئيسية. |
| <span class="hljs-string">\`layout.tsx\`</span> | يلف <span class="hljs-string">\`page.tsx\`</span> وأي مسارات متداخلة. ويبقى ثابتًا أثناء عمليات التنقل ضمن نطاقه. |
| <span class="hljs-string">\`loading.tsx\`</span> | بديل <span class="hljs-string">\`\`</span> للعرض الأولي لـ <span class="hljs-string">\`page.tsx\`</span>. |
| <span class="hljs-string">\`error.tsx\`</span> | حد أخطاء محدود بالمسار. ويجب أن يكون مكوّن عميل. |
| <span class="hljs-string">\`not-found.tsx\`</span> | يُعرض عند استدعاء <span class="hljs-string">\`notFound()\`</span>. |
| <span class="hljs-string">\`template.tsx\`</span> | مثل <span class="hljs-string">\`layout.tsx\`</span> لكنه يُعاد تركيبه عند كل تنقل. |
| <span class="hljs-string">\`route.ts\`</span> | معالج <span class="hljs-variable constant_">HTTP</span>، من دون عرض، للواجهات وwebhooks. |

تتيح هذه الاصطلاحات للتوجيه أن يبث التخطيطات والمسارات المتوازية والمسارات المعترضة من دون أن تضطر إلى ربط <span class="hljs-string">\`\`</span> أو حدود الأخطاء يدويًا. يوجد هيكل الصفحة في <span class="hljs-string">\`layout.tsx\`</span>، والبيانات البطيئة في <span class="hljs-string">\`page.tsx\`</span>، و<span class="hljs-string">\`loading.tsx\`</span> هو البديل الاحتياطي. يركّب الإطار بينها في استجابة بث واحدة.

## متى تستخدم كل خيار

استخدم القواعد التالية كدليل تقريبي عند تصميم مسار جديد:

- **هيكل على مستوى الصفحة، وتنقل، وتذييل، وعناوين**: <span class="hljs-title class_">Server</span> <span class="hljs-title class_">Components</span>. لا تحتاجها إلى تفاعل أبدًا.
- **قوائم محتوى من قاعدة بيانات أو <span class="hljs-variable constant_">CMS</span>**: <span class="hljs-title class_">Server</span> <span class="hljs-title class_">Components</span>، مع جلب بيانات <span class="hljs-string">\`await\`</span> داخلها.
- **النماذج**: مكوّن عميل لحقول النموذج وحالة الإرسال، ويستدعي <span class="hljs-title class_">Server</span> <span class="hljs-title class_">Action</span>.
- **كل ما يستخدم <span class="hljs-string">\`useState\`</span> أو <span class="hljs-string">\`useEffect\`</span> أو معالجات الأحداث**: <span class="hljs-title class_">Client</span> <span class="hljs-title class_">Component</span>. أبقِ استيراداته محدودة.
- **المكتبات الثقيلة المستخدمة لعرض الناتج فقط**، مثل <span class="hljs-title class_">Markdown</span> وتلوين بناء الجملة والرسوم البيانية بصيغة <span class="hljs-attr">SVG</span>: <span class="hljs-title class_">Server</span> <span class="hljs-title class_">Components</span>، لإبقائها خارج حزمة العميل.
- **الأجسام التفاعلية فعلًا**، مثل محرر النصوص الغني والخريطة ومحرر الشيفرة: <span class="hljs-title class_">Client</span> <span class="hljs-title class_">Component</span>، ويُحمّل غالبًا عبر <span class="hljs-string">\`next/dynamic\`</span> لإبقاء تكلفته خارج المسار الأولي.

يتطلب التغيير الذهني اعتبار <span class="hljs-string">\`&#x27;use client&#x27;\`</span> *الاستثناء*، الذي تعلنه عند أوراق الشجرة حيث يوجد التفاعل فعليًا. والخيار الافتراضي هو الخادم.

## ما لا يزال قيد التطور

<span class="hljs-variable constant_">RSC</span> مستقر في <span class="hljs-title class_">React</span> <span class="hljs-number">19</span> وفي <span class="hljs-title class_">App</span> <span class="hljs-title class_">Router</span> الخاص بـ <span class="hljs-title class_">Next</span>.<span class="hljs-property">js</span>، لكن النظام البيئي المحيط به ما يزال يتطور:

- **توجيه <span class="hljs-string">\`use cache\`</span>**، التجريبي في <span class="hljs-title class_">Next</span>.<span class="hljs-property">js</span> <span class="hljs-number">15</span>، يتيح لك تحديد دالة أو مكوّن على أنه قابل للتخزين المؤقت بمعزل عن عمليات جلب بياناته. وهذه أنظف طريقة للتعبير عن «اعرض هذا على الخادم، وخزّن الناتج حسب الوسيط» من دون نشر خيارات <span class="hljs-string">\`fetch\`</span> في كل مكان.
- **واجهات الطلب غير المتزامنة**: في <span class="hljs-title class_">Next</span>.<span class="hljs-property">js</span> <span class="hljs-number">15</span>، أصبحت <span class="hljs-string">\`cookies()\`</span> و<span class="hljs-string">\`headers()\`</span> و<span class="hljs-string">\`draftMode()\`</span> و<span class="hljs-string">\`params\`</span> الديناميكية و<span class="hljs-string">\`searchParams\`</span> غير متزامنة ويجب انتظارها. يجعل هذا التغيير الحد بين الديناميكي والساكن أسهل على الإطار في استنتاجه ويفتح الباب أمام العرض الجزئي المسبق.
- **التبني خارج <span class="hljs-title class_">Next</span>.<span class="hljs-property">js</span>**: تعمل <span class="hljs-title class_">Waku</span> و<span class="hljs-title class_">RedwoodJS</span> و<span class="hljs-title class_">TanStack</span> <span class="hljs-title class_">Start</span> و<span class="hljs-title class_">Remix</span> v3 جميعها على دعم <span class="hljs-variable constant_">RSC</span>. والبروتوكول المقصود أن يكون قابلًا للنقل عبر الأطر، لا خاصًا بـ <span class="hljs-title class_">Next</span>.<span class="hljs-property">js</span>.
- **قصة البث والتخزين المؤقت** تتقارب على إعادة التحقق بالوسوم والمسارات في كل مكان، بحيث أصبح <span class="hljs-string">\`revalidateTag\`</span> و<span class="hljs-string">\`revalidatePath\`</span> واجهتي الإبطال الأساسيتين.

تنتهي هذه التطورات إلى نموذج تستخدم فيه العرض وجلب البيانات والتغييرات وإبطال الذاكرة المؤقتة كلّها أدوات <span class="hljs-title class_">React</span> نفسها، وهي المكوّنات الخادمية و<span class="hljs-title class_">Server</span> <span class="hljs-title class_">Actions</span> و<span class="hljs-title class_">Suspense</span> وذاكرات الوسوم، بدلًا من أن تكون مفاهيم منفصلة تربطها يدويًا. و<span class="hljs-variable constant_">RSC</span> هو التغيير البنيوي الذي يجعل هذه النهاية قابلة للوصول.
</code></pre>
`,c={book:s,chapter:n,chapterTitle:a,slug:t,title:l,headings:p,html:e};export{s as book,n as chapter,a as chapterTitle,c as default,p as headings,e as html,t as slug,l as title};
