import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  FileQuestion,
  GraduationCap,
  Timer,
  Trophy,
} from "lucide-react"

import { Link } from "react-router-dom"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

import { exams } from "@/data/exams"

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

function StudentDashboardPage() {
  return (
    <StudentDashboardLayout>

      {/* Welcome */}
      <section className="mb-8">

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">

          <div>

            <Badge
              variant="secondary"
              className="mb-3"
            >
              Student Dashboard
            </Badge>

            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back, Student 👋
            </h1>

            <p className="mt-2 text-muted-foreground">
              Continue learning, complete your exams and earn certificates.
            </p>

          </div>

          <Link
            to="/dashboard/courses"
            className="inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
          >
            Explore my courses
          </Link>

        </div>

      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Enrolled Courses */}
        <Card>

          <CardContent className="flex items-center gap-4 p-6">

            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
              <BookOpen className="size-5 text-primary" />
            </div>

            <div>

              <p className="text-sm text-muted-foreground">
                Enrolled Courses
              </p>

              <p className="text-2xl font-bold">
                4
              </p>

            </div>

          </CardContent>

        </Card>

        {/* Learning Hours */}
        <Card>

          <CardContent className="flex items-center gap-4 p-6">

            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
              <Clock3 className="size-5 text-primary" />
            </div>

            <div>

              <p className="text-sm text-muted-foreground">
                Learning Hours
              </p>

              <p className="text-2xl font-bold">
                18.5
              </p>

            </div>

          </CardContent>

        </Card>

        {/* Exams Completed */}
        <Card>

          <CardContent className="flex items-center gap-4 p-6">

            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
              <CheckCircle2 className="size-5 text-primary" />
            </div>

            <div>

              <p className="text-sm text-muted-foreground">
                Exams Completed
              </p>

              <p className="text-2xl font-bold">
                3
              </p>

            </div>

          </CardContent>

        </Card>

        {/* Certificates */}
        <Card>

          <CardContent className="flex items-center gap-4 p-6">

            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
              <Trophy className="size-5 text-primary" />
            </div>

            <div>

              <p className="text-sm text-muted-foreground">
                Certificates
              </p>

              <p className="text-2xl font-bold">
                2
              </p>

            </div>

          </CardContent>

        </Card>

      </section>

      {/* Continue Learning */}
      <section className="mt-8">

        <Card>

          <CardHeader>

            <div className="flex items-center justify-between">

              <div>

                <CardTitle>
                  Continue Learning
                </CardTitle>

                <p className="mt-1 text-sm text-muted-foreground">
                  Pick up where you left off.
                </p>

              </div>

              <Link
                to="/dashboard/courses"
                className="inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
              >
                View all
              </Link>

            </div>

          </CardHeader>

          <CardContent>

            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

              {/* Course Info */}
              <div className="flex items-start gap-4">

                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <GraduationCap className="size-6 text-primary" />
                </div>

                <div>

                  <h3 className="font-semibold">
                    React & Node.js Fundamentals
                  </h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Continue with Full Stack Architecture
                  </p>

                </div>

              </div>

              {/* Progress */}
              <div className="w-full md:max-w-xs">

                <div className="mb-2 flex justify-between text-sm">

                  <span className="text-muted-foreground">
                    Progress
                  </span>

                  <span className="font-medium">
                    68%
                  </span>

                </div>

                <Progress value={68} />

                <Link
                  to="/learn/react-node-fundamentals"
                  className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Continue learning

                  <ArrowRight className="ml-2 size-4" />
                </Link>

              </div>

            </div>

          </CardContent>

        </Card>

      </section>

      {/* Upcoming Exams */}
      <section className="mt-8">

        {/* Section Header */}
        <div className="mb-4">

          <h2 className="text-xl font-bold">
            Upcoming Exams
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Complete your course assessments and earn certificates.
          </p>

        </div>

        {/* Exam Cards */}
        <div className="grid gap-4 lg:grid-cols-2">

          {exams.map((exam) => (

            <Card key={exam.id}>

              <CardContent className="p-6">

                {/* Exam Header */}
                <div className="flex items-start justify-between gap-4">

                  <div className="flex items-start gap-4">

                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <FileQuestion className="size-5 text-primary" />
                    </div>

                    <div>

                      <h3 className="font-semibold">
                        {exam.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {exam.description}
                      </p>

                    </div>

                  </div>

                  <Badge>
                    Available
                  </Badge>

                </div>

                {/* Exam Information */}
                <div className="mt-6 grid grid-cols-3 gap-3">

                  {/* Questions */}
                  <div className="rounded-lg bg-muted/50 p-3">

                    <FileQuestion className="size-4 text-muted-foreground" />

                    <p className="mt-2 text-xs text-muted-foreground">
                      Questions
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {exam.totalQuestions}
                    </p>

                  </div>

                  {/* Duration */}
                  <div className="rounded-lg bg-muted/50 p-3">

                    <Timer className="size-4 text-muted-foreground" />

                    <p className="mt-2 text-xs text-muted-foreground">
                      Duration
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {exam.durationMinutes} min
                    </p>

                  </div>

                  {/* Passing */}
                  <div className="rounded-lg bg-muted/50 p-3">

                    <Trophy className="size-4 text-muted-foreground" />

                    <p className="mt-2 text-xs text-muted-foreground">
                      Passing
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {exam.passingPercentage}%
                    </p>

                  </div>

                </div>

                {/* Exam Action */}
                <Link
                  to={`/exam/${exam.id}`}
                  className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  View exam

                  <ArrowRight className="ml-2 size-4" />
                </Link>

              </CardContent>

            </Card>

          ))}

        </div>

      </section>

    </StudentDashboardLayout>
  )
}

export default StudentDashboardPage