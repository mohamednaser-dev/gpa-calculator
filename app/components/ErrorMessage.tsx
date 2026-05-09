"use client";

type Props = {
  message: string;
};

export default function ErrorMessage({ message }: Props) {
  if (!message) return null;

  return (
    <div className="w-full bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg text-center">
      {message}
    </div>
  );
}
