---
title: "Exercise 3: Domain Modeling (التمرين 3: نمذجة المجال)"
lang: ar
---

<p>الدرس 20 من 38 · التصميم · 2 دقيقة و5 ثانية</p>

<div class="lecture-video"><iframe src="https://player.vimeo.com/video/996285643?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" title="Exercise 3: Domain Modeling (التمرين 3: نمذجة المجال) — الفيديو الأصلي" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>

<p>الفيديو الأصلي باللغة الإنجليزية. إذا تعذّر تشغيله هنا، <a href="https://frontendatscale.com/courses/frontend-architecture/designing/exercise-3-domain-modeling/" target="_blank" rel="noopener noreferrer">شاهده على موقع المؤلف</a>. التفريغ النصي العربي الكامل أدناه.</p>

   <h2 id="resources">Resources (الموارد)</h2>
<ul>
<li><a href="https://github.com/Charca/frontend-architecture-workshop/blob/main/documents/domain-model.md" target="_blank" rel="noopener noreferrer">نقطة بداية نموذج المجال</a></li>
<li><a href="https://mermaid.live" target="_blank" rel="noopener noreferrer">Mermaid.live</a></li>
<li><a href="https://mermaid.js.org/intro/" target="_blank" rel="noopener noreferrer">توثيق Mermaid</a></li>
</ul>
<h2 id="transcript">Transcript (التفريغ النصي)</h2>
<p><bdi dir="ltr">[00:03]</bdi> مرحبًا يا أصدقاء، أهلًا بكم في التمرين الثالث من الكورس. أرجو أن تكونوا تصرفون وقتًا في إتمامه، فأنا أرى فعلًا أنه يساعد على ترسيخ المفهوم أكثر. وإن كنتم تقفزون مباشرة إلى الحل فلا بأس، لا حكم على أحد هنا.</p>
<p><bdi dir="ltr">[00:18]</bdi> والتمرين الذي سننظر إليه الآن يتمحور حول إكمال نموذج مجال تطبيق FullSnack. فهذه هي القائمة التي رأيناها في الفيديو السابق، ويمكنك استخدامها نقطة بداية: مجرد قائمة بالكيانات التي اكتشفناها، ولكل كيان بعض سماته وعملياته الرئيسية.</p>
<p><bdi dir="ltr">[00:38]</bdi> والتمرين أن تمرّ على المتطلبات الوظيفية التي رأيناها في مواصفات المشروع، وعلى ملف Figma حيث مواصفات واجهة المستخدم، وتحاول تحديد الكيانات والسمات المتبقية. أما السمات فالمسألة ليست الاكتمال، فلا تحاول بناء النموذج الأكثر اكتمالًا، والأمر نفسه ينطبق على العمليات.</p>
<p><bdi dir="ltr">[01:02]</bdi> ركّز أكثر على السمات التي تمثّل علاقات مع كيانات أخرى. فمثلًا قد نجد ما لديّ هنا: كيان اسمه فئة المطعم، فسيكون لدينا سمة تمثّل علاقة بين مطعمي والفئة، أي سمة categories وهي مصفوفة أو مجموعة من كيانات فئة المطعم.</p>
<p><bdi dir="ltr">[01:27]</bdi> وإن أردت نقاطًا إضافية وأحببت أن ترى نموذجك ممثّلًا بصريًا في مخطط، فخُذ قائمتك كلها وانسخها والصقها في أي نموذج لغوي كبير، ChatGPT أو Claude، واطلب منه مخطط فئات بصيغة Mermaid، ثم خُذ ما يعطيه والصقه هنا في Mermaid.live، وستحصل على مخطط فئات بصري يمثّل نموذج مجالك.</p>
<p><bdi dir="ltr">[01:57]</bdi> فأرجو أن تجرّب هذا، وأن تصرف بضع دقائق عليه، وأراكم في الفيديو التالي حيث أعرض عليكم نسختي من الحل.</p>   
