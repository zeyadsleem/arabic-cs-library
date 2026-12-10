<script>
  /** نجوم التقييم بنمط المطبعة. `value` من 0 إلى `max`. */
  let { value = 0, max = 3 } = $props();
</script>

<span class="stars" dir="ltr" aria-label={`التقييم: ${value} من ${max}`}>
  {#each Array(max) as _, index}
    <svg
      class="stars__star"
      class:stars__star--on={index < value}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M12 3l2.7 5.9 6.3.7-4.7 4.3 1.3 6.1L12 17l-5.6 3 1.3-6.1L3 9.6l6.3-.7z"
      />
    </svg>
  {/each}
</span>

<style>
  .stars {
    display: inline-flex;
    flex-wrap: wrap;
    max-width: 100%;
    gap: 0.2rem;
    align-items: center;
  }
  .stars__star {
    width: 1em;
    height: 1em;
    fill: none;
    stroke: var(--rule-strong);
    stroke-width: 1.8;
    stroke-linejoin: round;
  }
  .stars__star--on {
    fill: var(--brass);
    stroke: var(--brass);
  }
</style>
