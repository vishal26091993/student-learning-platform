import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock3,
  FileQuestion,
  Home,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react"

import {
  Link,
  useParams,
} from "react-router-dom"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

import { exams } from "@/data/exams"

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

interface ExamAttemptData {
  answers: Record<string, number>
  reviewQuestions: string[]
  remainingSeconds: number
}

function ExamResultPage() {
  const { examId } = useParams()

  const exam = exams.find(
    (item) => item.id === examId
  )

  /*
   * Exam not found
   */
  if (!exam) {
    return (
      <StudentDashboardLayout>

        <div className="flex min-h-[60vh] items-center justify-center">

          <div className="text-center">

            <h1 className="text-2xl font-bold">
              Exam not found
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              The requested examination could not be found.
            </p>

            <Link
              to="/dashboard"
              className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
            >
              Back to dashboard
            </Link>

          </div>

        </div>

      </StudentDashboardLayout>
    )
  }

  /*
   * Get submitted attempt
   */
  let attempt: ExamAttemptData = {
    answers: {},
    reviewQuestions: [],
    remainingSeconds:
      exam.durationMinutes * 60,
  }

  try {
    const storedAttempt =
      sessionStorage.getItem(
        `exam-attempt-${exam.id}`
      )

    if (storedAttempt) {
      const parsedAttempt =
        JSON.parse(storedAttempt) as ExamAttemptData

      attempt = parsedAttempt
    }
  } catch (error) {
    console.error(
      "Unable to read exam attempt:",
      error
    )
  }

  /*
   * Answers
   */
  const answers = attempt.answers

  /*
   * Total questions
   */
  const totalQuestions =
    exam.questions.length

  /*
   * Calculate correct answers
   */
  const correctAnswers =
    exam.questions.filter(
      (question) =>
        answers[question.id] ===
        question.correctAnswer
    ).length

  /*
   * Answered
   */
  const answeredQuestions =
    Object.keys(answers).length

  /*
   * Incorrect
   */
  const incorrectAnswers =
    exam.questions.filter(
      (question) => {
        const answer =
          answers[question.id]

        return (
          answer !== undefined &&
          answer !== question.correctAnswer
        )
      }
    ).length

  /*
   * Unanswered
   */
  const unansweredQuestions =
    totalQuestions -
    answeredQuestions

  /*
   * Score
   *
   * Currently each question
   * carries equal marks.
   *
   * Later backend can calculate
   * weighted marks.
   */
  const score =
    totalQuestions > 0
      ? Math.round(
          (correctAnswers /
            totalQuestions) *
            100
        )
      : 0

  /*
   * Passing score
   */
  const passingPercentage =
    exam.passingPercentage

  /*
   * Pass / Fail
   */
  const passed =
    score >= passingPercentage

  /*
   * Time
   */
  const totalExamSeconds =
    exam.durationMinutes * 60

  const timeUsed =
    Math.max(
      0,
      totalExamSeconds -
        attempt.remainingSeconds
    )

  const timeUsedMinutes =
    Math.floor(timeUsed / 60)

  const timeUsedSeconds =
    timeUsed % 60

  const formattedTime =
    `${String(
      timeUsedMinutes
    ).padStart(2, "0")}:${String(
      timeUsedSeconds
    ).padStart(2, "0")}`

  /*
   * Correct percentage
   */
  const correctPercentage =
    totalQuestions > 0
      ? Math.round(
          (correctAnswers /
            totalQuestions) *
            100
        )
      : 0

  /*
   * Incorrect percentage
   */
  const incorrectPercentage =
    totalQuestions > 0
      ? Math.round(
          (incorrectAnswers /
            totalQuestions) *
            100
        )
      : 0

  /*
   * Retake
   */
  function handleRetake() {
    sessionStorage.removeItem(
      `exam-attempt-${exam.id}`
    )

    window.location.href =
      `/exam/${exam.id}/verification`
  }

  /*
   * Certificate
   *
   * We currently have a mock certificate
   * generated for the prototype.
   *
   * Backend will later generate this only
   * after an actual passing attempt.
   */
  const certificateId =
    "certificate-react-node-001"

  return (
    <StudentDashboardLayout>

      <div className="mx-auto max-w-6xl space-y-8">

        {/* Header */}
        <section className="text-center">

          {passed ? (
            <>

              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/40">

                <Trophy className="size-8 text-emerald-600 dark:text-emerald-400" />

              </div>

              <Badge className="mt-5 bg-emerald-600 hover:bg-emerald-600">
                Examination Passed
              </Badge>

              <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                Congratulations! 🎉
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                You have successfully passed the{" "}
                {exam.title} examination.
              </p>

            </>
          ) : (
            <>

              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/40">

                <XCircle className="size-8 text-red-600 dark:text-red-400" />

              </div>

              <Badge
                variant="destructive"
                className="mt-5"
              >
                Examination Not Passed
              </Badge>

              <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                Keep learning and try again
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                You did not reach the required passing
                score this time. Review the course material
                and try the examination again.
              </p>

            </>
          )}

        </section>

        {/* Main Score */}
        <Card className="overflow-hidden">

          <CardContent className="p-0">

            <div className="grid lg:grid-cols-[320px_1fr]">

              {/* Score */}
              <div
                className={`flex flex-col items-center justify-center p-8 text-center ${
                  passed
                    ? "bg-emerald-50 dark:bg-emerald-950/20"
                    : "bg-red-50 dark:bg-red-950/20"
                }`}
              >

                <p className="text-sm font-medium text-muted-foreground">
                  Your Score
                </p>

                <div
                  className={`mt-4 text-6xl font-bold tracking-tight ${
                    passed
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {score}%
                </div>

                <p className="mt-3 text-sm text-muted-foreground">
                  Passing score:{" "}
                  <strong className="text-foreground">
                    {passingPercentage}%
                  </strong>
                </p>

                <Progress
                  value={score}
                  className="mt-6 w-full max-w-xs"
                />

                <div className="mt-6">

                  {passed ? (
                    <Badge className="bg-emerald-600 hover:bg-emerald-600">
                      <CheckCircle2 className="mr-1.5 size-3" />
                      PASSED
                    </Badge>
                  ) : (
                    <Badge variant="destructive">
                      <XCircle className="mr-1.5 size-3" />
                      NOT PASSED
                    </Badge>
                  )}

                </div>

              </div>

              {/* Statistics */}
              <div className="p-8">

                <h2 className="text-lg font-semibold">
                  Examination summary
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Here is a detailed breakdown of your attempt.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">

                  {/* Total */}
                  <div className="rounded-xl border p-5">

                    <div className="flex items-center gap-3">

                      <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">

                        <FileQuestion className="size-5 text-primary" />

                      </div>

                      <div>

                        <p className="text-xs text-muted-foreground">
                          Total Questions
                        </p>

                        <p className="text-xl font-bold">
                          {totalQuestions}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* Correct */}
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20">

                    <div className="flex items-center gap-3">

                      <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-950/40">

                        <CheckCircle2 className="size-5 text-emerald-600 dark:text-emerald-400" />

                      </div>

                      <div>

                        <p className="text-xs text-muted-foreground">
                          Correct Answers
                        </p>

                        <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                          {correctAnswers}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* Incorrect */}
                  <div className="rounded-xl border border-red-200 bg-red-50/50 p-5 dark:border-red-900/50 dark:bg-red-950/20">

                    <div className="flex items-center gap-3">

                      <div className="flex size-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-950/40">

                        <XCircle className="size-5 text-red-600 dark:text-red-400" />

                      </div>

                      <div>

                        <p className="text-xs text-muted-foreground">
                          Incorrect Answers
                        </p>

                        <p className="text-xl font-bold text-red-600 dark:text-red-400">
                          {incorrectAnswers}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* Unanswered */}
                  <div className="rounded-xl border p-5">

                    <div className="flex items-center gap-3">

                      <div className="flex size-10 items-center justify-center rounded-lg bg-muted">

                        <FileQuestion className="size-5 text-muted-foreground" />

                      </div>

                      <div>

                        <p className="text-xs text-muted-foreground">
                          Not Answered
                        </p>

                        <p className="text-xl font-bold">
                          {unansweredQuestions}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </CardContent>

        </Card>

        {/* Performance */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* Answer Performance */}
          <Card>

            <CardHeader>

              <CardTitle>
                Answer performance
              </CardTitle>

            </CardHeader>

            <CardContent className="space-y-5">

              {/* Correct */}
              <div>

                <div className="mb-2 flex justify-between text-sm">

                  <span>
                    Correct answers
                  </span>

                  <span className="font-medium">
                    {correctAnswers} /{" "}
                    {totalQuestions}
                  </span>

                </div>

                <Progress
                  value={correctPercentage}
                />

              </div>

              {/* Incorrect */}
              <div>

                <div className="mb-2 flex justify-between text-sm">

                  <span>
                    Incorrect answers
                  </span>

                  <span className="font-medium">
                    {incorrectAnswers} /{" "}
                    {totalQuestions}
                  </span>

                </div>

                <Progress
                  value={incorrectPercentage}
                />

              </div>

              {/* Accuracy */}
              <div className="rounded-xl bg-muted/50 p-4">

                <div className="flex items-center justify-between">

                  <span className="text-sm text-muted-foreground">
                    Overall accuracy
                  </span>

                  <span className="text-lg font-bold">
                    {correctPercentage}%
                  </span>

                </div>

              </div>

            </CardContent>

          </Card>

          {/* Time */}
          <Card>

            <CardHeader>

              <CardTitle>
                Time information
              </CardTitle>

            </CardHeader>

            <CardContent>

              <div className="flex items-center gap-4 rounded-xl bg-muted/50 p-5">

                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">

                  <Clock3 className="size-5 text-primary" />

                </div>

                <div>

                  <p className="text-xs text-muted-foreground">
                    Time used
                  </p>

                  <p className="text-2xl font-bold">
                    {formattedTime}
                  </p>

                </div>

              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">

                <div className="rounded-xl border p-4">

                  <p className="text-xs text-muted-foreground">
                    Exam Duration
                  </p>

                  <p className="mt-1 font-semibold">
                    {exam.durationMinutes} min
                  </p>

                </div>

                <div className="rounded-xl border p-4">

                  <p className="text-xs text-muted-foreground">
                    Questions
                  </p>

                  <p className="mt-1 font-semibold">
                    {totalQuestions}
                  </p>

                </div>

              </div>

            </CardContent>

          </Card>

        </div>

        {/* Certificate */}
        {passed && (
          <Card className="border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20">

            <CardContent className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">

              <div className="flex items-start gap-4">

                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950/40">

                  <Award className="size-6 text-emerald-600 dark:text-emerald-400" />

                </div>

                <div>

                  <h3 className="font-semibold">
                    Certificate unlocked
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Congratulations! You are eligible to
                    receive your course completion certificate.
                  </p>

                </div>

              </div>

              <Link
                to={`/dashboard/certificates/${certificateId}`}
              >
                <Button>
                  <Award className="mr-2 size-4" />

                  View certificate
                </Button>
              </Link>

            </CardContent>

          </Card>
        )}

        {/* Failed */}
        {!passed && (
          <Card className="border-amber-200 bg-amber-50/50 dark:border-amber-900/50 dark:bg-amber-950/20">

            <CardContent className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">

              <div>

                <h3 className="font-semibold">
                  Don't give up
                </h3>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Review the course topics and learning
                  materials before attempting the examination again.
                </p>

              </div>

              <Link
                to={`/courses/${exam.courseSlug}`}
              >
                <Button variant="outline">
                  Review course
                </Button>
              </Link>

            </CardContent>

          </Card>
        )}

        {/* Bottom Actions */}
        <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">

          <Link
            to="/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-md border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted"
          >
            <Home className="mr-2 size-4" />

            Dashboard
          </Link>

          <div className="flex flex-col gap-3 sm:flex-row">

            {!passed && (
              <Button
                type="button"
                onClick={handleRetake}
              >
                <RotateCcw className="mr-2 size-4" />

                Retake examination
              </Button>
            )}

            {passed && (
              <Link to="/dashboard/certificates">

                <Button variant="outline">

                  <Award className="mr-2 size-4" />

                  My certificates

                </Button>

              </Link>
            )}

          </div>

        </div>

      </div>

    </StudentDashboardLayout>
  )
}

export default ExamResultPage