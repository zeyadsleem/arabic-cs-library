const t="kinney",s="storybook",n="بناء أنظمة التصميم في Storybook",o="index",e="بناء أنظمة التصميم في Storybook",i=[{depth:2,id:"prerequisites-المتطلبات-المسبقة",text:"Prerequisites (المتطلبات المسبقة)"},{depth:2,id:"libraries-and-tools-used-المكتبات-والأدوات-المستخدمة",text:"Libraries and tools used (المكتبات والأدوات المستخدمة)"}],r=`<p>المواد في هذه الدورة مُعدّة لتسير جنبًا إلى جنب مع دورة <a href="https://frontendmasters.com/courses/design-systems-v2/?utm_source=kinney&amp;utm_medium=social&amp;code=kinney">Design Systems with Storybook, v2</a> مع <a href="https://frontendmasters.com/?utm_source=kinney&amp;utm_medium=social&amp;code=kinney">Frontend Masters</a>.</p>
<p>حتى إن لم تكن تعمل في فريق أنظمة التصميم في شركتك، فمن المرجح أن تجد نفسك بعد مدة طويلة بما يكفي تعمل على <strong>design system (نظام التصميم)</strong> أو <strong>component library (مكتبة مكوّنات)</strong>. وامتلاك مجموعة موحّدة من المكوّنات يوفّر عليك إعادة اختراع العجلة في كل مرة تتناول فيها ميزة جديدة. والأهم من ذلك—على الأرجح—أنه يتيح لك إجراء تغييرات واسعة النطاق دون عناء تعديل كل عنصر يدويًا في مشروعك.</p>
<p>تقدّم هذه الورشة دليلًا شاملًا لبناء أنظمة التصميم باستخدام <a href="https://storybook.js.org/">Storybook</a>. وتغطي كل شيء من الإعداد الأساسي إلى الميزات المتقدّمة، وسيتعلّم الحاضرون <strong>atomic design (التصميم الذرّي)</strong> وإمكانية الوصول و<strong>visual regression testing (الاختبار المرئي للانحدار)</strong> و<strong>responsive design (التصميم المتجاوب)</strong> وتنفيذ <strong>dark mode (الوضع الداكن)</strong>. وتشدّد الورشة على التعلّم العملي التطبيقي للتعاون والتوثيق الفعّالين في الفريق.</p>
<blockquote>
<p><strong>مواد الدورة</strong></p>
<p>خلال وقتنا معًا، سنستخدم <a href="https://github.com/stevekinney/anthology">هذا المستودع</a>.</p>
<p>ويمكن العثور على تصميمات Figma التي ألهمت مكوّنات هذا المستودع <a href="https://www.figma.com/file/Qhb4PJucNK8bgvf4N65Jrm/Anthology?type=design&amp;node-id=0%3A1&amp;mode=design&amp;t=Dr1OUnsNFnelFSUN-1">هنا</a>.</p>
</blockquote>
<h2 id="prerequisites-المتطلبات-المسبقة"><bdi>Prerequisites </bdi>(المتطلبات المسبقة) <span class="content-anchor" id="prerequisites"></span></h2>
<p>ستحتاج إلى ما يلي لمتابعة هذه الدورة. وستسنح لك الفرصة للتهيئة بكل شيء على طول الطريق. لكن إن أردت بداية مبكرة، فهيّئ نفسك بالأدوات أدناه.</p>
<ul>
<li><a href="https://www.chromatic.com/">حساب Chromatic</a></li>
<li><strong>مُوصى به، لكنه ليس مطلوبًا</strong>: <a href="https://pnpm.io/installation">pnpm</a></li>
</ul>
<h2 id="libraries-and-tools-used-المكتبات-والأدوات-المستخدمة"><bdi>Libraries and tools used </bdi>(المكتبات والأدوات المستخدمة)</h2>
<p>إضافة إلى Storybook، سنستفيد أيضًا من بعض المكتبات الأخرى على طول الطريق. وستُضمَّن في أي من المستودعات المثالية حيث تُحتاج، لكني رأيت أنه سيكون مفيدًا إدراجها كلها في مكان واحد أيضًا</p>
<ul>
<li><a href="https://tailwindcss.com/">Tailwind CSS</a></li>
<li><a href="https://npm.im/clsx">clsx</a></li>
<li><a href="https://cva.style/docs">Class Variance Authority</a></li>
<li><a href="https://vite.dev/">Vite</a></li>
</ul>
`,a={book:t,chapter:s,chapterTitle:n,slug:o,title:e,headings:i,html:r};export{t as book,s as chapter,n as chapterTitle,a as default,i as headings,r as html,o as slug,e as title};
