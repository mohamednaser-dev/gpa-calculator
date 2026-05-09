"use client";

type Props = {
  disabled: boolean;
  onClick: () => void;
};

export default function SubmitButton({ disabled, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full py-3 rounded-lg text-white font-semibold transition ${
        disabled
          ? "bg-gray-300 cursor-not-allowed"
          : "bg-green-500 hover:bg-green-600"
      }`}
    >
      Calculate GPA 🚀
    </button>
  );
}
