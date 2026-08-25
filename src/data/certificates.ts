export interface Certificate {
  id: string
  certificateNumber: string
  courseId: string
  courseSlug: string
  courseTitle: string
  studentName: string
  issueDate: string
  score: number
  totalQuestions: number
  passingPercentage: number
  status: "issued" | "pending"
}

export const certificates: Certificate[] = [
  {
    id: "certificate-react-node-001",

    certificateNumber:
      "SLP-2026-RN-000001",

    courseId:
      "course-react-node",

    courseSlug:
      "react-node-fundamentals",

    courseTitle:
      "React & Node.js Fundamentals",

    studentName:
      "Student Name",

    issueDate:
      "25 August 2026",

    score: 86,

    totalQuestions: 50,

    passingPercentage: 50,

    status: "issued",
  },
]