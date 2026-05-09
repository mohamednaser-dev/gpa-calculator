"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SystemBanner from "../components/SystemBanner";
export default function SystemSelectPage() {
  const router = useRouter();

  const [system, setSystem] = useState<4 | 5 | null>(null);
  const [numberOfCourses, setNumberOfCourses] = useState<number | "">("");

  useEffect(() => {
    const savedSystem = localStorage.getItem("gpaSystem");
    if (savedSystem === "4" || savedSystem === "5") {
      setSystem(Number(savedSystem) as 4 | 5);
    } else {
      router.push("/");
    }
  }, [router]);

  const handleContinue = () => {
    if (!numberOfCourses || numberOfCourses <= 0) return;

    localStorage.setItem("numberOfCourses", numberOfCourses.toString());

    router.push("/calculator");
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6 bg-gray-50">

      {/* Banner */}
      {system && <SystemBanner system={system} />}

      {/* Title */}
      <h1 className="text-2xl font-bold mb-6 text-center">
        إدخال عدد المواد 📚
      </h1>

      {/* Input */}
      <input
        type="number"
        placeholder="عدد المواد"
        value={numberOfCourses}
        onChange={(e) => setNumberOfCourses(Number(e.target.value))}
        className="border p-3 rounded-lg w-full max-w-sm mb-6"
      />

      {/* Button */}
      <button
        onClick={handleContinue}
        disabled={!numberOfCourses || numberOfCourses <= 0}
        className={`px-6 py-3 rounded-lg text-white transition ${
          numberOfCourses && numberOfCourses > 0
            ? "bg-green-500 hover:bg-green-600"
            : "bg-gray-300 cursor-not-allowed"
        }`}
      >
        Continue ➜
      </button>

    </div>
  );
}