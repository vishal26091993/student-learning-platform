import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  Lock,
  PlayCircle,
} from "lucide-react"

import {
  useEffect,
  useMemo,
  useState,
} from "react"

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

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"


const API_URL =
  "http://localhost:5000/api"


interface ApiMaterial {
  id: number
  title: string
  type: "video" | "pdf"
  duration: string | null
  url: string | null
  sortOrder: number
}


interface ApiTopic {
  id: number
  title: string
  description: string | null
  duration: string | null
  sortOrder: number
  materials: ApiMaterial[]
}


interface StudentCourseSummary {
  enrollmentId: number
  courseId: number
  enrolledAt: string
  completedAt: string | null
  status: "active" | "completed"
  course: {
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
}


interface MyCoursesResponse {
  success: boolean
  message?: string
  data?: StudentCourseSummary[]
}


interface StudentCourseDetails {
  enrollment: {
    enrollmentId: number
    status: "active" | "completed" | "cancelled"
    enrolledAt: string
    completedAt: string | null
  }

  course: {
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

  topics: ApiTopic[]
}


interface StudentCourseDetailsResponse {
  success: boolean
  message?: string
  data?: StudentCourseDetails
}


interface ProgressMaterial {
  id: number
  title: string
  type: "video" | "pdf"
  completed: boolean
  completedAt: string | null
  lastPositionSeconds: number
}


interface ProgressTopic {
  topicId: number
  topicTitle: string
  totalMaterials: number
  completedMaterials: number
  progressPercentage: number
  materials: ProgressMaterial[]
}


interface CourseProgressResponse {
  success: boolean
  message?: string
  data?: {
    courseId: number
    totalMaterials: number
    completedMaterials: number
    remainingMaterials: number
    progressPercentage: number
    topics: ProgressTopic[]
  }
}


interface ProgressResponse {
  success: boolean
  message?: string
  data?: {
    progressId: number
    materialId: number
    completed: boolean
    completedAt: string | null
    lastPositionSeconds: number
  }
}


interface CourseLearningMaterial {
  id: string
  backendId: number
  title: string
  type: "video" | "pdf"
  url: string | null
  duration: string | null
}


interface CourseLearningTopic {
  id: string
  backendId: number
  title: string
  description: string
  duration: string
  materials: CourseLearningMaterial[]
}


interface CourseLearning {
  id: string
  backendId: number
  title: string
  slug: string
  description: string
  category: string
  level: string
  duration: string
  examAvailable: boolean
  topics: CourseLearningTopic[]
}


function CourseLearningPage() {

  const {
    slug,
  } = useParams<{
    slug: string
  }>()


  const [
    course,
    setCourse,
  ] = useState<CourseLearning | null>(null)


  const [
    loading,
    setLoading,
  ] = useState(true)


  const [
    error,
    setError,
  ] = useState("")


  useEffect(() => {

    const loadCourse =
      async () => {

        if (!slug) {

          setError(
            "Course not found."
          )

          setLoading(false)

          return
        }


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

            setLoading(false)

            return
          }


          /*
           * -------------------------------------------------
           * Step 1:
           * Get logged-in student's enrolled courses.
           * -------------------------------------------------
           */

          const coursesResponse =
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


          const coursesResult:
            MyCoursesResponse =
            await coursesResponse.json()


          console.log(
            "Student courses response:",
            coursesResult
          )


          if (
            !coursesResponse.ok ||
            !coursesResult.success ||
            !coursesResult.data
          ) {

            setError(
              coursesResult.message ||
              "Unable to load your courses."
            )

            return
          }


          /*
           * -------------------------------------------------
           * Step 2:
           * Find course using URL slug.
           *
           * Example:
           * /learn/react-js-for-beginners
           *
           * Finds:
           * courseId = 4
           * -------------------------------------------------
           */

          const enrolledCourse =
            coursesResult.data.find(
              (item) =>
                item.course.slug === slug
            )


          if (!enrolledCourse) {

            console.error(
              "Course not found in enrolled courses:",
              {
                slug,
                courses:
                  coursesResult.data,
              }
            )

            setError(
              "You are not enrolled in this course."
            )

            return
          }


          /*
           * -------------------------------------------------
           * Step 3:
           * Get complete enrolled course details.
           * -------------------------------------------------
           */

          const detailsResponse =
            await fetch(
              `${API_URL}/student/courses/${enrolledCourse.courseId}`,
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
            StudentCourseDetailsResponse =
            await detailsResponse.json()


          console.log(
            "Student course details response:",
            detailsResult
          )


          if (
            !detailsResponse.ok ||
            !detailsResult.success ||
            !detailsResult.data
          ) {

            setError(
              detailsResult.message ||
              "Unable to load course details."
            )

            return
          }


          /*
           * API structure:
           *
           * data
           * ├── enrollment
           * ├── course
           * └── topics
           */

          const apiCourse =
            detailsResult.data.course

          const apiTopics =
            detailsResult.data.topics


          /*
           * -------------------------------------------------
           * Step 4:
           * Map backend data to existing UI structure.
           * -------------------------------------------------
           */

          const mappedCourse:
            CourseLearning = {

              id:
                `course-${apiCourse.id}`,

              backendId:
                apiCourse.id,

              title:
                apiCourse.title,

              slug:
                apiCourse.slug,

              description:
                apiCourse.description ||
                apiCourse.shortDescription ||
                "",

              category:
                apiCourse.category ||
                "Course",

              level:
                apiCourse.level,

              duration:
                apiCourse.duration ||
                "",

              examAvailable:
                Boolean(
                  apiCourse.examAvailable
                ),

              topics:
                Array.isArray(
                  apiTopics
                )
                  ? apiTopics.map(
                      (topic) => ({

                        id:
                          `topic-${topic.id}`,

                        backendId:
                          topic.id,

                        title:
                          topic.title,

                        description:
                          topic.description ||
                          "",

                        duration:
                          topic.duration ||
                          "",

                        materials:
                          Array.isArray(
                            topic.materials
                          )
                            ? topic.materials.map(
                                (
                                  material
                                ) => ({

                                  id:
                                    `material-${material.id}`,

                                  backendId:
                                    material.id,

                                  title:
                                    material.title,

                                  type:
                                    material.type,

                                  url:
                                    material.url,

                                  duration:
                                    material.duration,

                                })
                              )
                            : [],

                      })
                    )
                  : [],

            }


          console.log(
            "Mapped learning course:",
            mappedCourse
          )


          setCourse(
            mappedCourse
          )

        } catch (error) {

          console.error(
            "Unable to load course:",
            error
          )

          setError(
            "Unable to connect to the server. Please make sure the backend is running."
          )

        } finally {

          setLoading(false)

        }

      }


    loadCourse()

  }, [slug])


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
              Loading course...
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

  if (error || !course) {

    return (
      <StudentDashboardLayout>

        <div className="flex min-h-[60vh] items-center justify-center">

          <div className="max-w-md text-center">

            <h1 className="text-2xl font-bold">
              {error || "Course not found"}
            </h1>

            <Link
              to="/dashboard/courses"
              className="mt-4 inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground"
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
    <CourseLearningContent
      course={course}
    />
  )
}


interface CourseLearningContentProps {
  course: CourseLearning
}


function CourseLearningContent({
  course,
}: CourseLearningContentProps) {

  const topicStorageKey =
    `course-last-topic-${course.backendId}`


  const materialStorageKey =
    `course-last-material-${course.backendId}`


  const [
    activeTopicIndex,
    setActiveTopicIndex,
  ] = useState(0)


  const [
    activeMaterialId,
    setActiveMaterialId,
  ] = useState<string | null>(null)


  const [
    completedMaterials,
    setCompletedMaterials,
  ] = useState<Record<string, boolean>>({})


  const [
    initialized,
    setInitialized,
  ] = useState(false)


  const [
    progressLoading,
    setProgressLoading,
  ] = useState(true)


  const [
    savingMaterial,
    setSavingMaterial,
  ] = useState(false)


  const [
    progressError,
    setProgressError,
  ] = useState("")


  /*
   * ---------------------------------------------------------
   * Restore last opened position
   * ---------------------------------------------------------
   */

  useEffect(() => {

    try {

      const storedTopic =
        localStorage.getItem(
          topicStorageKey
        )


      if (storedTopic !== null) {

        const topicIndex =
          Number(storedTopic)


        if (
          Number.isInteger(topicIndex) &&
          topicIndex >= 0 &&
          topicIndex <
            course.topics.length
        ) {

          setActiveTopicIndex(
            topicIndex
          )

        }

      }


      const storedMaterial =
        localStorage.getItem(
          materialStorageKey
        )


      if (storedMaterial) {

        setActiveMaterialId(
          storedMaterial
        )

      }

    } catch (error) {

      console.error(
        "Unable to restore course position:",
        error
      )

    } finally {

      setInitialized(true)

    }

  }, [
    course.backendId,
    course.topics.length,
    topicStorageKey,
    materialStorageKey,
  ])


  /*
   * ---------------------------------------------------------
   * Load progress from database
   * ---------------------------------------------------------
   */

  useEffect(() => {

    const loadProgress =
      async () => {

        try {

          setProgressLoading(true)
          setProgressError("")


          const token =
            localStorage.getItem(
              "auth_token"
            )


          if (!token) {

            setProgressError(
              "Authentication token not found."
            )

            return
          }


          const response =
            await fetch(
              `${API_URL}/student/courses/${course.backendId}/progress`,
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
            CourseProgressResponse =
            await response.json()


          console.log(
            "Course progress response:",
            result
          )


          if (
            !response.ok ||
            !result.success ||
            !result.data
          ) {

            setProgressError(
              result.message ||
              "Unable to load course progress."
            )

            return
          }


          const progressMap:
            Record<string, boolean> =
            {}


          result.data.topics.forEach(
            (topic) => {

              topic.materials.forEach(
                (material) => {

                  progressMap[
                    `material-${material.id}`
                  ] =
                    Boolean(
                      material.completed
                    )

                }
              )

            }
          )


          setCompletedMaterials(
            progressMap
          )

        } catch (error) {

          console.error(
            "Unable to load course progress:",
            error
          )

          setProgressError(
            "Unable to load course progress."
          )

        } finally {

          setProgressLoading(false)

        }

      }


    loadProgress()

  }, [
    course.backendId,
  ])


  /*
   * ---------------------------------------------------------
   * Active topic
   * ---------------------------------------------------------
   */

  const activeTopic =
    course.topics[
      activeTopicIndex
    ]


  /*
   * ---------------------------------------------------------
   * Select default material
   * ---------------------------------------------------------
   */

  useEffect(() => {

    if (!initialized) {
      return
    }


    if (!activeTopic) {
      return
    }


    const storedMaterial =
      activeTopic.materials.find(
        (material) =>
          material.id ===
          activeMaterialId
      )


    if (storedMaterial) {
      return
    }


    if (
      activeTopic.materials.length >
      0
    ) {

      const firstIncomplete =
        activeTopic.materials.find(
          (material) =>
            !completedMaterials[
              material.id
            ]
        )


      setActiveMaterialId(
        firstIncomplete?.id ??
        activeTopic.materials[0].id
      )

    }

  }, [
    activeTopic,
    initialized,
    activeMaterialId,
    completedMaterials,
  ])


  /*
   * ---------------------------------------------------------
   * Active material
   * ---------------------------------------------------------
   */

  const activeMaterial =
    useMemo(() => {

      if (!activeTopic) {
        return undefined
      }


      return activeTopic.materials.find(
        (material) =>
          material.id ===
          activeMaterialId
      )

    }, [
      activeTopic,
      activeMaterialId,
    ])


  /*
   * ---------------------------------------------------------
   * Save last topic
   * ---------------------------------------------------------
   */

  useEffect(() => {

    if (!initialized) {
      return
    }


    localStorage.setItem(
      topicStorageKey,
      String(activeTopicIndex)
    )

  }, [
    activeTopicIndex,
    initialized,
    topicStorageKey,
  ])


  /*
   * ---------------------------------------------------------
   * Save last material
   * ---------------------------------------------------------
   */

  useEffect(() => {

    if (
      !initialized ||
      !activeMaterialId
    ) {
      return
    }


    localStorage.setItem(
      materialStorageKey,
      activeMaterialId
    )

  }, [
    activeMaterialId,
    initialized,
    materialStorageKey,
  ])


  /*
   * ---------------------------------------------------------
   * Material counts
   * ---------------------------------------------------------
   */

  const totalMaterials =
    course.topics.reduce(
      (total, topic) =>
        total +
        topic.materials.length,
      0
    )


  const completedMaterialCount =
    Object.values(
      completedMaterials
    ).filter(Boolean).length


  /*
   * ---------------------------------------------------------
   * Course progress
   * ---------------------------------------------------------
   */

  const progress =
    totalMaterials === 0
      ? 0
      : Math.round(
          (
            completedMaterialCount /
            totalMaterials
          ) *
          100
        )


  /*
   * ---------------------------------------------------------
   * Topic progress
   * ---------------------------------------------------------
   */

  function getTopicProgress(
    topicId: string
  ) {

    const topic =
      course.topics.find(
        (item) =>
          item.id === topicId
      )


    if (!topic) {
      return 0
    }


    if (
      topic.materials.length ===
      0
    ) {
      return 0
    }


    const completed =
      topic.materials.filter(
        (material) =>
          completedMaterials[
            material.id
          ]
      ).length


    return Math.round(
      (
        completed /
        topic.materials.length
      ) *
      100
    )

  }


  /*
   * ---------------------------------------------------------
   * Topic completed
   * ---------------------------------------------------------
   */

  function isTopicCompleted(
    topicId: string
  ) {

    return (
      getTopicProgress(
        topicId
      ) === 100
    )

  }


  /*
   * ---------------------------------------------------------
   * Save material progress to DB
   * ---------------------------------------------------------
   */

  async function markMaterialComplete(
    materialId: string
  ) {

    if (savingMaterial) {
      return false
    }


    const material =
      course.topics
        .flatMap(
          (topic) =>
            topic.materials
        )
        .find(
          (item) =>
            item.id === materialId
        )


    if (!material) {
      return false
    }


    const token =
      localStorage.getItem(
        "auth_token"
      )


    if (!token) {

      setProgressError(
        "Authentication token not found. Please login again."
      )

      return false
    }


    try {

      setSavingMaterial(true)
      setProgressError("")


      const response =
        await fetch(
          `${API_URL}/student/materials/${material.backendId}/progress`,
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,

              Accept:
                "application/json",
            },
            body: JSON.stringify({
              completed: true,
              lastPositionSeconds: 0,
            }),
          }
        )


      const result:
        ProgressResponse =
        await response.json()


      console.log(
        "Material progress response:",
        result
      )


      if (
        !response.ok ||
        !result.success
      ) {

        setProgressError(
          result.message ||
          "Unable to save material progress."
        )

        return false
      }


      /*
       * Update UI only after
       * successful DB response.
       */
      setCompletedMaterials(
        (previous) => ({
          ...previous,
          [materialId]: true,
        })
      )


      return true

    } catch (error) {

      console.error(
        "Unable to save material progress:",
        error
      )

      setProgressError(
        "Unable to save material progress. Please try again."
      )

      return false

    } finally {

      setSavingMaterial(false)

    }

  }


  /*
   * ---------------------------------------------------------
   * Select material
   * ---------------------------------------------------------
   */

  function selectMaterial(
    materialId: string
  ) {

    setActiveMaterialId(
      materialId
    )


    localStorage.setItem(
      materialStorageKey,
      materialId
    )

  }


  /*
   * ---------------------------------------------------------
   * Select topic
   * ---------------------------------------------------------
   */

  function selectTopic(
    index: number
  ) {

    const topic =
      course.topics[index]


    if (!topic) {
      return
    }


    setActiveTopicIndex(
      index
    )


    if (
      topic.materials.length > 0
    ) {

      const firstIncomplete =
        topic.materials.find(
          (material) =>
            !completedMaterials[
              material.id
            ]
        )


      const materialId =
        firstIncomplete?.id ??
        topic.materials[0].id


      setActiveMaterialId(
        materialId
      )


      localStorage.setItem(
        materialStorageKey,
        materialId
      )

    }

  }


  /*
   * ---------------------------------------------------------
   * Next topic
   * ---------------------------------------------------------
   */

  async function handleNext() {

    if (!activeTopic) {
      return
    }


    /*
     * Complete current material first.
     */
    if (
      activeMaterial &&
      !completedMaterials[
        activeMaterial.id
      ]
    ) {

      const saved =
        await markMaterialComplete(
          activeMaterial.id
        )


      /*
       * Don't move until DB save
       * succeeds.
       */
      if (!saved) {
        return
      }


      return

    }


    /*
     * Current topic must be complete.
     */
    if (
      !isTopicCompleted(
        activeTopic.id
      )
    ) {

      return

    }


    /*
     * Move to next topic.
     */
    if (
      activeTopicIndex <
      course.topics.length - 1
    ) {

      const nextIndex =
        activeTopicIndex + 1


      const nextTopic =
        course.topics[
          nextIndex
        ]


      setActiveTopicIndex(
        nextIndex
      )


      if (
        nextTopic.materials.length >
        0
      ) {

        const firstIncomplete =
          nextTopic.materials.find(
            (material) =>
              !completedMaterials[
                material.id
              ]
          )


        const nextMaterialId =
          firstIncomplete?.id ??
          nextTopic.materials[0].id


        setActiveMaterialId(
          nextMaterialId
        )


        localStorage.setItem(
          materialStorageKey,
          nextMaterialId
        )

      }


      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })

    }

  }


  /*
   * ---------------------------------------------------------
   * Previous topic
   * ---------------------------------------------------------
   */

  function handlePrevious() {

    if (
      activeTopicIndex === 0
    ) {
      return
    }


    const previousIndex =
      activeTopicIndex - 1


    const previousTopic =
      course.topics[
        previousIndex
      ]


    setActiveTopicIndex(
      previousIndex
    )


    if (
      previousTopic.materials.length >
      0
    ) {

      const previousMaterial =
        previousTopic.materials[
          previousTopic.materials.length - 1
        ]


      setActiveMaterialId(
        previousMaterial.id
      )


      localStorage.setItem(
        materialStorageKey,
        previousMaterial.id
      )

    }


    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })

  }


  /*
   * ---------------------------------------------------------
   * Complete current material
   * ---------------------------------------------------------
   */

  async function handleCompleteMaterial() {

    if (!activeMaterial) {
      return
    }


    await markMaterialComplete(
      activeMaterial.id
    )

  }


  /*
   * ---------------------------------------------------------
   * Exam unlock
   * ---------------------------------------------------------
   */

  const examUnlocked =
    totalMaterials > 0 &&
    completedMaterialCount ===
    totalMaterials


  /*
   * ---------------------------------------------------------
   * Last topic
   * ---------------------------------------------------------
   */

  const isLastTopic =
    activeTopicIndex ===
    course.topics.length - 1


  /*
   * ---------------------------------------------------------
   * Current material completed
   * ---------------------------------------------------------
   */

  const currentMaterialCompleted =
    activeMaterial
      ? Boolean(
          completedMaterials[
            activeMaterial.id
          ]
        )
      : false


  /*
   * ---------------------------------------------------------
   * No topics
   * ---------------------------------------------------------
   */

  if (!activeTopic) {

    return (
      <StudentDashboardLayout>

        <div className="flex min-h-[60vh] items-center justify-center">

          <div className="text-center">

            <p className="text-muted-foreground">
              No course topics available.
            </p>

            <Link
              to="/dashboard/courses"
              className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline"
            >

              <ArrowLeft className="mr-2 size-4" />

              Back to my courses

            </Link>

          </div>

        </div>

      </StudentDashboardLayout>
    )

  }


  /*
   * ---------------------------------------------------------
   * Render
   * ---------------------------------------------------------
   */

  return (
    <StudentDashboardLayout>

      <div className="space-y-6">

        {/* Back */}
        <Link
          to="/dashboard/courses"
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground"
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
                  {progress}%
                </span>

              </div>


              <Progress
                value={progress}
              />


              <p className="mt-2 text-xs text-muted-foreground">

                {completedMaterialCount} of{" "}
                {totalMaterials} materials completed

              </p>

            </div>

          </div>

        </section>


        {/* API Error */}
        {progressError && (

          <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">

            {progressError}

          </div>

        )}


        {/* Learning Layout */}
        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">


          {/* Sidebar */}
          <aside>

            <Card className="sticky top-24 overflow-hidden">

              <CardHeader className="border-b">

                <CardTitle className="text-base">
                  Course Content
                </CardTitle>

                <p className="text-xs text-muted-foreground">
                  Complete each learning material
                </p>

              </CardHeader>


              <CardContent className="p-2">

                <div className="space-y-1">

                  {course.topics.map(
                    (topic, index) => {

                      const topicProgress =
                        getTopicProgress(
                          topic.id
                        )


                      const completed =
                        topicProgress ===
                        100


                      const active =
                        index ===
                        activeTopicIndex


                      return (

                        <button
                          key={topic.id}
                          type="button"
                          onClick={() =>
                            selectTopic(
                              index
                            )
                          }
                          className={`w-full rounded-xl p-3 text-left transition-colors ${
                            active
                              ? "bg-primary/10"
                              : "hover:bg-muted"
                          }`}
                        >

                          <div className="flex gap-3">

                            <div
                              className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                                completed
                                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                                  : active
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted text-muted-foreground"
                              }`}
                            >

                              {completed ? (

                                <CheckCircle2 className="size-4" />

                              ) : (

                                index + 1

                              )}

                            </div>


                            <div className="min-w-0 flex-1">

                              <p className="text-sm font-medium">
                                {topic.title}
                              </p>


                              <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">

                                <span className="flex items-center gap-1">

                                  <Clock3 className="size-3" />

                                  {topic.duration}

                                </span>

                                <span>
                                  {topicProgress}%
                                </span>

                              </div>


                              <Progress
                                value={
                                  topicProgress
                                }
                                className="mt-2 h-1"
                              />

                            </div>

                          </div>

                        </button>

                      )

                    }
                  )}

                </div>

              </CardContent>

            </Card>

          </aside>


          {/* Main */}
          <main className="min-w-0">

            <div className="space-y-6">


              {/* Material Viewer */}
              <Card className="overflow-hidden">

                <div className="aspect-video bg-muted">

                  {activeMaterial?.type ===
                  "video" ? (

                    activeMaterial.url ? (

                      <video
                        className="h-full w-full"
                        controls
                        src={
                          activeMaterial.url
                        }
                        onEnded={
                          handleCompleteMaterial
                        }
                      />

                    ) : (

                      <div className="flex h-full flex-col items-center justify-center px-6 text-center">

                        <div className="flex size-16 items-center justify-center rounded-2xl bg-background shadow-sm">

                          <PlayCircle className="size-8 text-primary" />

                        </div>

                        <h3 className="mt-5 font-semibold">
                          Video Preview
                        </h3>

                        <p className="mt-2 max-w-md text-sm text-muted-foreground">
                          The actual course video
                          will be connected from
                          the backend later.
                        </p>

                      </div>

                    )

                  ) : (

                    <div className="flex h-full flex-col items-center justify-center px-6 text-center">

                      <div className="flex size-16 items-center justify-center rounded-2xl bg-background shadow-sm">

                        <FileText className="size-8 text-primary" />

                      </div>

                      <h3 className="mt-5 font-semibold">
                        PDF Document
                      </h3>

                      <p className="mt-2 max-w-md text-sm text-muted-foreground">
                        {activeMaterial?.title}
                      </p>

                      {activeMaterial?.url && (

                        <a
                          href={
                            activeMaterial.url
                          }
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5"
                        >

                          <Button>
                            Open PDF
                          </Button>

                        </a>

                      )}

                    </div>

                  )}

                </div>


                {/* Material status */}
                {activeMaterial && (

                  <div className="flex flex-col gap-4 border-t p-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                      <p className="font-medium">
                        {activeMaterial.title}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">

                        {activeMaterial.type ===
                        "video"
                          ? "Video lesson"
                          : "PDF learning material"}

                      </p>

                    </div>


                    {currentMaterialCompleted ? (

                      <Badge>

                        <Check className="mr-1 size-3" />

                        Material completed

                      </Badge>

                    ) : (

                      <Button
                        onClick={
                          handleCompleteMaterial
                        }
                        disabled={
                          savingMaterial ||
                          progressLoading
                        }
                      >

                        <Check className="mr-2 size-4" />

                        {savingMaterial
                          ? "Saving..."
                          : "Mark material complete"}

                      </Button>

                    )}

                  </div>

                )}

              </Card>


              {/* Materials */}
              {activeTopic.materials.length >
                1 && (

                <div>

                  <h3 className="mb-3 text-sm font-semibold">
                    Learning materials
                  </h3>


                  <div className="grid gap-3 sm:grid-cols-2">

                    {activeTopic.materials.map(
                      (material) => {

                        const selected =
                          material.id ===
                          activeMaterialId


                        const completed =
                          Boolean(
                            completedMaterials[
                              material.id
                            ]
                          )


                        return (

                          <button
                            key={
                              material.id
                            }
                            type="button"
                            onClick={() =>
                              selectMaterial(
                                material.id
                              )
                            }
                            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                              selected
                                ? "border-primary bg-primary/5"
                                : "hover:bg-muted"
                            }`}
                          >

                            <div className="relative flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">

                              {completed ? (

                                <CheckCircle2 className="size-5 text-emerald-600" />

                              ) : material.type ===
                                "video" ? (

                                <PlayCircle className="size-5 text-primary" />

                              ) : (

                                <FileText className="size-5 text-primary" />

                              )}

                            </div>


                            <div className="min-w-0">

                              <p className="truncate text-sm font-medium">
                                {material.title}
                              </p>

                              <p className="mt-1 text-xs text-muted-foreground">

                                {material.type ===
                                "video"
                                  ? `Video${material.duration ? ` • ${material.duration}` : ""}`
                                  : "PDF Document"}

                              </p>

                            </div>

                          </button>

                        )

                      }
                    )}

                  </div>

                </div>

              )}


              {/* Topic Information */}
              <Card>

                <CardHeader>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                    <div>

                      <Badge
                        variant="outline"
                        className="mb-3"
                      >
                        Topic{" "}
                        {activeTopicIndex + 1}
                      </Badge>

                      <CardTitle className="text-2xl">
                        {activeTopic.title}
                      </CardTitle>

                    </div>


                    {isTopicCompleted(
                      activeTopic.id
                    ) && (

                      <Badge>

                        <CheckCircle2 className="mr-1 size-3" />

                        Topic completed

                      </Badge>

                    )}

                  </div>

                </CardHeader>


                <CardContent>

                  <p className="leading-7 text-muted-foreground">
                    {activeTopic.description}
                  </p>


                  <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">

                    <span className="flex items-center gap-2">

                      <Clock3 className="size-4" />

                      {activeTopic.duration}

                    </span>


                    <span className="flex items-center gap-2">

                      <CheckCircle2 className="size-4" />

                      {
                        activeTopic.materials.filter(
                          (
                            material
                          ) =>
                            completedMaterials[
                              material.id
                            ]
                        ).length
                      }{" "}

                      of{" "}

                      {
                        activeTopic.materials.length
                      }{" "}

                      materials complete

                    </span>

                  </div>

                </CardContent>

              </Card>


              {/* Navigation */}
              <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">

                <Button
                  variant="outline"
                  onClick={
                    handlePrevious
                  }
                  disabled={
                    activeTopicIndex ===
                    0
                  }
                >

                  <ArrowLeft className="mr-2 size-4" />

                  Previous

                </Button>


                <Button
                  onClick={
                    handleNext
                  }
                  disabled={
                    !isTopicCompleted(
                      activeTopic.id
                    ) ||
                    savingMaterial ||
                    progressLoading
                  }
                >

                  {isLastTopic
                    ? "Course completed"
                    : "Next topic"}

                  <ArrowRight className="ml-2 size-4" />

                </Button>

              </div>


              {/* Exam */}
              {course.examAvailable && (

                <Card
                  className={
                    examUnlocked
                      ? "border-primary/30"
                      : "border-dashed"
                  }
                >

                  <CardContent className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">

                    <div className="flex items-start gap-4">

                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">

                        {examUnlocked ? (

                          <CheckCircle2 className="size-5 text-primary" />

                        ) : (

                          <Lock className="size-5 text-muted-foreground" />

                        )}

                      </div>


                      <div>

                        <h2 className="font-semibold">
                          Course Examination
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">

                          {examUnlocked
                            ? "All course materials are completed. Your final examination is now available."
                            : `Complete all ${totalMaterials} learning materials to unlock your examination.`}

                        </p>

                      </div>

                    </div>


                    {examUnlocked ? (

                      <Link
                        to={`/exam/exam-${course.backendId}`}
                      >

                        <Button>

                          Start exam

                          <ArrowRight className="ml-2 size-4" />

                        </Button>

                      </Link>

                    ) : (

                      <Button
                        disabled
                      >

                        <Lock className="mr-2 size-4" />

                        Exam locked

                      </Button>

                    )}

                  </CardContent>

                </Card>

              )}

            </div>

          </main>

        </div>

      </div>

    </StudentDashboardLayout>
  )
}


export default CourseLearningPage