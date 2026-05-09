"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SystemBanner from "../components/SystemBanner";
import CourseForm from "../components/CourseForm";
type Course = {
  name: string;
  creditHours: number;
  grade: number;
};

export default function CalculatorPage() {
  const router = useRouter();

  const [system, setSystem] = useState<4 | 5 | null>(null);
  const [numberOfCourses, setNumberOfCourses] = useState<number>(0);

  useEffect(() => {
    const savedSystem = localStorage.getItem("gpaSystem");
    const savedCourses = localStorage.getItem("numberOfCourses");

    if (!savedSystem || !savedCourses) {
      router.push("/");
      return;
    }

    setSystem(Number(savedSystem) as 4 | 5);
    setNumberOfCourses(Number(savedCourses));
  }, [router]);

  const handleSubmit = (courses: Course[]) => {
    // حفظ المواد
    localStorage.setItem("courses", JSON.stringify(courses));

    // الانتقال لصفحة النتيجة
    router.push("/result");
  };

  if (!system) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      {/* النظام الحالي */}
      <SystemBanner system={system} />

      {/* العنوان */}
      <h1 className="text-2xl font-bold mb-6 text-center">
        إدخال بيانات المواد 📚
      </h1>

      {/* الفورم */}
      <div className="w-full max-w-3xl">
        <CourseForm numberOfCourses={numberOfCourses} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
