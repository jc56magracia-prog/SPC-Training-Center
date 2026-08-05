import type { Metadata } from "next"

import AddCourseForm from "@/components/AddCourseForm"
import { requireAdmin } from "@/lib/auth"

export const metadata: Metadata = { title: "Add Course" }

export default async function NewCoursePage() {
  await requireAdmin("/admin/courses/new")
  return <AddCourseForm />
}
