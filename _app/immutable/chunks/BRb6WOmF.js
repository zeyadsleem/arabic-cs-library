const s="patterns-dev",n="react",a="أنماط React وNext.js",t="hooks-pattern",e="نمط الخطافات (Hooks Pattern)",l=[{depth:2,id:"لماذا-أعادت-الخطافات-تشكيل-react",text:"لماذا أعادت الخطافات تشكيل React"},{depth:2,id:"القاعدةان-اللتان-تحكمان-كل-خطاف",text:"القاعدةان اللتان تحكمان كل خطاف"}],p=`<h2 id="لماذا-أعادت-الخطافات-تشكيل-react">لماذا أعادت الخطافات تشكيل React</h2>
<p>عندما أطلقت React 16.8 الخطافات في مطلع عام 2019، أنهت بهدوء معظم أنماط التصميم التي كان مطوّرو React يتجادلون بشأنها لسنوات. المكوّنات من رتبة عليا (higher-order components)، وخصائص العرض (render props)، والخلط، وفصل الحاوية/العرضية (container/presentational)، جميعها وُجدت أساسًا للإجابة عن سؤال واحد: <em>كيف أشارك منطقًا ذا حالة بين المكوّنات من دون إعادة كتابته؟</em></p>
<p>الخطاف مجرد دالة. يمكنه الاحتفاظ بالحالة (state)، وتشغيل الآثار الجانبية (side effects)، وقراءة السياق، والاشتراك في مخازن خارجية. تستدعي المكوّنات الخطافات، وتستدعي الخطافات خطافات أخرى. لا يوجد مكوّن غلاف، ولا عقدة إضافية في الشجرة، ولا ربط بـ<code>this</code>، ولا دمج ضمني للخصائص. هذه البساطة المضللة هي جوهر القصة كلها.</p>
<p>انتقلت الخطافات الآن من كونها «الأمر الجديد» إلى كونها «الطريقة الوحيدة التي تُكتب بها معظم شيفرة React». أضافت React 19، التي أُطلقت في ديسمبر 2024، عدة خطافات جديدة إلى هذا النموذج، هي <code>use</code> و<code>useOptimistic</code> و<code>useActionState</code> و<code>useFormStatus</code>، تعتمد على Suspense وActions للتعامل مع العمل غير المتزامن الذي كان يتطلب سابقًا مكتبة حالة.</p>
<p>تغطي هذه المقالة الخطافات الأساسية التي ستستخدمها كل يوم، والقواعد التي تحكمها، وإضافات React 19، والأنماط التي تظهر عندما تبدأ في تركيب خطافاتك الخاصة.</p>
<h2 id="القاعدةان-اللتان-تحكمان-كل-خطاف">القاعدةان اللتان تحكمان كل خطاف</h2>
<p>قبل أي واجهة برمجية، القواعد. كلتاهما مفروضة بواسطة حزمة <a href="https://www.npmjs.com/package/eslint-plugin-react-hooks"><code>eslint-plugin-react-hooks</code></a>، فثبّتها منذ اليوم الأول.</p>
<ul>
<li><strong>استدع الخطافات في المستوى الأعلى فقط.</strong> لا تستدعها أبدًا داخل الحلقات أو الشروط أو الدوال المتداخلة. يتعرّف React على كل استدعاء خطاف من خلال <em>موضعه</em> في ترتيب الاستدعاءات، لذا يجب أن يبقى هذا الترتيب ثابتًا عبر عمليات العرض.</li>
<li><strong>استدع الخطافات من دوال React فقط.</strong> أي المكوّنات (<code>function MyComponent()</code>) أو الخطافات الأخرى (<code>function useMyThing()</code>). لا يمكن لدالة مساعدة عادية أن تستدعي <code>useState</code>.</li>
</ul>
<p>ينتج عن القاعدة 2 عرفٌ استخدام: يجب أن تبدأ أي دالة تستدعي الخطافات بـ<code>use</code>. ويستخدم المدقّق (linter) هذه البادئة ليعرف القواعد التي تنطبق.</p>
<pre><code class="language-javascript"><span class="hljs-comment">// Allowed: hook calling a hook</span>
<span class="hljs-keyword">function</span> <span class="hljs-title function_">useDarkMode</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> [isDark, setIsDark] = <span class="hljs-title function_">useState</span>(<span class="hljs-literal">false</span>);
<span class="hljs-comment">// ...</span>
}
<span class="hljs-comment">// NOT allowed: condition wraps the hook</span>
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Avatar</span>(<span class="hljs-params">{ user }</span>) {
<span class="hljs-keyword">if</span> (user) {
<span class="hljs-keyword">const</span> [hovered, setHovered] = <span class="hljs-title function_">useState</span>(<span class="hljs-literal">false</span>); <span class="hljs-comment">// breaks rule 1</span>
}
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

## الخطافات المدمجة، مصنّفة

يوجد من الخطافات المدمجة عدد أكبر مما يتذكره معظم الناس. وييسّر تصنيفها حسب الغرض استخدامها:

| الغرض | الخطافات |
| --- | --- |
| **الحالة** | \`</span>useState<span class="hljs-string">\` و\`</span>useReducer<span class="hljs-string">\` |
| **الآثار ودورة الحياة** | \`</span>useEffect<span class="hljs-string">\` و\`</span>useLayoutEffect<span class="hljs-string">\` و\`</span>useInsertionEffect<span class="hljs-string">\` |
| **السياق** | \`</span>useContext<span class="hljs-string">\` و\`</span>use<span class="hljs-string">\` (React 19) |
| **المراجع وDOM** | \`</span>useRef<span class="hljs-string">\` و\`</span>useImperativeHandle<span class="hljs-string">\` |
| **الأداء** | \`</span>useMemo<span class="hljs-string">\` و\`</span>useCallback<span class="hljs-string">\` و\`</span>useTransition<span class="hljs-string">\` و\`</span>useDeferredValue<span class="hljs-string">\` |
| **المخازن الخارجية** | \`</span>useSyncExternalStore<span class="hljs-string">\` و\`</span>useDebugValue<span class="hljs-string">\` |
| **النماذج والإجراءات (React 19)** | \`</span>useActionState<span class="hljs-string">\` و\`</span>useFormStatus<span class="hljs-string">\` و\`</span>useOptimistic<span class="hljs-string">\` |
| **المعرّفات** | \`</span>useId<span class="hljs-string">\` |

ربما تستخدم أربعة منها فقط في يوم عمل معيّن، وهي \`</span>useState<span class="hljs-string">\` و\`</span>useEffect<span class="hljs-string">\` و\`</span>useRef<span class="hljs-string">\` وواحد من خطافات النماذج في React 19. أما البقية فموجودة لحل مشكلات محددة؛ فاستخدمها عند مواجهة تلك المشكلات.

## الحالة من دون أصناف

إضافة الحالة إلى مكوّن دالي سطران: ثنائي مُفكك بالقيمة الأولية.

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-keyword">import</span> { useState } <span class="hljs-keyword">from</span> <span class="hljs-string">&quot;react&quot;</span>;
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Counter</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> [count, setCount] = <span class="hljs-title function_">useState</span>(<span class="hljs-number">0</span>);
<span class="hljs-keyword">return</span> (
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">onClick</span>=<span class="hljs-string">{()</span> =&gt;</span> setCount((c) =&gt; c + 1)}&gt;
Clicked {count} times
<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
);
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

هناك تفصيلان يستحقان الذكر:

- **مرّر دالة تحديث عندما تعتمد الحالة الجديدة على القديمة.** \`</span><span class="hljs-title function_">setCount</span>(<span class="hljs-function">(<span class="hljs-params">c</span>) =&gt;</span> c + <span class="hljs-number">1</span>)<span class="hljs-string">\` آمن مع التجميع التلقائي في React؛ أما \`</span><span class="hljs-title function_">setCount</span>(count + <span class="hljs-number">1</span>)<span class="hljs-string">\` فليست آمنة.
- **يمكن حساب القيم الأولية بشيء من الكسل.** مرّر دالة، مثل \`</span><span class="hljs-title function_">useState</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">expensiveDefault</span>())<span class="hljs-string">\`، عندما تكون عملية حساب القيمة الأولية نفسها مكلفة. لا يستدعيها React إلا عند العرض الأول.

للحالة التي تحتوي على قيم فرعية متعددة تُحدَّث معًا، فضّل \`</span>useReducer<span class="hljs-string">\`. يجمع المُقلِّص (reducer) جميع الانتقالات في مكان واحد ويجعل اختبارها مباشرًا:

\`</span><span class="hljs-string">\`\`</span>javascript
type <span class="hljs-title class_">State</span> = { <span class="hljs-attr">status</span>: <span class="hljs-string">&quot;idle&quot;</span> | <span class="hljs-string">&quot;loading&quot;</span> | <span class="hljs-string">&quot;ok&quot;</span> | <span class="hljs-string">&quot;error&quot;</span>; data?: <span class="hljs-title class_">Order</span>[]; error?: <span class="hljs-title class_">Error</span> };
type <span class="hljs-title class_">Action</span> =
| { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;fetch&quot;</span> }
| { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;success&quot;</span>; <span class="hljs-attr">data</span>: <span class="hljs-title class_">Order</span>[] }
| { <span class="hljs-attr">type</span>: <span class="hljs-string">&quot;failure&quot;</span>; <span class="hljs-attr">error</span>: <span class="hljs-title class_">Error</span> };
<span class="hljs-keyword">function</span> <span class="hljs-title function_">reducer</span>(<span class="hljs-params">state: State, action: Action</span>): <span class="hljs-title class_">State</span> {
<span class="hljs-keyword">switch</span> (action.<span class="hljs-property">type</span>) {
<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;fetch&quot;</span>:   <span class="hljs-keyword">return</span> { <span class="hljs-attr">status</span>: <span class="hljs-string">&quot;loading&quot;</span> };
<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;success&quot;</span>: <span class="hljs-keyword">return</span> { <span class="hljs-attr">status</span>: <span class="hljs-string">&quot;ok&quot;</span>, <span class="hljs-attr">data</span>: action.<span class="hljs-property">data</span> };
<span class="hljs-keyword">case</span> <span class="hljs-string">&quot;failure&quot;</span>: <span class="hljs-keyword">return</span> { <span class="hljs-attr">status</span>: <span class="hljs-string">&quot;error&quot;</span>, <span class="hljs-attr">error</span>: action.<span class="hljs-property">error</span> };
}
}
<span class="hljs-keyword">function</span> <span class="hljs-title function_">Orders</span>(<span class="hljs-params"></span>) {
<span class="hljs-keyword">const</span> [state, dispatch] = <span class="hljs-title function_">useReducer</span>(reducer, { <span class="hljs-attr">status</span>: <span class="hljs-string">&quot;idle&quot;</span> });
<span class="hljs-comment">// ...</span>
}<span class="hljs-string">\`\`</span><span class="hljs-string">\`

## الآثار، ولماذا لا ينبغي لأن تكون معظم «الآثار» آثارًا

يمثّل \`</span>useEffect<span class="hljs-string">\` مخرجًا للتعامل مع العالم *خارج* React: الاشتراكات، وواجهات المتصفح، وتسجيل الشبكة، وقياسات DOM اليدوية. وتؤكد وثائق React على هذا بصراحة:

&gt; إذا لم يكن هناك نظام خارجي، فلا ينبغي أن تحتاج إلى تأثير. إزالة الآثار غير الضرورية تجعل شيفرتك أسهل في القراءة، وأسرع في التنفيذ، وأقل عرضة للأخطاء. — [react.dev — *ربما لا تحتاج إلى Effect*](https://react.dev/learn/you-might-not-need-an-effect)

فيما يلي بعض أكثر إساءات الاستخدام شيوعًا، مع طرائق لإصلاحها:

**1. حساب حالة مشتقة في Effect.**

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// Anti-pattern</span>
<span class="hljs-keyword">const</span> [fullName, setFullName] = <span class="hljs-title function_">useState</span>(<span class="hljs-string">&quot;&quot;</span>);
<span class="hljs-title function_">useEffect</span>(<span class="hljs-function">() =&gt;</span> {
<span class="hljs-title function_">setFullName</span>(<span class="hljs-string">\`<span class="hljs-subst">\${first}</span> <span class="hljs-subst">\${last}</span>\`</span>);
}, [first, last]);
<span class="hljs-comment">// Fix: just compute it</span>
<span class="hljs-keyword">const</span> fullName = <span class="hljs-string">\`<span class="hljs-subst">\${first}</span> <span class="hljs-subst">\${last}</span>\`</span>;<span class="hljs-string">\`\`</span><span class="hljs-string">\`

**2. إعادة تعيين الحالة عند تغيّر خاصية.**

\`</span><span class="hljs-string">\`\`</span>javascript
<span class="hljs-comment">// Anti-pattern: extra render after every prop change</span>
<span class="hljs-title function_">useEffect</span>(<span class="hljs-function">() =&gt;</span> {
<span class="hljs-title function_">setSelection</span>(<span class="hljs-literal">null</span>);
}, [list]);
<span class="hljs-comment">// Fix: use a \`key\` to remount the subtree, or store derived state with the prop value\`\`\`</span>

**<span class="hljs-number">3.</span> معالجة أحداث المستخدم.**

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
// Anti-pattern: an effect that &quot;watches&quot; a form submission
useEffect(() =&gt; {
if (justSubmitted) postOrder(values);
}, [justSubmitted]);
// Fix: do the work in the event handler itself
const onSubmit = (e) =&gt; {
e.preventDefault();
postOrder(values);
};\`</span><span class="hljs-string">\`\`</span>

عندما *تحتاج فعلًا* إلى تأثير، يكون شكله شبه مطابق دائمًا: اشترك في جسم الدالة، ثم أعد دالة تنظيف.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
useEffect(() =&gt; {
const id = setInterval(tick, 1000);
return () =&gt; clearInterval(id);
}, []);\`</span><span class="hljs-string">\`\`</span>

مصفوفة الاعتماديات ليست زينة اختيارية. كل ما تقرأه داخل التأثير ويأتي من الخصائص أو الحالة أو السياق يجب أن يظهر فيها، وإلا حصلت على إغلاق قديم (stale closures). وسيخبرك المدقّق بما ينقص منها.

## الخطافات المخصصة: حيث يستحق النمط مكانه

الغرض من الخطافات ليس <span class="hljs-string">\`useState\`</span>؛ بل القدرة على استخراج أي منطق ذي حالة إلى دالة وإعادة استخدامه. الخطاف المخصص مجرد دالة يبدأ اسمها بـ<span class="hljs-string">\`use\`</span> ويُسمح له باستدعاء خطافات أخرى.

مثالان يستحقان مكانهما في كل قاعدة شيفرة تقريبًا.

### <span class="hljs-string">\`useLocalStorage\`</span>

انسخ جزءًا من الحالة إلى <span class="hljs-string">\`localStorage\`</span> بحيث يبقى بعد إعادة تحميل الصفحة.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
import { useEffect, useState } from &quot;react&quot;;
export function useLocalStorage&lt;T&gt;(key: string, initial: T) {
const [value, setValue] = useState&lt;T&gt;(() =&gt; {
if (typeof window === &quot;undefined&quot;) return initial; // SSR-safe
const stored = window.localStorage.getItem(key);
return stored !== null ? (JSON.parse(stored) as T) : initial;
});
useEffect(() =&gt; {
window.localStorage.setItem(key, JSON.stringify(value));
}, [key, value]);
return [value, setValue] as const;
}\`</span><span class="hljs-string">\`\`</span>

يقرأ استخدامُه تمامًا مثل <span class="hljs-string">\`useState\`</span>:

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
function ThemeToggle() {
const [theme, setTheme] = useLocalStorage&lt;&quot;light&quot; | &quot;dark&quot;&gt;(&quot;theme&quot;, &quot;light&quot;);
return (
&lt;button onClick={() =&gt; setTheme(theme === &quot;light&quot; ? &quot;dark&quot; : &quot;light&quot;)}&gt;
Switch to {theme === &quot;light&quot; ? &quot;dark&quot; : &quot;light&quot;} mode
&lt;/button&gt;
);
}\`</span><span class="hljs-string">\`\`</span>

&gt; **هل ستنشر هذا؟** اشترك في حدث <span class="hljs-string">\`&quot;storage&quot;\`</span> الخاص بـ<span class="hljs-string">\`window\`</span> لمزامنة عدة تبويبات مفتوحة، وفكّر في استخدام [<span class="hljs-string">\`useSyncExternalStore\`</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//react.dev/reference/react/useSyncExternalStore) بدلًا من الثنائي اليدوي \`useState\` + \`useEffect\`. صُمّم هذا الخطاف تحديدًا للحالات التي «تعكس فيها هذا الشيء الخارجي في React».</span>

### <span class="hljs-string">\`useMediaQuery\`</span>

اعرض فروعًا مبنية على استعلام وسائط <span class="hljs-variable constant_">CSS</span>. وهو مفيد للتكيّف مع تفضيلات المستخدم مثل <span class="hljs-string">\`prefers-reduced-motion\`</span> أو <span class="hljs-string">\`prefers-color-scheme\`</span>.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
import { useEffect, useState } from &quot;react&quot;;
export function useMediaQuery(query: string) {
const [matches, setMatches] = useState(() =&gt;
typeof window === &quot;undefined&quot; ? false : window.matchMedia(query).matches,
);
useEffect(() =&gt; {
const mql = window.matchMedia(query);
const onChange = (e: MediaQueryListEvent) =&gt; setMatches(e.matches);
mql.addEventListener(&quot;change&quot;, onChange);
return () =&gt; mql.removeEventListener(&quot;change&quot;, onChange);
}, [query]);
return matches;
}
// Usage
function MotionAwareIntro() {
const reduceMotion = useMediaQuery(&quot;(prefers-reduced-motion: reduce)&quot;);
return reduceMotion ? &lt;StaticHero /&gt; : &lt;AnimatedHero /&gt;;
}\`</span><span class="hljs-string">\`\`</span>

هناك خطافات أخرى يسعدك أن تكون في متناول اليد: <span class="hljs-string">\`useDebounce\`</span> و<span class="hljs-string">\`useOnlineStatus\`</span> و<span class="hljs-string">\`useClipboard\`</span> و<span class="hljs-string">\`usePrevious\`</span> و<span class="hljs-string">\`useIntersectionObserver\`</span>. بدلًا من كتابتها جميعًا بنفسك، تصفّح مجموعة مختارة:

- [<span class="hljs-string">\`usehooks-ts\`</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//usehooks-ts.com/) — يقدّم TypeScript أولًا ومختبرًا جيدًا</span>
- [<span class="hljs-string">\`react-use\`</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//github.com/streamich/react-use) — مكتبة كبيرة تضم أدوات متنوعة</span>
- [<span class="hljs-string">\`usehooks.com\`</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//usehooks.com/) — وصفات جاهزة للنسخ واللصق</span>

## <span class="hljs-title class_">React</span> <span class="hljs-number">19</span>: خطافات للعمل غير المتزامن والنماذج والإجراءات

تقدّم <span class="hljs-title class_">React</span> <span class="hljs-number">19</span> (المستقرة منذ ديسمبر <span class="hljs-number">2024</span>) عدة خطافات تغيّر طريقة تعاملك مع العمل غير المتزامن والنماذج. صُمّمت للعمل مع **<span class="hljs-title class_">Actions</span>**، أي الدوال غير المتزامنة التي تمرّرها مباشرةً إلى <span class="hljs-string">\`\`</span> أو تستدعيها من انتقال (transition).

### <span class="hljs-string">\`use()\`</span> — قراءة الوعود والسياق بشكل شرطي

<span class="hljs-string">\`use\`</span> دالة خاصة (لا تخضع لقاعدة «عدم استدعاء الخطافات بشروط» عند فك تغليف وعد) تعلّق التنفيذ حتى يُحلّ الوعد، ثم تعيد قيمته. ويمكنها أيضًا قراءة السياق، لتحل محلّ استدعاءات كثيرة لـ<span class="hljs-string">\`useContext\`</span>.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
import { use, Suspense } from &quot;react&quot;;
function Comments({ commentsPromise }: { commentsPromise: Promise&lt;Comment[]&gt; }) {
// Suspends here until the promise settles
const comments = use(commentsPromise);
return &lt;ul&gt;{comments.map((c) =&gt; &lt;li key={c.id}&gt;{c.text}&lt;/li&gt;)}&lt;/ul&gt;;
}
export default function Post({ id }: { id: string }) {
const commentsPromise = fetchComments(id); // started during render
return (
&lt;Suspense fallback={&lt;p&gt;Loading…&lt;/p&gt;}&gt;
&lt;Comments commentsPromise={commentsPromise} /&gt;
&lt;/Suspense&gt;
);
}\`</span><span class="hljs-string">\`\`</span>

داخل المكوّنات الخادمية (server components)، يتيح لك <span class="hljs-string">\`use\`</span> إدخال بيانات غير متزامنة من دون رفعها إلى رحلة ذهاب وإياب منفصلة عبر <span class="hljs-string">\`useEffect\`</span>.

### <span class="hljs-string">\`useActionState\`</span> — إدارة حالة إرسال النموذج

يحل <span class="hljs-string">\`useActionState\`</span> قدرًا كبيرًا من شيفرة <span class="hljs-string">\`useState\`</span> المتكررة في النماذج. اقرنه بإجراء غير متزامن ليعيد أحدث نتيجة، وإجراء ملفوفًا، وعلم انتظار.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
import { useActionState } from &quot;react&quot;;
async function subscribeAction(_prev: State, formData: FormData) {
const email = formData.get(&quot;email&quot;) as string;
try {
await subscribe(email);
return { ok: true } as const;
} catch (err) {
return { ok: false, error: (err as Error).message } as const;
}
}
function NewsletterForm() {
const [state, formAction, isPending] = useActionState(subscribeAction, { ok: false });
return (
&lt;form action={formAction}&gt;
&lt;input name=&quot;email&quot; type=&quot;email&quot; required /&gt;
&lt;button type=&quot;submit&quot; disabled={isPending}&gt;
{isPending ? &quot;Subscribing…&quot; : &quot;Subscribe&quot;}
&lt;/button&gt;
{state.ok &amp;&amp; &lt;p&gt;You&#x27;re in.&lt;/p&gt;}
{!state.ok &amp;&amp; &quot;error&quot; in state &amp;&amp; &lt;p&gt;{state.error}&lt;/p&gt;}
&lt;/form&gt;
);
}\`</span><span class="hljs-string">\`\`</span>

### <span class="hljs-string">\`useFormStatus\`</span> — قراءة حالة إرسال النموذج الأصل

مفيد داخل زر أو حقل إدخال يحتاج إلى معرفة ما إذا كان النموذج الحيط يُرسل حاليًا، من دون الحاجة إلى تمرير الخصائص إلى أسفل الشجرة.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
import { useFormStatus } from &quot;react-dom&quot;;
function SubmitButton({ children }: { children: React.ReactNode }) {
const { pending } = useFormStatus();
return (
&lt;button type=&quot;submit&quot; disabled={pending} aria-busy={pending}&gt;
{children}
&lt;/button&gt;
);
}\`</span><span class="hljs-string">\`\`</span>

### <span class="hljs-string">\`useOptimistic\`</span> — تحديث متفائل (optimistic update) وواجهة فورية قبل تأكيد الخادم

اعرض النتيجة فورًا، ثم طابقها عندما يصل الاستجابة الحقيقي.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
import { useOptimistic, useTransition } from &quot;react&quot;;
function LikeButton({ post }: { post: Post }) {
const [optimisticLikes, addOptimistic] = useOptimistic(
post.likes,
(current, delta: number) =&gt; current + delta,
);
const [, startTransition] = useTransition();
return (
&lt;button
onClick={() =&gt;
startTransition(async () =&gt; {
addOptimistic(1);
await like(post.id);
})
}
&gt;
{optimisticLikes} likes
&lt;/button&gt;
);
}\`</span><span class="hljs-string">\`\`</span>

## مصرّف <span class="hljs-title class_">React</span> ونهاية التخزين المؤقت (memoization) اليدوي

طوال سنوات، كانت <span class="hljs-string">\`useMemo\`</span> و<span class="hljs-string">\`useCallback\`</span> و<span class="hljs-string">\`React.memo\`</span> الأدوات القياسية لإبقاء عمليات العرض رخيصة. وهي كذلك مصدر دائم للأخطاء (الإغلاق القديم، والاعتماديات المفقودة) والفوضى (تغليف كل دالة استدعاء بـ<span class="hljs-string">\`useCallback\`</span> احتياطًا).

يحلل [مصرّف <span class="hljs-title class_">React</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//react.dev/learn/react-compiler)، الذي أُطلق مع React 19، مكوّناتك تحليلًا ساكنًا ويدخل التخزين المؤقت المكافئ تلقائيًا. وتوضح الوثائق الرسمية ذلك بصراحة: المصرّف *«يتولى التخزين المؤقت نيابةً عنك، مما يلغي الحاجة إلى \`useMemo\` و\`useCallback\` و\`React.memo\` يدويًا»* في معظم الحالات.</span>

**الآثار العملية:**

- **في المشاريع الجديدة مع تفعيل المصرّف،** تخلَّ من التخزين المؤقت اليدوي ما لم يثبت تحليل الأداء أنك تحتاج إليه.
- **في المشاريع القائمة،** اترك التخزين المؤقت القائم في مكانه؛ فقد صُمّم المصرّف للعمل معه.
- **اكتب شيفرة مألوفة.** يكون المصرّف أكثر فاعلية عندما تكون المكوّنات خالصة، وتوضع الآثار الجانبية في دوال التأثير، ولا تعدّل الخصائص أو الحالة.

## إعادة هيكلة عملية: من الأصناف إلى الخطافات

لجعل المقارنة ملموسة، إليك مكوّنًا صنفيًا صغيرًا يتتبع موضع تمرير المستخدم ويحفظه في تخزين الجلسة عند فك التركيب.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
class ScrollTracker extends React.Component&lt;{ pageId: string }, { y: number }&gt; {
state = { y: 0 };
onScroll = () =&gt; this.setState({ y: window.scrollY });
componentDidMount() {
window.addEventListener(&quot;scroll&quot;, this.onScroll, { passive: true });
}
componentWillUnmount() {
window.removeEventListener(&quot;scroll&quot;, this.onScroll);
sessionStorage.setItem(\`</span><span class="hljs-attr">scroll</span>:\${<span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">pageId</span>}<span class="hljs-string">\`, String(this.state.y));
}
render() {
return &lt;ScrollIndicator y={this.state.y} /&gt;;
}
}\`</span><span class="hljs-string">\`\`</span>

وعند تحويله إلى مكوّن دالي مع خطاف مخصص، يُمنح *السلوك* اسمًا (<span class="hljs-string">\`useScrollPosition\`</span>) ويصبح قابلًا لإعادة الاستخدام على نحو بديهي.

<span class="hljs-string">\`\`</span><span class="hljs-string">\`javascript
function useScrollPosition() {
const [y, setY] = useState(0);
useEffect(() =&gt; {
const onScroll = () =&gt; setY(window.scrollY);
window.addEventListener(&quot;scroll&quot;, onScroll, { passive: true });
return () =&gt; window.removeEventListener(&quot;scroll&quot;, onScroll);
}, []);
return y;
}
function ScrollTracker({ pageId }: { pageId: string }) {
const y = useScrollPosition();
useEffect(() =&gt; {
return () =&gt; sessionStorage.setItem(\`</span><span class="hljs-attr">scroll</span>:\${pageId}<span class="hljs-string">\`, String(y));
}, [pageId, y]);
return &lt;ScrollIndicator y={y} /&gt;;
}\`</span><span class="hljs-string">\`\`</span>

نسخة الخطاف أقصر، ولا تحتوي على <span class="hljs-string">\`this\`</span>، ولا ربط لطرق، ولا طريقة دورة حياة عليك تذكرها، وأصبح منطق تتبّع التمرير وحدة يمكنك إدراجها في أي مكوّن.

## المفاضلات والمخاطر

الخطافات ليست بلا تكلفة. كانت الأنماط التي حلّت محلها (<span class="hljs-title class_">HOCs</span>، وخصائص العرض، والأصناف) ذات فوائد حقيقية في ظروف معينة، وللخطافات أساليب فشل خاصة بها تستحق المعرفة.

- **الإغلاق القديم.** يلتقط كل عرض لقطة خاصة به من الحالة والخصائص. ويظل <span class="hljs-string">\`setInterval\`</span> الذي أُنشئ في تأثير بلا اعتماديات يرى قيم *العرض الأول* فقط. الحل المعتاد هو <span class="hljs-string">\`ref\`</span> أو مصفوفة اعتماديات صحيحة.
- **الإفراط في استخدام التأثيرات.** هذا هو الخطأ الأكثر شيوعًا في الخطافات. إذا كنت تستخدم <span class="hljs-string">\`useEffect\`</span> لاستخراج حالة من الخصائص، أو للتفاعل مع نقرة، أو لمزامنة قطعتين من الحالة المحلية، فعلى الأرجح أنك لا تحتاج إلى تأثير.
- **قواعد الترتيب المخفية.** تبدو عبارة «استدع الخطافات في المستوى الأعلى فقط» بديهية، حتى تحاول العودة المبكرة قبل خطاف أو استدعاء واحد داخل <span class="hljs-string">\`try/catch\`</span>. المدقّق صديقك؛ فثق به.
- **سهولة الاختبار.** يجب استدعاء الخطافات داخل مكوّن. اختبرها عبر مكوّن أو عبر أداة <span class="hljs-string">\`renderHook\`</span> في [<span class="hljs-string">\`@testing-library/react\`</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//testing-library.com/docs/react-testing-library/intro/)، ولا تحاول استدعاءها مباشرةً.</span>

## ما ينبغي تذكّره

- تتيح لك الخطافات استخراج أي منطق ذي حالة إلى دالة عادية يمكن للمكوّنات أو الخطافات الأخرى أن تركّبها.
- قاعدتان: المستوى الأعلى فقط، ودوال <span class="hljs-title class_">React</span> فقط. أداة التدقيق ستجعلك ملتزمًا بهما.
- <span class="hljs-string">\`useEffect\`</span> مخصص للتعامل مع العالم الخارجي، لا لاستخراج الحالة من الخصائص أو التفاعل مع أحداث المستخدم.
- تضيف <span class="hljs-title class_">React</span> <span class="hljs-number">19</span> خطافات من الدرجة الأولى للعمل غير المتزامن (<span class="hljs-string">\`use\`</span>)، والنماذج (<span class="hljs-string">\`useActionState\`</span> و<span class="hljs-string">\`useFormStatus\`</span>)، وواجهة المستخدم المتفائلة (<span class="hljs-string">\`useOptimistic\`</span>).
- يلغي مصرّف <span class="hljs-title class_">React</span> معظم الحاجة إلى <span class="hljs-string">\`useMemo\`</span> و<span class="hljs-string">\`useCallback\`</span> يدويًا؛ اكتب مكوّنات نظيفة ودع المحسّن يتولى الباقي.
- عندما يبدأ المكوّن في الشعور بالتشابك، ابحث عن الأفعال المخفية داخله (<span class="hljs-string">\`useScrollPosition\`</span> و<span class="hljs-string">\`useDebouncedSearch\`</span> و<span class="hljs-string">\`useFeatureFlag\`</span>) وارفعها إلى خطافات.

## المراجع

- [مرجع الخطافات — react.<span class="hljs-property">dev</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//react.dev/reference/react/hooks)</span>
- [قواعد الخطافات](<span class="hljs-attr">https</span>:<span class="hljs-comment">//react.dev/reference/rules/rules-of-hooks)</span>
- [ربما لا تحتاج إلى <span class="hljs-title class_">Effect</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//react.dev/learn/you-might-not-need-an-effect)</span>
- [ملاحظات إصدار <span class="hljs-title class_">React</span> <span class="hljs-number">19</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//react.dev/blog/2024/12/05/react-19)</span>
- [مصرّف <span class="hljs-title class_">React</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//react.dev/learn/react-compiler)</span>
- [<span class="hljs-string">\`usehooks-ts\`</span>](<span class="hljs-attr">https</span>:<span class="hljs-comment">//usehooks-ts.com/) — مكتبة خطافات تضع TypeScript أولًا</span>
</code></pre>
`,c={book:s,chapter:n,chapterTitle:a,slug:t,title:e,headings:l,html:p};export{s as book,n as chapter,a as chapterTitle,c as default,l as headings,p as html,t as slug,e as title};
