"use client";

type Course = {
  name: string;
  creditHours: number;
  grade: number; // من 100
};

type Props = {
  index: number;
  course: Course;
  onChange: (
    index: number,
    field: keyof Course,
    value: string | number,
  ) => void;
};

export default function CourseRow({ index, course, onChange }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 border rounded-lg bg-white">
      {/* Course Name */}
      <input
        type="text"
        placeholder="اسم المادة"
        value={course.name}
        onChange={(e) => onChange(index, "name", e.target.value)}
        className="border p-2 rounded"
      />

      {/* Credit Hours */}
      <input
        type="number"
        placeholder="عدد الساعات"
        value={course.creditHours}
        onChange={(e) => onChange(index, "creditHours", Number(e.target.value))}
        className="border p-2 rounded"
      />

      {/* Grade */}
      <input
        type="number"
        placeholder="الدرجة من 100"
        value={course.grade}
        onChange={(e) => onChange(index, "grade", Number(e.target.value))}
        className="border p-2 rounded"
      />
    </div>
  );
}
