import type { Metadata } from "next"
import Link from "next/link"

import { requireAdmin } from "@/lib/auth"
import "./dashboard.css"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin("/admin")

  return (
    <>
      <nav className="border-b border-slate-800 bg-slate-950/80" aria-label="Administrator navigation">
        <div className="container-page flex flex-wrap gap-2 py-4">
          <Link href="/admin" className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">Analytics</Link>
          <Link href="/admin/courses" className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">Courses</Link>
          <Link href="/admin/instructors" className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">Instructors</Link>
          <Link href="/admin/enrollments" className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">Enrollments</Link>
        </div>
      </nav>
      {children}
    </>
  )
}
