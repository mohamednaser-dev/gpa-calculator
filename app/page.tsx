"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomePage() {
  const router = useRouter();
  const [system, setSystem] = useState<4 | 5 | null>(null);

  const handleStart = () => {
    if (!system) return;

    // حفظ النظام في localStorage
    localStorage.setItem("gpaSystem", system.toString());

    // الانتقال لصفحة اختيار التفاصيل
    router.push("/system-select");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      {/* Welcome Text */}
      <h1 className="text-3xl font-bold mb-2 text-center">
        Welcome to GPA Calculator 🎓
      </h1>

      <p className="text-gray-600 mb-8 text-center">
        Choose your GPA system to start calculating your GPA easily
      </p>

      {/* GPA System Selection */}
      <div className="flex gap-4 mb-8">
        {/* GPA 4 */}
        <button
          onClick={() => setSystem(4)}
          className={`px-6 py-3 rounded-lg border transition ${
            system === 4
              ? "bg-blue-500 text-white"
              : "bg-white hover:bg-gray-100"
          }`}
        >
          GPA 4.0
        </button>

        {/* GPA 5 */}
        <button
          onClick={() => setSystem(5)}
          className={`px-6 py-3 rounded-lg border transition ${
            system === 5
              ? "bg-blue-500 text-white"
              : "bg-white hover:bg-gray-100"
          }`}
        >
          GPA 5.0
        </button>
      </div>

      {/* Start Button */}
      <button
        onClick={handleStart}
        disabled={!system}
        className={`px-8 py-3 rounded-lg text-white transition ${
          system
            ? "bg-green-500 hover:bg-green-600"
            : "bg-gray-300 cursor-not-allowed"
        }`}
      >
        Start 🚀
      </button>
    </div>
  );
}
