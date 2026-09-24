export interface ExamOption {
  id: number
  text: string
  isCorrect?: boolean
}

export interface ExamQuestion {
  id: number
  question: string
  questionType: "single_choice" | "multiple_choice" | "true_false"
  marks: number
  negativeMarks: number
  sortOrder: number
  options: ExamOption[]
}

export interface Exam {
  id: number
  courseId: number
  title: string
  description: string | null
  durationMinutes: number
  totalMarks: number
  passPercentage: number
  maxAttempts: number
  status: "draft" | "published" | "archived"
  totalQuestions: number
  questions: ExamQuestion[]
}

export interface ExamAttempt {
  attemptId: number
  examId: number
  attemptNumber: number
  startedAt?: string
  durationMinutes: number
  totalQuestions: number
  totalMarks: number
}

export interface ExamAnswer {
  questionId: number
  selectedOptionId: number
}

export interface ExamResult {
  attemptId: number
  examId: number
  attemptNumber: number
  totalQuestions: number
  attemptedQuestions: number
  correctAnswers: number
  wrongAnswers: number
  totalMarks: number
  obtainedMarks: number
  percentage: number
  passPercentage: number
  result: "pending" | "passed" | "failed"
  status: "in_progress" | "submitted" | "expired" | "cancelled"
  submittedAt?: string
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}