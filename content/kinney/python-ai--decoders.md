---
title: "Decoders and Text Generation (المفكّكات وتوليد النص)"
lang: ar
source: "https://stevekinney.com/courses/python-ai/decoders"
---

> **الخلاصات الأساسية**
>
> - اختر **decoding strategy (طريقة فك الترميز)** حسب الهدف: greedy/beam لأجل الحتمية، وtop-p/k مع الحرارة لأجل الإبداع
> - اضبط التكرار بـ**repetition penalties (العقوبات)** وno-repeat n-grams؛ وحدّد **stop conditions (شروط إيقاف)** صريحة
> - فضّل `max_new_tokens` للوضوح مع المطالبات الطويلة؛ واضبط دائمًا معالجة EOS
> - فعّل **KV cache** للـ streaming؛ ورتّب الدفعات حسب الطول لأجل الإنتاجية
> - استخدم **processors/warpers (المعالجات والمحوّلات)** لتشكيل الـ logits قبل أخذ العيّنات

## Overview (نظرة عامة)

تولّد المعماريات المعتمدة على الـ **decoder-only (المفكّك فقط)** النص **autoregressive (توليدًا انحداريًا تلقائيًا)**، إذ تتنبأ بالـ token التالي بناءً على السياق السابق. وتُجيد نماذج مثل GPT توليد نص جديد بكتابة القصص والإجابة عن الأسئلة وإكمال الجمل، رمزًا تلو الآخر. وفهم كيفية عمل هذه النماذج يكشف المعمارية والخطوات المتتابعة التي تقف وراء توليد النص.

## Notebook (دفتر الملاحظات)

اطّلع على الدفتر المرافق: [المفكّكات](https://colab.research.google.com/drive/1ZUmRw8pTJaGum1gzJZ4H49X9aWkd9zfW?usp=sharing)

## Causal attention: the one-way window (الانتباه السببي: النافذة أحادية الاتجاه)

تخيّل أنك تقرأ رواية بوليسية صفحة تلو الأخرى — ترى كل ما حدث سابقًا لكن لا يمكنك إلقاء نظرة على الصفحات القادمة. **causal attention mask (قناع الانتباه السببي)** يجعل نماذج اللغة تتصرف بالطريقة نفسها. فعند توليد الـ token التالي، يُخفي الـ mask كل الكلمات المستقبلية، فلا يستطيع النموذج الانتباه إلا إلى الكلمات التي أنتجها بالفعل.

الفرق الجوهري بين نماذج توليد النص (**decoders، المفكّكات**) ونماذج فهم النص (**encoders، المشفّرات**) هو طريقة رؤيتها للمدخل:

**The encoder (المشفّر، مثل BERT)** يستخدم **bidirectional attention (الأقنعة ثنائية الاتجاه)**. فعند تحليل «sat» في «the cat sat on the mat»، يرى كلًا من «the cat» (قبلها) و«on the mat» (بعدها). مثالي لفهم السياق الكامل.

**The decoder (المفكّك، مثل GPT)** يستخدم الـ causal attention. فعند توليد «sat»، لا يرى إلا «the cat» التي سبقتها. ولا يستطيع رؤية المستقبل لأن تلك الكلمات لم توجد بعد.

هذا القيد جوهري — فعند توليد النص، على النموذج أن يتنبأ بالكلمة التالية بناءً على ما كتبه هو فقط.

## Visualizing the causal mask (تصوير القناع السببي)

يمنع الـ causal mask النموذج صراحةً من الـ attention إلى الـ tokens المستقبلية بوضع درجات انتباهها عند سالب ما لا نهاية قبل تطبيق softmax:

```python
import torch
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np

# Create a causal mask for 5 tokens
sequence_length = 5
causal_mask = torch.triu(torch.ones(sequence_length, sequence_length) * -1e9, diagonal=1)

# Visualize the mask
plt.figure(figsize=(6, 6))
sns.heatmap(causal_mask, cmap='viridis', annot=True, fmt=".0f", cbar=False,
            xticklabels=np.arange(sequence_length), yticklabels=np.arange(sequence_length))
plt.title("Causal Attention Mask Heatmap")
plt.xlabel("Key Token Index")
plt.ylabel("Query Token Index")
plt.show()
```

في القناع، تعني `0` «انتبه» وتشير الأرقام السالبة الكبيرة إلى «تجاهل». وهذا يضمن ألا يؤثر كل موضع إلا في نفسه والمواضع السابقة، مما ينشئ نمط التوليد من اليسار إلى اليمين.

## Decoder architecture (معمارية المفكّك)

نموذج معتمد على المفكّك فقط مثل GPT-2 هو **stack (كومة)** من **decoder blocks (كتل مفكّك)** متطابقة. ولكل كتلة مكوّنان رئيسيان:

**Masked multi-head self-attention (الانتباه الذاتي متعدد الرؤوس المقنّع)** يطبّق القناع السببي الذي ناقشناه، فيتيح للنموذج وزن أهمية الكلمات السابقة. و**Feed-Forward Neural Network (الشبكة العصبية الأمامية)** تعالج ناتج الانتباه، مضيفةً عمقًا حسابيًا لتعلّم أنماط معقّدة.

تعالج هذه الـ stack **token embeddings (تضمينات الرموز)**، ويغذّي ناتج الكتلة الأخيرة **language modeling head (رأس نمذجة اللغة)** — طبقة خطية تُسقط التمثيل النهائي في متجه ضخم يحمل درجة واحدة لكل كلمة في المفردات:

```python
from transformers import AutoTokenizer, AutoModelForCausalLM

model_name = "gpt2-medium"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(model_name)

# Make sure the tokenizer has a padding token for batching
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

# The language modeling head
print("Language Modeling Head (Output Layer):")
print(model.lm_head)
print(f"Vocabulary size: {tokenizer.vocab_size}")
```

## Autoregressive generation (التوليد الانحداري التلقائي)

**Autoregressive generation (التوليد الانحداري التلقائي)** مصطلح فخم لفكرة بسيطة: تنبؤ النموذج التالي يعتمد على تنبؤاته السابقة. وتتبع عملية التوليد حلقة خطوة بخطوة:

1. ابدأ بـ**prompt (التوجيه)**
2. يتنبأ النموذج بـ**probabilities for the next token (احتمالات الرمز التالي)**
3. تختار الـ decoding strategy token واحدًا من **probability distribution (التوزيع الاحتمالي)**
4. يُضاف الرمز المختار إلى متتالية المدخل
5. كرّر من الخطوة 2 حتى يُولَّد **stop token (رمز إيقاف)** أو يُبلَغ الطول الأقصى

والجزء الأكثر إثارة هو الخطوة 3: كيف نختار الرمز التالي؟

## Decoding strategies (استراتيجيات فك الترميز)

### Greedy search (البحث الجشع)

يختار **greedy search (البحث الجشع)** دائمًا الـ token التالي الأكثر احتمالًا. وهو سريع وقابل للتوقّع، لكنه غالبًا ينتج نصًا مملًا ومتكررًا:

```python
prompt = "The future of artificial intelligence is"
inputs = tokenizer(prompt, return_tensors="pt")

# Generate with greedy search
greedy_output = model.generate(
    inputs.input_ids,
    max_new_tokens=20,
    num_beams=1,
    do_sample=False
)

print("Greedy Search Output:")
print(tokenizer.decode(greedy_output[0], skip_special_tokens=True))
```

### Sampling with temperature (أخذ العيّنات مع الحرارة)

بدلًا من اختيار الـ token الأعلى دائمًا، يمكننا أخذ عيّنات من التوزيع الاحتمالي. و**temperature (الحرارة)** تتحكّم في **randomness (العشوائية)**:

```python
import torch.nn.functional as F

# Get the model's predicted probabilities for the next word
with torch.no_grad():
    outputs = model(**inputs)
    next_token_logits = outputs.logits[:, -1, :]
    probs = F.softmax(next_token_logits, dim=-1).cpu().numpy().flatten()

# Function to apply temperature
def apply_temperature(logits, temperature):
    return F.softmax(logits / temperature, dim=-1).cpu().numpy().flatten()

# Visualize temperature effects
temperatures = [0.1, 0.7, 1.5]

plt.figure(figsize=(15, 5))
for i, temp in enumerate(temperatures):
    plt.subplot(1, len(temperatures), i + 1)
    temp_probs = apply_temperature(next_token_logits, temp)
    # Get top 20 tokens for visualization
    topk_probs, topk_indices = torch.topk(torch.from_numpy(temp_probs), 20)
    topk_tokens = [tokenizer.decode(i) for i in topk_indices]

    plt.bar(topk_tokens, topk_probs.numpy(), color='skyblue')
    plt.title(f"Temperature = {temp}")
    plt.xticks(rotation=90)
    plt.ylabel("Probability")

plt.tight_layout()
plt.show()

# Generate with sampling
sampling_output = model.generate(
    inputs.input_ids,
    max_new_tokens=50,
    do_sample=True,
    temperature=0.7,
    top_k=0
)

print("\nSampling with Temperature (0.7):")
print(tokenizer.decode(sampling_output[0], skip_special_tokens=True))
```

**Low temperature (الحرارة المنخفضة، 0.2)** تجعل التوزيع «أكثر حدّة» — فيصبح النموذج واثقًا ومحافظًا، على غرار البحث الجشع. و**high temperature (الحرارة المرتفعة، 1.5)** تُسطّح التوزيع — فيخاطر النموذج، ما يؤدي إلى نص إبداعي أو غير منطقي.

فكّر في الـ temperature كمِقبض للإبداع: اخفضه للأمان وارفعه للتجريب.

### Top-K and top-P (nucleus) sampling (أخذ العيّنات Top-K وTop-P (النواة))

قد يُنتج أخذ العيّنات كلمات غريبة إن اختار عشوائيًا رموزًا منخفضة الاحتمال. لذلك نرشّح التوزيع قبل أخذ العيّنات:

**Top-K sampling (أخذ العيّنات Top-K)** لا ينظر إلا إلى الـ tokens الـ k الأكثر احتمالًا. فمع `top_k=50`، يأخذ النموذج عيّناته من 50 كلمة فقط هي الأكثر احتمالًا.

**Top-P (nucleus) sampling (أخذ العيّنات Top-P)** يتكيّف ديناميكيًا. فهو ينظر إلى أصغر مجموعة من الرموز يتجاوز مجموع احتمالاتها التراكمي العتبة p. فإذا كان `p=0.9`، أخذ عيّناته من الرموز التي تشكّل 90% من كتلة الاحتمال.

```python
# Generate with Top-P (Nucleus) Sampling
nucleus_output = model.generate(
    inputs.input_ids,
    max_new_tokens=50,
    do_sample=True,
    top_p=0.92,
    top_k=0  # Disable top-k
)

print(tokenizer.decode(nucleus_output[0], skip_special_tokens=True))
```

يُوصى عمومًا بـTop-P لتوليد نص عالي الجودة لأنه يتكيّف مع الحالة — فحين يكون النموذج واثقًا ينظر في كلمات قليلة، وحين يكون مترددًا ينظر في كلمات كثيرة.

## Common limitations (القيود الشائعة)

**Context window (نافذة السياق)**: للنماذج ذاكرة محدودة. ولـGPT-2 context window من 1024 token — لا يستطيع تذكّر أي شيء يتجاوز تلك النافذة.

**Repetition (التكرار)**: قد تعلق النماذج في حلقات. وتساعد معاملات مثل **`repetition_penalty` (عقوبة التكرار)**:

```python
output = model.generate(
    **inputs,
    max_new_tokens=60,
    do_sample=True,
    top_p=0.95,
    temperature=0.8,
    repetition_penalty=1.05,      # Penalize repeated tokens
    no_repeat_ngram_size=3,       # Block exact 3-gram repeats
    eos_token_id=tokenizer.eos_token_id
)
```

**Hallucination (الهلوسة)**: قد تولّد النماذج نصًا يبدو معقولًا لكنه غير صحيح وقائعيًا. إنها آلات مطابقة أنماط بلا فهم حقيقي.

**Bias (التحيّز)**: ترث النماذج تحيّزات مجتمعية من بيانات التدريب. فكن دائمًا ناقدًا للمخرجات.

## Stopping mid-sentence (التوقف في منتصف الجملة)

تتعلّم النماذج إنهاء الجمل طبيعيًا بالتنبؤ بـ**end-of-sequence (EOS) token (رمز نهاية المتتالية)**. وأثناء التدريب تلاحظ أنماط الجمل وتتعلّم ربط اكتمال الفكرة برمز EOS. وعندما يصبح احتمال الـ EOS هو الأعلى، يتوقف التوليد:

```python
# Increase max_new_tokens to allow for a full sentence
natural_stop_output = model.generate(
    inputs.input_ids,
    max_new_tokens=100,  # Give the model plenty of room
    do_sample=True,
    top_p=0.92,
    temperature=0.7,
    top_k=0,
    eos_token_id=tokenizer.eos_token_id
)

print(tokenizer.decode(natural_stop_output[0], skip_special_tokens=True))
```

## Text generation versus question answering (توليد النص مقابل الإجابة عن الأسئلة)

نماذج مثل ChatGPT وGPT هي في جوهرها أنظمة توليد نص بالغة التقدّم. وهي لا تنتقل بين أنماط مختلفة — بل دُرِّبت قدرتها الوحيدة القوية على توليد النص على التعرّف على الأنماط بمهارة تجعلها تنتج نوع النص الصحيح لأي مهمة:

حين تطرح سؤالًا، تولّد نصًا يكون إجابة. وحين تطلب ملخصًا، تولّد نصًا يكون ملخصًا. وحين تطلب الترجمة، تولّد نصًا في اللغة الهدف.

### Extractive versus generative answering (الإجابة الاستخراجية مقابل الإجابة التوليدية)

**Extractive QA (الإجابة الاستخراجية)** (مثل مثال الهوت دوغ سابقًا) تجد الإجابات الدقيقة وتستخرجها من السياق المتاح. ولا تستطيع استخدام معرفة خارجية.

**Generative QA (الإجابة التوليدية)** (ChatGPT وClaude وGemini) تولّد إجابات من الصفر بناءً على معرفة واسعة تعلّمتها أثناء التدريب. ولهذا تستطيع الإجابة عن أسئلة في أي موضوع تقريبًا دون الحاجة إلى سياق محدّد.

### The secret: instruction fine-tuning (السر: الضبط الدقيق بالتعليمات)

تبدأ **base models (النماذج الأساسية)** كـdecoders ضخمة دُرِّبت على التنبؤ بالـ token التالي من أجزاء واسعة من الإنترنت. وبعد ذلك، يدرّبها **instruction fine-tuning (الضبط الدقيق بالتعليمات)** على أزواج `[instruction, response]` عالية الجودة يكتبها البشر. وهذا يعلّم النموذج كيف يكون مساعدًا مفيدًا:

```json
{
  "instruction": "What is the capital of France?",
  "response": "The capital of France is Paris."
}
```

وبالتدريب على ملايين الأمثلة من هذا القبيل، يتعلّم النموذج أن المدخل حين يكون سؤالًا، فإن «الرموز التالية» الأكثر احتمالًا إحصائيًا تشكّل إجابة متماسكة. والنموذج لا «يقرّر» الإجابة — بل جعل تدريبه نص الإجابة أكثر استكمال احتمالًا لنص السؤال.

## From logits to tokens: processors and warpers (من الـ Logits إلى الرموز: المعالجات والمحوّلات)

تحسب حلقة التوليد الـ **logits** في كل خطوة، ثم تطبّق الـ **processors** قبل أخذ العيّنات:

```python
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

tok = AutoTokenizer.from_pretrained("gpt2")
model = AutoModelForCausalLM.from_pretrained("gpt2").eval()

inp = tok("Write a haiku about the ocean:\n", return_tensors="pt")

out = model.generate(
    **inp,
    max_new_tokens=60,
    do_sample=True,
    top_p=0.95,
    temperature=0.8,
    repetition_penalty=1.05,
    no_repeat_ngram_size=3,
    eos_token_id=tok.eos_token_id,
)

print(tok.decode(out[0], skip_special_tokens=True))
```

تشمل الـ processors النموذجية فرض **minimum/maximum length (الحد الأدنى/الأقصى للطول)**، وعقوبات التكرار، وتصفية الكلمات السيئة، والرموز المفروضة. أما الـ **warpers (المحوّلات)** فتعيد تشكيل التوزيع عبر تعديلات top-k وtop-p والحرارة.

## Beam search details (دقائق البحث الشُّعاعي)

يستكشف **beam search (البحث الشُّعاعي)** **hypotheses (فرضيات)** متعددة لتعظيم احتمال المتتالية الكلي:

```python
beam_output = model.generate(
    inputs.input_ids,
    max_new_tokens=30,
    num_beams=5,
    early_stopping=True
)
```

يحتفظ الـ beam search بـk فرضيات جزئية، ويوسّعها، ويطبّق تطبيع الطول لتجنّب تفضيل المتتاليات القصيرة. وهو ينتج مخرجات أعلى جودة لكن أكثر استهلاكًا للحساب.

## Performance tips (نصائح الأداء)

**Caching (تخزين مؤقت)**: استخدم **KV cache** لتجنّب إعادة حساب الانتباه للرموز السابقة في التوليدات الطويلة. فعّله بـ`model.config.use_cache = True`.

**Batching (التجميع)**: جمّع الـ prompts المتقاربة في الطول لتعظيم الإنتاجية وتقليل هدر الحشو.

**Mixed precision (الدقة المختلطة، fp16/bf16)**: استخدم fp16/bf16 لاستدلال أسرع على وحدات GPU الحديثة:

```python
model = model.half()  # Convert to fp16
# or
model = model.to(torch.bfloat16)
```

## Determinism and testing (الحتمية والاختبار)

اضبط الـ **random seeds (البذور العشوائية)** واستخدم الـ greedy decoding أو الـ low-temperature عندما تحتاج إلى مخرجات قابلة لإعادة الإنتاج:

```python
torch.manual_seed(42)
output = model.generate(
    inputs.input_ids,
    do_sample=False,  # Deterministic greedy decoding
    max_new_tokens=50
)
```

لاحظ أن عدم حتمية الفاصلة العائمة على وحدات GPU قد يسبّب اختلافات صغيرة رغم ذلك؛ ففضّل beam أو greedy في المسارات الحرجة.

## Streaming and latency (البثّ وزمن الاستجابة)

في التطبيقات التفاعلية، ابثّ الـ tokens أثناء توليدها. واحتفظ بـ**cache** من **key/value tensors (موترات المفتاح/القيمة)** لتحقيق زمن استجابة على مستوى الرمز. وفي الخدمة بالدفعات، جمّع المطالبات حسب الطول لتقليل هدر الحشو.

## Conclusion (Conclusion (الخاتمة) {#conclusion})

تولّد الـ **decoders** النص عبر عملية منسّقة بعناية: يفرض الانتباه السببي التوليد من اليسار إلى اليمين، وتبني **stacked transformer blocks (كتل المحوّلات المكدّسة)** تمثيلات عميقة، وينتج الـ language modeling head احتمالات المفردات، وتوازن استراتيجيات فك الترميز بين الجودة والإبداع.

وفهم هذه الميكانيكيات يزيل الغموض عن كيفية عمل نماذج مثل GPT. فقد انكشف «سحر» `pipeline("text-generation")` الآن كتفاعل أنيق بين أقنعة الانتباه والتوزيعات الاحتمالية واستراتيجيات أخذ العيّنات. وتبني المحادثة الذكية الحديثة على هذه الأسس، مضيفةً ضبط التعليمات وتدابير الأمان لتصنع مساعدين مفيدين وغير ضارين من مولّدات نص قوية.

## Further reading (قراءات إضافية)

- Transformers — توليد النص: [https://huggingface.co/docs/transformers/main/en/generation_strategies](https://huggingface.co/docs/transformers/main/en/generation_strategies)
- معالجات Logits والمحوّلات (Warpers): [https://huggingface.co/docs/transformers/main/en/main_classes/text_generation#transformers.LogitsProcessor](https://huggingface.co/docs/transformers/main/en/main_classes/text_generation#transformers.LogitsProcessor)
- الحالة العجيبة لانحلال النص العصبي (Holtzman وآخرون، أخذ عيّنات النواة): [https://arxiv.org/abs/1904.09751](https://arxiv.org/abs/1904.09751)
- تحسين البحث الشُّعاعي: [https://arxiv.org/abs/1707.07862](https://arxiv.org/abs/1707.07862)
