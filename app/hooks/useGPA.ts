"use client";

import { useState, useEffect } from "react";
import { calculateGPA } from "../lib/gpa-calculator";

type Course = {
  name: string;
  creditHours: number;
  grade: number;
};

type GPA_System = 4 | 5;

export default function useGPA() {
  const [system, setSystem] = useState<GPA_System | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [gpa, setGpa] = useState<number>(0);
  const [totalHours, setTotalHours] = useState<number>(0);
  const [totalPoints, setTotalPoints] = useState<number>(0);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedSystem = localStorage.getItem("gpaSystem");
    const savedCourses = localStorage.getItem("courses");

    if (savedSystem) {
      setSystem(Number(savedSystem) as GPA_System);
    }

    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    }
  }, []);

  // حفظ البيانات
  const saveCourses = (data: Course[]) => {
    setCourses(data);
    localStorage.setItem("courses", JSON.stringify(data));
  };

  const saveSystem = (value: GPA_System) => {
    setSystem(value);
    localStorage.setItem("gpaSystem", value.toString());
  };

  // حساب GPA
  const calculate = () => {
    if (!system || courses.length === 0) return;

    const result = calculateGPA(courses, system);

    setGpa(result.gpa);
    setTotalHours(result.totalHours);
    setTotalPoints(result.totalPoints);
  };

  // Reset التطبيق
  const reset = () => {
    setSystem(null);
    setCourses([]);
    setGpa(0);
    setTotalHours(0);
    setTotalPoints(0);
    localStorage.clear();
  };

  return {
    system,
    courses,
    gpa,
    totalHours,
    totalPoints,
    saveCourses,
    saveSystem,
    calculate,
    reset,
  };
}
