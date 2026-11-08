import english from '$lib/generated/english.json';

/** الدروس الإنجليزية المولَّدة من english-sentences.csv عبر scripts/build-english.mjs. */
export const englishCourses = english.courses;

/** مجموعات المراحل التي تتبعها مسارات الكتب: الترتيب يطابق خارطة التعلّم. */
export const englishStages = english.stages;

export const englishCourseById = new Map(
  englishCourses.map((course) => [course.id, course])
);

/** فهرس كل جملة بمفاتيحها للوصول السريع في صفحت التدرّب والمراجعة. */
export const sentenceIndex = (() => {
  const index = new Map();
  for (const course of englishCourses) {
    for (const lesson of course.lessons) {
      lesson.sentences.forEach((sentence, sentenceNumber) => {
        index.set(sentence.en, {
          ...sentence,
          book: lesson.book,
          courseId: course.id,
          lessonId: lesson.id,
          lessonIndex: lesson.index,
          id: `${lesson.id}#${sentenceNumber + 1}`,
        });
      });
    }
  }
  return index;
})();

export const allSentences = [...sentenceIndex.values()];

export const totalSentences = allSentences.length;

/** خلط ثابت النتيجة لكل استدعاء في الجلسة الواحدة. */
export function shuffled(list) {
  const items = list.slice();
  for (let i = items.length - 1; i > 0; i--) {
    const swap = Math.floor(Math.random() * (i + 1));
    [items[i], items[swap]] = [items[swap], items[i]];
  }
  return items;
}

const TOPIC_VARIANTS = [
  [/SQL|قواعد البيانات|الاستعلام|PostgreSQL/, 'databases'],
  [/المتصفح|الشبكات|الشبك/, 'networks'],
  [/تشفير|أمن/, 'security'],
  [/Go/, 'go'],
  [/OCaml|مفسّ/, 'languages'],
  [/رياض/, 'math'],
  [/بنى ال|الأشجار/, 'datastructures'],
  [/أنظمة التشغيل|أنظمة الحاسوب|بناء الحاسوب/, 'systems'],
  [/الويب|Hono|Better Auth|TanStack|JavaScript|AHA|أنماط/, 'web'],
  [/معماري/, 'architecture'],
  [/DevOps|النشر/, 'devops'],
  [/أدوات|الطرفية/, 'tools'],
  [/الادوات|الأدوات/, 'tools'],
];

/** صورة المشهد المناسبة لموضوع الجُمل مع رجوع إلى مشهد مرحلة المسار. */
export function topicVariant(topic, stage) {
  const found = TOPIC_VARIANTS.find(([pattern]) => pattern.test(topic || ''));
  return found ? found[1] : stage;
}
