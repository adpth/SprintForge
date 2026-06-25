"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClientComponentClient } from "@/lib/supabase-client"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import Link from "next/link"

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
})

export function LoginForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const supabase = createClientComponentClient()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      })

      if (error) {
        let friendlyMessage = error.message
        
        if (error.message.toLowerCase().includes("email not confirmed")) {
          friendlyMessage = "Your email address has not been verified yet. Please check your inbox (and spam folder) for the verification link."
        } else if (error.message.toLowerCase().includes("invalid login credentials")) {
          friendlyMessage = "Incorrect email or password. Please verify your credentials and try again."
        } else if (error.message.toLowerCase().includes("rate limit") || error.status === 429) {
          friendlyMessage = "Too many login attempts. Please wait a few minutes before trying again."
        }

        toast({
          variant: "destructive",
          title: "Login failed",
          description: friendlyMessage,
        })
        return
      }

      router.refresh()
      router.push("/dashboard")
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again.",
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
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </Button>
        <div className="text-center text-[10px] leading-relaxed text-muted-foreground/80 bg-muted/20 p-3 rounded-xl border border-border/30">
          <strong>Tip:</strong> If you get "Email not confirmed", ensure you checked your inbox, or disable the <em>"Confirm email"</em> toggle under <strong>Authentication &rarr; Providers &rarr; Email</strong> in your Supabase Dashboard for mock logins.
        </div>
        <div className="text-center text-sm">
          <Link href="/reset-password" className="text-primary hover:underline">
            Forgot password?
          </Link>
          <div className="mt-2">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-primary hover:underline">
              Sign up
            </Link>
          </div>
        </div>
      </form>
    </Form>
  )
}

