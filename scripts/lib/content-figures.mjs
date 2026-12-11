/**
 * Books whose figures arrive as a bare image with the caption in its alt text.
 *
 * The introtcs import kept the caption in the image's `alt` and the figure
 * anchor in a `{#label}`, so every figure reached the reader as an unlabelled
 * picture: the caption was announced by a screen reader and shown to nobody.
 * A book joins this set once its markdown follows that shape. The other books
 * carry their caption in a paragraph of its own after the image, and wrapping
 * them here would print the same caption twice.
 */
export const FIGURE_BOOKS = new Set(['introtcs']);

/**
 * True when the text names a file rather than describing a picture. The imports
 * that read the book's HTML wrote the image path into the alt, so a path there
 * is a caption that was never written, not a caption to print.
 * @param {string} text @returns {boolean}
 */
function namesAFile(text) {
  return /\.(?:png|jpe?g|gif|svg|webp|avif|bmp|tiff?)$/i.test(text.trim());
}

/**
 * Render a paragraph that holds nothing but an image as a figure: the anchor
 * moves from the image to the figure, so a cross-reference lands on the whole
 * picture, and the caption leaves the alt text and becomes visible.
 *
 * The caption is rendered from the image's own children, not from its alt
 * string: the alt is flattened to text and loses every formula in it, which in
 * this book is most of them.
 *
 * An image whose alt names a file has no caption in the repository yet; it
 * keeps an empty alt (announcing `/images/…-2.webp` helps no one) and is
 * reported so the build can count the captions still to be written.
 *
 * @param {import('markdown-it')} markdown
 * @param {Set<string>} books book ids whose pages follow the shape
 * @returns {{figures: number, captions: number, uncaptioned: string[]}}
 */
export function installFigures(markdown, books = FIGURE_BOOKS) {
  const totals = { figures: 0, captions: 0, uncaptioned: [] };
  markdown.core.ruler.push('book_figures', (state) => {
    if (!books.has(state.env?.book)) return;
    const tokens = state.tokens;
    for (let index = 0; index < tokens.length; index += 1) {
      if (tokens[index].type !== 'paragraph_open') continue;
      const inline = tokens[index + 1];
      const close = tokens[index + 2];
      if (inline?.type !== 'inline' || !inline.children || close?.type !== 'paragraph_close') continue;
      const images = inline.children.filter((token) => token.type === 'image');
      if (images.length !== 1) continue;
      const image = images[0];
      const rest = inline.children.filter(
        (token) => token !== image && !(token.type === 'text' && token.content.trim() === '')
      );
      if (rest.length) continue;
      const src = image.attrGet('src');
      if (!src) continue;
      const id = image.attrGet('id');
      const title = image.attrGet('title');
      const children = image.children ?? [];
      const alt = markdown.renderer.renderInlineAsText(children, markdown.options, state.env).trim();
      const caption = alt && !namesAFile(alt) ? markdown.renderer.renderInline(children, markdown.options, state.env).trim() : '';
      const escape = markdown.utils.escapeHtml;
      const imageHtml =
        `<img src="${escape(src)}" alt="${caption ? escape(alt) : ''}"` +
        (title ? ` title="${escape(title)}"` : '') +
        '>';
      const figure =
        `<figure${id ? ` id="${escape(id)}"` : ''}>${imageHtml}` +
        (caption ? `\n<figcaption>${caption}</figcaption>` : '') +
        '</figure>';
      totals.figures += 1;
      if (caption) totals.captions += 1;
      else if (id) totals.uncaptioned.push(id);
      const block = new state.Token('html_block', '', 0);
      block.content = figure;
      block.block = true;
      block.map = [inline.map[0], inline.map[1]];
      tokens.splice(index, 3, block);
    }
  });
  return totals;
}
