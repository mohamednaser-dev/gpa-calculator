"use client";

type Props = {
  selected: 4 | 5 | null;
  onSelect: (value: 4 | 5) => void;
};

export default function GPASelector({ selected, onSelect }: Props) {
  return (
    <div className="flex flex-col items-center gap-4">

      {/* Title */}
      <h2 className="text-xl font-semibold">
        اختر نظام الـ GPA الخاص بك
      </h2>

      {/* Buttons */}
      <div className="flex gap-4">

        {/* GPA 4 */}
        <button
          onClick={() => onSelect(4)}
          className={`px-6 py-3 rounded-lg border transition ${
            selected === 4
              ? "bg-blue-500 text-white"
              : "bg-white hover:bg-gray-100"
          }`}
        >
          GPA 4.0
        </button>

        {/* GPA 5 */}
        <button
          onClick={() => onSelect(5)}
          className={`px-6 py-3 rounded-lg border transition ${
            selected === 5
              ? "bg-blue-500 text-white"
              : "bg-white hover:bg-gray-100"
          }`}
        >
          GPA 5.0
        </button>

      </div>

    </div>
  );
}