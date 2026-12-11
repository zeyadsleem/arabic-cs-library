---
title: "Type Stripping (نزع الأنواع)"
lang: ar
source: "https://stevekinney.com/courses/full-stack-typescript/type-stripping"
---

**type stripping (نزع الأنواع)** (type stripping) هو طريقة Node.js لتشغيل ملفات TypeScript «بشكل سحري» بلا خطوة بناء منفصلة — إذ يمحو فعليًا كل صياغة **types (الأنواع)** من شيفرتك المصدرية في وقت التشغيل. بعبارة أخرى، يأخذ Node ملف `.ts` لديك، ويحذف منه أشياء مثل تعليقات types والواجهات والاستيرادات المخصّصة للأنواع فقط (باستبدالها بمسافات بيضاء كي تبقى أرقام الأسطر كما هي)، ثم ينفّذ شيفرة JavaScript المتبقية كما لو كنت قد كتبتها بيدك. إنه مثل وجود زر «نفّذها مباشرةً» لـ TypeScript — لكن لا تنسَ أنه لا يفحص أنواعك في وقت التشغيل!

## How it works (كيف يعمل)

- **لا فحص أنواع في وقت التشغيل:** يكتفي Node بنزع تعليقات types (باستخدام تحويل بالغ الصغر عبر نسخة مخصّصة من swc) دون إجراء أي فحوص أنواع. لذا إن مرّرت رقمًا بالخطأ حيث يُتوقع نص، سيشغّل Node شيفرتك بسرور، وغالبًا ما ستنفجر لاحقًا.
- **الحفاظ على خريطة المصدر:** باستبدال شيفرة types بمسافات بيضاء بدل حذفها كليًا، يحافظ Node على أرقام أسطر شيفرتك الأصلية. وهذا يعني أن تتبّعات المكدّس لا تزال تشير إلى الموقع الصحيح في مصدرك — رغم اختفاء أنواعك.
- **ميزة تجريبية:** كانت تُعلَن في البداية بتحذيرات (يمكنك تعطيلها باستخدام `--disable-warning=ExperimentalWarning` أو عبر `NODE_OPTIONS`)، وـ type stripping ميزة تجريبية قد تتطوّر بمرور الوقت.

## Configuring TypeScript for type stripping in Node (تهيئة TypeScript لنزع الأنواع في Node)

للجمع بين أفضل ما في العالمين — تنفيذ سريع بـ type stripping المدمج في Node وفحص أنواع ساكن متين أثناء التطوير — إليك ما ينبغي أن تفعله:

## Set up `tsconfig.json` (جهّز `tsconfig.json`)

استخدم تكوينًا بالغ الصغر مُفصّلًا لـ type stripping في Node. على سبيل المثال:

```json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "nodenext",
    "allowImportingTsExtensions": true, // Import .ts files directly
    "rewriteRelativeImportExtensions": true, // Convert .ts imports to .js in output
    "verbatimModuleSyntax": true, // Enforce use of 'import type' for type-only imports
    "erasableSyntaxOnly": true // Warns on unsupported TS features (like enums, namespaces, etc.)
  }
}
```

يخبر هذا الإعداد TypeScript أن يُعلم Node.js أي الأجزاء آمنة لنزعها.

## Use type-only imports (استخدم الاستيرادات الخاصة بالأنواع فقط)

استورد types دائمًا بصياغة `import type { … }`. فإذا استوردت types كقيم وقت تشغيل (بإغفال `type`)، فلن يزيلها type stripping في Node، وقد يؤدي ذلك إلى أخطاء وقت التشغيل.

## Stick to supported syntax (التزم بالصياغة المدعومة)

type stripping الحالي في Node يدعم مجموعة فرعية من TypeScript فقط:

- لا تعدادات (enums)، ولا خصائص وسائط، ولا نطاقات أسماء (namespaces).
- JSX غير مدعوم.
- استخدم ملفات `.ts` عادية (أو `.mts`/`.cts` لسلوك خاص بالوحدات).

باختصار، اكتب شيفرة TS بعقلية أن Node «ينظّف» أنواعك فحسب، ولا يحوّل شيفرتك تحويلًا عميقًا.

## Run static type checking separately (شغّل فحص الأنواع الساكن منفصلًا)

بما أن Node لن يفحص أنواعك في وقت التشغيل، فتأكّد من تشغيل `tsc --noEmit` (أو استخدام خادم اللغة في محرّرك) أثناء التطوير لالتقاط أخطاء types قبل وصولك إلى وقت التشغيل.

## Best practices and key takeaways (أفضل الممارسات والاستنتاجات الأساسية)

### Fast modeling (النمذجة السريعة)

type stripping رائع للتحرير السريع بلا خطوة بناء. لكن لا ترتخِ كثيرًا — اعتمد على فاحص types لالتقاط الأخطاء.

### Debugging (تصحيح الأخطاء)

بفضل استبدال المسافات البيضاء، يبقى التصحيح دقيقًا. فتتبّعات المكدّس تشير إلى حيث تتوقّع تمامًا.

### Stay within the boundaries (ابقَ داخل الحدود)

بما أن ميزات TypeScript كلها غير مدعومة، فتجنّب صياغة TS «الغرابة» التي تتطلب ترجمة كاملة (مثل التعدادات أو بعض types العامة المتقدمة).

### Experimental status (الحالة التجريبية)

تذكّر أن هذه الميزة تجريبية. استخدمها في التطوير للنمذجة، لكن في شيفرة الإنتاج قد تفضّل خطوة بناء كاملة حتى تنضج الميزة.

باختصار، type stripping في Node.js ميزة أنيقة تتيح لك تشغيل ملفات TypeScript كما لو كانت JavaScript — بـ type stripping على الطائر. فقط تذكّر أن هذا حلّ وقت تشغيل «بلا فحص أنواع»، لذا يجب تشغيل شبكة أمانك (مصرّف TypeScript) منفصلًا أثناء التطوير.

برمجة سعيدة — ولتُلتقط أخطاء أنواعك قبل وقت التشغيل (أو على الأقل قبل أن يلاحظها مستخدموك)!
