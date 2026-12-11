---
title: "Introduction to Testing (مقدمة إلى الاختبارات)"
lang: ar
source: "https://stevekinney.com/courses/testing"
---

المواد في هذه الدورة معدّة لتُرافق دورة [مقدمة إلى الاختبارات](https://frontendmasters.com/courses/testing/?utm_source=kinney&utm_medium=social&code=kinney) مع [Frontend Masters](https://frontendmasters.com/?utm_source=kinney&utm_medium=social&code=kinney).

الاختبار يزيد ثقتك بأن تطبيقاتك ستعمل كما هو متوقّع. ستعلّمك هذه الورشة أساسيات الاختبار وتمنحك الأسس لكتابة شيفرة أكثر قابلية للاختبار في تطبيقاتك. ستُهيّئ بيئة اختبار فعّالة يكون فيها **test runner (مُشغّل الاختبارات)** جزءًا من سير عمل التطوير لديك. وستكتسب خبرة عملية في كتابة **unit tests (اختبارات الوحدة)** و**integration tests (اختبارات التكامل)** أثناء استكشاف أدوات الاختبار الشائعة.

## Prerequisites (المتطلبات السابقة) {#prerequisites}

- فهم أساسي لـ JavaScript
- إلمام بسطر الأوامر (مثلًا بما يكفي للتنقل بين المجلدات وتشغيل بضعة أوامر)
- خبرة بـ Node و`npm` و`git` وGithub.

## The Basics (الأساسيات)

إليك بعض الموضوعات التي سنغطيها أثناء القيام ببعض الأنشطة العملية، لكنني أردت أيضًا أن أضمّن بعض المحتوى لترجع إليه لاحقًا.

- [تشغيل الاختبارات](https://stevekinney.com/courses/testing/running-tests)
- [كيف تعمل الاختبارات](https://stevekinney.com/courses/testing/how-tests-work)
- [تصفية الاختبارات](https://stevekinney.com/courses/testing/filtering-tests)
- [تنظيم الاختبارات والتعليق عليها](https://stevekinney.com/courses/testing/organizing-and-annotating-tests)

## Additional Reading (قراءات إضافية)

سنحاول في هذه الدورة أن ننحاز إلى التطبيق العملي، وألّا نخوض في الجوانب النظرية إلا عند الضرورة القصوى. أفضّل أن نقضي وقتنا في كتابة الاختبارات بدلًا من الحديث عن كتابتها. ومع ذلك، لديّ مجموعة من المواد عن التفكير في أفضل الممارسات فيما يتعلّق بالاختبار، ويسعدني أن تطالعها في وقت فراغك.

- [بنية اختبار الوحدة](https://stevekinney.com/courses/testing/structure-of-a-unit-test)
- [أنواع الاختبارات: الوحدة والتكامل ومن طرف إلى طرف](https://stevekinney.com/courses/testing/types-of-tests)
- [مكوّنات الاختبار: مُشغّلات الاختبارات ومكتبات التحقّق](https://stevekinney.com/courses/testing/test-runners-and-assertion-libraries)
- [التحقّق مقابل التوقّع](https://stevekinney.com/courses/testing/assert-versus-expect)
- [البدائل المُحاكاة: أفضل الممارسات والمزالق الشائعة](https://stevekinney.com/courses/testing/mocking-best-practices)
- [ما هو التطوير المدفوع بالاختبارات؟](https://stevekinney.com/courses/testing/test-driven-development)
- [تنظيم اختباراتك والتعليق عليها](https://stevekinney.com/courses/testing/organizing-and-annotating-tests)
- [استراتيجيات اختبار المنطق الشرطي](https://stevekinney.com/courses/testing/strategies-for-testing-conditional-logic)

## Libraries and Tools Used (المكتبات والأدوات المستخدمة)

على مدار هذه الدورة، سنستفيد من المكتبات التالية.

- [Vitest](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Playwright](https://playwright.dev/)

حتى لو كنت تستخدم [Jest](https://jestjs.io/)، فإن *كل* محتوى هذه الدورة تقريبًا ينطبق عليك. وإذا كنت فضوليًا، يمكنك القراءة أكثر في [الفروق بين Jest وVitest](https://stevekinney.com/courses/testing/differences-between-jest-and-vitest).

### Digging Deeper into Vitest (التعمّق أكثر في Vitest)

بالإضافة إلى ذلك، لديّ بعض القراءات الإضافية عن موضوعات أكثر تقدمًا تقع خارج نطاق هذه الدورة.

- [تهيئة Vitest المتقدمة](https://stevekinney.com/courses/testing/advanced-test-configuration)
- [التصحيح المتقدم في Vitest](https://stevekinney.com/courses/testing/debugging-vitest-tests)
- [إنشاء مُبلّغين مخصّصين في Vitest](https://stevekinney.com/courses/testing/vitest-reporters)
- [إنشاء مُطابِقات مخصّصة في Vitest](https://stevekinney.com/courses/testing/custom-matchers)
- [سياقات الاختبار في Vitest](https://stevekinney.com/courses/testing/test-context)
- [تشغيل اختبارات الملفات ذات الصلة في Vitest](https://stevekinney.com/courses/testing/running-tests-for-related-files)
