import { Search, SlidersHorizontal } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import CourseCard from "@/components/course/CourseCard"
import { courses } from "@/data/courses"

function CoursesPage() {
  return (
    <div className="min-h-screen">
      {/* Page header */}
      <section className="border-b bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <Badge variant="secondary">
            Learning library
          </Badge>

          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Explore courses
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Learn practical skills through structured courses,
            videos, study materials and assessments.
          </p>
        </div>
      </section>

      {/* Course listing */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              placeholder="Search courses..."
              className="pl-9"
            />
          </div>

          <Button variant="outline">
            <SlidersHorizontal className="mr-2 size-4" />
            Filters
          </Button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              slug={course.slug}
              title={course.title}
              description={course.shortDescription}
              category={course.category}
              lessons={course.lessons}
              duration={course.duration}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default CoursesPage