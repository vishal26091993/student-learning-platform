import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileQuestion,
  GraduationCap,
  Trophy,
} from "lucide-react"

import { Link } from "react-router-dom"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { exams } from "@/data/exams"

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

interface ExamResultSummary {
  score: number
  passed: boolean
  answers: Record<string, number>
}

function ExamsPage() {
  /*
   * Find completed exams from the current
   * frontend prototype session.
   *
   * Later this will come from:
   *
   * GET /api/student/exams
   */
  const completedExams = exams.filter((exam) => {
    const storedAttempt = sessionStorage.getItem(
      `exam-attempt-${exam.id}`
    )

    return Boolean(storedAttempt)
  })

  const availableExams = exams.filter((exam) => {
    const storedAttempt = sessionStorage.getItem(
      `exam-attempt-${exam.id}`
    )

    return !storedAttempt
  })

  /*
   * Calculate result summary
   */
  function getExamResult(
    examId: string
  ): ExamResultSummary | null {
    const exam = exams.find(
      (item) => item.id === examId
    )

    if (!exam) {
      return null
    }

    const storedAttempt =
      sessionStorage.getItem(
        `exam-attempt-${examId}`
      )

    if (!storedAttempt) {
      return null
    }

    try {
      const attempt = JSON.parse(
        storedAttempt
      ) as {
        answers: Record<string, number>
      }

      const answers =
        attempt.answers ?? {}

      const correctAnswers =
        exam.questions.filter(
          (question) =>
            answers[question.id] ===
            question.correctAnswer
        ).length

      const score =
        exam.questions.length > 0
          ? Math.round(
              (correctAnswers /
                exam.questions.length) *
                100
            )
          : 0

      return {
        score,
        passed:
          score >=
          exam.passingPercentage,
        answers,
      }
    } catch {
      return null
    }
  }

  return (
    <StudentDashboardLayout>

      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <section>

          <Badge
            variant="secondary"
            className="mb-3"
          >
            Assessment Center
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            My Exams
          </h1>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Complete course examinations, track your
            performance and earn certificates.
          </p>

        </section>

        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {/* Available */}
          <Card>

            <CardContent className="flex items-center gap-4 p-6">

              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">

                <FileQuestion className="size-5 text-primary" />

              </div>

              <div>

                <p className="text-sm text-muted-foreground">
                  Available Exams
                </p>

                <p className="text-2xl font-bold">
                  {availableExams.length}
                </p>

              </div>

            </CardContent>

          </Card>

          {/* Completed */}
          <Card>

            <CardContent className="flex items-center gap-4 p-6">

              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">

                <CheckCircle2 className="size-5 text-primary" />

              </div>

              <div>

                <p className="text-sm text-muted-foreground">
                  Completed
                </p>

                <p className="text-2xl font-bold">
                  {completedExams.length}
                </p>

              </div>

            </CardContent>

          </Card>

          {/* Passed */}
          <Card>

            <CardContent className="flex items-center gap-4 p-6">

              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">

                <Trophy className="size-5 text-primary" />

              </div>

              <div>

                <p className="text-sm text-muted-foreground">
                  Passed
                </p>

                <p className="text-2xl font-bold">
                  {
                    completedExams.filter(
                      (exam) =>
                        getExamResult(
                          exam.id
                        )?.passed
                    ).length
                  }
                </p>

              </div>

            </CardContent>

          </Card>

          {/* Certificates */}
          <Card>

            <CardContent className="flex items-center gap-4 p-6">

              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">

                <GraduationCap className="size-5 text-primary" />

              </div>

              <div>

                <p className="text-sm text-muted-foreground">
                  Certificate Eligible
                </p>

                <p className="text-2xl font-bold">
                  {
                    completedExams.filter(
                      (exam) =>
                        getExamResult(
                          exam.id
                        )?.passed
                    ).length
                  }
                </p>

              </div>

            </CardContent>

          </Card>

        </section>

        {/* Available Exams */}
        <section>

          <div className="mb-5">

            <h2 className="text-xl font-bold">
              Available examinations
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Examinations that are currently available for you.
            </p>

          </div>

          {availableExams.length === 0 ? (

            <Card>

              <CardContent className="flex min-h-64 flex-col items-center justify-center text-center">

                <div className="flex size-14 items-center justify-center rounded-full bg-muted">

                  <CheckCircle2 className="size-7 text-muted-foreground" />

                </div>

                <h3 className="mt-4 font-semibold">
                  All available exams completed
                </h3>

                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Great work! You have completed all the
                  examinations currently available to you.
                </p>

                <Link
                  to="/dashboard/certificates"
                  className="mt-5"
                >
                  <Button>
                    View certificates
                  </Button>
                </Link>

              </CardContent>

            </Card>

          ) : (

            <div className="space-y-4">

              {availableExams.map((exam) => (

                <Card
                  key={exam.id}
                  className="transition-shadow hover:shadow-md"
                >

                  <CardContent className="p-6">

                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                      {/* Exam information */}
                      <div className="flex items-start gap-4">

                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">

                          <FileQuestion className="size-6 text-primary" />

                        </div>

                        <div>

                          <div className="flex flex-wrap items-center gap-2">

                            <h3 className="font-semibold">
                              {exam.title}
                            </h3>

                            <Badge>
                              Available
                            </Badge>

                          </div>

                          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                            {exam.description}
                          </p>

                          {/* Exam metadata */}
                          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">

                            <span className="flex items-center gap-2">

                              <FileQuestion className="size-4" />

                              {exam.questions.length} Questions

                            </span>

                            <span className="flex items-center gap-2">

                              <Clock3 className="size-4" />

                              {exam.durationMinutes} Minutes

                            </span>

                            <span className="flex items-center gap-2">

                              <Trophy className="size-4" />

                              {exam.passingPercentage}% Passing

                            </span>

                          </div>

                        </div>

                      </div>

                      {/* Action */}
                      <div className="shrink-0">

                        <Link
                          to={`/exam/${exam.id}`}
                        >
                          <Button>

                            View examination

                            <ArrowRight className="ml-2 size-4" />

                          </Button>
                        </Link>

                      </div>

                    </div>

                  </CardContent>

                </Card>

              ))}

            </div>

          )}

        </section>

        {/* Completed Exams */}
        <section>

          <div className="mb-5">

            <h2 className="text-xl font-bold">
              Examination history
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Review your completed examination results.
            </p>

          </div>

          {completedExams.length === 0 ? (

            <Card>

              <CardContent className="flex min-h-52 flex-col items-center justify-center text-center">

                <div className="flex size-12 items-center justify-center rounded-full bg-muted">

                  <Clock3 className="size-6 text-muted-foreground" />

                </div>

                <h3 className="mt-4 font-semibold">
                  No completed exams
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Your completed examinations will appear here.
                </p>

              </CardContent>

            </Card>

          ) : (

            <div className="space-y-3">

              {completedExams.map((exam) => {

                const result =
                  getExamResult(exam.id)

                if (!result) {
                  return null
                }

                return (
                  <Card
                    key={exam.id}
                  >

                    <CardContent className="p-5">

                      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                        {/* Details */}
                        <div className="flex items-center gap-4">

                          <div
                            className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                              result.passed
                                ? "bg-emerald-100 dark:bg-emerald-950/40"
                                : "bg-red-100 dark:bg-red-950/40"
                            }`}
                          >

                            {result.passed ? (
                              <CheckCircle2 className="size-5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Trophy className="size-5 text-red-600 dark:text-red-400" />
                            )}

                          </div>

                          <div>

                            <h3 className="font-semibold">
                              {exam.title}
                            </h3>

                            <p className="mt-1 text-sm text-muted-foreground">
                              {exam.questions.length} Questions
                              {" • "}
                              {exam.durationMinutes} Minutes
                            </p>

                          </div>

                        </div>

                        {/* Result */}
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

                          <div className="text-left sm:text-right">

                            <p className="text-xs text-muted-foreground">
                              Score
                            </p>

                            <p
                              className={`text-xl font-bold ${
                                result.passed
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : "text-red-600 dark:text-red-400"
                              }`}
                            >
                              {result.score}%
                            </p>

                          </div>

                          <Badge
                            variant={
                              result.passed
                                ? "default"
                                : "destructive"
                            }
                            className={
                              result.passed
                                ? "bg-emerald-600 hover:bg-emerald-600"
                                : ""
                            }
                          >
                            {result.passed
                              ? "Passed"
                              : "Not Passed"}
                          </Badge>

                          <Link
                            to={`/exam/${exam.id}/result`}
                          >
                            <Button
                              variant="outline"
                              size="sm"
                            >
                              View result

                              <ArrowRight className="ml-2 size-4" />
                            </Button>
                          </Link>

                        </div>

                      </div>

                    </CardContent>

                  </Card>
                )
              })}

            </div>

          )}

        </section>

      </div>

    </StudentDashboardLayout>
  )
}

export default ExamsPage