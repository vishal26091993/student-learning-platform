import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flag,
  Send,
} from "lucide-react"

import {
  useEffect,
  useMemo,
  useState,
} from "react"

import {
  Link,
  useNavigate,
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

function ExamStartPage() {
  const { examId } = useParams()

  const navigate = useNavigate()

  const exam = exams.find(
    (item) => item.id === examId
  )

  const questions = exam?.questions ?? []

  /*
   * Current question
   */
  const [currentQuestion, setCurrentQuestion] =
    useState(0)

  /*
   * Answers
   *
   * questionId -> selected option
   */
  const [answers, setAnswers] =
    useState<Record<string, number>>({})

  /*
   * Mark for review
   */
  const [reviewQuestions, setReviewQuestions] =
    useState<string[]>([])

  /*
   * Timer
   */
  const [remainingSeconds, setRemainingSeconds] =
    useState(
      (exam?.durationMinutes ?? 60) * 60
    )

  /*
   * Submit confirmation
   */
  const [showSubmitDialog, setShowSubmitDialog] =
    useState(false)

  /*
   * Submitted
   */
  const [isSubmitted, setIsSubmitted] =
    useState(false)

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
   * Current question object
   */
  const question =
    questions[currentQuestion]

  /*
   * Timer
   */
  useEffect(() => {
    if (isSubmitted) {
      return
    }

    if (remainingSeconds <= 0) {
      handleSubmitExam(true)

      return
    }

    const timer =
      window.setInterval(() => {
        setRemainingSeconds(
          (previous) =>
            previous > 0
              ? previous - 1
              : 0
        )
      }, 1000)

    return () => {
      window.clearInterval(timer)
    }
  }, [
    remainingSeconds,
    isSubmitted,
  ])

  /*
   * Format timer
   */
  const formattedTime = useMemo(() => {
    const minutes =
      Math.floor(
        remainingSeconds / 60
      )

    const seconds =
      remainingSeconds % 60

    return `${String(minutes).padStart(
      2,
      "0"
    )}:${String(seconds).padStart(
      2,
      "0"
    )}`
  }, [remainingSeconds])

  /*
   * Answered count
   */
  const answeredCount =
    Object.keys(answers).length

  /*
   * Progress
   */
  const examProgress =
    questions.length > 0
      ? ((currentQuestion + 1) /
          questions.length) *
        100
      : 0

  /*
   * Select answer
   */
  function selectAnswer(
    optionIndex: number
  ) {
    setAnswers((previous) => ({
      ...previous,

      [question.id]: optionIndex,
    }))
  }

  /*
   * Toggle review
   */
  function toggleReview() {
    setReviewQuestions((previous) => {
      if (
        previous.includes(question.id)
      ) {
        return previous.filter(
          (id) => id !== question.id
        )
      }

      return [
        ...previous,
        question.id,
      ]
    })
  }

  /*
   * Previous question
   */
  function goPrevious() {
    if (currentQuestion === 0) {
      return
    }

    setCurrentQuestion(
      (previous) => previous - 1
    )
  }

  /*
   * Next question
   */
  function goNext() {
    if (
      currentQuestion ===
      questions.length - 1
    ) {
      return
    }

    setCurrentQuestion(
      (previous) => previous + 1
    )
  }

  /*
   * Navigate question
   */
  function goToQuestion(
    index: number
  ) {
    setCurrentQuestion(index)
  }

  /*
   * Submit
   */
  function handleSubmitExam(
  autoSubmit = false
) {
  setIsSubmitted(true)

  const attemptData = {
    answers,
    reviewQuestions,
    remainingSeconds,
    autoSubmitted: autoSubmit,
  }

  sessionStorage.setItem(
    `exam-attempt-${exam.id}`,
    JSON.stringify(attemptData)
  )

  navigate(
    `/exam/${exam.id}/result`
  )
}

  /*
   * Current question answer
   */
  const selectedAnswer =
    answers[question.id]

  const isMarkedForReview =
    reviewQuestions.includes(
      question.id
    )

  return (
    <StudentDashboardLayout>

      <div className="mx-auto max-w-7xl space-y-6">

        {/* Top Exam Header */}
        <Card>

          <CardContent className="p-5">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

              <div>

                <Badge variant="secondary">
                  Examination in progress
                </Badge>

                <h1 className="mt-2 text-xl font-bold">
                  {exam.title}
                </h1>

              </div>

              {/* Timer */}
              <div
                className={`flex items-center gap-3 rounded-xl border px-5 py-3 ${
                  remainingSeconds <= 300
                    ? "border-destructive/40 bg-destructive/5 text-destructive"
                    : "bg-muted/40"
                }`}
              >

                <Clock3 className="size-5" />

                <div>

                  <p className="text-xs text-muted-foreground">
                    Time remaining
                  </p>

                  <p className="text-xl font-bold tabular-nums">
                    {formattedTime}
                  </p>

                </div>

              </div>

            </div>

          </CardContent>

        </Card>

        {/* Progress */}
        <Card>

          <CardContent className="p-4">

            <div className="flex items-center justify-between text-sm">

              <span className="text-muted-foreground">
                Exam progress
              </span>

              <span className="font-medium">
                {currentQuestion + 1} /{" "}
                {questions.length}
              </span>

            </div>

            <Progress
              value={examProgress}
              className="mt-2"
            />

          </CardContent>

        </Card>

        {/* Main Exam */}
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">

          {/* Question */}
          <Card>

            <CardHeader>

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-muted-foreground">
                    Question{" "}
                    {currentQuestion + 1}
                  </p>

                  <CardTitle className="mt-1 text-xl">
                    {question.question}
                  </CardTitle>

                </div>

                {isMarkedForReview && (
                  <Badge variant="secondary">
                    <Flag className="mr-1.5 size-3" />
                    Review
                  </Badge>
                )}

              </div>

            </CardHeader>

            <CardContent>

              {/* Options */}
              <div className="space-y-3">

                {question.options.map(
                  (
                    option,
                    optionIndex
                  ) => {

                    const selected =
                      selectedAnswer ===
                      optionIndex

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          selectAnswer(
                            optionIndex
                          )
                        }
                      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all ${
  selected
    ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500 dark:bg-emerald-950/30"
    : "hover:bg-muted/50"
}`}
                      >

                        <div
                          className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                            selected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "bg-background"
                          }`}
                        >
                          {String.fromCharCode(
                            65 +
                              optionIndex
                          )}
                        </div>

                        <span className="text-sm leading-6">
                          {option}
                        </span>

                       {selected && (
  <CheckCircle2 className="ml-auto size-5 shrink-0 text-emerald-600" />
)}

                      </button>
                    )
                  }
                )}

              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">

                <Button
                  type="button"
                  variant="outline"
                  disabled={
                    currentQuestion ===
                    0
                  }
                  onClick={goPrevious}
                >
                  <ChevronLeft className="mr-2 size-4" />
                  Previous
                </Button>

                <Button
                  type="button"
                  variant={
                    isMarkedForReview
                      ? "default"
                      : "outline"
                  }
                  onClick={
                    toggleReview
                  }
                >
                  <Flag className="mr-2 size-4" />

                  {isMarkedForReview
                    ? "Remove review"
                    : "Mark for review"}
                </Button>

                <Button
                  type="button"
                  disabled={
                    currentQuestion ===
                    questions.length - 1
                  }
                  onClick={goNext}
                >
                  Next

                  <ChevronRight className="ml-2 size-4" />
                </Button>

              </div>

            </CardContent>

          </Card>

          {/* Navigator */}
          <Card className="h-fit lg:sticky lg:top-24">

            <CardHeader>

              <CardTitle className="text-base">
                Question Navigator
              </CardTitle>

              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">

                <span>
                  Answered:{" "}
                  <strong className="text-foreground">
                    {answeredCount}
                  </strong>
                </span>

                <span>
                  Review:{" "}
                  <strong className="text-foreground">
                    {reviewQuestions.length}
                  </strong>
                </span>

              </div>

            </CardHeader>

            <CardContent>

              <div className="grid grid-cols-5 gap-2">

                {questions.map(
                  (
                    item,
                    index
                  ) => {

                    const answered =
                      answers[
                        item.id
                      ] !==
                      undefined

                    const review =
                      reviewQuestions.includes(
                        item.id
                      )

                    const active =
                      currentQuestion ===
                      index

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          goToQuestion(
                            index
                          )
                        }
                      className={`relative flex size-10 items-center justify-center rounded-lg border text-xs font-medium transition-colors ${
  active
    ? "border-primary bg-primary text-primary-foreground ring-2 ring-primary/20"
    : answered
      ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
      : "bg-background hover:bg-muted"
}`}
                      >

                        {index + 1}

                        {review && (
                          <span className="absolute -right-1 -top-1 flex size-3.5 items-center justify-center rounded-full bg-foreground text-background">
                            <Flag className="size-2" />
                          </span>
                        )}

                      </button>
                    )
                  }
                )}

              </div>

              {/* Legend */}
              <div className="mt-6 space-y-2 border-t pt-5 text-xs">

                <div className="flex items-center gap-2">

                  <span className="size-3 rounded-sm bg-primary" />

                  Current question

                </div>

                <div className="flex items-center gap-2">

                  <span className="size-3 rounded-sm bg-primary/20" />

                  Answered

                </div>

                <div className="flex items-center gap-2">

                  <span className="size-3 rounded-sm border" />

                  Not answered

                </div>

                <div className="flex items-center gap-2">

                  <Flag className="size-3" />

                  Marked for review

                </div>

              </div>

              {/* Submit */}
              <Button
                type="button"
                className="mt-6 w-full"
                onClick={() =>
                  setShowSubmitDialog(
                    true
                  )
                }
              >
                <Send className="mr-2 size-4" />

                Submit exam
              </Button>

            </CardContent>

          </Card>

        </div>

      </div>

      {/* Submit Dialog */}
        {showSubmitDialog && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm">

            {/* Modal */}
            <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-exam-title"
            className="relative z-[10000] w-full max-w-md rounded-2xl border bg-white p-6 text-gray-900 shadow-2xl dark:bg-slate-950 dark:text-white"
            >

            {/* Icon */}
            <div className="flex size-12 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950/40">

                <AlertTriangle className="size-6 text-amber-600 dark:text-amber-400" />

            </div>

            {/* Title */}
            <h2
                id="submit-exam-title"
                className="mt-5 text-xl font-bold"
            >
                Submit examination?
            </h2>

            {/* Description */}
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                Once you submit the examination, you will not be
                able to change your answers.
            </p>

            {/* Summary */}
            <div className="mt-5 rounded-xl bg-gray-50 p-4 dark:bg-slate-900">

                {/* Answered */}
                <div className="flex items-center justify-between">

                <span className="text-sm text-gray-600 dark:text-gray-400">
                    Answered
                </span>

                <span className="font-semibold">
                    {answeredCount} / {questions.length}
                </span>

                </div>

                {/* Review */}
                <div className="mt-3 flex items-center justify-between">

                <span className="text-sm text-gray-600 dark:text-gray-400">
                    Marked for review
                </span>

                <span className="font-semibold">
                    {reviewQuestions.length}
                </span>

                </div>

                {/* Not answered */}
                <div className="mt-3 flex items-center justify-between">

                <span className="text-sm text-gray-600 dark:text-gray-400">
                    Not answered
                </span>

                <span
                    className={
                    questions.length - answeredCount > 0
                        ? "font-semibold text-red-600"
                        : "font-semibold text-emerald-600"
                    }
                >
                    {questions.length - answeredCount}
                </span>

                </div>

            </div>

            {/* Warning */}
            {questions.length - answeredCount > 0 && (
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 dark:border-amber-900/50 dark:bg-amber-950/30">

                <p className="text-xs leading-5 text-amber-800 dark:text-amber-300">
                    You still have{" "}
                    <strong>
                    {questions.length - answeredCount}
                    </strong>{" "}
                    unanswered question
                    {questions.length - answeredCount !== 1
                    ? "s"
                    : ""}
                    . Are you sure you want to submit?
                </p>

                </div>
            )}

            {/* Actions */}
            <div className="mt-6 flex gap-3">

                <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() =>
                    setShowSubmitDialog(false)
                }
                >
                Continue exam
                </Button>

                <Button
                type="button"
                className="flex-1"
                onClick={() =>
                    handleSubmitExam()
                }
                >
                Submit exam
                </Button>

            </div>

            </div>

        </div>
        )}

    </StudentDashboardLayout>
  )
}

export default ExamStartPage