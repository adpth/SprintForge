"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"
import { TaskCard } from "./task-card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Task {
  id: string
  title: string
  description: string
  status: string
  priority: string
  dueDate: Date | null
  category: string | null
}

interface KanbanBoardProps {
  projectId: string
  columns: {
    todo: Task[]
    inProgress: Task[]
    done: Task[]
  }
  role?: "MANAGER" | "MEMBER"
}

export function KanbanBoard({ projectId, columns, role = "MANAGER" }: KanbanBoardProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [filter, setFilter] = useState<string>("all")
  const [sort, setSort] = useState<string>("priority")

  async function updateTaskStatus(taskId: string, status: string) {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      })

      if (!response.ok) {
        throw new Error("Failed to update task status")
      }

      router.refresh()
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update task status. Please try again.",
      })
    }
  }

  // Filter tasks based on selected filter
  const filterTasks = (tasks: Task[]) => {
    if (filter === "all") return tasks
    return tasks.filter((task) => task.priority.toLowerCase() === filter.toLowerCase())
  }

  // Sort tasks based on selected sort option
  const sortTasks = (tasks: Task[]) => {
    return [...tasks].sort((a, b) => {
      if (sort === "priority") {
        const priorityOrder = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 }
        return (
          priorityOrder[a.priority as keyof typeof priorityOrder] -
          priorityOrder[b.priority as keyof typeof priorityOrder]
        )
      } else if (sort === "dueDate") {
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      } else {
        return a.title.localeCompare(b.title)
      }
    })
  }

  // Apply filters and sorting
  const filteredColumns = {
    todo: sortTasks(filterTasks(columns.todo)),
    inProgress: sortTasks(filterTasks(columns.inProgress)),
    done: sortTasks(filterTasks(columns.done)),
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-end bg-muted/25 dark:bg-muted/10 p-4 rounded-xl border border-border/30">
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <div className="w-full sm:w-48">
            <label className="text-[10px] font-mono tracking-wider text-muted-foreground/80 uppercase mb-1.5 block font-bold">Filter by Priority</label>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="h-9 text-xs bg-background/50 border-border/50">
                <SelectValue placeholder="Filter by priority" />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="all" className="cursor-pointer">All Priorities</SelectItem>
                <SelectItem value="low" className="cursor-pointer">Low</SelectItem>
                <SelectItem value="medium" className="cursor-pointer">Medium</SelectItem>
                <SelectItem value="high" className="cursor-pointer">High</SelectItem>
                <SelectItem value="critical" className="cursor-pointer">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-full sm:w-48">
            <label className="text-[10px] font-mono tracking-wider text-muted-foreground/80 uppercase mb-1.5 block font-bold">Sort by</label>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="h-9 text-xs bg-background/50 border-border/50">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="priority" className="cursor-pointer">Priority</SelectItem>
                <SelectItem value="dueDate" className="cursor-pointer">Due Date</SelectItem>
                <SelectItem value="title" className="cursor-pointer">Title</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* To Do Column */}
        <div className="bg-muted/20 dark:bg-muted/10 border border-border/30 rounded-xl p-4 flex flex-col min-h-[500px]">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-border/30">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-slate-400" />
              <h2 className="font-display font-bold text-sm tracking-tight text-foreground/80">To Do</h2>
            </div>
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-muted/60 border border-border/40 text-muted-foreground">
              {filteredColumns.todo.length}
            </span>
          </div>
          <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-1">
            {filteredColumns.todo.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-border/40 rounded-lg bg-muted/5">
                <p className="text-xs text-muted-foreground/60 font-mono">No tasks in backlog</p>
              </div>
            ) : (
              filteredColumns.todo.map((task) => (
                <TaskCard key={task.id} task={task} onStatusChange={(status) => updateTaskStatus(task.id, status)} />
              ))
            )}
          </div>
        </div>

        {/* In Progress Column */}
        <div className="bg-muted/20 dark:bg-muted/10 border border-border/30 rounded-xl p-4 flex flex-col min-h-[500px]">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-border/30">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <h2 className="font-display font-bold text-sm tracking-tight text-foreground/80">In Progress</h2>
            </div>
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary">
              {filteredColumns.inProgress.length}
            </span>
          </div>
          <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-1">
            {filteredColumns.inProgress.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-border/40 rounded-lg bg-muted/5">
                <p className="text-xs text-muted-foreground/60 font-mono">No tasks in progress</p>
              </div>
            ) : (
              filteredColumns.inProgress.map((task) => (
                <TaskCard key={task.id} task={task} onStatusChange={(status) => updateTaskStatus(task.id, status)} />
              ))
            )}
          </div>
        </div>

        {/* Done Column */}
        <div className="bg-muted/20 dark:bg-muted/10 border border-border/30 rounded-xl p-4 flex flex-col min-h-[500px]">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-border/30">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-secondary" />
              <h2 className="font-display font-bold text-sm tracking-tight text-foreground/80">Done</h2>
            </div>
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary">
              {filteredColumns.done.length}
            </span>
          </div>
          <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-1">
            {filteredColumns.done.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-border/40 rounded-lg bg-muted/5">
                <p className="text-xs text-muted-foreground/60 font-mono">No tasks completed</p>
              </div>
            ) : (
              filteredColumns.done.map((task) => (
                <TaskCard key={task.id} task={task} onStatusChange={(status) => updateTaskStatus(task.id, status)} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

