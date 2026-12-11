/**
 * Pure HTML-to-markdown conversion for the patterns.dev importer.
 *
 * Kept apart from scripts/import-patterns-dev.mjs so the conversion can be run
 * and tested without the network: the importer fetches every page, these
 * functions only see the HTML it already saved under content-src/patterns-dev.
 */

export const decode = (text) =>
  text
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

export const inline = (html) => {
  const spans = [];
  let out = html;
  out = out.replace(/<br\s*\/?>/g, ' ');
  out = out.replace(
    /<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g,
    (_, href, text) => `[${text.trim()}](${href})`
  );
  // Hold inline code aside before the generic tag strip below. A code span that
  // decodes to markup, `\`<div id="root">\`` for instance, otherwise looks like a
  // tag to that strip and comes out as an empty pair of backticks.
  out = out.replace(/<code[^>]*>([\s\S]*?)<\/code>/g, (_, code) => {
    spans.push(decode(code.replace(/<[^>]+>/g, '')));
    return `\u0000CODE${spans.length - 1}\u0000`;
  });
  out = out.replace(/<strong[^>]*>([\s\S]*?)<\/strong>/g, '**$1**');
  out = out.replace(/<b[^>]*>([\s\S]*?)<\/b>/g, '**$1**');
  out = out.replace(/<em[^>]*>([\s\S]*?)<\/em>/g, '*$1*');
  out = out.replace(/<i[^>]*>([\s\S]*?)<\/i>/g, '*$1*');
  out = out.replace(/<span[^>]*>([\s\S]*?)<\/span>/g, '$1');
  out = out.replace(/<[^>]+>/g, '');
  out = decode(out).replace(/\s+/g, ' ').trim();
  return out.replace(/\u0000CODE(\d+)\u0000/g, (_, index) => {
    const code = spans[Number(index)];
    const fence = code.includes('`') ? '``' : '`';
    return `${fence}${code}${fence}`;
  });
};

export const list = (html) => {
  const items = [];
  const regex = /<li[^>]*>([\s\S]*?)<\/li>/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const itemHtml = match[1];
    const nested = itemHtml.match(/<(ul|ol)[^>]*>([\s\S]*?)<\/\1>/);
    if (nested) {
      items.push(`- ${inline(itemHtml.replace(nested[0], ''))}`);
      items.push(list(nested[2]));
    } else {
      items.push(`- ${inline(itemHtml)}`);
    }
  }
  return items.filter(Boolean).join('\n');
};

export const toTable = (html) => {
  const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((row) =>
    [...row[1].matchAll(/<(t[hd])[^>]*>([\s\S]*?)<\/\1>/g)].map((cell) =>
      inline(cell[2])
    )
  );
  if (rows.length < 2) return '';
  const width = Math.max(...rows.map((cells) => cells.length));
  const pad = (cells) => [
    ...cells,
    ...Array.from({ length: width - cells.length }, () => ''),
  ];
  return [
    `| ${pad(rows[0]).join(' | ')} |`,
    `| ${Array.from({ length: width }, () => '---').join(' | ')} |`,
    ...rows.slice(1).map((cells) => `| ${pad(cells).join(' | ')} |`),
  ].join('\n');
};

export const languageMap = {
  js: 'javascript',
  jsx: 'javascript',
  javascript: 'javascript',
  ts: 'typescript',
  tsx: 'typescript',
  typescript: 'typescript',
  sh: 'bash',
  shell: 'bash',
  bash: 'bash',
  html: 'xml',
  xml: 'xml',
  svg: 'xml',
  css: 'css',
  scss: 'css',
  json: 'json',
  json5: 'json',
  py: 'python',
  python: 'python',
  sql: 'sql',
  yaml: 'yaml',
  yml: 'yaml',
  php: 'php',
  go: 'go',
  rust: 'rust',
  diff: 'diff',
};

export const detectLanguage = (code) => {
  const value = code.trim();
  if (!value) return '';
  if (/^<(\?xml|!DOCTYPE|html|svg)/i.test(value)) return 'xml';
  if (/^diff --git|^--- |\+\+\+ /m.test(value)) return 'diff';
  if (/^(\$\s|#!|\s*sudo |\s*apt |\s*npm |\s*npx |\s*curl |\s*git |\s*cd |\s*echo )/m.test(value))
    return 'bash';
  if (/^(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER)\b/im.test(value)) return 'sql';
  if (/\b(def |import \w+|print\(|self\.)/.test(value) && /:\s*\n\s+\S/.test(value))
    return 'python';
  if (/^[\w./-]+:\s/m.test(value) && /^\s{2,}\S/m.test(value) && !/[{};]/.test(value))
    return 'yaml';
  if (/\b(interface |type \w+ =|enum \w+)\b/.test(value)) return 'typescript';
  if (/\b(import |export |const |let |function |=>|document\.|console\.)/.test(value))
    return 'javascript';
  if (/^\s*[{[]/.test(value) && /[}\]]/.test(value)) return 'json';
  if (/\b(public|private|protected)\s+\w+|System\.out|#include/.test(value))
    return 'java';
  if (/package |func main|:= /m.test(value)) return 'go';
  return 'javascript';
};

export const convert = (html, images = []) => {
  const codeBlocks = [];
  const rest0 = html.replace(/<pre([^>]*)>([\s\S]*?)<\/pre>/g, (_, attrs, code) => {
    const raw = `${attrs} ${code}`;
    const found = raw.match(/language-([\w-]+)/)?.[1] || '';
    const cleaned = code
      .replace(/<span[^>]*user-select:none[^>]*>[\s\S]*?<\/span>/g, '')
      .replace(/<div class="token-line"[^>]*>/g, '\n')
      .replace(/<\/div>\s*<div class="token-line"[^>]*>/g, '\n')
      .replace(/<span class="line"[^>]*>/g, '\n')
      .replace(/<\/span>(?=\s*<span class="line")/g, '');
    const text = decode(
      cleaned.replace(/<[^>]+>/g, '').replace(/^\n+/, '').replace(/\s+$/, '')
    );
    const language = languageMap[found] || found || detectLanguage(text);
    codeBlocks.push({ language, text });
    return ` CODE${codeBlocks.length - 1}END `;
  });

  const rest = rest0.replace(
    / IMAGE(\d+)END /g,
    (match, index) => ` ![${images[Number(index)]?.alt || ''}](${images[Number(index)]?.local || ''}) `
  );

  const chunks = [];
  const segments = rest.split(/( CODE\d+END )/);
  const pattern =
    /<(h[1-6]|p|ul|ol|blockquote|table|figure)[^>]*>([\s\S]*?)<\/\1>|<hr\s*\/?>/g;

  for (const [index, segment] of segments.entries()) {
    if (index % 2 === 1) {
      const block = codeBlocks[Number(segment.match(/CODE(\d+)END/)[1])];
      chunks.push(`\`\`\`${block.language}\n${block.text}\n\`\`\``);
      continue;
    }

    const pushText = (text) => {
      const clean = text.replace(/CODE\d+END/g, '').trim();
      if (clean) chunks.push(inline(clean));
    };

    let cursor = 0;
    let match;
    while ((match = pattern.exec(segment)) !== null) {
      pushText(segment.slice(cursor, match.index));
      cursor = match.index + match[0].length;
      const tag = match[1];
      const inner = match[2] || '';
      if (tag === 'hr') {
        chunks.push('---');
      } else if (/^h[1-6]$/.test(tag)) {
        const level = Number(tag[1]);
        const id = inner.match(/id="([^"]+)"/)?.[1];
        chunks.push(
          `${'#'.repeat(Math.min(level, 4))} ${inline(inner)}${
            id ? ` {#${id}}` : ''
          }`
        );
      } else if (tag === 'p') {
        const value = inline(inner);
        if (value) chunks.push(value);
      } else if (tag === 'ul' || tag === 'ol') {
        const value = list(inner);
        if (value) chunks.push(value);
      } else if (tag === 'blockquote') {
        const value = inner
          .split(/\n{2,}/)
          .map((line) => `> ${inline(line)}`)
          .join('\n> ');
        if (value) chunks.push(value);
      } else if (tag === 'table') {
        const value = toTable(inner);
        if (value) chunks.push(value);
      } else if (tag === 'figure') {
        const caption = inner.match(
          /<figcaption[^>]*>([\s\S]*?)<\/figcaption>/
        );
        if (caption) chunks.push(`*${inline(caption[1])}*`);
      }
    }
    pushText(segment.slice(cursor));
  }

  return chunks.join('\n\n');
};
