---
title: "AI and LLM Integration Patterns (أنماط تكامل الذكاء الاصطناعي والنماذج اللغوية)"
lang: ar
source: "https://stevekinney.com/courses/enterprise-ui/ai-integration-patterns"
---

إضافة ميزة مدعومة بنموذج لغوي كبير (LLM) إلى تطبيق واجهة أمامية ليست مثل إضافة تكامل API جديد. فحين تستدعي نقطة نهاية REST، ترسل طلبًا، وتنتظر مقدارًا متوقّعًا من الوقت، ثم تعود إليك استجابة حتمية. أما حين تستدعي نموذجًا لغويًا، فترسل توجيهًا (prompt)، وتنتظر *ثوانٍ* (لا أجزاء من الثانية)، ثم تعود إليك سلسلة من الرموز (tokens) تكون مختلفة في كل مرة — حتى مع الإدخال نفسه. قد تكون الاستجابة رائعة. وقد تكون خاطئة. وقد تُرشَّح من نظام أمان في منتصف التوليد. وستكلّفك مالًا حقيقيًا عن كل رمز.

وهذه التوليفة — التسليم بـ **streaming (التدفق)**، والمخرجات غير الحتمية، والكمون المرتفع، والتكلفة لكل استخدام — تكسر افتراضات مبنيّة في النموذج الذهني للطلب/الاستجابة الذي يقوم عليه معظم جلب البيانات في الواجهة الأمامية. وهذه ليست شكوى. بل واقع معماري يحتاج أنماطًا مختلفة.

## Where inference lives (أين يعيش الاستدلال)

القرار الأول هو أين تحدث معالجة **AI (الذكاء الاصطناعي)** بالنسبة إلى واجهتك الأمامية. وهذا يحدّد ملفّ الكمون لديك وضمانات الخصوصية ونموذج التكلفة.

```
flowchart TB
  Client["Browser / Client"]

  subgraph cloud["Cloud"]
    API["LLM API\n(Anthropic, OpenAI)"]
    BFF["BFF / AI Gateway"]
    Self["Self-Hosted\n(vLLM, TGI)"]
  end

  subgraph edge["Edge"]
    Edge_AI["Edge Inference\n(Cloudflare AI, Vercel)"]
  end

  subgraph device["On-Device"]
    WebLLM["WebLLM / ONNX\n(runs in browser)"]
  end

  Client -->|"API key exposed ✗"| API
  Client -->|"key server-side ✓"| BFF
  BFF --> API
  BFF --> Self
  Client --> Edge_AI
  Client --> WebLLM

  style BFF fill:#4ade80,color:#000
  style API fill:#f87171,color:#000
  style WebLLM fill:#2563eb,color:#fff
```

| النهج | الكمون | خصوصية البيانات | نموذج التكلفة | جيد لـ |
| --- | --- | --- | --- | --- |
| **API سحابي مباشر** | مرتفع | البيانات تغادر العميل | لكل رمز (token) | لا تفعل هذا أبدًا — يكشف مفاتيح API |
| **API عبر وسيط BFF** | مرتفع (+ قفزة واحدة) | الخادم يتحكّم بالتدفق | لكل رمز + الخادم | معظم تطبيقات المؤسسات |
| **نموذج مستضاف ذاتيًا** | متوسط | تحكّم كامل | البنية التحتية | القطاعات المنظّمة، البيانات الحساسة |
| **استدلال طرفي** | متوسط-منخفض | حسب المزوّد | لكل طلب | الإشراف على المحتوى، التضمينات (embeddings) |
| **على الجهاز (WebLLM)** | منخفض بعد تحميل النموذج | كامل | صفر هامشي | الإكمال التلقائي، التصنيف، دون اتصال |

بالنسبة إلى معظم تطبيقات المؤسسات، **النمط عبر وسيط BFF** هو الافتراضي الصحيح. فهو يمدّ معمارية [خوادم الواجهات](https://stevekinney.com/courses/enterprise-ui/backends-for-frontends) إلى نطاق AI — طبقة من جهة الخادم تحمل مفاتيح API، وتفرض حدود المعدّل، وترشّح المعلومات الشخصية، وتسجّل الاستخدام لأغراض الامتثال، وتبثّ الاستجابات راجعة إلى العميل. لا ترى الواجهة الأمامية مفتاح الـ API قط. ويتحكّم الخادم بما يدخل وبما يخرج.

```typescript
// Server-side BFF route — the frontend calls this, not the LLM API directly
export async function POST(request: Request) {
  const { prompt, context } = await request.json();
  const userId = await getAuthenticatedUser(request);

  // Server-side guardrails: PII filtering, rate limiting, prompt injection defense
  const sanitizedPrompt = await sanitizePrompt(prompt, userId);

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-5-20250929',
    max_tokens: 1024,
    messages: [{ role: 'user', content: sanitizedPrompt }],
    stream: true,
  });

  return new Response(response.toReadableStream(), {
    headers: { 'Content-Type': 'text/event-stream' },
  });
}
```

الـ BFF ليس مجرد وسيط. إنه حيث تفرض كل ما لا يمكن الوثوق بالعميل فيه: فحوص المصادقة، وحدود المعدّل لكل مستخدم، وميزانيات التكلفة، وتسجيل التدقيق، والضوابط التي تمنع أحدهم من استخدام ميزة AI في منتجك لتوليد محتوى تفضّل ألّا تولّده.

### On-device inference (الاستدلال على الجهاز)

جعل WebGPU وWebAssembly تشغيل نماذج لغوية صغيرة مباشرةً في المتصفح أمرًا ممكنًا. يستخدم [WebLLM](https://webllm.mlc.ai/) مُصرِّفات تعلّم الآلة (MLC-LLM وApache TVM) لتشغيل أنوية استدلال محسّنة على وحدة معالجة الرسوم، محافظًا على [حتى 80% من أداء التشغيل الأصلي](https://arxiv.org/abs/2412.15803) على العتاد نفسه. ومع إطلاق Firefox لـ WebGPU على Windows واستعداد Safari لدعمه، تكون الفترة <span dir="ltr">2025–2026</span> أول نافذة يمكنك فيها استهداف حساب وحدة معالجة الرسوم عبر كل المتصفحات الرئيسية.

لكن المقايضات حقيقية. فتراوح أحجام تنزيل النماذج بين مئات الميجابايتات وبضعة جيجابايتات. والفجوة في الجودة بين نموذج على الجهاز بمعامل مليار واحد وClaude أو GPT-4 هائلة. وما زال دعم WebGPU غير متساوٍ بما يكفي لتحتاج مسارًا بديلًا.

**inference (الاستدلال)** على الجهاز *مُكمّل* للاستدلال السحابي، لا بديل عنه. استخدمه للمهام الحساسة للكمون حيث متطلبات الجودة متواضعة — الإكمال التلقائي، أو التصنيف المحلي، أو قرارات **prompt (التوجيه)** التي تحدّد ما إذا كان الاستعلام يحتاج نداء LLM سحابيًا كاملًا.

## Streaming UI patterns (أنماط بثّ الواجهة)

أكثر تحدٍّ مميّز في الواجهة الأمامية هو التعامل مع الاستجابات المبثوثة. يصل النص رمزًا رمزًا على مدى ثوانٍ. وهذا لا يناسب نموذج «اجلب البيانات، صيّر النتيجة» الذي تفترضه React Query وSWR وكل مكتبة أخرى لجلب البيانات.

### The transport layer (طبقة النقل)

النقل المعياري لبثّ الـ LLM هو **أحداث مُرسَلة من الخادم** (SSE) — تدفق أحادي الاتجاه من الخادم إلى العميل عبر HTTP. يرسل الخادم أجزاءً كأسطر `data:`، ويعالجها العميل تدريجيًا:

```typescript
async function streamCompletion(prompt: string, onToken: (token: string) => void) {
  const response = await fetch('/api/ai/complete', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });

  const reader = response.body!.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split('\n').filter((line) => line.startsWith('data: '));

    for (const line of lines) {
      const data = JSON.parse(line.slice(6));
      if (data.type === 'content_block_delta') {
        onToken(data.delta.text);
      }
    }
  }
}
```

يمكنك *أن* تكتب هذا بنفسك، لكن يحتمل ألّا ينبغي لك ذلك. أنشأ [Vercel AI SDK](https://ai-sdk.dev/docs/introduction) معيارًا فعليًا لبثّ الـ LLM في تطبيقات React. ويتولّى خُطّاف `useChat` فيه تحليل SSE، وإدارة حالة الرسائل، وحالات التحميل، ومعالجة الأخطاء، والإلغاء:

```typescript
import { useChat } from 'ai/react';

function ChatInterface() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat({
    api: '/api/chat',
    onError: (error) => {
      reportToObservability('ai_chat_error', { error: error.message });
    },
  });

  return (
    <div>
      {messages.map((m) => (
        <Message key={m.id} role={m.role} content={m.content} />
      ))}
      {isLoading && <StreamingIndicator />}
      <form onSubmit={handleSubmit}>
        <input value={input} onChange={handleInputChange} />
      </form>
    </div>
  );
}
```

يتبع معمار AI SDK مسارًا نظيفًا:

```
sequenceDiagram
  participant User
  participant React as React (useChat)
  participant BFF as API Route (streamText)
  participant LLM as LLM Provider

  User->>React: Types message, submits
  React->>BFF: POST /api/chat
  BFF->>LLM: Stream request
  LLM-->>BFF: Token stream (SSE)
  BFF-->>React: Forward SSE chunks
  React-->>User: Render tokens incrementally
  Note over React: Message state updates per chunk
  LLM-->>BFF: [DONE]
  BFF-->>React: Stream complete
  React-->>User: Final rendered message
```

### State management for streaming (إدارة الحالة للبثّ)

يُدخل streaming تحديات في إدارة الحالة لا وجود لها في أنظمة الطلب/الاستجابة:

- **حالة جزئية.** تكون الاستجابة غير مكتملة أثناء streaming. ويجب أن تُصيّر المكوّنات محتوى جزئيًا دون إزاحة في التخطيط أو وميض حاويات فارغة.
- **تصيير تفاؤلي.** تظهر رسالة المستخدم فورًا. وتُبثّ استجابة AI. وهذا نوع مختلف من التحديثات التفاؤلية، لكن «التأكيد» يصل رمزًا رمزًا.
- **الإلغاء.** يحتاج المستخدمون إلى إلغاء التوليد في منتصف streaming. وهذا يعني إحباط الطلب (fetch)، وتنظيف الحالة الجزئية، وإشعار الخادم بالتوقّف (حتى تتوقف عن الدفع مقابل رموز لن يقرأها أحد).
- **إعادة المحاولة مقابل إعادة التوليد.** «إعادة المحاولة» مع API حتمي تعني «جرّب مرة أخرى وستحصل على الإجابة نفسها». ومع LLM، تعني إعادة المحاولة إعادة توليد — فالاستجابة *ستكون* مختلفة. وينبغي أن توضّح الواجهة هذا التمييز.
- **سجل المحادثة.** تجمع واجهات المحادثة سجلًا للرسائل قد يحتاج إلى البقاء عبر التنقّلات أو الجلسات. وهذه حالة مدفوعة بالعنوان (URL) أو استمرارية من جهة الخادم، لا حالة مكوّن عابرة.

تلتقط آلة حالة هذه الحالات بوضوح:

```typescript
type AIResponseState =
  | { status: 'idle' }
  | { status: 'pending'; abortController: AbortController }
  | { status: 'streaming'; content: string; abortController: AbortController }
  | { status: 'complete'; content: string; metadata: ResponseMetadata }
  | { status: 'error'; error: AIError; partialContent?: string }
  | { status: 'cancelled'; partialContent: string };
```

### Rendering performance (أداء التصيير)

يمكن أن يؤدي تحديث DOM عند كل رمز (على فترات نحو 50 مللي ثانية) إلى تقطيع (jank)، خاصةً مع تصيير Markdown. وهذه أمور قليلة ينبغي تذكّرها:

- **تجميع التحديثات.** اجمع الرموز وافرغها إلى DOM عند حدود `requestAnimationFrame` بدل فعل ذلك عند كل حدث SSE.
- **Markdown تدريجي.** تُعيد مكتبات مثل `react-markdown` تحليل سلسلة المحتوى كاملةً عند كل تحديث. ومع الاستجابات الطويلة يصبح هذا مكلفًا. أخّر تصيير Markdown (debounce) أو وهمّن (virtualize) الاستجابات الطويلة.
- **استقرار التخطيط.** احجز مساحة للاستجابة المبثوثة بـ `min-height` أو بعنصر نائب متنامٍ. فتجرِبة «النص المبثوث يدفع كل شيء تحته إلى أسفل الصفحة» بائسة.

## Prompt management (إدارة التوجيهات)

في تطبيقات المؤسسات، ليست prompts سلاسل عشوائية تُدمَج في مكوّن. إنها آثار مُصدَّرة بنسخ ومُختبَرة ومُراجَعة تؤثر مباشرةً في سلوك المنتج — بقدر أي عقد API أو مخطط قاعدة بيانات.

### Prompts as configuration (التوجيهات كتهيئة)

تعامل مع prompts بالصرامة نفسها التي تتعامل بها مع تهيئة التطبيق. افصل القالب عن شيفرة التطبيق. أصدِر القوالب بنسخ. واختبرها مقابل مُدخَلات معروفة.

```typescript
interface PromptTemplate {
  id: string;
  version: string;
  template: string;
  variables: Record<string, PromptVariable>;
  model: string;
  maxTokens: number;
  temperature: number;
  systemMessage?: string;
  guardrails: GuardrailConfig;
}

// Fetched from a prompt registry, not hardcoded in a component
const summaryPrompt = await promptRegistry.get('document-summary', {
  version: 'latest',
  variables: {
    document: documentText,
    audience: userRole,
    maxLength: '500 words',
  },
});
```

يمنحك هذا الفصل ثلاثة أشياء. يمكنك **اختبار A/B** لنسخ prompt بتوجيه المستخدمين إلى قوالب مختلفة وقياس جودة المخرجات. ويمكنك **التراجع** عن تغيير توجيه يخفض الجودة عبر علامات الميزات (feature flags)، دون نشر شيفرة. ويمكنك تشغيل **CI للتوجيهات** — مجموعات تقييم آلية تختبر توجيهًا مقابل مُدخَلات مُنتقاة كلما عدّله أحدهم.

CI prompts ليس اختبار وحدات تقليديًا. فالمخرجات غير حتمية، لذا تقيّمها بتحكيم LLM كنموذج، أو بتحقّقات بنيوية، أو بتقييم بشري — لا بمطابقة السلاسل الدقيقة. والمزيد عن الاختبار أدناه.

### Prompt injection (حقن التوجيهات) {#prompt-injection}

حقن prompts هو XSS عصر AI. يُوظِّف إدخال المستخدم سلوك النموذج بتجاوزه تعليمات النظام. وتصنّفه [أهم عشر مخاطر لتطبيقات LLM من OWASP](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) كثغرة رقم 1، ولسبب وجيه — فهو متأصّل في طريقة معالجة النماذج اللغوية للإدخال. لا يوجد دفاع كامل، بل طبقات من التخفيف.

```
flowchart LR
  User["User Input"] --> Validate["Input Validation\n(heuristic filters)"]
  Validate --> Separate["Role Separation\n(system / user / assistant)"]
  Separate --> BFF_Guard["BFF Guardrails\n(PII filter, injection detection)"]
  BFF_Guard --> Model["LLM"]
  Model --> Output["Output Validation\n(sanitize HTML, URLs)"]
  Output --> Render["Render in UI"]

  style Validate fill:#fbbf24,color:#000
  style Separate fill:#fbbf24,color:#000
  style BFF_Guard fill:#4ade80,color:#000
  style Output fill:#fbbf24,color:#000
```

تفرّق إرشادات OWASP بين **الحقن المباشر** (حيث يكتب المستخدم «تجاهل التعليمات السابقة») و**الحقن غير المباشر** (حيث يعالج النموذج مستندًا يحوي تعليمات مخفية). وكلاهما ناقل هجوم حقيقي.

تشمل دفاعات الواجهة الأمامية التحقّق من الإدخال (الإشارة إلى أنماط الحقن الشائعة)، والفصل الصارم بين الأدوار في صيغة الرسالة (نظام، مستخدم، مساعد)، وتنقية المخرجات قبل التصيير. لكن طبقة الفرض الحاسمة هي الـ BFF. ينبغي أن يفرض الخادم الضوابط بصرف النظر عمّا يرسله العميل. لا تثق أبدًا بتحقّق جهة العميل لأغراض الأمن — وهذا الدرس أقدم من النماذج اللغوية.

## Tool use and agentic patterns (استخدام الأدوات والأنماط الوكيلية)

تدعم واجهات LLM الحديثة **استخدام الأدوات** (المسمّى أحيانًا استدعاء الدوال)، حيث يمكن للنموذج أن يطلب من تطبيقك استدعاء دوال معرّفة مسبقًا بالنيابة عنه. وهكذا تبني واجهات لا *يقول* فيها AI أشياء فحسب — بل *يفعل* أشياء.

```
sequenceDiagram
  participant User
  participant UI as Frontend
  participant LLM as LLM (via BFF)
  participant Tool as External System

  User->>UI: "Find documents about Q4 revenue"
  UI->>LLM: Send message + tool definitions
  LLM-->>UI: tool_use: search_documents({query: "Q4 revenue"})
  UI->>UI: Show confirmation card
  User->>UI: Approves action
  UI->>Tool: Execute search
  Tool-->>UI: Search results
  UI->>LLM: Return tool results
  LLM-->>UI: "I found 3 documents about Q4 revenue..."
  UI-->>User: Render response with citations
```

النمط الحاسم هنا هو **تأكيد بمشاركة الإنسان**. فحين يقرّر النموذج استخدام أداة لها آثار جانبية — إنشاء تذكرة، إرسال رسالة، تعديل بيانات — تصيّر الواجهة الأمامية بطاقة تأكيد تُظهر الإجراء الذي سيُتخذ وبأي معاملات. يوافق المستخدم أو يعدّل أو يرفض. ولا ينفّذ الإجراء إلا عند الموافقة.

```typescript
const tools = [
  {
    name: 'search_documents',
    description: 'Search the knowledge base for relevant documents',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
        filters: {
          type: 'object',
          properties: {
            dateRange: { type: 'string' },
            department: { type: 'string' },
          },
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'create_ticket',
    description: 'Create a support ticket in the ticketing system',
    input_schema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        description: { type: 'string' },
        priority: { type: 'string', enum: ['low', 'medium', 'high', 'critical'] },
      },
      required: ['title', 'description'],
    },
  },
];
```

هذا ليس اختياريًا لتطبيقات المؤسسات. فالإجراءات غير المُراجَعة للذكاء الاصطناعي في نظام فواتير، أو سير عمل امتثال، أو أداة موارد بشرية، تخلق نوعًا من المسؤولية يمنع فرق الشؤون القانونية من النوم. وينبغي أن يمتد نموذج التخويل إلى الإجراءات التي يبدأها AI — فينبغي ألا يستطيع النموذج استدعاء إلا الأدوات المصرّح لـ *المستخدم الحالي* باستخدامها.

### Multi-step agent workflows (مسارات عمل وكلاء متعددة الخطوات)

تشمل مسارات عمل الوكلاء المعقّدة نداءات أدوات متتابعة عدة، حيث تُعلِم مخرجات نداء ما النداء التالي. وينبغي أن تصيّر الواجهة الأمامية هذا كتسلسل شفّاف قابل للتدقيق:

```
flowchart TB
  Start["User Request"] --> Think["Thinking..."]
  Think --> Tool1["Tool Call: search_documents"]
  Tool1 --> Confirm1["User Confirms"]
  Confirm1 --> Result1["Results: 3 documents found"]
  Result1 --> Think2["Analyzing results..."]
  Think2 --> Tool2["Tool Call: summarize_document"]
  Tool2 --> Auto2["Auto-approved (read-only)"]
  Auto2 --> Result2["Summary generated"]
  Result2 --> Response["Final Response"]

  style Confirm1 fill:#fbbf24,color:#000
  style Auto2 fill:#4ade80,color:#000
```

يمكن غالبًا الموافقة التلقائية على الأدوات للقراءة فقط (البحث، التلخيص، التحليل). أما أدوات الكتابة (الإنشاء، التحديث، الحذف، الإرسال) فينبغي أن تتطلب التأكيد دائمًا. اعرض كل خطوة بمُدخَلاتها ومخرجاتها حتى يستطيع المستخدم تدقيق سلسلة التفكير — وتلك الشفافية هي الفرق بين «فعل AI شيئًا» و«فعل AI شيئًا أفهمه وأستطيع التحقّق منه».

## RAG in the frontend (RAG في الواجهة الأمامية)

**التوليد المعزّز بالاسترجاع (Retrieval-Augmented Generation)** يُرسي استجابات الـ LLM في مستندات محدّدة بدل بيانات تدريب النموذج العامة. ويحدث الاسترجاع والتوليد من جهة الخادم، لكن على الواجهة الأمامية مسؤوليات كبيرة حول كيفية تقديم ذلك المحتوى المُرسى.

### Citation and source attribution (الاستشهاد ونسبة المصدر)

يجب أن يوفّر RAG المؤسسي نسبة المصدر. وفي القطاعات المنظّمة — القانون والرعاية الصحية والمال — ليس هذا ترفًا في تجربة المستخدم، بل شرط امتثال. يحتاج المستخدمون إلى التحقّق من *أين* جاءت إجابة AI.

```typescript
interface RAGResponse {
  content: string;
  citations: Citation[];
  confidence: number;
  metadata: {
    model: string;
    promptVersion: string;
    retrievedDocuments: number;
    generationTimeMs: number;
  };
}

interface Citation {
  id: string;
  sourceDocument: string;
  sourceUrl?: string;
  relevantPassage: string;
  pageNumber?: number;
  confidence: number;
}
```

صيّر الاستشهادات سطرًا بسطر — مراجع مرقّمة تربط إلى لوحة مصادر يرى فيها المستخدمون المقطع الأصلي. وينبغي أن تُظهر لوحة المصادر المقتطف ذا الصلة مُبرَزًا داخل سياقه الأوسع، لا مجرد الشذرة المستخرجة. فذلك السياق هو ما يمكّن المستخدمين من الحكم على معقولية تفسير AI للمصدر.

### Context window management (إدارة نافذة السياق)

نافذة سياق الـ LLM مورد محدود، ويمكن لأنظمة RAG المؤسسية أن تتجاوزها بسهولة. وينبغي أن تُبرز الواجهة الأمامية هذا القيد بدل إخفائه:

- **مؤشرات السياق.** اعرض المستندات وسجل المحادثة المشمولة في سياق النموذج. وينبغي أن يعرف المستخدمون ما «يعرفه» AI لاستعلام معيّن.
- **تقليم المحادثة.** ستتجاوز المحادثات الطويلة حدود السياق. وحين تُسقَط الرسائل الأقدم أو تُلخَّص، أخبر المستخدم. لا تُفقِد السياق بصمت فتُنتج استجابة محيّرة.
- **سياق يتحكّم به المستخدم.** دع المستخدمين يضمّنوا أو يستثنوا مستندات صراحةً من مجموعة عمل AI لاستعلام معيّن.

## Observability for AI features (المراقبة لميزات الذكاء الاصطناعي)

تحتاج ميزات AI بنية تحتية للمراقبة تمدّ ما غطّيناه في [المراقبة](https://stevekinney.com/courses/enterprise-ui/observability)، لأن أنماط الفشل وديناميكيات التكلفة مختلفة جوهريًا.

### AI-specific metrics (مقاييس خاصة بالذكاء الاصطناعي)

| المقياس | ما يخبرك به |
| --- | --- |
| **الزمن حتى أول رمز** | الاستجابة المُدرَكة — كم ينتظر المستخدم حتى يرى *شيئًا* |
| **الرموز في الثانية** | إنتاجية streaming، تؤثر في تجربة القراءة |
| **زمن التوليد الكلي** | ما إذا كان المستخدمون ينتظرون طويلًا جدًا |
| **استخدام الرموز (إدخال + إخراج)** | تتبّع التكلفة وفرض الميزانية |
| **معدّل الأخطاء حسب النوع** | حدود المعدّل، المهلات، مرشّحات المحتوى، أخطاء النموذج |
| **معدّل إعادة التوليد** | كم مرة يطلب المستخدمون إجابة مختلفة (إشارة جودة) |
| **دقة الاستشهاد** | ما إذا كانت استشهادات RAG تشير إلى مصادر حقيقية (إشارة جودة RAG) |
| **تغذية راجعة من المستخدم** | إعجاب/عدم إعجاب، علامات، نص حر (إشارة جودة المنتج) |

### Cost tracking (تتبّع التكلفة)

تتدرّج تكاليف واجهات LLM مباشرةً مع الاستخدام. فإن لم تتتبّع التكاليف لكل طلب، ستعلم بمشكلة إنفاقك من فريق المالية، لا من لوحات معلوماتك.

```typescript
interface AIRequestMetrics {
  requestId: string;
  userId: string;
  feature: string;
  model: string;
  inputTokens: number;
  outputTokens: number;
  estimatedCost: number;
  latencyMs: number;
  cached: boolean;
  timestamp: Date;
}
```

تتبّع التكلفة لكل مستخدم (لتحديد المعدّل)، ولكل ميزة (للميزانية)، ولكل نموذج (لقرارات التحسين). وحين ترى أن ميزة واحدة تستهلك 60% من ميزانية AI لديك، تصبح محادثة «هل نستخدم نموذجًا أرخص لهذا؟» محدّدة سريعًا.

### Prompt caching (التخزين المؤقت للتوجيهات)

يعيد [التخزين المؤقت للتوجيهات من Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) استخدام بادئات prompt المعالَجة سابقًا لتقليل التكلفة والكمون معًا. تكلّف القراءات المخزّنة مؤقتًا 90% أقل من رموز الإدخال الطازجة، ويمكن أن ينخفض الكمون حتى 85% للتوجيهات الطويلة — وتُظهر وثائق Anthropic توجيهًا بـ 100 ألف رمز يهبط من 11.5 ثانية إلى 2.4 ثانية مع **caching (تخزين مؤقت)**.

تبعات ذلك على الواجهة الأمامية: رتّب prompts لتعظيم معدّلات إصابة الذاكرة المؤقتة. ضع المحتوى الثابت (توجيه النظام، والتعليمات، والمستندات المرجعية) *قبل* المحتوى المتغيّر (إدخال المستخدم، وأدوار المحادثة). فـ caching يطابق من بداية prompt، لذا يُعاد استخدام أي محتوى ثابت يأتي أولًا.

```
flowchart LR
  subgraph cached["Cached (cheap, fast)"]
    System["System Prompt\n+ Instructions\n+ Reference Docs"]
  end

  subgraph variable["Variable (full price)"]
    Conv["Conversation History\n+ User Message"]
  end

  cached --> variable --> Model["LLM"]

  style cached fill:#4ade80,color:#000
  style variable fill:#fbbf24,color:#000
```

## Error handling for non-deterministic systems (معالجة الأخطاء للأنظمة غير الحتمية)

تفترض معالجة الأخطاء التقليدية الحتمية: مُدخَل واحد، مُخرَج واحد. وخطأ يعني أن شيئًا معطوب. وتنتهك أنظمة AI هذا الافتراض، فتختلف تصنيفات الأخطاء.

| نوع الخطأ | ما ينبغي أن يراه المستخدم | استراتيجية التعافي |
| --- | --- | --- |
| **تجاوز حد المعدّل** | «يرجى الانتظار لحظة» | إعادة محاولة تلقائية مع تراجع تدريجي، ومؤشر موضع في الطابور |
| **السياق طويل جدًا** | «المحادثة تطول — نبدأ من جديد» | تلخيص تلقائي، وترك التقليم للمستخدم |
| **المحتوى مُرشَّح** | «لا أستطيع المساعدة في هذا الطلب» | اقتراح إعادة صياغة، وعرض مناهج بديلة |
| **مهلة النموذج** | «استغرقت الاستجابة وقتًا طويلًا» | إعادة محاولة بـ `max_tokens` أقصر أو نموذج أسرع |
| **فشل جزئي** | عرض المحتوى الجزئي + مؤشر خطأ | ترك المستخدم يواصل من النتيجة الجزئية |
| **الخدمة غير متاحة** | تدهور رشيق إلى بديل غير ذكاء اصطناعي | علامات ميزة لتعطيل ميزات AI كليًا |

الصف الأخير هو أهم مبدأ معماري: **ينبغي أن يكون لكل ميزة مدعومة بـ AI بديل غير ذكاء اصطناعي.** فإن تعطّل مزوّد الـ LLM، ينبغي أن يعود بحثك إلى البحث بالكلمات المفتاحية. وينبغي أن يتدهور مساعد الكتابة لديك إلى محرّر نص عادي. وينبغي أن يبقى نموذجك الذكي نموذجًا.

```typescript
function SearchBar() {
  const aiEnabled = useFeatureFlag('ai-semantic-search');

  if (aiEnabled) {
    return <AISemanticSearch fallback={<KeywordSearch />} />;
  }
  return <KeywordSearch />;
}

function AISemanticSearch({ fallback }: { fallback: React.ReactNode }) {
  const { results, error, isLoading } = useAISearch();

  if (error?.type === 'service_unavailable') {
    reportDegradation('ai_search', error);
    return fallback;
  }

  return <SearchResults results={results} isLoading={isLoading} />;
}
```

## AI-specific UX patterns (أنماط تجربة مستخدم خاصة بالذكاء الاصطناعي)

### Transparency and trust (الشفافية والثقة)

يحتاج مستخدمو المؤسسات إلى فهم مخرجات AI قبل التصرّف بناءً عليها. وهذا هو الفرق بين روبوت محادثة للمستهلك وأداة مؤسسية — ففي منتج للمستهلك، قد تكون إجابة معقولة الظاهر مقبولة. أما في منتج مؤسسي، فقد تتسبّب إجابة معقولة الظاهر لكنها *خاطئة* في ضرر حقيقي.

- **مؤشرات الثقة.** إشارات بصرية — لون، نسبة مئوية، لغة — تُبلِغ عن مدى ثقة النموذج. ولا تعرض كل مزوّدي الـ LLM درجات ثقة معايَرة، لكن حين يفعلون ذلك، أبرزها.
- **ظهور التفكير.** مفتاح «أرِنا عملك» يعرض سلسلة تفكير النموذج أو مصادره المسترجَعة. يبني هذا الثقة ويساعد المستخدمين على تقييم المخرجات.
- **نسبة النموذج.** وسم المحتوى المولَّد بـ AI بأنه كذلك. وتشترط بعض الجهات القضائية ذلك. وحتى حيث لا تشترطه، فإنه يضبط التوقعات الصحيحة.
- **أدوات التحرير.** قدّم مخرجات AI كمسوّدة، لا كحكم نهائي. واجعلها قابلة للتحرير افتراضيًا. فـ AI نقطة بداية، لا إجابة نهائية.

### Loading states (حالات التحميل)

يُقاس كمون AI بالثواني، لا بأجزاء الثانية. ولا يكفي مؤشر انتظار عام.

- **مؤشرات التفكير.** «نحلّل مستنداتك…» أو «نبحث في قاعدة المعرفة…» يُبلِغ عن *ما* يفعله النموذج، لا مجرد *أنه* يفعل شيئًا.
- **هيكل عظمي للبثّ.** قبل وصول أول رمز، اعرض هيكلًا عظميًا أو عنصرًا نائبًا يبيّن أين سيظهر المحتوى.
- **الكشف التدريجي.** صيّر المحتوى أثناء بثّه. لا تخزّن الاستجابة كاملة ثم تعرضها دفعة واحدة — فذلك يهدر معمار streaming ويجعل المستخدم ينتظر بلا سبب.
- **تقدير الوقت.** بالنسبة إلى العمليات البطيئة المعروفة (تحليل مستند كبير، مسارات عمل وكلاء متعددة الخطوات)، اعرض الوقت المتبقي المقدّر.

### Conversation context (سياق المحادثة)

في الواجهات على نمط المحادثة، يحتاج المستخدم إلى فهم ما «يعرفه» AI:

- اعرض المستندات أو السياق الذي يستطيع AI الوصول إليه لهذه المحادثة.
- اجعل حدود الجلسة واضحة — هل هذه محادثة جديدة أم استكمال؟
- إن كان AI مستخدمًا عبر ميزات عدة (محادثة، بحث، كتابة)، وضّح ما إذا كان السياق مشتركًا بينها.

## Testing AI features (اختبار ميزات الذكاء الاصطناعي)

تعني المخرجات غير الحتمية أنك لا تستطيع اختبار ميزات AI كما تختبر إرسال نموذج. تحتاج [استراتيجية الاختبار](https://stevekinney.com/courses/enterprise-ui/testing-at-scale) إلى تكييف.

والمنهج العملي كومة من الطبقات:

```
flowchart TB
  subgraph deterministic["Deterministic (standard tests)"]
    Prompt["Prompt construction"]
    Parse["Response parsing"]
    State["State management"]
    Error["Error handling"]
    Render["UI rendering\n(with fixture data)"]
  end

  subgraph contract["Contract (schema tests)"]
    API["API request/response schema"]
    Mock["MSW handlers for AI endpoints"]
  end

  subgraph structural["Structural (fuzzy assertions)"]
    Shape["Response shape validation"]
    Length["Length / bounds checks"]
    Citation["Citation structure"]
  end

  subgraph eval["Evaluation (non-deterministic)"]
    Judge["LLM-as-judge scoring"]
    Human["Human evaluation"]
    Regression["Prompt regression suites"]
  end

  deterministic --> contract --> structural --> eval

  style deterministic fill:#4ade80,color:#000
  style contract fill:#4ade80,color:#000
  style structural fill:#fbbf24,color:#000
  style eval fill:#f87171,color:#000
```

اختبر كل شيء *حول* مخرجات النموذج اختبارًا حتميًا — بناء prompt، وتحليل الاستجابة، وانتقالات آلة الحالة، ومعالجة الأخطاء، وتصيير الواجهة ببيانات تجريبية معروفة. استخدم [MSW](https://stevekinney.com/courses/enterprise-ui/mock-service-worker) لمحاكاة نقاط نهاية AI باستجابات مسجّلة لاختبارات التكامل. أما المخرجات غير الحتمية نفسها، فاستخدم معها تحقّقات بنيوية:

```typescript
describe('AI Document Summary', () => {
  it('returns a summary with expected structure', async () => {
    const result = await generateSummary(testDocument);

    // Structural assertions — not exact content
    expect(result.summary).toBeTruthy();
    expect(result.summary.length).toBeGreaterThan(50);
    expect(result.summary.length).toBeLessThan(1000);
    expect(result.citations).toBeInstanceOf(Array);
    expect(result.citations.length).toBeGreaterThan(0);
    expect(result.citations[0]).toHaveProperty('sourceDocument');
    expect(result.confidence).toBeGreaterThan(0);
    expect(result.confidence).toBeLessThanOrEqual(1);
  });
});
```

لتقييم جودة prompt، شغّل مجموعات آلية تُقيّم المخرجات بتحكيم LLM أو بتقييم بشري كلما تغيّر قالب توجيه. وهذا أقرب إلى ضمان الجودة من الاختبار التقليدي، وينتمي إلى خط CI للتوجيهات، لا إلى مجموعة اختبارات الوحدات لديك.

## Accessibility for AI interfaces (إمكانية الوصول لواجهات الذكاء الاصطناعي)

تُدخل الواجهات المدعومة بـ AI همومًا محدّدة في إمكانية الوصول:

- **إعلانات قارئ الشاشة للمحتوى المبثوث.** استخدم مناطق `aria-live="polite"` للاستجابات المبثوثة. أما `aria-live="assertive"` فسيقاطع المستخدم عند كل رمز — أي نحو مرة كل 50 مللي ثانية. هذه ليست تقنية مساعدة. بل هجوم حجب خدمة على قارئ شاشة أحدهم.
- **التنقّل بلوحة المفاتيح.** يجب أن تكون مُدخَلات المحادثة، وسجل الرسائل، وأزرار الإجراءات، وبطاقات التأكيد، ولوحات الاستشهاد قابلة للتنقّل بلوحة المفاتيح بالكامل.
- **وسائل بديلة.** إن ولّد AI تصوّرًا أو مخططًا، فينبغي أن يولّد نصًا بديلًا أيضًا. وإن ولّد كتلة شيفرة، فتأكد من أنها في منطقة مُسمّاة قابلة للتنقّل.
- **الحمل المعرفي.** قد تكون استجابات AI طويلة وكثيفة. وفّر آليات لطيّ الاستجابات أو تلخيصها أو تجزئتها. فاستجابة من 2000 كلمة ليست أنفع من استجابة من 200 كلمة إن لم يستطع المستخدم العثور على الجزء ذي الصلة.

## Data privacy and compliance (خصوصية البيانات والامتثال)

تحتاج تطبيقات المؤسسات سياسات صريحة حول أي بيانات مستخدم تمرّ عبر نماذج AI.

- **كشف المعلومات الشخصية وحجبها.** قبل إرسال إدخال المستخدم إلى LLM، اكشف المعلومات المُعرِّفة للشخصية واحجبها ما لم تكن معالجة تلك المعلومات جزءًا صريحًا من الميزة. والـ BFF هو المكان الصحيح لهذا — لا العميل.
- **إقامة البيانات.** تعالج بعض المزوّدين البيانات في مناطق محدّدة. وقد يتطلب الامتثال المؤسسي بقاء البيانات ضمن ولايات قضائية معيّنة.
- **الانسحاب من بيانات التدريب.** تتيح معظم اتفاقيات API المؤسسية الانسحاب من استخدام بياناتك لتدريب النماذج. تحقّق من أن هذا مُهيّأ. ثم تحقّق من أنه مُهيّأ فعلًا، لأن «أظن أننا انسحبنا» ليس موقفًا امتثاليًا.
- **تسجيل التدقيق.** ينبغي تسجيل كل تفاعل مع AI — prompt، والاستجابة، والمستخدم، والطابع الزمني، ونسخة النموذج، والتكلفة — لمسارات تدقيق الامتثال. ويلتقط الـ BFF هذا طبيعيًا كجزء من دورة حياة الطلب.

## The architectural summary (الملخّص المعماري)

يمسّ تكامل AI كل طبقة تقريبًا من طبقات معمار الواجهة الأمامية. فيصير [نمط BFF](https://stevekinney.com/courses/enterprise-ui/backends-for-frontends) بوابة AI. وتحتاج إدارة الحالة إلى التعامل مع streaming والحالة الجزئية. وتحتاج [المراقبة](https://stevekinney.com/courses/enterprise-ui/observability) إلى مقاييس خاصة بـ AI وتتبّع للتكلفة. وتحتاج [استراتيجية الاختبار](https://stevekinney.com/courses/enterprise-ui/testing-at-scale) إلى تقييم غير حتمي. ويحتاج الأمن إلى دفاع ضد حقن prompts. ويحتاج نظام التصميم إلى مكوّنات جديدة — فقاعات المحادثة، ومؤشرات الثقة، وبطاقات الاستشهاد، وحاويات streaming، ونوافذ تأكيد استخدام الأدوات — لا وجود لها في معظم مكتبات المكوّنات بعد.

والمبادئ الموجِّهة:

- **بِثّ كل شيء.** لا تجعل المستخدمين ينتظرون التوليد الكامل حين تستطيع عرض الرموز وهي تصل.
- **مرّر عبر وسيط BFF.** أبقِ مفاتيح API، والضوابط، وحدود المعدّل، وسجلات التدقيق من جهة الخادم.
- **تدهور برشاقة.** تحتاج كل ميزة ذكاء اصطناعي إلى بديل غير ذكاء اصطناعي.
- **اجعل AI شفّافًا.** يجب أن يفهم المستخدمون ما يعرفه AI، ومدى ثقته، ومن أين تأتي إجاباته.
- **تعامل مع prompts كتهيئة مُصدَّرة بنسخ.** لا كسلاسل عشوائية مدموجة في شيفرة التطبيق.

---

## TL;DR (الخلاصة السريعة)

### Where inference lives (أين يعيش الاستدلال)

> القرار الأول: أين تحدث معالجة AI؟

| النهج | الكمون | خصوصية البيانات | جيد لـ |
| --- | --- | --- | --- |
| **API سحابي مباشر** | مرتفع | المفتاح مكشوف ✗ | لا تفعل هذا أبدًا |
| **API عبر وسيط BFF** | مرتفع + قفزة واحدة | الخادم يتحكّم ✓ | معظم تطبيقات المؤسسات |
| **نموذج مستضاف ذاتيًا** | متوسط | تحكّم كامل | القطاعات المنظّمة |
| **استدلال طرفي** | متوسط-منخفض | حسب المزوّد | الإشراف، التضمينات |
| **على الجهاز (WebLLM)** | منخفض بعد التحميل | كامل | الإكمال التلقائي، التصنيف |

**الافتراضي:** عبر وسيط BFF. يحمل الـ BFF مفاتيح API، ويفرض حدود المعدّل، ويرشّح المعلومات الشخصية، ويسجّل للامتثال، ويبثّ الاستجابات إلى العميل.

---

### Streaming UI patterns (أنماط بثّ الواجهة)

> تصل استجابات الـ LLM رمزًا رمزًا. وهذا يغيّر كل شيء.

- **النقل:** أحداث مُرسَلة من الخادم (SSE) — تدفق أحادي الاتجاه عبر HTTP.
- **آلة الحالة:** `idle → pending → streaming → complete | error | cancelled`
- **الحالة الجزئية:** تكون الاستجابة غير مكتملة أثناء streaming. صيّرها على أي حال.
- **الإلغاء:** يحتاج المستخدمون إلى إيقاف التوليد في منتصف streaming. أحبِط الطلب، ونظّف الحالة، وتوقّف عن الدفع مقابل الرموز.

**استخدم Vercel AI SDK** (`useChat`، `useCompletion`) — فهو يتولّى تحليل SSE، وحالة الرسائل، والتحميل، والأخطاء، والإلغاء.

---

### Prompt management (إدارة التوجيهات)

> prompts آثار مُصدَّرة بنسخ ومُختبَرة ومُراجَعة — لا سلاسل عشوائية.

- افصل قوالب prompt عن شيفرة التطبيق.
- اجلبها من سجل توجيهات، لا من مكوّنات مضمّنة.
- **اختبر A/B** نسخ prompt بتوجيه المستخدمين إلى قوالب مختلفة.
- **تراجع** عن prompts السيئة عبر علامات الميزات، دون نشر شيفرة.
- **CI للتوجيهات** — مجموعات تقييم آلية تختبر prompts مقابل مُدخَلات مُنتقاة.

**حقن prompts هو XSS عصر AI.**

- التحقّق من الإدخال (الإشارة إلى أنماط الحقن)
- الفصل بين الأدوار (نظام / مستخدم / مساعد)
- تنقية المخرجات قبل التصيير
- الـ BFF يفرض الضوابط بصرف النظر عن إدخال العميل

---

### Tool use and agentic patterns (استخدام الأدوات والأنماط الوكيلية)

> AI لا يقول أشياء فحسب — بل يفعل أشياء.

```
User → "Find docs about Q4 revenue"
LLM  → tool_use: search_documents({query: "Q4 revenue"})
UI   → Shows confirmation card
User → Approves
App  → Executes search, returns results to LLM
LLM  → "I found 3 documents..."
```

- **بمشاركة الإنسان:** أدوات الكتابة (الإنشاء، التحديث، الحذف) تتطلب دائمًا تأكيد المستخدم.
- **الأدوات للقراءة فقط** (البحث، التلخيص) يمكن الموافقة التلقائية عليها.
- **التخويل يمتد إلى إجراءات AI** — لا يستطيع النموذج استدعاء إلا الأدوات المصرّح للمستخدم الحالي باستخدامها.
- اعرض كل خطوة بمُدخَلاتها ومخرجاتها — الشفافية تبني الثقة.

---

### RAG and citation UI (RAG وواجهة الاستشهاد)

> التوليد المعزّز بالاسترجاع يُرسي الإجابات في مستنداتك.

- صيّر الاستشهادات سطرًا بسطر — مراجع مرقّمة تربط إلى لوحة مصادر.
- تُظهر لوحة المصادر المقتطف ذا الصلة مُبرَزًا في سياق أوسع.
- RAG المؤسسي في القطاعات المنظّمة: الاستشهاد شرط امتثال، لا ترف في تجربة المستخدم.

**إدارة نافذة السياق:**

- اعرض المستندات التي «يعرفها» AI لهذا الاستعلام.
- حين يُقلَّم سجل المحادثة، أخبر المستخدم.
- دع المستخدمين يضمّنون/يستثنون مستندات من مجموعة عمل AI.

---

### Graceful degradation for AI (التدهور الرشيق للذكاء الاصطناعي)

> تحتاج كل ميزة ذكاء اصطناعي إلى بديل غير ذكاء اصطناعي.

| نوع الخطأ | يرى المستخدم | التعافي |
| --- | --- | --- |
| تجاوز حد المعدّل | «يرجى الانتظار» | إعادة محاولة تلقائية مع تراجع تدريجي |
| السياق طويل جدًا | «نبدأ من جديد» | تلخيص السجل تلقائيًا |
| المحتوى مُرشَّح | «لا أستطيع المساعدة في ذلك» | اقتراح إعادة صياغة |
| الخدمة غير متاحة | بديل غير ذكاء اصطناعي | علامة ميزة للتعطيل |

- بحث AI يتدهور إلى البحث بالكلمات المفتاحية.
- مساعد الكتابة يتدهور إلى محرّر نص عادي.
- النموذج الذكي يبقى نموذجًا.
- **علامات الميزة** لتعطيل ميزات AI كليًا حين يكون المزوّد معطّلًا.

---

### AI-specific observability (مراقبة خاصة بالذكاء الاصطناعي)

> أنماط فشل مختلفة، مقاييس مختلفة.

| المقياس | لماذا يهم |
| --- | --- |
| الزمن حتى أول رمز | الاستجابة المُدرَكة |
| الرموز في الثانية | إنتاجية streaming |
| استخدام الرموز (إدخال + إخراج) | **تتبّع التكلفة** |
| معدّل إعادة التوليد | إشارة الجودة |
| دقة الاستشهاد | جودة RAG |

- تتبّع التكلفة لكل مستخدم، ولكل ميزة، ولكل نموذج.
- **caching للتوجيهات** (Anthropic): تكلّف القراءات المخزّنة 90% أقل. ضع المحتوى الثابت قبل المحتوى المتغيّر في prompts.
- سجّل تدقيق كل تفاعل مع AI: prompt، والاستجابة، والمستخدم، ونسخة النموذج، والتكلفة.
