import {
  useEffect,
  useRef,
  useState,
} from "react"

import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Mail,
  Phone,
  RotateCcw,
  ShieldCheck,
  UserRound,
} from "lucide-react"

import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom"

import SignatureCanvas from "react-signature-canvas"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"

import { exams } from "@/data/exams"

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

function ExamVerificationPage() {
  const { examId } = useParams()

  const navigate = useNavigate()

  const exam = exams.find(
    (item) => item.id === examId
  )

  /*
   * Camera
   */
  const videoRef =
    useRef<HTMLVideoElement | null>(null)

  const streamRef =
    useRef<MediaStream | null>(null)

  /*
   * Signature
   */
  const signatureRef =
    useRef<SignatureCanvas | null>(null)

  /*
   * Student information
   */
  const [email, setEmail] = useState("")

  const [mobile, setMobile] = useState("")

  /*
   * Camera states
   */
  const [cameraActive, setCameraActive] =
    useState(false)

  const [selfieTaken, setSelfieTaken] =
    useState(false)

  const [selfiePreview, setSelfiePreview] =
    useState<string | null>(null)

  const [cameraError, setCameraError] =
    useState("")

  /*
   * Signature
   */
  const [signatureSaved, setSignatureSaved] =
    useState(false)

  /*
   * General error
   */
  const [error, setError] = useState("")

  /*
   * Loading
   */
  const [isStarting, setIsStarting] =
    useState(false)

  /*
   * Attach camera stream after video element
   * is rendered.
   */
  useEffect(() => {
    if (!cameraActive) {
      return
    }

    const video = videoRef.current

    const stream = streamRef.current

    if (!video || !stream) {
      return
    }

    video.srcObject = stream

    video.muted = true

    video.playsInline = true

    video
      .play()
      .catch((playError) => {
        console.error(
          "Video playback error:",
          playError
        )

        setCameraError(
          "Unable to start the camera preview."
        )
      })

    return () => {
      if (video) {
        video.pause()
      }
    }
  }, [cameraActive])

  /*
   * Stop camera when page is closed.
   */
  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  /*
   * Exam not found
   */
  if (!exam) {
    return (
      <StudentDashboardLayout>

        <div className="flex min-h-[60vh] items-center justify-center">

          <div className="text-center">

            <h1 className="text-2xl font-bold">
              Exam not found
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              The requested examination could not be found.
            </p>

            <Link
              to="/dashboard"
              className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Back to dashboard
            </Link>

          </div>

        </div>

      </StudentDashboardLayout>
    )
  }

  /*
   * Start camera
   */
  async function startCamera() {
    setCameraError("")

    setError("")

    setSelfiePreview(null)

    setSelfieTaken(false)

    try {
      /*
       * Check browser support
       */
      if (
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        setCameraError(
          "Camera access is not supported by this browser."
        )

        return
      }

      /*
       * Stop existing camera stream
       */
      if (streamRef.current) {
        streamRef.current
          .getTracks()
          .forEach((track) => {
            track.stop()
          })

        streamRef.current = null
      }

      /*
       * Request camera
       */
      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",

            width: {
              ideal: 1280,
            },

            height: {
              ideal: 720,
            },
          },

          audio: false,
        })

      /*
       * Store stream
       */
      streamRef.current = stream

      /*
       * Activate camera UI.
       *
       * useEffect will attach
       * stream to video element.
       */
      setCameraActive(true)

    } catch (cameraException) {
      console.error(
        "Camera error:",
        cameraException
      )

      setCameraActive(false)

      setCameraError(
        "Camera permission was denied or the camera could not be accessed. Please allow camera access and try again."
      )
    }
  }

  /*
   * Stop camera
   */
  function stopCamera() {
    const stream = streamRef.current

    if (stream) {
      stream
        .getTracks()
        .forEach((track) => {
          track.stop()
        })
    }

    streamRef.current = null

    if (videoRef.current) {
      videoRef.current.pause()

      videoRef.current.srcObject = null
    }

    setCameraActive(false)
  }

  /*
   * Capture selfie
   */
  function captureSelfie() {
    const video = videoRef.current

    if (!video) {
      setCameraError(
        "Camera preview is not ready yet."
      )

      return
    }

    /*
     * Camera needs to have actual
     * video dimensions.
     */
    if (
      video.readyState < 2 ||
      video.videoWidth === 0 ||
      video.videoHeight === 0
    ) {
      setCameraError(
        "Camera is still starting. Please wait a moment and try again."
      )

      return
    }

    /*
     * Create canvas
     */
    const canvas =
      document.createElement("canvas")

    canvas.width = video.videoWidth

    canvas.height = video.videoHeight

    const context =
      canvas.getContext("2d")

    if (!context) {
      setCameraError(
        "Unable to capture the selfie."
      )

      return
    }

    /*
     * Draw current video frame
     */
    context.drawImage(
      video,
      0,
      0,
      canvas.width,
      canvas.height
    )

    /*
     * Convert to image
     */
    const image =
      canvas.toDataURL(
        "image/jpeg",
        0.9
      )

    /*
     * Save preview
     */
    setSelfiePreview(image)

    setSelfieTaken(true)

    setCameraError("")

    /*
     * Stop camera after capture
     */
    stopCamera()
  }

  /*
   * Retake selfie
   */
  async function retakeSelfie() {
    setSelfiePreview(null)

    setSelfieTaken(false)

    setCameraError("")

    await startCamera()
  }

  /*
   * Save signature
   */
  function saveSignature() {
    if (!signatureRef.current) {
      return
    }

    if (signatureRef.current.isEmpty()) {
      setError(
        "Please provide your signature."
      )

      return
    }

    setError("")

    setSignatureSaved(true)
  }

  /*
   * Clear signature
   */
  function clearSignature() {
    signatureRef.current?.clear()

    setSignatureSaved(false)

    setError("")
  }

  /*
   * Start examination
   */
  function handleStartExam() {
    setError("")

    /*
     * Email
     */
    if (!email.trim()) {
      setError(
        "Please enter your email address."
      )

      return
    }

    /*
     * Basic email validation
     */
    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email.trim())) {
      setError(
        "Please enter a valid email address."
      )

      return
    }

    /*
     * Mobile
     */
    if (!mobile.trim()) {
      setError(
        "Please enter your mobile number."
      )

      return
    }

    /*
     * Basic mobile validation
     */
    const mobileDigits =
      mobile.replace(/\D/g, "")

    if (mobileDigits.length < 10) {
      setError(
        "Please enter a valid mobile number."
      )

      return
    }

    /*
     * Selfie
     */
    if (!selfieTaken) {
      setError(
        "Please capture your selfie before continuing."
      )

      return
    }

    /*
     * Signature
     */
    if (!signatureSaved) {
      setError(
        "Please provide and save your signature."
      )

      return
    }

    /*
     * Temporary frontend flow.
     *
     * Later:
     *
     * POST /api/exams/:examId/verify
     *
     * {
     *   email,
     *   mobile,
     *   selfie,
     *   signature
     * }
     */

    setIsStarting(true)

    setTimeout(() => {
      navigate(
        `/exam/${exam.id}/start`
      )
    }, 500)
  }

  /*
   * Verification steps
   */
  const verificationSteps = [
    {
      label: "Email",
      complete:
        email.trim().length > 0,
      icon: Mail,
    },

    {
      label: "Mobile",
      complete:
        mobile.trim().length > 0,
      icon: Phone,
    },

    {
      label: "Selfie",
      complete: selfieTaken,
      icon: Camera,
    },

    {
      label: "Signature",
      complete: signatureSaved,
      icon: UserRound,
    },
  ]

  const completedSteps =
    verificationSteps.filter(
      (step) => step.complete
    ).length

  const verificationProgress =
    (completedSteps /
      verificationSteps.length) *
    100

  return (
    <StudentDashboardLayout>

      <div className="mx-auto max-w-5xl space-y-8">

        {/* Back */}
        <Link
          to={`/exam/${exam.id}`}
          className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="mr-2 size-4" />

          Back to exam
        </Link>

        {/* Header */}
        <section>

          <Badge variant="secondary">
            Exam Verification
          </Badge>

          <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Verify your identity
          </h1>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Complete all verification steps before
            starting your examination.
          </p>

        </section>

        {/* Verification progress */}
        <Card>

          <CardContent className="p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium">
                  Verification progress
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {completedSteps} of{" "}
                  {verificationSteps.length} completed
                </p>

              </div>

              <span className="text-sm font-semibold">
                {Math.round(
                  verificationProgress
                )}
                %
              </span>

            </div>

            <Progress
              value={verificationProgress}
              className="mt-4"
            />

          </CardContent>

        </Card>

        {/* Verification steps */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

          {verificationSteps.map(
            (step) => {

              const Icon = step.icon

              return (
                <div
                  key={step.label}
                  className={`rounded-xl border p-4 transition-colors ${
                    step.complete
                      ? "border-primary/30 bg-primary/5"
                      : "bg-background"
                  }`}
                >

                  <div className="flex items-center gap-3">

                    <div
                      className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${
                        step.complete
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >

                      {step.complete ? (
                        <CheckCircle2 className="size-4" />
                      ) : (
                        <Icon className="size-4" />
                      )}

                    </div>

                    <div>

                      <p className="text-sm font-medium">
                        {step.label}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {step.complete
                          ? "Completed"
                          : "Required"}
                      </p>

                    </div>

                  </div>

                </div>
              )
            }
          )}

        </div>

        {/* Student Information */}
        <Card>

          <CardHeader>

            <CardTitle>
              Student information
            </CardTitle>

          </CardHeader>

          <CardContent>

            <div className="grid gap-5 md:grid-cols-2">

              {/* Email */}
              <div className="space-y-2">

                <label
                  htmlFor="exam-email"
                  className="text-sm font-medium"
                >
                  Email address
                </label>

                <div className="relative">

                  <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="exam-email"
                    type="email"
                    placeholder="student@example.com"
                    value={email}
                    onChange={(event) =>
                      setEmail(
                        event.target.value
                      )
                    }
                    className="pl-10"
                  />

                </div>

                <p className="text-xs text-muted-foreground">
                  Enter the email associated with your student account.
                </p>

              </div>

              {/* Mobile */}
              <div className="space-y-2">

                <label
                  htmlFor="exam-mobile"
                  className="text-sm font-medium"
                >
                  Mobile number
                </label>

                <div className="relative">

                  <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="exam-mobile"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={mobile}
                    onChange={(event) =>
                      setMobile(
                        event.target.value
                      )
                    }
                    className="pl-10"
                  />

                </div>

                <p className="text-xs text-muted-foreground">
                  Enter your registered mobile number.
                </p>

              </div>

            </div>

          </CardContent>

        </Card>

        {/* Selfie */}
        <Card>

          <CardHeader>

            <div className="flex items-center gap-3">

              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                <Camera className="size-5 text-primary" />
              </div>

              <div>

                <CardTitle>
                  Identity selfie
                </CardTitle>

                <p className="mt-1 text-sm text-muted-foreground">
                  Capture a clear photo of yourself.
                </p>

              </div>

            </div>

          </CardHeader>

          <CardContent>

            {/* Camera container */}
            <div className="overflow-hidden rounded-xl border bg-black">

              {/* Selfie Preview */}
              {selfiePreview ? (

                <div className="relative">

                  <img
                    src={selfiePreview}
                    alt="Student selfie preview"
                    className="aspect-video w-full object-cover"
                  />

                  <div className="absolute bottom-4 left-4">

                    <Badge>
                      Selfie captured
                    </Badge>

                  </div>

                </div>

              ) : cameraActive ? (

                /* Live Camera */
                <div className="relative">

                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="aspect-video w-full bg-black object-cover"
                  />

                  {/* Camera overlay */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">

                    <div className="size-56 rounded-full border-2 border-white/80 shadow-lg sm:size-64" />

                  </div>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2">

                    <div className="rounded-full bg-black/60 px-4 py-2 text-xs text-white">
                      Position your face inside the frame
                    </div>

                  </div>

                </div>

              ) : (

                /* Camera Initial State */
                <div className="flex aspect-video flex-col items-center justify-center bg-muted/30 px-6 text-center">

                  <div className="flex size-16 items-center justify-center rounded-full bg-primary/10">

                    <Camera className="size-7 text-primary" />

                  </div>

                  <h3 className="mt-4 font-medium">
                    Camera verification
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                    Your browser will request camera
                    permission. Make sure your face is clearly
                    visible and the room has sufficient lighting.
                  </p>

                </div>

              )}

            </div>

            {/* Camera error */}
            {cameraError && (
              <div className="mt-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                {cameraError}
              </div>
            )}

            {/* Camera actions */}
            <div className="mt-4 flex flex-wrap gap-3">

              {/* Open camera */}
              {!cameraActive &&
                !selfieTaken && (
                  <Button
                    type="button"
                    onClick={startCamera}
                  >
                    <Camera className="mr-2 size-4" />

                    Open camera
                  </Button>
                )}

              {/* Camera active */}
              {cameraActive && (
                <>
                  <Button
                    type="button"
                    onClick={captureSelfie}
                  >
                    <Camera className="mr-2 size-4" />

                    Capture selfie
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={stopCamera}
                  >
                    Cancel
                  </Button>
                </>
              )}

              {/* Retake */}
              {selfieTaken && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={retakeSelfie}
                >
                  <RotateCcw className="mr-2 size-4" />

                  Retake selfie
                </Button>
              )}

            </div>

          </CardContent>

        </Card>

        {/* Digital Signature */}
        <Card>

          <CardHeader>

            <div className="flex items-center gap-3">

              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">

                <UserRound className="size-5 text-primary" />

              </div>

              <div>

                <CardTitle>
                  Digital signature
                </CardTitle>

                <p className="mt-1 text-sm text-muted-foreground">
                  Sign inside the box below.
                </p>

              </div>

            </div>

          </CardHeader>

          <CardContent>

            {/* Signature box */}
            <div className="overflow-hidden rounded-xl border bg-background">

              <SignatureCanvas
                ref={signatureRef}
                penColor="black"
                canvasProps={{
                  className:
                    "h-48 w-full touch-none",
                }}
                onEnd={() =>
                  setSignatureSaved(false)
                }
              />

            </div>

            {/* Signature Actions */}
            <div className="mt-4 flex flex-wrap items-center gap-3">

              <Button
                type="button"
                variant="outline"
                onClick={clearSignature}
              >
                <RotateCcw className="mr-2 size-4" />

                Clear
              </Button>

              <Button
                type="button"
                onClick={saveSignature}
              >
                <CheckCircle2 className="mr-2 size-4" />

                Save signature
              </Button>

              {signatureSaved && (
                <Badge>
                  Signature saved
                </Badge>
              )}

            </div>

          </CardContent>

        </Card>

        {/* Security notice */}
        <Card className="bg-muted/30">

          <CardContent className="flex gap-4 p-5">

            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />

            <div>

              <p className="text-sm font-medium">
                Examination identity verification
              </p>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Your verification information will be associated
                with this examination attempt. Please make sure
                the information you provide belongs to you.
              </p>

            </div>

          </CardContent>

        </Card>

        {/* General Error */}
        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Bottom Actions */}
        <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">

          <Link
            to={`/exam/${exam.id}`}
            className="inline-flex h-10 items-center justify-center rounded-md border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted"
          >
            <ArrowLeft className="mr-2 size-4" />

            Back to exam
          </Link>

          <Button
            type="button"
            size="lg"
            disabled={isStarting}
            onClick={handleStartExam}
          >
            {isStarting
              ? "Preparing exam..."
              : "Continue to exam"}

            {!isStarting && (
              <ArrowLeft className="ml-2 size-4 rotate-180" />
            )}
          </Button>

        </div>

      </div>

    </StudentDashboardLayout>
  )
}

export default ExamVerificationPage