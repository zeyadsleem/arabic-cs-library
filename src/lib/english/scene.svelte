<script>
  /** مشاهد خطّية بنمط المطبعة لكل تخصص — SVG محلي بلا صور خارجية. */
  let { variant = 'foundations' } = $props();
</script>

<svg
  class="scene"
  viewBox="0 0 200 140"
  fill="none"
  stroke="var(--ink)"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  {#if variant === 'foundations'}
    <rect x="20" y="18" width="46" height="30" rx="4" fill="var(--jade-wash)" />
    <path d="M104 30h32v22" />
    <path d="M66 33h38" stroke="var(--jade)" />
    <path d="M98 29l8 4-8 4" stroke="var(--jade)" />
    <path d="M100 52l24 20-24 20-24-20z" fill="var(--brass-wash)" />
    <path d="M124 72h24" />
    <path d="M142 68l8 4-8 4" />
    <path d="M148 94v20" stroke="var(--rubric)" />
    <path d="M144 108l4 8 4-8" stroke="var(--rubric)" />
    <path d="M148 114c0 10-30 6-52 14" stroke="var(--rubric)" stroke-width="1.6" />
    <circle cx="120" cy="94" r="10" stroke="var(--ink)" />
    <path d="M120 84v-6" stroke="var(--jade)" />
  {:else if variant === 'tools'}
    <rect x="16" y="22" width="168" height="96" rx="8" fill="var(--paper-deep)" />
    <path d="M16 44h168" />
    <circle cx="30" cy="33" r="3" stroke="var(--rubric)" />
    <circle cx="40" cy="33" r="3" stroke="var(--brass)" />
    <circle cx="50" cy="33" r="3" stroke="var(--jade)" />
    <text x="28" y="70" font-family="var(--mono)" font-size="16" fill="var(--jade)" stroke="none">$ git</text>
    <path d="M76 64h44" stroke="var(--rule-strong)" />
    <path d="M28 88h84" stroke="var(--rule-strong)" stroke-width="1.6" />
    <path d="M28 102h56" stroke="var(--rule-strong)" stroke-width="1.6" />
    <path d="M22 60l6 6-6 6" stroke="var(--rubric)" />
  {:else if variant === 'math'}
    <text x="30" y="70" font-family="var(--mono)" font-size="44" fill="var(--ink)" stroke="none">Σ</text>
    <path d="M70 46h96" stroke="var(--brass)" />
    <text x="78" y="72" font-family="var(--mono)" font-size="20" fill="var(--ink-soft)" stroke="none">n=0</text>
    <text x="126" y="72" font-family="var(--mono)" font-size="20" fill="var(--ink)" stroke="none">n²</text>
    <path d="M70 84c20 14 66 14 96 0" stroke="var(--jade)" />
    <circle cx="160" cy="42" r="14" fill="var(--rubric-wash)" />
    <path d="M158 46v-8h4v8m-4 0h4" stroke="var(--rubric)" stroke-width="1.6" />
  {:else if variant === 'datastructures'}
    <path d="M100 34l-46 40m46-40l46 40" />
    <path d="M54 74l-22 34m22-34l24 34m44-68l22 34m-44-34l-24 34" stroke="var(--rule-strong)" stroke-dasharray="5 6" />
    <circle cx="100" cy="30" r="12" fill="var(--jade-wash)" />
    <circle cx="54" cy="74" r="10" fill="var(--brass-wash)" />
    <circle cx="146" cy="74" r="10" fill="var(--rubric-wash)" />
    <circle cx="32" cy="112" r="8" />
    <circle cx="78" cy="112" r="8" />
    <circle cx="122" cy="112" r="8" />
    <circle cx="168" cy="112" r="8" />
  {:else if variant === 'systems'}
    <rect x="28" y="16" width="120" height="30" rx="4" fill="var(--rubric-wash)" />
    <rect x="28" y="54" width="120" height="30" rx="4" fill="var(--brass-wash)" />
    <rect x="28" y="92" width="120" height="30" rx="4" fill="var(--jade-wash)" />
    <path d="M100 46v8m0 30v8" stroke="var(--rule-strong)" />
    <path d="M156 31h20m-20 38h20m-20 38h20" stroke="var(--rule-strong)" stroke-dasharray="4 5" />
    <circle cx="164" cy="31" r="6" />
    <circle cx="164" cy="69" r="6" />
    <circle cx="164" cy="107" r="6" />
  {:else if variant === 'go'}
    <path d="M56 40c-14 0-14 60 0 60m88-60c14 0 14 60 0 60" stroke="var(--ink)" />
    <path d="M84 52v36m32-36v36M84 70h32" stroke="var(--jade)" />
    <circle cx="148" cy="34" r="16" fill="var(--paper-deep)" />
    <circle cx="148" cy="34" r="7" />
    <path d="M148 18v-6m0 66v-8m11-15h6m-66 0h-6" stroke="var(--ink)" stroke-width="1.6" />
  {:else if variant === 'javascript'}
    <text x="24" y="86" font-family="var(--mono)" font-size="56" fill="var(--ink)" stroke="none">{'{ }'}</text>
    <path d="M104 42c22-12 46-6 60 10" stroke="var(--brass)" stroke-dasharray="6 6" />
    <circle cx="150" cy="62" r="16" fill="var(--brass-wash)" />
    <path d="M150 50v12l8 6" stroke="var(--brass)" />
    <path d="M40 108h60" stroke="var(--rule-strong)" stroke-width="1.6" />
  {:else if variant === 'web'}
    <rect x="18" y="22" width="164" height="100" rx="6" fill="var(--surface)" />
    <path d="M18 44h164" />
    <circle cx="30" cy="33" r="3" stroke="var(--rubric)" />
    <circle cx="40" cy="33" r="3" stroke="var(--brass)" />
    <rect x="26" y="54" width="42" height="58" rx="3" fill="var(--jade-wash)" />
    <rect x="76" y="54" width="96" height="26" rx="3" fill="var(--paper-deep)" />
    <rect x="76" y="88" width="44" height="24" rx="3" />
    <rect x="128" y="88" width="44" height="24" rx="3" fill="var(--brass-wash)" />
  {:else if variant === 'networks'}
    <path d="M20 108c30-26 130-26 160 0" stroke="var(--rule-strong)" stroke-dasharray="6 7" />
    <circle cx="40" cy="70" r="11" fill="var(--jade-wash)" />
    <circle cx="100" cy="40" r="13" fill="var(--paper-deep)" stroke="var(--jade)" />
    <circle cx="160" cy="70" r="11" fill="var(--brass-wash)" />
    <path d="M40 70l60-30m0 0l60 30" />
    <circle cx="100" cy="108" r="9" fill="var(--rubric-wash)" />
    <path d="M100 53v46M40 70h120" stroke="var(--rule-strong)" stroke-width="1.4" />
  {:else if variant === 'databases'}
    <ellipse cx="70" cy="34" rx="42" ry="12" fill="var(--jade-wash)" />
    <path d="M28 34v70c0 7 19 12 42 12s42-5 42-12V34" />
    <path d="M28 62c0 7 19 12 42 12s42-5 42-12M28 90c0 7 19 12 42 12s42-5 42-12" stroke="var(--rule-strong)" stroke-width="1.4" />
    <text x="128" y="66" font-family="var(--mono)" font-size="18" fill="var(--ink)" stroke="none">SELECT</text>
    <path d="M118 84h56" stroke="var(--brass)" />
    <path d="M118 84h44m-8-5l8 5-8 5" stroke="var(--brass)" />
  {:else if variant === 'languages'}
    <path d="M76 34l-44 36 44 36M124 34l44 36-44 36" />
    <text x="88" y="82" font-family="var(--mono)" font-size="24" fill="var(--rubric)" stroke="none">λ:</text>
    <path d="M100 100h50" stroke="var(--rule-strong)" />
    <circle cx="160" cy="100" r="7" fill="var(--jade-wash)" />
  {:else if variant === 'architecture'}
    <rect x="18" y="20" width="52" height="30" rx="3" fill="var(--brass-wash)" />
    <rect x="130" y="20" width="52" height="30" rx="3" fill="var(--brass-wash)" />
    <rect x="74" y="94" width="52" height="30" rx="3" fill="var(--jade-wash)" />
    <path d="M70 35h60m-8-5l8 5-8 5" stroke="var(--ink)" />
    <path d="M44 50l34 44m84-44l-34 44" stroke="var(--rule-strong)" stroke-dasharray="5 6" />
  {:else if variant === 'security'}
    <rect x="66" y="62" width="68" height="52" rx="8" fill="var(--surface)" />
    <path d="M80 62V48a20 20 0 0 1 40 0v14" stroke="var(--brass)" />
    <circle cx="100" cy="86" r="7" fill="var(--rubric-wash)" stroke="var(--rubric)" />
    <path d="M100 93v10" stroke="var(--rubric)" />
    <path d="M156 30l8 4v10c0 8-4 13-8 16-4-3-8-8-8-16V34z" fill="var(--jade-wash)" />
  {:else}
    <rect x="18" y="24" width="44" height="26" rx="3" fill="var(--jade-wash)" />
    <rect x="74" y="24" width="44" height="26" rx="3" fill="var(--brass-wash)" />
    <rect x="130" y="24" width="44" height="26" rx="3" fill="var(--rubric-wash)" />
    <path d="M62 37h12m46 0h12" stroke="var(--rule-strong)" />
    <path d="M40 60v14h100v14" stroke="var(--jade)" />
    <path d="M136 82l8 6-8 6" stroke="var(--jade)" />
    <path d="M40 88v14h84v14" stroke="var(--brass)" />
  {/if}
</svg>

<style>
  .scene {
    display: block;
    width: 100%;
    height: auto;
  }
</style>
