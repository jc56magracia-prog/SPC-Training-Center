import "server-only"

import { createClient } from "@supabase/supabase-js"

let publicClient: ReturnType<typeof createClient> | undefined
const publicRequestTimeoutMs = 4_000

function fetchWithTimeout(
  input: RequestInfo | URL,
  init?: RequestInit
) {
  const timeoutController = new AbortController()
  const timeoutId = setTimeout(
    () => timeoutController.abort(),
    publicRequestTimeoutMs
  )
  const signal = init?.signal
    ? AbortSignal.any([init.signal, timeoutController.signal])
    : timeoutController.signal

  return fetch(input, {
    ...init,
    signal,
  }).finally(() => clearTimeout(timeoutId))
}

export function createPublicSupabaseClient() {
  if (publicClient) return publicClient

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) {
    throw new Error("Supabase environment variables are missing.")
  }

  publicClient = createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
    global: {
      fetch: fetchWithTimeout,
    },
  })

  return publicClient
}
