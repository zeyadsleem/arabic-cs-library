import { error } from '@sveltejs/kit';
import { englishCourseById, englishCourses } from '$lib/english/data.js';

export function entries() {
  return englishCourses.map((course) => ({ course: course.id }));
}

export function load({ params }) {
  const course = englishCourseById.get(params.course);
  if (!course) error(404, 'هذا المسار غير موجود');
  return { course };
}
