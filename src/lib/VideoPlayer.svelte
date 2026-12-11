<script>
  import { withBasePath } from '$lib/html.js';

  let { video, title } = $props();

  const src = $derived(withBasePath(video.src));
  const poster = $derived(video.poster ? withBasePath(video.poster) : undefined);
  const captions = $derived(video.captions ? withBasePath(video.captions) : null);
</script>

<figure class="video-block" dir="rtl">
  {#if video.label}
    <figcaption class="video-block__label">{video.label}</figcaption>
  {/if}

  <div class="video-block__frame">
    <video
      class="video-block__player"
      controls
      playsinline
      preload="metadata"
      {poster}
      aria-label={video.title || title || video.label}
    >
      <source {src} type="video/mp4" />
      {#if captions}
        <track
          kind="captions"
          src={captions}
          srclang="ar"
          label="العربية"
          default
        />
      {/if}
      <p class="video-block__fallback">
        Your browser cannot play the video (متصفحك لا يشغّل الفيديو). <a href={src}>Download the file (نزّل الملف)</a>.
      </p>
    </video>
  </div>

  <div class="video-block__foot">
    {#if video.duration}<span>{video.duration}</span>{/if}
    {#if video.note}<span>{video.note}</span>{/if}
    {#if captions}
      <a href={captions} download>Full transcript (النصّ الكامل)</a>
    {/if}
  </div>
</figure>
