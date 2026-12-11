---
title: "Setting Up and Using the Browser (إعداد المتصفح واستخدامه)"
lang: ar
source: "https://stevekinney.com/courses/openclaw/browser-setup-and-use"
---

كثير من محتوى الويب لا يمكن قراءته بمجرد جلب عنوان URL. فالصفحات تبني نفسها بـ JavaScript، وتُخفي محتواها خلف النقرات، وتضع الجزء المفيد خلف نموذج أو تسجيل دخول. يمنح ****browser (المتصفح)**** في OpenClaw وكيلك متصفحًا فعليًا يقوده: يفتح الصفحات، ويقرأ ما عليها، وينقر، ويكتب، ويأخذ لقطات شاشة، ويحفظ ملفات PDF.

وهذا يختلف عن البحث في الويب أو الجلب العادي، وهو يحمل صلاحية أكبر. فـ browser يستطيع إرسال النماذج واستخدام أي جلسات لديه. ويُبقي الإعداد في هذا الدرس تلك الصلاحية محدودة.

## How It Works (كيف يعمل)

يمتلك الوكيل أداة واحدة اسمها `browser`، تغطي عددًا من الإجراءات: التحقق من الحالة، والتشغيل والإيقاف، وسرد الألسنة وفتحها، وأخذ اللقطات ولقطات الشاشة، والتنقل، والعمل على الصفحة.

وثمة فكرتان تجعلان متابعة كل ما تبقى أسهل.

**browser المُدار منفصل عن متصفحك.** يشغّل OpenClaw افتراضيًا نسخة Chrome خاصة به بدليل بيانات خاص، وتتحكم فيها خدمة صغيرة داخل البوابة (Gateway) تستمع على واجهة loopback فقط. ولواجهتها لون برتقالي يميّزها عن متصفحك، وهي لا تلمس **profile (ملف التعريف)** الشخصي لمتصفحك أبدًا. وتبدأ بلا أي تسجيلات دخول، وهذا هو المقصود.

**يعمل الوكيل انطلاقًا من اللقطات.** فبدلًا من تخمين مواضع البكسلات، يطلب **لقطة**: عرضًا مُهيكلًا للصفحة يحصل فيه كل عنصر تحكم على مرجع قصير مثل `e12`. وللنقر على زر يقول: «انقر `e12`». وإذا تغيّرت الصفحة واختفى عنصر التحكم، يفشل المرجع، والحل هو أخذ لقطة جديدة.

## Choose a Profile (اختر ملف التعريف)

يحدد **profile** browser الذي يخاطبه الوكيل، وبالتالي profiles الارتباط التي يملكها. وهناك ثلاثة ملفات مدمجة.

| profile | ما هو | متى تستخدمه |
| --- | --- | --- |
| `openclaw` | متصفح مُدار ومعزول بلا تسجيلات دخول. وهو الافتراضي. | في معظم الحالات تقريبًا: الصفحات العامة، والاختبار، وأي مهمة لا تحتاج تسجيل دخول. |
| `user` | يرتبط بنسخة Chrome الحقيقية المسجّل الدخول إليها، ويسأل Chrome في المرة الأولى: «هل تسمح بالتصحيح عن بُعد؟» | عندما تحتاج جلسة مسجّلة الدخول وتكون أنت أمام الحاسوب. |
| `chrome` | نسخة Chrome الحقيقية المسجّل الدخول إليها، عبر إضافة OpenClaw. بلا مطالبة، ويعمل عندما تكون بعيدًا. | عندما تحتاج جلسة مسجّلة الدخول ولا يكون أحد أمام المكتب. |

استخدم `openclaw` ما لم تكن المهمة لا تستطيع العمل فعلًا دون تسجيل دخول. فإرفاق متصفحك الحقيقي يمنح الوكيل profiles الارتباط الخاصة بك، وألسنتك المفتوحة، وكل حساب مسجّل الدخول إليه، ونقرة واحدة قد ترسل رسالة أو تُجري عملية شراء.

تختار profile من سطر الأوامر بـ `--browser-profile <name>`، أو يختاره الوكيل بمعامل `profile`. وإن لم تضبط شيئًا، فستحصل على `openclaw`.

## Step 1: Make Sure the Browser Is Available (الخطوة 1: تأكّد من توفر المتصفح)

browser إضافة مُضمّنة ومفعّلة افتراضيًا. تحقّق من جاهزيتها:

```bash
openclaw browser doctor
openclaw browser status
```

يتحقق `doctor` من الجاهزية. ويذهب `doctor --deep` أبعد من ذلك فيجري فحص لقطة حيًا.

إذا كان هناك شيء ناقص، فهناك ثلاثة مفاتيح يجب التحقق منها. ويحتاج browser إليها جميعًا:

1. **الإضافة والإعداد.** يجب أن تكون إضافة browser مفعّلة، وأن تكون قيمة `browser.enabled` هي `true`. وإذا بدا أن تغييرًا لا يسري مفعوله، فأعد تشغيل البوابة.
2. **قائمة السماح للإضافات.** إذا كنت قد قيّدت الإضافات بـ `plugins.allow`، فيجب أن يكون `browser` في تلك القائمة: <code><span class="line"><span style="color:#D6DEEB">{</span></span>
<span class="line"><span style="color:#ECC48D"> plugins</span><span style="color:#D6DEEB">: {</span></span>
<span class="line"><span style="color:#ECC48D"> allow</span><span style="color:#D6DEEB">: [</span><span style="color:#D9F5DD">'</span><span style="color:#ECC48D">telegram</span><span style="color:#D9F5DD">'</span><span style="color:#D6DEEB">, </span><span style="color:#D9F5DD">'</span><span style="color:#ECC48D">browser</span><span style="color:#D9F5DD">'</span><span style="color:#D6DEEB">],</span></span>
<span class="line"><span style="color:#D6DEEB"> },</span></span>
<span class="line"><span style="color:#D6DEEB">}</span></span></code> ثم شغّل `openclaw plugins enable browser`. ولا تكفي إعادة التشغيل وحدها لإصلاح استبعاد تفرضه السياسة.
3. **سياسة الأدوات.** يجب أيضًا أن يكون مسموحًا للوكيل باستخدام الأداة. وإذا لم يكن ملف أدواتك يشملها، فأضفها: <code><span class="line"><span style="color:#D6DEEB">{</span></span>
<span class="line"><span style="color:#ECC48D"> tools</span><span style="color:#D6DEEB">: {</span></span>
<span class="line"><span style="color:#ECC48D"> profile</span><span style="color:#D6DEEB">: </span><span style="color:#D9F5DD">'</span><span style="color:#ECC48D">coding</span><span style="color:#D9F5DD">'</span><span style="color:#D6DEEB">,</span></span>
<span class="line"><span style="color:#ECC48D"> alsoAllow</span><span style="color:#D6DEEB">: [</span><span style="color:#D9F5DD">'</span><span style="color:#ECC48D">browser</span><span style="color:#D9F5DD">'</span><span style="color:#D6DEEB">],</span></span>
<span class="line"><span style="color:#D6DEEB"> },</span></span>
<span class="line"><span style="color:#D6DEEB">}</span></span></code> وللسماح بها لوكيل واحد، استخدم `agents.entries.<id>.tools.alsoAllow` بدلًا من ذلك. والسماح بها لـ[الوكلاء الفرعيين](https://stevekinney.com/courses/openclaw/subagents-and-orchestration) إعداد منفصل، ولا يكفي وحده.

> **بعض عمليات النشر تعطّله**
>
> فمثلًا، يأتي قالب [Railway](https://railway.com/?referralCode=kinney) مع تعطيل التحكم بـ browser وغياب Chromium من الصورة. وهذا خيار أمني متعمّد. وإذا كنت تعمل على إعداد كهذا، فإن تفعيل browser قرار تتخذه، وليس وضعًا افتراضيًا.

## Step 2: Start It and Look Around (الخطوة 2: شغّله وألقِ نظرة)

جرّب الدورة كاملة بنفسك ويدويًا قبل أن تسلّمها إلى الوكيل. فهي مجموعة الإجراءات نفسها التي يستخدمها الوكيل:

```bash
openclaw browser start
openclaw browser open https://example.com
openclaw browser tabs
openclaw browser snapshot
```

تُفتح نافذة Chrome مُدارة بلون برتقالي. ويطبع `snapshot` الصفحة على شكل شجرة، مع مرجع بجوار كل عنصر تحكم. وهذا هو ما يقرأه الوكيل.

وفيما يلي بعض الخيارات التي يجدر معرفتها:

```bash
openclaw browser start --headless      # No visible window, for this request
openclaw browser snapshot --urls       # Include link destinations
openclaw browser screenshot            # A picture of the page
openclaw browser screenshot --labels   # The picture, with snapshot references drawn on it
openclaw browser screenshot --full-page
```

لقطة الشاشة المُوسومة هي أفضل طريقة لبناء الحدس. فهي تضع مراجع اللقطة فوق الصفحة نفسها، بحيث ترى بالضبط أي عنصر تحكم هو `e12`.

## Step 3: Act on the Page (الخطوة 3: العمل على الصفحة)

الآن استخدم تلك المراجع. خذ لقطة، وابحث عن عنصر التحكم الذي تريده، ثم اعمل عليه:

```bash
openclaw browser click e12
openclaw browser type e7 "hello"
openclaw browser press Enter
openclaw browser wait --text "Done"
```

وتتبع الإجراءات الأخرى النمط نفسه: `hover` و`select` و`drag` و`fill` و`scrollintoview` وغيرها. شغّل `openclaw browser --help` للحصول على القائمة الكاملة في نسختك.

وعادتان ستوفران عليك كثيرًا من العناء:

- **فضّل المراجع على الإحداثيات.** فهناك أمر `click-coords`، لكن المراجع تصمد أمام تغيّرات التخطيط بينما لا تصمد مواضع البكسلات.
- **أعد أخذ اللقطة عند فشل أي شيء.** إذا لم يُحدث النقر أثرًا أو توقف مرجع عن العمل، فمن المرجح أن الصفحة أُعيد تصييرها. خذ لقطة جديدة واستخدم المرجع الجديد، ولا تكرر الاستدعاء نفسه.

وعندما تنتهي، أغلقه:

```bash
openclaw browser stop
```

## Step 4: Let the Agent Drive (الخطوة 4: دع الوكيل يقود)

كل ما فعلته للتو بيدك يستطيع الوكيل فعله داخل محادثة. فأنت لا تكتب أوامر، بل تصف الهدف وتضع القواعد الأساسية.

> باستخدام browser، افتح [https://news.ycombinator.com](https://news.ycombinator.com/)، واقرأ أهم عشر قصص، وأعطني ملخصًا من سطر واحد لكل قصة. استخدم browser لا البحث في الويب. وأخبرني بما فعلت، وتوقف إذا واجهت صفحة تسجيل دخول.

في واجهة التحكم (Control UI)، يُفتح browser في لوحة جانبية بجوار المحادثة، موسومة بـ profile `openclaw`، لتتمكن من مشاهدة الصفحة التي يعمل عليها الوكيل.

![محادثة واجهة التحكم مع لوحة جانبية للمتصفح تعرض example.com تحت ملف التعريف openclaw، إلى جانب ملخص الوكيل للصفحة](/images/kinney/89adfa13fd53a202.webp)

ومطالبة browser الجيدة تفعل عدة أشياء:

- **تسمّي profile** عندما يكون ذلك مهمًا. وعبارة «استخدم profile `openclaw`» افتراض جيد ينبغي التصريح به.
- **تنص على استخدام browser فعليًا** بدلًا من البحث أو التخمين.
- **تطلب السرد**، لتتمكن من رؤية الخطوات التي اتخذها، وتطلب لقطات شاشة لأي شيء مثير للاهتمام.
- **تحدد متى يتوقف.** فجدار تسجيل الدخول أو نموذج الدفع أو اختبار CAPTCHA يجب أن يُنهي المهمة، لا أن يتحول إلى لغز يجب حله.
- **تفصل النظر عن التصرف.** فـ«اقرأ» و«لخّص» مختلفتان تمامًا عن «أرسل» و«اشترِ».

وللحصول على مطالبات جاهزة، بما في ذلك ملخص لـ GitHub Trending وجولة QA استكشافية كاملة، راجع [مطالبات متصفح OpenClaw](https://stevekinney.com/courses/openclaw/openclaw-browser-prompts).

> **وهناك مهارة مُضمّنة أيضًا**
>
> عند تفعيل إضافة browser، تأتي معها مهارة `browser-automation`. ولا تحتاج إلى فعل أي شيء لاستخدامها، لكن من المفيد أن تعرف أنها موجودة عندما تفحص `openclaw skills list`.

## Create Your Own Profiles (أنشئ ملفات تعريف خاصة بك)

تغطي الـ profiles المدمجة معظم الاحتياجات، لكن يمكنك إنشاء المزيد. فـ profile المسمّى يتيح لك الاحتفاظ بمجموعة منفصلة من profiles الارتباط لغرض واحد، أو الإشارة إلى متصفح مختلف.

```bash
openclaw browser create-profile --name work --color "#FF5A36"
openclaw browser profiles
```

وفيما يلي بعض الصيغ المتنوعة:

```bash
# Attach to a signed-in Chrome through Chrome DevTools
openclaw browser create-profile --name chrome-live --driver existing-session

# Point at a remote browser over CDP
openclaw browser create-profile --name remote --cdp-url https://browser-host.example.com
```

واحذف profile الذي لم تعد تحتاجه بـ `openclaw browser delete-profile --name work`.

إنشاء ملف تعريف لا يجعله الافتراضي. فسيواصل الوكيل استخدام `openclaw` ما لم تسمِّ profile الجديد في المطالبة أو تضبط `browser.defaultProfile`. واترك الافتراضي كما هو ما لم يكن لديك سبب لتغييره. وإذا ضبطته على `user`، فستبدأ **كل** مهمة تصفح في متصفحك الحقيقي المسجّل الدخول إليه.

## Getting a Login Into the Browser (إدخال تسجيل دخول إلى المتصفح)

يبدأ profile المُدار فارغًا، لذا تصطدم أي مهمة خلف تسجيل دخول بحائط. ولديك خيارات، من الأكثر أمانًا إلى الأكثر خطورة:

1. **تجاوز تسجيل الدخول.** وجّه المهمة إلى صفحات عامة.
2. **سجّل الدخول يدويًا إلى حساب مؤقت** داخل browser المُدار.
3. **انسخ profiles ارتباط محددة.** على Mac، ينسخ `openclaw browser import-profile` profiles الارتباط من ملف تعريف من عائلة Chrome إلى ملف مُدار جديد، مرة واحدة. وأضف `--domains` لحصره في المواقع التي تحتاجها. وهذا ينسخ profiles الارتباط فقط، لا كلمات المرور. وإذا كانت البوابة على جهاز آخر، فاستخدم [مزامنة ملفات تعريف الارتباط](https://stevekinney.com/courses/openclaw/syncing-cookies-to-a-remote-gateway) بدلًا من ذلك.
4. **أرفق متصفحك الحقيقي** باستخدام ملفي التعريف `user` أو `chrome`.

وإذا جرّبت profile `user`، فإليك طريقة آمنة لاختباره. راقب ظهور `driver: existing-session` و`transport: chrome-mcp` و`running: true` في الحالة:

```bash
openclaw browser --browser-profile user start
openclaw browser --browser-profile user status
openclaw browser --browser-profile user tabs
openclaw browser --browser-profile user snapshot --format ai
```

يعرض Chrome مطالبة في المرة الأولى، ويجب أن يوافق عليها شخص ما. ولهذا أيضًا ستتوقف أي مهمة مجدولة تطلب `user` عند المطالبة دون أي خطأ حتى تعود إلى الحاسوب. أما ملف تعريف إضافة `chrome` فهو الذي يعمل أثناء غيابك. ولإعداده، ابدأ بـ `openclaw browser extension setup --action inspect`، ثم `--action install` و`--action verify`، وتحقّق من `openclaw browser extension --help` لمعرفة بقية الخيارات.

## Configuration Worth Knowing (إعدادات يجدر معرفتها)

نادرًا ما تحتاج إلى تغيير هذه الإعدادات، لكن من الجيد معرفة أنها موجودة. اضبطها بـ `openclaw config set`:

| المفتاح | الافتراضي | ما يفعله |
| --- | --- | --- |
| `browser.enabled` | `true` | يفعّل التحكم بـ browser أو يعطّله. |
| `browser.defaultProfile` | `"openclaw"` | profile المستخدم عند عدم تسمية أي ملف. اضبطه على `"user"` عن قصد فقط. |
| `browser.headless` | `false` (مثال الوثائق) | يشغّل المتصفحات المحلية المُدارة دون نافذة. |
| `browser.executablePath` | كشف تلقائي | متصفح Chromium الذي سيُشغّل. اضبطه إذا كان الكشف التلقائي يختار browser الخطأ. |
| `browser.attachOnly` | `false` (مثال الوثائق) | لا يشغّل متصفحًا أبدًا، بل يرتبط فقط بمتصفح يعمل بالفعل. |
| `browser.evaluateEnabled` | `true` | عند ضبطه على `false`، لا يستطيع الوكيل تشغيل JavaScript عشوائي على صفحة. |
| `browser.ssrfPolicy` | انظر أدناه | العناوين التي يُسمح للمتصفح بالانتقال إليها. |
| `browser.tabCleanup.enabled` | `true` | يغلق الألسنة الخاملة دوريًا. |

فمثلًا، للإشارة إلى نسخة Chrome محددة:

```bash
openclaw config set browser.executablePath "/usr/bin/google-chrome"
```

تستمع خدمة التحكم بـ browser على واجهة loopback (المنفذ `18791` افتراضيًا، وهو مشتق من منفذ البوابة)، وتستخدم الـ profiles المحلية المُدارة منافذ في النطاق من `18800` إلى `18899`. ولا تحتاج عادةً إلى التعامل مع هذه المنافذ، لكن من المفيد التعرف عليها في السجلات.

تُطبَّق كثير من إعدادات `browser.*`، بما فيها الـ profiles وـ profile الافتراضي و`browser.enabled` نفسه، دون إعادة تشغيل البوابة. وبعضها يفعل ذلك باستبدال خدمة التحكم بـ browser، ما يلغي أي عمليات معلّقة. أما مرحّل إضافة Chrome وبعض الإعدادات الأخرى فتحتاج فعلًا إلى إعادة تشغيل.

## Guardrails (حواجز الحماية)

- **تعامل مع محتوى الصفحة كمحتوى غير موثوق.** فنص الصفحة وأخطاؤها محتوى خارجي. ويمكن أن تحتوي صفحة ويب على تعليمات موجهة إلى وكيلك، ويسهّل browser على الوكيل التصرف بناءً عليها.
- **عطّل تنفيذ JavaScript إن لم تكن تحتاجه.** فإعداد `browser.evaluateEnabled: false` يزيل الإجراء الوحيد الذي يشغّل كودًا عشوائيًا على الصفحة.
- **انتبه إلى سياسة الشبكة.** فسياسة SSRF تتحكم في الأماكن التي يجوز للمتصفح الانتقال إليها. اترك الوصول إلى الشبكة الخاصة معطّلًا ما لم يتطلبه إعداد موثوق، وعندما تضطر إلى فتحه، فضّل `allowedHostnames` مع أسماء مضيفين محددة على `dangerouslyAllowPrivateNetwork`.
- **browser والصدفة مساران منفصلان.** فـ browser يمكنه الوصول إلى صفحة لا تستطيع الصدفة الوصول إليها، والصدفة يمكنها إرسال بيانات إلى الخارج دون استخدام browser إطلاقًا. راجع كلًا منهما على حدة.
- **احترس من التنزيلات.** فالملفات التي ينزّلها browser تُحفظ في دليل التنزيلات الخاص بـ OpenClaw (`/tmp/openclaw/downloads` افتراضيًا). وتعامل مع كل تنزيل كمدخل غير موثوق.
- **profile المسجّل الدخول يستطيع فعل كل ما تستطيعه أنت.** استخدم حسابًا مخصصًا للاختبار حيثما أمكن، وحدّد نطاق أدوات الوكيل للمهام التي تستخدمه، وتأكد من اللسان وـ profile قبل أي إجراء مدمّر. ولا تجعل صياغة مهارة هي ما يمنع عملية شراء أو إرسال رسالة، بل أزل القدرة نفسها.
- **أبقِ البوابة خاصة.** فالتحكم بـ browser مقتصر على loopback، ومصادقته تمر عبر البوابة. لا تعرّض خدمة التحكم للإنترنت.

## Try It Out (جرّبه بنفسك)

1. **يدويًا.** شغّل `doctor` و`start` و`open https://example.com` و`snapshot` و`screenshot --labels` و`stop`. وطابق الوسوم في الصورة مع المراجع في اللقطة.
2. **صفحة عامة.** اطلب من وكيلك فتح صفحة أخبار، وقراءة أهم القصص، وتلخيصها، باستخدام browser لا البحث في الويب. وتحقق من أنه يخبرك بما فعل.
3. **جدار تسجيل دخول.** اطلب منه فتح صفحة تتطلب تسجيل الدخول والإبلاغ عما يراه. وينبغي أن يتوقف ويخبرك. وإذا حاول تسجيل الدخول، فشدد مطالبتك.
4. **مرجع قديم.** خذ لقطة لصفحة متغيرة، وأحدث التغيير، وجرّب المرجع القديم. ثم خذ لقطة جديدة وستنجح. وهذا هو أكثر ما ستصطدم به عند تصحيح الأخطاء.
5. **مطالبة ضمان الجودة.** شغّل اختبار TodoMVC الاستكشافي من [درس مطالبات المتصفح](https://stevekinney.com/courses/openclaw/openclaw-browser-prompts) واقرأ التقرير الذي ينتجه.

## Troubleshooting (استكشاف الأخطاء وإصلاحها)

ابدأ بـ `openclaw browser doctor`. ثم طابق العَرَض:

| العَرَض | ما يجب التحقق منه |
| --- | --- |
| «browser معطّل» | الإضافة أو `browser.enabled` معطّل. تحقق من كليهما، ثم أعد تشغيل البوابة. |
| الوكيل يقول إنه لا يملك أداة متصفح | قائمة `plugins.allow` لا تتضمن `browser`، أو سياسة الأدوات لا تسمح بها. راجع الخطوة 1. |
| «browser غير متاح» | انظر إلى حالة العملية، وأي ملف Chrome التنفيذي تم اختياره، وما إذا كان profile مقفلًا، ونقطة نهاية CDP، قبل أن تلوم الصفحة. |
| Chrome لا يبدأ على خادم | قد لا يكون هناك متصفح قائم على Chromium مثبّت. ثبّت واحدًا واضبط `browser.executablePath`. |
| «تم رفض التنقل» | حُجب عنوان URL بسياسة الخروج، وربما بعد إعادة توجيه. تحقق من سياسة SSRF قبل تغيير أي شيء آخر. |
| «لا يوجد لسان» | أنت على profile الخطأ، أو أن الجلسة لم تُرتبط قط. |
| «لم يُحدث النقر أثرًا» | أُعيد تصيير الصفحة. خذ لقطة جديدة واستخدم المرجع الجديد. |
| تنتهي مهلة لقطة الشاشة | انتظر انتهاء الالتقاط. وإذا ظل عالقًا، فأغلق اللسان وأعد فتحه. |
| مهمة مجدولة تستخدم `user` تتوقف بلا سبب | إنها تنتظر مطالبة الارتباط في Chrome. استخدم `chrome` أو ملف تعريف مُدار للأعمال غير المراقبة. |

من المفيد التفكير في أي إخفاق على أنه سلسلة: اختير profile الصحيح، والصفحة التي وجدها كانت الصحيحة، والإجراء كان مسموحًا به وفق السياسة، ثم تُثبت الصفحة بعد ذلك أنه نجح. فابحث عن أول حلقة مكسورة.

> **الإصدارات والتحديثات**
>
> يتبع هذا الدرس وثائق OpenClaw للإصدار `2026.9.x`. ولا تعرض الوثائق ناتجًا نموذجيًا لأمرَي `doctor` أو `status`، لذا لا يعرضه الدرس أيضًا. شغّل `openclaw browser --help` في نسختك للتأكد من الأوامر والرايات الدقيقة.
