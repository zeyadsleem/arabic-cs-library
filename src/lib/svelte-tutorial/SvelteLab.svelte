<script>
  // Live Svelte lab: edit a component, compile it in the browser with the
  // official svelte/compiler, and mount the result in a sandboxed iframe.
  // The compiled module imports the Svelte runtime from esm.sh (pinned),
  // the same way the official playground needs network for its runtime.
  let { starter = '', solution = '', sourceUrl = '' } = $props();
  let code = $state(starter);
  let error = $state('');
  let srcdoc = $state('');
  let showSolution = $state(false);
  let timer; let mounted = $state(false);

  async function run() {
    try {
      const { compile } = await import('svelte/compiler');
      const { js, css } = compile(code, { generate: 'client', dev: false });
      const moduleCode = js.code.replaceAll("from 'svelte/internal/client'", "from 'https://esm.sh/svelte@5.20.0/internal/client'")
        .replaceAll('from "svelte/internal/client"', "from 'https://esm.sh/svelte@5.20.0/internal/client'")
        .replaceAll("from 'svelte/internal/disclose-version'", "from 'https://esm.sh/svelte@5.20.0/internal/disclose-version'")
        .replaceAll("from 'svelte'", "from 'https://esm.sh/svelte@5.20.0'");
      error = '';
      srcdoc = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>body{font-family:system-ui,sans-serif;padding:1rem}${css?.code ?? ''}</style></head><body><div id="app"></div><script type="module">
import { mount } from 'https://esm.sh/svelte@5.20.0';
${moduleCode.replace('export default function', 'function Component')}
mount(Component, { target: document.getElementById('app') });
<\/script></body></html>`;
    } catch (e) {
      error = String(e?.message ?? e);
    }
  }
  function edit(v) { code = v; clearTimeout(timer); timer = setTimeout(run, 600); }
  $effect(() => { mounted = true; run(); });
</script>

<section class="lab" aria-label="محرر Svelte الحي">
  <div class="bar">
    <strong>المحرر الحي</strong>
    <button type="button" onclick={run}>تشغيل</button>
    <button type="button" onclick={() => { code = starter; run(); }}>إعادة البداية</button>
    {#if solution}<button type="button" onclick={() => { showSolution = !showSolution; if (showSolution) { code = solution; run(); } }}>{showSolution ? 'إخفاء الحل' : 'عرض حل الكورس'}</button>{/if}
    {#if sourceUrl}<a href={sourceUrl} target="_blank" rel="noreferrer">الدرس الرسمي</a>{/if}
  </div>
  <textarea dir="ltr" lang="en" aria-label="شيفرة مكوّن Svelte" spellcheck="false" value={mounted ? code : ''} oninput={(e) => edit(e.currentTarget.value)}></textarea>
  {#if error}<p class="err" dir="ltr">{error}</p>{/if}
  <iframe title="نتيجة مكوّن Svelte" sandbox="allow-scripts" {srcdoc}></iframe>
</section>

<style>
  .lab { display: grid; gap: .5rem; margin: 1rem 0; }
  .bar { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; }
  .bar button, .bar a { min-height: 44px; padding: .4rem .8rem; }
  textarea { width: 100%; min-height: 220px; font-family: monospace; font-size: 14px; padding: .75rem; box-sizing: border-box; }
  iframe { width: 100%; min-height: 200px; border: 1px solid currentColor; background: white; }
  .err { color: #b00020; white-space: pre-wrap; }
</style>
