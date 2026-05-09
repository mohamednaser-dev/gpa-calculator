type GPA_System = 4 | 5;

type GradeRange = {
  min: number;
  max: number;
  point4: number;
  point5: number;
};

/**
 * جدول تحويل الدرجات من 100 إلى GPA
 */
const gradingTable: GradeRange[] = [
  { min: 90, max: 100, point4: 4.0, point5: 5.0 },
  { min: 80, max: 89, point4: 3.0, point5: 4.0 },
  { min: 70, max: 79, point4: 2.0, point5: 3.0 },
  { min: 60, max: 69, point4: 1.0, point5: 2.0 },
  { min: 0, max: 59, point4: 0.0, point5: 0.0 },
];

/**
 * تحويل درجة من 100 إلى GPA حسب النظام (4 أو 5)
 */
export function getGradePoint(grade: number, system: GPA_System): number {
  const range = gradingTable.find((r) => grade >= r.min && grade <= r.max);

  if (!range) return 0;

  return system === 4 ? range.point4 : range.point5;
}
