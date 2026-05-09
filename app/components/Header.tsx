"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm border-b">
      <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
        {/* Logo / Title */}
        <Link href="/">
          <h1 className="text-xl font-bold text-blue-600 cursor-pointer">
            GPA Calculator
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-4">
          {/* Home Button */}
          <Link href="/">
            <button className="px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition">
              🏠 Home
            </button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
