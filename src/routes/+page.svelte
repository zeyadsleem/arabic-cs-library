<script>
  import { books, bookPath, library } from '$lib/content.js';
  import { withBasePath } from '$lib/html.js';
  import { readPosition } from '$lib/reading.js';
  import { scrollEdges } from '$lib/scroll-edges.js';
  import { countedNoun } from '$lib/arabic-count.js';

  const cloth = {
    foundations: '#31405a',
    tools: '#3c4148',
    math: '#42553f',
    datastructures: '#5b4130',
    systems: '#1f4049',
    go: '#1d4f57',
    javascript: '#4b4526',
    web: '#3d3352',
    networks: '#24405a',
    databases: '#4c3a2b',
    languages: '#5a3039',
    architecture: '#333a4c',
    security: '#4d2724',
  };

  const stageOrder = new Map(
    library.path.stages.map((stage, index) => [stage.id, index])
  );

  const readable = (book) =>
    book.status === 'translated' || book.status === 'in-progress';
  const translated = books.filter((book) => book.status === 'translated');
  const inProgress = books.filter((book) => book.status === 'in-progress');
  const openForReading = books.filter(readable);
  const queued = books.filter((book) => !readable(book));
  const totalPages = translated.reduce(
    (sum, book) => sum + (book.pages || 0),
    0
  );

  let filter = $state('all');
  let sort = $state('stage');
  let view = $state('grid');
  let lastRead = $state(null);

  $effect(() => {
    lastRead = readPosition();
  });

  const visible = $derived.by(() => {
    const list = filter === 'all' ? books : books.filter((book) => filter === 'done' ? readable(book) : !readable(book));
    return [...list].sort((a, b) => {
      if (sort === 'pages') return (b.pages || 0) - (a.pages || 0);
      if (sort === 'title') return a.title.localeCompare(b.title, 'ar');
      return (
        (stageOrder.get(a.stage) ?? 99) - (stageOrder.get(b.stage) ?? 99) ||
        (a.order ?? 99) - (b.order ?? 99)
      );
    });
  });

  const statusLabel = (book) =>
    book.statusText ||
    ({
      translated: 'مترجم',
      'in-progress': 'قيد الإنجاز',
      planned: 'قيد الترجمة',
      blocked: 'غير قابل للترجمة',
      reference: 'مرجع للقراءة',
    })[book.status] || book.status;

  const statusClass = (book) =>
    ({
      translated: 'badge--done',
      'in-progress': 'badge--progress',
      planned: 'badge--planned',
      blocked: 'badge--blocked',
      reference: 'badge--reference',
    })[book.status] || 'badge--planned';

  // The counts on this page change as the library grows, so the noun after each
  // number is chosen from the number itself. "كتاباً" is right for 60 and wrong
  // for 0, 1 and 2.
  const completeBooks = $derived(
    countedNoun(translated.length, {
      zero: 'كتاب مكتمل',
      one: 'كتاب واحد مكتمل',
      two: 'كتابان مكتملان',
      few: 'كتب مكتملة',
      many: 'كتاباً مكتملاً',
      hundred: 'كتاب مكتمل',
    })
  );
  const inProgressBooks = $derived(
    countedNoun(inProgress.length, {
      zero: 'كتاب قيد الإنجاز',
      one: 'كتاب واحد قيد الإنجاز',
      two: 'كتابان قيد الإنجاز',
      few: 'كتب قيد الإنجاز',
      many: 'كتاباً قيد الإنجاز',
      hundred: 'كتاب قيد الإنجاز',
    })
  );
  const pageLabel = (pages) =>
    countedNoun(pages, {
      zero: 'صفحة',
      one: 'صفحة واحدة',
      two: 'صفحتان',
      few: 'صفحات',
      many: 'صفحة',
      hundred: 'صفحة',
    });

  const pageCount = $derived(
    countedNoun(totalPages, {
      zero: 'صفحة مترجمة',
      one: 'صفحة مترجمة واحدة',
      two: 'صفحتان مترجمتان',
      few: 'صفحات مترجمة',
      many: 'صفحة مترجمة',
      hundred: 'صفحة مترجمة',
    })
  );
  const sectionCount = $derived(
    countedNoun(library.sections.length, {
      zero: 'قسم للقراءة',
      one: 'قسم واحد للقراءة',
      two: 'قسمان للقراءة',
      few: 'أقسام للقراءة',
      many: 'قسماً للقراءة',
      hundred: 'قسم للقراءة',
    })
  );
  const queuedSources = $derived(
    countedNoun(queued.length, {
      zero: 'مصدر في الطابور',
      one: 'مصدر واحد في الطابور',
      two: 'مصدران في الطابور',
      few: 'مصادر في الطابور',
      many: 'مصدراً في الطابور',
      hundred: 'مصدر في الطابور',
    })
  );
  const visibleBooks = $derived(
    countedNoun(visible.length, {
      zero: 'لا كتاب',
      one: 'كتاب واحد',
      two: 'كتابان',
      few: 'كتب',
      many: 'كتاباً',
      hundred: 'كتاب',
    })
  );
</script>

<svelte:head>
  <title>{library.library} — مكتبة عربية لعلوم الحاسوب</title>
</svelte:head>

<section class="intro">
  <div class="container">
    <h1 class="intro__title">{library.library}</h1>
    <p class="intro__lead">
      {library.subtitle}: كل كتاب يُترجم كاملاً من مصدره المفتوح ويُنشر هنا
      للقراءة من المتصفّح مباشرة، بلا حساب ولا إعلانات.
    </p>
    <div class="intro__stats">
      <span class="stat"
        ><b>{translated.length}</b><span>{completeBooks}</span></span
      >
      {#if inProgress.length}
        <span class="stat"
          ><b>{inProgress.length}</b><span>{inProgressBooks}</span></span
        >
      {/if}
      <span class="stat"
        ><b>{totalPages.toLocaleString('en-US')}</b
        ><span>{pageCount}</span></span
      >
      <span class="stat"
        ><b>{library.sections.length}</b><span>{sectionCount}</span></span
      >
      <span class="stat"
        ><b>{queued.length}</b><span>{queuedSources}</span></span
      >
    </div>

    {#if lastRead?.path}
      <div class="continue-card">
        <p>
          <span class="continue-card__label">تابع القراءة</span>
          {lastRead.title}
        </p>
        <a class="button" href={withBasePath(lastRead.path)}>افتح الموضع</a>
      </div>
    {/if}
  </div>
</section>

<div class="container catalogue">
  <div class="catalogue__bar" data-scroll-edge use:scrollEdges>
    <button
      class="chip"
      class:chip--on={filter === 'all'}
      onclick={() => (filter = 'all')}>الكل ({books.length})</button
    >
    <button
      class="chip"
      class:chip--on={filter === 'done'}
      onclick={() => (filter = 'done')}
      >متاح للقراءة ({openForReading.length})</button
    >
    <button
      class="chip"
      class:chip--on={filter === 'queued'}
      onclick={() => (filter = 'queued')}
      >قيد الترجمة ({queued.length})</button
    >
    <select class="catalogue__sort" bind:value={sort} aria-label="الترتيب">
      <option value="stage">ترتيب خارطة التعلّم</option>
      <option value="pages">الأكثر صفحات</option>
      <option value="title">أبجدياً</option>
    </select>
    <button
      class="chip"
      onclick={() => (view = view === 'grid' ? 'list' : 'grid')}
      aria-label="تبديل طريقة العرض"
      >{view === 'grid' ? 'عرض قائمة' : 'عرض شبكة'}</button
    >
    <span class="catalogue__count">{visible.length} {visibleBooks}</span>
  </div>

  {#if view === 'grid'}
    <ul class="book-grid">
      {#each visible as book}
        <li>
          <a
            class="book-card"
            style={`--book-cloth:${cloth[book.stage] || '#3a3f46'}`}
            href={bookPath(book.id)}
          >
            <span class="book-card__en">{book.titleEn}</span>
            <h2 class="book-card__title">{book.title}</h2>
            <p class="book-card__author">{book.author}</p>
            <p class="book-card__description">{book.description}</p>
            <span class="book-card__foot">
              {#if book.pages}<span>{book.pages} {pageLabel(book.pages)}</span>{/if}
              <span class="badge {statusClass(book)}">{statusLabel(book)}</span>
              <span class="book-card__cta">
                {readable(book) ? 'اقرأ ←' : 'التفاصيل ←'}
              </span>
            </span>
          </a>
        </li>
      {/each}
    </ul>
  {:else}
    <ul class="book-row-list">
      {#each visible as book}
        <li>
          <a
            class="book-list-row"
            style={`--book-cloth:${cloth[book.stage] || '#3a3f46'}`}
            href={bookPath(book.id)}
          >
            <span class="book-list-row__title">{book.title}</span>
            <span class="book-list-row__author">{book.author}</span>
            <span class="book-list-row__meta"
              >{book.pages ? `${book.pages} ${pageLabel(book.pages)}` : '—'}</span
            >
            <span class="badge {statusClass(book)}">{statusLabel(book)}</span>
          </a>
        </li>
      {/each}
    </ul>
  {/if}
</div>
