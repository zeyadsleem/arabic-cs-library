import dns from 'node:dns';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dns.setDefaultResultOrder('ipv4first');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'content');
const sourceDir = path.join(root, 'content-src', 'patterns-dev');
const imageDir = path.join(root, 'static', 'images', 'patterns-dev');

const origin = 'https://www.patterns.dev';

const groups = {
  vanilla: 'أنماط JavaScript',
  react: 'أنماط React وNext.js',
  vue: 'أنماط Vue',
};

const get = async (url, attempts = 5) => {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return response;
    } catch (error) {
      if (attempt === attempts) throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
  }
  throw new Error(`تعذّر التحميل بعد ${attempts} محاولات: ${url}`);
};

import { convert } from './lib/patterns-dev-html.mjs';

const saveImage = async (src, name) => {
  const target = path.join(imageDir, `${name}.webp`);
  const local = `/images/patterns-dev/${name}.webp`;
  if (fs.existsSync(target)) return local;
  try {
    const response = await get(new URL(src, origin), 3);
    const buffer = Buffer.from(await response.arrayBuffer());
    const raw = path.join(imageDir, `${name}.raw`);
    fs.writeFileSync(raw, buffer);
    try {
      execFileSync(
        'magick',
        [
          'convert',
          raw,
          '-auto-orient',
          '-resize',
          '1400x1400>',
          '-strip',
          '-define',
          'webp:method=6',
          '-quality',
          '72',
          target,
        ],
        { stdio: 'ignore' }
      );
    } catch (error) {
      fs.writeFileSync(target, buffer);
    } finally {
      fs.rmSync(raw, { force: true });
    }
    return local;
  } catch (error) {
    console.warn(`تعذّر تنزيل صورة ${src}: ${error.message}`);
    return src;
  }
};

fs.mkdirSync(sourceDir, { recursive: true });
fs.mkdirSync(path.join(contentDir, 'patterns-dev'), { recursive: true });
fs.mkdirSync(imageDir, { recursive: true });

const pages = fs
  .readFileSync(path.join(sourceDir, 'pages.txt'), 'utf8')
  .split('\n')
  .map((line) => line.trim())
  .filter(Boolean);

const chapters = [];
let images = 0;

for (const page of pages) {
  const [group, slug = 'index'] = page.split('/');
  const response = await get(`${origin}/${page}`);
  const html = await response.text();
  fs.writeFileSync(path.join(sourceDir, `${group}--${slug}.html`), html);

  const start = html.indexOf('<article');
  const end = html.indexOf('</article>');
  if (start < 0 || end < 0) {
    throw new Error(`لم يُعثر على محتوى المقال في ${page}`);
  }
  const openTagEnd = html.indexOf('>', start);
  let article = html.slice(openTagEnd + 1, end);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim() || slug;

  article = article.replace(/<(style|script)[\s\S]*?<\/\1>/g, '');
  article = article.replace(/<header[\s\S]*?<\/header>/, '');

  const imageMeta = [];
  article = article.replace(/<img[^>]*>/g, (tag) => {
    const src = tag.match(/src="([^"]+)"/)?.[1];
    const alt = (tag.match(/alt="([^"]*)"/)?.[1] || '').trim();
    if (!src || /pages\/(about|home)\//.test(src) || /team member/i.test(alt)) {
      return '';
    }
    imageMeta.push({ src, alt, local: src });
    return ` IMAGE${imageMeta.length - 1}END `;
  });

  for (const [index, image] of imageMeta.entries()) {
    if (!image.src.startsWith('/')) continue;
    const name = `${group}-${slug}-${index}-${path
      .basename(image.src)
      .replace(/[^.\w]/g, '_')
      .replace(/\.\w+$/, '')}`;
    imageMeta[index].local = await saveImage(image.src, name);
    images += 1;
  }

  const markdown = convert(article, imageMeta);
  const sourceFile = path.join(sourceDir, 'markdown', `${group}--${slug}.md`);
  fs.mkdirSync(path.dirname(sourceFile), { recursive: true });
  fs.writeFileSync(
    sourceFile,
    `---\ntitle: ${title}\nlang: en\nsource: https://www.patterns.dev/${page}/\n---\n\n${markdown}\n`
  );

  const file = path.join(contentDir, 'patterns-dev', `${group}--${slug}.md`);
  const existing = fs.existsSync(file)
    ? fs.readFileSync(file, 'utf8')
    : '';
  if (!/lang: ar/.test(existing)) {
    fs.writeFileSync(
      file,
      `---\ntitle: ${title}\nlang: en\nsource: https://www.patterns.dev/${page}/\n---\n\n${markdown}\n`
    );
  }

  if (slug === 'index') {
    chapters.push({
      key: group,
      title: groups[group],
      titleAr: groups[group],
      sections: [],
    });
  }
  const chapter = chapters.find((item) => item.key === group);
  chapter.sections.push({
    slug: slug === 'index' ? 'index' : slug,
    title,
    order: chapter.sections.length,
  });
  console.log(`${page} → ${markdown.length} chars`);
}

const ordered = ['vanilla', 'react', 'vue']
  .map((group) => chapters.find((item) => item.key === group))
  .filter(Boolean);

fs.writeFileSync(
  path.join(contentDir, 'patterns-dev-structure.json'),
  JSON.stringify({ chapters: ordered }, null, 2)
);
console.log(
  `done: ${ordered.length} chapters, ${ordered.reduce(
    (sum, chapter) => sum + chapter.sections.length,
    0
  )} pages, ${images} images`
);
