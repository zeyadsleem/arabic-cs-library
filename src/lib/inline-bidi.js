/**
 * A bare URL in Arabic prose is a neutral run. The page's right-to-left
 * direction takes the address's trailing slash and the punctuation around it
 * and lays them out the other way round, so "(https://example.org/a/)" renders
 * as "(/https://example.org/a)" - an address that does not exist - and a
 * sentence period after an address moves to the front of it.
 *
 * Wrapping the address in <bdi class="url"> isolates it the way code and
 * headings already are, and the punctuation that belongs to the sentence stays
 * outside the run. Parentheses the address opened itself stay inside it.
 */

const BARE_URL = /https?:\/\/[^\s<>"'`]+/g;
const CLOSING = { ')': '(', ']': '[', '}': '{' };
const TRAILING = /[.,;:!?)\]}>»،؛»]/;

const wrapAddresses = (text) =>
  text.replace(BARE_URL, (raw) => {
    let end = raw.length;
    while (end > 0 && TRAILING.test(raw[end - 1])) {
      const last = raw[end - 1];
      const open = CLOSING[last];
      if (open) {
        const rest = raw.slice(0, end - 1);
        const opens = rest.split(open).length - 1;
        const closes = rest.split(last).length - 1;
        // a paren the address opened itself belongs to the address
        if (closes < opens) break;
      }
      end -= 1;
    }
    const address = raw.slice(0, end);
    if (!/^https?:\/\/[^/?#]/.test(address)) return raw;
    return `<bdi class="url">${address}</bdi>${raw.slice(end)}`;
  });

/**
 * Isolate bare addresses in an HTML fragment that already carries its own
 * markup. Code, kbd, math and existing isolates are left alone.
 * @param {string} html
 * @returns {string}
 */
export function isolateUrls(html) {
  const parts = html.split(/(<[^>]*>)/);
  let skip = 0;
  let isolated = 0;
  return parts
    .map((part) => {
      if (part.startsWith('<')) {
        const tag = part.toLowerCase();
        if (/^<(pre|code|kbd|samp|script|style|math)\b/.test(tag)) skip += 1;
        else if (/^<\/(pre|code|kbd|samp|script|style|math)\s*>/.test(tag)) skip = Math.max(0, skip - 1);
        else if (/^<bdi[^>]*class="url"/.test(tag)) isolated += 1;
        else if (/^<\/bdi\s*>/.test(tag)) isolated = Math.max(0, isolated - 1);
        return part;
      }
      if (skip > 0 || isolated > 0 || !part.includes('://')) return part;
      return wrapAddresses(part);
    })
    .join('');
}

/**
 * The same isolation for plain text that will be rendered as HTML: the text is
 * escaped first, so a note can carry an address and nothing else can become
 * markup.
 * @param {string | null | undefined} text
 * @returns {string}
 */
export function isolateUrlsInText(text) {
  if (!text) return '';
  const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return wrapAddresses(escaped);
}
