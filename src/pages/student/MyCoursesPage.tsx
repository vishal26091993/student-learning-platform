import {
  ArrowRight,
  BookOpen,
  Clock3,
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
import { Progress } from "@/components/ui/progress"

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

import { courses } from "@/data/courses"

function MyCoursesPage() {
  return (
    <StudentDashboardLayout>
      <div className="space-y-8">

        {/* Header */}
        <section>
          <Badge variant="secondary" className="mb-3">
            My Learning
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight">
            My Courses
          </h1>

          <p className="mt-2 text-muted-foreground">
            Continue your courses and track your learning progress.
          </p>
        </section>

        {/* Course Grid */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="flex h-full flex-col"
            >
              <CardHeader>
                <div className="mb-3 flex items-center justify-between">
                  <Badge variant="outline">
                    {course.category}
                  </Badge>

                  <Badge variant="secondary">
                    {course.level}
                  </Badge>
                </div>

                <CardTitle className="text-xl">
                  {course.title}
                </CardTitle>

                <p className="text-sm text-muted-foreground">
                  {course.shortDescription}
                </p>
              </CardHeader>

              <CardContent className="mt-auto space-y-5">

                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="size-4" />
                    {course.lessons} lessons
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Clock3 className="size-4" />
                    {course.duration}
                  </div>
                </div>

                {/* Progress */}
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Progress
                    </span>

                    <span className="font-medium">
                      {course.progress}%
                    </span>
                  </div>

                  <Progress value={course.progress} />
                </div>

                {/* Action */}
              <Link
             to={`/learn/${course.slug}`}
              className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Continue learning

              <ArrowRight className="ml-2 size-4" />
            </Link>

              </CardContent>
            </Card>
          ))}
        </section>

      </div>
    </StudentDashboardLayout>
  )
}

export default MyCoursesPage