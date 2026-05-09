"use client";

type Props = {
  gpa: number;
  totalHours: number;
  totalPoints: number;
};

export default function GPAResultCard({ gpa, totalHours, totalPoints }: Props) {
  return (
    <div className="w-full bg-white border rounded-xl shadow-md p-6 text-center">
      {/* Title */}
      <h2 className="text-2xl font-bold text-green-600 mb-4">
        Your GPA Result 🎓
      </h2>

      {/* GPA */}
      <div className="text-4xl font-extrabold text-blue-600 mb-6">
        {gpa.toFixed(2)}
      </div>

      {/* Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
        <div className="p-3 border rounded-lg">
          <p className="text-sm">Total Credit Hours</p>
          <p className="font-semibold text-lg">{totalHours}</p>
        </div>

        <div className="p-3 border rounded-lg">
          <p className="text-sm">Total Points</p>
          <p className="font-semibold text-lg">{totalPoints.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
