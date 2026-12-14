<script>
  import { books, bookPath, library } from '$lib/content.js';
  import { withBasePath } from '$lib/html.js';
  import data from '../../../../content/career-data.json';

  const book = (id) => books.find((b) => b.id === id);
  const pools = data.pools;
  const pool = (id) => pools.find((p) => p.id === id);
  const skill = (id, key) => {
    const p = pool(id);
    return p?.skills.find((s) => s.key === key) || { required: 0, plus: 0, total: 0, pct: 0 };
  };
  const top = (id, n) => (pool(id)?.skills || []).filter((s) => !s.key.startsWith('other:')).slice(0, n);

  const stages = [
    {
      n: '01',
      title: 'الأساس: Python والبيانات',
      build: 'سكربت يقرأ ملفًا حقيقيًا ويخرج تقريرًا يستخدمه صاحب عمل صغير',
      counts: 'Python مطلوب في 53% من إعلانات السعودية و46% من الإمارات و35% من مصر. PostgreSQL في 37% من مصر و46% من الإمارات و50% من السعودية، وهو الأعلى في كل مجموعة من MySQL.',
      courses: ['mit-6100l', 'mooc', 'select-star-sql', 'pgexercises', 'database-foundations'],
      extra: 'البيانات تُطلب في كل إعلان تقريبًا: PostgreSQL أولًا، ثم MySQL.',
    },
    {
      n: '02',
      title: 'الأدوات: الطرفية وGit والتنقيح',
      build: 'مستودع فيه أداة تعمل بأمر واحد على جهاز نظيف، مع اختبار',
      counts: 'Git مذكور في 31% من إعلانات مصر و32% من الإمارات. لا إعلان يطلبه وحده، وكل إعلان يفترضه، ولهذا لا يُحسب في السوق ويُحسب في أول مقابلة.',
      courses: ['missing-semester'],
      extra: 'هذه المرحلة لا تُحسب في السوق كمتطلب مستقل، وتُحسب في المقابلة كأول ما يفرزه.',
    },
    {
      n: '03',
      title: 'الخلفية: JavaScript وNode أو Python',
      build: 'API فيه مصادقة واختبارات وثلاثة مسارات، منشور على رابط، ومستخدمه غيرك',
      counts: 'JavaScript 65% في مصر و41% في الإمارات، TypeScript 41% و30%، Node.js 26% و27%. REST 59% و51%. الاختبارات 69% و62%. Docker 37% و43%. CI/CD 54% و49%.',
      courses: ['eloquent-javascript-ar', 'fullstack-open-ar', 'backend-first-principles', 'hono', 'better-auth'],
      extra: 'الاختبار في JavaScript: دورة «مدخل إلى الاختبارات» داخل كتاب كيني. وHono اختيار شخصي مقبول لكنه لا يظهر في أي إعلان؛ ما يظهر هو Node وExpress وREST. اقرأ Hono بعد أن تعرف ما يفعله الإطار.',
    },
    {
      n: '04',
      title: 'النشر والتشغيل',
      build: 'التطبيق السابق يعمل على سحابة حقيقية، مع خط تكامل مستمر وتنبيه واحد',
      counts: 'AWS 49% في الإمارات و43% في مصر و27% في السعودية؛ Azure 54% في مصر؛ GCP 27% في السعودية وحدها. Kubernetes 28% في مصر و22% في الإمارات.',
      courses: ['kinney', 'go-production'],
      extra: 'دورة نشر تطبيقات الويب على AWS في كتاب كيني تغطي IAM وS3 وCloudFront وLambda وAPI Gateway وDynamoDB وGitHub Actions.',
    },
    {
      n: '05',
      title: 'الواجهة والتصميم',
      build: 'شاشتان معاد تصميمهما لنفس التطبيق، بنموذج Figma ومكوّنات في Storybook',
      counts: 'React 46% في مصر و38% في الإمارات. لا إعلان خلفية في العينة يطلب تصميمًا، والتصميم يخدم دور full-stack أو FDE لا دور backend.',
      courses: ['frontend-architecture', 'kinney'],
      extra: 'دورات كيني هنا: Figma، أنظمة التصميم في Storybook، واجهات المؤسسات، Tailwind. لا تبدأها قبل أن يكون لديك تطبيق تعيد تصميمه.',
    },
    {
      n: '06',
      title: 'التشخيص وقراءة أنظمة الآخرين',
      build: 'تقرير: استعلام بطيء قبل الفهرسة وبعدها، وخطأ سبّبته أنت، وملاحظة معمارية لمشروع مفتوح',
      counts: 'المراقبة والملاحظة مطلوبة في 33% من إعلانات السعودية و27% من الإمارات. الأداء والفهرسة لا يُذكران بالاسم ويُسألان في المقابلة.',
      courses: ['500-lines', 'aosabook', 'use-the-index-luke', 'postgres-internals', 'dive-into-systems', 'hpbn'],
      extra: 'هذه هي المهارة التي تفصل من «كتب كودًا» عن من «شغّل نظامًا».',
    },
  ];
</script>

<svelte:head>
  <title>خطة العمل: من المكتبة إلى شغل كمبرمج | {library.library}</title>
  <meta
    name="description"
    content="خطة مبنية على 128 إعلان وظيفة حقيقي في مصر والإمارات والسعودية: ما تطلبه الإعلانات بالأرقام، وما تتعلمه أولًا، وما تتخطاه."
  />
</svelte:head>

<section class="press-sheet">
  <div class="container">
    <h1 class="press-sheet__title">خطة العمل: من المكتبة إلى شغل كمبرمج</h1>
    <p class="press-sheet__lead">
      هذه ليست قائمة كورسات. قرأت {data.kept} إعلان وظيفة حقيقيًا مفتوحًا يوم
      {data.generated}، في ثلاث مجموعات منفصلة: مصر {pool('eg').n}، الإمارات
      {pool('ae').n}، السعودية {pool('sa').n}، وعن بُعد {pool('remote').n} مفتوحًا
      لمصر. ثم استخرجت من نص كل إعلان ما يطلبه، وفصلت «مطلوب» عن «ميزة إضافية»،
      وبُنيت الخطة على التكرارات لا على الرأي. الأرقام كلها في
      <a href={withBasePath('/path/career/data')}>جدول البيانات</a>، وكل إعلان فيه
      رابطه وتاريخ قراءته.
    </p>
  </div>
</section>

<div class="container page">
  <h2>ما تقوله الإعلانات</h2>
  <p class="page__lead">
    النسب هي نسبة الإعلانات التي تذكر المهارة في نصها، مطلوبة أو كميزة إضافية.
    المجموعات منفصلة لأنها لا تتشابه: مصر تسأل عن JavaScript وAzure، والسعودية عن
    Python وGCP.
  </p>

  <div class="table-scroll">
    <table class="data-table">
      <thead>
        <tr>
          <th>المطلوب</th>
          <th>مصر ({pool('eg').n})</th>
          <th>الإمارات ({pool('ae').n})</th>
          <th>السعودية ({pool('sa').n})</th>
        </tr>
      </thead>
      <tbody>
        {#each ['lang:JavaScript', 'lang:Python', 'db:PostgreSQL', 'test:testing (any)', 'devops:CI/CD', 'cloud:AWS', 'cloud:Azure', 'cloud:GCP'] as key}
          <tr>
            <td>{key.split(':')[1]}</td>
            {#each ['eg', 'ae', 'sa'] as p}
              <td class="num">{skill(p, key).total ? `${skill(p, key).pct}%` : '—'}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <h2>القرارات، وسبب كل واحد</h2>
  <ol class="decisions">
    <li>
      <strong>أولًا: JavaScript وTypeScript، لا Go.</strong> Go مذكور في
      {skill('eg','lang:Go').pct}% من إعلانات مصر و{skill('ae','lang:Go').pct}% من
      الإمارات و{skill('sa','lang:Go').pct}% من السعودية. JavaScript في
      {skill('eg','lang:JavaScript').pct}% من مصر، وTypeScript في
      {skill('eg','lang:TypeScript').pct}%. تعلّم Go بعد أن يكون لديك شغل، لا قبله.
    </li>
    <li>
      <strong>قاعدة البيانات: PostgreSQL، لا MySQL.</strong> PostgreSQL في
      {skill('eg','db:PostgreSQL').pct}% من مصر و{skill('ae','db:PostgreSQL').pct}%
      من الإمارات و{skill('sa','db:PostgreSQL').pct}% من السعودية؛ MySQL في
      {skill('eg','db:MySQL').pct}% و{skill('ae','db:MySQL').pct}% و{skill('sa','db:MySQL').pct}%.
    </li>
    <li>
      <strong>الاختبارات ليست اختيارية.</strong> مذكورة في
      {skill('eg','test:testing (any)').pct}% من إعلانات مصر و
      {skill('ae','test:testing (any)').pct}% من الإمارات و
      {skill('sa','test:testing (any)').pct}% من السعودية. المكتبة تغطيه في
      JavaScript بدورة «مدخل إلى الاختبارات» داخل كتاب كيني (81 درسًا)، وفي Go
      بـ«تعلّم Go مع الاختبارات». لا تعتبره مادة اختيارية بعد اليوم.
    </li>
    <li>
      <strong>أدوات النشر: Docker وCI/CD قبل Kubernetes.</strong> Docker في
      {skill('eg','devops:Docker').pct}% من مصر و{skill('ae','devops:Docker').pct}%
      من الإمارات، وCI/CD في {skill('eg','devops:CI/CD').pct}% و
      {skill('ae','devops:CI/CD').pct}%، وKubernetes في
      {skill('eg','devops:Kubernetes').pct}% و{skill('ae','devops:Kubernetes').pct}%.
    </li>
    <li>
      <strong>سحابة واحدة بعمق: AWS ثم Azure.</strong> AWS في
      {skill('ae','cloud:AWS').pct}% من الإمارات و{skill('eg','cloud:AWS').pct}% من
      مصر و{skill('sa','cloud:AWS').pct}% من السعودية؛ Azure في
      {skill('eg','cloud:Azure').pct}% من مصر. GCP يظهر في السعودية
      ({skill('sa','cloud:GCP').pct}%) ولا يستحق أن تبدأ به.
    </li>
    <li>
      <strong>التصميم ليس مطلوبًا في إعلانات الخلفية، وهو مطلوب في دورك المستهدف.</strong>
      لا إعلان backend في العينة يطلب Figma أو نظام تصميم، وReact مطلوب في
      {skill('eg','fw:React').pct}% من مصر. دورات كيني تُقرأ بعد أن تعمل، لا قبل.
    </li>
    <li>
      <strong>سوق المبتدئين موجود، وهو ضيّق جدًا.</strong> من {pool('eg').n} إعلانًا
      في مصر، خمسة فقط بمسمّى مبتدئ ({pool('eg').entryTitled} من {pool('eg').n})،
      ومنها اثنان لمنصّة محددة (Salesforce) وواحد تدريب في Microsoft. في الإمارات
      صفر من {pool('ae').n}، وفي السعودية {pool('sa').entryTitled} من {pool('sa').n}.
      البحث المخصّص عن junior وfresh graduate وtrainee أعطى النتيجة نفسها: الإعلان
      العام يعرض خبرة، والباب الضيق هو ما يستقبل الخريج. لذلك الخطة تُنتج عملًا
      منشورًا لا شهادة كورس.
    </li>
  </ol>

  <h2>المسار، بالاعتماد لا بالموضوع</h2>
  <p class="page__lead">
    كل مرحلة تحتاج ما قبلها، وكل مرحلة تنتهي بشيء يستخدمه شخص غيرك. الكورسات كلها
    من المكتبة، وما لا يوجد فيها مذكور باسمه في
    <a href={withBasePath('/path/career/data')}>صفحة البيانات</a>.
  </p>

  {#each stages as stage}
    <section class="stage">
      <span class="stage__num">{stage.n}</span>
      <div>
        <h3 class="stage__title">{stage.title}</h3>
        <p class="stage__description">{stage.counts}</p>
        <ul class="stage__books">
          {#each stage.courses as id}
            {#if book(id)}
              <li class="stage-book">
                <div>
                  <a class="stage-book__title" href={bookPath(id)}>{book(id).title}</a>
                  <span class="stage-book__en">{book(id).titleEn}</span>
                </div>
              </li>
            {/if}
          {/each}
        </ul>
        <p class="stage-note"><strong>المُخرَج:</strong> {stage.build}</p>
        <p class="stage-note">{stage.extra}</p>
      </div>
    </section>
  {/each}

  <h2>ما لا تدعمه البيانات</h2>
  <ul class="limits">
    <li>العينة {data.kept} إعلانًا، لا مئات. الفروق دون عشر نقاط في مجموعة من 17 إعلانًا ليست نتيجة، هي ضجيج.</li>
    <li>المجموعة عن بُعد ضعيفة: من 40 إعلانًا هندسيًا في المصادر عن بُعد، {pool('remote').n} فقط مفتوحة لمصر أو المنطقة. هذا يقول أين بحثت، أكثر مما يقول عن السوق.</li>
    <li>{pool('sa').saudiNational} من {pool('sa').n} إعلانًا سعوديًا يشترط «سعودي الجنسية» صراحة، وهذا يقلّص المجموعة الفعلية.</li>
    <li>الاستخراج آلي على نص الإعلان: كلمة «testing» تُحسب حتى لو وردت عرضًا، لذلك نسبة الاختبارات مرتفعة على الأرجح.</li>
    <li>سنوات الخبرة المذكورة تتراوح بين 3 و5 في أغلب الإعلانات، وهذا لا يعني أنهم يرفضون من دونه، بل أنهم يكتبونه.</li>
  </ul>

  <h2>الجانب القانوني، من المصادر الرسمية</h2>
  <p>
    هذا ما تأكد من صفحات حكومية، لا من مدونات. ما لم أتحقق منه مذكور بصراحة أسفله
    ولا يُبنى عليه قرار.
  </p>
  <ul class="limits">
    <li>
      <strong>الإمارات: تصريح العمل يُقدّمه صاحب العمل، لا أنت.</strong> خدمة «إصدار
      تصريح عمل جديد من خارج الدولة» في وزارة الموارد البشرية والتوطين تُقدَّم
      للمنشآت، وتشترط حصة إلكترونية متاحة في المنشأة وأن يقدّمها المفوض بالتوقيع
      فيها، ومدة التصريح سنتان، ورسومه تختلف بفئة المنشأة. معناها العملي: لا
      تصريح قبل عرض عمل، وأول خطوة قانونية في مسارك هي العقد لا الشهادة.
      <a href="https://www.mohre.gov.ae/en/services/recruiting-a-worker-from-overseas-2022" target="_blank" rel="noopener noreferrer">mohre.gov.ae</a>
    </li>
    <li>
      <strong>الإمارات: الشهادة تُصدَّق عبر بعثة الإمارات في مصر.</strong> تنص خدمة
      التصديق في وزارة الخارجية على أن الوثائق الصادرة خارج الدولة تُصدَّق عبر
      البعثات في الخارج، وأن الطريق (رقمي أو عبر شركة شحن معتمدة) تحدده الوزارة
      حسب جهة الإصدار ونوع الوثيقة، ولا تختاره أنت. شهادة نظم المعلومات الإدارية (MIS) وثيقة تعليمية صادرة في مصر، فهي على هذا الطريق.
      <a href="https://www.mofa.gov.ae/en/services/attestation" target="_blank" rel="noopener noreferrer">mofa.gov.ae</a>
    </li>
    <li>
      <strong>السعودية: التحقق من الوثائق التعليمية عبر بوابة الخارجية.</strong>
      خدمة التصديق في وزارة الخارجية تشمل «التحقق من الوثائق التعليمية»، وتُقدَّم
      الطلبات عبر بوابتها الإلكترونية.
      <a href="https://www.mofa.gov.sa/en/eservices/Pages/svc31.aspx" target="_blank" rel="noopener noreferrer">mofa.gov.sa</a>
    </li>
    <li>
      <strong>ما لم أتحقق منه:</strong> خطوات التأشيرة السعودية نفسها (بوابة
      التأشيرات لم تُرجع صفحة قابلة للقراءة في هذه الجلسة)، وإجراءات التصديق من
      الجانب المصري قبل البعثة، واعتماد نقابة المهندسين السعودية أو أي اعتماد
      مهني لأصحاب نظم المعلومات الإدارية. هذه ثلاثة أسئلة تُسأل لجهة رسمية أو
      لصاحب العمل، ولا تُحسم من الإنترنت.
    </li>
  </ul>

  <h2>الزمن، بحساب لا بتشجيع</h2>
  <p>
    المراحل 1-4 وحدها (الأساس، الأدوات، الخلفية، النشر) نحو 700 ساعة، أي سنة
    ونصف على 10 ساعات في الأسبوع، أو سنة على 14 ساعة. المراحل 5-6 تضيف نحو 300
    ساعة. هذا مع دوام من 9 إلى 10 ساعات: 10 ساعات أسبوعيًا واقعية، و14 ليست.
  </p>
  <p>
    أول شغل بعد المراحل 1-4 ليس مهندس نشر ميداني: الإعلانات نفسها تطلب 3-5 سنوات
    لمنصب الخلفية العادي. أول شغل واقعي هو مطوّر خلفية أو full-stack بمستوى
    متوسط، أو مهندس تنفيذ/دعم فني عند بائع برمجيات. دور FDE يُبنى بعد سنة أو
    سنتين من تسليم شغل حقيقي، لا من الكورسات.
  </p>
</div>

<style>
  .table-scroll { overflow-x: auto; margin-block: var(--space-4); }
  .data-table { width: 100%; border-collapse: collapse; font-size: var(--text-s); }
  .data-table th, .data-table td { padding: var(--space-2) var(--space-3); border-bottom: 1px solid var(--line); text-align: start; }
  .data-table th { color: var(--ink-3); font-weight: 600; font-size: var(--text-xs); }
  .data-table .num { font-family: var(--font-mono); font-variant-numeric: tabular-nums; direction: ltr; text-align: end; }
  .decisions { max-width: 68ch; padding-inline-start: var(--space-5); color: var(--ink-2); line-height: 1.8; }
  .decisions li { margin-block: var(--space-3); }
  .decisions strong { color: var(--ink); }
  .stage-note { max-width: 68ch; margin: var(--space-3) 0 0; color: var(--ink-2); font-size: var(--text-s); }
  .limits { max-width: 68ch; color: var(--ink-2); line-height: 1.8; }
</style>
