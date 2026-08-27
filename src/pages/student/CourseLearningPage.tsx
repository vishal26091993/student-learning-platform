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

import { courses } from "@/data/courses"

interface CourseLearningContentProps {
  course: (typeof courses)[number]
}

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

function CourseLearningContent({
  course,
}: CourseLearningContentProps) {

  /*
   * ---------------------------------------------------------
   * Storage keys
   * ---------------------------------------------------------
   */

  const progressStorageKey =
    `course-material-progress-${course.id}`

  const topicStorageKey =
    `course-last-topic-${course.id}`

  const materialStorageKey =
    `course-last-material-${course.id}`


  /*
   * ---------------------------------------------------------
   * State
   * ---------------------------------------------------------
   */

  const [
    activeTopicIndex,
    setActiveTopicIndex,
  ] = useState(0)

  const [
    activeMaterialId,
    setActiveMaterialId,
  ] = useState<string | null>(null)

  /*
   * Material completion
   *
   * {
   *   "material-1": true,
   *   "material-2": true
   * }
   */
  const [
    completedMaterials,
    setCompletedMaterials,
  ] = useState<Record<string, boolean>>({})

  const [
    initialized,
    setInitialized,
  ] = useState(false)


  /*
   * ---------------------------------------------------------
   * Restore progress
   * ---------------------------------------------------------
   */

  useEffect(() => {

    try {

      /*
       * Material progress
       */
      const storedProgress =
        localStorage.getItem(
          progressStorageKey
        )

      if (storedProgress) {

        const parsedProgress =
          JSON.parse(
            storedProgress
          )

        setCompletedMaterials(
          parsedProgress
        )
      }


      /*
       * Last topic
       */
      const storedTopic =
        localStorage.getItem(
          topicStorageKey
        )

      if (storedTopic) {

        const topicIndex =
          Number(storedTopic)

        if (
          topicIndex >= 0 &&
          topicIndex <
            course.topics.length
        ) {
          setActiveTopicIndex(
            topicIndex
          )
        }
      }


      /*
       * Last material
       */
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
        "Unable to restore course progress:",
        error
      )

    } finally {

      setInitialized(true)

    }

  }, [
    course.id,
    course.topics.length,
    progressStorageKey,
    topicStorageKey,
    materialStorageKey,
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
   * Set default material
   * ---------------------------------------------------------
   */

  useEffect(() => {

    if (!initialized) {
      return
    }

    if (!activeTopic) {
      return
    }

    /*
     * If stored material belongs
     * to current topic, keep it.
     */
    const storedMaterial =
      activeTopic.materials.find(
        (material) =>
          material.id ===
          activeMaterialId
      )

    if (storedMaterial) {
      return
    }

    /*
     * Otherwise select first material.
     */
    if (
      activeTopic.materials.length >
      0
    ) {

      setActiveMaterialId(
        activeTopic.materials[0].id
      )

    }

  }, [
    activeTopicIndex,
    activeTopic,
    initialized,
    activeMaterialId,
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
   * Material completed count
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
          (completedMaterialCount /
            totalMaterials) *
            100
        )


  /*
   * ---------------------------------------------------------
   * Topic material progress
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
      (completed /
        topic.materials.length) *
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
   * Complete material
   * ---------------------------------------------------------
   */

  function markMaterialComplete(
    materialId: string
  ) {

    const updated = {
      ...completedMaterials,
      [materialId]: true,
    }

    setCompletedMaterials(
      updated
    )

    localStorage.setItem(
      progressStorageKey,
      JSON.stringify(updated)
    )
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
   * Next topic
   * ---------------------------------------------------------
   */

  function handleNext() {

    /*
     * If current material is not
     * completed, complete it first.
     */
    if (
      activeMaterial &&
      !completedMaterials[
        activeMaterial.id
      ]
    ) {

      markMaterialComplete(
        activeMaterial.id
      )

      return
    }


    /*
     * If all materials are complete
     * go to next topic.
     */
    if (
      isTopicCompleted(
        activeTopic.id
      )
    ) {

      if (
        activeTopicIndex <
        course.topics.length - 1
      ) {

        const nextIndex =
          activeTopicIndex + 1

        setActiveTopicIndex(
          nextIndex
        )

        const nextTopic =
          course.topics[
            nextIndex
          ]

        if (
          nextTopic.materials.length
        ) {

          setActiveMaterialId(
            nextTopic.materials[0].id
          )

        }

        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })

      }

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

    setActiveTopicIndex(
      previousIndex
    )

    const previousTopic =
      course.topics[
        previousIndex
      ]

    if (
      previousTopic.materials.length
    ) {

      /*
       * Find last material from
       * previous topic.
       */
      setActiveMaterialId(
        previousTopic.materials[
          previousTopic.materials.length - 1
        ].id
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

  function handleCompleteMaterial() {

    if (!activeMaterial) {
      return
    }

    markMaterialComplete(
      activeMaterial.id
    )

  }


  /*
   * ---------------------------------------------------------
   * Exam unlocked
   * ---------------------------------------------------------
   */

  const examUnlocked =
    completedMaterialCount ===
    totalMaterials &&
    totalMaterials > 0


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
                          onClick={() => {

                            setActiveTopicIndex(
                              index
                            )

                            if (
                              topic.materials.length
                            ) {

                              const firstIncomplete =
                                topic.materials.find(
                                  (
                                    material
                                  ) =>
                                    !completedMaterials[
                                      material.id
                                    ]
                                )

                              setActiveMaterialId(
                                firstIncomplete?.id ??
                                  topic.materials[
                                    0
                                  ].id
                              )

                            }

                          }}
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
                      >

                        <Check className="mr-2 size-4" />

                        Mark material complete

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
                    )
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
                        to={`/exam/exam-${course.id.replace(
                          "course-",
                          ""
                        )}`}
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