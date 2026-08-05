import AuthPage from "@/components/AuthPage"
import { getSafeRedirectPath } from "@/lib/redirect"

export default function SignupPage({
  searchParams,
}: {
  searchParams?: { redirect?: string | string[] }
}) {
  const redirectValue =
    typeof searchParams?.redirect === "string" ? searchParams.redirect : null
  const redirectPath = getSafeRedirectPath(redirectValue, "/dashboard")

  return <AuthPage mode="signup" redirectPath={redirectPath} />
}
