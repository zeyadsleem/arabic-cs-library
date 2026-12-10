import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Strict RFC 4180 CSV parser (all fields are quoted in the source file). */
export function parseCsv(text) {
  const rows = [];
  let field = '';
  let row = [];
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field.replace(/\r$/, ''));
      field = '';
      if (row.some((cell) => cell !== '')) rows.push(row);
      row = [];
    } else {
      field += char;
    }
  }
  if (field !== '' || row.length) {
    row.push(field);
    if (row.some((cell) => cell !== '')) rows.push(row);
  }
  const [header, ...data] = rows;
  if (!header) throw new Error('english-sentences.csv is empty');
  return data.map((cells) =>
    Object.fromEntries(header.map((key, index) => [key, cells[index] ?? '']))
  );
}

/** Deterministic PRNG so exercise options are stable across builds. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LESSON_SIZE = 6;

/** عناوين المراحل للاعتماد عليها عند تجميع مسارات الكتب على المدرسة. */
const STAGE_META = {
  foundations: { title: 'التأسيس: التفكير البرمجي والخوارزميات', description: 'أساس البرمجة والخوارزميات ونظرية الحوسبة من كتب الموقع نفسها.' },
  tools: { title: 'أدوات المبرمج', description: 'جُمل من أدوات صُنّاع البرمجيات: الطرفية، غِت، التحرير، وبيئة العمل.' },
  math: { title: 'الرياضيات لعلوم الحاسوب', description: 'البرهان والتجميع والاحتمال بعبارات الكتب الأصلية.' },
  datastructures: { title: 'بنى البيانات', description: 'القوائم والأشجار والرسوم البيانية بلغة كتب بنى البيانات.' },
  systems: { title: 'الأنظمة: من البوابة إلى نظام التشغيل', description: 'نواة النظام والذاكرة والشيفرة الأصلية كما تُقرأ في كتب الأنظمة.' },
  go: { title: 'مسار لغة Go', description: 'جُمل من مراجع Go الرسمية وكتبها.' },
  javascript: { title: 'لغة JavaScript', description: 'أسلوب كتب جافاسكربت الأصلية.' },
  web: { title: 'تطوير الويب الكامل', description: 'أنماط الواجهة والمكدس الكامل والبنية بصياغة كتب الويب.' },
  networks: { title: 'الشبكات', description: 'البروتوكولات والطبقات والعناوين بلغة كتب الشبكات.' },
  databases: { title: 'قواعد البيانات والأداء', description: 'الاستعلامات والمؤشرات والأداء كما في كتب قواعد البيانات.' },
  languages: { title: 'لغات البرمجة: OCaml والتنفيذ', description: 'المفسّرات وOCaml وجافاسكربت بعبارات الكتب الأصلية.' },
  architecture: { title: 'معمارية البرمجيات', description: 'جُمل من كتب معمارية الأنظمة الكبرى وأنماط البرمجة.' },
  security: { title: 'الأمن والتشفير', description: 'التشفير وأمن الشبكات بعبارات كتبه الأصلية.' },
  devops: { title: 'هندسة DevOps', description: 'خطوط الإفراج والحاويات والمراقبة بلغة أدلة DevOps.' },
};

/** تقسيم جُمل الكتاب إلى دروس بحد أقصى LESSON_SIZE مرتّبة بمستوى الصعوبة. */
function chunkLessons(bookId, sentences, pools, rng) {
  const lessons = [];
  const items = sentences
    .slice()
    .sort((a, b) => Number(a.level) - Number(b.level));
  for (let start = 0; start < items.length; start += LESSON_SIZE) {
    const chunk = items.slice(start, start + LESSON_SIZE);
    const index = lessons.length;
    lessons.push({
      id: `${bookId}--${index + 1}`,
      book: bookId,
      index,
      sentences: chunk.map((row) => ({
        en: row.english,
        ar: row.arabic,
        level: Number(row.level),
        topic: row.topic,
      })),
      exercises: buildExercises(chunk, pools, rng),
    });
  }
  return lessons;
}

/** Build EN→AR and AR→EN multiple-choice items as flat {type, en, ar, options}. */
function buildExercises(chunk, { englishPool, arabicPool }, rng) {
  const exercises = [];
  for (const row of chunk) {
    exercises.push({
      type: 'en2ar',
      en: row.english,
      ar: row.arabic,
      options: pickOptions(row.arabic, arabicPool, rng),
    });
    exercises.push({
      type: 'ar2en',
      en: row.english,
      ar: row.arabic,
      options: pickOptions(row.english, englishPool, rng),
    });
  }
  return exercises;
}

function pickOptions(correct, pool, rng) {
  const picks = pool
    .filter((value) => value !== correct)
    .map((value) => ({ value, key: rng() }))
    .sort((a, b) => a.key - b.key)
    .map((entry) => entry.value)
    .slice(0, 3);
  return shuffle([correct, ...picks], rng);
}

/**
 * Fisher-Yates shuffle driven by the seeded rng. A comparator that returns
 * rng() - 0.5 gives a different order depending on the engine's sort
 * implementation, so the artifact could not be reproduced byte for byte.
 */
function shuffle(items, rng) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

const csvText = readFileSync(path.join(root, 'english-sentences.csv'), 'utf8');
const rows = parseCsv(csvText).filter((row) => row.book && row.book !== 'عام');

const booksMeta = JSON.parse(
  readFileSync(path.join(root, 'content', 'library.json'), 'utf8')
).books;
const bookById = new Map(booksMeta.map((book) => [book.id, book]));

const sentencesByBook = new Map();
for (const row of rows) {
  const list = sentencesByBook.get(row.book) || [];
  list.push(row);
  sentencesByBook.set(row.book, list);
}

const stageOrder = Array.from(
  new Set(booksMeta.filter((book) => sentencesByBook.has(book.id)).map((book) => book.stage))
).concat(
  Object.keys(STAGE_META).filter(
    (stage) => !booksMeta.some((book) => book.stage === stage && sentencesByBook.has(book.id))
  )
);

const stages = stageOrder
  .filter((stage) =>
    booksMeta.some((book) => book.stage === stage && sentencesByBook.has(book.id))
  )
  .map((stage) => ({
    id: stage,
    title: STAGE_META[stage]?.title || stage,
    description: STAGE_META[stage]?.description || '',
  }));

/** مسار واحد لكل كتاب: جُمله هو، مرتّبة بين مرحلته وسيرانه. */
const courses = [];
for (const stage of stageOrder) {
  const stageBooks = booksMeta
    .filter(
      (book) =>
        book.stage === stage && sentencesByBook.has(book.id) && sentencesByBook.get(book.id).length
    )
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

  for (const book of stageBooks) {
    const course = {
      id: book.id,
      stage,
      title: book.titleEn,
      titleAr: book.title,
      author: book.author,
      description: book.description,
      lessons: [],
    };

    const englishPool = [];
    const arabicPool = [];
    for (const row of sentencesByBook.get(book.id)) {
      englishPool.push(row.english);
      arabicPool.push(row.arabic);
    }

    const rng = mulberry32(
      ([...book.id].reduce((acc, char) => acc + char.charCodeAt(0), 0) * 2654435761) >>> 0
    );
    course.lessons = chunkLessons(
      book.id,
      sentencesByBook.get(book.id),
      { englishPool, arabicPool },
      rng
    );
    courses.push(course);
  }
}

let sentenceCount = 0;
for (const course of courses) {
  for (const lesson of course.lessons) sentenceCount += lesson.sentences.length;
}
if (sentenceCount !== rows.length) {
  throw new Error(`sentence mismatch: csv=${rows.length} output=${sentenceCount}`);
}

writeFileSync(
  path.join(root, 'src', 'lib', 'generated', 'english.json'),
  JSON.stringify({ stages, courses }, null, 2) + '\n'
);

console.log(`english: ${stages.length} stages, ${courses.length} book courses, ${courses.reduce((n, c) => n + c.lessons.length, 0)} lessons, ${sentenceCount} sentences`);
