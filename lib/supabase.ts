import { createBrowserClient } from "@supabase/ssr"

let browserClient: ReturnType<typeof createBrowserClient> | null = null

export function getSupabaseClient() {
  if (browserClient) return browserClient

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) {
    throw new Error("Supabase environment variables are missing.")
  }

  browserClient = createBrowserClient(url, key)
  return browserClient
}

export const supabase = typeof window !== "undefined"
  ? getSupabaseClient()
  : (null as unknown as ReturnType<typeof createBrowserClient>)
