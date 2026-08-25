import {
  ArrowLeft,
  Award,
  CalendarDays,
  CheckCircle2,
  Download,
  Printer,
  ShieldCheck,
} from "lucide-react"

import { Link, useParams } from "react-router-dom"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
} from "@/components/ui/card"

import { certificates } from "@/data/certificates"

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

function CertificateDetailsPage() {
  const { certificateId } = useParams()

  const certificate =
    certificates.find(
      (item) =>
        item.id === certificateId
    )

  if (!certificate) {
    return (
      <StudentDashboardLayout>

        <div className="flex min-h-[60vh] items-center justify-center">

          <div className="text-center">

            <h1 className="text-2xl font-bold">
              Certificate not found
            </h1>

            <Link
              to="/dashboard/certificates"
              className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
            >
              Back to certificates
            </Link>

          </div>

        </div>

      </StudentDashboardLayout>
    )
  }

  function handlePrint() {
    window.print()
  }

  function handleDownload() {
    /*
     * Temporary frontend behaviour.
     *
     * Later this will download the
     * generated PDF from Node.js.
     */
    window.print()
  }

  return (
    <StudentDashboardLayout>

      <div className="mx-auto max-w-6xl space-y-8">

        {/* Back */}
        <Link
          to="/dashboard/certificates"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 size-4" />

          Back to certificates
        </Link>

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">

          <div>

            <Badge
              variant="secondary"
              className="mb-3"
            >
              Verified Certificate
            </Badge>

            <h1 className="text-3xl font-bold tracking-tight">
              Certificate
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Certificate #{certificate.certificateNumber}
            </p>

          </div>

          <div className="flex gap-3">

            <Button
              variant="outline"
              onClick={handlePrint}
            >
              <Printer className="mr-2 size-4" />

              Print
            </Button>

            <Button
              onClick={handleDownload}
            >
              <Download className="mr-2 size-4" />

              Download
            </Button>

          </div>

        </div>

        {/* Certificate */}
        <Card className="overflow-hidden print:border-0 print:shadow-none">

          <CardContent className="p-0">

            <div className="relative bg-background p-6 sm:p-10 lg:p-16">

              {/* Border */}
              <div className="rounded-2xl border-2 p-6 sm:p-10 lg:p-16">

                {/* Top */}
                <div className="text-center">

                  <div className="mx-auto flex size-20 items-center justify-center rounded-full border bg-primary/5">

                    <Award className="size-10 text-primary" />

                  </div>

                  <p className="mt-6 text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground">
                    Learning Platform
                  </p>

                  <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    Certificate of Completion
                  </h2>

                  <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-muted-foreground">
                    This certificate is proudly presented to
                  </p>

                  {/* Student */}
                  <h3 className="mt-6 text-3xl font-semibold sm:text-4xl">
                    {certificate.studentName}
                  </h3>

                  <div className="mx-auto mt-5 h-px max-w-md bg-border" />

                  <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-muted-foreground">
                    for successfully completing the course
                  </p>

                  {/* Course */}
                  <h4 className="mt-4 text-2xl font-bold sm:text-3xl">
                    {certificate.courseTitle}
                  </h4>

                  <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">
                    and successfully passing the associated
                    examination with a score of{" "}
                    <strong className="text-foreground">
                      {certificate.score}%
                    </strong>.
                  </p>

                </div>

                {/* Certificate Details */}
                <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">

                  <div className="rounded-xl border bg-muted/30 p-5 text-center">

                    <CheckCircle2 className="mx-auto size-5 text-primary" />

                    <p className="mt-3 text-xs text-muted-foreground">
                      Status
                    </p>

                    <p className="mt-1 font-semibold">
                      Verified
                    </p>

                  </div>

                  <div className="rounded-xl border bg-muted/30 p-5 text-center">

                    <CalendarDays className="mx-auto size-5 text-primary" />

                    <p className="mt-3 text-xs text-muted-foreground">
                      Issue Date
                    </p>

                    <p className="mt-1 font-semibold">
                      {certificate.issueDate}
                    </p>

                  </div>

                  <div className="rounded-xl border bg-muted/30 p-5 text-center">

                    <ShieldCheck className="mx-auto size-5 text-primary" />

                    <p className="mt-3 text-xs text-muted-foreground">
                      Certificate ID
                    </p>

                    <p className="mt-1 break-all text-xs font-semibold">
                      {certificate.certificateNumber}
                    </p>

                  </div>

                </div>

                {/* Footer */}
                <div className="mt-14 flex flex-col gap-8 border-t pt-8 sm:flex-row sm:items-end sm:justify-between">

                  <div>

                    <div className="h-px w-40 bg-foreground" />

                    <p className="mt-2 text-xs text-muted-foreground">
                      Authorized Signature
                    </p>

                  </div>

                  <div className="text-left sm:text-right">

                    <p className="text-xs text-muted-foreground">
                      Certificate verification
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {certificate.certificateNumber}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </CardContent>

        </Card>

        {/* Verification */}
        <Card>

          <CardContent className="flex gap-4 p-5">

            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />

            <div>

              <p className="text-sm font-medium">
                Certificate verification
              </p>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                This certificate can be verified using its unique
                certificate number. Online verification will be
                connected to the backend in the next phase.
              </p>

            </div>

          </CardContent>

        </Card>

      </div>

    </StudentDashboardLayout>
  )
}

export default CertificateDetailsPage