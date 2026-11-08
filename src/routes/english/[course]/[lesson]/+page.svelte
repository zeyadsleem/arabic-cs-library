<script>
  import Drill from '$lib/english/drill.svelte';
  import Scene from '$lib/english/scene.svelte';
  import Stars from '$lib/english/stars.svelte';
  import { progress } from '$lib/english/progress.svelte.js';
  import { topicVariant } from '$lib/english/data.js';
  import { withBasePath } from '$lib/html.js';

  let { data } = $props();
  const course = $derived(data.course);
  const lesson = $derived(data.lesson);

  let phase = $state('choose');
  let cardIndex = $state(0);
  let firstTry = $state(0);
  let xpEarned = $state(0);
  let obtained = $state(0);
  let saved = $state(false);

  let nextLesson = $derived(course.lessons[lesson.index + 1] || null);
  let unlockedBefore = $derived(progress.isLessonUnlocked(course.id, lesson.index));

  $effect(() => {
    progress.load();
  });

  function speak(text) {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    synth.speak(utterance);
  }

  function startDrill() {
    firstTry = 0;
    xpEarned = 0;
    obtained = 0;
    phase = 'drill';
  }

  function finish({ firstTry: correctFirstTry, total, allCorrect }) {
    firstTry = correctFirstTry;
    xpEarned = correctFirstTry * 10 + (allCorrect ? 20 : 0);
    if (!saved) {
      const keys = lesson.sentences.map((sentence) => sentence.en);
      const recorded = progress.recordLesson(course.id, lesson.index, keys, correctFirstTry, total);
      obtained = recorded.score;
      saved = true;
    }
    phase = 'result';
  }

  function speakCurrent() {
    speak(lesson.sentences[cardIndex].en);
  }
</script>

<svelte:head>
  <title>{lesson.book} — {course.title} | مدرسة الإنجليزية</title>
</svelte:head>

{#if !unlockedBefore && typeof document !== 'undefined' && phase !== 'result'}
  <div class="locked container">
    <Scene variant={course.id} />
    <h1>هذا الدرس مقفل</h1>
    <p>أكمل الدرس السابق أولًا لتحصل على نجمة واحدة على الأقل.</p>
    <a class="button" href={withBasePath(`/english/${course.id}`)}>رجوع إلى المسار</a>
  </div>
{:else if phase === 'choose'}
  <div class="container lesson">
    <p class="lesson__crumbs" dir="rtl">
      <a href={withBasePath('/english')}>مدرسة الإنجليزية</a> ←
      <a href={withBasePath(`/english/${course.id}`)}>{course.titleAr}</a> ←
      درس {lesson.index + 1}
    </p>
    <header class="lesson__intro">
      <div>
        <h1 class="lesson__title" dir="ltr">{lesson.book}</h1>
        <p class="lesson__facts">
          {lesson.sentences.length} جمل
          · مستوى {Math.min(...lesson.sentences.map((sentence) => sentence.level))} إلى
          {Math.max(...lesson.sentences.map((sentence) => sentence.level))}
          · {course.titleAr}
        </p>
        <p class="lesson__topics">
          {#each lesson.sentences.map((sentence) => sentence.topic).filter((topic, i, list) => list.indexOf(topic) === i) as topic}
            <span class="chip">{topic}</span>
          {/each}
        </p>
        <button type="button" class="lesson__start" onclick={() => (phase = 'cards')}>
          ابدأ البطاقات
        </button>
      </div>
      <div class="lesson__cover"><Scene variant={course.stage} /></div>
    </header>
  </div>
{:else if phase === 'cards'}
  <div class="container lesson lesson--study">
    <div class="card-surface">
      <p class="card-surface__topic">{lesson.sentences[cardIndex].topic}</p>
      <p class="card-surface__en" dir="ltr">{lesson.sentences[cardIndex].en}</p>
      <p class="card-surface__ar" dir="rtl">{lesson.sentences[cardIndex].ar}</p>
      <div class="card-surface__scene">
        <Scene variant={topicVariant(lesson.sentences[cardIndex].topic, course.stage)} />
      </div>
    </div>
    <div class="study-controls">
      <button
        type="button"
        class="study-controls__nav"
        aria-label="استمع إلى الجملة"
        title="استمع إلى الجملة"
        onclick={speakCurrent}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9a5 5 0 0 1 0 6"/></svg>
      </button>
      <div class="study-controls__dots" aria-label={`بطاقة ${cardIndex + 1} من ${lesson.sentences.length}`}>
        {#each lesson.sentences as _, dotIndex}
          <span class:active={dotIndex === cardIndex}></span>
        {/each}
      </div>
      {#if cardIndex + 1 < lesson.sentences.length}
        <button type="button" class="lesson__next" onclick={() => (cardIndex += 1)}>
          التالي
        </button>
      {:else}
        <button type="button" class="lesson__next" onclick={startDrill}>ابدأ التدريب</button>
      {/if}
    </div>
    <button type="button" class="study-back" onclick={() => (cardIndex = Math.max(0, cardIndex - 1))}>
      السابق
    </button>
  </div>
{:else if phase === 'drill'}
  <div class="container lesson">
    <Drill items={lesson.exercises} onComplete={finish} />
  </div>
{:else}
  <div class="container lesson lesson--result">
    <p class="result__badge">اطمئن</p>
    <h1 class="result__title">
      {#if obtained >= 3}إتقان تام{:else if obtained === 2}جيد جدًا{:else}اكتمل الدرس{/if}
    </h1>
    <Stars value={obtained} max={3} />
    <p class="result__stats" dir="rtl">
      إجابات صائبة من أول مرة: <strong dir="ltr">{firstTry}/{lesson.exercises.length}</strong>
      · +<strong dir="ltr">{xpEarned}</strong> خبرة
    </p>
    <div class="result__actions">
      {#if nextLesson}
        <a
          class="button"
          href={withBasePath(`/english/${course.id}/${nextLesson.id}`)}
          onclick={() => {
            phase = 'choose';
            saved = false;
          }}
        >
          الدرس التالي
        </a>
      {/if}
      <a class="button button--quiet" href={withBasePath(`/english/${course.id}`)}>
        رجوع إلى المسار
      </a>
      <button
        type="button"
        class="button button--quiet"
        onclick={() => {
          phase = 'choose';
          saved = false;
        }}
      >
        إعادة الدرس
      </button>
    </div>
  </div>
{/if}

<style>
  .locked {
    max-width: 40rem;
    padding-block: 3rem;
    text-align: center;
  }
  .lesson {
    padding-block: 2rem 4rem;
  }
  .lesson__crumbs {
    font-family: var(--mono);
    font-size: 0.85rem;
    color: var(--ink-faint);
  }
  .lesson__crumbs a {
    color: var(--jade);
    text-decoration: none;
  }
  .lesson__crumbs a:hover {
    text-decoration: underline;
  }
  .lesson__intro {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    gap: 2rem;
    align-items: center;
    padding-top: 1.5rem;
  }
  .lesson__title {
    font-family: var(--display);
    font-size: 2rem;
    text-align: left;
    margin: 0;
  }
  .lesson__facts {
    color: var(--ink-soft);
  }
  .lesson__topics {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .chip {
    padding: 0.2rem 0.6rem;
    border: 1px solid var(--rule);
    border-radius: 999px;
    font-size: 0.8rem;
    color: var(--ink-soft);
    background: var(--surface);
  }
  .lesson__start {
    margin-top: 1rem;
    padding: 0.7rem 1.4rem;
    border: none;
    border-radius: var(--radius-control);
    background: var(--jade);
    color: var(--jade-wash);
    font: inherit;
    font-family: var(--display);
    font-size: 1.05rem;
    cursor: pointer;
  }
  .lesson__cover {
    max-width: 14rem;
    padding: 1rem;
  }
  .card-surface {
    position: relative;
    background: var(--surface);
    border: 1px solid var(--rule);
    border-radius: var(--radius-sheet);
    box-shadow: var(--shadow-lift);
    padding: 2.2rem 2rem 2rem;
  }
  .card-surface__topic {
    margin: 0 0 1rem;
    font-family: var(--mono);
    font-size: 0.85rem;
    color: var(--brass);
  }
  .card-surface__en {
    margin: 0;
    font-family: var(--display);
    font-size: 1.75rem;
    font-weight: 600;
    line-height: 1.55;
    text-align: left;
  }
  .card-surface__ar {
    margin: 1rem 0 0;
    font-family: var(--ui);
    font-size: 1.15rem;
    color: var(--ink-soft);
  }
  .card-surface__scene {
    width: 7rem;
    margin-top: 1.2rem;
  }
  .study-controls {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-top: 1.2rem;
  }
  .study-controls__nav {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.6rem;
    height: 2.6rem;
    padding: 0;
    background: var(--surface);
    border: 1px solid var(--rule);
    border-radius: 999px;
    cursor: pointer;
  }
  .study-controls__nav svg {
    width: 1.3rem;
    stroke: var(--ink);
    fill: none;
    stroke-width: 1.8;
  }
  .study-controls__dots {
    display: flex;
    gap: 0.35rem;
  }
  .study-controls__dots span {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    background: var(--rule-strong);
    opacity: 0.4;
  }
  .study-controls__dots span.active {
    background: var(--jade);
    opacity: 1;
  }
  .study-controls__dots span.active ~ span {
    opacity: 0.4;
  }
  .lesson__next {
    margin-inline-start: auto;
    padding: 0.6rem 1.2rem;
    border: none;
    border-radius: var(--radius-control);
    background: var(--ink);
    color: var(--paper);
    font: inherit;
    font-family: var(--display);
    cursor: pointer;
  }
  .study-back {
    margin-top: 0.8rem;
    background: none;
    border: none;
    color: var(--ink-faint);
    font: inherit;
    cursor: pointer;
    text-decoration: underline;
  }
  .lesson--result {
    max-width: 40rem;
    text-align: center;
  }
  .result__badge {
    margin: 0;
    font-family: var(--mono);
    color: var(--rubric);
    letter-spacing: 0.2em;
  }
  .result__title {
    font-family: var(--display);
    font-size: 2rem;
    margin: 0.4rem 0 0.8rem;
  }
  .result__stats {
    color: var(--ink-soft);
  }
  .result__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.7rem;
    justify-content: center;
    margin-top: 1.4rem;
  }
  @media (max-width: 48rem) {
    .lesson__intro {
      grid-template-columns: 1fr;
    }
    .lesson__cover {
      display: none;
    }
  }
</style>
