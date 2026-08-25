import { useMemo, useState } from "react"

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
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

import { courses } from "@/data/courses"
import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

function LearningPage() {
  const { slug } = useParams()

  const course = courses.find(
    (item) => item.slug === slug
  )

  const [selectedTopicIndex, setSelectedTopicIndex] = useState(0)
  const [selectedMaterialIndex, setSelectedMaterialIndex] =
    useState(0)

  const [completedTopics, setCompletedTopics] = useState<
    string[]
  >(
    course
      ? course.topics
          .filter((topic) => topic.completed)
          .map((topic) => topic.id)
      : []
  )

  if (!course) {
    return (
      <StudentDashboardLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">

            <h1 className="text-2xl font-bold">
              Course not found
            </h1>

            <p className="mt-2 text-muted-foreground">
              The course you are looking for does not exist.
            </p>

            <Link
              to="/dashboard/courses"
              className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Back to courses
            </Link>

          </div>
        </div>
      </StudentDashboardLayout>
    )
  }

  const activeTopic = course.topics[selectedTopicIndex]

  const activeMaterial =
    activeTopic.materials[selectedMaterialIndex]

  const progress = useMemo(() => {
    if (course.topics.length === 0) {
      return 0
    }

    return Math.round(
      (completedTopics.length / course.topics.length) * 100
    )
  }, [completedTopics.length, course.topics.length])

  const isCurrentTopicCompleted =
    completedTopics.includes(activeTopic.id)

  const markTopicComplete = () => {
    if (completedTopics.includes(activeTopic.id)) {
      return
    }

    setCompletedTopics((previous) => [
      ...previous,
      activeTopic.id,
    ])
  }

  const goToTopic = (index: number) => {
    setSelectedTopicIndex(index)
    setSelectedMaterialIndex(0)
  }

  const goToNextTopic = () => {
    if (selectedTopicIndex >= course.topics.length - 1) {
      return
    }

    setSelectedTopicIndex(
      selectedTopicIndex + 1
    )

    setSelectedMaterialIndex(0)
  }

  const goToPreviousTopic = () => {
    if (selectedTopicIndex <= 0) {
      return
    }

    setSelectedTopicIndex(
      selectedTopicIndex - 1
    )

    setSelectedMaterialIndex(0)
  }

  return (
    <StudentDashboardLayout>

      <div className="space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <Link
            to={`/courses/${course.slug}`}
            className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to course
          </Link>

          <div className="flex items-center gap-3">

            <span className="text-sm text-muted-foreground">
              Progress
            </span>

            <div className="w-32">
              <Progress value={progress} />
            </div>

            <span className="text-sm font-semibold">
              {progress}%
            </span>

          </div>

        </div>

        {/* Course title */}
        <div>
          <p className="text-sm text-muted-foreground">
            {course.category}
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight">
            {course.title}
          </h1>
        </div>

        {/* Main learning layout */}
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">

          {/* LEFT */}
          <div className="space-y-6">

            {/* Player */}
            <Card className="overflow-hidden">

              <div className="aspect-video bg-black">

                {activeMaterial.type === "video" ? (
                  <div className="flex h-full flex-col items-center justify-center text-white">

                    <div className="flex size-20 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
                      <PlayCircle className="size-10" />
                    </div>

                    <p className="mt-5 text-sm font-medium">
                      {activeMaterial.title}
                    </p>

                    {activeMaterial.duration && (
                      <p className="mt-1 text-xs text-white/60">
                        {activeMaterial.duration}
                      </p>
                    )}

                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-white">

                    <div className="flex size-20 items-center justify-center rounded-xl bg-white/10">
                      <FileText className="size-10" />
                    </div>

                    <p className="mt-5 text-sm font-medium">
                      PDF Study Material
                    </p>

                    <p className="mt-1 text-xs text-white/60">
                      {activeMaterial.title}
                    </p>

                  </div>
                )}

              </div>

            </Card>

            {/* Current lesson */}
            <div>

              <div className="flex flex-wrap items-center gap-2">

                <Badge variant="secondary">
                  Topic {selectedTopicIndex + 1}
                </Badge>

                {activeMaterial.type === "video" ? (
                  <Badge variant="outline">
                    <PlayCircle className="mr-1 size-3" />
                    Video
                  </Badge>
                ) : (
                  <Badge variant="outline">
                    <FileText className="mr-1 size-3" />
                    PDF
                  </Badge>
                )}

              </div>

              <h2 className="mt-3 text-2xl font-bold">
                {activeTopic.title}
              </h2>

              <p className="mt-2 text-muted-foreground">
                {activeTopic.description}
              </p>

            </div>

            {/* Materials */}
            <Card>

              <CardHeader>
                <CardTitle>
                  Learning materials
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-2">

                {activeTopic.materials.map(
                  (material, index) => {

                    const selected =
                      index === selectedMaterialIndex

                    return (
                      <button
                        key={material.id}
                        type="button"
                        onClick={() =>
                          setSelectedMaterialIndex(index)
                        }
                        className={`flex w-full items-center justify-between rounded-lg border p-4 text-left transition-colors ${
                          selected
                            ? "border-primary bg-primary/5"
                            : "hover:bg-muted"
                        }`}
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

                            <p className="mt-1 text-xs text-muted-foreground">
                              {material.type === "video"
                                ? `Video${
                                    material.duration
                                      ? ` • ${material.duration}`
                                      : ""
                                  }`
                                : "PDF Document"}
                            </p>

                          </div>

                        </div>

                        {selected && (
                          <Check className="size-4 text-primary" />
                        )}

                      </button>
                    )
                  }
                )}

              </CardContent>

            </Card>

            {/* Navigation */}
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">

              <Button
                variant="outline"
                disabled={selectedTopicIndex === 0}
                onClick={goToPreviousTopic}
              >
                <ArrowLeft className="mr-2 size-4" />
                Previous
              </Button>

              <Button
                variant={
                  isCurrentTopicCompleted
                    ? "secondary"
                    : "default"
                }
                onClick={markTopicComplete}
              >
                {isCurrentTopicCompleted ? (
                  <>
                    <CheckCircle2 className="mr-2 size-4" />
                    Completed
                  </>
                ) : (
                  <>
                    Mark as complete
                    <CheckCircle2 className="ml-2 size-4" />
                  </>
                )}
              </Button>

              <Button
                disabled={
                  selectedTopicIndex ===
                  course.topics.length - 1
                }
                onClick={goToNextTopic}
              >
                Next topic
                <ArrowRight className="ml-2 size-4" />
              </Button>

            </div>

          </div>

          {/* RIGHT */}
          <Card className="h-fit lg:sticky lg:top-24">

            <CardHeader>

              <CardTitle>
                Course Content
              </CardTitle>

              <p className="text-sm text-muted-foreground">
                {completedTopics.length} of{" "}
                {course.topics.length} topics completed
              </p>

            </CardHeader>

            <CardContent className="space-y-2">

              {course.topics.map(
                (topic, index) => {

                  const isActive =
                    topic.id === activeTopic.id

                  const completed =
                    completedTopics.includes(
                      topic.id
                    )

                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() =>
                        goToTopic(index)
                      }
                      className={`w-full rounded-lg border p-3 text-left transition-colors ${
                        isActive
                          ? "border-primary bg-primary/5"
                          : "hover:bg-muted"
                      }`}
                    >

                      <div className="flex items-start gap-3">

                        <div className="mt-0.5">

                          {completed ? (
                            <CheckCircle2 className="size-5 text-primary" />
                          ) : (
                            <div className="flex size-5 items-center justify-center rounded-full border text-xs">
                              {index + 1}
                            </div>
                          )}

                        </div>

                        <div className="min-w-0 flex-1">

                          <p className="text-sm font-medium">
                            {topic.title}
                          </p>

                          <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">

                            <span>
                              {topic.duration}
                            </span>

                            <span>
                              •
                            </span>

                            <span>
                              {topic.materials.length} materials
                            </span>

                          </div>

                        </div>

                      </div>

                    </button>
                  )
                }
              )}

            </CardContent>

          </Card>

        </div>

      </div>

    </StudentDashboardLayout>
  )
}

export default LearningPage