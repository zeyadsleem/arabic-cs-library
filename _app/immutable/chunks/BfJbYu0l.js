const e="backend-first-principles",t="rest-design",n="تصميم واجهة REST كاملة",s="design-first",r="صمّم العقد قبل أن تكتب الشيفرة",i=[{depth:2,id:"the-interface-is-an-interface-الواجهة-واجهة",text:"The interface is an interface (الواجهة واجهة)"},{depth:2,id:"start-from-the-screens-not-the-tables-ابدأ-من-الشاشات-لا-من-الجداول",text:"Start from the screens, not the tables (ابدأ من الشاشات لا من الجداول)"},{depth:2,id:"from-nouns-to-verbs-من-الأسماء-إلى-الأفعال",text:"From nouns to verbs (من الأسماء إلى الأفعال)"},{depth:2,id:"references-المراجع",text:"References (المراجع)"}],c=`<h2 id="the-interface-is-an-interface-الواجهة-واجهة"><bdi>The interface is an interface </bdi>(الواجهة واجهة)</h2>
<p>الواجهة التي تصمّمها يجب أن تكون بديهية، ومتّسقة، ولا تترك مجالًا للتخمين. والمؤلف يضرب مثلًا بمن استعمل <code>PUT</code> و<code>POST</code> و<code>DELETE</code> في عملية قراءة: خرّب العقد، فلم يبق لمن يستهلك الواجهة إلا أن يقرأ شيفرتك أو يجرّب الطلبات حتى يظفر بالمعنى.</p>
<h2 id="start-from-the-screens-not-the-tables-ابدأ-من-الشاشات-لا-من-الجداول"><bdi>Start from the screens, not the tables </bdi>(ابدأ من الشاشات لا من الجداول)</h2>
<p>طريقة العمل التي يعرضها: ابدأ من تصميم الشاشات التي يستعملها الناس، أو من متطلباتهم، لا من قاعدة البيانات. ثم استخرج الأسماء التي تتكرّر: في منصّة إدارة المشاريع تجد المشروع، والمهمة، والوسم. وكل اسم من هذه الأسماء مورد محتمل.</p>
<p><img src="/arabic-cs-library/images/backend-first-principles/rest-design--design-first--wireframe.jpg" alt="رسم المؤلف: المستخدمون أمام الشاشة، ثم الواجهة الأمامية، ثم الواجهة البرمجية، ثم قاعدة البيانات"></p>
<h2 id="from-nouns-to-verbs-من-الأسماء-إلى-الأفعال"><bdi>From nouns to verbs </bdi>(من الأسماء إلى الأفعال)</h2>
<p>بعد أن تجمع الأسماء، تسأل عن كل مورد: ما الأفعال التي يحتاجها الناس عليه؟ إنشاء، وقراءة، وتعديل، وحذف، وأحيانًا فعل لا يدخل في هذه الأربعة. وحينها فقط تبدأ في كتابة المسارات، وأنت تعرف لماذا كل مسار موجود.</p>
<h2 id="references-المراجع"><bdi>References </bdi>(المراجع)</h2>
<ul>
<li><a href="https://www.youtube.com/watch?v=RG6q57DwV8Y&amp;t=2820s">الفيديو على يوتيوب</a></li>
<li><a href="https://restfulapi.net/resource-naming/">قواعد تسمية الموارد في REST</a></li>
<li><a href="https://www.rfc-editor.org/rfc/rfc9110.html">مواصفة HTTP الدلالية، RFC 9110</a></li>
</ul>
`,a={book:e,chapter:t,chapterTitle:n,slug:s,title:r,headings:i,html:c};export{e as book,t as chapter,n as chapterTitle,a as default,i as headings,c as html,s as slug,r as title};
