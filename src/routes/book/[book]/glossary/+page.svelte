<script>
  import { scrollEdges } from '$lib/scroll-edges.js';

  let { data } = $props();
  const { book, glossary } = data;
</script>

<svelte:head>
  <title>معجم {book.title}</title>
</svelte:head>

<div class="container glossary-page" use:scrollEdges>
  <article class="glossary">
    <h1>Glossary / معجم</h1>
    <div class="glossary__scroll" data-scroll-edge>
      <table>
        <thead>
          <tr>
            <th>English</th>
            <th>العربيّة</th>
            <th>Where it first appears / أين يظهر أولاً</th>
          </tr>
        </thead>
        <tbody>
          {#each glossary.terms as term}
            <tr>
              <td dir="ltr" class="en">{term.en}</td>
              <td dir="rtl" class="ar">{term.ar}</td>
              <td class="where">
                {#if term.href}
                  <a href={term.href}>{term.firstSection || term.firstPage}</a>
                {:else}
                  {term.firstSection || ''}
                {/if}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </article>
</div>

<style>
  .glossary-page { padding-block: var(--space-6) var(--space-9); }
  .glossary__scroll { overflow-x: auto; overscroll-behavior-x: contain; }
  .glossary table { width: 100%; min-width: 22rem; border-collapse: collapse; }
  .glossary th, .glossary td { padding: 0.35rem 0.6rem; border-bottom: 1px solid rgba(0,0,0,0.1); vertical-align: top; text-align: start; }
  .glossary th { font-weight: 600; }
  /* Each header sits over its own column: the Latin column runs left to right,
     the reference column hugs its page numbers instead of spreading them. */
  .glossary th:first-child { direction: ltr; text-align: left; }
  .glossary .en { direction: ltr; text-align: left; font-family: var(--font-latin, inherit); }
  .glossary .ar { font-family: var(--font-arabic, inherit); text-align: right; }
  .glossary .where { white-space: nowrap; opacity: 0.75; }
</style>
