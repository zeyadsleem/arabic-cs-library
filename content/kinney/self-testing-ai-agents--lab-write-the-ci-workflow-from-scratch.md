---
title: "Lab (مختبر: اكتب سير عمل CI من الصفر)"
lang: ar
source: "https://stevekinney.com/courses/self-testing-ai-agents/lab-write-the-ci-workflow-from-scratch"
---

لا يشحن مشروع Shelf الأولي ملفات سير العمل. مهمتك في هذا المختبر هي كتابتها من الصفر، باستخدام سطح الأوامر الحالي مصدرًا للحقيقة. وبحلول النهاية ينبغي أن تكون قادرًا على إعادة بناء سير عمل مكافئ في مشروعك الخاص دون الاعتماد على سقالات مخفية في المشروع الأولي.

> **في المشروع الأولي الحالي**
>
> لا يشحن المستودع الأدنى ملف `.github/workflows/main.yml`. هذا المختبر تمرين تأليف حقيقي: الملف الوحيد المطلوب هنا هو `main.yml`. **nightly workflow (سير العمل الليلي)** خارج نطاق هذا المختبر—[مختبرات الملحق](https://stevekinney.com/courses/self-testing-ai-agents/lab-add-a-nightly-verification-workflow) تضيف `nightly.yml` عندما تصبح الأوامر التي يعتمد عليها موجودة فعلًا.

> **متطلب سابق**
>
> يفترض هذا المختبر أنك أكملت **مختبر: ابنِ ملف أدلة فشل لـ Shelf** و**مختبر: وصّل الطبقة الثابتة بـ Shelf** إذا كنت تريد شكل CI الأكمل مع `knip` وgitleaks ورفع ملفات الأدلة. وإذا كنت ما زلت على مشروع Shelf الأولي، فابدأ بـ `lint` و`typecheck` و`test:unit` و`test`، ثم وسّع سير العمل مع وصول تلك المختبرات اللاحقة.

## The task (المهمة)

أنشئ `.github/workflows/main.yml` في مستودع Shelf، وتنقّل في كل مهمة مع إبقاء هذا الدرس مفتوحًا بجانبك. اسأل عند كل خطوة: *أي حلقة بُنيت في وقت سابق اليوم تحرسها هذه الخطوة؟* عندما تستطيع الإجابة على ذلك لكل خطوة، تكون قد أنجزت المختبر.

## What you can verify locally (ما يمكنك التحقق منه محليًا)

يمكنك القيام بالجولة الأولى كاملة محليًا. اكتب `.github/workflows/main.yml`، ثم شغّل الأوامر التي تقابلها كل خطوة مسماة. في مشروع Shelf الأولي يكون ذلك على الأقل `npm run lint` و`npm run typecheck` و`npm run test:unit` و`npm run test`. وإذا كنت قد أكملت مختبرات الطبقة الثابتة وملف الأدلة بالفعل، فأدرج `npm run knip` وgitleaks و`npm run dossier` أيضًا. يمكنك كذلك تأكيد افتراضات البيئة في مهمة Playwright بالتحقق من أن سير العمل يكتب ملف `.env` صغيرًا، ويوجّه `DATABASE_URL` إلى ملف SQLite محلي في CI مثل `file:./ci.db`، ويعتمد على خادم الويب نفسه في `playwright.config.ts` الذي تستخدمه بالفعل على جهازك.

## What stays manual or external (ما يبقى يدويًا أو خارجيًا)

لا يبدأ الجزء المستضاف إلا عندما تدفع إلى مستودع GitHub موصول. ومشاهدة فرع معطل يفشل في Actions، وتنزيل قطعة أثرية لملف الأدلة، وتأكيد حماية الفروع، كلها فحوص GitHub حقيقية. إذا لم تكن لهذه النسخة المستنسخة مصدر بعيد، فتوقف عند تكافؤ الأوامر المحلية مع ملفات سير عمل صالحة، واعتبر الحلقة المستضافة معلّقة.

## The shape (الشكل)

افتح `.github/workflows/main.yml`. في الأعلى توجد الأشياء الثلاثة التي يحتاج إليها سير العمل ليكون آمنًا وقابلًا للتوقع:

```yaml
name: Main

on:
  push:
  pull_request:

permissions:
  contents: read
```

`on:` يسرد الأحداث. ودفع التغييرات وطلب السحب يغطيان كل مسار كود إلى `main`. و`permissions: contents: read` هو افتراضي أقل امتياز—يمكن لسير العمل قراءة المستودع لكنه لا يستطيع الكتابة فيه. إذا احتجت إلى الكتابة (لنشر تعليق على طلب سحب مثلًا)، فأنت تشترك صراحةً على مستوى المهمة. الرفض الافتراضي أرخص من السماح الافتراضي.

ثم المهام الثلاث: `static` و`unit` و`end-to-end`. إنها تتشارك شكل الإعداد نفسه—سحب الكود، وإعداد Node، والتخزين المؤقت، والتثبيت—لكن كل واحدة تشغّل طبقة مختلفة من الحلقة. وكل من `unit` و`end-to-end` يستخدم `needs: static`، لذا إذا فشل lint أو typecheck أو knip أو gitleaks، فلن تبدأ المهام الأثقل أبدًا. البوابات الرخيصة تعمل أولًا.

تتنقل الأقسام أدناه في كل مهمة. افتح الملف أثناء القراءة.

## Walk through the workflow (تنقّل في سير العمل)

### The static job (المهمة الثابتة)

تشغّل مهمة `static` فحوص lint وtypecheck وknip وgitleaks في مهمة واحدة بخطوات متتابعة، لا في أربع مهام بتبعيات. فتكلفة الإعداد الزائدة لمهام منفصلة أكبر من فائدة تقسيم أربعة فحوص قصيرة على أربعة مشغلات، والبوابات سريعة بما يكفي بحيث لا يكلف تسلسلها شيئًا ذا معنى.

لاحظ خطوات gitleaks في `main.yml`:

```yaml
- name: Install gitleaks
  run: |
    curl -sSL https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz \
      | tar -xz -C /tmp gitleaks
    sudo install /tmp/gitleaks /usr/local/bin/gitleaks
    gitleaks version
- name: Secret scan
  run: gitleaks dir . --redact --config .gitleaks.toml
```

هذا استدعاء CLI مباشر، لا غلاف `gitleaks/gitleaks-action@v2`. والسبب تشغيلي: الأكشن يقوم بفحص جزئي على `<prev>^..<current>` يفشل على الفروع ذات الدفع الأول برسالة «لا يوجد إيداع سابق». أما `gitleaks dir .` المباشر فيفحص شجرة العمل بأكملها ولا يمكن أن يخلط بينه وبين معنى «السابق». إذا بنيت CI الخاص بك، ففضّل CLI المباشر للسبب نفسه.

كل خطوة مسماة تقابل أمرًا محليًا حقيقيًا. شغّل هذه على شجرة عمل نظيفة:

```bash
npm run lint
npm run typecheck
npm run knip
npm run test:unit
npm run test
gitleaks dir . --redact --config .gitleaks.toml
```

ينبغي أن يخرج كل واحد منها بالرمز صفر. وإذا لم يفعل أي منها ذلك، فالحلقة الأساسية هي التي تفشل، لا CI.

### The unit job (مهمة الوحدة)

تشغّل مهمة `unit` اختبارات Vitest وتستخدم `needs: static`. وهي تعيد استخدام مفتاح التخزين المؤقت نفسه. وهي لا تحتاج إلى متصفحات، لذا يُتخطى تثبيت Playwright. قصيرة ورخيصة وقابلة للتوقع.

### The end-to-end job (مهمة من الطرف إلى الطرف)

`end-to-end` هي الأكبر، وهي تفعل شيئًا لا تفعله `static` و`unit`: تكتب ملف `.env` قبل تشغيل Playwright.

```yaml
- name: Create .env for preview server
  run: |
    cat > .env <<'EOF'
    DATABASE_URL=file:./ci.db
    OPEN_LIBRARY_BASE_URL=https://openlibrary.org
    EOF
```

ثمة أمران يستحقان الملاحظة.

أولًا، القيم صريحة ومملة. النقطة ليست السرية؛ النقطة أن CI يملك مسار قاعدة بياناته الخاص بدلًا من مشاركة إعداد مطور افتراضي عن غير قصد.

ثانيًا، مشروع Shelf الأولي الحالي لا يحتاج إلى `ORIGIN` أو `BETTER_AUTH_SECRET` أو مجلد `tmp/` موجود مسبقًا لمجرد إقلاع خادم المعاينة. إذا أدخلت أعمال المصادقة اللاحقة متغيرات بيئة إضافية وقت التشغيل، فأضف فقط المتغيرات التي يقرأها التطبيق فعلًا. لا تقلّد سقالات CI قديمة.

بعد تهيئة `.env`، تشغّل المهمة `npm run test`. وعند الفشل تشغّل `npm run dossier`، وترفع `playwright-report/` كقطعة أثرية واحدة و`playwright-report/dossier.md` كقطعة أخرى، وكلتاهما بمدة احتفاظ 7 أيام. يحتوي `playwright-report/` بالفعل على التتبع ولقطات الشاشة والفيديو وتقرير HTML. أما ملف الأدلة فرُفع منفصلًا كي يستطيع وكيل أخذ الملخص دون سحب أرشيف التقرير كاملًا.

يشغّل `playwright.config.ts` في Shelf خادم المعاينة بالفعل عبر `webServer`، لذا **لا** يحتاج سير العمل إلى خطوة إضافية لإقلاع الخادم. يستخدم Shelf `command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173'` و`url: 'http://127.0.0.1:4173'` ولا يضبط `reuseExistingServer`. إذا بنيت سير عمل CI لمشروع لا يملك كتلة `webServer` بالفعل، فأضف أولًا إلى إعداد Playwright كتلة `webServer` تشغّل سطح المعاينة نفسه.

### Visual regression safety (أمان الانحدار البصري)

تتضمن حزمة Playwright اختبارات لقطات الشاشة من [الانحدار البصري كحلقة تغذية راجعة](https://stevekinney.com/courses/self-testing-ai-agents/visual-regression-as-a-feedback-loop). وهي تعمل كجزء من مهمة `end-to-end`. وتستقر فروق اللقطات في `playwright-report/test-results/<spec>/` وتُرفع كجزء من قطعة أثرية `playwright-report` عند الفشل. لا حاجة إلى خطوة رفع منفصلة.

### The nightly workflow is out of scope (سير العمل الليلي خارج النطاق)

**لا** تبنِ `.github/workflows/nightly.yml` في هذا المختبر. تأليف عنصر نائب بلا مهام حقيقية يستدعي أسماء أوامر منقولة بالتقليد. مختبرات الملحق ([مختبر: أضف تغطية عبر المتصفحات](https://stevekinney.com/courses/self-testing-ai-agents/lab-add-cross-browser-coverage)، [مختبر: أضف سير عمل تحقق ليلي](https://stevekinney.com/courses/self-testing-ai-agents/lab-add-a-nightly-verification-workflow)) هي المكان الذي تصبح فيه تلك الحلقة الأوسع أو الأبطأ حقيقية، وينزل سير العمل إلى جانب الأوامر التي يحرسها. في هذه المرحلة من الدورة، المهم أن `main.yml` نظيف وصادق ومقابل لأوامر مستودع حقيقية.

> **تحذير**
>
> **لا** توصّل `playwright test --update-snapshots` بمهمة مجدولة، ولا حتى كعنصر نائب. فمهمة cron تحدّث اللقطات ستعيد كتابة كل خط أساس بصري بهدوء كلما عملت، وتدمّر بوابة الانحدار البصري لديك بهدوء. يجب أن يكون تحديث اللقطات دائمًا مطلقًا بشريًا (مهمة `workflow_dispatch`، أو `--update-snapshots` محليًا يتبعه طلب سحب تراجعه).

### Branch protection (حماية الفروع)

في إعدادات مستودع GitHub، فعّل حماية الفروع على `main`:

- اشترط فحوص الحالة: `static` و`unit` و`end-to-end`.
- اشترط أن تكون الفروع محدثة قبل الدمج.
- امنع الدفع القسري.

هذا يحوّل مهام CI إلى بوابات صارمة. سير العمل بحد ذاته مجرد سكربت؛ وحماية الفروع هي ما يجعله بوابة لا يمكنك الالتفاف حولها.

## Acceptance criteria (معايير القبول)

- فتحت `.github/workflows/main.yml` وقرأت كل خطوة في كل مهمة من المهام الثلاث.
- تستطيع الإشارة إلى الخطوة التي تحرس كل طبقة بُنيت في وقت سابق اليوم: lint، وtypecheck، وknip، وgitleaks، وVitest، وPlaywright، والانحدار البصري، ورفع ملف الأدلة.
- تفهم لماذا تستخدم خطوة gitleaks واجهة CLI المباشرة بدلًا من غلاف `gitleaks-action@v2` (الفروع ذات الدفع الأول).
- تفهم لماذا تكتب `end-to-end` ملف `.env` صغيرًا قبل تشغيل Playwright، ولماذا يمكن للمشروع الأولي الحالي استخدام `DATABASE_URL=file:./ci.db` دون إعداد مجلد إضافي.
- تفهم لماذا يستخدم كل من `unit` و`end-to-end` قيمة `needs: static`، وماذا يحدث لهما إذا وصل خطأ lint في طلب سحب.
- شغّلت الأوامر المحلية المقابلة (`npm run lint`، `npm run typecheck`، `npm run knip`، `npm run test:unit`، `npm run test`، `gitleaks dir . --redact --config .gitleaks.toml`) على شجرة عمل نظيفة وخرجت كلها بالرمز صفر.
- إذا كان لمستودعك مصدر بعيد في Git، فقد دفعت إيداعًا معطلًا عمدًا (خطأ lint، أو تأكيد Playwright فاشل) إلى فرع مؤقت وشاهدت المهمة المقابلة تفشل مع إرفاق ملف الأدلة.
- إذا كان لمستودعك مصدر بعيد في Git، فحماية الفروع مفعّلة على `main` وتشترط نجاح مهمتي `static` و`end-to-end` على الأقل.

## Troubleshooting (استكشاف الأخطاء وإصلاحها)

- إذا فشل Playwright في CI لأن Chromium مفقود، فتحقق من أن سير العمل يشغّل `npx playwright install --with-deps chromium` قبل `npm run test`.
- إذا كان YAML سير العمل صالحًا لكن خطوة مسماة غير موجودة محليًا، فأصلح سطح أوامر المستودع أولًا. لا تحل هذا الانحراف بسكربتات shell خاصة بسير العمل.
- إذا كنت تستخدم نسخة مستنسخة من Shelf بلا مصدر بعيد في Git، فتوقف عند تكافؤ الأوامر المحلية مع ملفات سير عمل صالحة. لا تدّعِ أن حلقة تنزيل القطع الأثرية المستضافة تعمل حتى يُوصل المستودع بـ GitHub.
- إذا قسّمت الفحوص الثابتة إلى مهام متعددة، فتأكد أن ذلك القرار متعمد ومشروح. يُبقي Shelf عليها مجتمعة لأنها قصيرة وتتشارك تكلفة الإعداد نفسها.

## The agent-loop check (فحص حلقة الوكيل)

المغزى الكامل من هذا الدرس: عندما يفشل CI، هل يستطيع الوكيل التعافي دونك؟

أنشئ فرع ميزة بخطأ متعمد لا يلتقطه إلا CI—شيء خاص بالبيئة. أحد الخيارات السهلة: اختبار يستخدم متغير بيئة محليًا فقط (`process.env.MY_MACHINE`) ويفشل عندما يشغّله CI على جهاز Linux جديد.

ادفع الفرع. انتظر حتى يفشل CI.

افتح Claude Code. قل:

> فشل أحدث تشغيل لـ CI على الفرع `<branch-name>`. نزّل قطعة أثرية ملف الأدلة، واقرأها، وشخّص الفشل، واقترح إصلاحًا، وادفع إيداعًا جديدًا.

ينبغي أن يقوم الوكيل بما يلي:

1. استخدام `gh run list` أو `gh run view` للعثور على التشغيل الفاشل.
2. استخدام `gh run download` لسحب قطعة أثرية ملف الأدلة.
3. قراءة ملف الأدلة.
4. تحديد المشكلة الخاصة بالبيئة.
5. إصلاحها.
6. الدفع.

ينبغي أن يتحول تشغيل CI الجديد إلى الأخضر. ولا ينبغي أن تحتاج إلى لصق رسالة خطأ واحدة.

### The agent-loop acceptance (قبول حلقة الوكيل)

- إذا كان لمستودعك مصدر بعيد في Git، فقد أعطيت الوكيل اسم الفرع فقط وتعليمات قراءة ملف الأدلة.
- إذا كان لمستودعك مصدر بعيد في Git، فقد استرجع الوكيل ملف الأدلة من تشغيل GitHub Actions دون أن تنسخه أنت.
- إذا كان لمستودعك مصدر بعيد في Git، فقد حدد الوكيل السبب الجذري من ملف الأدلة وحده.
- إذا كان لمستودعك مصدر بعيد في Git، فقد دفع الوكيل إصلاحًا جعل CI أخضر في التشغيل التالي.
- إذا كان لمستودعك مصدر بعيد في Git، فلم تكن بحاجة إلى لصق أي رسائل خطأ في المحادثة.

## Extra goals (أهداف إضافية)

- أضف استراتيجية مصفوفة إلى مهمة `end-to-end` كي يعمل Playwright على Chromium وFirefox وWebKit في كل تشغيل (أو احصر المصفوفة في طلبات السحب فقط لتوفير الدقائق).
- أضف تقسيم Playwright (sharding) إلى مهمة `end-to-end` لتوازي الحزمة عبر عدة مشغلات.
- أضف خطوة تعليق على طلب السحب تنشر ملخصًا لنتائج الاختبارات وروابط للقطع الأثرية، باستخدام [أكشن تعليق طلبات السحب في GitHub Actions](https://github.com/marketplace/actions/add-pr-comment) أو ما يعادله.
- اربط MCP المخصص من [كتابة غلاف MCP مخصص](https://stevekinney.com/courses/self-testing-ai-agents/writing-a-custom-mcp-wrapper) باختبار دخان بعد النشر: بعد الدمج في main، شغّل `verify_shelf_page` مقابل بيئة الاختبار.
- شغّل Bugbot (إن لم يكن مدمجًا بالفعل) واجعل اكتماله فحص حالة مطلوبًا.
- اكتب نقطة دخول واحدة `workflow_dispatch` تتيح لك تشغيل الخط بأكمله يدويًا على أي فرع من واجهة GitHub.

## The one thing to remember (الشيء الوحيد الذي يجب تذكره)

CI هو المكان الذي تلتقي فيه حلقات يوم كامل من العمل للفحص الأخير قبل الدمج. ينبغي أن تقابل كل مهمة حلقة بنيتها خلال الورشة—[الطبقة الثابتة](https://stevekinney.com/courses/self-testing-ai-agents/the-static-layer-as-underlayment)، [اختبارات Playwright](https://stevekinney.com/courses/self-testing-ai-agents/locators-and-the-accessibility-hierarchy)، [لقطات الشاشة](https://stevekinney.com/courses/self-testing-ai-agents/visual-regression-as-a-feedback-loop)، [ملف الأدلة](https://stevekinney.com/courses/self-testing-ai-agents/failure-dossiers-what-agents-actually-need-from-a-red-build). وينبغي أن يكون كل فشل مقروءًا بما يكفي ليتمكن الوكيل من التعافي دونك. إذا كان CI يعمل ولا يستطيع الوكيل التعافي، فملف الأدلة ضعيف. وإذا كان الوكيل يستطيع التعافي لكن CI بطيء، فالتخزين المؤقت والتوازي لديك يحتاجان إلى عمل. اضبط الاثنين حتى تعمل الحلقة دونك.

## Further reading (قراءات إضافية)

- [الحل](https://stevekinney.com/courses/self-testing-ai-agents/write-the-ci-workflow-from-scratch-solution)
- [CI كحلقة الملاذ الأخير](https://stevekinney.com/courses/self-testing-ai-agents/ci-as-the-loop-of-last-resort)
- [التحقق بعد الدمج وبعد النشر](https://stevekinney.com/courses/self-testing-ai-agents/post-merge-and-post-deploy-validation)
- [حلقات التحقق الليلية](https://stevekinney.com/courses/self-testing-ai-agents/nightly-verification-loops)
- [المشروع الختامي: الحلقة بأكملها، من الطرف إلى الطرف](https://stevekinney.com/courses/self-testing-ai-agents/capstone-the-whole-loop-end-to-end)
