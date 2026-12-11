<script>
  import { library } from '$lib/content.js';
  import { withBasePath } from '$lib/html.js';
  import data from '../../../../../content/career-data.json';

  const labels = { eg: 'مصر', ae: 'الإمارات', sa: 'السعودية', remote: 'عن بُعد' };
  const poolOrder = ['eg', 'ae', 'sa', 'remote'];
  const groups = [
    ['lang', 'اللغات'],
    ['fw', 'الأطر'],
    ['db', 'قواعد البيانات'],
    ['cloud', 'السحابة'],
    ['devops', 'النشر والحاويات'],
    ['test', 'الاختبارات'],
    ['ops', 'التشغيل'],
    ['api', 'الواجهات والأنماط'],
    ['other', 'أخرى'],
  ];
  const byGroup = (p, g) => p.skills.filter((s) => s.group === g);
  const pct = (n, total) => (total ? Math.round((n / total) * 100) : 0);
  const postings = data.postings;
</script>

<svelte:head>
  <title>بيانات الخطة: {data.kept} إعلان وظيفة | {library.library}</title>
  <meta name="description" content="جدول الإعلانات التي بُنيت عليها الخطة: المجموعة والمسمى والشركة والموقع والتاريخ وسنوات الخبرة والمهارات المذكورة." />
</svelte:head>

<section class="press-sheet">
  <div class="container">
    <h1 class="press-sheet__title">بيانات الخطة</h1>
    <p class="press-sheet__lead">
      كل ما بُنيت عليه <a href={withBasePath('/path/career')}>الخطة</a>، مفتوحًا
      للمراجعة. {data.kept} إعلانًا من {data.uniqueUrls} رابطًا فريدًا جُلب يوم
      {data.generated}، منها {data.rawFetched} سجلًا خامًا قبل إزالة التكرار
      وفلترة الموقع والمسمى. لكل إعلان رابطه وتاريخ قراءته.
    </p>
  </div>
</section>

<div class="container page">
  <h2>الطريقة</h2>
  <ol class="method">
    <li>الجمع من صفحات بحث talent.com لثلاث دول (eg وae وsa)، بكلمات: backend developer، full stack developer، software engineer، node.js developer. ومن RemoteOK وRemotive وWorking Nomads للمجموعة عن بُعد.</li>
    <li>لكل إعلان: قراءة بيانات JobPosting المنشورة في صفحته (العنوان، الشركة، الموقع، تاريخ النشر، النص الكامل).</li>
    <li>فلترة الموقع: الإعلان يُنسب إلى مصر أو الإمارات أو السعودية من مدينة/دولة الإعلان نفسه، لا من صفحة البحث.</li>
    <li>فلترة المسمى: خلفية أو full-stack أو مهندس/مطوّر برمجيات عام. الأدوار الأمامية والجوال والبيانات خارج العينة.</li>
    <li>استخراج المهارات بكلمات مفتاحية على نص الإعلان، وتصنيف كل ذكر: «مطلوب» إن ورد في سطر لا يحتوي (nice to have / plus / preferred / bonus / advantage)، و«ميزة» إن ورد فيه.</li>
    <li>سنوات الخبرة: أقل رقم مذكور قبل كلمة years في الإعلان.</li>
  </ol>

  <h2>التكرارات لكل مجموعة</h2>
  {#each poolOrder as id}
    {@const p = data.pools.find((x) => x.id === id)}
    <section class="pool">
      <h3>{labels[id]} — {p.n} إعلانًا</h3>
      <p class="pool__meta">
        سنوات الخبرة: {Object.entries(p.years).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}: ${v}`).join(' · ')}
        — الشهادة مطلوبة في {p.degree.required} ({p.degree.cs_field} منها تحدد مجالًا)
        — المستوى: {Object.entries(p.seniority).map(([k, v]) => `${k}: ${v}`).join(' · ')}
        {#if p.saudiNational} — يشترط الجنسية السعودية: {p.saudiNational}{/if}
      </p>
      {#each groups as [g, title]}
        {@const rows = byGroup(p, g)}
        {#if rows.length}
          <p class="pool__group">{title}:</p>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>المهارة</th><th>مطلوب</th><th>ميزة</th><th>النسبة</th></tr></thead>
              <tbody>
                {#each rows as s}
                  <tr>
                    <td>{s.name}</td>
                    <td class="num">{s.required}</td>
                    <td class="num">{s.plus}</td>
                    <td class="num">{pct(s.total, p.n)}%</td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      {/each}
    </section>
  {/each}

  <h2>الإعلانات</h2>
  <div class="table-scroll">
    <table class="data-table wide">
      <thead>
        <tr><th>المجموعة</th><th>المسمى</th><th>الشركة</th><th>الموقع</th><th>نُشر</th><th>سنوات</th><th>المستوى</th><th>مهارات مذكورة</th></tr>
      </thead>
      <tbody>
        {#each postings as p}
          <tr>
            <td>{labels[p.pool]}</td>
            <td><a href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a></td>
            <td>{p.company}</td>
            <td class="loc">{p.location}</td>
            <td class="num">{p.date || '—'}</td>
            <td class="num">{p.years ?? '—'}</td>
            <td>{p.seniority}</td>
            <td class="loc">{p.skills.join(' · ')}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <h2>حدود هذه البيانات</h2>
  <ul class="limits">
    <li>{data.kept} إعلانًا عينة صغيرة. الفروق الصغيرة بين المجموعات ليست نتائج.</li>
    <li>المجموعة عن بُعد {data.pools.find((p) => p.id === 'remote').n} إعلانًا فقط مفتوحًا لمصر؛ ومعظم الأدوار الهندسية عن بُعد في المصادر المحصورت بأمريكا وكندا، فاستُخرجت من العينة.</li>
    <li>talent.com مجمّع: بعض الإعلانات قد تكون منشورة على أكثر من مصدر، وأُزيل تكرار الروابط لا تكرار الشركات.</li>
    <li>الاستخراج بكلمات مفتاحية: «testing» تُحسب حيث وردت، وقد ترفع النسبة. و«Go» تُطابق كلمة go العامة في بعض النصوص.</li>
    <li>تاريخ النشر كما ذكره المصدر؛ بعض الإعلانات قديمة وما زالت معروضة.</li>
  </ul>
</div>

<style>
  .table-scroll { overflow-x: auto; margin-block: var(--space-3); }
  .data-table { width: 100%; border-collapse: collapse; font-size: var(--text-xs); }
  .data-table th, .data-table td { padding: var(--space-1) var(--space-2); border-bottom: 1px solid var(--line); text-align: start; vertical-align: top; }
  .data-table th { color: var(--ink-3); font-weight: 600; }
  .data-table .num { font-family: var(--font-mono); font-variant-numeric: tabular-nums; direction: ltr; text-align: end; }
  .data-table.wide td { min-width: 6rem; }
  .data-table .loc { min-width: 10rem; }
  .method, .limits { max-width: 68ch; color: var(--ink-2); line-height: 1.8; }
  .pool { margin-block: var(--space-5); }
  .pool__meta { color: var(--ink-3); font-size: var(--text-xs); max-width: 68ch; }
  .pool__group { margin: var(--space-3) 0 0; font-size: var(--text-xs); color: var(--ink-3); }
</style>
