---
title: "The ACPX Runtime Plugin (إضافة ACPX لبيئة التشغيل)"
lang: ar
source: "https://stevekinney.com/courses/openclaw/acpx-runtime-plugin"
---

يستطيع OpenClaw أن يفعل الكثير بمفرده، لكن أفضل من ينفّذ مهمة ما قد يكون وكيلًا آخر تمامًا: Claude Code يعيد هيكلة مستودع، أو Codex يعمل على إصلاح خطأ، أو Gemini CLI يقرأ قاعدة شيفرة. لا تريد أن تعيد بناء هذه الأدوات بنفسك، بل تريد أن **يُسلّم OpenClaw المهمة إليها** ويتتبّع النتيجة.

هذا ما تفعله إضافة `@openclaw/acpx`. إنها **backend (الخلفية)** (backend) الرسمية التي تتيح لـ OpenClaw تشغيل وكيل برمجة خارجي (يُسمّى **harness**) وإدارته كـ **session (جلسة)**.

## What ACP Is (ما هو ACP)

‏**ACP** هو بروتوكول عميل الوكيل (Agent Client Protocol)، وهو طريقة قياسية ليتحدّث برنامج مع وكيل. وفي OpenClaw يشير هذا الاسم إلى اتجاهين متعاكسين، والاسم المشترك بينهما يسبّب الالتباس:

| الاتجاه | ما يعنيه | الأمر |
| --- | --- | --- |
| **OpenClaw → harness** | يشغّل OpenClaw وكيل برمجة خارجيًا ويشرف عليه | `/acp spawn` |
| **المحرّر → OpenClaw** | يستخدم محرّر يدعم ACP برنامج OpenClaw كوكيل له | `openclaw acp` |

يتناول هذا الدرس الاتجاه الأول، أي **الصادر**. وإضافة ACPX هي القطعة التي تجعله يعمل. وفي حالة Claude Code تبدو المنظومة كاملة هكذا:

```
OpenClaw ACP session control  →  ACPX plugin  →  Claude ACP adapter  →  Claude Code
```

يشرف OpenClaw على العمل ويكشف أدوات التحكّم. أما التنفيذ الفعلي فيقوم به الـ harness، مستخدمًا أدواته الخاصة وأذوناته الخاصة وتسجيل دخوله الخاص.

### ACP Isn’t a Subagent (لا يُعدّ ACP وكيلًا فرعيًا)

يمتلك OpenClaw أيضًا **وكلاء فرعيين** أصليين يعملون داخل بيئة تشغيل OpenClaw نفسها. وهي تبدو مشابهة، لأن كليهما يستخدم أداة التشغيل نفسها، لكنهما شيئان مختلفان:

|  | session ACP | وكيل فرعي أصلي |
| --- | --- | --- |
| تعمل على | harness خارجي، عبر خلفية | بيئة تشغيل OpenClaw نفسها |
| مفتاح الـ session | `agent:<agentId>:acp:<uuid>` | `agent:<agentId>:subagent:<uuid>` |
| تُتحكَّم بـ | `/acp ...` | `/subagents ...` |
| تُشغَّل بـ | `sessions_spawn` مع `runtime: "acp"` | `sessions_spawn` (الافتراضي) |

استخدم ACP عندما يكون المنفّذ الذي تريده harness خارجيًا تحديدًا. واستخدم وكيلًا فرعيًا عندما تريد مجرد تفويض محدود داخل OpenClaw. ويتناول [الوكلاء الفرعيون والتنسيق](https://stevekinney.com/courses/openclaw/subagents-and-orchestration) هذه الحالات.

وهناك أمر آخر ينبغي ألا تخلط فيه: اختيار طراز `openai/gpt-*` يشغّل وكيلك على بيئة تشغيل Codex الأصلية في OpenClaw، لا على Codex عبر ACP، وتسمية طراز باسم harness ما لا تجعل شيئًا ما يعمل عبر ACP. وبالنسبة إلى Codex على وجه الخصوص، فإن إضافة Codex الأصلية في OpenClaw هي الافتراضي، أما Codex عبر ACP فهو البديل الصريح، ويُختار عبر `runtime: "acp"` و`agentId: "codex"`.

## Step 1: Install and Enable the Plugin (الخطوة 1: ثبّت الإضافة وفعّلها)

```bash
openclaw plugins install @openclaw/acpx
openclaw config set plugins.entries.acpx.enabled true
```

إذا كنت قد قيّدت الإضافات عبر `plugins.allow`، فيجب أن يكون `acpx` على القائمة. وإذا منعته عبر `plugins.deny`، أو أردت العودة إلى plugin المضمّنة بدلًا من بناء محلي، فشغّل الأمرين أعلاه مرة أخرى.

## Step 2: Check That the Backend Is Healthy (الخطوة 2: تحقّق من سلامة الخلفية)

من أي دردشة مع وكيلك، شغّل:

```
/acp doctor
```

يخبرك بما إذا كانت backend مفعّلة وسليمة. ويخبرك أيضًا إذا كان `acpx` غائبًا عن `plugins.allow`، أو إذا فشل محوّل (adapter) في التنزيل أو التشغيل.

وهذا شكل تثبيت سليم على بوابة جديدة، قبل تشغيل أي session (المعرّفات مختصرة):

```
configuredBackend: acpx
activeRuntimeSessions: 0
runtimeIdleTtlMs: 0
evictedIdleRuntimes: 0
activeTurns: 0
queueDepth: 0
turnLatencyMs: avg=0, max=0
turnCounts: completed=0, failed=0
errorCodes: (none)
registeredBackend: acpx
runtimeDoctor: ok (embedded ACP runtime ready)
runtimeDoctorDetail: agent=codex
runtimeDoctorDetail: command=/usr/local/bin/node /data/.openclaw/acpx/codex-acp-wrapper.mjs --openclaw-acpx-lease-id probe-<lease-id> --openclaw-gateway-instance-id <gateway-instance-id>
runtimeDoctorDetail: cwd=/data/.openclaw/workspace
runtimeDoctorDetail: protocolVersion=1
healthy: yes
capabilities: session/set_config_option, session/set_mode, session/status
```

وفي واجهة التحكّم (Control UI)، يظهر التقرير نفسه كردٍّ من وكيلك:

![دردشة في واجهة التحكّم يردّ فيها الوكيل على أمر acp doctor بتقرير خلفية ACPX، وينتهي بالعبارة healthy: yes](/images/kinney/3cc7484b0e0974f2.webp)

والأسطر التي تستحقّ القراءة:

- **`healthy: yes`** و<strong>`runtimeDoctor: ok`</strong> تعنيان أن OpenClaw شغّل محوّلًا وأكمل مصافحة البروتوكول. وهذا هو السطر الذي تبحث عنه.
- **`registeredBackend: acpx`** يؤكّد أن plugin هي backend النشطة.
- **`agent=codex`** هو الـ harness الذي استخدمه فحص السلامة. وهو وكيل التحقّق (probe agent)، وافتراضيًا يكون أول عنصر في `acp.allowedAgents`، أو `codex` إذا لم تضبط أي عنصر. والنتيجة السليمة تخبرك عن ذلك المحوّل وحده. وللفحص من harness آخر، اضبط `probeAgent` (انظر الخطوة 4).
- **`command=…/codex-acp-wrapper.mjs`** هو سكربت تشغيل صغير أنشأته ACPX داخل مجلد حالة البوابة. وعلى قالب [Railway](https://railway.com/?referralCode=kinney) يكون هذا المجلد `/data/.openclaw`، وهو موجود على وحدة التخزين (volume).
- **العدّادات** (`activeRuntimeSessions` و`turnCounts` و`errorCodes` وما شابهها) كلها صفر لأن شيئًا لم يُشغَّل بعد. وهي الطريقة التي سترى بها النشاط لاحقًا.

لا يُثبت الفحص النظيف أن الـ harness مسجّل الدخول. إنه يُثبت أن المحوّل يبدأ ويتحدّث بروتوكول ACP. أما تسجيل الدخول الغائب أو المنتهي فيظهر عند تشغيل دورة حقيقية (turn)، وهذا بالضبط ما تهدف إليه التمارين أدناه.

## Step 3: Pick a Harness (الخطوة 3: اختر harness)

لكل harness معرّف تمرّره عند تشغيل session. وهذه أكثرها احتمالًا للاستخدام:

| المعرّف | harness |
| --- | --- |
| `claude` | Claude Code |
| `codex` | Codex CLI |
| `gemini` | Gemini CLI |
| `copilot` | GitHub Copilot CLI |
| `cursor` | Cursor CLI |
| `opencode` | OpenCode |
| `openclaw` | جسر ACP الخاص بـ OpenClaw |

وهناك الكثير غيرها (Droid وKimi وKiro وQwen Code وغيرها). والقائمة الكاملة موجودة في وثائق plugin.

وبضعة أمور ينبغي معرفتها عن هذه الـ harnesses:

- **تنزّل ACPX المحوّلات نيابةً عنك.** فمحوّلات ACP الخاصة بـ Claude وCodex تُجلب عبر `npx` عند أول استخدام، فلا تثبّتها يدويًا. وإذا فشل التنزيل، أخبرك `/acp doctor` بذلك.
- **يجب أن يعمل الـ harness نفسه على مضيف البوابة.** فـ ACP ليس سوى البروتوكول؛ فهو لا يثبّت Claude Code ولا يسجّل دخولك. ويجب أن تكون واجهة سطر الأوامر (CLI) موجودة ومُوثَّقة على الجهاز (وتحت حساب نظام التشغيل) الذي يشغّل البوابة.
- **معرّفات الطرازات غير قابلة للنقل.** فالطراز الموجود في Claude Code ليس بالضرورة صالحًا في Codex، لذا تحقّق من الطراز مقابل الـ harness الذي اخترته.

## Step 4: Configure ACP (الخطوة 4: اضبط ACP)

هناك طبقتان من الإعدادات. الأولى هي كتلة `acp` الأساسية، وهي التي تفعّل الميزة وتحدّد أي harnesses مسموح بها:

```json5
{
  acp: {
    enabled: true,
    backend: 'acpx',
    defaultAgent: 'codex',
    allowedAgents: ['claude', 'codex', 'gemini', 'opencode'],
  },
}
```

يستحق `allowedAgents` أن تضبطه. إنه قائمة السماح بالـ harnesses التي يجوز لـ OpenClaw تشغيلها، بحيث لا تكشف إلا ما ثبّتّه فعلًا وتريد استخدامه.

أما الطبقة الثانية فتقع تحت `plugins.entries.acpx.config`. وهذه هي المفاتيح المهمة:

| المفتاح | الافتراضي | ما يفعله |
| --- | --- | --- |
| `permissionMode` | `approve-reads` | ما يجوز للـ harness فعله دون سؤال. انظر أدناه. |
| `nonInteractivePermissions` | `fail` | ما يحدث عندما يظهر طلب موافقة لكن لا يمكن لأحد الإجابة عنه. |
| `timeoutSeconds` | `120` | الحد الأقصى لعمليات البدء والتحكّم. |
| `probeAgent` | أول وكيل مسموح، أو `codex` | الـ harness الذي يستخدمه فحص السلامة. |
| `agents.<id>.command` / `.args` | مدمج | تجاوز طريقة تشغيل الـ harness. |
| `pluginToolsMcpBridge` | معطّل | كشف أدوات الإضافات المثبّتة لجلسات ACP. |
| `openClawToolsMcpBridge` | معطّل | كشف بعض أدوات OpenClaw المدمجة (بدءًا بـ `cron`) لجلسات ACP. |

اضبطها عبر `openclaw config set`:

```bash
openclaw config set plugins.entries.acpx.config.timeoutSeconds 180
openclaw config set plugins.entries.acpx.config.probeAgent claude
```

### Permissions Are the Part to Think About (الأذونات هي الجزء الذي يستحقّ التفكير)

يأخذ `permissionMode` واحدة من ثلاث قيم:

| القيمة | السلوك |
| --- | --- |
| `approve-reads` | القراءة تلقائية. أما الكتابة وأوامر الصدفة فتحتاج إلى طلب موافقة. (الافتراضي) |
| `approve-all` | كل شيء تلقائي: كل عمليات كتابة الملفات وكل أوامر الصدفة. |
| `deny-all` | يُرفض كل طلب إذن. |

وهنا المفاجأة: session ACP **غير تفاعلية دائمًا**، لأنه لا توجد طرفية (terminal) يسألك فيها الـ harness. لذا مع الإعدادات الافتراضية، حين يريد الـ harness كتابة ملف أو تشغيل أمر لأول مرة، لن يوجد من يوافق عليه، فيُجهَض التشغيل بـ `PermissionPromptUnavailableError`.

ولديك بضع طرق للتعامل مع ذلك:

- **العمل للقراءة فقط** (مراجعة شيفرة، أو شرح وحدة، أو بحث) يعمل جيدًا مع الإعدادات الافتراضية.
- **الفشل اللطيف** عبر ضبط `nonInteractivePermissions` على `deny`. فتُرفض الأفعال المحظورة ويستمر الـ harness بدلًا من أن يُجهَض.
- **الكتابة والأوامر** تحتاج إلى `approve-all`. إنه إعداد «كسر الزجاج» للطوارئ، ويصنّفه `openclaw security audit` كخيار خطير، لذا تصرّف بحذر ووعي.

```bash
openclaw config set plugins.entries.acpx.config.permissionMode approve-all
```

وإذا استخدمته فعلًا، فحدّ من نطاق الضرر. وجّه الجلسات إلى نسخة مؤقتة قابلة للحذف أو شجرة عمل (worktree) عبر `cwd`، واجعل `acp.allowedAgents` قصيرة، ثم أعدها إلى `approve-reads` عند الانتهاء.

> **هذه الأذونات منفصلة عن موافقات OpenClaw**
>
> أذونات ACPX ليست هي نفسها [موافقات التنفيذ](https://stevekinney.com/courses/openclaw/security-and-approvals#layer-3-exec-approvals) الخاصة بـ OpenClaw، وليست إحداهما بديلًا عن الأخرى. فللـ harness نموذج أذونات خاص به، وتنعكس عليه أذونات ACPX. تحقّق مما منحته فعلًا في كل طبقة.

### The Tool Bridges Widen the Surface (جسور الأدوات توسّع سطح الهجوم)

افتراضيًا، لا تكون أدوات OpenClaw متاحة داخل الـ harness. ويغيّر `pluginToolsMcpBridge` ذلك عبر كشف كل أداة إضافة نشطة كخادم MCP. وهذا يضع تلك الأدوات في متناول وكيل خارجي، بحدّ الثقة نفسه الذي ينطبق على تشغيل الإضافات داخل OpenClaw نفسه. راجع ما هو مثبّت قبل تفعيله، ولا تجسر إلا ما يحتاجه سير العمل.

## Step 5: Start a Session (الخطوة 5: ابدأ جلسة)

من الدردشة، شغّل session بمعرّف الـ harness:

```
/acp spawn claude
```

ثم أضف أعلامًا (flags) للتحكّم في سلوكها:

| العلم | ما يفعله |
| --- | --- |
| `--mode oneshot\|persistent` | مهمة لمرة واحدة، أو session تستمر |
| `--cwd <absolute-path>` | مجلد العمل الذي يعمل فيه الـ harness |
| `--label <name>` | اسم يمكّنك من التمييز بين الجلسات |
| `--bind here\|off` | تثبيت المحادثة الحالية بالـ session |
| `--thread auto\|here\|off` | إنشاء خيط أو موضوع للجلسة أو استخدامه |

لا يمكن استخدام `--bind` و`--thread` في الأمر نفسه. على سبيل المثال:

```
/acp spawn codex --mode oneshot --thread off
/acp spawn codex --mode persistent --thread auto
/acp spawn codex --bind here
```

### One-Shot vs. Persistent (لمرة واحدة مقابل المستمرة)

- **الـ session لمرة واحدة** تنفّذ مهمة محدودة. ويملك الوكيل الأب النتيجة ويقرّر كيف يخبرك بها.
- **الـ session المستمرة** تُبقي الـ session حيّة بحيث تذهب الرسائل اللاحقة إلى الـ harness نفسه مع بقاء حالته سليمة. وهذا ما تريده لـ session برمجة متواصلة.

### Spawning From the Agent (التشغيل من الوكيل)

يستطيع وكيلك بدء هذه الجلسات بنفسه عبر أداة `sessions_spawn`:

```javascript
sessions_spawn({
  runtime: 'acp',
  agentId: 'claude',
  task: 'Review the open TODOs in src/ and summarize which are still relevant.',
  cwd: '/workspace/my-project',
  label: 'todo-review',
});
```

وهي تقبل هذه المعاملات: `task` و`runtime` و`agentId` و`thread` و`mode` و`cwd` و`label` و`resumeSessionId` و`streamTo` و`model` و`thinking`. وفي هذا الشكل، تكون `mode` إما `"run"` (الافتراضي، لمرة واحدة) أو `"session"` (مستمرة، وتتطلّب `thread: true`). واذكر `runtime: "acp"` صراحة دائمًا؛ فبدونها تحصل على وكيل فرعي أصلي.

ولاستئناف session harness سابقة بدلًا من البدء من جديد، مرّر معرّفها كـ `resumeSessionId`. ويعيد OpenClaw تشغيل تاريخ تلك الـ session، لكن فقط للمعرّفات التي تخصّ الطالب وتطابق backend والـ harness. ولا يُعدّ الاستئناف مثل إعادة تشغيل سياق OpenClaw كله داخل الـ harness.

### Binding a Conversation (ربط محادثة)

مع `--bind here` تُثبَّت الدردشة بـ session ACP. وكل ما ترسله يذهب إلى الـ harness، ويُعيد `/new` و`/reset` ضبطها في مكانها، ويزيل `/acp close` الربط. وتبقى عمليات الربط صالحة بعد إعادة تشغيل البوابة.

لا يعمل هذا إلا على القنوات التي تدعم ربط المحادثة الحالية. وفي غيرها يخبرك OpenClaw بأن ذلك غير مدعوم. أما الربط بـ *خيط* (`--thread`) فنطاقه أضيق: في وقت كتابة هذا الدرس يعني خيوط وقنوات Discord، وموضوعات Telegram (موضوعات المنتدى في المجموعات، وموضوعات الرسائل الخاصة). وإذا أردت أن تكون محادثة Telegram أو Discord دائمًا لـ harness معيّن، فيمكنك أيضًا جعل ذلك دائمًا في الإعدادات:

```json5
{
  agents: {
    ownership: 'explicit',
    entries: {
      claude: {
        runtime: {
          type: 'acp',
          acp: { agent: 'claude', backend: 'acpx', mode: 'persistent', cwd: '/workspace/repo' },
        },
      },
    },
  },
  bindings: [
    {
      type: 'acp',
      agentId: 'claude',
      match: {
        channel: 'telegram',
        accountId: 'default',
        peer: { kind: 'group', id: '-1001234567890:topic:42' },
      },
      acp: { label: 'claude-repo' },
    },
  ],
}
```

تُحلّ الإعدادات بهذا الترتيب: قيم `acp.*` الخاصة بالربط، ثم `runtime.acp.*` الخاصة بالوكيل، ثم الإعدادات الافتراضية العامة لـ `acp`.

### Controlling Running Sessions (التحكّم في الجلسات الجارية)

يحتوي الأمر `/acp` على أوامر فرعية أكثر من `spawn`:

```
/acp spawn | cancel | steer | close | sessions | status | set-mode | set | cwd
     | permissions | timeout | model | reset-options | doctor | install | help
```

استخدم `cancel` لإيقاف تشغيل، و`steer` لوضع تعليمة متابعة في قائمة الانتظار تُنفَّذ بعد انتهاء الدورة الحالية، و`sessions` و`status` لرؤية ما يجري تشغيله، و`close` لإنهاء session. وتتطلّب أدوات التحكّم في وقت التشغيل هوية المالك، لذا عليك أن تكون مالك الأمر (انظر [اختيار سياسة الرسائل الخاصة](https://stevekinney.com/courses/openclaw/choosing-a-dm-policy)). شغّل `/acp help` لمعرفة الصيغة الدقيقة لكل أمر، لأنها قد تختلف باختلاف الإصدار.

عند انتهاء تشغيل لمرة واحدة، تُبلَّغ النتيجة إلى الوكيل الأب، الذي يعيد عادةً صياغتها بأسلوبه. فإتمام العمل وتسليم الرسالة حدثان منفصلان، لذا لا يضمن انتهاء الـ harness ظهورَ رسالة في دردشتك.

## Try It Out (جرّبها بنفسك)

لا تكفي القراءة عن ACP وحدها. تمتدّ هذه التمارين من اختبار سريع غير ضار إلى harness يكتب شيفرة، بحيث ترى بنفسك كل سلوك وصفناه أعلاه. ونفّذها بالترتيب، لأن كل تمرين يبني على الإعداد الذي قبله.

### Before You Start (قبل أن تبدأ)

أنشئ مجلدًا مؤقتًا فارغًا ليعمل فيه الـ harness. وكل عملية كتابة أدناه تحدث هنا، ولا مكان آخر:

```bash
mkdir -p ~/acp-playground
```

وعلى قالب Railway، أنشئه على وحدة التخزين باسم مستخدم البوابة بدلًا من ذلك:

```bash
railway ssh --service openclaw -- as-node mkdir -p /data/scratch/acp-playground
```

وأينما وضعته، سجّل **المسار المطلق**. وتسمّيه الأمثلة أدناه `<scratch>`.

ثم شغّل `/acp doctor` وتأكّد أنه يقول `healthy: yes`. واحتفظ بالمخرجات في متناول يدك، لأنك ستقارنها في النهاية. وستحتاج أيضًا إلى أن تكون مالك الأمر، لأن أدوات التحكّم في وقت تشغيل `/acp` مقصورة على المالك.

ستطلب من وكيلك بدء جلسات بكلمات واضحة. واذكر دائمًا «ACP» وسمِّ الـ harness. وإلا فقد يلجأ الوكيل إلى وكيل فرعي أصلي بدلًا من ذلك، وحينها لن تكون تختبر ما تظن أنك تختبره.

### Exercise 1: A Read-Only Smoke Test (التمرين 1: اختبار سريع للقراءة فقط)

يُثبت هذا أن السلسلة كاملة تعمل، من وكيلك إلى plugin إلى الـ harness، دون السماح بتغيير أي شيء. وفي الوضع الافتراضي `approve-reads` تكون القراءة تلقائية، فلا حاجة إلى أي إعداد.

أرسل إلى وكيلك:

> استخدم `sessions_spawn` مع `runtime: "acp"` و`agentId: "codex"` لسرد الملفات في مساحة عملك وتلخيص ما فيها. للقراءة فقط، بلا تغييرات.

وما الذي تبحث عنه:

- رد يلخّص مساحة العمل، جاء من الـ harness ونقله وكيلك.
- إذا فشل بخطأ توثيق (authentication)، فالـ harness غير مسجّل الدخول على مضيف البوابة. أصلح تسجيل الدخول قبل المتابعة.
- شغّل `/acp doctor` مرة أخرى. ينبغي أن تكون العدّادات قد تحرّكت، وأن يُظهر `turnCounts` دورة مكتملة.

وهذا شكل فشل التوثيق عندما يكون الـ harness غير مسجّل الدخول على مضيف البوابة. كان `/acp doctor` سليمًا، ومع ذلك فشل التشغيل:

![محادثة في واجهة Control UI يبلّغ فيها الوكيل بأن sessions_spawn لمنصّة codex فشل بسبب «Authentication required»، دون تغيير أي ملفات](/images/kinney/1b3dfe3cd651b50d.webp)

دردشة في واجهة التحكّم يبلّغ فيها الوكيل بأن sessions_spawn الخاص بـ harness اسمه codex فشل بخطأ Authentication required، دون تغيير أي ملف

### Exercise 2: Same Question, Two Harnesses (التمرين 2: السؤال نفسه، harness اثنان)

تعطي الـ harnesses المختلفة إجابات مختلفة، بأسلوب مختلف وسرعة مختلفة. اطرح السؤال نفسه للقراءة فقط على اثنين منها وقارن.

> شغّل جلستَي ACP، إحداهما بـ `agentId: "codex"` والأخرى بـ `agentId: "claude"`، مع ضبط `cwd` على مساحة عملك في كلتيهما. اسأل كلًّا منهما: «ما أهم ثلاثة ملفات هنا، ولماذا؟» للقراءة فقط. ثم اعرض لي الإجابتين جنبًا إلى جنب ولاحظ أي اختلافات.

وما الذي تبحث عنه:

- ما إذا كان الـ harnesses كلاهما يبدأ فعلًا. وإذا بدأ واحد فقط، فإما أن الآخر غائب عن `acp.allowedAgents`، أو غير مثبّت، أو غير مسجّل الدخول.
- كيف تختلف الإجابات. فهذا هو جوهر ACP: أنت تختار منفّذًا له قوة معيّنة.
- خطأ «الطراز غير موجود» إذا طلبت من harness طرازَ harness آخر. فمعرّفات الطرازات غير قابلة للنقل.

### Exercise 3: Watch a Write Fail (التمرين 3: شاهد فشل الكتابة)

الآن شاهد سلوك الأذونات بنفسك، بدلًا من تصديقه بلا دليل. مع بقاء الإعدادات الافتراضية، اطلب شيئًا يتطلّب الكتابة:

> شغّل session ACP بـ `agentId: "codex"` و`cwd: "<scratch>"`. واطلب منها إنشاء ملف باسم `hello.txt` يحتوي «hello from ACP».

مع `approve-reads` و`nonInteractivePermissions: fail`، يحتاج الـ harness إلى موافقة ليكتب، ولا يمكن لأحد منحها، فيُجهَض التشغيل.

وما الذي تبحث عنه:

- `PermissionPromptUnavailableError`.
- عدم وجود `hello.txt` في المجلد المؤقت.

الآن جرّب الخيار الألطف. إنه لا يمنح أي وصول جديد، بل يغيّر فقط طريقة سلوك الرفض:

```bash
openclaw config set plugins.entries.acpx.config.nonInteractivePermissions deny
```

أعد الطلب. ينبغي أن تبقى الكتابة مرفوضة، لكن هذه المرة يستمر الـ harness ويخبرك بأنه لم يستطع، بدلًا من إجهاض التشغيل كله.

### Exercise 4: Let It Write, Safely (التمرين 4: دعه يكتب، بأمان)

للحصول على عمل حقيقي من harness، عليك منحه حقّ الكتابة، فافعل ذلك بوعي وبأضيق نطاق ممكن. هذا إعداد «كسر الزجاج» للطوارئ، فلا تفعّله إلا مع توجيه `cwd` إلى المجلد المؤقت:

```bash
openclaw config set plugins.entries.acpx.config.permissionMode approve-all
```

ثم أرسل إلى وكيلك:

> شغّل session ACP بـ `agentId: "claude"` و`cwd: "<scratch>"`. واطلب منها كتابة سكربت صغير باسم `fizzbuzz.js` يطبع FizzBuzz من 1 إلى 20، وتشغيله، والإبلاغ عن المخرجات.

وما الذي تبحث عنه:

- وجود `fizzbuzz.js` في المجلد المؤقت. افتحه وتفقّده بنفسك.
- تشغيل الـ harness للسكربت وإبلاغه بمخرجات حقيقية، وهو أمر صدفة بلا طلب موافقة. وهذا معنى `approve-all`.
- ألّا يتغيّر أي شيء خارج `<scratch>`.

**والآن أعِد الإعداد.** لا تترك هذا مفعّلًا:

```bash
openclaw config set plugins.entries.acpx.config.permissionMode approve-reads
```

شغّل `openclaw security audit` وتأكّد أنه لم يعد يصنّف `approve-all` كخطر.

### Exercise 5: A Persistent Session You Can Talk To (التمرين 5: جلسة مستمرة يمكنك محادثتها)

التشغيل لمرة واحدة مناسب لمهمة واحدة. أما الـ session المستمرة فتتيح لك إجراء محادثة مع الـ harness، وهو أقرب إلى استخدام Claude Code مباشرة. ابدأ واحدة:

```
/acp spawn claude --mode persistent --thread auto --cwd <scratch>
```

على Discord أو Telegram، ينشئ `--thread auto` خيطًا أو موضوعًا للجلسة. وعلى قناة لا تدعم الخيوط، يمكنك تجربة `--bind here` بدلًا من ذلك لتثبيت المحادثة الحالية بها. وإذا كانت القناة لا تدعم الربط، أخبرك OpenClaw بذلك. وفي هذه الحالة استخدم session لمرة واحدة واطلب من وكيلك متابعتها.

وتحادث معها:

1. اطلب منها وصف `fizzbuzz.js`.
2. تابع بشيء يعتمد على الإجابة الأولى، مثل «الآن غيّره ليعدّ حتى 30». فهذا يُثبت أنها حافظت على حالتها.
3. تفقّد ما يعمل عبر `/acp sessions` و`/acp status`.
4. أنهها بـ `/acp close`.

وما الذي تبحث عنه:

- أن تعمل المتابعة دون أن تعيد السياق.
- أن إغلاق الـ session يزيل الربط، وأن كل ما تكتبه بعد ذلك يذهب إلى وكيلك العادي من جديد.

ستحتاج `permissionMode approve-all` مرة أخرى ليمرّ التعديل. فعّله لهذا التمرين، ثم أطفئه بعد الانتهاء.

### Exercise 6: Steer and Cancel (التمرين 6: التوجيه والإلغاء)

المهام الحقيقية تسوء في منتصف الطريق. تدرّب على الطريقتين لتصحيح مسار harness. ابدأ مهمة تستغرق بعض الوقت:

> شغّل session ACP بـ `agentId: "codex"` و`cwd: "<scratch>"`. واطلب منها كتابة ملف README لهذا المجلد يتضمّن قسمًا لكل ملف، بأكبر قدر من التفصيل تستطيعه.

وبينما تعمل:

1. استخدم `/acp steer` لوضع متابعة في قائمة الانتظار، مثل أن تطلب منها تقصير كل قسم إلى جملتين. شغّل `/acp help` إذا احتجت الصيغة الدقيقة.
2. لاحظ ما يحدث: لا يقاطع التوجيه الدورة الحالية، بل ينتظر انتهاءها ثم يُنفَّذ كتعليمة تالية في الـ session نفسها.
3. ابدأ مهمة طويلة أخرى. لكن هذه المرة، أعد توجيهها بشكل صحيح: أوقفها بـ `/acp cancel`، وتأكّد من إيقافها بـ `/acp status`، ثم أرسل التعليمة الجديدة.

وما الذي تبحث عنه:

- أن `/acp steer` متابعة في قائمة الانتظار، لا تصحيح أثناء الدورة. ولتغيير المسار بينما يعمل الـ harness، ألغِ أولًا.
- أن التشغيل الملغى يستقرّ فعلًا. فالإلغاء نصفان: مستوى التحكّم والعملية الخارجية، لذا تأكّد من النتيجة بدلًا من افتراضها.

### Exercise 7: Prove It Isn’t a Subagent (التمرين 7: أثبت أنه ليس وكيلًا فرعيًا)

يسهل تجاوز جدول المقارنة السابق بلمحة سريعة. وهذا التمرين يجعله ملموسًا. اطلب من وكيلك المهمة البسيطة نفسها مرتين:

> أولًا، شغّل session ACP بـ `agentId: "claude"` لتشرح ما يفعله `fizzbuzz.js`. ثم شغّل وكيلًا فرعيًا أصليًا، بلا `runtime: "acp"`، ليفعل الشيء نفسه.

ثم افحص كلًّا منهما:

```
/acp sessions
/subagents list
```

وما الذي تبحث عنه:

- يبدو مفتاح session ACP هكذا: `agent:<agentId>:acp:<uuid>`.
- ويبدو مفتاح الوكيل الفرعي هكذا: `agent:<agentId>:subagent:<uuid>`.
- أن كلًّا منهما يظهر تحت أمره الخاص. وبهذه الطريقة تعرف أي بيئة تشغيل تملك عملًا ما.

### Exercise 8: Break It on Purpose (التمرين 8: عطّله عن قصد)

معرفة كيف يفشل نصف معرفة كيفية استخدامه. جرّب كلًّا مما يلي، واقرأ الخطأ، ثم أصلحه:

1. **غير مسموح.** اضبط `acp.allowedAgents` على `["codex"]` فقط، ثم اطلب `claude`. ينبغي أن يُرفض التشغيل.
2. **مجلد خاطئ.** شغّل مع `cwd` غير موجود.
3. **بيئة تشغيل خاطئة.** اطلب harness دون ذكر `runtime: "acp"` وانظر ما تحصل عليه.

وعند الانتهاء، أعِد `allowedAgents` إلى الـ harnesses التي تريدها فعلًا، وتحقّق من أن المجلد المؤقت هو المكان الوحيد الذي كُتب فيه أي شيء.

### When You’re Finished (عند الانتهاء)

راجع هذه القائمة:

- أن `permissionMode` عاد إلى `approve-reads`.
- أن `nonInteractivePermissions` مضبوط بالطريقة التي تريدها على المدى الطويل (`fail` هو الافتراضي).
- عدم بقاء أي جلسات تعمل: تفقّد `/acp sessions`.
- أن `/acp doctor` لا يزال يبلّغ `healthy: yes`، وأن عدّاداته تعكس كل ما فعلته للتو.
- أن `openclaw security audit` نظيف.

## Boundaries You Should Know About (حدود ينبغي أن تعرفها)

- **جلسات ACP تعمل على المضيف، لا داخل بيئة OpenClaw المعزولة.** فسياسة العزل في OpenClaw لا تُغلّف الـ harness. ويُحكَم الـ harness بأذونات واجهة سطر الأوامر الخاصة به وبـ `cwd` الخاص به، بينما يفرض OpenClaw بوابات الميزات وقائمة السماح وملكية الـ session والتسليم.
- **الجلسات المعزولة لا تستطيع تشغيل ACP مطلقًا.** فإذا كانت الـ session الطالبة معزولة، يُحظر كل من `/acp spawn` و`sessions_spawn({ runtime: "acp" })`، ولا يكون `sandbox: "require"` مدعومًا. وإذا احتجت عملًا مفروضًا بالعزل، فاستخدم وكيلًا فرعيًا أصليًا.
- **تسجيلات الدخول هي وصول.** فبمجرد أن يسجّل harness الدخول على مضيف البوابة، يستطيع وكيل استخدام ذلك الحساب. ويمكن لـ Claude Code أو Codex المسجّل الدخول تعديل الشيفرة ودفعها، ما يجعل حقن التوجيهات (prompt injection) أكثر خطورة.
- **البدايات غير المؤكّدة تحتاج إلى فحص.** فإذا انتهت مدة التشغيل أو أُعيد تشغيل البوابة، فلا تكتفِ بإعادة المحاولة. فقد يكون الـ harness قد بدأ وغيّر ملفات. تفقّد `/acp sessions` ومجلد العمل أولًا.

## ACP and Mac Nodes (العلاقة بين ACP وعُقد Mac) {#acp-and-mac-nodes}

إذا كنت قد [قرنت جهاز Mac كعقدة](https://stevekinney.com/courses/openclaw/connecting-a-remote-node)، فالسؤال الطبيعي هو هل يستطيع OpenClaw الآن تشغيل Claude Code عليه. **ليس عبر ACP.** فـ ACP والعُقد آليتان منفصلتان، ولا شيء في وثائق OpenClaw يربط بينهما.

### What Runs Where (ما يعمل وأين)

| القطعة | أين تعمل |
| --- | --- |
| **harness ACP** (Claude Code وغيره) | بيئة تشغيل مضيف البوابة، خارج بيئة OpenClaw المعزولة |
| **عقدة Mac مقترنة** | الأوامر والقدرات التي وافقت عليها فقط، وتستدعيها البوابة |
| **Codex الأصلي مع التوضيع (placement)** | يبقى «دماغ» Codex على البوابة، وتعمل أوامره ووصوله إلى الملفات على العقدة |

لذا مع بوابة بعيدة، يشغّل `/acp spawn claude` برنامج Claude Code على خادم البوابة، على ملفات موجودة هناك. ومستودعات جهاز Mac ليست في المتناول، ولا تصف وثائق ACP ولا استضافة الجلسات ولا تنفيذ العُقد تشغيل harness ACP على عقدة.

يسرد طلب الموافقة على العقدة أمرين قد يبدوان متعلّقين، مثل «Sessions: Claude, Codex». ولم أجد وثائق تشرح ما تفعله هذه، فلا تقرأها كدعم لـ ACP على Mac.

### What Does Work: Native Codex on a Node (ما يعمل فعلًا: Codex الأصلي على عقدة)

هناك طريقة موثّقة لتشغيل وكيل برمجة على جهاز مقترن، لكنها مخصّصة لـ **Codex، عبر بيئة تشغيله الأصلية**، لا عبر ACP. وبمصطلحات OpenClaw يُسمّى هذا **التوضيع (placement)**: تحتفظ البوابة بخادم تطبيق Codex واتصال الطراز والسجل، بينما تحدث أوامر صدفة Codex ووصوله إلى الملفات وطلبات HTTP على جهاز Mac. وتشغّل العقدة `codex exec-server` في مساحة عمل session، ثم تُوفَّق التغييرات التي يجريها في شجرة عمل (worktree) تملكها البوابة.

وبضعة أمور يجب معرفتها قبل أن تجرّبه:

- **يُتحكَّم به عبر `/codex`،** لا `/acp`.
- **يحدث العمل في مساحة عمل مُدارة،** تنشئها البوابة وتزامنها. وهي ليست مجلدًا تشير إليه على جهاز Mac. فالـ session الجديدة تبدأ من مساحة عمل فارغة، أو من مستودع GitHub، أو من نسخة مسحوبة (checkout) على البوابة، ولا تتصفّح نظام ملفات الجهاز لاختيارها.
- **لا تحتاج إلى تسجيل الدخول إلى Codex على جهاز Mac.** فبيانات اعتماد المزوّد تبقى على البوابة، وتحصل العقدة على مجلد رئيسي خاص جديد وبيئة منقّاة.
- **الطلبات التي تحمل بيانات اعتماد تُرفض على العقدة.** فكل ما يحتاج رمز حامل (bearer token) أو ملفات تعريف ارتباط (cookies) يجب أن يعمل على البوابة.

يتكوّن الإعداد من ثلاثة أجزاء. أولًا، فعّل إضافة Codex على **كلٍّ** من البوابة وجهاز Mac (وأضف `codex` إلى `plugins.allow` على أي منهما يستخدم قائمة سماح). ثانيًا، اسمح بأمر العقدة على البوابة، لأنه عالي الخطورة وغير مسموح به افتراضيًا:

```json5
{
  gateway: {
    nodes: {
      commands: {
        allow: ['codex.exec-server.stdio.v1'],
      },
    },
  },
  plugins: {
    entries: {
      codex: {
        enabled: true,
      },
    },
  },
}
```

ثالثًا، فعّل استضافة الجلسات على جهاز Mac. إنه إعداد محلي على العقدة:

```json5
{
  nodeHost: {
    workerRuns: { enabled: true },
  },
}
```

افتراضيًا، توفّر العقدة فتحة منفّذ واحدة لكل نواة معالج. ويغيّر `nodeHost.workerRuns.capacity` ذلك، ويشغّل `nodeHost.workerRuns.isolation: "container"` كل session مستضافة في حاوية خاصة بها (مع `nodeHost.workerRuns.containerImage` لاختيار الصورة). ويمكن لمضيف عقدة بلا واجهة (headless) الاشتراك عبر `openclaw node run --session-host`.

ثم أعد تشغيل التطبيق أو مضيف العقدة. ولأن مجموعة أوامر العقدة تغيّرت، فأعد ربطها ووافق على الطلب الجديد من البوابة:

```bash
openclaw nodes pending
openclaw nodes approve <requestId>
```

اختر الجهاز المقترن من منتقي **Place** عند بدء session جديدة في واجهة التحكّم. ومن سطر الأوامر، يمكنك إرسال session قائمة في شجرة عمل مُدارة إلى جهاز:

```bash
openclaw gateway call sessions.dispatch \
  --params '{"key":"agent:main:device-work","deviceId":"<paired-device-id>"}'
```

**عمليات التشغيل تحتاج إلى موافقتك.** فبدء exec-server يُظهر طلب موافقة حرجًا. و**السماح مرة واحدة** يغطّي تشغيلًا واحدًا. أما **السماح دائمًا** فيغطّي عمليات التشغيل اللاحقة فقط ما دام التوضيع كما هو تمامًا، وهو محفوظ في ذاكرة البوابة ويُمحى عند إعادة تشغيلها. والسماح بالأمر في الإعدادات لا يتخطّى الطلب. والاستثناء الوحيد هو session ضبطتها صراحةً على **الوصول الكامل (Full access)**، وذلك فقط عندما تسمح سياسة التنفيذ الخاصة بجهاز Mac نفسها بالتشغيل دون موافقة.

إذا انقطع الاتصال أو ألغيت الدورة، تنتهي المحاولة وتُقتل عملياتها البعيدة. ويعيد الاتصال بدء محاولة جديدة، ولا يستأنف القديمة أبدًا.

> **الموافقة ليست عزلاً**
>
> بمجرد أن توافق على تشغيل، تستطيع العملية الوصول إلى كل ما يستطيع حسابك على Mac الوصول إليه. ومجلد العمل يحدّد فقط من أين تبدأ. لا تقرن إلا الأجهزة التي تثق بها، وإذا أردت عزلاً حقيقيًا، فشغّل العقدة تحت حساب macOS منفصل بأقلّ صلاحيات ممكنة.

هذه الميزة جديدة نسبيًا، ولا تذكر الوثائق أنظمة التشغيل المدعومة. راجع [صفحة توضيع Codex](https://docs.openclaw.ai/plugins/codex-harness/placement) بالنسبة إلى الإصدار المثبّت لديك قبل أن تعتمد عليها.

### What About Claude Code on the Mac? (وماذا عن Claude Code على جهاز Mac؟)

لا يوجد توضيع موثّق لـ Claude Code. ولديك ثلاثة خيارات واقعية:

| تريد… | افعل هذا |
| --- | --- |
| أن يعمل Claude Code على مستودعات موجودة على جهاز Mac | شغّل البوابة على جهاز Mac، بحيث *يكون* مضيف البوابة هو Mac ويعمل ACP هناك |
| أن يعمل Claude Code على نسخة، مع بوابة بعيدة | استمر في استخدام ACP على مضيف البوابة، مع نسخة مسحوبة مؤقتة هناك، ثم أعِد النتائج عبر Git |
| أوامر لمرة واحدة على جهاز Mac | شغّل واجهة سطر الأوامر كأمر عادي عبر `/exec host=node`، مع إدراج الملف التنفيذي في قائمة السماح أولًا بـ `openclaw approvals allowlist add --node <id> "<path>"` |

هذا الخيار الأخير أمر صدفة، لا session ACP. وستفقد تتبّع الـ session و`steer` و`cancel` وعمليات الربط وبقية أدوات التحكّم في ACP، ولا تقدّم الوثائق أي إرشاد لتشغيل واجهة سطر أوامر للبرمجة بهذه الطريقة. ولم أجرّبه، فاعتبره تجربة، واجعل قائمة السماح بأضيق نطاق ممكن.

### Choosing (الاختيار)

| تريد… | استخدم… |
| --- | --- |
| أي harness ACP (Claude Code وGemini CLI وغيرهما) | ACP، الذي يعمل على مضيف البوابة |
| أن يقوم Codex بعمل على جهاز Mac، مع بوابة بعيدة | توضيع Codex الأصلي على العقدة |
| Claude Code على مستودعات جهاز Mac نفسه | بوابة تعمل على ذلك الجهاز |
| جلسات OpenClaw البرمجية نفسها على جهاز Mac | استضافة الجلسات على الجهاز المقترن |

## Using It on Railway (استخدامه على Railway)

إذا كنت قد تابعت [درس Railway](https://stevekinney.com/courses/openclaw/running-openclaw-on-railway-with-tailscale)، فإن القالب يتضمّن أصلًا `claude` و`codex`، ومجلد `HOME` موجود على وحدة التخزين، لذا تبقى تسجيلات الدخول بعد عمليات إعادة النشر. ويلتقط Claude Code المتغيّر `ANTHROPIC_API_KEY` من متغيّرات الخدمة عند ضبطه، وهكذا تعمل مهارة `coding-agent` في القالب. ولاستخدام اشتراك بدلًا من ذلك، سجّل الدخول من صدفة `railway ssh` باسم مستخدم البوابة:

```bash
railway ssh --service openclaw
as-node claude auth login
```

شغّل أوامر plugin بالطريقة نفسها التي تشغّل بها أوامر OpenClaw الأخرى هناك:

```bash
railway ssh --service openclaw -- openclaw plugins install @openclaw/acpx
railway ssh --service openclaw -- openclaw config set plugins.entries.acpx.enabled true
```

تجعل حاوية القالب الخالية من العزل قسم الأذونات أكثر أهمية. فـ harness يعمل بـ `approve-all` هناك يستطيع الوصول إلى وحدة التخزين، التي تحمل الرموز والسجل. أبقِه موجّهًا إلى مجلد مؤقت.

## Troubleshooting (استكشاف الأخطاء وإصلاحها)

| العَرَض | ما يجب تفقّده |
| --- | --- |
| يقول `/acp doctor` إن backend محظورة | أن `plugins.allow` مضبوطة لكنها لا تتضمّن `acpx` |
| يُرفض التشغيل من أجل ذلك الـ harness | أن المعرّف ليس في `acp.allowedAgents` |
| لا يبدأ الـ harness أبدًا | أن واجهة سطر الأوامر الخاصة به غير مثبّتة على مضيف البوابة، أو غير مسجّل الدخول تحت حساب نظام تشغيل البوابة |
| `PermissionPromptUnavailableError` | أن الـ harness احتاج إلى الكتابة أو التشغيل. انظر قسم الأذونات |
| «الطراز غير موجود» | أن معرّف الطراز هذا غير موجود لهذا الـ harness. فالمعرّفات غير قابلة للنقل |
| يُرفض `cwd` | أنه غير موجود أو غير قابل للوصول. استخدم مسارًا مطلقًا، أو احذفه |
| يُحظر التشغيل من session معزولة | أنه لا يمكن بدء ACP من طالب معزول. استخدم وكيلًا فرعيًا |
| session Codex لا تتصرّف مثل Codex الأصلي | أنك على Codex عبر ACP، لا على إضافة Codex الأصلية. فهما بيئتا تشغيل مختلفتان |

## Choosing the Right Path (اختيار المسار الصحيح)

| تحتاج… | استخدم… |
| --- | --- |
| تفويضًا محدودًا أصيلًا في OpenClaw | وكيلًا فرعيًا أصليًا |
| وكيل برمجة خارجيًا يديره OpenClaw | ACP مع إضافة ACPX |
| ربط وتحكّم أصيلين في دردشة Codex | إضافة Codex الأصلية |
| أن يتحدّث محرّرك مع session بوابة | `openclaw acp` |

> **الأوامر والأعلام تتغيّر**
>
> يتبع هذا الدرس وثائق OpenClaw للإصدار `2026.9.x`. وقائمة الـ harnesses المدعومة والصيغة الدقيقة للأوامر الفرعية لـ `/acp` تتغيّر كثيرًا، لذا شغّل `/acp help` وراجع [وثائق وكلاء ACP](https://docs.openclaw.ai/tools/acp-agents) قبل الاعتماد على علم معيّن.
