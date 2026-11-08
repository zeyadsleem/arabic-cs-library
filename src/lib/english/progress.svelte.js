import { englishCourses } from './data.js';

const STORAGE_KEY = 'english-progress/v1';
const RETRY_INTERVALS = [1, 2, 4, 8, 16];
const LAST_INTERVAL = 30;
const MAX_MASTERY = 6;

const pad = (n) => String(n).padStart(2, '0');
const dayKey = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const daysBetween = (from, to) =>
  Math.round((new Date(to) - new Date(from)) / 86400000);

function loadState() {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw);
    if (!value || typeof value !== 'object') return null;
    return value;
  } catch {
    return null;
  }
}

function saveState(state) {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* التخزين غير متاح — التقدم يبقى للجلسة الحالية */
  }
}

/**
 * تقدّم تعلّم الإنجليزية: نجوم الدروس، نقاط الخبرة، سلسلة الأيام،
 * ودرجة إتقان كل جملة (مراجعة متباعدة بدلالة الأيام).
 */
class EnglishProgress {
  stars = $state({});
  mastery = $state({});
  xp = $state(0);
  streak = $state(0);
  lastDay = $state('');
  loaded = $state(false);

  #courseById = new Map(englishCourses.map((course) => [course.id, course]));

  load() {
    if (this.loaded) return;
    const saved = loadState();
    if (saved) {
      this.stars = typeof saved.stars === 'object' ? saved.stars : {};
      this.mastery = typeof saved.mastery === 'object' ? saved.mastery : {};
      this.xp = Number.isInteger(saved.xp) ? saved.xp : 0;
      this.streak = Number.isInteger(saved.streak) ? saved.streak : 0;
      this.lastDay = typeof saved.lastDay === 'string' ? saved.lastDay : '';
    }
    this.loaded = true;
  }

  starsFor(courseId, lessonIndex) {
    return this.stars[`${courseId}/${lessonIndex}`] ?? 0;
  }

  isLessonUnlocked(courseId, lessonIndex) {
    return lessonIndex === 0 || this.starsFor(courseId, lessonIndex - 1) >= 1;
  }

  /** عدد النجوم المكتسبة في مسار كامل. */
  courseStars(courseId) {
    const course = this.#courseById.get(courseId);
    if (!course) return 0;
    return course.lessons.reduce(
      (total, _lesson, index) => total + this.starsFor(courseId, index),
      0
    );
  }

  get totalStars() {
    let total = 0;
    for (const course of englishCourses) total += this.courseStars(course.id);
    return total;
  }

  get maxStars() {
    const maxStarsCount = 3;
    return englishCourses.reduce(
      (total, course) => total + course.lessons.length * maxStarsCount,
      0
    );
  }

  /** عدد الجمل المتقنة (درجة إتقان ≥ 1) مع مستواها. */
  masteredLevels() {
    const byLevel = {};
    for (const [en, record] of Object.entries(this.mastery)) {
      if ((record?.m ?? 0) < 1) continue;
      const sentence = this.#sentenceLevel(en);
      if (sentence.level) byLevel[sentence.level] = (byLevel[sentence.level] || 0) + 1;
    }
    return byLevel;
  }

  #sentenceIndex = null;
  #sentenceLevel(en) {
    if (!this.#sentenceIndex) {
      this.#sentenceIndex = new Map();
      for (const course of englishCourses) {
        for (const lesson of course.lessons) {
          for (const sentence of lesson.sentences) {
            this.#sentenceIndex.set(sentence.en, sentence);
          }
        }
      }
    }
    return this.#sentenceIndex.get(en) || {};
  }

  /** جمل مستحقة للمراجعة: مضى عليها فاصل درجتها الحالية. */
  dueSentences(limit = 20, today = dayKey(new Date())) {
    const due = [];
    for (const [en, record] of Object.entries(this.mastery)) {
      const mastery = record?.m ?? 0;
      if (mastery < 1) continue;
      const interval =
        mastery >= MAX_MASTERY
          ? LAST_INTERVAL
          : (RETRY_INTERVALS[mastery - 1] ?? LAST_INTERVAL);
      if (daysBetween(record.seen, today) >= interval) {
        const sentence = this.#sentenceLevel(en);
        if (sentence.en) due.push(sentence);
      }
    }
    return due.sort((a, b) => a.level - b.level).slice(0, limit);
  }

  masteryOf(en) {
    return this.mastery[en]?.m ?? 0;
  }

  /** حفظ نتيجة درس: نجوم، نقاط، ودرجة إتقان أولية للجمل. */
  recordLesson(courseId, lessonIndex, sentenceKeys, correctFirstTry, total) {
    const ratio = total ? correctFirstTry / total : 0;
    const score = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.5 ? 1 : 0;
    const key = `${courseId}/${lessonIndex}`;
    const previous = this.stars[key] ?? 0;
    this.stars = { ...this.stars, [key]: Math.max(previous, score) };
    this.xp += correctFirstTry * 10 + (correctFirstTry === total && total ? 20 : 0);
    this.#applyMastery(sentenceKeys, correctFirstTry === total);
    this.#bumpStreak();
    this.#persist();
    return { score, previous };
  }

  /** حفظ نتيجة مراجعة: الصحيحة ترتقي بدرجة والخاطئة تعود للدرجة 1. */
  recordReview(correctKeys, wrongKeys) {
    const today = dayKey(new Date());
    const apply = (keys, promoted) => {
      for (const en of keys) {
        const current = this.mastery[en]?.m ?? 0;
        const mastery = promoted
          ? Math.min(current + 1, MAX_MASTERY)
          : Math.max(1, Math.min(current, 2));
        this.mastery = { ...this.mastery, [en]: { m: mastery, seen: today } };
      }
    };
    apply(correctKeys, true);
    apply(wrongKeys, false);
    this.xp += correctKeys.length * 5;
    this.#bumpStreak();
    this.#persist();
  }

  /** إتقان أولي للجمل عند إتمام درس (مستوى 1، وأعلى إن كان الدراسة بلا أخطاء). */
  #applyMastery(sentenceKeys, perfect) {
    const today = dayKey(new Date());
    for (const en of sentenceKeys) {
      const current = this.masteryOf(en);
      if (current >= 1) continue;
      this.mastery = {
        ...this.mastery,
        [en]: { m: perfect ? 2 : 1, seen: today },
      };
    }
  }

  #bumpStreak() {
    const today = dayKey(new Date());
    if (this.lastDay === today) return;
    const yesterday = dayKey(new Date(Date.now() - 86400000));
    this.streak = this.lastDay === yesterday ? this.streak + 1 : 1;
    this.lastDay = today;
  }

  #persist() {
    saveState({
      stars: this.stars,
      mastery: this.mastery,
      xp: this.xp,
      streak: this.streak,
      lastDay: this.lastDay,
    });
  }

  reset() {
    this.stars = {};
    this.mastery = {};
    this.xp = 0;
    this.streak = 0;
    this.lastDay = '';
    this.#persist();
  }
}

export const progress = new EnglishProgress();
