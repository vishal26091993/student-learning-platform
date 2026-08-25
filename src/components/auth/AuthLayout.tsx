import type { ReactNode } from "react"

import {
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
} from "lucide-react"

interface AuthLayoutProps {
  children: ReactNode
  title: string
  description: string
}

function AuthLayout({
  children,
  title,
  description,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-background">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left */}
        <div className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col">

          <div className="relative z-10">

            {/* Brand */}
            <div className="flex items-center gap-3">

              <div className="flex size-10 items-center justify-center rounded-xl bg-white/10">
                <GraduationCap className="size-6" />
              </div>

              <div>
                <p className="font-semibold">
                  Learning Platform
                </p>

                <p className="text-xs text-primary-foreground/70">
                  Learn. Practice. Get Certified.
                </p>
              </div>

            </div>

            {/* Main message */}
            <div className="mt-24 max-w-xl">

              <p className="text-sm font-medium text-primary-foreground/70">
                YOUR LEARNING JOURNEY
              </p>

              <h1 className="mt-4 text-4xl font-bold leading-tight xl:text-5xl">
                Build skills.
                <br />
                Prove your knowledge.
                <br />
                Get certified.
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-primary-foreground/70">
                Learn through structured courses, practice with
                assessments and earn professional certificates
                when you complete your learning journey.
              </p>

            </div>

            {/* Features */}
            <div className="mt-12 space-y-5">

              <div className="flex items-center gap-4">

                <div className="flex size-10 items-center justify-center rounded-lg bg-white/10">
                  <BookOpen className="size-5" />
                </div>

                <div>
                  <p className="font-medium">
                    Structured learning
                  </p>

                  <p className="text-sm text-primary-foreground/60">
                    Topics, videos and study materials
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="flex size-10 items-center justify-center rounded-lg bg-white/10">
                  <CheckCircle2 className="size-5" />
                </div>

                <div>
                  <p className="font-medium">
                    Real assessments
                  </p>

                  <p className="text-sm text-primary-foreground/60">
                    Test your knowledge with exams
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="flex size-10 items-center justify-center rounded-lg bg-white/10">
                  <Award className="size-5" />
                </div>

                <div>
                  <p className="font-medium">
                    Earn certificates
                  </p>

                  <p className="text-sm text-primary-foreground/60">
                    Showcase your achievements
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Decorative background */}
          <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-white/5" />

          <div className="absolute -right-32 top-20 size-96 rounded-full bg-white/5" />

        </div>

        {/* Right */}
        <div className="flex min-h-screen items-center justify-center p-6 sm:p-10">

          <div className="w-full max-w-md">

            <div className="mb-8 lg:hidden">

              <div className="flex items-center gap-3">

                <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <GraduationCap className="size-6" />
                </div>

                <div>
                  <p className="font-semibold">
                    Learning Platform
                  </p>

                  <p className="text-xs text-muted-foreground">
                    Learn. Practice. Get Certified.
                  </p>
                </div>

              </div>

            </div>

            <div className="mb-8">

              <h2 className="text-3xl font-bold tracking-tight">
                {title}
              </h2>

              <p className="mt-2 text-muted-foreground">
                {description}
              </p>

            </div>

            {children}

          </div>

        </div>

      </div>

    </div>
  )
}

export default AuthLayout