<script>
  import {
    books,
    bookPath,
    library,
    readHref,
    readsOnOwnSite,
    sectionPath
  } from '$lib/content.js';
  import { withBasePath } from '$lib/html.js';
  import { countedNoun, formatCount, pageForms } from '$lib/arabic-count.js';
  import { studyPath, totalListings } from '$lib/study-path.js';
  import videoMap from '$lib/video-map.json';

  const bookById = new Map(books.map((book) => [book.id, book]));
  const videos = videoMap.videos || {};

  const chapterForms = {
    zero: 'فصل',
    one: 'فصل واحد',
    two: 'فصلان',
    few: 'فصول',
    many: 'فصلاً',
    hundred: 'فصل'
  };

  const videoForms = {
    zero: 'فيديو',
    one: 'فيديو',
    two: 'فيديوان',
    few: 'فيديوهات',
    many: 'فيديو',
    hundred: 'فيديو'
  };

  const stepForms = {
    zero: 'خطوة',
    one: 'خطوة واحدة',
    two: 'خطوتان',
    few: 'خطوات',
    many: 'خطوة',
    hundred: 'خطوة'
  };

  const bookForms = {
    zero: 'كتاب',
    one: 'كتاب واحد',
    two: 'كتابان',
    few: 'كتب',
    many: 'كتابًا',
    hundred: 'كتاب'
  };

  /**
   * A count with its noun. Arabic carries the number inside the noun for one and
   * two, so a numeral in front of them reads wrong twice over: "2 كتابان".
   */
  const counted = (count, forms) => {
    const n = Math.abs(Math.trunc(Number(count) || 0));
    const noun = countedNoun(n, forms);
    return n === 1 || n === 2 ? noun : `${formatCount(n)} ${noun}`;
  };

  const ARABIC = /[\u0600-\u06FF]/;

  /**
   * A chapter's title for this page. Some books carry their chapters in English
   * only (hello-algo is one), so the first page's own heading is used there:
   * it is the same chapter, titled in both languages by the reader itself.
   */
  const unitTitle = (chapter, first) => {
    const raw = ARABIC.test(chapter.title) ? chapter.title : first.title;
    return raw.replace(/^\s*\d+\.\s*/, '');
  };

  const videoCountInChapter = (bookId, chapterKey) => {
    const prefix = `/book/${bookId}/${chapterKey}/`;
    let count = 0;
    for (const key of Object.keys(videos)) if (key.startsWith(prefix)) count += 1;
    return count;
  };

  const hasVideo = (bookId, chapterKey, slug) =>
    Boolean(videos[`/book/${bookId}/${chapterKey}/${slug}/`]);

  /**
   * A step's reading units in order: whole chapters, or single sections when a
   * chapter is a whole course and only part of it belongs in this stage. Titles
   * come from the manifest, so a renamed chapter renames itself here.
   */
  const units = (step) => {
    const book = bookById.get(step.book);
    if (!book) return [];
    const chapters = book.chapters || [];
    const out = [];

    for (const key of step.chapters || []) {
      const chapter = chapters.find((item) => item.key === key);
      const first = chapter?.sections?.[0];
      if (!first) continue;
      out.push({
        title: unitTitle(chapter, first),
        href: sectionPath(book.id, key, first.slug),
        videos: videoCountInChapter(book.id, key),
        sections: chapter.sections.length
      });
    }

    for (const ref of step.pick || []) {
      const [key, slug] = ref.split('/');
      const chapter = chapters.find((item) => item.key === key);
      const section = chapter?.sections?.find((item) => item.slug === slug);
      if (!section) continue;
      out.push({
        title: section.title.replace(/^\s*\d+\.\s*/, ''),
        href: sectionPath(book.id, key, slug),
        videos: hasVideo(book.id, key, slug) ? 1 : 0,
        sections: 1
      });
    }

    return out;
  };

  const stageStats = (stage) => {
    const ids = new Set(stage.steps.map((step) => step.book));
    const chapters = stage.steps.reduce((sum, step) => sum + units(step).length, 0);
    const pages = [...ids].reduce(
      (sum, id) => sum + (bookById.get(id)?.pages || 0),
      0
    );
    return { books: ids.size, chapters, pages };
  };

  const ownSiteStep = (step) => {
    const book = bookById.get(step.book);
    return book ? readsOnOwnSite(book) : false;
  };
</script>

<svelte:head>
  <title>{studyPath.title} | {library.library}</title>
  <meta name="description" content={studyPath.lead} />
</svelte:head>

<section class="press-sheet">
  <div class="container">
    <h1 class="press-sheet__title">{studyPath.title}</h1>
    <p class="press-sheet__lead">{studyPath.lead}</p>
    <p class="provenance">{studyPath.provenance}</p>
  </div>
</section>

<div class="container path">
  <div class="rules">
    {#each studyPath.rules as rule, index}
      <div class="rule">
        <span class="rule__n">{String(index + 1).padStart(2, '0')}</span>
        <h2 class="rule__title">{rule.title}</h2>
        <p class="rule__body">{rule.body}</p>
      </div>
    {/each}
  </div>

  <nav class="toc" aria-label="مراحل المسار">
    <ol>
      {#each studyPath.stages as stage, index}
        <li>
          <a href={`#${stage.id}`}
            ><span class="toc__n">{String(index + 1).padStart(2, '0')}</span
            ><span class="toc__title">{stage.title}</span></a
          >
        </li>
      {/each}
    </ol>
  </nav>

  {#each studyPath.stages as stage, index}
    {@const stats = stageStats(stage)}
    <section class="stage" id={stage.id}>
      <span class="stage__num">{String(index + 1).padStart(2, '0')}</span>
      <div>
        <h2 class="stage__title">{stage.title}</h2>
        <p class="stage__description">{stage.why}</p>

        <p class="stage__meta">
          <span>{counted(stats.books, bookForms)}</span>
          <span>{counted(stats.chapters, chapterForms)}</span>
          <span>{counted(stats.pages, pageForms)}</span>
          <span>{counted(stage.steps.length, stepForms)}</span>
        </p>

        {#if stage.demand}
          <p class="demand">
            <span class="demand__label">{stage.demand.label}</span>
            <span class="demand__count"
              >{formatCount(stage.demand.required)} من {formatCount(totalListings)}
              إعلانًا حيًّا</span
            >
            {#if stage.demand.extras?.length}
              <span class="demand__extras"
                >{stage.demand.extras
                  .map((item) => `${item.label} ${formatCount(item.required)}`)
                  .join(' · ')}</span
              >
            {/if}
          </p>
        {/if}

        <ol class="steps">
          {#each stage.steps as step}
            {@const book = bookById.get(step.book)}
            {@const list = units(step)}
            {#if book}
              <li class="step">
                <div class="step__head">
                  <a class="step__book" href={bookPath(book.id)}>{book.title}</a>
                  <span class="step__en">{book.titleEn}</span>
                  {#if list.length}
                    <span class="step__meta"
                      >{counted(list.length, chapterForms)}</span
                    >
                  {:else}
                    <span class="step__meta">الكتاب كاملًا على موقعه</span>
                  {/if}
                </div>
                <p class="step__do">{step.do}</p>
                {#if list.length}
                  <ol class="units">
                    {#each list as unit, unitIndex}
                      <li>
                        <a href={unit.href}>
                          <span class="unit__n">{String(unitIndex + 1).padStart(2, '0')}</span>
                          <span class="unit__title">{unit.title}</span>
                          {#if unit.videos}
                            <span class="unit__video"
                              >{counted(unit.videos, videoForms)}</span
                            >
                          {/if}
                        </a>
                      </li>
                    {/each}
                  </ol>
                {/if}
                {#if ownSiteStep(step)}
                  <p class="step__own">
                    <a class="button button--quiet" href={readHref(book)} target="_blank" rel="noopener noreferrer">افتح الكتاب على موقعه</a>
                  </p>
                {/if}
              </li>
            {/if}
          {/each}
        </ol>

        <div class="outcomes">
          <div class="outcome">
            <h3>ما تعمله بنفسك</h3>
            <ul>
              {#each stage.work as item}
                <li>{item}</li>
              {/each}
            </ul>
          </div>
          <div class="outcome outcome--done">
            <h3>تخلص المرحلة لما</h3>
            <ul>
              {#each stage.done as item}
                <li>{item}</li>
              {/each}
            </ul>
          </div>
        </div>

        {#each stage.gaps as gap}
          <p class="gap"><span class="gap__label">ما ليس في المكتبة</span>{gap}</p>
        {/each}
      </div>
    </section>
  {/each}

  <section class="missing" id="missing">
    <h2 class="missing__title">ما تطلبه الإعلانات وليس في المكتبة</h2>
    <p class="missing__lead">
      هذه متطلبات مذكورة صراحةً في الإعلانات الـ{formatCount(totalListings)}، ولكل
      واحد منها صفحة ناقصة هنا. لا يُغطّى أحدها بكتاب قريب منه في المسار: يُذكر
      باسمه حتى تعرف أن عليك تحصيله من مكان آخر.
    </p>
    <div class="table-scroll">
      <table class="missing-table">
        <thead>
          <tr>
            <th>المتطلب</th>
            <th>الإعلانات</th>
            <th>الحالة في المكتبة</th>
          </tr>
        </thead>
        <tbody>
          {#each studyPath.missing as row}
            <tr>
              <td>{row.label}</td>
              <td class="num">{formatCount(row.required)}</td>
              <td>{row.note}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
    <p class="missing__foot">
      72 من 84 إعلانًا يطلب شيئًا واحدًا على الأقل ماله صفحة في المكتبة. لذلك
      المرحلة التي تحمل متطلبًا ناقصًا تقول ذلك في مكانها، لا في حاشية هنا.
    </p>
  </section>

  <p class="colophon">
    <a href={withBasePath('/path')}>خارطة التعلّم</a> ترتّب الكتب على مراحل
    المكتبة، و<a href={withBasePath('/path/career')}>خطة العمل</a> تقرأ سوق العمل
    بعيّنة أوسع. هذه الصفحة هي الترتيب الذي يُدرس: ما يُقرأ، وما يُعمل، وما يقيس
    المرحلة.
  </p>
</div>

<style>
  .provenance {
    max-width: 68ch;
    margin: var(--space-4) 0 0;
    padding-top: var(--space-3);
    border-top: 1px solid var(--line);
    color: var(--ink-3);
    font-size: var(--text-xs);
    line-height: 1.8;
  }

  .rules {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr));
    gap: var(--space-4);
    padding-bottom: var(--space-6);
    border-bottom: 1px solid var(--line);
  }

  .rule {
    display: grid;
    grid-template-columns: 2rem minmax(0, 1fr);
    gap: var(--space-2) var(--space-3);
    align-content: start;
  }

  .rule__n {
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: var(--text-2xs);
    line-height: 1.9;
    direction: ltr;
  }

  .rule__title {
    margin: 0;
    font-size: var(--text-m);
    font-weight: 700;
  }

  .rule__body {
    grid-column: 2;
    margin: 0;
    color: var(--ink-2);
    font-size: var(--text-s);
    line-height: 1.75;
  }

  .toc {
    margin-top: var(--space-6);
  }

  .toc ol {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));
    gap: 0 var(--space-5);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .toc a {
    display: flex;
    gap: var(--space-3);
    padding: var(--space-2) 0;
    border-bottom: 1px solid var(--line);
    color: var(--ink);
    font-size: var(--text-s);
    text-decoration: none;
  }

  .toc a:hover {
    color: var(--accent);
  }

  .toc__n {
    color: var(--ink-3);
    font-family: var(--font-mono);
    font-size: var(--text-2xs);
    line-height: 1.9;
    direction: ltr;
  }

  .stage {
    scroll-margin-top: var(--space-8);
  }

  .stage__meta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1) var(--space-3);
    margin: 0 0 var(--space-4);
    color: var(--ink-3);
    font-size: var(--text-3xs);
    font-variant-numeric: tabular-nums;
  }

  .stage__meta > span + span::before {
    content: '·';
    margin-inline-end: var(--space-3);
    color: var(--line-strong);
  }

  .demand {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--space-1) var(--space-3);
    margin: 0 0 var(--space-5);
    padding: var(--space-3) var(--space-4);
    border: 1px solid var(--line);
    border-radius: var(--radius-m);
    background: var(--paper-sunk);
    font-size: var(--text-xs);
    line-height: 1.7;
  }

  .demand__label {
    font-weight: 700;
    color: var(--ink);
  }

  .demand__count {
    color: var(--ink);
    font-variant-numeric: tabular-nums;
  }

  .demand__extras {
    color: var(--ink-3);
    font-variant-numeric: tabular-nums;
  }

  .steps {
    display: grid;
    gap: var(--space-3);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .step {
    padding: var(--space-4) var(--space-5);
    border: 1px solid var(--line);
    border-radius: var(--radius-m);
    background: var(--surface);
  }

  .step__head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--space-1) var(--space-3);
  }

  .step__book {
    color: var(--ink);
    font-size: var(--text-m);
    font-weight: 700;
    line-height: 1.4;
    text-decoration: none;
  }

  .step__book:hover {
    color: var(--accent);
    text-decoration: underline;
  }

  .step__en {
    color: var(--ink-3);
    font-family: var(--font-mono);
    font-size: var(--text-3xs);
    unicode-bidi: isolate;
  }

  .step__meta {
    color: var(--ink-3);
    font-size: var(--text-3xs);
    font-variant-numeric: tabular-nums;
  }

  .step__do {
    max-width: 68ch;
    margin: var(--space-2) 0 0;
    color: var(--ink-2);
    font-size: var(--text-s);
    line-height: 1.75;
  }

  .units {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(21rem, 100%), 1fr));
    gap: 0 var(--space-5);
    margin: var(--space-3) 0 0;
    padding: 0;
    list-style: none;
  }

  .units a {
    display: flex;
    gap: var(--space-3);
    align-items: baseline;
    padding: var(--space-2) 0;
    border-bottom: 1px solid var(--line);
    color: var(--ink-2);
    font-size: var(--text-s);
    line-height: 1.5;
    text-decoration: none;
  }

  .units a:hover {
    color: var(--accent);
    text-decoration: underline;
  }

  .unit__n {
    color: var(--ink-3);
    font-family: var(--font-mono);
    font-size: var(--text-3xs);
    direction: ltr;
  }

  .unit__title {
    flex: 1;
  }

  .unit__video {
    color: var(--ink-3);
    font-size: var(--text-3xs);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .step__own {
    margin: var(--space-3) 0 0;
  }

  .step__own .button {
    min-height: 2.25rem;
    padding: var(--space-1) var(--space-4);
    font-size: var(--text-xs);
  }

  .outcomes {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(19rem, 100%), 1fr));
    gap: var(--space-4);
    margin-top: var(--space-4);
  }

  .outcome {
    padding: var(--space-4) var(--space-5);
    border: 1px solid var(--line);
    border-radius: var(--radius-m);
    background: var(--paper-sunk);
  }

  .outcome--done {
    background: var(--surface);
  }

  .outcome h3 {
    margin: 0 0 var(--space-2);
    color: var(--ink-3);
    font-family: var(--font-ui);
    font-size: var(--text-2xs);
    font-weight: 600;
  }

  .outcome ul {
    margin: 0;
    padding-inline-start: var(--space-4);
    color: var(--ink-2);
    font-size: var(--text-s);
    line-height: 1.75;
  }

  .outcome li + li {
    margin-top: var(--space-2);
  }

  .gap {
    max-width: 68ch;
    margin: var(--space-4) 0 0;
    padding-inline-start: var(--space-3);
    border-inline-start: 2px solid var(--line-strong);
    color: var(--ink-2);
    font-size: var(--text-s);
    line-height: 1.75;
  }

  .gap__label {
    display: block;
    margin-bottom: var(--space-1);
    color: var(--ink-3);
    font-size: var(--text-3xs);
    font-weight: 600;
  }

  .missing {
    margin-top: var(--space-9);
    padding-top: var(--space-6);
    border-top: 1px solid var(--line-strong);
  }

  .missing__title {
    margin: 0 0 var(--space-3);
    font-size: var(--text-2xl);
  }

  .missing__lead {
    max-width: 68ch;
    margin: 0 0 var(--space-4);
    color: var(--ink-2);
    font-size: var(--text-s);
    line-height: 1.8;
  }

  .table-scroll {
    overflow-x: auto;
  }

  .missing-table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--text-s);
  }

  .missing-table th,
  .missing-table td {
    padding: var(--space-2) var(--space-3);
    border-bottom: 1px solid var(--line);
    text-align: start;
  }

  .missing-table th {
    color: var(--ink-3);
    font-size: var(--text-xs);
    font-weight: 600;
  }

  .missing-table .num {
    color: var(--ink);
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    direction: ltr;
    text-align: end;
  }

  .missing__foot {
    max-width: 68ch;
    margin: var(--space-4) 0 0;
    color: var(--ink-2);
    font-size: var(--text-s);
    line-height: 1.8;
  }

  .colophon {
    max-width: 68ch;
    margin: var(--space-8) 0 0;
    color: var(--ink-3);
    font-size: var(--text-xs);
    line-height: 1.9;
  }

  @media (max-width: 48rem) {
    .stage {
      grid-template-columns: minmax(0, 1fr);
      gap: var(--space-2);
    }

    .units {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
