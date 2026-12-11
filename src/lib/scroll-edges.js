/**
 * Fade the edge of a sideways scroller that still has content behind it.
 *
 * A scroll container that quietly clips looks broken: the reader sees a word
 * cut in half and no sign that anything is scrollable. This action watches the
 * real overflow (scrollLeft against scrollWidth, resolved for the writing
 * direction) and puts `scroll-edge--more-start` / `scroll-edge--more-end` on the
 * element, which library.css turns into a fade on that edge. The class is only
 * there when there is something to scroll to, and it flips as the reader
 * scrolls, so the fade never lies about the content.
 *
 * The action goes on a container and picks up every table inside it, plus any
 * element marked `data-scroll-edge` (the home filter bar, the glossary table),
 * and every formula (a long one scrolls inside its own box). Content injected
 * with {@html} is picked up again through a MutationObserver, and a
 * ResizeObserver re-checks when fonts or images change a column's width.
 *
 * A couple of pixels of difference is rounding, not content: `minOverflow` keeps
 * the fade off boxes that do not really hide anything.
 *
 * @param {HTMLElement} node
 * @param {{ selector?: string, minOverflow?: number }} [options]
 */
export function scrollEdges(node, options = {}) {
  // A display formula scrolls inside its own box; the .katex inside it is
  // stretched to the full width and does not scroll, so only the wrapper is
  // watched. Masking the inner copy would hide the end of the formula.
  const selector =
    options.selector ??
    'table, [data-scroll-edge], .katex-display, .katex:not(.katex-display .katex)';
  let minOverflow = options.minOverflow ?? 2;
  /** @type {Map<HTMLElement, () => void>} */
  const handlers = new Map();

  const sync = (element) => {
    const max = element.scrollWidth - element.clientWidth;
    const rtl = getComputedStyle(element).direction === 'rtl';
    const offset = rtl ? -element.scrollLeft : element.scrollLeft;
    element.classList.toggle(
      'scroll-edge--more-start',
      max > minOverflow && offset > 1
    );
    element.classList.toggle(
      'scroll-edge--more-end',
      max > minOverflow && offset < max - 1
    );
  };

  const resize = new ResizeObserver((entries) => {
    for (const entry of entries) sync(/** @type {HTMLElement} */ (entry.target));
  });

  const attach = (element) => {
    if (handlers.has(element)) return;
    const handler = () => sync(element);
    handlers.set(element, handler);
    element.addEventListener('scroll', handler, { passive: true });
    resize.observe(element);
    sync(element);
  };

  const scan = () => {
    if (node.matches(selector)) attach(node);
    for (const element of node.querySelectorAll(selector)) {
      attach(/** @type {HTMLElement} */ (element));
    }
  };

  const mutation = new MutationObserver(scan);
  mutation.observe(node, { childList: true, subtree: true });

  const onResize = () => {
    for (const element of handlers.keys()) sync(element);
  };
  window.addEventListener('resize', onResize);

  scan();

  return {
    update(next = {}) {
      minOverflow = next.minOverflow ?? minOverflow;
      if (
        (next.selector ??
          'table, [data-scroll-edge], .katex-display, .katex:not(.katex-display .katex)') === selector
      ) {
        for (const element of handlers.keys()) sync(element);
        return;
      }
      for (const [element, handler] of handlers) {
        element.removeEventListener('scroll', handler);
        resize.unobserve(element);
      }
      handlers.clear();
      scan();
    },
    destroy() {
      mutation.disconnect();
      resize.disconnect();
      window.removeEventListener('resize', onResize);
      for (const [element, handler] of handlers) {
        element.removeEventListener('scroll', handler);
      }
      handlers.clear();
    }
  };
}
