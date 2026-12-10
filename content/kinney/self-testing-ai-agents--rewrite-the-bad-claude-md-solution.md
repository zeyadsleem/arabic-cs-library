---
title: "الحل"
lang: ar
source: "https://stevekinney.com/courses/self-testing-ai-agents/rewrite-the-bad-claude-md-solution"
---

ملف `CLAUDE.md` الحالي في Shelf هو الذي أستخدمه فعلًا حين أوجّه Claude Code إلى المستودع. إنه ليس إجابة مرجعية تُحفظ — بل أثر عمل تطوّر عبر ذلك الإحكام نفسه الذي يطلبه هذا المختبر. ستختلف نسختك، وذلك حسن. المهم أن كل سطر ينجح في اختبارين: هل يستطيع الوكيل التصرّف فيه آليًا، وهل كنت ستلاحظ لو لم يفعل؟

دعني أستعرض ما يفعله الملف المشحون ولماذا.

## What the current repo shows (ما يعرضه المستودع الحالي)

يعيش الملف في جذر المستودع باسم `CLAUDE.md`. افتحه وتابع.

### The opener (الافتتاحية)

```markdown
# Shelf Starter Instructions

Shelf is the starter repository for the **Self-Testing AI Agents** course.
It is a real SvelteKit + TypeScript book application, not a generated scaffold.
```

جملتان. صار الوكيل يعرف أن هذا تطبيق حقيقي، لا قالبًا مؤقّتًا. وتلك الكلمة الواحدة — «ليس سقالة مولّدة» — تمنع الوكيل من التعامل مع الشيفرة كشيء يُرمى. إنها قاعدة تأطير متنكّرة في هيئة وصف.

### “What done means” («ما معنى الانتهاء»)

```markdown
1. `npm run typecheck`
2. `npm run lint`
3. `npm run test`
```

ثلاثة أوامر مسمّاة، مرتّبة. تقول القاعدة «لا ينتهي حتى تخرج الثلاثة بالرمز صفر، بهذا الترتيب». لا مجال للمراوغة، ولا «ينبغي أن تشغّل على الأرجح». والترتيب مهم: فحص الأنواع يلتقط أرخص الأخطاء أولًا، ثم التدقيق، ثم مجموعة الاختبارات كاملة. يشغّلها الوكيل من أعلى إلى أسفل ويتوقّف عند أول فشل. ولاحقًا في الدورة، سيضيف مختبر الطبقة الثابتة خطوة لكشف الشيفرة الميتة (`npm run knip`) بين التدقيق والاختبار.

كل واحد من تلك الأوامر موجود في `package.json`. ويمكنك التحقّق بنفسك:

```bash
for cmd in typecheck lint test; do
  grep -q "\"$cmd\":" package.json && echo "$cmd: found" || echo "$cmd: MISSING"
done
```

### Routes (المسارات)

يسمّي الملف مسارات دقيقة — `/`، `/login`، `/design-system`، `/search`، `/shelf` — ويقول أيها عام وأيها محمي. ويقول أيضًا *كيف* تعمل الحماية: «احجب من جهة الخادم على `locals.user`، لا بحواجز العميل أبدًا». هذا قيد تنفيذ محدّد، لا تعليمة غامضة مثل «أمّن مساراتك».

سطر «لا تُعِد إدخال `src/routes/demo/`» هو نوع القواعد التي تبدو تافهة حتى يولّد الوكيل صفحة تجريبية في الثانية صباحًا فتقضي عشرين دقيقة في معرفة من أين جاءت.

### How tests get written (كيف تُكتب الاختبارات)

```markdown
- Write a failing test before the implementation. Commit the test first.
- Unit tests live next to the file under test as `<name>.test.ts` and run with Vitest.
- End-to-end tests live in `tests/end-to-end/` and run with Playwright.
```

ثلاث قواعد، كل واحدة تسمّي نمط ملف أو دليلًا محدّدًا. يعرف الوكيل أين يضع الاختبارات دون سؤال، ويعرف ترتيب TDD دون أن تذكّره في منتصف المهمة.

### Playwright locator rules (قواعد محدّدات Playwright)

```markdown
- `getByRole` first. `getByLabel` or `getByText` second.
  `data-testid` only when semantics genuinely don't exist.
```

هذا يسمّي ثلاث واجهات برمجية محدّدة في Playwright بترتيب أولوية. إنه ليس «استخدم محدّدات متاحة للوصول» — بل «استخدم `getByRole`، ثم `getByLabel`، ثم `data-testid`». يستطيع الوكيل أن يطابق مخرجاته على النمط ويصحّح نفسه.

حظر `page.waitForTimeout` و`waitForLoadState('networkidle')` معزّز هنا *وأيضًا* في إعداد ESLint. حزام وحمّالة. فيصطدم الوكيل بقاعدة التدقيق حتى لو تخطّى قراءة `CLAUDE.md`.

### Playwright authentication (added later) (مصادقة Playwright (أُضيفت لاحقًا))

بعد مختبر حالة التخزين، سيسمّي الملف ملف إعداد المصادقة الذي ينتجه المختبر (شيء مثل `tests/authentication.setup.ts`). وقاعدة «لا تسجّل الدخول أبدًا من داخل اختبار عادي» تمنع أشيع نمط مضادّ في Playwright — وتمنح الوكيل تشخيصًا ملموسًا: «إن أعاد اختبار التوجيه إلى `/login`، فملف الإعداد مكسور». بذرة اليوم الأول لا تحتوي ملف إعداد مصادقة ولا قسمًا له.

### Database seeding and isolation (added later) (تهيئة قاعدة البيانات والعزل (أُضيفا لاحقًا))

بعد مختبر الحالة الحتمية، سيسمّي الملف `tests/helpers/seed.ts` و`tests/data/users.json` و`src/lib/server/users.ts` و`resetShelfContent` و`seedFreshDatabase`. كل اسم في هذا القسم ملف أو قيمة إعداد يستطيع الوكيل التحقّق منها. وقاعدة عدم إعادة تعيين المستخدمين داخل المواصفات الفردية من نوع ما يستغرق ساعة لتنقيحه أول مرة تصادفه — وصفر ثانية لمنعه بجملة واحدة. مساعدات البذر موجودة في المستودع اليوم، لكن قسم `CLAUDE.md` عنها يستحقّه المختبر.

### HAR recording (added later) (تسجيل HAR (أُضيف لاحقًا))

بعد مختبر تسجيل HAR، سيحمل الملف قاعدة تبدو تقريبًا هكذا:

```markdown
- HARs live in `tests/fixtures/` and replay through `page.routeFromHAR`
  with `notFound: 'abort'`.
```

دليل محدّد، وواجهة برمجية محدّدة، وخيار محدّد. وقاعدة «لا تلتزم ملف HAR جديدًا دون مراجعة بشرية» من نوع الحواجز التي لا تهمّ إلا مرة — وحين تهمّ، تهمّ *حقًا*، لأن ملفات HAR قد تحتوي كوكيز جلسات. و`tests/fixtures/` غير موجود في بذرة اليوم الأول؛ مختبر HAR هو ما يُدخله.

### Accessibility (added later) (إتاحة الوصول (أُضيفت لاحقًا))

بعد مختبر إتاحة الوصول، سيسمّي الملف `tests/accessibility.spec.ts` ووثيقة قائمة التحقّق السريعة التي ينتجها المختبر. ملفان بمسؤوليات واضحة: المواصفة تلتقط ما تستطيع الأتمتة إثباته، والقائمة توثّق ما لا تستطيع. ولا وجود لأي من الملفين في بذرة اليوم الأول.

### When a test fails (added later) (حين يفشل اختبار (أُضيف لاحقًا))

بعد مختبر ملف التشخيص، سيكون في Shelf قسم إجراء تشخيصي من خمس خطوات. ستسمّي الخطوة الأولى أمرًا محدّدًا (`npm run dossier`، يضيفه ذلك المختبر)؛ وستسمّي الخطوة الخامسة أداة محدّدة (`npx playwright show-trace <path>`). وقاعدة «لا تصلح اختبارًا فاشلًا بتغيير التوقّع» تمنع أشيع نمط فشل للوكيل رأيته في الواقع. ملف `CLAUDE.md` الانطلاقي يحمل أصلًا الصيغة الأضيق من تلك القاعدة («لا تصلح اختبار Playwright فاشلًا بتغيير التوقّع ليطابق واجهة مكسورة»)؛ أما الإجراء التشخيصي الكامل فيُضاف بعد إنجاز مختبر ملف التشخيص.

### UI copy (نصوص الواجهة)

```markdown
- User-facing copy stays about books, shelves, and reading.
  Do not mention Playwright, seeded fixtures, test IDs, HARs,
  or course material in rendered page copy.
```

هذه قاعدة «أبقِ المنتج على شكل منتج». فبدونها سيعرض الوكيل بسرور «Seeded test book #3» على صفحة يُفترض أن تبدو متتبّع قراءة حقيقيًا.

### Static layer (added later) (الطبقة الثابتة (أُضيفت لاحقًا))

بعد مختبر الطبقة الثابتة، سيسمّي الملف ملفات إعداد ملموسة بالمسار: `eslint.config.js` و`tsconfig.json` موجودان في جذر المستودع اليوم، وسيضيف المختبر `knip.json`. ويسرد القسم أعلام مترجم TypeScript الدقيقة المفعّلة ويقول «لا تتجاوزها بـ `@ts-expect-error`». فيعرف الوكيل مستوى الصرامة دون قراءة `tsconfig.json` نفسه — وإن كان ينبغي أن يتحقّق مع ذلك. لا شيء من هذا القسم موجود في البذرة.

### Git hooks and secrets (added later) (خطّافات git والأسرار (أُضيفت لاحقًا))

بمجرد اكتمال مختبرَي الطبقة الثابتة والخطّافات، سيحمل Shelf قسمًا يسمّي `lefthook` و`gitleaks` بالاسم، ويشير إلى ملف إعداد الخطّافات (`lefthook.yml`)، ويذكر غلاف اللقطة المرحلية الذي ينتجه المختبر. وقاعدة «الطُعم» المتعمّد في الـ fixtures تمنع الوكيل من «إصلاح» تركيبة اختبار مزروعة. لا شيء من هذا في ملف `CLAUDE.md` لليوم الأول — فالقسم تستحقّه الدروس التي تُدخل تلك الأدوات.

### “Do not” («لا تفعل»)

أربعة محظورات محدّدة في الملف المشحون: لا `any` ولا `@ts-expect-error`، ولا `eslint-disable`، ولا إضافات تبعيات دون علم، ولا تحرير يدوي للمخرجات المولّدة. كل واحد يسمّي الشيء الدقيق الذي لا ينبغي فعله. لا غموض، ولا تفسير مطلوب. ولاحقًا في الدورة، سيضيف مختبر الخطّافات حظر `--no-verify` إلى هذه القائمة — وعندها سيحمل الملف خمسة محظورات.

## What you still need to run (ما زال عليك تشغيله)

معايير القبول في المختبر كلها قابلة للفحص آليًا. وهذا كل أمر تحقّق:

```bash
# Line count (must be 60 or fewer)
wc -l CLAUDE.md

# Banned vague words
grep -iE 'clean|best practices|good|appropriate' CLAUDE.md

# Commands exist in package.json
for cmd in typecheck lint test; do
  grep -q "\"$cmd\":" package.json && echo "$cmd: ok" || echo "$cmd: MISSING"
done

# Playwright locator API named
grep -E 'getByRole|getByLabel|getByText|data-testid' CLAUDE.md

# Specific file path named (pick any path mentioned, verify it resolves)
ls tests/
ls tests/data/

# Linting and tests still pass
npm run typecheck
npm run lint
npm run test
```

والالتزام:

```bash
git add CLAUDE.md
git commit -m 'lab(rewrite-the-bad-claude-md): tighten instructions for mechanical enforcement'
```

## A note about the 60-line constraint (ملاحظة عن قيد الستين سطرًا)

يطلب المختبر أن تُبقي الملف تحت ستين سطرًا. وملف `CLAUDE.md` المشحون نحو 46 سطرًا اليوم، ويبقى مشدودًا عن قصد. المختبرات اللاحقة — إتاحة الوصول، وتسجيل HAR، وتهيئة قاعدة البيانات، والطبقة الثابتة — يستحقّ كل منها قسمه حين تصل إليه، فينمو الملف كلما أثبتت القواعد قيمتها. والملف الذي تكتبه *اليوم* ينبغي أن يكون تحت ستين سطرًا. والملف الذي تنتهي به الدورة سيكون أطول، لأن قواعد أكثر استحقّت مكانها.

إن كنت تنفّذ هذا المختبر بمعزل، فاقتطع إلى 60. وإن كنت تقرأ هذا بعد إنجاز عدة دروس لاحقة، فسيكون ملفك قد تراكمت فيه إضافات تتجاوز البذرة المشحونة. وكلاهما صحيح في لحظته.

## Patterns to take away (أنماط تأخذها معك)

- **سمِّ الأمر، لا المفهوم.** «`npm run typecheck`» قابل للفرض. و«تأكّد من صحة الأنواع» ليس كذلك.
- **سمِّ الملف، لا المبدأ.** «ضع مواصفات Playwright في `tests/`» يصمد عند النسخ واللصق في مهمة. و«اتّبع اصطلاحات الاختبار» لا يصمد.
- **احظر الشيء المحدّد.** «لا تستخدم `@ts-expect-error`» يبعد عن التحقّق خطوة grep واحدة. و«حافظ على سلامة الأنواع» حكم تقديري سيتّخذه الوكيل على نحو مختلف عنك.
- **الأقصر أعلى صوتًا.** كل سطر تحذفه يجعل قراءة الأسطر الباقية أرجح. ملف `CLAUDE.md` من 200 سطر اقتراح. وملف من 60 سطرًا أمر.
- **الملف وثيقة حيّة.** ستضيف إليه كلما نما المستودع. والانضباط ليس «اكتبه مرة واحدة بإتقان» — بل «استحقّ كل سطر».

## Additional Reading (قراءات إضافية)

- [مختبر: أعد كتابة ملف CLAUDE.md السيئ](https://stevekinney.com/courses/self-testing-ai-agents/lab-rewrite-the-bad-claude-md)
- [تعليمات تربط الوكيل بالحلقة](https://stevekinney.com/courses/self-testing-ai-agents/instructions-that-wire-the-agent-in)
