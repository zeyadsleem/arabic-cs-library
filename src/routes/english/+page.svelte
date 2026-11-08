<script>
  import { goto } from '$app/navigation';
  import { englishCourses, englishStages, totalSentences } from '$lib/english/data.js';
  import { progress } from '$lib/english/progress.svelte.js';
  import { withBasePath } from '$lib/html.js';
  import Scene from '$lib/english/scene.svelte';
  import Stars from '$lib/english/stars.svelte';

  const LEVEL_RUNGS = [
    { level: 1, cefr: 'A1', label: 'مبتدئ تمامًا' },
    { level: 2, cefr: 'A2', label: 'مبتدئ' },
    { level: 3, cefr: 'B1', label: 'متوسط' },
    { level: 4, cefr: 'B2', label: 'متوسط متقدم' },
    { level: 5, cefr: 'C1', label: 'متقدم' },
    { level: 6, cefr: 'C2', label: 'إتقان' },
  ];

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
    devops: '#2c3a34',
  };

  const coursesByStage = $derived(
    englishCourses.reduce((byStage, course) => {
      (byStage[course.stage] ??= []).push(course);
      return byStage;
    }, {})
  );

  let mastered = $derived(progress.masteredLevels());
  let totalMastered = $derived(
    Object.entries(progress.mastery).filter(([, record]) => (record?.m ?? 0) >= 1).length
  );
  let dueCount = $derived(progress.loaded ? progress.dueSentences(9999).length : 0);

  $effect(() => {
    progress.load();
  });

  const startReview = () => goto(withBasePath('/english/review'));
</script>

<svelte:head>
  <title>مدرسة الإنجليزية | المكتبة العربية لعلوم الحاسوب</title>
  <meta
    name="description"
    content={`تعلّم إنجليزية الحاسوب من ${totalSentences} جملة مأخوذة من كتب المكتبة نفسها، في دروس قصيرة بتقييم بالنجوم ومراجعة متباعدة.`}
  />
</svelte:head>

<section class="intro">
  <div class="container intro__grid">
    <div>
      <h1 class="intro__title">مدرسة الإنجليزية</h1>
      <p class="intro__lead">
        تتعلّم هنا بعربية على الموقع، وتتدرب على إنجليزية المكتبة نفسها كي
        تعود إلى الكتب الأصلية متسلّطًا على لغتها. جُمل مأخوذة من أسلوب كل
        كتاب، في دروس قصيرة: بطاقات، ثم تدريب، ثم تقييم بالنجوم.
      </p>
      <ul class="intro__stats" aria-label="إحصاءات التقدم">
        <li><strong dir="ltr">{progress.xp}</strong> خبرة</li>
        <li><strong dir="ltr">{progress.streak}</strong> أيام متتابعة</li>
        <li><strong dir="ltr">{totalMastered}/{totalSentences}</strong> جمل متقنة</li>
        <li>
          <Stars value={progress.totalStars} max={progress.maxStars} />
        </li>
      </ul>
    </div>
    <div class="intro__scene" aria-hidden="true">
      <Scene variant="languages" />
    </div>
  </div>
</section>

<div class="container school">
  <section class="school__rungs" aria-label="مستويات الإتقان">
    <h2 class="school__heading">سلّم الإتقان</h2>
    <ol>
      {#each LEVEL_RUNGS as rung}
        <li class="rung" style={`--fill:${rung.level / 6}`}>
          <span class="rung__cefr">{rung.cefr}</span>
          <span class="rung__bar" aria-hidden="true"></span>
          <span class="rung__label">{rung.label}</span>
          <span class="rung__count">{mastered[rung.level] ?? 0}</span>
        </li>
      {/each}
    </ol>
  </section>

  <button type="button" class="school__review" onclick={startReview}>
    <Scene variant="tools" />
    <div>
      <span class="school__review-title">المراجعة اليومية</span>
      <span class="school__review-copy">
        {#if dueCount > 0}
          {dueCount} جملة مستحقة للمراجعة
        {:else}
          لا مراجعات مستحقة الآن — أكمل درسًا لتعود لنا جُمه
        {/if}
      </span>
    </div>
    <span class="school__review-arrow" aria-hidden="true">‹</span>
  </button>

  <h2 class="school__heading">الكتب — كل كتاب بجُمله هو</h2>
  {#each englishStages as stage}
    <section class="stage-block" id={stage.id}>
      <h3 class="stage-block__title">
        <span class="stage-block__dot" style={`--cloth:${cloth[stage.id] || '#3a3f46'}`}></span>
        {stage.title}
      </h3>
      <ul class="school__courses">
        {#each coursesByStage[stage.id] as course}
          <li>
            <a class="course" href={withBasePath(`/english/${course.id}`)}>
              <span class="course__scene">
                <Scene variant={course.stage} />
              </span>
              <span class="course__body">
                <span class="course__title" dir="ltr">{course.title}</span>
                <span class="course__subtitle">{course.titleAr}</span>
                <span class="course__description">{course.description}</span>
                <span class="course__meta" dir="ltr">
                  {course.lessons.length} دِرْس
                  <Stars value={progress.courseStars(course.id)} max={course.lessons.length * 3} />
                </span>
              </span>
            </a>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>

<style>
  .intro__grid {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    gap: 2rem;
    align-items: center;
  }
  .intro__scene {
    max-width: 17rem;
    margin-inline-start: auto;
    padding: 0.5rem;
  }
  .intro__stats {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 2rem;
    margin: 0;
    padding: 0.75rem 0 0;
    list-style: none;
    color: var(--ink-soft);
  }
  .intro__stats strong {
    font-family: var(--mono);
    font-size: 1.05rem;
    color: var(--ink);
  }

  .school {
    padding-block: 2rem 4rem;
  }
  .school__heading {
    font-family: var(--display);
    font-size: 1.35rem;
    margin: 2.5rem 0 1rem;
  }
  .school__rungs ol {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .rung {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.35rem 0.6rem;
    align-items: center;
    background: var(--surface);
    border: 1px solid var(--rule);
    border-radius: var(--radius-control);
    padding: 0.55rem 0.8rem;
  }
  .rung__cefr {
    font-family: var(--mono);
    font-weight: 500;
    color: var(--rubric);
  }
  .rung__bar {
    position: relative;
    height: 6px;
    border-radius: 999px;
    background: var(--paper-deep);
  }
  .rung__bar::after {
    content: '';
    position: absolute;
    inset: 0;
    width: calc(var(--fill) * 100%);
    border-radius: inherit;
    background: var(--jade);
    opacity: 0.25;
  }
  .rung__label {
    font-size: 0.85rem;
    color: var(--ink-soft);
  }
  .rung__count {
    font-family: var(--mono);
    text-align: end;
    font-size: 0.85rem;
    color: var(--ink-soft);
  }

  .school__review {
    display: flex;
    align-items: center;
    gap: 1rem;
    width: 100%;
    margin-top: 1.75rem;
    padding: 0.9rem 1.1rem;
    text-align: start;
    background: var(--jade-wash);
    border: 1px solid var(--jade);
    border-radius: var(--radius-sheet);
    cursor: pointer;
    font: inherit;
    color: var(--ink);
  }
  .school__review:hover {
    box-shadow: var(--shadow-lift);
  }
  .school__review :global(svg) {
    width: 4.5rem;
    flex-shrink: 0;
  }
  .school__review-title {
    display: block;
    font-family: var(--display);
    font-size: 1.05rem;
    color: var(--jade);
  }
  .school__review-copy {
    color: var(--ink-soft);
    font-size: 0.95rem;
  }
  .school__review-arrow {
    margin-inline-start: auto;
    font-size: 1.6rem;
    color: var(--jade);
  }

  .school__courses {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(19rem, 1fr));
    gap: 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .stage-block {
    margin-top: 2rem;
  }
  .stage-block__title {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--display);
    font-size: 1.12rem;
    margin: 0 0 0.8rem;
  }
  .stage-block__dot {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    background: var(--cloth, #3a3f46);
    flex-shrink: 0;
  }
  .course {
    display: grid;
    grid-template-columns: 4.5rem 1fr;
    gap: 0.9rem;
    height: 100%;
    padding: 0.9rem 1rem;
    background: var(--surface);
    border: 1px solid var(--rule);
    border-radius: var(--radius-sheet);
    text-decoration: none;
    color: var(--ink);
    transition: box-shadow 0.15s ease;
  }
  .course:hover {
    box-shadow: var(--shadow-lift);
  }
  .course__scene {
    align-self: center;
  }
  .course__title {
    display: block;
    font-family: var(--display);
    font-size: 1.02rem;
    text-align: left;
  }
  .course__subtitle {
    display: block;
    margin-top: 0.1rem;
    font-size: 0.95rem;
    color: var(--ink);
  }
  .course__description {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin-top: 0.2rem;
    font-size: 0.88rem;
    color: var(--ink-soft);
  }
  .course__meta {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    margin-top: 0.4rem;
    font-family: var(--mono);
    font-size: 0.8rem;
    color: var(--ink-faint);
  }
  .course__meta :global(.stars) {
    font-size: 0.95rem;
  }

  @media (max-width: 48rem) {
    .intro__grid {
      grid-template-columns: 1fr;
    }
    .intro__scene {
      display: none;
    }
  }
</style>
