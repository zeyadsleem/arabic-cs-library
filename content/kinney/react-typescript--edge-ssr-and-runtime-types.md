---
title: "Edge SSR and Runtime Types (التصيير على الحافة وأنواع بيئات التشغيل)"
lang: ar
source: "https://stevekinney.com/courses/react-typescript/edge-ssr-and-runtime-types"
---

تعمل تطبيقات React الحديثة في بيئات JavaScript متعددة: المتصفحات، وخوادم Node.js، وبيئات التشغيل الطرفية مثل Cloudflare Workers أو Vercel Edge Functions، وكل ما بينها. لكل بيئة تشغيل واجهاتها الخاصة وقودها الخاص وتعريفات أنواعها الخاصة — لكن شيفرة TypeScript لديك تحتاج إلى العمل عبرها جميعًا. لنستكشف كيف نتنقّل بين هذه الاختلافات، ونكتب شيفرة واعية ببيئة التشغيل، ونحرص على أن تبقى عقود بيانات التصيير من جهة الخادم (SSR) متينة (حتى حين تقرر واجهتك البرمجية أن ترسل لك `null` بدلًا من كائن المستخدم اللطيف الذي كنت تتوقعه).

## The multi-runtime problem (مشكلة متعدد عوالم التشغيل)

عندما تكتب مكوّنات React، فأنت غالبًا ما تستهدف بيئات JavaScript متعددة في الوقت نفسه:

- **المتصفح**: واجهات DOM كاملة، وتصيير في جهة العميل، وتفاعلات المستخدم
- **Node.js**: تصيير في جهة الخادم، والوصول إلى نظام الملفات، وواجهات Node كاملة
- **بيئة التشغيل الطرفية**: معزولات V8 خفيفة تحتوي على واجهات الويب لكن بلا واجهات Node.js
- **وقت البناء**: التوليد الساكن (static generation) أثناء عملية البناء

لكل بيئة تشغيل كائنات عامة مختلفة، وواجهات مختلفة، والأهم — تعريفات TypeScript مختلفة. قد يُصيَّر مكوّنك بإتقان في المتصفح لكن يرمي أخطاء أنواع عندما تحاول تصييره على الخادم، أو يعمل بشكل رائع على خادم Node.js لكن يفشل بشكل غامض عند نشره في دالة طرفية.

إليك مثالًا شائعًا لهذا الألم:

```typescript
// ❌ This works in browser but breaks in Node.js
function MyComponent() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,  // ReferenceError: window is not defined
    height: window.innerHeight
  });

  return <div>Window size: {windowSize.width}x{windowSize.height}</div>;
}
```
