---
title: "Installing OpenClaw (تثبيت OpenClaw)"
lang: ar
source: "https://stevekinney.com/courses/openclaw/installation"
---

يمكنك تنزيل التطبيق من [موقع OpenClaw](https://openclaw.ai/).

![قسم البدء السريع في موقع OpenClaw يعرض تنزيلات تطبيق سطح المكتب لكل من macOS وWindows وLinux](/images/kinney/d2abd39dc09da6c7.webp)

ويمكنك أيضًا تشغيل هذا الأمر من سطر الأوامر:

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

وإذا انتقلنا إلى تطبيق سطح المكتب، سنرى شيئًا يشبه هذا.

![شاشة ترحيب OpenClaw](/images/kinney/cc47dcdedf03c4b6.webp)

يمكنك استخدام التطبيق لتثبيت OpenClaw على حاسوبك أو للاتصال ببوابة OpenClaw بعيدة. ولغرضنا، سنثبّته محليًا على هذا الجهاز.

![شاشة الإعداد التي تسأل أين ينبغي أن يعمل المساعد، مع اختيار خيار «على هذا الجهاز»](/images/kinney/d2b15d0313ca9cdd.webp)

ثم يمضي قُدُمًا في تثبيت كل شيء وإعداده.

![شاشة الإعداد أثناء تثبيت OpenClaw وتشغيل خدمة البوابة في الخلفية](/images/kinney/e4d145566addc97e.webp)

اتركه يمضي قُدُمًا، فسيستغرق بعض الوقت حتى يصبح جاهزًا. كما أنه يثبّت واجهة سطر الأوامر (CLI) والوكيل العامل في الخلفية، ليبقى OpenClaw مستمرًّا في العمل حتى بعد إغلاقك التطبيق، ما دام حاسوبك يعمل.

وبمجرد أن يبدأ العمل، يمكنك اتباع عملية ربطه بمزوّد النموذج الذي نختاره.

![شاشة «Connect your AI» التي تسرد Claude Code وCodex وLM Studio وOllama](/images/kinney/fe7767d628080b96.webp)

وبمجرد أن تفعل ذلك، ستكون جاهزًا للانطلاق.

![نافذة دردشة OpenClaw تبلّغ بأن الاستدلال جاهز](/images/kinney/14bd9330549ca47f.webp)

نصيحتي في هذه المرحلة هي تشغيل `openclaw doctor` أو `openclaw doctor --fix` ليجري فحص تهيئتك ويطبّق أي تعديلات لازمة.
