<script>
  import { library, readHref, getBook } from '$lib/content.js';
  import { priorityStages } from '$lib/priority-path.js';
</script>

<svelte:head>
  <title>كورسات الأولوية | {library.library}</title>
  <meta
    name="description"
    content="كل كتب مكتبة علوم الحاسب العربية الستون مرتبة بالأولوية للفهم العميق: MIT والخوارزميات والرياضيات والأنظمة والشبكات وقواعد البيانات والويب وGo والمعمارية والأمن، مع مراجع خارجية مختارة بجانب مراحلها."
  />
</svelte:head>

<section class="press-sheet">
  <div class="container">
    <h1 class="press-sheet__title">كورسات الأولوية</h1>
    <p class="press-sheet__lead">
      كل كتب المكتبة الستون هنا، مرتبة بالأولوية للفهم العميق: فهم الكود وعلوم
      الحاسب أولًا، وكورس MIT في البداية ليس رفاهية. لا كتاب محذوف بحجة
      التأجيل؛ الترتيب نفسه هو الأولوية. الكورسات الخارجية المدفوعة مراجع
      ثانوية بجانب مرحلتها فقط، لا تتصدر الترتيب ولا تحل محل كتاب.
    </p>
  </div>
</section>

<div class="container path">
  {#each priorityStages as stage}
    <section class="stage" id={stage.id}>
      <div>
        <h2 class="stage__title">{stage.title}</h2>
        <p class="stage__description">{stage.why}</p>
        <ol class="steps">
          {#each stage.items as item}
            {@const book = getBook(item.book)}
            {#if book}
              <li class="step">
                <div class="step__head">
                  <a class="step__book" href={readHref(book)}>{book.title}</a>
                  <span class="step__en">{book.titleEn}</span>
                  <span class="step__meta">{item.size} · {item.film}</span>
                </div>
                <p class="step__do">{item.why}</p>
              </li>
            {/if}
          {/each}
        </ol>
        {#if stage.refs.length}
          <p class="stage__description">مراجع خارجية بجانب هذه المرحلة:</p>
          <ol class="steps">
            {#each stage.refs as ref}
              <li class="step">
                <div class="step__head">
                  <a
                    class="step__book"
                    href={ref.href}
                    target="_blank"
                    rel="noopener noreferrer">{ref.title}</a
                  >
                  <span class="step__meta">{ref.size}</span>
                </div>
                <p class="step__do">{ref.why}</p>
              </li>
            {/each}
          </ol>
        {/if}
      </div>
    </section>
  {/each}
</div>
