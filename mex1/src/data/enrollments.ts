type Enrollment = {
  courseId: number;
  progress: number;
};

const enrollmentsByEmail: Record<string, Enrollment[]> = {
  "student@example.com": [
    { courseId: 1, progress: 65 },
    { courseId: 2, progress: 32 },
    { courseId: 3, progress: 100 },
    { courseId: 4, progress: 100 },
  ],

  "student2@example.com": [
    { courseId: 5, progress: 20 },
    { courseId: 7, progress: 0 },
  ],
};

export function getUserEnrollments(email: string): Enrollment[] {
  return enrollmentsByEmail[email.toLowerCase()] ?? [];
}