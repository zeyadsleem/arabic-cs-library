const e="go-production",i="go",o="برمجة Go الاحترافية من الصفر",t="spec-type-system",n="النظام النوعي والأجناس",c=[{depth:2,id:"النوع-في-المواصفة",text:"النوع في المواصفة"},{depth:2,id:"الأنواع-البدائية",text:"الأنواع البدائية"},{depth:2,id:"الأنواع-المركبة",text:"الأنواع المركّبة"},{depth:2,id:"الواجهات-وأطقم-الأنواع",text:"الواجهات وأطقم الأنواع"},{depth:2,id:"لماذا-هذا-كله-مهم",text:"لماذا هذا كله مهم"},{depth:2,id:"المراجع",text:"المراجع"}],d=`<h2 id="النوع-في-المواصفة">النوع في المواصفة</h2>
<p>النوع يحدّد مجموعة القيم مع العمليات والطرائق المسموحة عليها. ولهذا حين تعرّف نوعًا وتُسند إليه طرائق، فأنت تُنشئ سلوكًا له اسم. والمواصفة تعدّد الأنواع الأساسية، وكل واحد منها له قواعده.</p>
<h2 id="الأنواع-البدائية">الأنواع البدائية</h2>
<p><strong>البوليان</strong> قيمتان فقط: <code>true</code> و<code>false</code>. <strong>الأعداد</strong> تنقسم إلى مؤشَّرة وغير مؤشَّرة (<code>uint8</code>..<code>uint64</code>) بأحجام 8 و16 و32 و64 بت، وإلى عشرية (<code>float32</code>, <code>float64</code>) وعقدية (<code>complex64</code>, <code>complex128</code>). و<code>byte</code> اسم مستعار لـ <code>uint8</code>، و<code>rune</code> اسم مستعار لـ <code>int32</code>.</p>
<p>و<code>int</code> و<code>uint</code> بلا حجم مكتوب: يأخذان حجم المعمارية، 32 على نظام 32 و64 على نظام 64. والنقطة الدقيقة التي تنصّ عليها المواصفة: <code>int32</code> و<code>int</code> <strong>نوعان مختلفان</strong> ولو كانا بالحجم نفسه على جهازك، ولا يمكن إسناد أحدهما إلى الآخر دون تحويل صريح. هذا هو أمان الأنواع في Go: لا تحويلات خفية.</p>
<p><strong>النص</strong> سلسلة بايتات، وطوله بعدد البايتات لا بعدد الحروف، ويُقرأ بـ <code>len</code>. وهو غير قابل للتعديل (immutable): ما يبدو تعديلًا هو إنشاء نص جديد وإسناده.</p>
<h2 id="الأنواع-المركبة">الأنواع المركّبة</h2>
<p><strong>المصفوفة</strong> تجمع عناصر من نوع واحد، وحجمها جزء من نوعها. <strong>القطاع</strong> ديناميكي، وله مصفوفة خلفية، ويُعرَّف بثلاثة: مؤشر إلى أول عنصر، وطول، وسعة. و<code>make</code> تُنشئه بالطول والسعة. <strong>البنية</strong> تجمع أنواعًا مختلفة، وأسماء حقولها فريدة داخلها. <strong>المؤشر</strong> يحمل عنوان قيمة. <strong>الدالة</strong> تجمع جملًا في وحدة تنفيذ، وقد تكون متغيّرة الوسائط (variadic)، وقد تعيد أكثر من قيمة.</p>
<h2 id="الواجهات-وأطقم-الأنواع">الواجهات وأطقم الأنواع</h2>
<p>الواجهة تحدّد طقم أنواع: مجموعة الأنواع التي تملك طرائقها. وأنواعها في المواصفة:</p>
<ul>
<li><strong>واجهة أساسية</strong>: قائمة طرائق، مثل <code>Read</code>, <code>Write</code>, <code>Close</code>.</li>
<li><strong>الواجهة الفارغة</strong>: بلا طرائق، ويُحقّقها كل نوع.</li>
<li><strong>الواجهات المضمَّنة</strong>: واجهة تُدرج واجهة أخرى، فتصير طرائق المُدرَجة جزءًا منها. وإن تشاركت واجهتان طريقة بالاسم، يجب أن يتطابق توقيعها، وإلا رفض المترجم الإدراج.</li>
<li><strong>الواجهات العامة (general interfaces)</strong>: مجموعات أنواع مكتوبة صراحةً، مثل <code>interface{ int | string }</code> أو <code>interface{ ~int }</code>، وتُستخدم قيودًا في الأجناس فقط، لا أنواعًا لمتغيّرات.</li>
</ul>
<p>و<code>~int</code> تعني «كل نوع نوعه الأساسي <code>int</code>»، ومنها الأنواع المعرَّفة مثل <code>type NotificationChannel int</code>. وهذا هو الفرق بين <code>int</code> وحده، الذي لا يقبل إلا <code>int</code> نفسها، وبين <code>~int</code> الذي يقبل الأنواع المشتقّة منه. أما واجهة مثل <code>interface{ int | string }</code> فلا يمكن أن تُحقّق أبدًا، لأنه لا يوجد نوع يكون عددًا ونصًّا معًا: طقم أنواعها فارغ.</p>
<h2 id="لماذا-هذا-كله-مهم">لماذا هذا كله مهم</h2>
<p>لأن أخطاء Go الشائعة أخطاء أنواع. <code>int</code> و<code>int64</code> لا يتعايشان في عملية واحدة، و<code>NotificationChannel</code> ليست <code>int</code>، وقطاع من نوع ليس قطاعًا من نوع آخر. المترجم يرفض كل ذلك، والعلاج تحويل صريح أو تصميم أفضل. من يفهم هذا يقرأ رسائل المترجم بسرعة، ومن لا يفهمه يرى في كل رسالة خطأ لغزًا.</p>
<p><img src="/arabic-cs-library/images/go-production/spec-type-system.webp" alt="لقطة من الفيديو: النظام النوعي والأجناس"></p>
<h2 id="المراجع">المراجع</h2>
<ul>
<li>الفيديو: <a href="https://www.youtube.com/watch?v=DlRXQNOK4m8&amp;t=871s">The GO programming language specification</a> — قسمَا «Declarations and types» و«Advanced type system»</li>
<li><a href="https://go.dev/ref/spec#Types">المواصفة: Types</a> و<a href="https://go.dev/ref/spec#Interface_types">Interface types</a></li>
<li><a href="https://go.dev/ref/spec#General_interfaces">المواصفة: Type sets</a></li>
<li><a href="https://go.dev/doc/go1.18">Go 1.18 release notes</a> — إضافة الأجناس والواجهات العامة</li>
</ul>
`,s={book:e,chapter:"go",chapterTitle:o,slug:t,title:n,headings:c,html:d};export{e as book,i as chapter,o as chapterTitle,s as default,c as headings,d as html,t as slug,n as title};
