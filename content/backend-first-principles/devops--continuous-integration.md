---
title: "The pipeline in the repository (خط الأنابيب داخل المستودع)"
lang: ar
source: "https://www.youtube.com/watch?v=_E8X5RIJfQ4&t=800s"
---

## CI is a practice, not a server (الـ CI ممارسة لا خادم)

continuous integration أن يدمج كل مطوّر عمله في الفرع المشترك مرة في اليوم على الأقل، وأن يفحص كل دمج بناء آلي يشغّل الاختبارات. وحين يقول الناس CI فهم يقصدون الخادم الذي يشغّل الاختبارات عند كل دفع، لكن الخادم أداة تفرض الممارسة ولا تصنعها.

والسبب في «مرة في اليوم» هو الانحراف: فرعان يُعمل عليهما ثلاثة أسابيع يتفرّقان حتى يحتاج دمجهما ساعات، بينما دمج يوم واحد يعني أنك تقيس تغييرك على ما في الفرع المشترك الآن، والتعارض إن وقع يُحلّ في دقائق. ومن هنا يأتي سؤال نموذج التفرّع: نموذج develop وrelease وhotfix وmain صُمّم لبرامج تُسلَّم بنسخ يثبّتها العملاء، كتطبيقات سطح المكتب والهاتف حيث تدعم الإصدار الثاني وأنت تكتب الثالث. أما خدمة الويب فلا تعرف إلا نسخة واحدة في الإنتاج، فالأنسب trunk-based development: فرع رئيسي واحد، وفروع ميزات عمرها يوم أو يومان ثم تُحذف، والميزة الطويلة تعبر خلف feature flag.

## The build, then the pipeline (الـ build أولًا ثم الـ pipeline كاملًا)

الـ build هو ما يحوّل الكود المصدري إلى شيء قابل للتشغيل: يترجمه، وينزّل اعتمادياته، ويحزمه في artifact. وشرطه أن لا يعتمد على ما صادف أنه مثبّت على الآلة: نسخة مترجم محددة، ونسخ اعتماديات محددة، فالنتيجة نفسها للكود نفسه في كل مرة. في Go هذا `go build` بنسخة Go مثبّتة مع `go.sum` داخل المستودع، وفي Node هذا `npm ci` مع lock file.

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-go@v5
        with:
          go-version: '1.23'
      - run: go test ./...
  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: go build -o app ./cmd/server
      - uses: actions/upload-artifact@v4
        with:
          name: app
          path: app
```

وبناءٌ واختبارات متتالية هو deployment pipeline: مراحل يمرّ بها الكود، الأولى سريعة رخيصة كالترجمة واختبارات الوحدة، ثم أغلى كاختبارات التكامل وقاعدة بيانات حقيقية، ثم النشر. وإن فشلت مرحلة توقّف الأنبوب وأُبلغ صاحب الكوميت فورًا.

وفي GitHub Actions خمس كلمات: workflow ملف YAML في `.github/workflows`، و event ما يشغّله من دفع أو طلب دمج أو جدولة أو ضغطة يد، و job مجموعة خطوات على آلة واحدة، و runner تلك الآلة وهي نظيفة في كل مرة فلذلك يبدأ كل workflow بـ checkout، و step أمر واحد داخل الـ job.

## Cloud keys and the release build (مفاتيح الغيمة ونسخة النشرة)

ليصل الـ artifact إلى سحابتك يحتاج الـ pipeline اعتماديات، و repository secret يحلّها لكنه متاح لكل job ولكل action، فإن تسرّب بقي صالحًا حتى تُدوّره. والأفضل OIDC: هوية GitHub تصدر توكنًا موقّعًا قصير العمر يقول إن هذا الـ job من هذا المستودع على هذا الفرع، وسحابتك تثق بهذا الموقّع وبالشروط المكتوبة فيها، فتعطيك اعتماديات تنتهي بانتهاء الـ job.

أما النسخة فليست للعملاء هنا: العملاء مجرد HTTP clients لا يهمّهم رقم النشرة. فالنسخة لنا، وعلامتها هي hash الكوميت مع build ID، تُختم في الـ artifact وفي tag الـ image، وتُعرض من endpoint فحص صحة الخدمة بعد النشر لتعرف أي كود يعمل الآن.

![لقطة من الفيديو تظهر مراحل الـ deployment pipeline مرتّبة من الأرخص إلى الأغلى: ترجمة واختبارات وحدة، ثم اختبارات تكامل مع قاعدة بيانات، ثم staging، ثم الإنتاج](/images/backend-first-principles/devops--continuous-integration--pipeline.jpg)

## References (المراجع)

- [الفيديو على يوتيوب](https://www.youtube.com/watch?v=_E8X5RIJfQ4&t=800s)
- [توثيق GitHub Actions](https://docs.github.com/en/actions)
