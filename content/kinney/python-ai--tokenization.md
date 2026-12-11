---
title: "Tokenization — From Text to Tensors (الترميز — من النص إلى الموتّرات)"
lang: ar
source: "https://stevekinney.com/courses/python-ai/tokenization"
---

> **النقاط الرئيسية**
>
> - **subword tokenization (ترميز الكلمات الفرعية، BPE/WordPiece/SentencePiece)** يوازن بين التغطية وحجم المفردات
> - يجب أن تطابق **special tokens (الرموز الخاصة)** و**attention masks (أقنعة الانتباه)** و**token type IDs (معرّفات نوع الرمز)** توقّعات النموذج
> - استخدم **truncation (البتر)** و**padding (الحشو)** بحكمة؛ و**sliding windows (النوافذ المنزلقة)** مع الـ stride تحافظ على السياق عبر المقاطع
> - تربط **offsets (الإزاحات)** الرموز بنطاقات النص لمهام مثل **named entity recognition (التعرّف على الكيانات المسمّاة)** والإبراز
> - فضّل **fast tokenizers (المُرمِّزات السريعة)**؛ وأعد استخدام نسخة واحدة ورمّز على دفعات للسرعة

## Overview (نظرة عامة)

يحوّل الـ **tokenization (الترميز)** النص الخام إلى **token IDs (معرّفات رموز)** يمكن للنماذج معالجتها. ولأن الشبكات العصبية لا تفهم سوى الأرقام، فإن الـ tokenization يجسر الفجوة بين النص البشري ونماذج الذكاء الاصطناعي عبر أربع خطوات رئيسية: تقسيم النص إلى وحدات أصغر (**tokens (رموز)**)، وربط الـ tokens بـ**unique IDs (معرّفات فريدة)** من **vocabulary (مفردات)** معيّنة، وإضافة **special tokens (الرموز الخاصة)** تعطي النموذج تعليمات، وإنشاء **attention masks (أقنعة الانتباه)** للتعامل مع الـ batches بكفاءة.

## Notebook (الدفتر)

اطّلع على الدفتر المرافق: [الترميز](https://colab.research.google.com/drive/15cChgqEWrWTtWApWRBSQBqFpmWDe2ZR7?usp=sharing)

## Setting up tokenizers (إعداد المُرمِّزات)

تستخدم النماذج المختلفة استراتيجيات ترميز مختلفة. لنستكشف أكثرها شيوعًا:

```python
from transformers import AutoTokenizer

# Load tokenizers for different models
tokenizers = {
    "BERT": AutoTokenizer.from_pretrained("bert-base-uncased"),
    "GPT-2": AutoTokenizer.from_pretrained("gpt2"),
    "RoBERTa": AutoTokenizer.from_pretrained("roberta-base"),
    "T5": AutoTokenizer.from_pretrained("t5-small")
}

# Check vocabulary sizes
for name, tokenizer in tokenizers.items():
    print(f"{name}: Vocabulary size = {tokenizer.vocab_size:,}")
```

لكل **tokenizer (مُرمِّز)** **fixed vocabulary (مفردات ثابتة)**. فيعرف BERT نحو 30,000 **unique token (رمز فريد)**، بينما يعرف GPT-2 نحو 50,000. وأي كلمة ليست في هذه الـ vocabulary تُقسَّم إلى **subwords (كلمات فرعية)** أصغر أو تُوسَم بأنها **unknown (غير معروفة)**.

## Basic tokenization (الترميز الأساسي)

تقسّم الخطوة الأساسية النص إلى **tokens (رموز)**. فالكلمات الشائعة تصبح **single tokens (رموزًا مفردة)**، بينما تنقسم الكلمات النادرة إلى **subwords (كلمات فرعية)**:

```python
text = "Hello, world! Tokenization is the process of converting text into tokens."
tokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")

# Tokenize the text
tokens = tokenizer.tokenize(text)
print(tokens)
# Output: ['hello', ',', 'world', '!', 'token', '##ization', 'is', ...]
```

تشير البادئة `##` في مُرمِّز BERT إلى أن الـ token استمرار للـ token السابق. وهذا النهج القائم على الـ subwords يتيح للنماذج التعامل مع الكلمات النادرة بتقسيمها إلى أجزاء مألوفة.

## From tokens to IDs (من الرموز إلى المعرّفات)

تحتاج النماذج إلى أرقام لا إلى نص. ويرتبط كل token بـ**unique ID (معرّف فريد)**:

```python
text = "Hello, world!"
tokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")

# The encode method tokenizes and converts to IDs in one step
token_ids = tokenizer.encode(text)

print(f"Original Text: {text}")
print(f"Token IDs: {token_ids}")
# Output: Token IDs: [101, 7592, 1010, 2088, 999, 102]
```

يمثّل كل رقم token محدّدًا: «hello» → 7592، و«world» → 2088. ويعالج النموذج هذه الأرقام لا النص الأصلي.

## Special tokens (الرموز الخاصة)

توفّر الـ special tokens بنية وتعليمات للنموذج:

```python
# BERT adds special tokens automatically
decoded = tokenizer.decode(token_ids)
print(f"Decoded: {decoded}")
# Output: [CLS] hello , world ! [SEP]
```

يحدّد **`[CLS]`** (101) بداية الـ sequence، ويُستخدم في مهام الـ classification. ويفصل **`[SEP]`** (102) بين الـ segments المختلفة أو يحدّد النهاية. ويملأ **`[PAD]`** (0) الـ sequences الأقصر لتوافق طول الـ batch. ويستبدل **`[UNK]`** الكلمات غير المعروفة غير الموجودة في المفردات. ويُستخدم **`[MASK]`** في **masked language modeling (نمذجة اللغة المقنّعة)** أثناء التدريب.

هذه الـ tokens بالغة الأهمية لأداء النموذج. فبدونها لن يفهم النموذج أين تبدأ الـ sequences وأين تنتهي أو كيف يتعامل مع الـ segments المختلفة.

## Batching and attention masks (المعالجة الدفعية وأقنعة الانتباه)

تكون النماذج أكثر كفاءة عند معالجة نصوص متعدّدة **batch (دفعةً واحدة)**. لكن النصوص المجمّعة في batch تتفاوت أطوالها. ويحلّ الـ padding هذه المشكلة، لكن كيف يعرف النموذج أي الـ tokens يتجاهل؟ تجيب الـ attention masks عن ذلك.

### The flashlight analogy (تشبيه المصباح)

تخيّل الـ attention mask كمصباح في غرفة مظلمة. فأنت تريد إضاءة الكلمات الحقيقية فقط دون الـ padding. ويخبر الـ mask النموذج بمكان «تسليط ضوئه» (أي مكان الـ attention):

```python
texts = [
    "The cat sat on the mat.",
    "The cat sat.",
]

tokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")
inputs = tokenizer(texts, padding=True, return_tensors="pt")

print("Token IDs:")
print(inputs["input_ids"])
print("\nAttention Mask:")
print(inputs["attention_mask"])
```

يوضّح المخرج كيف يعمل الـ padding:

```
Token IDs:
[[101, 1996, 4937, 3323, 2006, 1996, 13523, 1012, 102],
 [101, 1996, 4937, 3323, 1012, 102, 0, 0, 0]]

Attention Mask:
[[1, 1, 1, 1, 1, 1, 1, 1, 1],
 [1, 1, 1, 1, 1, 1, 0, 0, 0]]
```

كل رقم في الـ attention mask يشبه مفتاح إضاءة: `1` تعني «انظر إلى هذه الكلمة!» و`0` تعني «تجاهل هذه، فهي مجرّد padding».

## Comparing tokenizers (مقارنة المُرمِّزات)

تتعامل الـ tokenizers المختلفة مع النص نفسه بطرق مختلفة:

```python
text = "Uncommon-tokenization: transformers' tokenizers are fast."

for name, tok in tokenizers.items():
    tokens = tok.tokenize(text)
    print(f"{name}: {len(tokens)} tokens")
    print(f"  Sample: {tokens[:5]}...")
```

قد يقسّم BERT كلمة «Uncommon» إلى `['un', '##common']` بينما يحتفظ بها GPT-2 كاملة. ويستخدم RoBERTa **byte-level encoding (ترميزًا على مستوى البايت)**، ويستخدم T5 تقنية SentencePiece. ولكل نهج مقايضات بين حجم الـ vocabulary والتعامل مع الكلمات النادرة والدعم متعدّد اللغات.

## Practical tokenization settings (إعدادات الترميز العملية)

تتحكّم معاملات رئيسية في سلوك الـ tokenization:

```python
# Full tokenization with all options
encoded = tokenizer(
    text,
    padding="max_length",      # Pad to max_length
    truncation=True,           # Cut if too long
    max_length=128,           # Maximum sequence length
    return_tensors="pt",      # Return PyTorch tensors
    return_offsets_mapping=True,  # Character spans
    return_attention_mask=True    # Attention mask
)
```

تشمل خيارات **`padding`** القيمة `'longest'` للحشو الديناميكي لكل batch، والقيمة `'max_length'` للأشكال الثابتة عبر الـ batches، والقيمة `False` لعدم الـ padding. ويضمن **`truncation`** أن تتناسب الـ sequences مع حدود النموذج. ويمكن أن يكون **`return_tensors`** القيمة `"pt"` لـ PyTorch، أو `"tf"` لـ TensorFlow، أو `None` للقوائم.

## Handling long documents (التعامل مع المستندات الطويلة)

تتجاوز النصوص الطويلة حدود النموذج، ولا بدّ من تقطيعها بذكاء:

```python
long_text = "Very long document..." * 100

# Use sliding windows with overlap
encoded = tokenizer(
    long_text,
    max_length=512,
    truncation=True,
    return_overflowing_tokens=True,
    stride=64,  # Overlap between chunks
)

print(f"Number of chunks: {len(encoded['input_ids'])}")
```

ينشئ المعامل `stride` تداخلًا بين الـ chunks، ما يحافظ على السياق عند الحدود. وهذا يحسّن التماسك في مهام مثل الـ question answering أو الـ summarization.

## Decoding and offsets (فك الترميز وربط الإزاحات)

حوّل الـ IDs مرة أخرى إلى نص وتتبّع مواضع الأحرف:

```python
# Encode with offset mapping
enc = tokenizer(
    "The quick brown fox",
    return_offsets_mapping=True
)

# Decode back to text
decoded = tokenizer.decode(enc["input_ids"], skip_special_tokens=True)

# Offsets show character spans for each token
for token_id, (start, end) in zip(enc["input_ids"], enc["offset_mapping"]):
    if start != end:  # Skip special tokens
        token = tokenizer.decode([token_id])
        original_span = text[start:end]
        print(f"Token: '{token}' maps to characters {start}:{end} = '{original_span}'")
```

يتيح **offset mapping (ربط الإزاحات)** محاذاة دقيقة بين تنبؤات النموذج والنص الأصلي، وهو أمر ضروري لمهام مثل الـ named entity recognition أو إبراز نطاقات محدّدة.

## How subword tokenization works (كيف يعمل ترميز الكلمات الفرعية)

تستخدم الـ tokenizers الحديثة **subword algorithms (خوارزميات الكلمات الفرعية)** للموازنة بين حجم الـ vocabulary والتغطية:

يبدأ **byte-pair encoding (BPE، ترميز أزواج البايتات)** بالأحرف ثم يدمج الأزواج الأكثر تكرارًا. ويستخدم **WordPiece** (الذي يعتمد عليه BERT) تقييمًا قائمًا على الأرجحية لعمليات الدمج. ويتعامل **SentencePiece** مع النص كـ**raw bytes (بايتات خام)**، ما يتيح ترميزًا مستقلًا عن اللغة.

تُطبّع العملية النص (تحويله إلى أحرف صغيرة، وتطبيع unicode)، ثم تقسّمه مسبقًا إلى **rough chunks (مقاطع أولية)** (المسافات وعلامات الترقيم)، ثم تطبّق قواعد الدمج المتعلّمة لإنشاء الـ subwords، ثم تربط الـ tokens النهائية بمعرّفات الـ vocabulary.

## Performance tuning (تحسين الأداء)

توفّر الـ **fast tokenizers (المُرمِّزات السريعة)** تسريعًا ملحوظًا:

```python
# Fast tokenizers have additional capabilities
fast_tokenizer = AutoTokenizer.from_pretrained("bert-base-uncased", use_fast=True)

# Batch tokenization is vectorized
texts = ["Text 1", "Text 2", "Text 3"] * 100
%timeit fast_tokenizer(texts, padding=True, truncation=True)
```

تشمل نصائح التحسين إعادة استخدام نسخ الـ tokenizer لتجنّب إعادة تحميل الـ vocabulary، ومعالجة النصوص على شكل batch واحد بدلًا من معالجتها فرادى، واستخدام الـ fast tokenizers للحصول على سرعة أكبر <span dir="ltr">10-100</span> مرة، وتخزين مجموعات البيانات المرمّزة مؤقتًا لتجنّب المعالجة المتكرّرة.

## Common pitfalls and fixes (المزالق الشائعة وحلولها)

> **Mismatched Tokenizers (عدم توافق المُرمِّزات)**
>
> اقرن دائمًا الـ tokenizer نفسه بنموذجه بدقة. فاستخدام tokenizer الخاص بـ BERT مع نموذج GPT-2 ينتج مخرجات رديئة.

> **Handling special characters (التعامل مع الأحرف الخاصة)**
>
> تحقّق من كيفية تعامل مُرمِّزك مع unicode والرموز التعبيرية والأحرف الخاصة. فبعضها يطبّع بشكل مكثّف، وبعضها يحافظ على كل شيء.

> **Wrong max length (طول أقصى خاطئ)**
>
> الـ truncation الصغير جدًا يفقد سياقًا بالغ الأهمية. والكبير جدًا يهدر الذاكرة. افحص بياناتك لتعرف الأطوال المثلى.

## Token type IDs and segments (معرّفات نوع الرمز والتعامل مع المقاطع)

تستخدم بعض النماذج (مثل BERT) **token type IDs (معرّفات نوع الرمز)** للمدخلات المزدوجة:

```python
# Question-answering or sentence pair classification
question = "What is tokenization?"
context = "Tokenization converts text to numbers for models to process."

inputs = tokenizer(
    question,
    context,
    return_token_type_ids=True
)

# Token type IDs mark which segment each token belongs to
print(inputs["token_type_ids"])
# [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1]
#  <-- question --> <---- context ----->
```

## Advanced tokenization patterns (أنماط ترميز متقدّمة)

في الأنظمة الإنتاجية، ضع هذه الأنماط في الحسبان:

```python
class SmartTokenizer:
    def __init__(self, model_name, max_length=512):
        self.tokenizer = AutoTokenizer.from_pretrained(model_name)
        self.max_length = max_length

    def tokenize_batch(self, texts, **kwargs):
        # Default settings for consistency
        return self.tokenizer(
            texts,
            padding="longest",
            truncation=True,
            max_length=self.max_length,
            return_tensors="pt",
            **kwargs
        )

    def smart_truncate(self, text, preserve_end=False):
        # Sometimes the end of text is more important
        tokens = self.tokenizer.tokenize(text)
        if len(tokens) > self.max_length - 2:  # Account for special tokens
            if preserve_end:
                tokens = tokens[-(self.max_length - 2):]
            else:
                tokens = tokens[:self.max_length - 2]
        return self.tokenizer.convert_tokens_to_ids(tokens)
```

## Debugging tokenization (تنقيح الترميز)

عندما تسوء الأمور، افحص عملية الـ tokenization:

```python
def debug_tokenization(tokenizer, text):
    # Step-by-step breakdown
    tokens = tokenizer.tokenize(text)
    token_ids = tokenizer.convert_tokens_to_ids(tokens)
    decoded = tokenizer.decode(token_ids)

    print(f"Original: {text}")
    print(f"Tokens: {tokens}")
    print(f"IDs: {token_ids}")
    print(f"Decoded: {decoded}")
    print(f"Matches original? {decoded.lower() == text.lower()}")

    # Check special tokens
    full_ids = tokenizer.encode(text)
    print(f"With special tokens: {full_ids}")
    print(f"Special token positions: {[i for i, id in enumerate(full_ids)
                                       if id in tokenizer.all_special_ids]}")
```

## Conclusion (Conclusion (الخاتمة) {#conclusion})

الـ tokenization هو أساس جميع مهام معالجة اللغة الطبيعية. وفهم كيف يتحوّل النص إلى أرقام، وكيف يعمل الـ padding والـ attention masks، وكيف تتصرّف الـ tokenizers المختلفة يساعدك على تنقيح المشكلات وتحسين الأداء وبناء تطبيقات أكثر تطورًا. فكل سلسلة نصية يعالجها نموذج لغوي تمرّ بهذا التحوّل الحاسم من نص مقروء بشريًا إلى **tensors (موتّرات)** جاهزة للنموذج.

## Further reading (قراءات إضافية)

- ملخّص الـ tokenizers في Transformers: [https://huggingface.co/docs/transformers/main/en/tokenizer_summary](https://huggingface.co/docs/transformers/main/en/tokenizer_summary)
- مكتبة Tokenizers: [https://huggingface.co/docs/tokenizers/index](https://huggingface.co/docs/tokenizers/index)
- **byte-pair encoding (BPE، Sennrich وآخرون، 2015)**: [https://arxiv.org/abs/1508.07909](https://arxiv.org/abs/1508.07909)
- WordPiece (Schuster وNakajima، 2012): [https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/37842.pdf](https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/37842.pdf)
- SentencePiece (Kudo وRichardson، 2018): [https://arxiv.org/abs/1808.06226](https://arxiv.org/abs/1808.06226)
