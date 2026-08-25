import {
  Award,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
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

import { certificates } from "@/data/certificates"

import StudentDashboardLayout from "@/layouts/StudentDashboardLayout"

function CertificatesPage() {
  return (
    <StudentDashboardLayout>

      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <section>

          <Badge
            variant="secondary"
            className="mb-3"
          >
            Achievement Center
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            My Certificates
          </h1>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            View and manage the certificates you have earned
            after successfully completing your examinations.
          </p>

        </section>

        {/* Summary */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <Card>

            <CardContent className="flex items-center gap-4 p-6">

              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
                <Award className="size-5 text-primary" />
              </div>

              <div>

                <p className="text-sm text-muted-foreground">
                  Certificates Earned
                </p>

                <p className="text-2xl font-bold">
                  {certificates.length}
                </p>

              </div>

            </CardContent>

          </Card>

          <Card>

            <CardContent className="flex items-center gap-4 p-6">

              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
                <GraduationCap className="size-5 text-primary" />
              </div>

              <div>

                <p className="text-sm text-muted-foreground">
                  Courses Certified
                </p>

                <p className="text-2xl font-bold">
                  {certificates.length}
                </p>

              </div>

            </CardContent>

          </Card>

          <Card>

            <CardContent className="flex items-center gap-4 p-6">

              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
                <ShieldCheck className="size-5 text-primary" />
              </div>

              <div>

                <p className="text-sm text-muted-foreground">
                  Verification
                </p>

                <p className="text-2xl font-bold">
                  Verified
                </p>

              </div>

            </CardContent>

          </Card>

        </div>

        {/* Certificates */}
        <section>

          <div className="mb-5">

            <h2 className="text-xl font-bold">
              Your certificates
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Certificates issued for successfully completed courses.
            </p>

          </div>

          {certificates.length === 0 ? (

            <Card>

              <CardContent className="flex min-h-64 flex-col items-center justify-center text-center">

                <div className="flex size-14 items-center justify-center rounded-full bg-muted">

                  <Award className="size-7 text-muted-foreground" />

                </div>

                <h3 className="mt-4 font-semibold">
                  No certificates yet
                </h3>

                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Complete a course and pass its examination
                  to earn your first certificate.
                </p>

                <Link
                  to="/dashboard/courses"
                  className="mt-5"
                >
                  <Button>
                    Explore courses
                  </Button>
                </Link>

              </CardContent>

            </Card>

          ) : (

            <div className="grid gap-6 lg:grid-cols-2">

              {certificates.map(
                (certificate) => (

                  <Card
                    key={certificate.id}
                    className="overflow-hidden"
                  >

                    {/* Certificate visual */}
                    <div className="relative overflow-hidden border-b bg-muted/30 p-6">

                      <div className="rounded-xl border bg-background p-6">

                        <div className="text-center">

                          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10">

                            <Award className="size-6 text-primary" />

                          </div>

                          <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                            Certificate of Completion
                          </p>

                          <h3 className="mt-3 text-xl font-bold">
                            {certificate.courseTitle}
                          </h3>

                          <p className="mt-3 text-sm text-muted-foreground">
                            Awarded to
                          </p>

                          <p className="mt-1 text-lg font-semibold">
                            {certificate.studentName}
                          </p>

                        </div>

                      </div>

                    </div>

                    <CardHeader>

                      <div className="flex items-start justify-between gap-4">

                        <div>

                          <CardTitle>
                            {certificate.courseTitle}
                          </CardTitle>

                          <p className="mt-1 text-sm text-muted-foreground">
                            Certificate #{certificate.certificateNumber}
                          </p>

                        </div>

                        <Badge>
                          <CheckCircle2 className="mr-1.5 size-3" />
                          Issued
                        </Badge>

                      </div>

                    </CardHeader>

                    <CardContent>

                      <div className="grid grid-cols-2 gap-4">

                        {/* Score */}
                        <div className="rounded-lg bg-muted/50 p-4">

                          <p className="text-xs text-muted-foreground">
                            Exam Score
                          </p>

                          <p className="mt-1 text-lg font-bold">
                            {certificate.score}%
                          </p>

                        </div>

                        {/* Date */}
                        <div className="rounded-lg bg-muted/50 p-4">

                          <div className="flex items-center gap-2">

                            <CalendarDays className="size-4 text-muted-foreground" />

                            <p className="text-xs text-muted-foreground">
                              Issued
                            </p>

                          </div>

                          <p className="mt-1 text-sm font-semibold">
                            {certificate.issueDate}
                          </p>

                        </div>

                      </div>

                      <div className="mt-5 flex flex-col gap-3 sm:flex-row">

                        <Link
                          to={`/dashboard/certificates/${certificate.id}`}
                          className="flex-1"
                        >
                          <Button className="w-full">
                            View certificate

                            <ExternalLink className="ml-2 size-4" />
                          </Button>
                        </Link>

                        <Link
                          to={`/courses/${certificate.courseSlug}`}
                          className="flex-1"
                        >
                          <Button
                            variant="outline"
                            className="w-full"
                          >
                            View course
                          </Button>
                        </Link>

                      </div>

                    </CardContent>

                  </Card>

                )
              )}

            </div>

          )}

        </section>

      </div>

    </StudentDashboardLayout>
  )
}

export default CertificatesPage