<script>
  import { library, readHref, getBook } from '$lib/content.js';
  import { priorityStages } from '$lib/priority-path.js';
</script>

<svelte:head>
  <title>كورسات الأولوية | {library.library}</title>
  <meta
    name="description"
    content="خطة تأهل لوظيفة مطور بستاكنا: SvelteKit وTypeScript وHono وoRPC وDrizzle وD1 وCloudflare، بكل كتب المكتبة موزعة على مراحل وظيفية ببناء عملي ومعيار إتمام قابل للقياس."
  />
</svelte:head>

<section class="press-sheet">
  <div class="container">
    <h1 class="press-sheet__title">كورسات الأولوية</h1>
    <p class="press-sheet__lead">
      هذه ليست قائمة كتب مرصوصة، بل خطة تأهل لوظيفة مطور بالستاك الذي نبني
      به أعمالنا فعلًا: Svelte/SvelteKit وTypeScript، UI SDK، TanStack،
      Hono وoRPC، Drizzle وD1، Better Auth وRBAC، Cloudflare، واختبارات
      Playwright وVitest. كل مرحلة مهارة تطلبها إعلانات الوظائف، وكتب
      المكتبة كلها موزعة عليها بلا حذف، وبناء عملي من مشاريعنا، ومعيار
      إتمام قابل للقياس. الأساسيات العميقة وMIT في البداية لأنها تخدم
      الوظيفة والفهم معًا.
    </p>
  </div>
</section>

<div class="container path">
  {#each priorityStages as stage, index}
    <section class="stage" id={stage.id}>
      <div class="stage__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
      <div class="stage__body">
        <h2 class="stage__title">{stage.title}</h2>
        <p class="stage__description">{stage.why}</p>
        {#if stage.jobReq}<p class="stage__description"><strong>من إعلانات الوظائف:</strong> {stage.jobReq}</p>{/if}
        {#if stage.build}<p class="stage__description"><strong>البناء العملي:</strong> {stage.build}</p>{/if}
        {#if stage.criterion}<p class="stage__description"><strong>معيار الإتمام:</strong> {stage.criterion}</p>{/if}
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
