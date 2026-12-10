const t="ostep",n="dialogue-virtualization",o="حوار: المحاكاة الافتراضية",i="index",r="Chapter 3 Dialogue: Virtualization (الفصل 3: حوار: المحاكاة الافتراضية)",s=[{depth:2,id:"part-i-الجزء-الأول",text:"Part I (الجزء الأول)"},{depth:2,id:"virtualization-المحاكاة-الافتراضية",text:"Virtualization (المحاكاة الافتراضية)"},{depth:2,id:"a-dialogue-on-virtualization-حوار-حول-المحاكاة-الافتراضية",text:"A Dialogue on Virtualization (حوار حول المحاكاة الافتراضية)"}],a=`<h1><bdi>Chapter 3 Dialogue: Virtualization </bdi>(الفصل 3: حوار: المحاكاة الافتراضية)</h1>
<h2 id="part-i-الجزء-الأول"><bdi>Part I </bdi>(الجزء الأول)</h2>
<h2 id="virtualization-المحاكاة-الافتراضية"><bdi>Virtualization </bdi>(المحاكاة الافتراضية)</h2>
<h2 id="a-dialogue-on-virtualization-حوار-حول-المحاكاة-الافتراضية"><bdi>A Dialogue on Virtualization </bdi>(حوار حول المحاكاة الافتراضية)</h2>
<p><strong>الأستاذ:</strong> وهكذا نصل إلى أولى قطعنا الثلاث في <strong>operating systems (أنظمة التشغيل)</strong>: <strong>virtualization (المحاكاة الافتراضية)</strong>.</p>
<p><strong>الطالب:</strong> ولكن ما هي الـ virtualization، أيها الأستاذ النبيل؟</p>
<p><strong>الأستاذ:</strong> تخيّل أنّ لدينا خوخة.</p>
<p><strong>الطالب:</strong> خوخة؟ (غير مصدّق)</p>
<p><strong>الأستاذ:</strong> نعم، خوخة. لنسمّها الخوخة المادية. لكن لدينا آكلين كثيرين يرغبون في أكل هذه الخوخة. وما نريد تقديمه لكل آكل هو خوخته الخاصة، حتى يكون سعيدًا. نسمّي الخوخة التي نعطيها للآكلين خوخات افتراضية؛ فنحن نصنع، بطريقة ما، خوخات افتراضية كثيرة من الخوخة المادية الواحدة. والمهمّ في الأمر: في هذا الوهم، يبدو لكل آكل أنّ لديه خوخة مادية، لكنه في الحقيقة لا يملكها.</p>
<p><strong>الطالب:</strong> إذًا أنت تشارك الخوخة، لكنهم لا يعرفون ذلك حتى؟</p>
<p><strong>الأستاذ:</strong> صحيح! بالضبط.</p>
<p><strong>الطالب:</strong> لكن هناك خوخة واحدة فقط.</p>
<p><strong>الأستاذ:</strong> نعم. و…؟</p>
<p><strong>الطالب:</strong> حسنًا، لو كنت أشارك خوخة مع شخص آخر، أظنّ أنّني سألاحظ ذلك.</p>
<p><strong>الأستاذ:</strong> آه نعم! ملاحظة جيدة. لكن هذا شأن الآكلين الكثيرين؛ فمعظم الوقت يكونون في غفوة أو منشغلين بشيء آخر، ولذلك يمكنك خطف تلك الخوخة وإعطاؤها لشخص آخر بعض الوقت. وهكذا نصنع وهم الخوخات الافتراضية الكثيرة، خوخة لكل شخص!</p>
<p><strong>الطالب:</strong> يبدو هذا شعار حملة انتخابية فاشلًا. أنت تتحدّث عن الحواسيب، أليس كذلك أيها الأستاذ؟</p>
<p><strong>الأستاذ:</strong> آه، أيها الطالب الناشئ، تريد مثالًا أكثر تحديدًا. فكرة جيدة! لنأخذ أبسط الموارد قاطبةً: الـ <strong>CPU (المعالج)</strong>. افترض أنّ في النظام <strong>physical CPU (معالجًا ماديًا)</strong> واحدًا (وإن كان فيها اليوم غالبًا اثنان أو أربعة أو أكثر). ما تفعله الـ virtualization هو أنّها تأخذ ذلك الـ CPU الواحد وتجعله يبدو كـ virtual CPUs كثيرة للـ <strong>applications (التطبيقات)</strong> العاملة على النظام. وهكذا، بينما يظنّ كل application أنّ لديه الـ CPU الخاص به لاستعماله، لا يوجد في الحقيقة سوى CPU واحد. وبذلك يكون الـ operating system قد صنع وهمًا بديعًا: لقد <strong>virtualized (حاكى افتراضيًا)</strong> الـ CPU. <!-- EXC(a): verb slot - an English verb cannot carry Arabic tense/agreement, so the Arabic verb stays and keeps its English gloss --></p>
<p><strong>الطالب:</strong> واو! يبدو ذلك سحرًا. أخبرني المزيد! كيف يعمل؟</p>
<p><strong>الأستاذ:</strong> في حينه، أيها الطالب الشاب، في حينه. يبدو أنّك مستعدّ للبدء.</p>
<p><strong>الطالب:</strong> أنا كذلك! حسنًا، نوعًا ما. يجب أن أعترف بأنّني قلق قليلًا من أن تعود إلى الحديث عن الخوخ.</p>
<p><strong>الأستاذ:</strong> لا تقلق كثيرًا؛ أنا لا أحبّ الخوخ حتى. وهكذا نبدأ…</p>
`,g={book:t,chapter:n,chapterTitle:o,slug:i,title:r,headings:s,html:a};export{t as book,n as chapter,o as chapterTitle,g as default,s as headings,a as html,i as slug,r as title};
