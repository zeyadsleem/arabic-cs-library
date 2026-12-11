---
title: "Lobster Workflows (سير عمل Lobster)"
lang: ar
source: "https://stevekinney.com/courses/openclaw/lobster-workflows"
---

حين يؤدّي وكيلك مهمة متعدّدة الخطوات من تلقاء نفسه، يقرّر النموذج كل خطوة: يستدعي أداة، ويقرأ النتيجة، ويقرّر ما التالي، ويستدعي أداة أخرى. هذا مرن، لكنه بطيء، ويكلّف رموزًا (tokens) في كل ذهاب وإياب، وقد يفعل الأشياء بترتيب مختلف قليلًا في كل مرة.

**Lobster** مخصّص للمهام التي تعرف خطواتها مسبقًا. فهو يشغّل **pipeline (خط الأنابيب)** كاملًا في **نداء أداة واحد**، ويمرّر بيانات منظّمة من خطوة إلى أخرى، و**يتوقّف لأخذ موافقتك** قبل أي خطوة تغيّر شيئًا. وحين توافق، يستأنف من حيث توقّف دون إعادة تشغيل الخطوات السابقة.

وهو أيضًا حيث انتهت مهمة TaskFlow. فوثائق TaskFlow القديمة تُعيد التوجيه الآن إلى Lobster. راجع [اختيار أداة تنسيق](https://stevekinney.com/courses/openclaw/choosing-an-orchestration-tool) للقصة كاملة.

## Install It (تثبيته)

Lobster إضافة رسمية، لكنه لا يأتي مع OpenClaw. ثبّته على مضيف البوابة:

```bash
openclaw plugins install @openclaw/lobster
openclaw plugins inspect lobster --runtime --json
```

تلتقط البوابة العاملة الإضافة من تلقاء نفسها. و`inspect` وحدها تفحص بيان الإضافة وتهيئتها فقط، أما `--runtime` فتحمّلها فعلًا وتؤكّد أنها سجّلت أداة `lobster`.

بعد ذلك، اسمح بالأداة. فـ Lobster أداة اختيارية، ولا تُدرَج إلا إذا أضفتها. افحص أولًا ما تسمح به بالفعل، لأن تعيين القائمة يستبدله:

```bash
openclaw config get tools.alsoAllow
openclaw config set tools.alsoAllow '["lobster"]'
```

إذا طبعت الأوامر الأولى مُدخلات (مثل `browser` من [درس المتصفّح](https://stevekinney.com/courses/openclaw/browser-setup-and-use))، فأدرجها في القائمة الجديدة. وللسماح لـ Lobster لوكيل واحد فقط، عيّن `agents.entries.<id>.tools.alsoAllow` بدلًا من ذلك.

> **غير متاح في الجلسات المعزولة**
>
> تُعطَّل أداة `lobster` تمامًا في الجلسات المعزولة. وإن كنت قد اتّبعت قسم العزل في [الأمن والموافقات](https://stevekinney.com/courses/openclaw/security-and-approvals#layer-4-sandboxing)، فاستخدم Lobster من جلستك الرئيسية غير المعزولة.

## Pipelines (خطوط الأنابيب)

أصغر برنامج Lobster هو pipeline من سطر واحد. تُضمّ الخطوات بـ `|`، وتتدفّق البيانات بينها بصيغة JSON لا كنص:

```
exec --json --shell 'echo [3,1,2]' | sort
```

يشغّل `exec --json` أمر طرفية ويحلّل خرجه بصيغة JSON. و`sort` ترتّبه. والنتيجة هي `[1, 2, 3]`.

أضف `approve` فيتوقّف الـ pipeline قبل المتابعة:

```
exec --json --shell 'echo [3,1,2]' | sort | approve --preview-from-stdin --limit 5 --prompt 'Keep going?'
```

فبدلًا من أن ينتهي، تُعيد الأداة حالة `needs_approval`، والمطالبة، ومعاينة للبيانات، وطريقتين للاستئناف: `resumeToken` طويل و`approvalId` قصير.

تُظهر محادثة واجهة التحكم نتيجة lobster بحالة needs_approval، ومطالبة Keep going، ومعاينة من ثلاثة عناصر، ورمز استئناف، ومعرّف موافقة

## Workflow Files (ملفات سير العمل)

![محادثة Control UI تعرض نتيجة lobster بحالة needs_approval، ومطالبة Keep going، ومعاينة من ثلاثة عناصر، ورمز استئناف، ومعرّف موافقة.](/images/kinney/470e864930a9d4ef.webp)

كل ما يزيد على بضع خطوات يستحق أن يوضع في **workflow file (ملف سير عمل)**. وهذا ملف ينظّف ملفات `.tmp` في مجلد، لكن فقط بعد أن ترى القائمة:

```yaml
name: tidy-scratch
args:
  dir:
    default: /tmp/lobster-lab
steps:
  - id: find
    command: find "$LOBSTER_ARG_DIR" -name '*.tmp' -type f
  - id: preview
    command: echo "Files to delete:" && cat
    stdin: $find.stdout
    condition: $find.stdout != ""
    approval: required
  - id: delete
    command: xargs rm -v
    stdin: $find.stdout
    condition: $preview.approved
```

ما الذي يفعله كل جزء:

- **`args`** هي مدخلات سير العمل، مع قيمها الافتراضية. وكل واحد منها متاح للأوامر كمتغيّر بيئة باسم `LOBSTER_ARG_<NAME>`، فيصبح `dir` هو `LOBSTER_ARG_DIR`. وكلها مجتمعة في `LOBSTER_ARGS_JSON`.
- **`command`** أمر طرفية يُشغَّل على مضيف البوابة.
- **`stdin: $find.stdout`** يغذّي خطوةً بخرج خطوة أخرى. واستخدم `$step.json` بدلًا منه حين تطبع خطوة بصيغة JSON، و`$step.json.<field>` لانتقاء حقل بعينه.
- **`condition`** يقرّر ما إذا كانت الخطوة ستُشغَّل. وهنا تُتخطّى `preview` حين لا يجد `find` شيئًا، فلا يُطلب منك أبدًا الموافقة على قائمة فارغة.
- **`approval: required`** يوقف سير العمل بعد تشغيل هذه الخطوة ويعرض خرجها كمعاينة.
- **`$preview.approved`** لا يكون صحيحًا إلا بعد أن توافق، فلا تُشغَّل `delete` إلا بعد أن تقول نعم.

تستخدم workflow files الامتداد `.lobster` (وهي YAML)، وتعمل أيضًا `.yaml` و`.yml` و`.json`.

> **خطوة الموافقة نفسها تُشغَّل قبل التوقّف**
>
> تعني `approval: required` «توقّف *بعد* هذه الخطوة»، لا «اسأل قبل تشغيلها». فأمر الخطوة نفسه يُشغَّل أولًا، حتى يكون خرجه هو المعاينة. اجعل خطوات الموافقة للقراءة فقط، مثل `echo` أعلاه، وضع التغيير الحقيقي في خطوة لاحقة مشروطة بـ `$<step>.approved`. والمثال في وثائق OpenClaw نفسه يضع `inbox apply --approve` على خطوة الموافقة، وهذا يعني أنه سيُشغَّل قبل أن تُسأل.

## Running Lobster From Your Agent (تشغيل Lobster من وكيلك)

أنت لا تستدعي Lobster مباشرةً. بل يفعل وكيلك ذلك باستخدام أداة `lobster`:

| المعامل | الافتراضي | ما الذي يفعله |
| --- | --- | --- |
| `action` | — | `run` أو `resume` |
| `pipeline` | — | pipeline مضمّن، أو مسار workflow file |
| `argsJson` | — | وسائط لـ workflow file، كسلسلة JSON. تُتجاهل بالنسبة لـ pipelines |
| `cwd` | مجلد البوابة | مجلد عمل، نسبي إلى مجلد البوابة نفسه |
| `timeoutMs` | `20000` | المدة التي قد يستغرقها التشغيل |
| `maxStdoutBytes` | `512000` | مقدار الخرج الذي قد ينتجه التشغيل |
| `token` أو `approvalId` | — | أي تشغيل متوقّف تستأنفه |
| `approve` | — | `true` للمتابعة، و`false` للإلغاء |

عمليًا، تطلب بلغة عادية: «استخدم أداة lobster لتشغيل `~/.openclaw/workspace/workflows/tidy-scratch.lobster`».

### How Approval Works (كيف تعمل الموافقة)

حين يتوقّف تشغيل، يستعيد الوكيل المطالبة والمعاينة ومعرّفات الاستئناف، وينقلها إليك في المحادثة. فتجيبه، فيستدعي الوكيل `lobster` مرة أخرى بـ `action: "resume"`:

- **وافق**، فيتابع التشغيل من الخطوة المتوقّفة. ولا تُشغَّل الخطوات السابقة مرة أخرى.
- **ارفض**، فينتهي التشغيل بحالة `cancelled`.
- **وفي الحالتين، يُستهلك معرّف الاستئناف.** فمحاولة استخدامه مرة أخرى تفشل لأن الحالة المحفوظة قد ذهبت.

تُحفظ الحالة المتوقّفة كملفات صغيرة في `~/.lobster/state` على مضيف البوابة. والرمز ليس إلا مؤشّرًا إلى تلك الملفات، فلا تُفرغ ذلك المجلد بينما شيء ما ينتظرك.

وهذا ليس مثل [موافقة تنفيذ](https://stevekinney.com/courses/openclaw/security-and-approvals#layer-3-exec-approvals). فتوقّف Lobster لا ينتج بطاقة موافقة في واجهة التحكم ولا إشعارًا منبثقًا، ولا يظهر في `openclaw approvals pending`. وهو لا يوجد إلا كرسالة الوكيل إليك.

## What to Watch Out For (ما ينبغي الحذر منه)

- **الخطوات تُشغَّل على مضيف البوابة ببيئة البوابة.** وهذا يشمل أي مفاتيح API فيها. والوثائق لا تقول إن خطوات طرفية Lobster تمرّ عبر موافقات التنفيذ، فتعامل مع الـ workflow file كسكربت قد تشغّله بنفسك: لا تشغّل إلا ما قرأته.
- **`openclaw.invoke` لا يعمل بموثوقية داخل الإضافة.** فلـ Lobster أمر لاستدعاء أدوات OpenClaw من pipeline، لكن الإضافة المضمّنة لا تمرّر عنوان البوابة ولا بيانات اعتمادها. وإلى أن يُصلَح ذلك، أبقِ نداءات الأدوات (ومنها [مهمة LLM](https://stevekinney.com/courses/openclaw/llm-task)) خارج سير عملك، ودع الوكيل يجريها مباشرةً.
- **لا إعادة محاولات تلقائية.** فإن فشلت خطوة بعد أن فعلت شيئًا، لن يشغّلها Lobster مرة أخرى، لأنه لا يستطيع تحديد ما إذا كان الأثر الجانبي قد وقع بالفعل.
- **المسارات.** يجب أن يكون `cwd` مسارًا نسبيًا داخل مجلد عمل البوابة. أما مسار الـ workflow file فيمكن أن يكون مطلقًا، وهو الخيار الأبسط. واستخدم مسارات مطلقة داخل الأوامر أيضًا، لأنك قد لا تعرف مجلد عمل البوابة.
- **المهلات الزمنية.** الافتراضي هو 20 ثانية لكل تشغيل. فارفع `timeoutMs` لأي شيء بطيء.

## Try It Out (جرّبه بنفسك)

شغّل هذه على بوابتك الحقيقية. وفي قالب [Railway](https://railway.com/?referralCode=kinney)، شغّل أوامر الطرفية عبر `railway ssh --service openclaw -- ...`، وتذكّر أن `/tmp` هناك داخل الحاوية.

### 1. Install and Smoke-Test (1. التثبيت واختبار سريع)

ثبّت الإضافة، واسمح بالأداة، وأكّد أنها حُمّلت بـ `openclaw plugins inspect lobster --runtime --json`. ثم اطلب من وكيلك:

> استخدم أداة lobster لتشغيل الـ pipeline هذا وأرِني النتيجة الخام: `exec --json --shell 'echo [3,1,2]' | sort`

ينبغي أن ترى حالة `ok` وخرجًا هو `[1, 2, 3]`. وإن قال الوكيل إنه لا يملك أداة `lobster`، فافحص `tools.alsoAllow` وأرسل `/tools` لترى ما يستطيع استخدامه.

![تُظهر محادثة واجهة التحكم نتيجة أداة lobster بحالة ok وخرج هو 1, 2, 3](/images/kinney/dc86b7963be18a22.webp)

### 2. Set Up a Lab (2. إعداد مختبر)

على مضيف البوابة، أنشئ بعض الملفات لتنظيفها:

```bash
mkdir -p /tmp/lobster-lab
touch /tmp/lobster-lab/a.tmp /tmp/lobster-lab/b.tmp /tmp/lobster-lab/keep.txt
```

احفظ سير عمل `tidy-scratch` من أعلاه باسم `~/.openclaw/workspace/workflows/tidy-scratch.lobster`. ويمكنك أيضًا لصقه إلى وكيلك وأن تطلب منه حفظ الملف هناك.

### 3. Approve a Run (3. الموافقة على تشغيل)

اطلب من وكيلك:

> استخدم أداة lobster لتشغيل سير العمل في `~/.openclaw/workspace/workflows/tidy-scratch.lobster`. وإن توقّف لأخذ الموافقة، فأرِني المعاينة وانتظر إجابتي.

ينبغي أن ترى معاينة تسرد `a.tmp` و`b.tmp`، لكن ليس `keep.txt`. وأجب بأنك توافق. فيستأنف الوكيل التشغيل، وينبغي أن يُظهر `ls /tmp/lobster-lab` الملف `keep.txt` وحده.

### 4. Deny One, Then Try to Reuse It (4. ارفض واحدًا، ثم حاول إعادة استخدامه)

أعد إنشاء ملفات `.tmp` وشغّل سير العمل مرة أخرى. وهذه المرة، ارفضه. ينبغي أن يعود التشغيل بحالة `cancelled`، وأن تبقى الملفات في مكانها. ثم اطلب من الوكيل أن يستأنف التشغيل نفسه مرة أخرى بموافقة. ينبغي أن يفشل، لأن معرّف الاستئناف يعمل مرة واحدة فقط.

### 5. Pass Arguments, and Find Nothing (5. تمرير وسائط، وعدم العثور على شيء)

أنشئ مجلدًا ثانيًا فيه ملف واحد، `/tmp/lobster-other/c.tmp`، واطلب من الوكيل تشغيل سير العمل مع `argsJson` مضبوطًا على `{"dir":"/tmp/lobster-other"}`. ينبغي أن تسرد المعاينة `c.tmp` وحده. فارفضه.

ثم شغّل سير العمل على `/tmp/lobster-lab` بعد أن نُظّف. ينبغي أن ينتهي بـ `ok` وألا يسألك شيئًا أبدًا، لأن `condition` تخطّى خطوة المعاينة.

### 6. Put It on a Schedule (6. ضعه على جدول زمني)

أنشئ أتمتة تشغّل سير العمل كل مساء وتعلن النتيجة إلى Telegram:

```bash
openclaw automations create "0 21 * * *" \
  "Use the lobster tool to run ~/.openclaw/workspace/workflows/tidy-scratch.lobster. If it needs approval, tell me what it found and include the approval ID." \
  --name "Tidy scratch" --tz "America/Denver" --session isolated --announce
```

استخدم `openclaw automations run <job-id> --wait` لتجربته الآن بدلًا من الانتظار. ينبغي أن تصلك رسالة Telegram فيها المعاينة ومعرّف موافقة. وأجب في محادثتك الرئيسية طالبًا من الوكيل استئناف معرّف الموافقة ذاك. ثم افحص هل ذهبت الملفات.

هذا جدير بالاختبار لا بالافتراض. فالتشغيل الذي وجد الملفات يكون قد انتهى بحلول وقت إجابتك، فيجري الاستئناف في محادثة مختلفة. والحالة المحفوظة تعيش على مضيف البوابة لا في المحادثة، فينبغي أن يعمل هذا، لكن أكّده في تهيئتك قبل الاعتماد عليه.

### 7. Find Out How Lobster Meets Your Exec Policy (7. اكتشف كيف يتعامل Lobster مع سياسة التنفيذ لديك)

إن كنت قد أعددت وضع `ask` في [الأمن والموافقات](https://stevekinney.com/courses/openclaw/security-and-approvals)، فشغّل سير العمل وراقب ظهور بطاقات موافقة التنفيذ. والوثائق لا تقول هل تمرّ خطوات طرفية Lobster عبر موافقات التنفيذ. سجّل ما تراه. فإن لم تظهر أي بطاقات، فخطوات Lobster تعمل دون تلك الشبكة الأمنية، وهذا سبب آخر لتشغيل workflow files التي قرأتها فقط.

### Clean Up (التنظيف)

احذف `/tmp/lobster-lab` و`/tmp/lobster-other`، وعطّل الأتمتة بـ `openclaw automations disable <job-id>` إن كنت لا تريدها.

## Troubleshooting (استكشاف الأخطاء وإصلاحها)

| الخطأ | ما ينبغي فعله |
| --- | --- |
| الوكيل لا يملك أداة `lobster` | أضفها إلى `tools.alsoAllow`. وتأكّد أن الجلسة ليست معزولة |
| `lobster runtime timed out` | ارفع `timeoutMs`، أو قسّم العمل إلى خطوط أنابيب أصغر |
| `lobster stdout exceeded maxStdoutBytes` | ارفع `maxStdoutBytes`، أو اجعل الخطوات تطبع أقل |
| `run --args-json must be valid JSON` | صوّب الاقتباس في `argsJson` |
| فشل استئناف بـ «not found» | كان التشغيل قد وُوفق عليه أو رُفض، أو حُذفت حالته |
| `lobster runtime failed` | افحص `openclaw logs` على مضيف البوابة |

> **الأوامر والأعلام تتغيّر**
>
> يطابق هذا الدرس OpenClaw `2026.9.8` وإضافة `@openclaw/lobster` في تلك الإصدارة. فإن لم يتصرّف شيء كما هو موصوف، فشغّل الأمر مع `--help` وافحص [وثائق OpenClaw](https://docs.openclaw.ai/).
