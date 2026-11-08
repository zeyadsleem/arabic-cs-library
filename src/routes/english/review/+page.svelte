<script>
  import Drill from '$lib/english/drill.svelte';
  import Scene from '$lib/english/scene.svelte';
  import { progress } from '$lib/english/progress.svelte.js';
  import { allSentences, shuffled } from '$lib/english/data.js';
  import { withBasePath } from '$lib/html.js';

  let session = $state(null);
  let result = $state(null);

  $effect(() => {
    progress.load();
  });

  const dueCount = $derived(progress.loaded ? progress.dueSentences(9999).length : 0);

  /** جلسة مراجعة من الجمل المستحقة: نوع السؤال يتبدل، والخيارات من كل الجمل. */
  function buildSession() {
    const due = progress.dueSentences(20);
    const items = due.map((sentence) => {
      const type = sentence.level % 2 === 0 ? 'ar2en' : 'en2ar';
      const correct = type === 'en2ar' ? sentence.ar : sentence.en;
      const pool = allSentences
        .map((other) => (type === 'en2ar' ? other.ar : other.en))
        .filter((value) => value !== correct);
      const distractors = shuffled(pool).slice(0, 3);
      return {
        en: sentence.en,
        ar: sentence.ar,
        type,
        options: shuffled([correct, ...distractors]),
      };
    });
    session = shuffled(items);
    result = null;
  }

  function finish({ firstTry, total, outcomes }) {
    const correctEn = session.filter((_item, index) => outcomes[index]).map((item) => item.en);
    const wrongEn = session.filter((_item, index) => !outcomes[index]).map((item) => item.en);
    progress.recordReview(correctEn, wrongEn);
    result = { firstTry, total };
    session = null;
  }
</script>

<svelte:head>
  <title>المراجعة اليومية | مدرسة الإنجليزية</title>
</svelte:head>

<section class="intro">
  <div class="container">
    <p class="review__crumbs">
      <a href={withBasePath('/english')}>مدرسة الإنجليزية</a> ← المراجعة
    </p>
    <h1 class="intro__title">المراجعة اليومية</h1>
    <p class="intro__lead">
      إعادة للجمل التي قابلتها قبلًا في مواعيد متباعدة: كلما أجبت صحيحًا تباعَد
      موعد جملتكم، وإن أخطأت عادت موعدها قريبًا — هكذا تبقى في الذاكرة.
    </p>
  </div>
</section>

<div class="container review">
  {#if session}
    <Drill items={session} onComplete={finish} />
  {:else if result}
    <div class="review__done">
      <h2>انتهت المراجعة</h2>
      <p>
        أجبت صحيحًا عن <strong dir="ltr">{result.firstTry}/{result.total}</strong> جملة،
        وترتقي الصحيحة درجة ويعود الخطأ للجبهة.
      </p>
      <div class="review__actions">
        <button type="button" class="button" onclick={() => { result = null; buildSession(); }}>
          مزيد من المراجعة
        </button>
        <a class="button button--quiet" href={withBasePath('/english')}>
          رجوع إلى المدرسة
        </a>
      </div>
    </div>
  {:else if dueCount > 0}
    <div class="review__choose">
      <Scene variant="tools" />
      <button type="button" class="button" onclick={buildSession}>
        ابدأ مراجعة {dueCount} جملة
      </button>
    </div>
  {:else}
    <div class="review__empty">
      <Scene variant="languages" />
      <p>لا مراجعات مستحقة الآن. أكمل درسًا حتى تُرتَج الجُمه بعدها في مواعيدها.</p>
      <a class="button button--quiet" href={withBasePath('/english')}>رجوع إلى المدرسة</a>
    </div>
  {/if}
</div>

<style>
  .review__crumbs {
    font-family: var(--mono);
    font-size: 0.85rem;
    color: var(--ink-faint);
  }
  .review__crumbs a {
    color: var(--jade);
    text-decoration: none;
  }
  .review {
    padding-block: 2rem 4rem;
    min-height: 18rem;
  }
  .review__choose,
  .review__empty {
    max-width: 30rem;
    margin-inline: auto;
    text-align: center;
    display: grid;
    gap: 1rem;
    justify-items: center;
    padding-top: 2rem;
  }
  .review__choose :global(svg.scene) {
    max-width: 12rem;
  }
  .review__done,
  .review__actions {
    max-width: 32rem;
    margin-inline: auto;
    text-align: center;
  }
  .review__actions {
    display: flex;
    gap: 0.7rem;
    justify-content: center;
  }
  .review__done h2 {
    font-family: var(--display);
  }
</style>
