import type {
  ApiResponse,
  Exam,
  ExamAnswer,
  ExamAttempt,
  ExamResult,
} from "@/types/exam"

const API_BASE_URL = "http://localhost:5000/api"

function getAuthHeaders() {
  const token = localStorage.getItem("auth_token")

  return {
    "Content-Type": "application/json",
    ...(token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {}),
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...(options.headers ?? {}),
      },
    }
  )

  const data =
    (await response.json()) as ApiResponse<T>

  if (!response.ok || !data.success) {
    throw new Error(
      data.message ||
        "Something went wrong. Please try again."
    )
  }

  return data
}

/*
 * Get single exam
 */
export async function getExam(
  examId: number | string
): Promise<Exam> {
  const response =
    await apiRequest<Exam>(
      `/exams/${examId}`
    )

  return response.data
}

/*
 * Get exams for course
 */
export async function getCourseExams(
  courseId: number | string
): Promise<Exam[]> {
  const response =
    await apiRequest<Exam[]>(
      `/exams/course/${courseId}`
    )

  return response.data
}

/*
 * Start exam
 */
export async function startExam(
  examId: number | string
): Promise<ExamAttempt> {
  const response =
    await apiRequest<ExamAttempt>(
      `/exams/${examId}/start`,
      {
        method: "POST",
      }
    )

  return response.data
}

/*
 * Submit exam
 */
export async function submitExam(
  attemptId: number | string,
  answers: ExamAnswer[]
): Promise<ExamResult> {
  const response =
    await apiRequest<ExamResult>(
      `/exams/attempts/${attemptId}/submit`,
      {
        method: "POST",
        body: JSON.stringify({
          answers,
        }),
      }
    )

  return response.data
}

/*
 * Get exam attempts
 */
export async function getExamAttempts(
  examId: number | string
): Promise<ExamResult[]> {
  const response =
    await apiRequest<ExamResult[]>(
      `/exams/${examId}/attempts`
    )

  return response.data
}