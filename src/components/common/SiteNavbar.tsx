import { Menu, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

function SiteNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Brand */}
        <a href="/" className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </div>

          <span className="text-lg font-bold tracking-tight">
            Learn<span className="text-primary">Hub</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="courses"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Courses
          </a>

          <a
            href="/#how-it-works"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            How it works
          </a>

          <a
            href="/#certificates"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Certificates
          </a>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          
           <a
            href="login">
          <Button variant="ghost">
            Login
          </Button> </a>

          <Button>
            Get Started
          </Button>
        </div>

        {/* Mobile */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open menu"
        >
          <Menu />
        </Button>
      </div>
    </header>
  )
}

export default SiteNavbar