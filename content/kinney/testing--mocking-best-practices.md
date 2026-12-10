---
title: "قائمة غير مكتملة بأفضل الممارسات للمحاكاة"
lang: ar
source: "https://stevekinney.com/courses/testing/mocking-best-practices"
---

لننظر في بعض أفضل الممارسات عند استخدام [البدائل المُحاكاة](https://stevekinney.com/courses/testing/mocks)، و[البدائل](https://stevekinney.com/courses/testing/stubs)، و[الجواسيس](https://stevekinney.com/courses/testing/spies)، وأنواع أخرى من [البدائل الاختبارية](https://stevekinney.com/courses/testing/test-doubles).

## Mock Only What You Need (حاكِ فقط ما تحتاجه)

- **تجنّب الإفراط في المحاكاة**: المحاكاة المفرطة قد تجعل الاختبارات أقل قيمة.
- **حاكِ الاعتمادات الخارجية**: ركّز على محاكاة واجهات API وقواعد البيانات أو الوحدات الخارجة عن سيطرتك.

## Reset Mocks Between Tests (أعِد ضبط البدائل المُحاكاة بين الاختبارات)

**اضمن العزل**: استخدم `vi.clearAllMocks()` أو `vi.resetAllMocks()` داخل `afterEach` لإعادة ضبط البدائل المُحاكاة.

```javascript
afterEach(() => {
  vi.clearAllMocks();
});
```

## Use Spies to Verify Interactions (استخدم الجواسيس للتحقق من التفاعلات)

**متى لا تُحاكي**: إن أردت اختبار التنفيذ الفعلي مع التحقق من التفاعلات أيضًا، فاستخدم الجواسيس.

## Keep Tests Readable (أبقِ الاختبارات قابلة للقراءة)

- **أسماء وصفية**: سمِّ بدائلك المُحاكاة وجواسيسك بوضوح لتعزيز القراءة.
- **نمط الترتيب-التنفيذ-التحقق**: نظّم الاختبارات في مراحل التهيئة والتنفيذ والتحقق.

## Be Cautious with Global Mocks (توخَّ الحذر مع المحاكاة العامة)

- **أعِد الكائنات العامة**: عند محاكاة كائنات عامة (مثل `fetch` أو `console`)، احرص على إعادتها بعد الاختبار.

## Common Pitfalls and How to Avoid Them (المزالق الشائعة وكيف تتجنّبها)

### Overusing Mocks (الإفراط في استخدام البدائل المُحاكاة)

**المشكلة**: المحاكاة المفرطة قد تؤدي إلى اختبارات تنجح حتى عندما تكون الشيفرة معطوبة.

**الحل**:

- حاكِ الاعتمادات الخارجية فقط.
- اسمح للشيفرة قيد الاختبار بتنفيذ أكبر قدر ممكن من المنطق الحقيقي.

### Mock Leakage Between Tests (تسرّب البدائل المُحاكاة بين الاختبارات)

**المشكلة**: تحتفظ البدائل المُحاكاة بحالتها بين الاختبارات، مما يسبب سلوكًا غير متوقع.

**الحل**:

- استخدم `vi.resetAllMocks()` أو `vi.clearAllMocks()` داخل خُطّاف `beforeEach` أو `afterEach`.

### Forgetting to Restore Mocked Modules (نسيان إعادة الوحدات المُحاكاة)

**المشكلة**: تبقى الوحدات المُحاكاة قائمة عبر الاختبارات.

**الحل**:

- استخدم `vi.resetModules()` لإعادة ضبط سجل الوحدات إن لزم. <code><span class="line"><span style="color:#82AAFF;font-style:italic">beforeEach</span><span style="color:#D6DEEB">(</span><span style="color:#D9F5DD">()</span><span style="color:#C792EA"> =></span><span style="color:#D6DEEB"> {</span></span>
<span class="line"><span style="color:#7FDBCA;font-style:italic"> vi</span><span style="color:#C792EA;font-style:italic">.</span><span style="color:#82AAFF;font-style:italic">resetModules</span><span style="color:#D6DEEB">();</span></span>
<span class="line"><span style="color:#D6DEEB">});</span></span></code>

### Testing Implementation Details (اختبار تفاصيل التنفيذ)

**المشكلة**: تنكسر الاختبارات عندما يتغير التنفيذ الداخلي، حتى لو بقي السلوك الخارجي كما هو.

**الحل**:

- ركّز على اختبار المخرجات والآثار الجانبية.
- استخدم البدائل المُحاكاة والجواسيس للتحقق من التفاعلات، لا من المنطق الداخلي.
