<script>
  import { withBasePath } from '$lib/html.js';
</script>

<svelte:head>
  <title>Page not found (الصفحة غير موجودة) | The Arabic Library</title>
</svelte:head>

<div class="container page">
  <h1>Page not found (لم نجد هذه الصفحة)</h1>
  <p class="page__lead" dir="ltr">
    The link you opened does not match a page in the library (الرابط الذي فتحته لا يقابل صفحةً في المكتبة). The chapter may have moved, or the link
    may be old (قديماً).
  </p>
  <div class="press-actions">
    <a class="button" href={withBasePath('/')}>Browse the shelf (تصفّح الرف)</a>
    <a class="button button--quiet" href={withBasePath('/search')}>
      Search for the chapter (ابحث عن الفصل)
    </a>
  </div>
</div>
