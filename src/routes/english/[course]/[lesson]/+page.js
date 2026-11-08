import { error } from '@sveltejs/kit';
import { englishCourseById, englishCourses } from '$lib/english/data.js';

export function entries() {
  return englishCourses.flatMap((course) =>
    course.lessons.map((lesson) => ({ course: course.id, lesson: lesson.id }))
  );
}

export function load({ params }) {
  const course = englishCourseById.get(params.course);
  const lesson = course?.lessons.find((item) => item.id === params.lesson);
  if (!course || !lesson) error(404, 'هذا الدرس غير موجود');
  return { course, lesson };
}
