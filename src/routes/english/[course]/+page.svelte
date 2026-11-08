<script>
  import Scene from '$lib/english/scene.svelte';
  import Stars from '$lib/english/stars.svelte';
  import { progress } from '$lib/english/progress.svelte.js';
  import { withBasePath } from '$lib/html.js';

  let { data } = $props();
  const course = $derived(data.course);

  /** أول درس غير مكتمل ومفتوح هو درس المتابعة. */
  let resumeIndex = $derived.by(() => {
    const index = course.lessons.findIndex(
      (_lesson, i) =>
        progress.isLessonUnlocked(course.id, i) && progress.starsFor(course.id, i) === 0
    );
    return index === -1 ? 0 : index;
  });

  $effect(() => {
    progress.load();
  });
</script>

<svelte:head>
  <title>{course.title} — مدرسة الإنجليزية | المكتبة العربية لعلوم الحاسوب</title>
  <meta name="description" content={course.description} />
</svelte:head>

<section class="intro">
  <div class="container intro__grid">
    <div>
      <p class="crumbs">
        <a href={withBasePath('/english')}>مدرسة الإنجليزية</a>
        <span aria-hidden="true">←</span>
        {course.titleAr}
      </p>
      <h1 class="intro__title" dir="ltr">{course.title}</h1>
      <p class="intro__arabic-title">{course.titleAr}</p>
      <p class="intro__lead">{course.description}</p>
      <p class="intro__books" dir="ltr">{course.author}</p>
      <a
        class="button"
        href={withBasePath(`/english/${course.id}/${course.lessons[resumeIndex].id}`)}
      >
        {progress.starsFor(course.id, resumeIndex) === 0
          ? 'ابدأ من حيث توقفت'
          : 'راجع الدرس الحالي'}
      </a>
    </div>
    <div class="intro__scene">
      <Scene variant={course.stage} />
      <p class="intro__scene-caption" dir="ltr">
        <Stars value={progress.courseStars(course.id)} max={course.lessons.length * 3} />
        {course.lessons.length} lessons
      </p>
    </div>
  </div>
</section>

<div class="container syllabus">
  <ol class="syllabus__list">
    {#each course.lessons as lesson, index}
    {@const unlocked = progress.isLessonUnlocked(course.id, index)}
      {@const stars = progress.starsFor(course.id, index)}
      {@const topics = [...new Set(lesson.sentences.map((sentence) => sentence.topic))]}
      <li
        class="lesson"
        class:lesson--done={stars > 0}
        class:lesson--current={index === resumeIndex}
      >
        <span class="lesson__number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div class="lesson__body">
          <span class="lesson__title">{topics.join(' · ')}</span>
          <span class="lesson__meta">
            {lesson.sentences.length} جمل · مستوى
            {Math.min(...lesson.sentences.map((sentence) => sentence.level))}
            إلى {Math.max(...lesson.sentences.map((sentence) => sentence.level))}
          </span>
        </div>
        <div class="lesson__action">
          <Stars value={stars} />
          {#if unlocked}
            <a
              class="button button--quiet"
              href={withBasePath(`/english/${course.id}/${lesson.id}`)}
            >
              {stars > 0 ? 'راجع' : 'ابدأ'}
            </a>
          {:else}
            <svg class="lesson__lock" viewBox="0 0 24 24" aria-label="مقفل">
              <rect x="6" y="11" width="12" height="9" rx="2" />
              <path d="M9 11V8a3 3 0 0 1 6 0v3" />
            </svg>
          {/if}
        </div>
      </li>
    {/each}
  </ol>
</div>

<style>
  .crumbs {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    margin: 0 0 0.6rem;
    font-family: var(--mono);
    font-size: 0.85rem;
    color: var(--ink-faint);
  }
  .crumbs a {
    color: var(--jade);
    text-decoration: none;
  }
  .crumbs a:hover {
    text-decoration: underline;
  }
  .intro__grid {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    gap: 2rem;
    align-items: center;
  }
  .intro__scene {
    max-width: 16rem;
    margin-inline-start: auto;
    padding: 0.5rem;
  }
  .intro__scene-caption {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0.5rem 0 0;
    font-family: var(--mono);
    font-size: 0.8rem;
    color: var(--ink-faint);
  }
  .intro__arabic-title {
    margin: 0.35rem 0 0.6rem;
    font-size: 1.15rem;
    color: var(--ink-soft);
  }
  .intro__books {
    margin: 0.75rem 0 1.25rem;
    font-family: var(--mono);
    font-size: 0.85rem;
    direction: ltr;
    text-align: end;
    color: var(--ink-soft);
  }

  .syllabus {
    padding-block: 2rem 4rem;
  }
  .syllabus__list {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .lesson {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.9rem 0.6rem;
    border-bottom: 1px solid var(--rule);
  }
  .lesson__body {
    flex: 1;
    min-width: 0;
  }
  .lesson__number {
    font-family: var(--mono);
    color: var(--ink-faint);
    font-size: 0.95rem;
  }
  .lesson__title {
    display: block;
    font-family: var(--display);
    font-size: 1.05rem;
  }
  .lesson__meta {
    font-size: 0.85rem;
    color: var(--ink-soft);
  }
  .lesson__action {
    display: flex;
    align-items: center;
    gap: 0.8rem;
  }
  .lesson__lock {
    width: 1.2rem;
    height: 1.2rem;
    stroke: var(--rule-strong);
    fill: none;
    stroke-width: 1.8;
  }
  .lesson--done .lesson__number {
    color: var(--jade);
  }
  .lesson--current {
    background: var(--jade-wash);
    border-radius: var(--radius-control);
    border-bottom-color: transparent;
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
