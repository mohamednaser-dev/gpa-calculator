type Course = {
  name: string;
  creditHours: number;
  grade: number;
};

type GPA_System = 4 | 5;

/**
 * تحويل الدرجة إلى GPA Point
 * أي درجة أقل من 60 = 0 نهائيًا
 */
export function convertToGradePoint(grade: number, system: GPA_System): number {
  // ❌ Fail rule (مهم)
  if (grade < 60) return 0;

  // 🎯 A
  if (grade >= 90) return system;

  // 🎯 B
  if (grade >= 80) return system * 0.75;

  // 🎯 C
  if (grade >= 70) return system * 0.5;

  // 🎯 D (60 - 69)
  return system * 0.25;
}

/**
 * حساب GPA النهائي
 */
export function calculateGPA(courses: Course[], system: GPA_System) {
  let totalPoints = 0;
  let totalHours = 0;

  for (const course of courses) {
    const gradePoint = convertToGradePoint(course.grade, system);

    // 🎯 لو 0 → الناتج النهائي 0 مع الساعات
    totalPoints += gradePoint * course.creditHours;
    totalHours += course.creditHours;
  }

  return {
    gpa: totalHours ? totalPoints / totalHours : 0,
    totalPoints,
    totalHours,
  };
}
