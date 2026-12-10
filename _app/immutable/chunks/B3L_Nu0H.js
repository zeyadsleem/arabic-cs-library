const s="patterns-dev",a="react",n="أنماط React وNext.js",l="nextjs",p="نظرة عامة على Next.js",t=[{depth:2,id:"البنية-الأساسية",text:"البنية الأساسية"},{depth:3,id:"app-router-والتوجيه-وتنظيم-الشيفرة",text:"App Router والتوجيه وتنظيم الشيفرة"}],e=`<p>Next.js، الذي أنشأته Vercel، هو إطار عمل React (framework) كامل المكدس ومحسّن للإنتاج. مع التحديثات الحديثة، يركّز Next.js على بنية App Router ومكوّنات React الخادمية (React Server Components) وإمكانات المكدس الكامل السلسة. لنستكشف ميزات Next.js وأنماطه الحديثة.</p>
<h2 id="البنية-الأساسية">البنية الأساسية</h2>
<h3 id="app-router-والتوجيه-وتنظيم-الشيفرة">App Router والتوجيه وتنظيم الشيفرة</h3>
<p>قدّم Next.js 13+ <a href="https://nextjs.org/docs/app">App Router</a> بوصفه الأسلوب الموصى به لبناء التطبيقات، بما يجلبه من إمكانات قوية للتوجيه وتنظيم الشيفرة:</p>
<pre><code class="language-javascript">app/
layout.<span class="hljs-property">tsx</span>         # <span class="hljs-title class_">Root</span> <span class="hljs-title function_">layout</span> (applies to all routes)
page.<span class="hljs-property">tsx</span>          # <span class="hljs-title class_">Home</span> <span class="hljs-title function_">page</span> (/)
about/
page.<span class="hljs-property">tsx</span>        # <span class="hljs-title class_">About</span> <span class="hljs-title function_">page</span> (/about)
blog/
layout.<span class="hljs-property">tsx</span>      # <span class="hljs-title class_">Blog</span> layout
page.<span class="hljs-property">tsx</span>        # <span class="hljs-title class_">Blog</span> <span class="hljs-title function_">list</span> (/blog)
[slug]/
page.<span class="hljs-property">tsx</span>      # <span class="hljs-title class_">Dynamic</span> blog <span class="hljs-title function_">post</span> (<span class="hljs-regexp">/blog/</span>post-<span class="hljs-number">1</span>)
categories/
[...slug]/    # <span class="hljs-title class_">Catch</span>-all <span class="hljs-title function_">segments</span> (<span class="hljs-regexp">/blog/</span>categories/a/b/c)
page.<span class="hljs-property">tsx</span>
(marketing)/      # <span class="hljs-title class_">Route</span> groups
page.<span class="hljs-property">tsx</span>
@modal/          # <span class="hljs-title class_">Parallel</span> routes
page.<span class="hljs-property">tsx</span>
not-found.<span class="hljs-property">tsx</span>    # <span class="hljs-title class_">Custom</span> <span class="hljs-number">404</span> page
error.<span class="hljs-property">tsx</span>        # <span class="hljs-title class_">Error</span> boundary
loading.<span class="hljs-property">tsx</span>      # <span class="hljs-title class_">Loading</span> <span class="hljs-variable constant_">UI</span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

ميزات التوجيه (routing) الأساسية:

- **التوجيه القائم على الملفات**: تعكس روابط URL بنية ملفاتك
- **الشرائح الديناميكية**: \`</span>[param]<span class="hljs-string">\` للمسارات (routes) الديناميكية
- **مسارات Catch-all**: \`</span>[...slug]<span class="hljs-string">\` للمسارات المرنة
- **مجموعات المسارات**: \`</span>(group)<span class="hljs-string">\` للتنظيم المنطقي
- **المسارات المتوازية**: \`</span>@name<span class="hljs-string">\` للعروض المتزامنة
- **مسارات الاعتراض**: \`</span>(..)photo<span class="hljs-string">\` لواجهات تشبه النوافذ المنبثقة

الميزات الأساسية:

- **مكوّنات خادمية افتراضيًا** (من دون أي JavaScript للعميل)
- **تخطيطات متداخلة** مع العرض الجزئي
- **البث (streaming)** لتحميل المحتوى تدريجيًا
- **جلب البيانات (data fetching)** المبسّط باستخدام async/await
- **معالجة أخطاء مدمجة** مع error.tsx
- **حالات تحميل** مع loading.tsx
- **صفحات 404** مع not-found.tsx

### تقسيم الشيفرة وتحسين الحزمة (bundle)

ينفّذ Next.js تلقائيًا عدة استراتيجيات لتقسيم الشيفرة:

- **التقسيم القائم على المسارات**: يُقسّم كل مسار تلقائيًا
- يُحمَّل فقط الشيفرة اللازمة للمسار الحالي
- الجلب المسبق (prefetching) للمسارات المرجّحة بحسب مجال الرؤية
- التحسين الساكن التلقائي كلما أمكن
- **التقسيم على مستوى المكوّنات**:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// Dynamic imports for components</span>
<span class="hljs-keyword">import</span> dynamic <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;next/dynamic&#x27;</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">DynamicChart</span> = <span class="hljs-title function_">dynamic</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-keyword">import</span>(<span class="hljs-string">&#x27;@/components/Chart&#x27;</span>), {
<span class="hljs-attr">loading</span>: <span class="hljs-function">() =&gt;</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Loading chart...<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span>,
<span class="hljs-attr">ssr</span>: <span class="hljs-literal">false</span> <span class="hljs-comment">// Disable server-rendering</span>
})
<span class="hljs-comment">// Conditional imports</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">AdminPanel</span> = <span class="hljs-title function_">dynamic</span>(<span class="hljs-function">() =&gt;</span>
<span class="hljs-keyword">import</span>(<span class="hljs-string">&#x27;@/components/Admin&#x27;</span>).<span class="hljs-title function_">then</span>(<span class="hljs-function"><span class="hljs-params">mod</span> =&gt;</span> mod.<span class="hljs-property">AdminPanel</span>), {
<span class="hljs-attr">loading</span>: <span class="hljs-function">() =&gt;</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Loading admin panel...<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span>
})<span class="hljs-string">\`\`</span><span class="hljs-string">\`

- **التقسيم على مستوى المكتبات**: تُقسَّم وحدات الطرف الثالث تلقائيًا
- أجزاء مشتركة للشيفرة المستخدمة كثيرًا
- دعم module federation للواجهات الأمامية المصغّرة
- **تحسين الصور**: التحميل الكسول التلقائي للصور
- استراتيجيات تحميل قائمة على مجال الرؤية
- تحسين الصيغة (WebP/AVIF)

### العرض الهجين

يدعم Next.js استراتيجيات عرض متعددة في تطبيق واحد:

- **توليد المواقع الساكنة (SSG)**: العرض المسبق وقت البناء
- **إعادة التوليد الساكن التزايدي (ISR)**: تحديث المحتوى الساكن بعد البناء
- **العرض من جانب الخادم (SSR)**: العرض عند كل طلب
- **العرض من جانب العميل (CSR)**: الترطيب (hydration) التقليدي لـReact

النمط الحديث:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/page.tsx</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Home</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> data = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetchData</span>(); <span class="hljs-comment">// Server-side fetch</span>
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">StaticContent</span> <span class="hljs-attr">data</span>=<span class="hljs-string">{data}</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">ClientComponent</span> /&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span>
)
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

## جلب البيانات الحديث

### أنماط بيانات App Router

| الميزة | أسلوب App Router |
| --- | --- |
| الخصائص الساكنة | \`</span><span class="hljs-title function_">generateStaticParams</span>()<span class="hljs-string">\` |
| الخصائص من جانب الخادم | مكوّنات خادمية غير متزامنة |
| بيانات العميل | SWR/TanStack Query + \`</span><span class="hljs-title function_">use</span>()<span class="hljs-string">\` |

مثال على التوليد الساكن:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/blog/[slug]/page.tsx</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">generateStaticParams</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> posts = <span class="hljs-keyword">await</span> <span class="hljs-title function_">getPosts</span>();
<span class="hljs-keyword">return</span> posts.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">post</span>) =&gt;</span> ({ <span class="hljs-attr">slug</span>: post.<span class="hljs-property">slug</span> }));
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

### إمكانات المكدس الكامل

يقدّم Next.js 14 [Server Actions](https://nextjs.org/docs/app/api-reference/functions/server-actions) لعمليات الخلفية الآمنة:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// app/actions.ts</span>
<span class="hljs-string">&#x27;use server&#x27;</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">createPost</span>(<span class="hljs-params">formData: FormData</span>) {
<span class="hljs-keyword">await</span> db.<span class="hljs-property">post</span>.<span class="hljs-title function_">create</span>({
<span class="hljs-attr">data</span>: { <span class="hljs-attr">title</span>: formData.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;title&#x27;</span>) }
});
}
<span class="hljs-comment">// app/page.tsx</span>
<span class="hljs-keyword">import</span> { createPost } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./actions&#x27;</span>;
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Page</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">action</span>=<span class="hljs-string">{createPost}</span>&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">name</span>=<span class="hljs-string">&quot;title&quot;</span> /&gt;</span>
<span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;submit&quot;</span>&gt;</span>Create<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
<span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span>
)
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

## تحسين الأداء

### معالجة الصور

الاستخدام الحديث لمكوّن Image:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> <span class="hljs-title class_">Image</span> <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;next/image&#x27;</span>;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Image</span>
<span class="hljs-attr">src</span>=<span class="hljs-string">&quot;/hero.jpg&quot;</span>
<span class="hljs-attr">alt</span>=<span class="hljs-string">&quot;Hero Image&quot;</span>
<span class="hljs-attr">width</span>=<span class="hljs-string">{1200}</span>
<span class="hljs-attr">height</span>=<span class="hljs-string">{800}</span>
<span class="hljs-attr">priority</span>
<span class="hljs-attr">className</span>=<span class="hljs-string">&quot;rounded-lg&quot;</span>
/&gt;</span></span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

أفضل الممارسات:

- استخدم \`</span>priority<span class="hljs-string">\` للصور الموجودة أعلى الطية
- اضبط \`</span>remotePatterns<span class="hljs-string">\` في next.config.js
- فضّل صيغة AVIF مع تحسين \`</span>quality<span class="hljs-string">\`

### تحسين الخطوط

نظام الخطوط المدمج:

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { <span class="hljs-title class_">Inter</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;next/font/google&#x27;</span>;
<span class="hljs-keyword">const</span> inter = <span class="hljs-title class_">Inter</span>({ <span class="hljs-attr">subsets</span>: [<span class="hljs-string">&#x27;latin&#x27;</span>] });
<span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Layout</span>(<span class="hljs-params">{ children }</span>) {
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">html</span> <span class="hljs-attr">lang</span>=<span class="hljs-string">&quot;en&quot;</span> <span class="hljs-attr">className</span>=<span class="hljs-string">{inter.className}</span>&gt;</span>
{children}

)
}\`\`\`

## الميزات المتقدمة

### Middleware والتوجيه المتقدم

Middleware جاهز لـEdge:

\`\`\`javascript
// middleware.ts
export function middleware(request: NextRequest) {
if (request.nextUrl.pathname.startsWith(&#x27;/dashboard&#x27;)) {
return validateUserSession(request);
}
}\`\`\`

معالجات المسارات الديناميكية:

\`\`\`javascript
// app/api/route.ts
export async function GET(request: Request) {
return new Response(JSON.stringify({ data: &#x27;Hello&#x27; }), {
headers: { &#x27;Content-Type&#x27;: &#x27;application/json&#x27; }
});
}\`\`\`

### العرض الجزئي المسبق (تجريبي)

قدّم Next.js 14 [Partial Prerendering](https://nextjs.org/blog/next-14#partial-prerendering) للصفحات الساكنة الديناميكية:

\`\`\`javascript
// app/dashboard/page.tsx
import { unstable_noStore as noStore } from &#x27;next/cache&#x27;;
export default function Page() {
noStore(); // Opt-out of static rendering
return <span class="hljs-tag">&lt;<span class="hljs-name">RealTimeDashboard</span> /&gt;</span>;
}\`\`\`

## البداية

- أنشئ مشروعًا جديدًا:

\`\`\`bash
npx create-next-app@latest
</span></code></pre>
<ul>
<li>اختر الإعداد الحديث:</li>
</ul>
<pre><code class="language-javascript">✔ <span class="hljs-title class_">Would</span> you like to use <span class="hljs-title class_">TypeScript</span>? … <span class="hljs-title class_">Yes</span>
✔ <span class="hljs-title class_">Would</span> you like to use <span class="hljs-title class_">App</span> <span class="hljs-title class_">Router</span>? … <span class="hljs-title class_">Yes</span>
✔ <span class="hljs-title class_">Would</span> you like to customize the <span class="hljs-keyword">default</span> <span class="hljs-keyword">import</span> alias? … <span class="hljs-title class_">No</span><span class="hljs-string">\`\`</span><span class="hljs-string">\`

- سير العمل أثناء التطوير:

\`</span><span class="hljs-string">\`\`</span>bash
npm run dev    # <span class="hljs-title class_">Local</span> development
npm run build  # <span class="hljs-title class_">Production</span> build
npm run start  # <span class="hljs-title class_">Start</span> production server<span class="hljs-string">\`\`</span><span class="hljs-string">\`

يوكّد Next.js الحديث على:

- **App Router** للتوجيه القائم على الملفات
- **React Server Components** افتراضيًا
- **Edge Runtime** لأفضل أداء
- **TypeScript** بدعم من الدرجة الأولى
- **Turbopack** لتطوير أسرع (beta)
</span></code></pre>
`,c={book:s,chapter:a,chapterTitle:n,slug:l,title:p,headings:t,html:e};export{s as book,a as chapter,n as chapterTitle,c as default,t as headings,e as html,l as slug,p as title};
