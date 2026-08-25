import type { ReactNode } from "react"

import DashboardHeader from "@/components/dashboard/DashboardHeader"

interface StudentDashboardLayoutProps {
  children: ReactNode
}

function StudentDashboardLayout({
  children,
}: StudentDashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-muted/20">

      <DashboardHeader />

      <main className="mx-auto w-full max-w-[1600px] px-6 py-8">
        {children}
      </main>

    </div>
  )
}

export default StudentDashboardLayout