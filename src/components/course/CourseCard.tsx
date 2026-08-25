import { ArrowRight, Clock3, PlayCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"

interface CourseCardProps {
  slug: string
  title: string
  description: string
  category: string
  lessons: number
  duration: string
}

function CourseCard({
  slug,
  title,
  description,
  category,
  lessons,
  duration,
}: CourseCardProps) {
  return (
    <Card className="group overflow-hidden border-border/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-[16/9] bg-muted">
        <div className="flex h-full items-center justify-center">
          <PlayCircle className="size-12 text-muted-foreground/40 transition-transform duration-300 group-hover:scale-110" />
        </div>
      </div>

      <CardHeader className="space-y-3">
        <Badge variant="secondary" className="w-fit">
          {category}
        </Badge>

        <h3 className="text-xl font-semibold tracking-tight">
          {title}
        </h3>

        <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </CardHeader>

      <CardContent>
        <div className="flex items-center gap-5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <PlayCircle className="size-4" />
            {lessons} lessons
          </span>

          <span className="flex items-center gap-1.5">
            <Clock3 className="size-4" />
            {duration}
          </span>
        </div>
      </CardContent>

    <CardFooter>
  <Link to={`/courses/${slug}`}>
    <Button variant="ghost" className="group/btn px-0">
      View course

      <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
    </Button>
  </Link>
</CardFooter>
    </Card>
  )
}

export default CourseCard