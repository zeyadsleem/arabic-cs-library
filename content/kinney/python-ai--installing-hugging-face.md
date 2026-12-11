---
title: "Installing Hugging Face (تثبيت Hugging Face)"
lang: ar
source: "https://stevekinney.com/courses/python-ai/installing-hugging-face"
---

> **على الأرجح لن تحتاج إلى القيام بذلك.**
>
> لكن، تحسّبًا لذلك—إليك بعض التعليمات.

لتثبيت واجهة سطر الأوامر (CLI) الخاصة بـ Hugging Face، ستحتاج أساسًا إلى **تثبيت مكتبة `huggingface_hub`**. وينبغي أن تثبّت مكتبة `huggingface_hub` باستخدام `pip`، مدير حزم Python.

ويُعدّ هذا «أول الأمور وأهمّها» التي ينبغي القيام بها.

```bash
pip install huggingface_hub
```

بدلًا من ذلك، يمكنك استخدام العلم `-U` لضمان الحصول على نسخة محدّثة أو أحدث إصدار من الحزمة:

```bash
pip install -U huggingface_hub
```

بمجرد تثبيت `huggingface_hub`، يمكنك استخدام أوامر واجهة سطر الأوامر مثل `hugging face CLI login` للتفاعل مع Hugging Face Hub من الطرفية.

## Logging in (تسجيل الدخول)

بعد تثبيت واجهة سطر الأوامر، ستحتاج إلى [رمز وصول](https://huggingface.co/settings/tokens). ثم يمكنك تشغيل واجهة سطر الأوامر لتسجيل الدخول.

```bash
huggingface-cli login
```

الصق رمز الوصول الخاص بك وستكون جاهزًا.
