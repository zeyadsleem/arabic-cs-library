---
title: "Connecting to Your OpenClaw Securely with Tailscale (الاتصال بـ OpenClaw بأمان عبر Tailscale)"
lang: ar
source: "https://stevekinney.com/courses/openclaw/connecting-securely-with-tailscale"
---

حين تصبح **gateway (البوابة)** مقيمة على جهاز آخر، تحتاج إلى طريقة للوصول إليها. والخيارات البديهية ليست جيدة. ففتح منفذ إلى الإنترنت يدعو الغرباء إلى تجربة بيانات اعتمادك، ونفق SSH يعني إعداده على كل حاسوب محمول، وهو ليس خيارًا على الإطلاق على الهاتف.

يمنحك [Tailscale](https://tailscale.com/) خيارًا ثالثًا. فهو يبني شبكة خاصة (**tailnet**) من الأجهزة التي تسجّل الدخول منها، ويستطيع OpenClaw أن ينشر gateway على تلك الشبكة وحدها دون سواها. والنتيجة هي ما يُسمّى غالبًا إعداد «صفر منافذ مفتوحة»:

- gateway تستمع فقط على الواجهة المحلية (loopback) (`127.0.0.1`).
- لا شيء مرتبط بـ `0.0.0.0` ولا شيء يُعاد توجيه منافذه.
- لا توجد قاعدة جدار ناري للاتصالات الواردة تحتاج إلى صيانة.
- تحصل على عنوان HTTPS واحد ثابت، `https://<host>.<tailnet>.ts.net`، يعمل من جهاز Mac لديك وهاتفك وأي [عقدة مقترنة](https://stevekinney.com/courses/openclaw/connecting-a-remote-node).

الجانب المتعلق بـ OpenClaw في هذا (`gateway.tailscale.*`) مبنيّ في النواة (core)، لذا لا توجد إضافة (plugin) تحتاج إلى تثبيت. أما أداة `tailscale` عبر سطر الأوامر (CLI) والخادم الخفي (daemon) فهما برنامجان منفصلان تثبّتهما بنفسك.

> **هل تستضيف على Railway؟**
>
> لا يستطيع [Railway](https://railway.com/?referralCode=kinney) تشغيل Tailscale إلى جانب gateway، لذا يحتاج إلى ترتيب مختلف. راجع [تشغيل OpenClaw على Railway مع Tailscale](https://stevekinney.com/courses/openclaw/running-openclaw-on-railway-with-tailscale).

## Serve vs. Funnel (Serve مقابل Funnel)

يملك Tailscale طريقتين لنشر خدمة، والخلط بينهما هو الخطأ الأكثر شيوعًا.

|  | Serve | Funnel |
| --- | --- | --- |
| من يستطيع الوصول إليه | أجهزة شبكة tailnet الخاصة بك فقط، وفقًا لسياستك | **أي شخص على الإنترنت العام** |
| المصادقة التي يحتاجها OpenClaw | رمز (token)، أو كلمة مرور، أو وسيط موثوق | كلمة مرور، مفروضة (فلن يبدأ بدونها) |
| هل هو المناسب هنا؟ | **نعم، هذا هو الافتراضي** | نادرًا، وفقط عن قصد |

> **استخدم Serve لا Funnel**
>
> يضع Funnel واجهة التحكم (Control UI) في بوابتك على الإنترنت العام خلف كلمة مرور مشتركة واحدة. ومن يملك تلك الكلمة يحصل على صلاحية مشغّل كاملة. وكل ما في هذا الدرس يستخدم Serve.

## Before You Start (قبل أن تبدأ)

ستحتاج إلى:

- بوابة تستطيع تسجيل الدخول إليها (خادم VPS، أو خادم منزلي، أو جهاز Mac آخر).
- [حساب Tailscale](https://login.tailscale.com/).
- Tailscale مثبّت على **كلٍّ** من مضيف gateway وكل جهاز تريد الاتصال منه.

## Step 1: Install Tailscale on the Gateway Host (الخطوة 1: ثبّت Tailscale على مضيف البوابة)

يجب تثبيت Tailscale **وتسجيل الدخول إليه** على الجهاز الذي تشغّل عليه gateway. على مضيف Linux:

```bash
curl -fsSL https://tailscale.com/install.sh | sudo sh
sudo tailscale up
```

تطبع `tailscale up` رابط تسجيل دخول. افتحه في متصفح ووافق على الجهاز.

إن أردت اسمًا متوقّعًا للجهاز، وSSH الخاص بـ Tailscale لتتمكن من إدارة الجهاز دون كشف المنفذ 22، فاستخدم هذا البديل بدلًا من ذلك:

```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up --ssh --hostname=openclaw
```

على جهاز Mac، ثبّت تطبيق Tailscale وسجّل الدخول. يجد OpenClaw أداة سطر الأوامر داخل حزمة التطبيق (app bundle) بنفسه، فلا حاجة إلى إضافتها إلى `PATH` لديك.

## Step 2: Turn On MagicDNS and HTTPS Certificates (الخطوة 2: فعّل MagicDNS وشهادات HTTPS)

في [وحدة تحكم إدارة Tailscale](https://login.tailscale.com/admin)، تأكد من أن كليهما مفعّل:

1. **MagicDNS**، لتحصل الأجهزة على أسماء مثل `openclaw.your-tailnet.ts.net`.
2. **HTTPS certificates (شهادات HTTPS)**، تحت **DNS → HTTPS certificates**. يستخدمها Tailscale لمنح gateway شهادة حقيقية.

## Step 3: Make Sure the Gateway Requires Authentication (الخطوة 3: تأكد من أن البوابة تتطلب المصادقة)

لا يمكن الجمع بين Serve و`gateway.auth.mode: "none"`. تحقق من أن لديك رمزًا (وهو الافتراضي)، أو كلمة مرور، أو مصادقة عبر وسيط موثوق مضبوطة. وإن لم يكن لديك رمز بعد، فولّد واحدًا:

```bash
openclaw doctor --generate-gateway-token
```

أو افعلها بنفسك:

```bash
openssl rand -hex 32
```

استخدم قيمة عشوائية طويلة. فالتدقيق الأمني يبلّغ عن الأسرار الأقصر من 24 حرفًا، ويرفض بدء التشغيل الرموز الفارغة، والسلاسل الحرفية `undefined` و`null`، والعناصر النائبة في الأمثلة.

فضّل متغير البيئة `OPENCLAW_GATEWAY_TOKEN` على كتابة السر في ملف الإعدادات، حتى لا ينتهي به الأمر في مستودع أبدًا.

## Step 4: Point the Gateway at Tailscale Serve (الخطوة 4: وجّه البوابة إلى Tailscale Serve)

على مضيف gateway:

```bash
openclaw config set gateway.bind loopback
openclaw config set gateway.tailscale.mode serve
openclaw gateway restart
```

هذا هو الإعداد كله. وإن كنت تفضّل تعديل `~/.openclaw/openclaw.json` مباشرة، فهو يبدو هكذا:

```json5
{
  gateway: {
    bind: 'loopback',
    tailscale: { mode: 'serve' },
  },
}
```

خلف الكواليس، يطلب OpenClaw من Tailscale تقديم HTTPS على المنفذ `443` وتمريره عبر وسيط (proxy) إلى مستمع محلي خاص تملكه gateway. يُنهي Tailscale اتصال TLS؛ ولا تواجه gateway الشبكة مباشرة أبدًا. ويبقى المستمع العادي على `127.0.0.1:18789` للبرامج على الجهاز نفسه.

> **قد يكون الطلب الأول بطيئًا**
>
> قد يستغرق أول طلب HTTPS بعد تفعيل Serve بعض الوقت لأن الشهادة قيد الإصدار. دعه يكتمل ثم حاول مجددًا.

## Step 5: Allow Your Devices to Reach the Gateway (الخطوة 5: اسمح لأجهزتك بالوصول إلى البوابة)

يطيع Serve سياسة الوصول في شبكة tailnet لديك. وإن لم تسمح سياستك بذلك، يعمل العنوان على مضيف gateway **بينما تنتهي المهلة بصمت في كل مكان آخر**. وهذا هو السبب الأول وراء عبارة «لا يعمل».

في وحدة تحكم الإدارة، افتح **ضوابط الوصول (Access Controls)** واسمح لأجهزتك بالوصول إلى مضيف gateway على منفذ TCP `443`. وبصيغة المنح (grants) الحديثة، أضف مدخلًا إلى مصفوفة `grants` الموجودة:

```json5
// Tailscale policy files are HuJSON, so these // comments are valid
{ src: ['autogroup:member'], dst: ['<gateway-host-or-ip>'], ip: ['tcp:443'] }
```

وعلى سياسة أقدم بنمط ACL، أضف هذا إلى مصفوفة `acls` بدلًا من ذلك:

```json5
{ action: 'accept', src: ['autogroup:member'], dst: ['<gateway-host-or-ip>:443'] }
```

يعني `autogroup:member` كل من على شبكة tailnet لديك. وإن شاركها آخرون، فضيِّق `src` إلى مستخدم أو مجموعة أو وسم محدّد يغطي فقط الأجهزة التي ينبغي أن تملك الوصول.

## Step 6: Verify It Worked (الخطوة 6: تحقق من نجاح الأمر)

أولًا، على مضيف gateway، تحقق من وجود المسار:

```bash
tailscale serve status
```

ينبغي أن ترى مسار HTTPS للعنوان `https://<host>.<tailnet>.ts.net` يمرّ عبر وسيط إلى منفذ محلي خاص تملكه gateway. تلك هي النتيجة المتوقعة. وهو **لا** يشير مباشرة إلى المنفذ 18789.

بعد ذلك، من جهاز **مختلف** على شبكة tailnet لديك:

```bash
curl -sS -o /dev/null -w '%{http_code}\n' https://<host>.<tailnet>.ts.net/
```

ينبغي أن تحصل على `200`. وإن انتهت المهلة من أجهزة أخرى بينما يعمل على مضيف gateway، فارجع إلى الخطوة 5.

وأخيرًا، أثبت أن gateway لم تفتح منفذًا خاصًا بها:

```bash
lsof -nP -iTCP:18789 -sTCP:LISTEN
```

يجب أن يكون المستمع على `127.0.0.1:18789`. وإن رأيت `0.0.0.0`، أو عنوان شبكة محلية (LAN)، أو عنوان tailnet، فقد ذهبت خاصية صفر المنافذ المفتوحة بالفعل. وعلى Linux يمكنك أيضًا سرد كل ما يستمع خارج الواجهة المحلية:

```bash
sudo ss -tlnp | grep -v '127.0.0.1\|::1'
```

## Step 7: Connect Your Devices (الخطوة 7: صِل أجهزتك)

كل شيء يستخدم العنوان نفسه. افتحه في متصفح للوصول إلى واجهة التحكم (Control UI):

```
https://<host>.<tailnet>.ts.net
```

وبالنسبة للعملاء الذين يتحدثون WebSocket، بدّل المخطّط (scheme):

```
wss://<host>.<tailnet>.ts.net
```

- **تطبيق macOS:** اذهب إلى **الإعدادات (Settings) → الاتصال (Connection) → بعيد (Remote — مضيف آخر) → مباشر (Direct — ws/wss)** وأدخل عنوان `wss://`.
- **تطبيقا iOS وAndroid:** وجّههما إلى عنوان `wss://` نفسه. فليس فيهما خيار نفق SSH، ما يجعل Serve الطريقة العملية للوصول إلى بوابة بعيدة من هاتف.
- **العُقد المقترنة:** تستخدم العُقد نقطة نهاية WebSocket نفسها في gateway، لذا هذا هو العنوان الذي ستدخله في [الاتصال بـ OpenClaw بعيد كعقدة مقترنة](https://stevekinney.com/courses/openclaw/connecting-a-remote-node).

ما زال كل جهاز جديد يحتاج إلى هويته الخاصة وإلى موافقة. فالشبكة الخاصة توصل الجهاز إلى الباب الأمامي، لكنها لا تتخطى القفل.

## Optional: Sign In with Your Tailscale Identity (اختياري: سجّل الدخول بهوية Tailscale)

مع Serve، يستطيع OpenClaw أن يتعرّف على هويتك من Tailscale نفسه بدل طلب الرمز المشترك في كل مرة. فهو يفحص الطلب مقابل الخادم الخفي المحلي لـ Tailscale (`tailscale whois`)، لذا لا يستطيع أي عميل تزوير الهوية.

هذا مفعّل افتراضيًا عندما تستخدم Serve مع مصادقة الرمز، ويتحكم فيه `gateway.auth.allowTailscale`. وهو أضيق مما يبدو:

- يغطي تسجيل الدخول إلى واجهة التحكم فقط.
- نقاط نهاية HTTP API (`/v1/*`، و`/tools/invoke`، و`/api/channels/*`) **لا** تستخدمه أبدًا. فهي تتبع دائمًا المصادقة المضبوطة لديك.
- لا يحل محل هوية الجهاز. فالمتصفح الذي يملك هوية جهاز بالفعل يمكنه تخطي رمز الاقتران (pairing code) لمرة واحدة، لكن العملاء الذين لا يملكونها يُرفضون رغم ذلك، واتصالات العُقد (nodes) يجب أن تُقترن كذلك.

وهو يفترض أيضًا أنك تثق بمضيف gateway. وإن كان يمكن لشيفرة غير موثوقة أن تعمل على ذلك الجهاز، فأوقفه واطلب الرمز أو كلمة المرور:

```bash
openclaw config set gateway.auth.allowTailscale false
```

## Audit Your Exposure (دقّق في مدى تعرّضك)

شغّل التدقيق المدمج، ثم تحقق مجددًا من جهة Tailscale:

```bash
openclaw security audit
tailscale serve status --json
lsof -nP -iTCP:18789 -sTCP:LISTEN
```

ينبغي أن يُبلّغ `openclaw status` عن تعرّض Tailscale بالقيمة `serve` (أو `off`)، وليس `funnel` أبدًا. ووجود Funnel عام أو ربط على شبكة محلية (LAN) نتيجة يطلب منك التدقيق إصلاحها فورًا.

## Troubleshooting (استكشاف الأخطاء وإصلاحها)

| العرَض | أول ما تفحصه |
| --- | --- |
| يعمل العنوان على مضيف gateway وليس في مكان آخر | سياسة الوصول إلى TCP `443` من الخطوة 5 |
| تفشل gateway في البدء مع Serve | وضع المصادقة ليس `none`، والخادم الخفي لـ Tailscale يعمل ومسجَّل الدخول |
| يتوقف الطلب الأول دون استجابة | إصدار الشهادة. انتظر ثم أعد المحاولة |
| لا يُتعرَّف على `tailscale serve` | حدّث Tailscale. فقد تغيّرت أداة Serve في الإصدار 1.52 |
| `proxy_attribution_required` | أنت تشغّل مسار `tailscale serve` خاصًا بك. راجع الملاحظة أدناه |

> **دع OpenClaw يدير Serve**
>
> ضبط `gateway.tailscale.mode` على `serve` يتيح لـ OpenClaw إعداد Tailscale بنفسه. وإن وجّهت بدلًا من ذلك مسار `tailscale serve` *الخاص بك* إلى مستمع gateway العادي، سيعامله OpenClaw كوسيط موثوق عام: ستحتاج إلى ضبط `gateway.trustedProxies` بضيق، والتأكد من أن الوسيط يكتب فوق `X-Forwarded-For`، والإبقاء على مصادقة الرمز أو كلمة المرور. ولا ينطبق هناك تسجيل الدخول بهوية Tailscale. وإن لم يكن لديك سبب، فدع OpenClaw يقوم بذلك.

وهناك أمران آخران يستحقان المعرفة:

- **`mode: "off"` لا يوقف Tailscale.** فهو يعني فقط أن OpenClaw لا يدير Serve أو Funnel. ويستمر الخادم الخفي، وأي مسار أنشأته بنفسك، في العمل. افحص `tailscale serve status` بدل الوثوق بالإعدادات.
- **ترتيب الإقلاع.** إذا بدأت gateway قبل أن يتصل الخادم الخفي لـ Tailscale، فإنها تنتظر حتى 90 ثانية قبل أن تستسلم.

> **الأوامر والأعلام تتغير**
>
> يطابق هذا الدرس OpenClaw `2026.9.8`. وإن لم يتصرف شيء كما هو موصوف، فشغّل الأمر مع `--help` واطّلع على [وثائق OpenClaw](https://docs.openclaw.ai/gateway/tailscale).
