const e="backend-first-principles",i="openapi",p="عقد يفتح للجميع: توصيف الواجهة بين العملاء والخوادم",n="contract-in-ci",s="العقد كفحص في خط البناء",t=[{depth:2,id:"six-stages-from-a-single-file-ست-مراحل-من-ملف-واحد",text:"Six stages from a single file (ست مراحل من ملف واحد)"},{depth:2,id:"why-this-works-as-a-check-in-the-pipeline-لماذا-يصلح-هذا-كفحص-في-خط-البناء",text:"Why this works as a check in the pipeline (لماذا يصلح هذا كفحص في خط البناء)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],a=`<h2 id="six-stages-from-a-single-file-ست-مراحل-من-ملف-واحد"><bdi>Six stages from a single file </bdi>(ست مراحل من ملف واحد)</h2>
<p>حين يكون الملف هو المصدر، تتفرّع عنه ست مراحل، وكلها تقرأ الملف نفسه: lint ثم mock ثم client ثم server ثم docs ثم test. وهذه هي صورة خط النشر في الـ design-first.</p>
<p>الأولى: linter للمواصفة، كما لديك linter للشيفرة. يقرأ الملف ويرفض الخطأ الشكلي: عملية بلا <code>operationId</code>، أو response بلا schema، أو <code>info</code> بلا بيانات تواصل. والأداة الشائعة هنا spectral وفيها قواعد المواصفة مدمجة، فتشغّلها فتعطيك الأخطاء، تصلحها فتمرّ.</p>
<p>الثانية: mock server يقرأ الملف ويولّد خادمًا وهميًا يردّ بالأمثلة المكتوبة في الملف، قبل أن يوجد تنفيذ حقيقي. فيبني فريق الواجهة على الوهمي بينما يكتب فريق الخلفية الـ handlers. وأداتها prism.</p>
<p>الثالثة: توليد عميل. تولّد openapi-typescript أنواع TypeScript من الملف، وopenapi-fetch ينفّذ النداءات، فيصير كل مسار وكل حقل معروفًا للمصرّف، والخطأ الإملائي في اسم حقل خطأ تصريف.</p>
<p>الرابعة: توليد واجهة الخادم. oapi-codegen يحوّل الملف إلى واجهات Go، وعلى الـ handler أن يحقّقها، فإذا تغيّر الملف ولم يتغيّر الـ handler فشل البناء.</p>
<pre><code class="language-bash">npx spectral lint openapi.yaml
npx prism mock openapi.yaml -p 4010
npx openapi-typescript openapi.yaml -o src/api-types.ts
oapi-codegen -generate types,server -package api openapi.yaml &gt; api/server.gen.go
npx @scalar/cli serve openapi.yaml
</code></pre>
<p>الخامسة: الوثيقة. الملف نفسه يُرسم بواجهة swagger أو redoc أو scalar، وكلها تقرأ الملف ولا تعرف شيئًا آخر.</p>
<p>السادسة: اختبار العقد. أداة مثل schemathesis تقرأ الـ schemas وتولّد طلبات صحيحة وخاطئة، ترسلها إلى الخادم الحقيقي، ثم تفحص كل ردّ مقابل العقد. فإن خالف التنفيذ الملف، أشارت إلى الموضع.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/openapi--contract-in-ci--pipeline.jpg" alt="لقطة من الفيديو تظهر خط المراحل الست: lint ثم mock ثم client ثم server ثم docs ثم test، وتحتها ملف openapi.yaml واحد يغذّيها كلها"></p>
<h2 id="why-this-works-as-a-check-in-the-pipeline-لماذا-يصلح-هذا-كفحص-في-خط-البناء"><bdi>Why this works as a check in the pipeline </bdi>(لماذا يصلح هذا كفحص في خط البناء)</h2>
<p>لأن كل مرحلة تفشل بصوت عالٍ. الملف المخالف للمواصفة يسقط في الـ lint، والـ handler المخالف يسقط في التصريف، والتنفيذ المخالف يسقط في اختبار العقد. فلا يصل إلى الإنتاج تغيير لم يوافق عليه العقد.</p>
<p>ولهذا تنشر المنصّات الكبيرة ملفها: ملف GitHub نحو ثلاث مئة وأربعة وأربعين ألف سطر، وملف Stripe نحو مئة وواحد وسبعين ألفًا، ليقرأه أي عميل يريد التكامل معها. ولهذا أيضًا صار الملف هو ما يُعطى للوكيل الذكي ليعرف كيف ينادي أداتك.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=CwKsU84jIWs&amp;t=2300s">الفيديو على يوتيوب</a></li>
<li><a href="https://spec.openapis.org/oas/latest.html">مواصفة OpenAPI</a></li>
</ul>
`,c={book:e,chapter:i,chapterTitle:p,slug:n,title:s,headings:t,html:a};export{e as book,i as chapter,p as chapterTitle,c as default,t as headings,a as html,n as slug,s as title};
