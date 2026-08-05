const BLOCKED_REDIRECT_PATHS = ["/login", "/signup"]

export function getSafeRedirectPath(value: string | null, fallback: string) {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    value.includes("\u0000") ||
    BLOCKED_REDIRECT_PATHS.includes(value)
  ) {
    return fallback
  }

  return value
}
