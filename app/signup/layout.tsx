import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Create an account",
  description:
    "Register as a student at SPC Training Center to enroll in mentor-led technology programs.",
}

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
