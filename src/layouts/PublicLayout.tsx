import { Outlet } from "react-router-dom"
import SiteNavbar from "@/components/common/SiteNavbar"

function PublicLayout() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNavbar />

      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default PublicLayout