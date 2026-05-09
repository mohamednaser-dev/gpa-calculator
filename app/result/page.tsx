"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import GPAResultCard from "../components/GPAResultCard";
import { calculateGPA } from "../lib/gpa-calculator";

type Course = {
  name: string;
  creditHours: number;
  grade: number;
};

export default function ResultPage() {
  const router = useRouter();

  const [gpa, setGpa] = useState<number>(0);
  const [totalHours, setTotalHours] = useState<number>(0);
  const [totalPoints, setTotalPoints] = useState<number>(0);

  useEffect(() => {
    const system = localStorage.getItem("gpaSystem");
    const coursesData = localStorage.getItem("courses");

    if (!system || !coursesData) {
      router.push("/");
      return;
    }

    const courses: Course[] = JSON.parse(coursesData);

    const result = calculateGPA(courses, Number(system) as 4 | 5);

    setGpa(result.gpa);
    setTotalHours(result.totalHours);
    setTotalPoints(result.totalPoints);
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-6">النتيجة النهائية 🎓</h1>

      <div className="w-full max-w-2xl">
        <GPAResultCard
          gpa={gpa}
          totalHours={totalHours}
          totalPoints={totalPoints}
        />
      </div>

      <button
        onClick={() => router.push("/")}
        className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        🏠 العودة للرئيسية
      </button>
    </div>
  );
}
