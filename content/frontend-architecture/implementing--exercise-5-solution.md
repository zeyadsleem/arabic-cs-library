---
title: "Exercise 5: Solution (التمرين 5: الحل)"
lang: ar
---

<p>الدرس 32 من 38 · التنفيذ · 3 دقيقة و45 ثانية</p>

<div class="lecture-video"><iframe src="https://player.vimeo.com/video/1006844864?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" title="Exercise 5: Solution (التمرين 5: الحل) — الفيديو الأصلي" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>

<p>الفيديو الأصلي باللغة الإنجليزية. إذا تعذّر تشغيله هنا، <a href="https://frontendatscale.com/courses/frontend-architecture/implementing/exercise-5-solution/" target="_blank" rel="noopener noreferrer">شاهده على موقع المؤلف</a>. التفريغ النصي العربي الكامل أدناه.</p>

   <h2 id="resources">Resources (الموارد)</h2>
<ul>
<li><a href="https://github.com/Charca/fullsnack" target="_blank" rel="noopener noreferrer">مستودع المشروع</a>. ألقِ نظرة على <code>restaurant-module</code> فرع.</li>
</ul>
<h2 id="breakdown">Breakdown (التقسيم)</h2>
<p><img src="/images/frontend-architecture/restaurant-module-breakdown.webp" alt="مخطط توضيحي" loading="lazy"></p><table><thead><tr><th>الاسم في الشيفرة والمخطط</th><th>المعنى بالعربية</th></tr></thead><tbody><tr><td><code>Shared</code></td><td>مشترك بين الوحدات</td></tr><tr><td><code>Screens</code></td><td>الشاشات</td></tr><tr><td><code>Features</code></td><td>الميزات</td></tr><tr><td><code>Components</code></td><td>المكونات</td></tr><tr><td><code>RestaurantHeader</code></td><td>ترويسة المطعم</td></tr><tr><td><code>RestaurantInformation</code></td><td>معلومات المطعم</td></tr><tr><td><code>MenuSearchBar</code></td><td>شريط البحث في قائمة الطعام</td></tr><tr><td><code>RestaurantOptions</code></td><td>خيارات المطعم</td></tr><tr><td><code>MenuCategories</code></td><td>فئات قائمة الطعام</td></tr><tr><td><code>Promotions</code></td><td>العروض الترويجية</td></tr><tr><td><code>FeaturedItemsCarousel</code></td><td>عارض الأصناف المميّزة</td></tr><tr><td><code>RatingSummary</code></td><td>ملخّص التقييم</td></tr><tr><td><code>MenuItem</code></td><td>صنف في قائمة الطعام</td></tr><tr><td><code>MenuCategory</code></td><td>فئة في قائمة الطعام</td></tr><tr><td><code>Ratings</code></td><td>التقييمات</td></tr><tr><td><code>CustomerReview</code></td><td>مراجعة العميل</td></tr><tr><td><code>Footnotes</code></td><td>الحواشي</td></tr></tbody></table>
<h2 id="transcript">Transcript (التفريغ النصي)</h2>
<p><bdi dir="ltr">[00:02]</bdi> حسنًا، هذا حلي لهذا التمرين، وهذا تقسيمي. ومرة أخرى استخدمت مفهوم الصناديق الملوّنة نفسه لتقسيم التطبيق، وركّزت أكثر على الميزات والمكونات، فلا شيء مفاجئ كثيرًا.</p>
<p><bdi dir="ltr">[00:18]</bdi> لديّ هنا ترويسة المطعم كاملة كميزة واحدة فيها كل معلومات ترويستي، وتحتوي على مكوّن معلومات المطعم هنا وشريط البحث في قائمة المطعم. ثم لديّ تخطيط بسيط فيه شريط جانبي ومحتوى رئيسي: فئات القائمة هنا على الجانب، وكل هذه الأقسام المختلفة كميزات أيضًا في جسم وحدتي. ولديّ كذلك بعض المكونات الداخلية التي عرّفتها هنا، مثل مكوّن صنف القائمة هذا ومكوّن مراجعة العميل.</p>
<p><bdi dir="ltr">[00:55]</bdi> وفي هذا القسم الذي أسميه «التقييمات»، وهو التقييمات والمراجعات، فربما «التقييمات والمراجعات» اسم أفضل. ومرة أخرى، التسمية صعبة كما لاحظت إن كنت قد جرّبت التمرين فعلًا: أصعب جزء هو تسمية الأمور تسمية صحيحة.</p>
<p><bdi dir="ltr">[01:13]</bdi> ثم لا شيء مفاجئ هنا، إلا أنني لا أحب تسمية الأشياء بوظيفتها في التخطيط. فمثلًا لا أحب تسمية هذا «الشريط الجانبي» لأنه اسم عام جدًا، بل أحب تسميته بما هو عليه فعلًا، وهو في هذه الحالة قائمة فئات القائمة.</p>
<p><bdi dir="ltr">[01:35]</bdi> وإن أردت أن ترى كيف تبدو الأمور في الشيفرة، فألقِ نظرة على فرع وحدة المطعم، وستجد اسم الفرع في الوصف أيضًا. وكل ما فعلته لهذا أنني أنشأت أولًا مسار المطعم في موجّه تطبيقي كما عرّفنا المسارات الأخرى، ثم أنشأت مجلد المطعم في مجلد وحداتي حيث تنفيذي كله.</p>
<p><bdi dir="ltr">[02:03]</bdi> لديّ شاشة المطعم، ولديّ مجلد مكونات فيه مكوّن واحد فقط: مكوّن الحواشي الذي لا ينتمي فعلًا إلى أي ميزة، فهو في الأسفل تمامًا وينتمي إلى الوحدة نفسها لا إلى ميزة، ولهذا هو في مجلد المكونات في جذر الوحدة.</p>
<p><bdi dir="ltr">[02:26]</bdi> ثم لدينا مجلد الميزات وفيه بقية الشيفرة، وسترى أن بعضها قد يكون فيه مكونات داخلية، مثل التقييمات، وبعضها مجرد مكوّن بسيط. والسبب أنني نفّذت هذا من منظور الواجهة كسلسلة صناديق فيها اسم المكوّن، وهذا شيء قد لا تريد فعله في تطبيق حقيقي، بل تريد تنفيذ الشيء الحقيقي.</p>
<p><bdi dir="ltr">[03:01]</bdi> لكنه قد يكون مفيدًا للنظر إلى التخطيط وفهم أين يقع كل جزء أو كل ميزة من وحدتك، فقد يفيدك ذلك لاحقًا.</p>
<p><bdi dir="ltr">[03:14]</bdi> فأرجو أن تكونوا جرّبتموه. على الأرجح أسماء مكوناتك لن تشبه أسماء مكوناتي إطلاقًا، وقد تكون لديك أسماء أفضل بكثير مما عرّفت، لكن ربما تكون الطريقة العامة لتنظيم المكونات المختلفة شبيهة بما لديّ هنا.</p>
<p><bdi dir="ltr">[03:32]</bdi> ومرة أخرى، يمكنك الاطلاع على حلي لهذا التمرين في فرع وحدة المطعم، وسنستخدم هذا الفرع أساسًا لبقية ما سنراه في هذا القسم.</p>   
