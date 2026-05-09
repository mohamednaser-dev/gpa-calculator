"use client";

type Props = {
  system: 4 | 5;
};

export default function SystemBanner({ system }: Props) {
  return (
    <div className="w-full bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-center">
      <h2 className="text-lg font-semibold text-blue-700">
        أنت الآن على نظام GPA = {system}
      </h2>

      <p className="text-sm text-gray-600 mt-1">
        سيتم حساب المعدل بناءً على نظام {system}.0
      </p>
    </div>
  );
}
