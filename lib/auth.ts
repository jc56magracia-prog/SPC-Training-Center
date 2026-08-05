import "server-only"

import { redirect } from "next/navigation"
import { cache } from "react"

import { createServerSupabaseClient } from "@/lib/supabase/server"

export type UserRole = "student" | "admin"

export type Viewer = {
  id: string
  email: string
  fullName: string
  role: UserRole
}

const getViewerForRequest = async (): Promise<Viewer | null> => {
  const supabase = await createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single()

  if (!profile || (profile.role !== "student" && profile.role !== "admin")) {
    return null
  }

  return {
    id: user.id,
    email: user.email ?? "",
    fullName:
      profile.full_name ??
      (typeof user.user_metadata?.full_name === "string"
        ? user.user_metadata.full_name
        : user.email ?? "Account"),
    role: profile.role,
  }
}

export const getViewer = cache(getViewerForRequest)

export async function requireStudent(returnPath = "/dashboard") {
  const viewer = await getViewer()

  if (!viewer) {
    redirect(`/login?redirect=${encodeURIComponent(returnPath)}`)
  }

  if (viewer.role !== "student") {
    redirect("/admin")
  }

  return viewer
}

export async function requireAdmin(returnPath = "/admin") {
  const viewer = await getViewer()

  if (!viewer) {
    redirect(`/login?redirect=${encodeURIComponent(returnPath)}`)
  }

  if (viewer.role !== "admin") {
    redirect("/dashboard")
  }

  return viewer
}
