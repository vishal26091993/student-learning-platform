import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  FileText,
  PlayCircle,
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
import { Progress } from "@/components/ui/progress"

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

import { courses } from "@/data/courses"

function CourseLearningPage() {
  const { slug } = useParams()

  const course = courses.find(
    (item) => item.slug === slug
  )

  if (!course) {
    return (
      <StudentDashboardLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">
              Course not found
            </h1>

          <Link
          to="/dashboard/courses"
          className="inline-flex items-center rounded-md px-0 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="mr-2 size-4" />
          Back to my courses
        </Link>
          </div>
        </div>
      </StudentDashboardLayout>
    )
  }

  return (
    <StudentDashboardLayout>
      <div className="space-y-8">

        {/* Back */}
       <Link
        to="/dashboard/courses"
        className="inline-flex items-center rounded-md px-0 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
      >
        <ArrowLeft className="mr-2 size-4" />
        Back to my courses
      </Link>

        {/* Course Header */}
        <section>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            <div>
              <Badge
                variant="secondary"
                className="mb-3"
              >
                {course.category}
              </Badge>

              <h1 className="text-3xl font-bold tracking-tight">
                {course.title}
              </h1>

              <p className="mt-2 max-w-3xl text-muted-foreground">
                {course.description}
              </p>
            </div>

            <div className="w-full lg:max-w-xs">
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Course progress
                </span>

                <span className="font-semibold">
                  {course.progress}%
                </span>
              </div>

              <Progress value={course.progress} />
            </div>

          </div>
        </section>

        {/* Topics */}
        <section className="space-y-4">

          {course.topics.map((topic, index) => (
            <Card key={topic.id}>

              <CardHeader>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">
                      {index + 1}
                    </div>

                    <div>
                      <CardTitle className="text-lg">
                        {topic.title}
                      </CardTitle>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {topic.description}
                      </p>
                    </div>
                  </div>

                  {topic.completed && (
                    <Badge>
                      <CheckCircle2 className="mr-1 size-3" />
                      Completed
                    </Badge>
                  )}

                </div>
              </CardHeader>

              <CardContent>

                <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock3 className="size-4" />
                  {topic.duration}
                </div>

                <div className="space-y-2">
                  {topic.materials.map((material) => (
                    <div
                      key={material.id}
                      className="flex items-center justify-between rounded-lg border p-4"
                    >

                      <div className="flex items-center gap-3">

                        {material.type === "video" ? (
                          <PlayCircle className="size-5 text-primary" />
                        ) : (
                          <FileText className="size-5 text-primary" />
                        )}

                        <div>
                          <p className="text-sm font-medium">
                            {material.title}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {material.type === "video"
                              ? `Video${material.duration ? ` • ${material.duration}` : ""}`
                              : "PDF Document"}
                          </p>
                        </div>

                      </div>

                    {material.url ? (
                      <a
                        href={material.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                        >
                          Open
                        </Button>
                      </a>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled
                      >
                        Coming soon
                      </Button>
                    )}

                    </div>
                  ))}
                </div>

              </CardContent>
            </Card>
          ))}

        </section>

        {/* Exam */}
      {course.examAvailable && (
  <Card className="border-dashed">
    <CardContent className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">

      <div>
        <h2 className="font-semibold">
          Course Examination
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Complete all learning material before attempting
          your final examination.
        </p>
      </div>

   {course.examAvailable && course.examId && (
  <Card className="border-dashed">
    <CardContent className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">

      <div>
        <h2 className="font-semibold">
          Course Examination
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Complete all learning material before attempting
          your final examination.
        </p>
      </div>

      <Link to={`/exam/${course.examId}`}>
        <Button>
          Start exam
        </Button>
      </Link>

    </CardContent>
  </Card>
)}

    </CardContent>
  </Card>
)}

      </div>
    </StudentDashboardLayout>
  )
}

export default CourseLearningPage