---
title: "Connecting to a Remote OpenClaw as a Paired Node (الاتصال بـ OpenClaw البعيد بوصفه عقدة مقترنة)"
lang: ar
source: "https://stevekinney.com/courses/openclaw/connecting-a-remote-node"
---

حتى الآن، كان كل شيء يعمل على جهاز واحد. والخطوة التالية الشائعة هي وضع **gateway (البوابة)** على خادم يعمل دائمًا، وإبقاء جهاز Mac لديك **عقدة (node)**: جهاز يتصل *بـ gateway* ويقدّم لها قدرات يجب أن تحدث على جهاز Mac، مثل تشغيل أمر، أو قيادة متصفح، أو التقاط لقطة شاشة.

ويبدو هذا التقسيم هكذا:

- **gateway هي المنسّق.** فهي تستقبل رسائل القنوات، وتشغّل الوكيل، وتتحدث إلى مزوّد النموذج لديك، وتملك الجلسات وبيانات الاعتماد والحالة.
- **node (العقدة)** هي مقدّم القدرات.** فهي ليست بوابة ثانية ولا مساعدًا مستقلًا. («node» هنا دور في OpenClaw، ولا علاقة له ببيئة تشغيل Node.js.)

يفتح جهاز Mac اتصال WebSocket صادرًا إلى gateway، وهذا الاتصال الواحد يحمل الحركة في الاتجاهين معًا. وهذا يعني أن حاسوبك المحمول لا يحتاج أبدًا إلى كشف خادم أوامر على الإنترنت.

> **الاقتران يوسّع نطاق وصول gateway إلى جهاز Mac**
>
> بعد الموافقة على عقدة، تستطيع بوابة مخترقة أن تطلب منها فعل كل ما سمحت به. فوضع gateway على خادم يحسّن التوفّر، لكنه لا يحمي جهاز Mac. أبقِ مجموعة القدرات الموافَق عليها صغيرة.

## Before You Start (قبل أن تبدأ)

ستحتاج إلى:

- بوابة بعيدة تعمل بالفعل، والمصادقة مفعّلة عليها.
- طريقة خاصة للوصول إليها. يفترض هذا الدرس استخدام Tailscale Serve، مع تسجيل دخول جهاز Mac لديك إلى شبكة tailnet نفسها. وإن لم تكن قد أعددت ذلك، فابدأ بـ [الاتصال بـ OpenClaw بأمان عبر Tailscale](https://stevekinney.com/courses/openclaw/connecting-securely-with-tailscale). ونفق SSH يعمل أيضًا، وهناك ملاحظة عنه في الخطوة 3.
- بيانات اعتماد gateway (رمز أو كلمة مرور) التي أعددتها حين نشرتها.

افصل بين ثلاثة أسئلة، لأن النجاح في أحدها لا يجيب عن الآخرين:

| السؤال | الطبقة |
| --- | --- |
| هل يستطيع جهاز Mac هذا الوصول إلى gateway؟ | الوصول إلى الشبكة |
| هل يُسمح لهذا الجهاز بالاتصال؟ | المصادقة |
| ما الذي يُسمح له بفعله فعليًا؟ | سياسة الأدوات والتنفيذ |

## Step 1: Confirm the Gateway Is Healthy and Private (الخطوة 1: تأكد من أن البوابة سليمة وخاصة)

على الجهاز الذي يشغّل gateway، تحقق من أنها تعمل وتستمع على الواجهة المحلية (loopback) فقط، وأن Tailscale Serve ينشرها بشكل خاص:

```bash
openclaw config set gateway.bind loopback
openclaw config set gateway.tailscale.mode serve
openclaw gateway restart
openclaw gateway status
tailscale serve status
```

يبقى مستمع gateway العادي على `127.0.0.1:18789`، وينشر Serve بروتوكول HTTPS على المنفذ 443. لا تفتح المنفذ 18789 على الإنترنت العام كي يتصل جهاز Mac؛ فإبقاء ذلك المستمع خاصًا هو جوهر الأمر.

استخدم `serve` لا `funnel`. فـ Funnel يجعل نقطة النهاية عامة، وهذا هو الخيار الخاطئ هنا.

ينبغي أن يعرض `tailscale serve status` اسم مضيف يشبه هذا. وستستخدمه بعد قليل.

```
https://gateway-host.your-tailnet.ts.net
```

## Step 2: Set an Execution Policy on the Mac First (الخطوة 2: اضبط سياسة تنفيذ على جهاز Mac أولًا)

**افعل هذا قبل الاقتران.** فبشكل افتراضي، تكون موافقات التنفيذ المحلية للعقدة مضبوطة على `full` مع إيقاف `ask`. وـ node التي تتصل قبل كتابة سياستها ستشغّل الأوامر دون سؤال.

على جهاز Mac، طبّق سياسة بداية متحفظة:

```bash
openclaw approvals set --stdin <<'JSON'
{
  "version": 1,
  "defaults": {
    "security": "allowlist",
    "ask": "always",
    "askFallback": "deny",
    "autoAllowSkills": false
  },
  "agents": {}
}
JSON
```

ثم اقرأها مرة أخرى لتتأكد من أنها سُجّلت:

```bash
openclaw approvals get
```

أمور قليلة يجدر معرفتها:

- من دون علم هدف، يقرأ `approvals` المستند **المحلي** ويكتب فيه، وهذا ما تريده على جهاز Mac.
- `set` **يستبدل** المستند كله. فعلى جهاز لديه قواعد بالفعل، شغّل `openclaw approvals get` أولًا واحفظ ما هو موجود.
- سياسة الموافقات ليست صندوقًا رمليًا لنظام الملفات. فالأمر الموافَق عليه يعمل بكل ما يملكه حساب macOS لديك من وصول.
- لمعرفة معاني `security` و`ask` و`askFallback`، وكيف تصل إليك الموافقات، راجع [الأمان والموافقات](https://stevekinney.com/courses/openclaw/security-and-approvals#layer-3-exec-approvals).

## Step 3: Choose How to Connect the Mac (الخطوة 3: اختر كيف توصل جهاز Mac)

اختر **واحدًا** من هذه. فتطبيق سطح المكتب يتضمّن بيئة تشغيل node أصلًا، لذا فإن تشغيل عقدة منفصلة بلا واجهة إلى جانبه يمنح جهازًا واحدًا هويتين.

- **تطبيق macOS** هو الخيار الأفضل حين تريد ميزات أصلية مثل الإشعارات أو التقاط الشاشة أو التحكم بالحاسوب إلى جانب تنفيذ الأوامر.
- **headless node** هي الخيار الأفضل لجهاز ليس فيه جلسة سطح مكتب.

> **استخدام نفق SSH بدل Tailscale**
>
> إن كنت تفضّل إنشاء نفق إلى بوابة مرتبطة بالواجهة المحلية، فوجّه منفذًا محليًا على جهاز Mac إليها، ثم اتصل بذلك المنفذ الموجّه بدل اسم مضيف Tailscale:
>
> ```bash
> ssh -N -o ExitOnForwardFailure=yes \
>   -L 127.0.0.1:18790:127.0.0.1:18789 \
>   openclaw@gateway-host
> ```

### Option A: The macOS App (الخيار أ: تطبيق macOS)

1. افتح تطبيق OpenClaw وانتقل إلى **الإعدادات → الاتصال**.
2. اختر **بعيد (مضيف آخر)**.
3. اختر **مباشر (ws/wss)**.
4. أدخل عنوان gateway لديك، مستخدمًا `wss://`: <code>wss://gateway-host.your-tailnet.ts.net</code>
5. أدخل بيانات اعتماد gateway.
6. شغّل اختبار الاتصال.

استخدم **الاتصال البعيد الأساسي** لعلاقة node. أما إضافة لوحة تحكم محفوظة للبوابة فأمر مختلف؛ فهي تحفظ واجهة التحكم (Control UI) في المفضلة فقط ولا تجعل جهاز Mac عقدة.

### Option B: A Headless Node (الخيار ب: عقدة بلا واجهة)

1. ثبّت أداة سطر الأوامر (CLI) دون تشغيل التهيئة الأولية. فأنت تثبّت مضيف عقدة، لا بوابة ثانية: <code><span class="line"><span style="color:#82AAFF;font-style:italic">curl</span><span style="color:#82AAFF"> -fsSL</span><span style="color:#82AAFF"> -o</span><span style="color:#ECC48D"> openclaw-install.sh</span><span style="color:#ECC48D"> https://openclaw.ai/install.sh</span></span>
<span class="line"><span style="color:#82AAFF;font-style:italic">less</span><span style="color:#ECC48D"> openclaw-install.sh</span></span>
<span class="line"><span style="color:#82AAFF;font-style:italic">bash</span><span style="color:#ECC48D"> openclaw-install.sh</span><span style="color:#82AAFF"> --no-onboard</span></span></code>
2. في صفحة **الأجهزة (Devices)** في gateway (**الإعدادات → الأجهزة** في واجهة التحكم)، أنشئ رابط إعداد. يبدو مثل `oc-pair://<setup-code>`. تحذير: تعامل مع رابط الإعداد كأنه كلمة مرور. لا تلصقه في الدردشة ولا تُدرجه في أي commit.
3. شغّل node في الواجهة الأمامية باستخدام ذلك الرابط: <code><span class="line"><span style="color:#82AAFF;font-style:italic">openclaw</span><span style="color:#ECC48D"> node</span><span style="color:#ECC48D"> run</span><span style="color:#82AAFF"> --pair</span><span style="color:#D9F5DD"> "</span><span style="color:#ECC48D">oc-pair://&lt;setup-code&gt;</span><span style="color:#D9F5DD">"</span><span style="color:#82AAFF"> --display-name</span><span style="color:#D9F5DD"> "</span><span style="color:#ECC48D">MacBook</span><span style="color:#D9F5DD">"</span></span></code>
4. بعد أن ينجح اتصال الواجهة الأمامية، ثبّتها كخدمة في الخلفية. استخدم اسم المضيف والمنفذ وإعدادات TLS نفسها لتطابق الاتصال المحفوظ: <code><span class="line"><span style="color:#82AAFF;font-style:italic">openclaw</span><span style="color:#ECC48D"> node</span><span style="color:#ECC48D"> install</span><span style="color:#82AAFF"> --host</span><span style="color:#ECC48D"> gateway-host.your-tailnet.ts.net</span><span style="color:#82AAFF"> --port</span><span style="color:#F78C6C"> 443</span><span style="color:#82AAFF"> --tls</span><span style="color:#82AAFF"> --display-name</span><span style="color:#D9F5DD"> "</span><span style="color:#ECC48D">MacBook</span><span style="color:#D9F5DD">"</span></span>
<span class="line"><span style="color:#82AAFF;font-style:italic">openclaw</span><span style="color:#ECC48D"> node</span><span style="color:#ECC48D"> start</span></span>
<span class="line"><span style="color:#82AAFF;font-style:italic">openclaw</span><span style="color:#ECC48D"> node</span><span style="color:#ECC48D"> status</span></span></code>

اترك `--commands` معطّلًا في الوقت الحالي. فهو يضيّق مجموعة الأوامر المعلنة، لكنه يعطّل أيضًا نشر المهارات وأدوات الإضافات وخوادم MCP واستخدام الحاسوب واستضافة العمال.

## Step 4: Approve the Node (الخطوة 4: وافق على العقدة)

الاتصال ليس كالثقة. فهناك موافقتان منفصلتان:

| الموافقة | ما تقرره |
| --- | --- |
| موافقة الجهاز | هل يُسمح لهوية هذا الجهاز بالاتصال أصلًا؟ |
| موافقة الأوامر | أي القدرات المعلنة يُسمح لها بتقديمها؟ |

حين تطلب node قدراتها، سترى مطالبة مثل هذه.

![مطالبة «السماح بقدرات هذه العقدة» التي تسرد اسم العقدة والوصول المطلوب والقدرات والأوامر، مع أزرار «ليس الآن» و«رفض» و«الموافقة على العقدة»](/images/kinney/ca7384a348b9f784.webp)

اقرأها قبل أن تنقر أي شيء:

- **اسم node ونظامها** في الأعلى ينبغي أن يطابقا الجهاز الذي قصدت اقترانه.
- **الوصول المطلوب** هو العنوان الأبرز. و«يستطيع تشغيل أوامر النظام» هو الأهم، وهو سبب مجيء الخطوة 2 أولًا.
- **قائمة القدرات** (اللوحة، والتقاط الشاشة، والمتصفح، ونقل الملفات، وMCP، وما إلى ذلك) هي ما تطلبه node *لتقديمه*.
- **قائمة الأوامر** في الأسفل هي المجموعة الدقيقة من العمليات التي تعلنها.

هذه ادعاءات، لا منح. فالقدرة لا تعمل إلا عند تقاطع ما تعلنه node، وما توافق عليه أنت، وسياسة gateway، وسياسة التنفيذ المحلية لديك، وما يسمح به macOS. اختر **الموافقة على node** للمتابعة، أو **رفض** إذا أردت الرفض، أو **ليس الآن** للبت لاحقًا.

يمكنك فعل الشيء نفسه من سطر أوامر gateway. فمعرّفا الطلب مختلفان، لذا انسخ المعرّف الصحيح في كل مرة:

```bash
openclaw devices list
openclaw devices approve "<device-request-id>"
# reconnect the node, then:
openclaw nodes pending
openclaw nodes approve "<node-request-id>"
```

بعض مسارات التسجيل توافق على المرحلتين نيابة عنك، فلا تتفاجأ إن رأيت مطالبة واحدة فقط. وإن طلبت node لاحقًا قدرات إضافية، فتوقع أن يُطلب منك الموافقة مرة أخرى.

## Step 5: Verify the Connection (الخطوة 5: تحقق من الاتصال)

على gateway، تأكد من أن node متصلة، وانظر فيما وُوفق عليه:

```bash
openclaw nodes status
openclaw nodes describe --node "<node-id>"
```

حين تشير إلى عقدة في الإعدادات، استخدم **معرّف node (node ID)** لا اسمها المعروض.

تعرض واجهة التحكم الصورة نفسها تحت **الإعدادات → الأجهزة**: كل جهاز مقترن، وما إذا كان متصلًا، والقدرات التي تقدّمها node. وزر **اقتران جهاز** في أعلى تلك الصفحة هو نقطة بدء الاقترانات الجديدة.

![أعلى صفحة الأجهزة في إعدادات OpenClaw، مع عدد الأجهزة المقترنة وزر اقتران جهاز](/images/kinney/4a7a797fb91997f3.webp)

ثم تحقق من أن جهاز Mac يملك الأدوات التي تتوقعها. فهذا يبحث عن الملفات التنفيذية دون تشغيلها:

```bash
openclaw nodes invoke --node "<node-id>" --command system.which \
  --params '{"bins":["git","node","bun"]}'
```

إن اخترت التطبيق وأردت ميزات أصلية، فسيطلب macOS أيضًا أذوناته الخاصة لميزات مثل التقاط الشاشة. امنح فقط ما تنوي استخدامه. فالاتصال السليم لا يقول شيئًا عن مدى توفّر تلك الميزات.

## Step 6: Send Work to the Node on Purpose (الخطوة 6: أرسل العمل إلى العقدة عن قصد)

اقتران عقدة **لا** يرسل الأوامر إليها. فبشكل افتراضي، لن يختار `host=auto` node نيابة عنك. لتشغيل شيء على جهاز Mac، صرّح بذلك:

```
/exec host=node security=allowlist node=<node-id>
```

لجعل node الافتراضية لجلسة ما، اضبط `tools.exec.host=node`. وإن كان بإمكان أكثر من عقدة تشغيل الأوامر، فاختر هدفًا لكل نداء أو اربط التنفيذ بعقدة واحدة.

الهدف غير المتصل **يُرفض ولا يُعاد توجيهه**. فإن كان جهاز Mac لديك نائمًا، يفشل الأمر بدلًا من أن يعمل بهدوء على الخادم. وهذا ما تريده.

> **هل تريد وكيل برمجة على جهاز Mac لديك؟**
>
> node المقترنة لا تجعل ACP يعمل عليها. فأُطر ACP تعمل على مضيف gateway. أما Codex الأصلي فيستطيع استخدام عقدة، ويغطي [ACP وعقد Mac](https://stevekinney.com/courses/openclaw/acpx-runtime-plugin#acp-and-mac-nodes) ما ينجح وما لا ينجح.

## Step 7: Run an Acceptance Test (الخطوة 7: شغّل اختبار قبول)

فحص الاتصال لا يكفي. أثبت أن نمط الفشل يعمل أيضًا:

1. اطلب من الوكيل شيئًا يحتاج إلى جهاز Mac، مثل سرد مجلد على حاسوبك المحمول. ينبغي أن ينجح.
2. افصل جهاز Mac عن قصد: أغلق التطبيق، أو أوقف خدمة node، أو أطفئ Tailscale.
3. اطلب مهمة تحتاج إلى gateway وحدها. ينبغي أن تعمل رغم ذلك.
4. اطلب مهمة جهاز Mac مرة أخرى. ينبغي أن يخبرك الوكيل بأن node غير متاحة بدلًا من الرجوع إلى جهاز آخر.

سجل اقتران محفوظ لا يعني أن node متصلة الآن، لذا صمّم سير عملك ليبلّغ عن عقدة مفقودة بدلًا من افتراض وجودها.

## Troubleshooting (استكشاف الأخطاء وإصلاحها)

| العرَض | أول ما تتحقق منه |
| --- | --- |
| تعذّر على جهاز Mac الاتصال | سلامة gateway، ونقطة النهاية، وTailscale، والمصادقة |
| تعمل واجهة التحكم لكن ميزات Mac لا تعمل | ما إذا كانت node متصلة، وأي الأوامر وافقت عليها |
| يُنفَّذ أمر على الخادم | مضيف `exec` واختيار node |
| يُرفض أمر ما | سياسة أدوات gateway، والموافقات المحلية، وتجاوزات الجلسة |
| يفشل التقاط الشاشة أو التحكم بالحاسوب | أذونات macOS |

تغطي هذه الأوامر معظم التحقيقات:

```bash
openclaw gateway status
openclaw nodes status
openclaw nodes pending
openclaw logs --follow
```

## Removing a Node (إزالة عقدة)

لإبطال عقدة، شغّل هذا على gateway:

```bash
openclaw nodes remove --node "<node-id>"
```

هذا يبطل دور `node` للجهاز ويقطع جلسات دور node الخاصة به. وإن كان الجهاز نفسه يحمل أدوارًا أخرى، فتلك تحتاج إلى إبطال منفصل.

> **الأوامر والأعلام تتغير**
>
> الأعلام أعلاه تطابق OpenClaw `2026.9.8`. وإن لم يتصرف أمر بالطريقة الموصوفة هنا، فشغّله مع `--help` وتحقق من [توثيق OpenClaw](https://docs.openclaw.ai/).
