"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Sparkles, Loader2, FolderOpen, AlignLeft } from "lucide-react"

const formSchema = z.object({
  title: z.string().min(3, { message: "Title must be at least 3 characters" }),
  description: z.string().min(10, { message: "Description must be at least 10 characters" }),
})

interface NewProjectFormProps {
  userId: string
}

export function NewProjectForm({ userId }: NewProjectFormProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          userId,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || "Failed to create project")
      }

      const project = await response.json()

      toast({
        title: "Workspace initialized",
        description: "Project record has been committed to the database.",
      })

      router.push(`/projects/${project.id}/generate`)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Initialization failed",
        description: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field, fieldState }) => (
            <FormItem className="space-y-2">
              <FormLabel className="flex items-center text-xs font-mono font-bold text-foreground/90 uppercase tracking-wider">
                <FolderOpen className="mr-1.5 h-3.5 w-3.5 text-primary" /> Project Title
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="E.g., Mobile Task Manager" 
                  className={`bg-background/40 border-border/40 focus:border-primary/50 focus:ring-primary/20 rounded-xl transition-all duration-200 ${
                    fieldState.error ? "border-destructive/60 bg-destructive/5" : ""
                  }`}
                  {...field} 
                />
              </FormControl>
              <FormDescription className="text-xs text-muted-foreground/70">
                Provide a clear, recognizable name for this workspace.
              </FormDescription>
              <FormMessage className="text-xs font-mono" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field, fieldState }) => (
            <FormItem className="space-y-2">
              <FormLabel className="flex items-center text-xs font-mono font-bold text-foreground/90 uppercase tracking-wider">
                <AlignLeft className="mr-1.5 h-3.5 w-3.5 text-secondary" /> Scope & Specifications
              </FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Describe your project's goals, tech stack, and primary features. The AI agent uses this description to build matching board tasks..." 
                  className={`min-h-36 bg-background/40 border-border/40 focus:border-primary/50 focus:ring-primary/20 rounded-xl transition-all duration-200 resize-none ${
                    fieldState.error ? "border-destructive/60 bg-destructive/5" : ""
                  }`}
                  {...field} 
                />
              </FormControl>
              <FormDescription className="text-xs text-muted-foreground/70">
                Detail the goals, tech stack, and key objectives. Be descriptive for better AI generation results.
              </FormDescription>
              <FormMessage className="text-xs font-mono" />
            </FormItem>
          )}
        />
        <div className="flex justify-end pt-4 border-t border-border/20">
          <Button 
            type="submit" 
            disabled={isLoading}
            className="w-full sm:w-auto px-6 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/95 hover:to-primary/85 text-primary-foreground font-medium rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Initializing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" /> Instantiate Project
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  )
}
