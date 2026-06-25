import { redirect } from "next/navigation"
import { createServerComponentClient } from "@/lib/supabase-server"
import { NewProjectForm } from "./new-project-form"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default async function NewProjectPage() {
  const supabase = await createServerComponentClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-8 sm:py-12">
      {/* Back button */}
      <div>
        <Link 
          href="/dashboard" 
          className="inline-flex items-center text-xs font-mono text-muted-foreground/80 hover:text-primary transition-colors py-1.5 px-2.5 rounded-lg bg-muted/20 border border-border/20 hover:bg-muted/40"
        >
          <ChevronLeft className="mr-1 h-3.5 w-3.5" /> BACK TO DASHBOARD
        </Link>
      </div>

      {/* Hero header */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-1.5 text-[10px] font-mono text-primary/80 uppercase tracking-widest bg-primary/5 px-2.5 py-1 rounded-full border border-primary/10">
          <span>// SPRINTFORGE INITIALIZER</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text">
          Forge New Project
        </h1>
        <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
          Instantiate a new workspace. Our AI agent will break down your project objectives and automatically generate structured Kanban tasks.
        </p>
      </div>

      {/* Main card */}
      <div className="relative rounded-2xl border border-border/40 bg-card/30 backdrop-blur-md p-6 sm:p-8 shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-50 rounded-2xl pointer-events-none" />
        <NewProjectForm userId={user.id} />
      </div>
    </div>
  )
}
