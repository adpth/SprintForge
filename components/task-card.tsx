"use client"

import { useState } from "react"
import { format } from "date-fns"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, ChevronDown, Tag } from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  status: string
  priority: string
  dueDate: Date | null
  category: string | null
}

interface TaskCardProps {
  task: Task
  onStatusChange: (status: string) => void
}

export function TaskCard({ task, onStatusChange }: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const priorityStyles = {
    LOW: "bg-slate-500/10 text-slate-400 border-slate-500/25",
    MEDIUM: "bg-cyan-500/10 text-cyan-400 border-cyan-500/25",
    HIGH: "bg-orange-500/10 text-orange-400 border-orange-500/25",
    CRITICAL: "bg-red-500/10 text-red-400 border-red-500/25 animate-pulse",
  }

  const priorityStyle = priorityStyles[task.priority as keyof typeof priorityStyles] || priorityStyles.MEDIUM

  return (
    <Card className="glass-card border border-border/40 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all duration-300 group flex flex-col justify-between overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/[0.02] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div>
        <CardHeader className="p-4 pb-2 space-y-1">
          <div className="flex justify-between items-start gap-4">
            <CardTitle className="font-display font-bold text-sm tracking-tight text-foreground/90 leading-snug group-hover:text-primary transition-colors duration-200">
              {task.title}
            </CardTitle>
            <Badge className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-bold border ${priorityStyle}`}>
              {task.priority.toLowerCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-4 pt-0 pb-3">
          <CardDescription className={`text-xs text-muted-foreground/80 leading-relaxed ${isExpanded ? "" : "line-clamp-2"}`}>
            {task.description}
          </CardDescription>
          {task.description.length > 100 && (
            <Button variant="link" size="sm" className="p-0 h-auto mt-1.5 text-xs text-primary hover:text-primary/80 transition-colors font-medium" onClick={() => setIsExpanded(!isExpanded)}>
              {isExpanded ? "Show less" : "Show more"}
            </Button>
          )}
        </CardContent>
      </div>
      <CardFooter className="p-4 pt-1 flex justify-between items-center border-t border-border/30 bg-muted/10">
        <div className="flex flex-wrap gap-2 text-[10px] text-muted-foreground/80">
          {task.dueDate && (
            <div className="flex items-center font-mono bg-muted/40 px-1.5 py-0.5 rounded border border-border/40">
              <Calendar className="h-3 w-3 mr-1 text-primary/70" />
              {format(new Date(task.dueDate), "MMM d")}
            </div>
          )}
          {task.category && (
            <div className="flex items-center font-mono bg-muted/40 px-1.5 py-0.5 rounded border border-border/40 max-w-[120px] truncate">
              <Tag className="h-3 w-3 mr-1 text-secondary/70" />
              {task.category}
            </div>
          )}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-7 px-2 text-[10px] font-medium border-border/60 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200">
              Move <ChevronDown className="ml-1 h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="text-xs">
            <DropdownMenuItem onClick={() => onStatusChange("TODO")} className="cursor-pointer">To Do</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange("IN_PROGRESS")} className="cursor-pointer">In Progress</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange("DONE")} className="cursor-pointer">Done</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  )
}

