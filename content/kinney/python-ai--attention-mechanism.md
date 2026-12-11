---
title: "The Attention Mechanism (آلية الانتباه)"
lang: ar
source: "https://stevekinney.com/courses/python-ai/attention-mechanism"
---

> **الخلاصات الأساسية**
>
> - يبني **self-attention (الانتباه الذاتي)** السياق عبر **Q/K/V projections (إسقاطات Q/K/V)** وsoftmax لمضروب النقاط المُقيس
> - يلتقط **multi-head attention (الانتباه متعدد الرؤوس)** أنماطًا متنوعة؛ وتضيف **residual connections (الوصلات المتبقية)** والشبكات MLP عمقًا
> - تتيح **causal masks (الأقنعة السببية)** التوليد؛ وتمكّن **bidirectional attention (الأقنعة ثنائية الاتجاه)** مهام الفهم
> - تحقن **positional encodings (ترميزات المواضع)** (sinusoidal/learned/RoPE/ALiBi) معلومة الترتيب
> - الـ attention من الرتبة O(T²)؛ استخدم **optimized kernels (نوى مُحسَّنة)** واستراتيجيات السياق الطويل عند الحاجة

## Overview (نظرة عامة)

يتيح الـ **attention (الانتباه)** للنماذج موازنة العلاقات بين الرموز لبناء **context-aware representations (تمثيلات واعية بالسياق)**. فحين تقرأ «The cat sat on the mat»، يعرف دماغك فورًا أن «sat» مرتبطة بـ«cat» (الفاعل الذي جلس) وبـ«mat» (المكان الذي جلس عليه). وتمنح آلية الـ attention النماذج القدرة نفسها على فهم العلاقات بين الكلمات، مهما تباعدت.

## Notebook (دفتر الملاحظات)

اطّلع على الدفتر المرافق: [آلية الانتباه](https://colab.research.google.com/drive/1m9LFBM2Ncl_k-wMHUYJ-7ltxyhLpM7Br?usp=sharing)

## From word embeddings to contextual understanding (من تضمينات الكلمات إلى الفهم السياقي)

قبل الـ attention، يُسقَط كل token إلى **dense vector embedding (تضمين متجهي كثيف)** يمثّل معنى الكلمة في فضاء متعدد الأبعاد. والمشكلة أن **embedding (تضمين)** «bank» يكون متطابقًا في البداية سواء ورد في «river bank» أو «money bank». ويحل الـ attention ذلك بأن يأخذ هذه الـ **context-free embeddings (التضمينات الخالية من السياق)** ويغنيها بمعلومات من كل الكلمات الأخرى في الجملة.

تبدأ العملية بـ**tokenization (الترميز)**، حيث يتحوّل النص إلى **token IDs (معرّفات رموز)**:

```python
"The cat sat" → [101, 1996, 4937, 3323, 102]
```

تُسقَط هذه الـ IDs إلى **embeddings (تضمينات)**، لكنها بلا سياق تفتقر إلى الدقة اللازمة للفهم. وهنا يحوّل الـ attention الـ **static embeddings (التضمينات الساكنة)** إلى تمثيلات ديناميكية واعية بالسياق.

## Queries, keys and values (الاستعلامات والمفاتيح والقيم)

تنشئ آلية الانتباه ثلاثة **special vectors (متجهات خاصة)** لكل **word embedding (تضمين كلمة)**:

**Query (Q، الاستعلام)** يمثّل ما تبحث عنه الكلمة الحالية. و**Key (K، المفتاح)** يمثّل ما تقدّمه كل كلمة. و**Value (V، القيمة)** تحوي المعلومة الفعلية التي تسهم بها كل كلمة.

### The library analogy (تشبيه المكتبة)

تخيّل أنك تبحث عن «الذكاء الاصطناعي» في مكتبة. **query (استعلامك)** هو موضوع بحثك. تذهب إلى فهرس البطاقات حيث يعمل عنوان كل كتاب كـ**key (مفتاح)**. وتقارن استعلامك بكل مفتاح للعثور على تطابقات. فكتاب بعنوان «تاريخ الذكاء الاصطناعي» يتطابق بقوة، بينما «البستنة» تتطابق بضعف. ومحتويات الكتب هي الـ **values (القيم)**. فتنتقي أفضل الكتب تطابقًا (أعلى **attention scores (درجات الانتباه)**) وتمزج معلوماتها لفهم غني ومرتبط بالسياق.

تنفّذ آلية الانتباه هذه العملية لكل كلمة في المدخل، ما يتيح للنموذج أن يتعلّم أي الكلمات الأخرى أهم لفهم معنى كل كلمة في ذلك السياق تحديدًا.

## Visualizing attention in code (تصوير الانتباه بالشيفرة)

لنرَ الانتباه أثناء عمله باستخدام BERT ومكتبة bertviz:

```python
from transformers import AutoTokenizer, AutoModel
from bertviz import head_view

model_name = "bert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModel.from_pretrained(model_name, output_attentions=True)

sentence_a = "The cat sat on the mat"
sentence_b = "The dog played in the park"

# Tokenize and get model outputs
inputs = tokenizer(sentence_a, sentence_b, return_tensors='pt')
outputs = model(**inputs)
attention = outputs[-1]  # The attention scores

# Visualize the attention patterns
head_view(attention, tokens=tokenizer.convert_ids_to_tokens(inputs['input_ids'][0]))
```

يكشف التصوير روابط قوية بين الكلمات المترابطة: `cat` تتصل بـ`sat` و`mat`، بينما `dog` تتصل بـ`played` و`park`. ويتعلّم النموذج إبقاء الجملتين منفصلتين بفضل الرمز `[SEP]`.

## Attention mechanics (ميكانيكا الانتباه)

يتضمّن الحساب الأساسي إسقاط المدخلات إلى **queries وkeys وvalues** عبر **learned linear transformations (تحويلات خطية متعلَّمة)**. وصيغة الانتباه بمضروب النقاط المُقيس هي:

```
Attention(Q, K, V) = softmax(QK^T / √d_k) V
```

يمنع عامل القياس `√d_k` **dot products (مضاريب النقاط)** من النمو إلى حدّ كبير، وهو ما قد يجعل softmax يتشبّع. وبعد الانتباه، تمرّ المخرجات عبر **residual connections (الوصلات المتبقية)** و**feed-forward networks (شبكات تغذية أمامية)** لمزيد من العمق واللاخطية.

## Multi-head attention (الانتباه متعدد الرؤوس)

بدلًا من حساب الانتباه مرة واحدة، يُجري الانتباه متعدد الرؤوس عدة عمليات attention على التوازي، لكل منها إسقاطات متعلَّمة مختلفة. وهذا يتيح للنموذج أن ينتبه معًا إلى معلومات من فضاءات تمثيل مختلفة:

```python
# Conceptually, for H heads:
for head in range(H):
    Q_h = Linear_Q[head](X)
    K_h = Linear_K[head](X)
    V_h = Linear_V[head](X)
    head_output[head] = Attention(Q_h, K_h, V_h)

output = Concat(head_outputs) @ W_O
```

تتعلّم الرؤوس المختلفة أنواعًا مختلفة من العلاقات. فقد يركّز بعضها على الأنماط النحوية، وآخر على العلاقات الدلالية، وآخر على معلومات المواضع.

## Masking strategies (استراتيجيات الإخفاء)

يتحكّم الـ **masking (إخفاء)** في الـ tokens التي يمكن لكل token أن ينتبه إليها:

**Padding mask (قناع الحشو)** يمنع الـ attention من الوصول إلى الـ tokens المحشوّة في الـ sequences المجمّعة في batches. و**the causal mask (القناع السببي)** يضمن ألا يرى الرمز t الرموز المستقبلية (t+1، t+2، …)، وهو أمر جوهري لـ**autoregressive decoders (فاكّات الترميز الانحدارية التلقائية)**. و**bidirectional attention (الأقنعة ثنائية الاتجاه)** يتيح للرموز الانتباه بحرية في الاتجاهين، ويُستخدم في **encoder models (نماذج المشفّرات)** لمهام الفهم.

يُنفَّذ الـ causal mask بوضع المواضع المستقبلية عند سالب ما لا نهاية قبل تطبيق softmax:

```python
# Create a causal mask
mask = torch.triu(torch.ones(seq_len, seq_len) * -inf, diagonal=1)
scores = (Q @ K.T) / sqrt(d_k) + mask
attention_weights = softmax(scores)
```

## Positional information (معلومات المواضع)

الـ self-attention المحض ثابت تحت التبديل، أي أنه يتعامل مع المتتاليات كمجموعات بلا ترتيب. وتحقن الـ positional encodings معلومة الترتيب:

**Sinusoidal encodings (الترميزات الجيبية)** تستخدم دالتي الجيب والجيب التمام بترددات مختلفة. و**Learned embeddings (التضمينات المتعلَّمة)** تتعامل مع المواضع كمعاملات قابلة للتعلّم. و**Rotary position embeddings (RoPE، تضمينات المواضع الدورانية)** تُدوّر درجات الانتباه بناءً على المواضع النسبية. و**ALiBi** تضيف تحيّزات خطية إلى درجات الانتباه بناءً على المسافة.

للمتتاليات الطويلة، تشمل الاستراتيجيات **sliding windows (النوافذ المنزلقة)** (الانتباه فقط إلى الرموز القريبة)، والأنماط الموسّعة (تخطّي رموز على فواصل منتظمة)، والتقطيع مع التداخل للحفاظ على السياق.

## Complexity and performance (التعقيد والأداء)

التعقيد في الـ attention الأساسي هو O(n²) بالنسبة لطول المتتالية، ما يجعل الذاكرة والزمن ينموان تربيعيًا. ويصبح هذا باهظًا للمتتاليات الطويلة.

تشمل التحسينات **FlashAttention** (الذي يدمج العمليات ويتجنّب تجسيد مصفوفة الـ attention كاملة)، و**Sparse attention (الانتباه المتناثر)** يقلّل عدد أزواج الرموز المدروسة. وتحقّق **linear attention approximations (تقريبات الانتباه الخطي)** تعقيد O(n) عبر حيل النوى.

عند التنفيذ، استخدم **mixed precision (الدقة المختلطة، fp16/bf16)** والـ kernels المُحسَّنة. وراقب ذروة استهلاك الذاكرة وفكّر في **gradient checkpointing (نقاط التفتيش التدرّجية)** أثناء التدريب للمتتاليات الأطول.

## Shapes and implementation (الأشكال والتنفيذ)

بإعطاء متتالية مدخل X بشكل `[B, T, D]`، تنتج الإسقاطات الخطية Q وK وV بالأبعاد نفسها. وفي الانتباه متعدد الرؤوس بعدد H من الرؤوس، يُقسَم البعد D: `[B, H, T, D_h]` حيث `D_h = D/H`.

يحافظ حساب الـ attention على هذه الأشكال:

```python
# Shapes during attention computation
Q: [B, H, T, D_h]
K: [B, H, T, D_h]
V: [B, H, T, D_h]
scores: [B, H, T, T]  # After Q @ K.T
weights: [B, H, T, T]  # After softmax
output: [B, H, T, D_h]  # After weights @ V
final: [B, T, D]  # After concatenation and projection
```

## Causal vs bidirectional vs cross-attention (الانتباه السببي مقابل ثنائي الاتجاه مقابل المتقاطع)

**Causal attention (الانتباه السببي)** يقيّد كل موضع بالانتباه إلى نفسه والرموز السابقة فقط، وهو جوهري لنماذج اللغة المعتمدة على **decoder-only (المفكّك فقط)** التي تولّد النص من اليسار إلى اليمين.

**Bidirectional attention (الأقنعة ثنائية الاتجاه)** يتيح لكل token رؤية الـ sequence كاملة، وهو معتاد في **encoder stacks (مكدّسات المشفّرات)** في مهام الفهم مثل BERT.

**Cross-attention (الانتباه المتقاطع)** ينتبه من sequence (المفكّك) إلى أخرى (مخرجات المشفّر)، وهو حاسم في **sequence-to-sequence models (نماذج متتالية-إلى-متتالية)** للترجمة أو في النماذج متعددة الوسائط التي تربط النص بالصور.

## Inspecting and debugging attention (فحص الانتباه وتصحيحه)

مع أن **attention maps (خرائط الانتباه)** توفّر بعض **interpretability (قابلية التفسير)**، فإنها لا تفسّر تفكير النموذج تفسيرًا كاملًا. ومع ذلك، يمكن للتصوير أن يكشف الأنماط المتعلَّمة:

**Induction heads (رؤوس الاستقراء)** تتعلّم نسخ الأنماط أو متابعتها. و**positional heads (الرؤوس الموضعية)** تركّز على مواضع نسبية محدّدة. و**syntactic heads (الرؤوس النحوية)** تتحاذى مع البنى النحوية. و**semantic heads (الرؤوس الدلالية)** تربط المفاهيم المترابطة.

استخدم **attention visualization (تصوير الانتباه)** لتصحيح مشكلات الإخفاء أو ترميز المواضع أو أنماط التركيز غير المتوقعة. وأدوات مثل bertviz تجعل هذا التحليل سهلًا:

```python
from bertviz import model_view

# Show attention across all layers and heads
model_view(attention, tokens, html_action='return')
```

## Practical considerations (اعتبارات عملية)

عند العمل مع الانتباه، وازن حجم النموذج مع الذاكرة المتاحة. وابدأ بنماذج مُدرَّبة مسبقًا لديها بالفعل أنماط انتباه متعلَّمة. وفي التنفيذات المخصّصة، تحقّق بعناية من الإخفاء واستخدم المكتبات الراسخة حيث أمكن.

غيّرت آلية الـ attention جذريًا طريقة معالجة النماذج للـ sequences، إذ مكّنتها من التقاط اعتماديات بعيدة المدى وعلاقات معقّدة. وفهم الـ attention مفتاح لفهم **transformer models (نماذج المحوّلات)** الحديثة وقدراتها اللافتة في فهم اللغة وتوليدها.

## Further reading (قراءات إضافية)

- **Attention Is All You Need (الانتباه هو كل ما تحتاجه)** (Vaswani وآخرون، 2017): [https://arxiv.org/abs/1706.03762](https://arxiv.org/abs/1706.03762)
- FlashAttention (Tri Dao وآخرون): [https://arxiv.org/abs/2205.14135](https://arxiv.org/abs/2205.14135)
- تضمين المواضع الدوراني (RoPE): [https://arxiv.org/abs/2104.09864](https://arxiv.org/abs/2104.09864)
- ALiBi (الانتباه بتحيّزات خطية): [https://arxiv.org/abs/2108.12409](https://arxiv.org/abs/2108.12409)
- مسح لـ**efficient transformers (المحوّلات الفعّالة)**: [https://arxiv.org/abs/2009.06732](https://arxiv.org/abs/2009.06732)
