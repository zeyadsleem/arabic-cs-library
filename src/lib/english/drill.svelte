<script>
  import { shuffled } from './data.js';

  /**
   * تدرّب اختيار متعدد على قائمة عناصر مع تقييم فوري.
   * كل عنصر: { en, ar, type: 'en2ar' | 'ar2en', options }
   * يُناد عند الإنهاء مرة واحدة:
   * onComplete({ firstTry, total, allCorrect, outcomes })
   * حيث outcomes نتيجة كل عنصر بالترتيب (صائبة من أول مرة أم لا).
   */
  let { items, onComplete } = $props();

  let index = $state(0);
  let options = $derived(items.length ? shuffled(items[index].options) : []);
  let selected = $state('');
  /** نتيجة كل عنصر بالترتيب: صائبة الإجابة من أول مرة. */
  let outcomes = $state([]);

  let item = $derived(items[index]);
  let correctValue = $derived(item ? (item.type === 'en2ar' ? item.ar : item.en) : '');
  let progressPercent = $derived(((index + (selected ? 1 : 0)) / items.length) * 100);
  let answered = $derived(selected !== '');
  let pickedCorrect = $derived(selected === correctValue);
  let firstTry = $derived(outcomes.filter(Boolean).length);

  function choose(value) {
    if (answered) return;
    selected = value;
  }

  function advance() {
    outcomes = [...outcomes, pickedCorrect];
    if (index + 1 >= items.length) {
      onComplete({
        firstTry,
        total: items.length,
        allCorrect: firstTry === items.length,
        outcomes,
      });
      return;
    }
    index += 1;
    selected = '';
  }
</script>

<div class="drill">
  <div
    class="drill__progress"
    role="progressbar"
    aria-valuenow={index + 1}
    aria-valuemax={items.length}
  >
    <span style={`width:${progressPercent}%`}></span>
  </div>
  <p class="drill__count">{index + 1} من {items.length}</p>

  {#if item}
    {#if item.type === 'en2ar'}
      <p class="drill__prompt drill__prompt--en" dir="ltr">{item.en}</p>
      <p class="drill__hint">ما معنى هذه الجملة؟</p>
    {:else}
      <p class="drill__prompt">{item.ar}</p>
      <p class="drill__hint">ما الجملة الإنجليزية المقابلة؟</p>
    {/if}

    <div class="drill__options">
      {#each options as option (option)}
        {@const isCorrect = option === correctValue}
        {@const isPicked = option === selected}
        <button
          type="button"
          class="drill__option"
          class:drill__option--correct={answered && isCorrect}
          class:drill__option--wrong={answered && isPicked && !isCorrect}
          dir={item.type === 'en2ar' ? 'rtl' : 'ltr'}
          onclick={() => choose(option)}
          disabled={answered}
        >
          {option}
        </button>
      {/each}
    </div>

    {#if answered}
      <p class="drill__feedback" class:drill__feedback--bad={!pickedCorrect}>
        {#if item.type === 'en2ar'}
          <span dir="ltr">{item.en}</span> — {item.ar}
        {:else}
          <span dir="ltr">{item.en}</span> — {item.ar}
        {/if}
      </p>
      <button type="button" class="drill__next" onclick={advance}>
        {index + 1 >= items.length ? 'إنهاء التدريب' : 'التالي'}
      </button>
    {/if}
  {/if}
</div>

<style>
  .drill {
    max-width: 44rem;
    margin-inline: auto;
  }
  .drill__progress {
    height: 8px;
    border-radius: 999px;
    background: var(--paper-deep);
    overflow: hidden;
  }
  .drill__progress span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--jade);
    transition: width 0.25s ease;
  }
  .drill__count {
    margin: 0.5rem 0 1.5rem;
    font-family: var(--mono);
    font-size: 0.85rem;
    color: var(--ink-faint);
    text-align: end;
  }
  .drill__prompt {
    margin: 0;
    font-family: var(--display);
    font-size: 1.7rem;
    font-weight: 600;
    line-height: 1.5;
    text-wrap: balance;
  }
  .drill__prompt--en {
    text-align: left;
  }
  .drill__hint {
    margin: 0.5rem 0 1.4rem;
    color: var(--ink-soft);
    font-size: 0.95rem;
  }
  .drill__options {
    display: grid;
    gap: 0.6rem;
  }
  .drill__option {
    padding: 0.7rem 1rem;
    background: var(--surface);
    border: 1px solid var(--rule);
    border-radius: var(--radius-control);
    font: inherit;
    font-size: 1.02rem;
    color: var(--ink);
    text-align: start;
    cursor: pointer;
    transition: border-color 0.12s ease;
  }
  .drill__option:hover:not(:disabled) {
    border-color: var(--rule-strong);
  }
  .drill__option--correct {
    border-color: var(--jade);
    background: var(--jade-wash);
  }
  .drill__option--wrong {
    border-color: var(--rubric);
    background: var(--rubric-wash);
  }
  .drill__feedback {
    margin: 1rem 0 0;
    padding: 0.7rem 1rem;
    border-radius: var(--radius-control);
    background: var(--paper-deep);
    color: var(--ink-soft);
    font-size: 0.95rem;
  }
  .drill__feedback--bad {
    box-shadow: inset 4px 0 0 var(--rubric);
  }
  .drill__next {
    margin-top: 1rem;
    width: 100%;
    padding: 0.7rem 1rem;
    border: none;
    border-radius: var(--radius-control);
    background: var(--ink);
    color: var(--paper);
    font: inherit;
    font-family: var(--display);
    font-size: 1.05rem;
    cursor: pointer;
  }
  .drill__next:hover {
    background: var(--ink-soft);
  }
</style>
