"use client"

import { useState, useEffect } from "react"
import { useToast } from "@/components/ui/use-toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, UserPlus, X, Users, Mail } from "lucide-react"

interface Member {
  id: string
  userId: string
  email: string
  role: string
  createdAt: string
}

interface TeamPanelProps {
  projectId: string
}

export function TeamPanel({ projectId }: TeamPanelProps) {
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [isInviting, setIsInviting] = useState(false)
  const [members, setMembers] = useState<Member[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Fetch members on mount
  useEffect(() => {
    async function fetchMembers() {
      try {
        const response = await fetch(`/api/projects/${projectId}/members`)
        if (response.ok) {
          const data = await response.json()
          setMembers(data)
        }
      } catch (error) {
        console.error("Error fetching members:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchMembers()
  }, [projectId])

  async function inviteMember(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return

    setIsInviting(true)
    try {
      const response = await fetch(`/api/projects/${projectId}/members`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to invite member")
      }

      setMembers((prev) => [...prev, data])
      setEmail("")
      toast({
        title: "Member invited",
        description: `${email} has been added to this project.`,
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to invite member",
      })
    } finally {
      setIsInviting(false)
    }
  }

  async function removeMember(memberId: string, memberEmail: string) {
    try {
      const response = await fetch(`/api/projects/${projectId}/members`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to remove member")
      }

      setMembers((prev) => prev.filter((m) => m.id !== memberId))
      toast({
        title: "Member removed",
        description: `${memberEmail} has been removed from this project.`,
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to remove member",
      })
    }
  }

  return (
    <Card className="glass-card border border-border/40">
      <CardHeader className="space-y-1">
        <CardTitle className="flex items-center gap-2 font-display font-bold text-lg text-foreground/90">
          <Users className="h-5 w-5 text-primary" /> Team Members
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground/80 leading-relaxed">
          Invite team collaborators by email. Members can view the board and update task statuses.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Invite form */}
        <form onSubmit={inviteMember} className="flex gap-2">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <Input
              type="email"
              placeholder="collaborator@example.com"
              aria-label="Teammate email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/50"
              disabled={isInviting}
            />
          </div>
          <Button type="submit" size="sm" className="h-9 px-4 bg-primary text-primary-foreground hover:bg-primary/95 transition-all font-medium text-xs shadow-sm shadow-primary/10" disabled={isInviting || !email.trim()}>
            {isInviting ? (
              <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
            ) : (
              <UserPlus className="mr-2 h-3.5 w-3.5" />
            )}
            Invite
          </Button>
        </form>

        {/* Members list */}
        <div className="space-y-3">
          <h3 className="text-[10px] font-mono tracking-wider text-muted-foreground/80 uppercase font-bold">Current Team</h3>
          {isLoading ? (
            <div className="flex items-center justify-center py-6">
              <Loader2 className="h-5 w-5 animate-spin text-primary/70" />
            </div>
          ) : members.length === 0 ? (
            <div className="text-center py-8 border border-dashed border-border/40 rounded-xl bg-muted/5">
              <p className="text-xs text-muted-foreground/60 font-mono">No collaborators invited yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-3 rounded-xl border border-border/30 bg-muted/20 dark:bg-muted/10 hover:border-primary/25 hover:shadow-sm transition-all duration-200 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-8 w-8 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center text-sm font-mono font-bold shrink-0">
                      {member.email.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground/90 truncate">{member.email}</p>
                      <Badge variant="outline" className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider bg-muted/50 border-border/60 text-muted-foreground mt-0.5">
                        {member.role.toLowerCase()}
                      </Badge>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeMember(member.id, member.email)}
                    aria-label={`Remove collaborator ${member.email}`}
                    className="text-muted-foreground/60 hover:text-destructive hover:bg-destructive/10 h-7 w-7 p-0 rounded-lg opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 shrink-0"
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
