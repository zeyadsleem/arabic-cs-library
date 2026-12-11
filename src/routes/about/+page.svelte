<script>
  import { books, library } from '$lib/content.js';
  import { withBasePath } from '$lib/html.js';

  const translated = books.filter((book) => book.status === 'translated');
  const inProgress = books.filter((book) => book.status === 'in-progress');
  const queued = books.filter(
    (book) => book.status !== 'translated' && book.status !== 'in-progress'
  );
  const pages = translated.reduce((sum, book) => sum + (book.pages || 0), 0);
</script>

<svelte:head>
  <title>About the press (عن المطبعة) | {library.library}</title>
</svelte:head>

<section class="press-sheet">
  <div class="container">
    <h1 class="press-sheet__title">About the press (عن المطبعة)</h1>
    <p class="press-sheet__lead" lang="en" dir="ltr">
      A non-profit project that translates open computer-science sources into Arabic in full, with no abridging and no simplifying, keeping each source's original text, code and figures.
    </p>
    <p class="press-sheet__lead" lang="ar" dir="rtl">
      {library.subtitle}: مشروع غير ربحي يترجم مصادر علوم الحاسوب المفتوحة إلى العربية كاملةً، بلا اختصار ولا تبسيط، ويحفظ لكل مصدر نصّه الأصلي وشيفرته وصوره.
    </p>
  </div>
</section>

<div class="container page">
  <div class="colophon-grid">
    <section class="colophon-card">
      <h3>How the books are translated (كيف تُترجم الكتب)</h3>
      <p lang="en" dir="ltr">
        Each book is imported from its official source (Markdown, HTML or LaTeX), then its chapters are translated one by one with the code, figures and links kept as they are, and then the book goes through an automated check: every page in Arabic, every code block byte-identical to the original, every figure local, and zero broken links. No book is published that has not passed the check.
      </p>
      <p lang="ar" dir="rtl">
        يُستورد كل كتاب من مصدره الرسمي (Markdown أو HTML أو LaTeX)، ثم تُترجم فصوله فصلاً فصلاً مع الحفاظ على الشيفرة والصور والروابط كما هي، ثم يمرّ الكتاب على فحص آلي: كل صفحة عربية، وكل كتلة شيفرة مطابقة للأصل بايتاً ببايت، وكل صورة محلية، وصفر روابط مكسورة. لا يُنشر كتاب لم يجتز الفحص.
      </p>
    </section>
    <section class="colophon-card">
      <h3>The numbers now (الأرقام الآن)</h3>
      <p lang="en" dir="ltr">
        {translated.length} completed books, {pages} translated pages, and {queued.length} sources in the queue, between one being translated and one waiting for a licence.
      </p>
      <p lang="ar" dir="rtl">
        {translated.length} كتاباً مكتملاً، و{pages} صفحة مترجمة، و{queued.length} مصدراً في الطابور بين مترجمٍ قيد العمل ومصدرٍ ينتظر إذن الترخيص.
      </p>
    </section>
    <section class="colophon-card">
      <h3>Licences (التراخيص)</h3>
      <p lang="en" dir="ltr">
        Every book keeps its original licence as its author stated it. Sources whose licence forbids derivative works appear as read-only references, with that stated on their page and a translation-ready alternative where one exists.
      </p>
      <p lang="ar" dir="rtl">
        كل كتاب يحتفظ بترخيصه الأصلي كما ذكره مؤلفه. المصادر التي يمنع ترخيصها الأعمال المشتقة تظهر كمراجع للقراءة فقط مع بيان ذلك في صفحتها، ومعها بديل متاح للترجمة حيث وُجد.
      </p>
    </section>
    <section class="colophon-card">
      <h3>The learning map (خارطة التعلّم)</h3>
      <p lang="en" dir="ltr">
        The books are arranged in a suggested path from foundations to specialisation, with a list of prerequisites for each book. Start from the <a href={withBasePath('/path')}>learning map</a> if you do not know where to begin.
      </p>
      <p lang="ar" dir="rtl">
        الكتب مرتبة في مسار مقترح من التأسيس إلى التخصص، بقائمة متطلبات سابقة لكل كتاب. ابدأ من <a href={withBasePath('/path')}>خارطة التعلّم</a> إن لم تعرف من أين تبدأ.
      </p>
    </section>
  </div>

  <h2>Completed books (الكتب المكتملة)</h2>
  <ul class="book-row-list">
    {#each translated as book}
      <li>
        <a
          class="book-list-row"
          href={withBasePath(`/book/${book.id}`)}
        >
          <span class="book-list-row__title">{book.title}</span>
          <span class="book-list-row__author">{book.author}</span>
          <span class="book-list-row__meta">{book.pages ?? '—'}</span>
          <span class="badge badge--done">Translated (مترجم)</span>
        </a>
      </li>
    {/each}
  </ul>

  {#if inProgress.length}
    <h2>In progress ({inProgress.length}) (قيد الإنجاز)</h2>
    <ul class="book-row-list">
      {#each inProgress as book}
        <li>
          <a class="book-list-row" href={withBasePath(`/book/${book.id}`)}>
            <span class="book-list-row__title">{book.title}</span>
            <span class="book-list-row__author">{book.author}</span>
            <span class="book-list-row__meta">{book.pages ?? '—'}</span>
            <span class="badge badge--progress">In progress (قيد الإنجاز)</span>
          </a>
        </li>
      {/each}
    </ul>
  {/if}

  <h2>In the queue ({queued.length}) (في الطابور)</h2>
  <ul class="book-row-list">
    {#each queued as book}
      <li>
        <a class="book-list-row" href={withBasePath(`/book/${book.id}`)}>
          <span class="book-list-row__title">{book.title}</span>
          <span class="book-list-row__author">{book.author}</span>
          <span class="book-list-row__meta">—</span>
          <span class="badge badge--planned">Being translated (قيد الترجمة)</span>
        </a>
      </li>
    {/each}
  </ul>
</div>
