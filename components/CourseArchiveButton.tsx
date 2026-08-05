"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { setCourseArchivedAction } from "@/app/admin/actions"

export default function CourseArchiveButton({
  courseId,
  archived,
}: {
  courseId: number
  archived: boolean
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleClick() {
    if (!archived && !window.confirm("Archive this course? Existing enrollment history will be kept.")) {
      return
    }

    setLoading(true)
    setError("")
    const result = await setCourseArchivedAction(courseId, !archived)
    setLoading(false)

    if (!result.success) {
      setError(result.error ?? "Unable to update this course.")
      return
    }

    router.refresh()
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => void handleClick()}
        disabled={loading}
        className={`rounded-lg border px-3 py-2 text-sm font-semibold disabled:opacity-60 ${
          archived
            ? "border-emerald-400/40 text-emerald-300"
            : "border-red-400/40 text-red-300"
        }`}
      >
        {loading ? "Saving..." : archived ? "Restore" : "Archive"}
      </button>
      {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
    </div>
  )
}
