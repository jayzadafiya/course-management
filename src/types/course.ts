export interface Course {
  id: string;
  name: string;
  code: string;
  description: string;
  credits: number;
  teacherId?: string;
  teacherName?: string;
  duration: string;
  startDate: string;
  endDate: string;
}

export interface CourseEnrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrollmentDate: string;
  status: "enrolled" | "completed" | "dropped";
}
