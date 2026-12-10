---
title: "مسار تحكّم الخطّافات"
lang: ar
source: "https://stevekinney.com/courses/ai-development/claude-code-hook-control-flow"
---

**Hook control flow (مسار تحكّم الخطّافات)** هو حيث يتوقف [Claude Code](https://code.claude.com/docs/en/hooks) عن كونه «مجرد طلب نصي» ويبدأ يشبه **policy engine (محرّك سياسات)** صغيرًا.

## The basic flow (المسار الأساسي)

يمكن أن يمرّ إجراء أداة نموذجي عبر:

1. توسيع الطلب أو **instruction hooks (خطّافات التعليمات)**.
2. **pre-tool hooks (الخطّافات قبل الأداة)**.
3. **permission checks (فحوص الصلاحيات)**.
4. **tool execution (تنفيذ الأداة)**.
5. **post-tool or failure hooks (الخطّافات بعد الأداة أو عند الفشل)**.
6. **agent response (استجابة الوكيل)**.

وتستطيع أنواع الخطّافات المختلفة أن **observe (تراقب)** أو تضيف سياقًا أو **block (تحجب)** أو تطلب قرارًا.

## The blocking contract (عقد الحجب)

في **command hooks (خطّافات الأوامر)**، يهمّ **output stream (مخرَج البثّ)** و**exit behavior (سلوك رمز الخروج)**:

| Hook response (استجابة الخطّاف) | ما تعنيه |
| --- | --- |
| Exit `0` (الخروج بـ `0`) | Continue (المتابعة). استخدم `stdout` فقط لـ**intentional structured output (مخرَج منظَّم مقصود)**. |
| Exit `2` (الخروج بـ `2`) | احجب الإجراء أو **steer (وجّهه)** عندما يدعم الحدث الحجب. ضع السبب في `stderr` كي يراه المستخدم والوكيل. |
| Other non-zero exit (أي رمز خروج آخر غير صفري) | تعامل معه كـ**hook failure (فشل في الخطّاف)**. أظهر الفشل بدلًا من المتابعة بصمت. |
| JSON الخاص بـ PreToolUse على `stdout` | ضع **permission decisions (قرارات الصلاحيات)** تحت `hookSpecificOutput.permissionDecision`. |
| JSON آخر للخطّاف على `stdout` | استخدم **top-level fields (الحقول في المستوى الأعلى)** الموثّقة مثل `decision` و`reason` و`continue` حين يدعمها ذلك الحدث. |

ليست كل الأحداث قادرة على الحجب بالطريقة نفسها. فالخطّافات قبل الأداة والخطّافات المتعلقة بالصلاحيات هي الموضع الصحيح لـ**guardrails (الحواجز)**. أما الخطّافات بعد الأداة فهي أفضل لـ**logging (التسجيل)** و**auditing (التدقيق)** و**follow-up context (السياق اللاحق)**.

## Deny clearly (ارفض بوضوح)

عندما يحجب خطّاف إجراءً، أعد رسالة تخبر **agent and human (الوكيل والإنسان)** بما حدث:

```
Denied: generated files under applications/website/.generated must not be edited
directly. Change the source generator and rerun the content build.
```

فالـ **vague denial (الرفض الغامض)** يسبب **loops (حلقات تكرار)**. أما الـ **precise denial (الرفض الدقيق)** فينشئ الخطوة التالية.

## Prefer declarative permission rules first (فضّل قواعد الصلاحيات التصريحية أولًا)

إذا استطاعت **permission rule (قاعدة صلاحيات)** التعبير عن السياسة، فاستخدم قاعدة الصلاحيات. والجأ إلى خطّاف عندما يعتمد القرار على منطق: محتوى الملفات، أو **command parsing (تحليل الأوامر)**، أو الفرع الحالي، أو الملفات المتغيّرة، أو **external state (حالة خارجية)**.

## Avoid hidden retries (تجنّب إعادات المحاولة الخفية)

لا تستخدم الخطّافات لإعادة محاولة الأوامر الفاشلة بصمت، أو رفع **timeouts (المهلات)**، أو **suppress warnings (كتم التحذيرات)**. فالخطّاف الفاشل ينبغي أن يظهر المشكلة. و**hidden retries (إعادات المحاولة الخفية)** تجعل الجلسة أصعب في الاستدلال عليها وقد تخفي أخطاء حقيقية.

## Test hook scripts (اختبر سكربتات الخطّافات)

إذا نادى خطّاف **script (سكربتًا)**، فاختبر السكربت مباشرةً بـ**captured input fixtures (مدخلات اختبار محتجَزة)**. فينبغي أن تكون **hook configuration (تهيئة الخطّاف)** مملّة؛ وأن يملك السكربت المُختبَر السياسة.
