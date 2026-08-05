import type { Metadata } from "next"

import InstructorForm from "@/components/InstructorForm"
import { requireAdmin } from "@/lib/auth"

export const metadata: Metadata = { title: "Add Instructor" }

export default async function NewInstructorPage() {
  await requireAdmin("/admin/instructors/new")

  return (
    <main className="container-page min-h-[70vh] py-16">
      <div className="mx-auto max-w-4xl">
        <span className="section-badge">Admin workspace</span>
        <h1 className="mt-4 text-3xl font-bold text-slate-50">Add an instructor</h1>
        <p className="mb-8 mt-3 text-slate-400">Create a mentor profile for the public instructor directory.</p>
        <InstructorForm />
      </div>
    </main>
  )
}
