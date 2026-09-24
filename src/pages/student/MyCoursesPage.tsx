import {
  ArrowRight,
  BookOpen,
  Clock3,
} from "lucide-react"

import {
  useEffect,
  useState,
} from "react"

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


const API_URL =
  "http://localhost:5000/api"


interface ApiCourse {
  id: number
  title: string
  slug: string
  shortDescription: string | null
  description: string | null
  category: string | null
  level: string
  duration: string | null
  thumbnail: string | null
  status: string
  examAvailable: boolean
}


interface EnrolledCourse {
  enrollmentId: number
  courseId: number
  enrolledAt: string
  completedAt: string | null
  status: "active" | "completed"
  course: ApiCourse
}


interface CoursesResponse {
  success: boolean
  message?: string
  data?: EnrolledCourse[]
}


interface CourseLearningData {
  totalMaterials: number
}


interface CourseDetailsResponse {
  success: boolean
  message?: string
  data?: {
    topics: Array<{
      id: number
      materials: Array<{
        id: number
      }>
    }>
  }
}


interface CourseProgressResponse {
  success: boolean
  message?: string
  data?: {
    totalMaterials: number
    completedMaterials: number
    remainingMaterials: number
    progressPercentage: number
  }
}


interface DisplayCourse {
  enrollmentId: number
  courseId: number
  title: string
  slug: string
  shortDescription: string
  category: string
  level: string
  duration: string
  lessons: number
  progress: number
  status: "active" | "completed"
  examAvailable: boolean
}


function MyCoursesPage() {

  const [
    courses,
    setCourses,
  ] = useState<DisplayCourse[]>([])


  const [
    loading,
    setLoading,
  ] = useState(true)


  const [
    error,
    setError,
  ] = useState("")


  useEffect(() => {

    const loadCourses =
      async () => {

        try {

          setLoading(true)
          setError("")


          const token =
            localStorage.getItem(
              "auth_token"
            )


          if (!token) {

            setError(
              "Please login to continue."
            )

            return
          }


          /*
           * Get logged-in student's
           * enrolled courses.
           */
          const response =
            await fetch(
              `${API_URL}/student/courses`,
              {
                method: "GET",
                headers: {
                  Authorization:
                    `Bearer ${token}`,
                  Accept:
                    "application/json",
                },
              }
            )


          const result:
            CoursesResponse =
            await response.json()


          console.log(
            "My courses response:",
            result
          )


          if (
            !response.ok ||
            !result.success ||
            !result.data
          ) {

            setError(
              result.message ||
              "Unable to load your courses."
            )

            return
          }


          /*
           * We get courses from DB.
           *
           * Progress is intentionally kept
           * static for now as requested.
           *
           * Course 1 -> 68%
           * Other courses -> 0%
           */
          const formattedCourses:
            DisplayCourse[] =
            result.data.map(
              (item) => {

                const staticProgress =
                  item.courseId === 1
                    ? 68
                    : 0


                return {
                  enrollmentId:
                    item.enrollmentId,

                  courseId:
                    item.courseId,

                  title:
                    item.course.title,

                  slug:
                    item.course.slug,

                  shortDescription:
                    item.course.shortDescription ||
                    "",

                  category:
                    item.course.category ||
                    "Course",

                  level:
                    item.course.level,

                  duration:
                    item.course.duration ||
                    "",

                  /*
                   * Temporary value.
                   *
                   * Actual lesson count can be
                   * loaded from course details later.
                   */
                  lessons: 0,

                  progress:
                    staticProgress,

                  status:
                    item.status,

                  examAvailable:
                    Boolean(
                      item.course.examAvailable
                    ),
                }

              }
            )


          setCourses(
            formattedCourses
          )


          /*
           * Load lesson count from course
           * details API.
           *
           * This does NOT affect the course
           * list itself.
           */
          const coursesWithLessons =
            await Promise.all(
              formattedCourses.map(
                async (course) => {

                  try {

                    const detailsResponse =
                      await fetch(
                        `${API_URL}/student/courses/${course.courseId}`,
                        {
                          method: "GET",
                          headers: {
                            Authorization:
                              `Bearer ${token}`,
                            Accept:
                              "application/json",
                          },
                        }
                      )


                    const detailsResult:
                      CourseDetailsResponse =
                      await detailsResponse.json()


                    if (
                      !detailsResponse.ok ||
                      !detailsResult.success ||
                      !detailsResult.data
                    ) {

                      return course

                    }


                    const lessons =
                      detailsResult.data.topics.reduce(
                        (
                          total,
                          topic
                        ) =>
                          total +
                          topic.materials.length,
                        0
                      )


                    return {
                      ...course,
                      lessons,
                    }

                  } catch (error) {

                    console.error(
                      `Unable to load course ${course.courseId} details:`,
                      error
                    )

                    return course

                  }

                }
              )
            )


          setCourses(
            coursesWithLessons
          )

        } catch (error) {

          console.error(
            "Unable to load courses:",
            error
          )

          setError(
            "Unable to connect to the server. Please make sure the backend is running."
          )

        } finally {

          setLoading(false)

        }

      }


    loadCourses()

  }, [])


  /*
   * ---------------------------------------------------------
   * Loading
   * ---------------------------------------------------------
   */

  if (loading) {

    return (
      <StudentDashboardLayout>

        <div className="flex min-h-[60vh] items-center justify-center">

          <div className="text-center">

            <div className="mx-auto size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />

            <p className="mt-4 text-sm text-muted-foreground">
              Loading your courses...
            </p>

          </div>

        </div>

      </StudentDashboardLayout>
    )

  }


  /*
   * ---------------------------------------------------------
   * Error
   * ---------------------------------------------------------
   */

  if (error) {

    return (
      <StudentDashboardLayout>

        <div className="flex min-h-[60vh] items-center justify-center">

          <div className="max-w-md text-center">

            <h1 className="text-2xl font-bold">
              Unable to load courses
            </h1>

            <p className="mt-3 text-sm text-muted-foreground">
              {error}
            </p>

          </div>

        </div>

      </StudentDashboardLayout>
    )

  }


  /*
   * ---------------------------------------------------------
   * Empty
   * ---------------------------------------------------------
   */

  if (courses.length === 0) {

    return (
      <StudentDashboardLayout>

        <div className="space-y-8">

          <section>

            <Badge
              variant="secondary"
              className="mb-3"
            >
              My Learning
            </Badge>

            <h1 className="text-3xl font-bold tracking-tight">
              My Courses
            </h1>

            <p className="mt-2 text-muted-foreground">
              Continue your courses and track your learning progress.
            </p>

          </section>


          <div className="flex min-h-[40vh] items-center justify-center rounded-xl border border-dashed">

            <div className="text-center">

              <BookOpen className="mx-auto size-10 text-muted-foreground" />

              <h2 className="mt-4 text-lg font-semibold">
                No courses found
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                You are not enrolled in any course yet.
              </p>

            </div>

          </div>

        </div>

      </StudentDashboardLayout>
    )

  }


  /*
   * ---------------------------------------------------------
   * Main
   * ---------------------------------------------------------
   */

  return (
    <StudentDashboardLayout>

      <div className="space-y-8">

        {/* Header */}
        <section>

          <Badge
            variant="secondary"
            className="mb-3"
          >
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

          {courses.map(
            (course) => (

              <Card
                key={
                  course.enrollmentId
                }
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

                      {course.lessons > 0
                        ? `${course.lessons} lessons`
                        : "Lessons"}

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


                    <Progress
                      value={
                        course.progress
                      }
                    />

                  </div>


                  {/* Action */}
                  <Link
                    to={`/learn/${course.slug}`}
                    className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >

                    {course.status ===
                    "completed"
                      ? "View course"
                      : "Continue learning"}

                    <ArrowRight className="ml-2 size-4" />

                  </Link>

                </CardContent>

              </Card>

            )
          )}

        </section>

      </div>

    </StudentDashboardLayout>
  )
}


export default MyCoursesPage