import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
} from "@/components/ui/card"

import CourseCard from "@/components/course/CourseCard"
import { Link } from "react-router-dom"
import { courses } from "@/data/courses"

function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,var(--primary)/12%,transparent_35%)]" />

        <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <Badge className="mb-6 gap-2 px-3 py-1.5">
              <Sparkles className="size-3.5" />
              Learn smarter. Grow faster.
            </Badge>

            <h1 className="max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Learn skills that
              <span className="block text-primary">
                move you forward.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Learn through structured courses, practical study materials,
              focused examinations and verified certificates.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
             <Link to="/courses">
                <Button size="lg" className="h-12 px-6">
                    Explore Courses
                    <ArrowRight className="ml-2 size-4" />
                </Button>
              </Link>

              <Button size="lg" variant="outline" className="h-12 px-6">
                <PlayCircle className="mr-2 size-4" />
                How it works
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                Structured learning
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                Online examinations
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                Verified certificates
              </span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative hidden lg:block">
            <div className="absolute -inset-10 rounded-full bg-primary/10 blur-3xl" />

            <Card className="relative overflow-hidden border-border/60 shadow-2xl">
              <CardContent className="p-0">
                <div className="aspect-[4/3] bg-muted p-8">
                  <div className="flex h-full flex-col rounded-2xl border bg-background p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Your learning journey
                        </p>

                        <h3 className="mt-1 text-xl font-semibold">
                          React Fundamentals
                        </h3>
                      </div>

                      <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <BookOpen className="size-5" />
                      </div>
                    </div>

                    <div className="mt-8 space-y-5">
                      <div className="rounded-xl border p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">
                            Course progress
                          </span>

                          <span className="text-sm font-semibold">
                            72%
                          </span>
                        </div>

                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                          <div className="h-full w-[72%] rounded-full bg-primary" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-xl border p-4">
                          <BookOpen className="size-5 text-primary" />

                          <p className="mt-3 text-2xl font-bold">
                            18
                          </p>

                          <p className="text-xs text-muted-foreground">
                            Lessons completed
                          </p>
                        </div>

                        <div className="rounded-xl border p-4">
                          <Trophy className="size-5 text-primary" />

                          <p className="mt-3 text-2xl font-bold">
                            1
                          </p>

                          <p className="text-xs text-muted-foreground">
                            Exam available
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-muted/30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-6 py-12 md:grid-cols-4">
          <div className="border-r px-6 text-center last:border-r-0">
            <p className="text-3xl font-bold">25+</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Courses
            </p>
          </div>

          <div className="border-r px-6 text-center last:border-r-0">
            <p className="text-3xl font-bold">1.2K+</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Students
            </p>
          </div>

          <div className="border-r px-6 text-center last:border-r-0">
            <p className="text-3xl font-bold">50+</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Certificates
            </p>
          </div>

          <div className="px-6 text-center">
            <p className="text-3xl font-bold">95%</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Completion rate
            </p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Badge variant="secondary">Featured courses</Badge>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Learn what matters.
            </h2>

            <p className="mt-4 max-w-2xl text-muted-foreground">
              Explore structured courses designed around practical
              learning and measurable outcomes.
            </p>
          </div>

          <Link to="/courses">
            <Button variant="outline">
                View all courses
                <ArrowRight className="ml-2 size-4" />
            </Button>
            </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
           <CourseCard
                key={course.title}
                slug={course.slug}
                title={course.title}
                description={course.description}
                category={course.category}
                lessons={course.lessons}
                duration={course.duration}
                />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-y bg-muted/20"
      >
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary">How it works</Badge>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              One simple learning journey.
            </h2>

            <p className="mt-4 text-muted-foreground">
              Everything you need from your first lesson to your
              final certificate.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-4">
            {[
              {
                number: "01",
                icon: BookOpen,
                title: "Choose a course",
                text: "Find a course that matches your learning goal.",
              },
              {
                number: "02",
                icon: PlayCircle,
                title: "Learn",
                text: "Study videos, PDFs and structured topics.",
              },
              {
                number: "03",
                icon: ShieldCheck,
                title: "Take the exam",
                text: "Complete the assessment within the given time.",
              },
              {
                number: "04",
                icon: Award,
                title: "Get certified",
                text: "Pass the exam and receive your certificate.",
              },
            ].map((item) => {
              const Icon = item.icon

              return (
                <div key={item.number} className="relative">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>

                  <p className="mt-6 text-xs font-semibold tracking-widest text-muted-foreground">
                    {item.number}
                  </p>

                  <h3 className="mt-2 text-lg font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certification */}
      <section id="certificates" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <Badge variant="secondary">
              Verified certification
            </Badge>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Turn learning into something you can prove.
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              Complete your course, pass the examination and receive a
              professional certificate that represents your achievement.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Course completion tracking",
                "Timed online examination",
                "Secure student verification",
                "Certificate generation",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="size-5 text-primary" />

                  <span className="text-sm font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Button className="mt-8">
              Explore certification courses
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>

          <div className="rounded-3xl border bg-muted/30 p-6 shadow-sm">
            <div className="rounded-2xl border bg-background p-8 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    Certificate of completion
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold">
                    React Fundamentals
                  </h3>
                </div>

                <Award className="size-10 text-primary" />
              </div>

              <div className="my-10 h-px bg-border" />

              <p className="text-sm text-muted-foreground">
                This certificate is awarded to
              </p>

              <p className="mt-2 text-xl font-semibold">
                Student Name
              </p>

              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                For successfully completing the required course
                learning and examination requirements.
              </p>

              <div className="mt-10 flex items-end justify-between">
                <div>
                  <div className="h-px w-32 bg-border" />
                  <p className="mt-2 text-xs text-muted-foreground">
                    Authorized Signature
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-muted-foreground">
                    Certificate ID
                  </p>

                  <p className="mt-1 font-mono text-sm font-medium">
                    CERT-2026-001
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-8 py-16 text-primary-foreground md:px-16">
          <div className="max-w-3xl">
            <p className="text-sm font-medium opacity-80">
              Start your learning journey
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
              Ready to learn something new?
            </h2>

            <p className="mt-5 max-w-xl leading-7 opacity-80">
              Explore courses, build your knowledge and earn
              certificates that showcase your achievement.
            </p>

           <Link to="/courses">
            <Button
                size="lg"
                variant="secondary"
            >
                Explore Courses
                <ArrowRight className="ml-2 size-4" />
            </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 LearnHub. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">
              Privacy
            </a>

            <a href="#" className="hover:text-foreground">
              Terms
            </a>

            <a href="#" className="hover:text-foreground">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage