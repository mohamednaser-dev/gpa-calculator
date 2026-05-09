type Course = {
  name: string;
  creditHours: number;
  grade: number;
};

/**
 * التحقق من صحة مادة واحدة
 */
export function validateCourse(course: Course): string | null {
  if (!course.name || course.name.trim() === "") {
    return "اسم المادة مطلوب";
  }

  if (course.creditHours <= 0) {
    return "عدد الساعات يجب أن يكون أكبر من 0";
  }

  if (course.grade < 0 || course.grade > 100) {
    return "الدرجة يجب أن تكون بين 0 و 100";
  }

  return null;
}

/**
 * التحقق من كل المواد
 */
export function validateCourses(courses: Course[]): string | null {
  if (!courses || courses.length === 0) {
    return "لا توجد مواد لإجراء الحساب";
  }

  for (let i = 0; i < courses.length; i++) {
    const error = validateCourse(courses[i]);
    if (error) {
      return `المادة رقم ${i + 1}: ${error}`;
    }
  }

  return null;
}

/**
 * هل البيانات صالحة للحساب؟
 */
export function isValidCourses(courses: Course[]): boolean {
  return validateCourses(courses) === null;
}
