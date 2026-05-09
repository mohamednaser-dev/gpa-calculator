export type GPA_System = 4 | 5;

export type Course = {
  name: string;
  creditHours: number;
  grade: number; // من 100
};

export type GPAResult = {
  gpa: number;
  totalHours: number;
  totalPoints: number;
};

export type AppState = {
  system: GPA_System | null;
  courses: Course[];
  result: GPAResult | null;
};