import { redirect } from "next/navigation"

export default async function LegacyAddCoursePage() {
  redirect("/admin/courses/new")
}
