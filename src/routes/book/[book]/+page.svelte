<script>
  import {
    books,
    bookPath,
    sectionPath,
    readsOnOwnSite
  } from '$lib/content.js';
  import { countedNoun, formatCount, pageForms } from '$lib/arabic-count.js';
  import { readPosition } from '$lib/reading.js';
  import VideoPlayer from '$lib/VideoPlayer.svelte';

  let { data } = $props();
  const { book } = $derived(data);
  const firstSection = $derived(book.chapters?.[0]?.sections?.[0]);
  const stage = $derived(
    (data.stages || []).find((item) => item.id === book.stage) || null
  );
  const prerequisites = $derived(
    (book.prerequisites || [])
      .map((id) => books.find((item) => item.id === id))
      .filter(Boolean)
  );
  const replacement = $derived(
    book.replacement
      ? books.find((item) => item.id === book.replacement) || null
      : null
  );
  const sectionCount = $derived(
    (book.chapters || []).reduce(
      (sum, chapter) => sum + chapter.sections.length,
      0
    )
  );
  const related = $derived(
    books
      .filter(
        (item) =>
          item.stage === book.stage && item.id !== book.id && item.status === 'translated'
      )
      .slice(0, 5)
  );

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

  let lastRead = $state(null);
  $effect(() => {
    const position = readPosition();
    lastRead = position && position.book === book.id ? position : null;
  });

  const statusLabel = (value) =>
    ({
      translated: 'مترجم بالكامل',
      'in-progress': 'قيد الإنجاز',
      planned: 'قيد الترجمة',
      blocked: 'غير قابل للترجمة',
      reference: 'مرجع للقراءة',
    })[value] || value;
</script>

<!--
  The credit every page of a book carries. One card, three cases, and the case is
  read from the manifest rather than from a list of books: a source that states
  no licence says so instead of printing one; a source that keeps its rights and
  grants the translation on a condition prints the links that condition needs; a
  source with a named licence prints it. The no-sections branch renders the same
  card, because a book published on its own site is still translated from
  somewhere and its landing page is where a reader arrives.
-->
{#snippet creditCard()}
  <section class="aside-card" data-book-credit>
    <h2>الإسناد</h2>
    <ul>
      <li>{book.author}</li>
      {#if book.licenseState === 'none'}
        <li>المصدر لا يذكر ترخيصًا.</li>
      {:else if book.license}
        <li>{book.license}</li>
      {/if}
      <li>ترجمة عربية غير رسمية وغير تجارية.</li>
      {#each book.creditLinks || [] as link}
        <li><a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a></li>
      {/each}
    </ul>
  </section>
{/snippet}

<svelte:head>
  <title>{book.title} | {book.titleEn}</title>
  <meta name="description" content={book.description} />
</svelte:head>

<section class="book-head">
  <div class="container book-head__layout">
    <div
      class="book-cover"
      style={`--book-cloth:${cloth[book.stage] || '#3a3f46'}`}
      aria-hidden="true"
    >
      <span class="book-cover__title">{book.title}</span>
      {#if book.pages}
        <span class="book-cover__pages"
          >{formatCount(book.pages)} {countedNoun(book.pages, pageForms)}</span
        >
      {/if}
    </div>

    <div>
      <p class="book-head__meta">
        {book.titleEn}{book.author ? ` · ${book.author}` : ''}
      </p>
      <h1 class="book-head__title">{book.title}</h1>
      <p class="book-head__lead">{book.description}</p>

      <div class="book-facts">
        <div>
          <span class="book-fact__label">الحالة</span>
          <span class="book-fact__value">{book.statusText || statusLabel(book.status)}</span>
        </div>
        {#if book.pages}
          <div>
            <span class="book-fact__label">الصفحات</span>
            <span class="book-fact__value">{book.pages}</span>
          </div>
        {/if}
        {#if sectionCount}
          <div>
            <span class="book-fact__label">الأقسام</span>
            <span class="book-fact__value">{sectionCount}</span>
          </div>
        {/if}
        {#if stage}
          <div>
            <span class="book-fact__label">من خارطة التعلّم</span>
            <span class="book-fact__value">{stage.title}</span>
          </div>
        {/if}
        {#if book.license}
          <div>
            <span class="book-fact__label">الترخيص</span>
            <span class="book-fact__value">
              {#if book.licenseUrl}
                <a href={book.licenseUrl} target="_blank" rel="noopener noreferrer">{book.license}</a>
              {:else}
                {book.license}
              {/if}
            </span>
          </div>
        {/if}
        {#if book.languages?.length}
          <div>
            <span class="book-fact__label">لغات الشيفرة</span>
            <span class="book-fact__value">{book.languages.join(' + ')}</span>
          </div>
        {/if}
      </div>

      {#if prerequisites.length}
        <p class="book-head__author">
          يُقرأ بعد: {prerequisites.map((item) => item.title).join('، ')}
        </p>
      {/if}

      <div class="book-actions">
        {#if firstSection && (book.status === 'translated' || book.status === 'in-progress')}
          {#if lastRead?.path}
            <a class="button" href={lastRead.path}>
              تابع من حيث توقّفت — <bdi>{lastRead.title}</bdi>
            </a>
            <a
              class="button button--quiet"
              href={sectionPath(
                book.id,
                book.chapters[0].key,
                firstSection.slug
              )}
            >
              ابدأ من الأول
            </a>
          {:else}
            <a
              class="button"
              href={sectionPath(
                book.id,
                book.chapters[0].key,
                firstSection.slug
              )}
            >
              ابدأ القراءة
            </a>
          {/if}
        {/if}
        {#if book.siteUrl}
          <a
            class="button {readsOnOwnSite(book) ? '' : 'button--quiet'}"
            href={book.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            الموقع المستقل
          </a>
        {/if}
        {#if book.sourceUrl}
          <a
            class="button button--quiet"
            href={book.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            المصدر الأصلي
          </a>
        {/if}
      </div>

      {#if book.video}
        <VideoPlayer video={book.video} title={book.title} />
      {/if}

      {#if readsOnOwnSite(book)}
        <p class="sheet-note">
          هذا الكتاب منشور على موقعه المستقل: دروسه كاملة هناك، ولا تُقرأ صفحاته
          داخل المكتبة. زر «الموقع المستقل» يفتحه.
        </p>
      {/if}
      {#if book.note}
        <p class="sheet-note">{book.note}</p>
      {/if}

      {#if replacement}
        <p class="sheet-note">
          البديل المتاح للترجمة:
          <a href={bookPath(replacement.id)}>{replacement.title}</a>
        </p>
      {/if}

      {@render creditCard()}
    </div>
  </div>
</section>

{#if book.chapters}
  <div class="container book-body">
    <div>
      <ul class="toc-list">
        {#each book.chapters as chapter}
          <li class="toc-chapter">
            <div class="toc-chapter__head">
              <h2 class="toc-chapter__title">{chapter.title}</h2>
              <span class="toc-chapter__count"
                >{String(chapter.sections.length).padStart(2, '0')}</span
              >
            </div>
            <ul class="toc-sections">
              {#each chapter.sections as section, index}
                <li>
                  <a href={sectionPath(book.id, chapter.key, section.slug)}>
                    <span class="toc-sections__num"
                      >{String(index + 1).padStart(2, '0')}</span
                    >
                    <span><bdi>{section.title}</bdi></span>
                  </a>
                </li>
              {/each}
            </ul>
          </li>
        {/each}
      </ul>
    </div>

    <aside class="book-aside">
      {#if related.length}
        <section class="aside-card">
          <h2>من المرحلة نفسها</h2>
          <ul>
            {#each related as item}
              <li><a href={bookPath(item.id)}>{item.title}</a></li>
            {/each}
          </ul>
        </section>
      {/if}
      {#if prerequisites.length || replacement}
        <section class="aside-card">
          <h2>المسار</h2>
          <ul>
            {#each prerequisites as item}
              <li>
                قبله: <a href={bookPath(item.id)}>{item.title}</a>
              </li>
            {/each}
            {#if replacement}
              <li>
                بديل: <a href={bookPath(replacement.id)}>{replacement.title}</a>
              </li>
            {/if}
          </ul>
        </section>
      {/if}
      {@render creditCard()}
    </aside>
  </div>
{/if}
