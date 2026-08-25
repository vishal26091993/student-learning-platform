export interface DashboardExam {
  id: string
  title: string
  course: string
  questions: number
  duration: string
  available: boolean
}

export interface DashboardCertificate {
  id: string
  title: string
  issuedOn: string
  certificateNumber: string
}

export const upcomingExams: DashboardExam[] = [
  {
    id: "exam-react-node",
    title: "React & Node.js Assessment",
    course: "React & Node.js Fundamentals",
    questions: 50,
    duration: "60 minutes",
    available: true,
  },
  {
    id: "exam-node",
    title: "Node.js Fundamentals Exam",
    course: "React & Node.js Fundamentals",
    questions: 30,
    duration: "45 minutes",
    available: false,
  },
]

export const certificates: DashboardCertificate[] = [
  {
    id: "certificate-react-node",
    title: "React & Node.js Fundamentals",
    issuedOn: "August 15, 2026",
    certificateNumber: "CERT-2026-0001",
  },
]