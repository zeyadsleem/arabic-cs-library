<script>
  import { books, bookPath, library } from '$lib/content.js';
  import { withBasePath } from '$lib/html.js';
  import { readPosition } from '$lib/reading.js';
  import { statusLabel, statusClass } from '$lib/status.js';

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

</script>

<svelte:head>
  <title>{library.libraryEn || library.library} — Arabic Library for Computer Science</title>
</svelte:head>

<section class="intro">
  <div class="container">
    <h1 class="intro__title" dir="ltr">{library.libraryEn || library.library}</h1>
    <p class="intro__title-ar">{library.library}</p>
    <p class="intro__lead" dir="ltr">
      {library.subtitleEn || library.subtitle}. Every book is translated in full from
      its open source and published here to read in the browser, with no account and
      no ads.
    </p>
    <p class="intro__lead intro__lead--ar">
      {library.subtitle}: كل كتاب يُترجم كاملاً من مصدره المفتوح ويُنشر هنا للقراءة من المتصفّح مباشرة، بلا حساب ولا إعلانات.
    </p>
    <div class="intro__stats">
      <span class="stat"
        ><b>{translated.length}</b><span>books complete (كتاباً مكتملاً)</span></span
      >
      {#if inProgress.length}
        <span class="stat"
          ><b>{inProgress.length}</b><span>books in progress (كتاباً قيد الإنجاز)</span></span
        >
      {/if}
      <span class="stat"
        ><b>{totalPages.toLocaleString('en-US')}</b
        ><span>pages translated (صفحة مترجمة)</span></span
      >
      <span class="stat"
        ><b>{library.sections.length}</b><span>sections to read (قسماً للقراءة)</span></span
      >
      <span class="stat"
        ><b>{queued.length}</b><span>sources queued (مصدراً في الطابور)</span></span
      >
    </div>

    {#if lastRead?.path}
      <div class="continue-card">
        <p>
          <span class="continue-card__label">Continue reading (تابع القراءة)</span>
          {lastRead.title}
        </p>
        <a class="button" href={withBasePath(lastRead.path)}>Open position (افتح الموضع)</a>
      </div>
    {/if}
  </div>
</section>

<div class="container catalogue">
  <div class="catalogue__bar">
    <button
      class="chip"
      class:chip--on={filter === 'all'}
      onclick={() => (filter = 'all')}>All ({books.length})</button
    >
    <button
      class="chip"
      class:chip--on={filter === 'done'}
      onclick={() => (filter = 'done')}
      >Available to read ({openForReading.length})</button
    >
    <button
      class="chip"
      class:chip--on={filter === 'queued'}
      onclick={() => (filter = 'queued')}
      >In translation ({queued.length})</button
    >
    <select class="catalogue__sort" bind:value={sort} aria-label="Sort (الترتيب)">
      <option value="stage">Learning path order (ترتيب خارطة التعلّم)</option>
      <option value="pages">Most pages (الأكثر صفحات)</option>
      <option value="title">Alphabetical (أبجدياً)</option>
    </select>
    <button
      class="chip"
      onclick={() => (view = view === 'grid' ? 'list' : 'grid')}
      aria-label="Switch view (تبديل طريقة العرض)"
      >{view === 'grid' ? 'List view (عرض قائمة)' : 'Grid view (عرض شبكة)'}</button
    >
    <span class="catalogue__count" dir="ltr">{visible.length} books (كتاباً)</span>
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
              {#if book.pages}<span>{book.pages} pages (صفحة)</span>{/if}
              <span class="badge {statusClass(book)}">{statusLabel(book)}</span>
              <span class="book-card__cta">
                {readable(book) ? 'Read ←' : 'Details ←'}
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
              >{book.pages ? `${book.pages} pages` : '—'}</span
            >
            <span class="badge {statusClass(book)}">{statusLabel(book)}</span>
          </a>
        </li>
      {/each}
    </ul>
  {/if}
</div>
