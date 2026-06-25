"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClientComponentClient } from "@/lib/supabase-client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/components/ui/use-toast"
import { LogOut, User, LayoutDashboard, Settings } from "lucide-react"

export function UserNav() {
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClientComponentClient()
  const [userEmail, setUserEmail] = useState<string | null>(null)

  useEffect(() => {
    async function fetchUser() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserEmail(user.email ?? null)
      }
    }
    fetchUser()
  }, [supabase])

  async function handleSignOut() {
    try {
      await supabase.auth.signOut()
      router.refresh()
      router.push("/login")
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error signing out",
        description: "Something went wrong. Please try again.",
      })
    }
  }

  const getInitial = () => {
    if (!userEmail) return "U"
    return userEmail.charAt(0).toUpperCase()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-9 w-9 rounded-xl p-0 focus-visible:ring-1 focus-visible:ring-primary" aria-label="User account navigation">
          <Avatar className="h-9 w-9 rounded-xl border border-border/40 transition-all duration-300 hover:border-primary/50">
            <AvatarFallback className="rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-primary font-mono font-bold text-sm">
              {getInitial()}
            </AvatarFallback>
          </Avatar>
          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background bg-emerald-500" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 bg-background/95 backdrop-blur-md border border-border/40 rounded-xl" align="end" forceMount>
        <DropdownMenuLabel className="font-normal py-3 px-4">
          <div className="flex flex-col space-y-1">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">// Authenticated User</p>
            <p className="text-sm font-medium text-foreground truncate">{userEmail || "Loading..."}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-border/40" />
        <DropdownMenuItem onClick={() => router.push("/dashboard")} className="flex items-center gap-2 py-2.5 px-3 rounded-lg cursor-pointer hover:bg-muted/40 transition-colors">
          <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
          <span>Dashboard</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-border/40" />
        <DropdownMenuItem onClick={handleSignOut} className="flex items-center gap-2 py-2.5 px-3 rounded-lg cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive transition-colors">
          <LogOut className="h-4 w-4" />
          <span>Sign out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
