import { Course } from "../types";

const GPA_SYSTEM_KEY = "gpaSystem";
const COURSES_KEY = "courses";
const NUMBER_OF_COURSES_KEY = "numberOfCourses";

/**
 * حفظ نظام الـ GPA (4 أو 5)
 */
export function saveGpaSystem(system: 4 | 5) {
  localStorage.setItem(GPA_SYSTEM_KEY, system.toString());
}

/**
 * جلب نظام الـ GPA
 */
export function getGpaSystem(): 4 | 5 | null {
  const value = localStorage.getItem(GPA_SYSTEM_KEY);
  if (value === "4" || value === "5") {
    return Number(value) as 4 | 5;
  }
  return null;
}

/**
 * حفظ المواد
 */
export function saveCourses(courses: Course[]) {
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
}

/**
 * جلب المواد
 */
export function getCourses(): Course[] {
  const data = localStorage.getItem(COURSES_KEY);
  return data ? JSON.parse(data) : [];
}

/**
 * حفظ عدد المواد
 */
export function saveNumberOfCourses(count: number) {
  localStorage.setItem(NUMBER_OF_COURSES_KEY, count.toString());
}

/**
 * جلب عدد المواد
 */
export function getNumberOfCourses(): number {
  const value = localStorage.getItem(NUMBER_OF_COURSES_KEY);
  return value ? Number(value) : 0;
}

/**
 * مسح كل البيانات (Reset App)
 */
export function clearStorage() {
  localStorage.removeItem(GPA_SYSTEM_KEY);
  localStorage.removeItem(COURSES_KEY);
  localStorage.removeItem(NUMBER_OF_COURSES_KEY);
}
