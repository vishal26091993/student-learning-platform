import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock3,
  FileText,
  PlayCircle,
  Star,
  Users,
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

import { courses } from "@/data/courses"

function CourseDetailsPage() {
  const { slug } = useParams()

  const course = courses.find(
    (item) => item.slug === slug
  )

  if (!course) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24">
        <h1 className="text-3xl font-bold">
          Course not found
        </h1>

        <Link to="/courses">
          <Button className="mt-6">
            Back to courses
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <Link
            to="/courses"
            className="mb-8 inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to courses
          </Link>

          <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
            <div>
              <Badge>{course.category}</Badge>

              <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
                {course.title}
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
                {course.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Clock3 className="size-4" />
                  {course.duration}
                </span>

                <span className="flex items-center gap-2">
                  <BookOpen className="size-4" />
                  {course.lessons} lessons
                </span>

                <span className="flex items-center gap-2">
                  <Users className="size-4" />
                  {course.students} students
                </span>

                <span className="flex items-center gap-2">
                  <Star className="size-4 fill-current" />
                  {course.rating}
                </span>
              </div>
            </div>

            <Card className="h-fit">
              <CardContent className="p-6">
                <div className="aspect-video rounded-xl bg-muted" />

                <Link
                  to={`/learn/${course.slug}`}
                  className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Start learning
                </Link>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Free preview available
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-16 lg:grid-cols-[1fr_380px]">
          <div>
            {/* What you learn */}
            <div>
              <h2 className="text-2xl font-bold">
                What you'll learn
              </h2>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {course.whatYouLearn.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />

                    <span className="text-sm leading-6">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            <div className="mt-16">
              <h2 className="text-2xl font-bold">
                Course curriculum
              </h2>

              <p className="mt-2 text-muted-foreground">
                {course.topics.length} learning topics
              </p>

              <div className="mt-6 space-y-3">
           {course.topics.map((topic, index) => (
  <Card key={topic.id}>
    <CardContent className="p-5">

      <div className="flex items-start gap-4">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-semibold">
          {index + 1}
        </div>

        <div className="min-w-0 flex-1">

          <h3 className="font-medium">
            {topic.title}
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {topic.description}
          </p>

          <div className="mt-4 space-y-2">

            {topic.materials.map((material) => (
              <div
                key={material.id}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >

                {material.type === "video" ? (
                  <PlayCircle className="size-3.5" />
                ) : (
                  <FileText className="size-3.5" />
                )}

                <span>
                  {material.title}
                </span>

                {material.duration && (
                  <span>
                    • {material.duration}
                  </span>
                )}

              </div>
            ))}

          </div>

        </div>

      </div>
    </CardContent>
  </Card>
))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Course information</CardTitle>
              </CardHeader>

              <CardContent className="space-y-5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Level
                  </span>

                  <span className="font-medium">
                    {course.level}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Duration
                  </span>

                  <span className="font-medium">
                    {course.duration}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Lessons
                  </span>

                  <span className="font-medium">
                    {course.lessons}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Certificate
                  </span>

                  <span className="font-medium">
                    Included
                  </span>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  )
}

export default CourseDetailsPage