"use client";

import { useState } from "react";

type Course = {
  name: string;
  creditHours: number;
  grade: number;
};

type Props = {
  numberOfCourses: number;
  onSubmit: (courses: Course[]) => void;
};

export default function CourseForm({ numberOfCourses, onSubmit }: Props) {
  const [courses, setCourses] = useState<Course[]>(
    Array.from({ length: numberOfCourses }, () => ({
      name: "",
      creditHours: 0,
      grade: 0,
    })),
  );

  const handleChange = (
    index: number,
    field: keyof Course,
    value: string | number,
  ) => {
    const updated = [...courses];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setCourses(updated);
  };

  const handleSubmit = () => {
    const isValid = courses.every(
      (c) => c.name.trim() !== "" && c.creditHours > 0 && c.grade >= 0,
    );

    if (!isValid) {
      alert("Please fill all course data before calculating GPA");
      return;
    }

    onSubmit(courses);
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-semibold text-center">
        إدخال بيانات المواد 📚
      </h2>

      {/* Courses List */}
      <div className="flex flex-col gap-4">
        {courses.map((course, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg bg-white"
          >
            {/* اسم المادة */}
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">اسم المادة</label>
              <input
                type="text"
                placeholder="اكتب اسم المادة"
                value={course.name}
                onChange={(e) => handleChange(index, "name", e.target.value)}
                className="border p-2 rounded"
              />
            </div>

            {/* عدد الساعات */}
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">عدد الساعات</label>
              <input
                type="number"
                placeholder="مثال: 3"
                value={course.creditHours}
                onChange={(e) =>
                  handleChange(index, "creditHours", Number(e.target.value))
                }
                className="border p-2 rounded"
              />
            </div>

            {/* الدرجة */}
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600">الدرجة من 100</label>
              <input
                type="number"
                placeholder="مثال: 85"
                value={course.grade}
                onChange={(e) =>
                  handleChange(index, "grade", Number(e.target.value))
                }
                className="border p-2 rounded"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition"
      >
        Calculate GPA 🚀
      </button>
    </div>
  );
}
