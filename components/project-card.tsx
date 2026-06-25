import Link from "next/link"
import { format } from "date-fns"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, KanbanSquare, Sparkles, Users } from "lucide-react"

interface Project {
  id: string
  title: string
  description: string
  createdAt: Date
  _count?: {
    tasks: number
  }
}

interface ProjectCardProps {
  project: Project
  role?: "MANAGER" | "MEMBER"
}

export function ProjectCard({ project, role = "MANAGER" }: ProjectCardProps) {
  const taskCount = project._count?.tasks || 0
  const isManager = role === "MANAGER"

  return (
    <Card className="glass-card border border-border/40 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group flex flex-col justify-between overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div>
        <CardHeader className="space-y-2">
          <div className="flex items-start justify-between gap-4">
            <CardTitle className="font-display text-xl font-bold tracking-tight text-foreground/90 group-hover:text-primary transition-colors duration-200">
              {project.title}
            </CardTitle>
            {!isManager && (
              <Badge variant="secondary" className="flex items-center gap-1.5 bg-secondary/10 text-secondary border border-secondary/20 font-mono text-[10px] uppercase tracking-wider font-bold">
                <Users className="h-3 w-3" /> Shared
              </Badge>
            )}
          </div>
          <CardDescription className="line-clamp-2 text-muted-foreground/80 text-sm leading-relaxed">
            {project.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center text-xs font-mono text-muted-foreground/75">
            <Calendar className="mr-1.5 h-3.5 w-3.5 text-primary/70" />
            <span>{format(new Date(project.createdAt), "MMM d, yyyy")}</span>
          </div>
          <div>
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-bold border transition-colors ${
              taskCount > 0 
                ? "bg-primary/10 text-primary border-primary/20" 
                : "bg-muted/30 text-muted-foreground/60 border-muted/50"
            }`}>
              {taskCount} {taskCount === 1 ? "task" : "tasks"}
            </span>
          </div>
        </CardContent>
      </div>
      <CardFooter className="pt-2">
        {taskCount > 0 ? (
          <Button asChild variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 font-medium text-xs">
            <Link href={`/projects/${project.id}/board`}>
              <KanbanSquare className="mr-2 h-3.5 w-3.5" /> View Board
            </Link>
          </Button>
        ) : isManager ? (
          <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/95 transition-all duration-200 font-medium text-xs shadow-sm shadow-primary/20">
            <Link href={`/projects/${project.id}/generate`}>
              <Sparkles className="mr-2 h-3.5 w-3.5" /> Generate Tasks
            </Link>
          </Button>
        ) : (
          <Button asChild variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 font-medium text-xs">
            <Link href={`/projects/${project.id}/board`}>
              <KanbanSquare className="mr-2 h-3.5 w-3.5" /> View Board
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
