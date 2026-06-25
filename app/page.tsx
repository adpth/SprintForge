import { redirect } from "next/navigation"
import { createServerComponentClient } from "@/lib/supabase-server"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Sparkles, KanbanSquare, Users } from "lucide-react"

export default async function Home() {
  const supabase = await createServerComponentClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <div className="flex flex-col min-h-screen bg-background relative overflow-hidden">
      {/* Background ambient glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <header className="container mx-auto px-6 h-20 flex items-center justify-between border-b border-border/20 z-10">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center text-primary-foreground font-display font-extrabold text-lg shadow-md shadow-primary/20">
            S
          </div>
          <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            SprintForge
          </span>
        </div>
        <div className="flex gap-4">
          <Link href="/login" className="text-xs font-mono font-bold tracking-wide uppercase hover:text-primary transition-colors py-2 px-3">
            Sign In
          </Link>
          <Button asChild size="sm" className="bg-primary hover:bg-primary/95 text-primary-foreground font-medium text-xs shadow-sm shadow-primary/25 rounded-lg h-8 px-4">
            <Link href="/register">Create Account</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center container mx-auto px-6 py-16 z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-mono font-bold tracking-wide uppercase">
            <Sparkles className="h-3 w-3 animate-pulse" />
            AI-Driven Project Planning
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-black tracking-tight leading-none text-foreground">
            Forge your sprints with{" "}
            <span className="bg-gradient-to-r from-primary via-orange-500 to-amber-400 bg-clip-text text-transparent">
              AI Precision
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-muted-foreground/80 leading-relaxed">
            Generate complex developer backlogs in seconds. Break down goals, allocate realistic deadlines, and organize tasks automatically.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/95 text-primary-foreground font-semibold text-sm shadow-md shadow-primary/25 h-11 px-8 rounded-xl">
              <Link href="/login" className="flex items-center">
                Forge Your Project <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button variant="outline" asChild size="lg" className="w-full sm:w-auto hover:bg-muted/50 transition-colors border-border/80 h-11 px-8 rounded-xl text-sm font-semibold">
              <Link href="/register">Free Signup</Link>
            </Button>
          </div>

          {/* Features showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 text-left">
            <div className="glass-card border border-border/40 p-6 rounded-2xl flex flex-col justify-between">
              <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 text-primary">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-foreground/90 mb-2">AI Task Generation</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Provide your project brief, and our AI model outputs logical subtasks, priorities, and dependency paths.
                </p>
              </div>
            </div>

            <div className="glass-card border border-border/40 p-6 rounded-2xl flex flex-col justify-between">
              <div className="h-10 w-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mb-4 text-secondary">
                <KanbanSquare className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-foreground/90 mb-2">Fluid Kanban Boards</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Track developer workloads effortlessly. Transition tasks smoothly through structured progress lanes.
                </p>
              </div>
            </div>

            <div className="glass-card border border-border/40 p-6 rounded-2xl flex flex-col justify-between">
              <div className="h-10 w-10 rounded-xl bg-muted border border-border/40 flex items-center justify-center mb-4 text-muted-foreground">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-foreground/90 mb-2">Colleague Sharing</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Invite teammates by email to view, progress, or comment on tasks dynamically. Shared spaces align the crew.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-8 border-t border-border/10 text-center z-10">
        <p className="text-[10px] font-mono tracking-widest text-muted-foreground/60 uppercase">
          SprintForge &copy; {new Date().getFullYear()} &middot; Built for High-Performance Teams
        </p>
      </footer>
    </div>
  )
}

