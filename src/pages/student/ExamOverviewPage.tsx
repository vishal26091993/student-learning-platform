import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock3,
  FileQuestion,
  ShieldCheck,
  Timer,
} from "lucide-react"

import { Link, useParams } from "react-router-dom"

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

function ExamOverviewPage() {
  const { examId } = useParams()

  const exam = exams.find(
    (item) => item.id === examId
  )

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
              className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Back to dashboard
            </Link>

          </div>
        </div>
      </StudentDashboardLayout>
    )
  }

  return (
    <StudentDashboardLayout>

      <div className="mx-auto max-w-5xl space-y-8">

        {/* Back */}
        <Link
          to="/dashboard"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 size-4" />
          Back to dashboard
        </Link>

        {/* Header */}
        <section>

          <Badge variant="secondary">
            Course Examination
          </Badge>

          <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            {exam.title}
          </h1>

          <p className="mt-3 max-w-3xl text-muted-foreground">
            {exam.description}
          </p>

        </section>

        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <Card>
            <CardContent className="p-5">

              <FileQuestion className="size-5 text-primary" />

              <p className="mt-4 text-sm text-muted-foreground">
                Questions
              </p>

              <p className="mt-1 text-2xl font-bold">
                {exam.totalQuestions}
              </p>

            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">

              <Timer className="size-5 text-primary" />

              <p className="mt-4 text-sm text-muted-foreground">
                Exam Duration
              </p>

              <p className="mt-1 text-2xl font-bold">
                {exam.durationMinutes} min
              </p>

            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">

              <CheckCircle2 className="size-5 text-primary" />

              <p className="mt-4 text-sm text-muted-foreground">
                Passing Score
              </p>

              <p className="mt-1 text-2xl font-bold">
                {exam.passingPercentage}%
              </p>

            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">

              <Clock3 className="size-5 text-primary" />

              <p className="mt-4 text-sm text-muted-foreground">
                Attempts
              </p>

              <p className="mt-1 text-2xl font-bold">
                {exam.attemptsAllowed}
              </p>

            </CardContent>
          </Card>

        </section>

        {/* Main */}
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">

          {/* Instructions */}
          <Card>

            <CardHeader>
              <CardTitle>
                Examination Instructions
              </CardTitle>
            </CardHeader>

            <CardContent>

              <div className="space-y-4">

                {exam.instructions.map(
                  (instruction, index) => (
                    <div
                      key={instruction}
                      className="flex items-start gap-3"
                    >

                      <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
                        {index + 1}
                      </div>

                      <p className="text-sm leading-6 text-muted-foreground">
                        {instruction}
                      </p>

                    </div>
                  )
                )}

              </div>

            </CardContent>

          </Card>

          {/* Verification */}
          <Card>

            <CardHeader>
              <div className="flex items-center gap-3">

                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                  <ShieldCheck className="size-5 text-primary" />
                </div>

                <div>
                  <CardTitle>
                    Before you begin
                  </CardTitle>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Student verification required
                  </p>
                </div>

              </div>
            </CardHeader>

            <CardContent className="space-y-5">

              <div className="space-y-3">

                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="size-4 text-primary" />
                  Email verification
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="size-4 text-primary" />
                  Mobile verification
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="size-4 text-primary" />
                  Identity selfie
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="size-4 text-primary" />
                  Digital signature
                </div>

              </div>

              <div className="rounded-lg bg-muted/50 p-4">

                <div className="flex gap-3">

                  <Award className="mt-0.5 size-5 shrink-0 text-primary" />

                  <p className="text-xs leading-5 text-muted-foreground">
                    Pass the examination to become eligible
                    for your course certificate.
                  </p>

                </div>

              </div>

              <Link
                to={`/exam/${exam.id}/verification`}
                className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Start verification
              </Link>

            </CardContent>

          </Card>

        </div>

      </div>

    </StudentDashboardLayout>
  )
}

export default ExamOverviewPage