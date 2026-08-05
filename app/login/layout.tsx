import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Log in",
  description:
    "Log in to your SPC Training Center account to access courses, enrollment, and course materials.",
}

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
