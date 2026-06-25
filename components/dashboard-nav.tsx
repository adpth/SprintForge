"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { KanbanSquare, Menu, Plus, LayoutDashboard, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

export function DashboardNav() {
  const pathname = usePathname()

  const navItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
  ]

  // Dynamic breadcrumb generation based on current path
  const getBreadcrumbs = () => {
    const parts = pathname.split("/").filter(Boolean)
    const breadcrumbs = []

    if (parts.length > 0) {
      if (parts[0] === "dashboard") {
        breadcrumbs.push({ name: "Dashboard", href: "/dashboard" })
      } else if (parts[0] === "projects") {
        breadcrumbs.push({ name: "Dashboard", href: "/dashboard" })
        
        if (parts[1] === "new") {
          breadcrumbs.push({ name: "New Project", href: "/projects/new" })
        } else if (parts[1]) {
          // It's a project ID page
          if (parts[2] === "board") {
            breadcrumbs.push({ name: "Project Board", href: `/projects/${parts[1]}/board` })
          } else if (parts[2] === "generate") {
            breadcrumbs.push({ name: "Task Generator", href: `/projects/${parts[1]}/generate` })
          } else {
            breadcrumbs.push({ name: "Project Detail", href: `/projects/${parts[1]}/board` })
          }
        }
      }
    }
    return breadcrumbs
  }

  const breadcrumbs = getBreadcrumbs()

  return (
    <div className="flex items-center gap-6 md:gap-8 flex-1">
      {/* Brand logo */}
      <Link href="/dashboard" className="flex items-center space-x-2 group">
        <div className="relative flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-primary via-primary to-secondary p-[1px] shadow-sm shadow-primary/20 transition-all duration-300 group-hover:shadow-primary/45">
          <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-background">
            <KanbanSquare className="h-4.5 w-4.5 text-primary transition-colors group-hover:text-secondary" />
          </div>
        </div>
        <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent group-hover:from-primary group-hover:to-secondary transition-all duration-300">
          SprintForge
        </span>
      </Link>

      {/* Vertical divider on desktop */}
      <div className="hidden md:block h-4 w-[1px] bg-border/60" />

      {/* Dynamic breadcrumbs */}
      <nav className="hidden md:flex items-center space-x-1.5 text-xs font-mono text-muted-foreground/80" aria-label="Breadcrumb">
        {breadcrumbs.map((crumb, idx) => (
          <div key={crumb.href} className="flex items-center space-x-1.5">
            {idx > 0 && <ChevronRight className="h-3 w-3 text-muted-foreground/40" />}
            <Link
              href={crumb.href}
              className={cn(
                "transition-colors hover:text-foreground py-1 px-1.5 rounded-md hover:bg-muted/40",
                idx === breadcrumbs.length - 1 && "text-foreground font-semibold bg-muted/60"
              )}
            >
              {crumb.name}
            </Link>
          </div>
        ))}
      </nav>

      {/* Main navigation links (desktop) */}
      <nav className="hidden md:flex ml-auto items-center space-x-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-2 px-3 py-1.5 text-sm font-medium transition-all duration-200 rounded-lg",
                isActive 
                  ? "text-primary bg-primary/5 font-semibold" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
              )}
            >
              <Icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground/75")} />
              {item.name}
              {isActive && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Mobile nav menu sheet */}
      <div className="md:hidden ml-auto flex items-center">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9 border border-border/20 rounded-xl hover:bg-muted/40">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[280px] bg-background/95 backdrop-blur-md border-r border-border/40 p-6 flex flex-col justify-between">
            <div>
              <SheetHeader className="text-left mb-8">
                <SheetTitle className="flex items-center space-x-2">
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary p-[1px]">
                    <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-background">
                      <KanbanSquare className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <span className="font-display font-bold text-base tracking-tight text-foreground">
                    SprintForge
                  </span>
                </SheetTitle>
              </SheetHeader>
              
              <div className="space-y-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200",
                        isActive
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                      )}
                    >
                      <Icon className={cn("h-4.5 w-4.5", isActive ? "text-primary" : "text-muted-foreground/80")} />
                      {item.name}
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Mobile Footer/Monospace tag */}
            <div className="pt-4 border-t border-border/40 text-center">
              <span className="text-[10px] font-mono text-muted-foreground/60 uppercase tracking-widest">// SprintForge Workspace</span>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
