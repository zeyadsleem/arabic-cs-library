<script>
  let { data } = $props();
  const { book, glossary } = data;
</script>

<svelte:head>
  <title>معجم {book.title}</title>
</svelte:head>

<article class="glossary">
  <h1>Glossary / معجم</h1>
  <table>
    <thead>
      <tr><th>English</th><th>العربيّة</th><th>first appears</th></tr>
    </thead>
    <tbody>
      {#each glossary.terms as term}
        <tr>
          <td dir="ltr" class="en">{term.en}</td>
          <td dir="rtl" class="ar">{term.ar}</td>
          <td class="where">
            {#if term.firstPage}
              <a href="/book/{book.id}/{term.firstPage.split('--')[0]}/{term.firstPage.split('--')[1] || 'index'}">{term.firstSection || term.firstPage}</a>
            {:else}
              {term.firstSection || ''}
            {/if}
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</article>

<style>
  .glossary table { width: 100%; border-collapse: collapse; }
  .glossary th, .glossary td { padding: 0.35rem 0.6rem; border-bottom: 1px solid rgba(0,0,0,0.1); vertical-align: top; }
  .glossary th { text-align: start; font-weight: 600; }
  .glossary .en { font-family: var(--font-latin, inherit); }
  .glossary .ar { font-family: var(--font-arabic, inherit); text-align: right; }
  .glossary .where { white-space: nowrap; opacity: 0.75; }
</style>
