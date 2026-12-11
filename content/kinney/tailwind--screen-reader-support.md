---
title: "Screen Reader Support (دعم قارئات الشاشة)"
lang: ar
source: "https://stevekinney.com/courses/tailwind/screen-reader-support"
---

للعناصر التي يلزم وجودها لقارئات الشاشة مع إخفاءها بصريًا، توفّر Tailwind **utilities (أدوات)** محدّدة.

### The `sr-only` Utility (أداة `sr-only`)

تُزيح utility الـ `sr-only` العناصر خارج الشاشة مع إبقائها في متناول التقنيات المساعدة. استخدمها للتسميات أو النصوص الوصفية التي توفّر سياقًا لمستخدمي قارئات الشاشة ولا يحتاجها المستخدمون ذوو البصر. وتعكس أداة `not-sr-only` ذلك، فتعيد العناصر إلى الظهور.

## Focus Indicators (مؤشرات التركيز)

التنسيق السليم للتركيز ضروري للتنقل بلوحة المفاتيح، إذ يوضّح العنصر القابل للتفاعل حاليًا.

### Outline Utilities (أدوات المحيط)

تقدّم المتصفحات محيطات افتراضية للعناصر التي تحوز على التركيز، لكنك غالبًا ما تحتاج إلى تنسيق مخصّص. توفّر Tailwind utilities مثل `outline-2` و`outline-blue-500` لضبط سماكة المحيط ولونه. طبّقها باستخدام صيغة `focus:`.

### `outline-hidden` vs `outline-none` (`outline-hidden` مقابل `outline-none`)

إذا أخفتَ محيط المتصفح الافتراضي، فطبّق تنسيق تركيزك الخاص لأغراض الوصولية. تُخفي أداة `outline-hidden` المحيط الافتراضي مع الحفاظ عليه في وضع الألوان القسرية. أمّا أداة `outline-none` فتضبط `outline-style: none` صراحةً، فتزيل المحيط تمامًا.

### Text Selection and Readability (تحديد النص وقابلية القراءة)

utilities تحديد النص (`user-select-none` و`select-text` و`select-all` و`select-auto`) تؤثر في تفاعل المستخدم. وutilities لفّ النص مثل `text-balance` (توزّع النص بالتساوي في العناوين) و`text-pretty` (تمنع الكلمات اليتيمة) تحسّن قابلية القراءة. وutilities تنعيم الخطوط (`antialiased` و`subpixel-antialiased`) تؤثر في تصيير النص.

### List Accessibility in Preflight (الوصولية للقوائم في Preflight)

تزيل أنماط Preflight الأساسية في Tailwind النقاط أو الأرقام من القوائم افتراضيًا. أما المحتوى غير المسنَّد الذي هو قائمة بالفعل، فأضِف إليه `role="list"` من أجل وصولية VoiceOver، إذ لا تُعلَن القوائم غير المسنَّد بوصفها قوائم افتراضيًا.
