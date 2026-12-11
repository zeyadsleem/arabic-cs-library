<script>
import { onMount } from 'svelte';
import { runInBrowser, formatInBrowser } from './browser-go.js';
import { base } from '$app/paths';
import CodeEditor from './CodeEditor.svelte';
import { compile, format, programBody, outputParts } from './playground.js';

let { examples = [], storageId, sourceUrl, onPrevious, onNext } = $props();

let files = $state([]);
let fileIndex = $state(0);
let status = $state('Edit the code, then press Run (عدّل الشيفرة ثم اضغط تشغيل).');
let error = $state('');
let events = $state([]);
let busy = $state(false);
let storageAvailable = $state(true);
let engine = $state('official');
let resetDialog = $state();
const engineKey = 'go-tour-ar:engine';
const hasEdits = $derived(files.some((file, index) => file.Content !== examples[index]?.Content));
let controller;
let timeout;
let generation = 0;
let mounted = false;

const playgroundService = import.meta.env.VITE_GO_PLAYGROUND_URL || `${base}/api/go`;
const storageKey = () => `go-tour-ar:v1:${storageId}`;

function cancel() {
  generation += 1;
  controller?.abort();
  clearTimeout(timeout);
  controller = undefined;
  busy = false;
}

function loadFiles() {
  files = examples.map((file) => ({ ...file }));
  fileIndex = 0;
  events = [];
  error = '';
  status = 'Edit the code, then press Run (عدّل الشيفرة ثم اضغط تشغيل).';
  try {
    const stored = localStorage.getItem(storageKey());
    if (!stored) return;
    const saved = JSON.parse(stored);
    if (
      Array.isArray(saved) &&
      saved.length === files.length &&
      saved.every(
        (file, index) =>
          file && file.Name === files[index].Name &&
          typeof file.Content === 'string' && file.Content.length <= 100_000
      )
    ) {
      files = saved;
    }
  } catch (cause) {
    console.warn('Could not restore Go Tour edits', cause);
    storageAvailable = false;
  }
}

function save() {
  try {
    localStorage.setItem(storageKey(), JSON.stringify(files));
  } catch (cause) {
    console.warn('Could not save Go Tour edits', cause);
    storageAvailable = false;
  }
}

function edit(value) {
  files = files.map((file, index) =>
    index === fileIndex ? { ...file, Content: value } : file
  );
  if (mounted) save();
}

function chooseEngine(value) {
  if (!['official', 'browser'].includes(value)) return;
  engine = value;
  try {
    localStorage.setItem(engineKey, value);
  } catch (cause) {
    console.warn('Could not save Go execution preference', cause);
    storageAvailable = false;
  }
}

function requestReset() {
  if (!hasEdits || busy) return;
  resetDialog.showModal();
  resetDialog.querySelector('[data-cancel-reset]')?.focus();
}

function reset() {
  if (!hasEdits || busy) { resetDialog.close(); return; }
  cancel();
  files = examples.map((file) => ({ ...file }));
  events = [];
  error = '';
  status = 'The original example was restored (تمت استعادة المثال الأصلي).';
  save();
  resetDialog.close();
}

async function execute(action) {
  if (busy || !files.length) return;
  const source = action === 'run' ? programBody(files) : files[fileIndex].Content;
  const selected = fileIndex;
  const snapshot = files[selected].Content;
  const token = ++generation;
  const request = new AbortController();
  controller = request;
  let expired = false;
  if (engine === 'official') {
    timeout = setTimeout(() => {
      expired = true;
      request.abort();
    }, 30_000);
  }
  busy = true;
  error = '';
  if (action === 'run') events = [];
  status = action === 'run' ? 'Compiling and running the program… (جارٍ تجميع البرنامج وتشغيله)' : 'Formatting the code… (جارٍ تنسيق الشيفرة)';
  const phase = (value) => {
    if (generation !== token) return;
    status = value === 'loading'
      ? 'Loading the local Go engine… (جارٍ تحميل محرك Go المحلي)'
      : action === 'run' ? 'Running the program in the browser… (جارٍ تشغيل البرنامج داخل المتصفح)' : 'Formatting the code… (جارٍ تنسيق الشيفرة)';
  };
  try {
    if (action === 'run') {
      const result = engine === 'browser'
        ? await runInBrowser(source, request.signal, phase)
        : await compile(source, request.signal, playgroundService);
      if (generation !== token) return;
      events = result.events;
      error = result.errors;
      status = result.errors
        ? 'The program could not be compiled. See the errors below (تعذّر تجميع البرنامج. راجع الأخطاء أدناه).'
        : result.exitCode !== 0
          ? `The program exited with code ${result.exitCode} (انتهى البرنامج برمز خروج ${result.exitCode}).`
          : 'Run complete (اكتمل التشغيل).';
      if (programBody(files) !== source) status += ' The results are for the code before your last edit (النتائج تخص الشيفرة قبل آخر تعديل).';
    } else {
      const formatted = engine === 'official'
        ? await format(source, request.signal, playgroundService)
        : await formatInBrowser(source, request.signal, phase);
      if (generation !== token) return;
      if (files[selected].Content !== snapshot) {
        status = 'The code changed while formatting; try again to keep your edits (تغيّرت الشيفرة أثناء التنسيق؛ أعد المحاولة للحفاظ على تعديلاتك).';
        return;
      }
      files = files.map((file, index) =>
        index === selected ? { ...file, Content: formatted } : file
      );
      save();
      status = 'Formatted with gofmt (تم التنسيق باستخدام gofmt).';
    }
  } catch (cause) {
    if (generation !== token) return;
    error =
      expired
        ? 'The connection timed out. Try again (انتهت مهلة الاتصال. حاول مجدداً).'
        : cause instanceof Error && cause.name !== 'AbortError'
          ? cause.message
          : 'The request was cancelled (أُلغي الطلب).';
    status = 'The operation did not complete (لم تكتمل العملية).';
  } finally {
    if (generation === token) {
      busy = false;
      controller = undefined;
      clearTimeout(timeout);
    }
  }
}

function adoptTranslationActions(event) {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest('.reader-content a[data-tour-action]');
  if (!link) return;
  const action = link.getAttribute('data-tour-action');
  if (action === 'modules') return;
  event.preventDefault();
  if (action === 'run') execute('run');
  else if (action === 'format') execute('format');
  else if (action === 'syntax') document.querySelector('.editor-host .cm-content')?.focus();
  else if (action === 'editor') document.querySelector('.editor-host .cm-content')?.focus();
  else if (action === 'previous' || action === 'next') {
    const target = action === 'next' ? onNext : onPrevious;
    if (target) target();
  }
}

function navigationKey(event) {
  if (resetDialog?.open) return;
  if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  if (event.key === 'PageDown') { event.preventDefault(); onNext?.(); }
  else if (event.key === 'PageUp') { event.preventDefault(); onPrevious?.(); }
}

onMount(() => {
  mounted = true;
  try {
    const preference = localStorage.getItem(engineKey);
    if (preference === 'browser' || preference === 'official') engine = preference;
  } catch (cause) {
    console.warn('Could not restore Go execution preference', cause);
    storageAvailable = false;
  }
  loadFiles();
  window.addEventListener('click', adoptTranslationActions);
  window.addEventListener('keydown', navigationKey);
  return () => {
    mounted = false;
    window.removeEventListener('click', adoptTranslationActions);
    window.removeEventListener('keydown', navigationKey);
    cancel();
  };
});

</script>

{#if files.length}
  <div class="lab">
    <div class="lab-toolbar">
      <label class="engine-label">Run with (التشغيل)
        <select aria-label="Go run engine (محرك تشغيل Go)" value={engine} onchange={(event) => chooseEngine(event.currentTarget.value)} disabled={busy}>
          <option value="official">Go Playground</option>
          <option value="browser">In the browser (داخل المتصفح)</option>
        </select>
      </label>
      <button class="run" disabled={busy} title="Shift+Enter" onclick={() => execute('run')}>
        ▶ Run (تشغيل)
      </button>
      <button disabled={busy} title="Ctrl+Enter or Cmd+Enter (Ctrl+Enter أو Cmd+Enter)" onclick={() => execute('format')}>
        Format (تنسيق)
      </button>
      <button disabled={!hasEdits || busy} onclick={requestReset}>Reset (استعادة الأصل)</button>
      {#if busy}
        <button onclick={() => {
          cancel();
            status = 'Execution cancelled (أُلغي التنفيذ).';
        }}>Cancel (إلغاء)</button>
      {/if}
      {#if !storageAvailable}<span class="lab-warning">Local storage is unavailable (التخزين المحلي غير متاح).</span>{/if}
    </div>

    {#if files.length > 1}
      <div class="file-tabs" role="group" aria-label="Program files (ملفات البرنامج)">
        {#each files as file, index}
          <button
            class:chosen={fileIndex === index}
            aria-pressed={fileIndex === index}
            onclick={() => (fileIndex = index)}>{file.Name}</button
          >
        {/each}
      </div>
    {/if}

    {#key `${storageId}:${fileIndex}`}
      <CodeEditor
        value={files[fileIndex].Content}
        onChange={edit}
        onRun={() => execute('run')}
        onFormat={() => execute('format')}
      />
    {/key}

    <div class="output-panel" aria-label="Run output (نتائج التنفيذ)">
      <p class="output-status" role="status">{status}</p>
      {#if error}<pre class="error" dir="ltr">{error}</pre>{/if}
      {#each events as event}
        {#each outputParts(event.message) as part}
          {#if part.type === 'image'}
            <img class="program-image" src={part.value} alt="The image the Go program produced (الصورة التي أنتجها برنامج Go)" />
          {:else}
            <pre class:error={event.kind === 'stderr'} dir="ltr">{part.value}</pre>
          {/if}
        {/each}
      {/each}
    </div>

    {#if sourceUrl}
      <p class="lab-source"><a href={sourceUrl} target="_blank" rel="noopener noreferrer">Source of this lesson in the original tour (مصدر هذا الدرس في الجولة الأصلية)</a></p>
    {/if}
  </div>
{:else}
  <p class="lab-empty">This lesson is read-only; try the example in the next lesson (هذا الدرس للقراءة فقط؛ جرّب المثال في الدرس التالي).</p>
{/if}

<dialog class="reset-dialog" bind:this={resetDialog} aria-labelledby="reset-dialog-title" aria-describedby="reset-dialog-description">
  <h2 id="reset-dialog-title">Restore the original example? (استعادة المثال الأصلي؟)</h2>
  <p id="reset-dialog-description">Your edits to this lesson's code are removed and the example returns to how the book has it. Your choice of run engine is kept (ستُحذف تعديلاتك على شيفرة هذا الدرس، ويعود المثال كما ورد في الكتاب. لا يتغيّر اختيارك لمحرك التشغيل).</p>
  <div class="reset-dialog__actions">
    <button type="button" class="button button--quiet" data-cancel-reset onclick={() => resetDialog.close()}>Cancel (إلغاء)</button>
    <button type="button" class="button" onclick={reset}>Restore the original code (استعادة الشيفرة الأصلية)</button>
  </div>
</dialog>

<style>
  .lab { display: flex; flex-direction: column; height: 100%; min-height: 0; min-width: 0; max-width: 100%; border: 1px solid #69727e; border-radius: 6px; overflow: hidden; }
  .engine-label { font-size: .8rem; display: flex; gap: .4rem; align-items: center; }
  .engine-label select { background: #202731; color: #f4f6f8; font: inherit; min-height: 36px; border: 1px solid #858b92; border-radius: 4px; }
  .lab-toolbar { padding: .55rem .7rem; display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; background: #202731; color: #f4f6f8; }
  .lab-toolbar button { min-height: 40px; border: 1px solid #858b92; border-radius: 4px; padding: .35rem .7rem; background: transparent; color: inherit; cursor: pointer; font: inherit; font-size: .85rem; }
  .lab-toolbar button:disabled { opacity: .45; cursor: not-allowed; }
  .lab-toolbar .run { background: #007f98; border-color: #007f98; color: white; }
  .lab-toolbar button:focus-visible { outline: 3px solid #00a9cb; outline-offset: 2px; }
  .lab-warning { margin-inline-start: auto; font-size: .8rem; color: #ffd7a8; }
  .file-tabs { display: flex; gap: .25rem; padding: .3rem .6rem; background: #282c34; color: #f4f6f8; direction: ltr; overflow: auto; }
  .file-tabs button { min-height: 34px; border: 1px solid transparent; border-radius: 3px; background: transparent; color: inherit; cursor: pointer; font: .8rem monospace; }
  .file-tabs .chosen { border-bottom-color: #56cce5; }
  .output-panel { background: #151b22; color: #e7edf4; padding: .8rem; flex: 0 1 26%; min-height: 80px; overflow: auto; }
  .output-status { margin: 0 0 .6rem; font-size: .82rem; }
  .output-panel pre { margin: 0; padding: 0; background: transparent; color: inherit; white-space: pre-wrap; overflow-wrap: anywhere; font: .82rem/1.7 'IBM Plex Mono', monospace; text-align: left; }
  .output-panel .error { color: #ffafae; }
  .program-image { max-width: 100%; image-rendering: pixelated; }
  .lab-source { margin: 0; padding: .5rem .8rem; font-size: .8rem; background: #202731; color: #cfd8e3; }
  .lab-empty { margin: 0; padding: 1.5rem 1rem; border: 1px dashed var(--rule-strong, #858585); border-radius: 6px; font-size: .9rem; }
  .reset-dialog { width: min(460px, calc(100vw - 2rem)); max-height: calc(100dvh - 2rem); padding: 1.5rem; overflow: auto; color: var(--ink); background: var(--surface); border: 1px solid var(--rule-strong); border-radius: var(--radius-sheet); box-shadow: var(--shadow-lift); }
  .reset-dialog::backdrop { background: #0007; }
  .reset-dialog h2 { font-family: var(--display); margin: 0 0 .75rem; font-size: 1.25rem; }
  .reset-dialog p { font-family: var(--ui); margin: 0; font-size: .95rem; line-height: 1.8; }
  .reset-dialog__actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .7rem; margin-top: 1.4rem; }
  .reset-dialog__actions .button { min-height: 44px; font-size: .9rem; line-height: 1.5; padding: .6rem .9rem; }
</style>
