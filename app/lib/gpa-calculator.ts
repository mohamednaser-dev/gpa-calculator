type Course = {
  name: string;
  creditHours: number;
  grade: number; // من 100
};

type GPA_System = 4 | 5;

/**
 * تحويل الدرجة إلى GPA Point (نظام خطي جديد)
 * أقل من 60 = 0
 * 60 = 1.0
 * كل +1 درجة = +0.1
 * 100 = 5.0
 */
export function convertToGradePoint(grade: number, system: GPA_System): number {
  // ❌ Fail rule
  if (grade < 60) return 0;

  // 🎯 Linear scale
  const point = 1 + (grade - 60) * 0.1;

  // 🔒 منع تجاوز الحد الأعلى للنظام
  return Math.min(point, system);
}

/**
 * حساب GPA النهائي
 */
export function calculateGPA(courses: Course[], system: GPA_System) {
  let totalPoints = 0;
  let totalHours = 0;

  courses.forEach((course) => {
    const gradePoint = convertToGradePoint(course.grade, system);

    totalPoints += gradePoint * course.creditHours;
    totalHours += course.creditHours;
  });

  return {
    gpa: totalHours ? totalPoints / totalHours : 0,
    totalPoints,
    totalHours,
  };
}
