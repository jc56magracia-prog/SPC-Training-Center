import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Download, ExternalLink, FileText } from "lucide-react"

import { getMaterialAccess } from "@/lib/materials"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export const metadata: Metadata = {
  title: "Course Material",
  robots: { index: false, follow: false },
}

const officeFileTypes = new Set([
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
])

export default async function MaterialViewerPage({
  params,
}: {
  params: Promise<{ courseID: string }>
}) {
  const { courseID } = await params
  const access = await getMaterialAccess(Number(courseID))

  if (!access.ok && access.status === 401) {
    redirect(`/login?redirect=${encodeURIComponent(`/materials/${courseID}`)}`)
  }

  if (!access.ok) {
    return <MaterialError message={access.message} />
  }

  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase.storage
    .from("course-files")
    .createSignedUrl(access.material.filePath, 10 * 60)

  if (error || !data?.signedUrl) {
    console.error("Failed to create material preview URL:", error?.message)
    return <MaterialError message="The material preview could not be opened." />
  }

  const signedUrl = data.signedUrl
  const isOfficeFile = officeFileTypes.has(access.material.fileType)
  const viewerUrl = isOfficeFile
    ? `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(signedUrl)}`
    : signedUrl

  return (
    <main className="container-page min-h-[75vh] py-12 lg:py-16">
      <header className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <span className="section-badge">Approved material</span>
          <h1 className="mt-4 text-3xl font-bold text-slate-50 sm:text-4xl">
            {access.material.courseTitle}
          </h1>
          <div className="mt-4 flex items-start gap-3 text-sm text-slate-400">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
            <p className="wrap-break-word">
              {access.material.fileName} · {formatFileSize(access.material.fileSize)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-cyan-400"
          >
            Back to dashboard
          </Link>
          <Link
            href={`/materials/${access.material.courseId}/download`}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-300"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download material
          </Link>
        </div>
      </header>

      {isOfficeFile && (
        <p className="mb-4 rounded-xl border border-blue-300/20 bg-blue-400/10 px-4 py-3 text-sm text-blue-100">
          This Word or PowerPoint file is displayed through Microsoft Office Online using a temporary access link.
        </p>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <p className="truncate text-sm font-semibold text-slate-200">{access.material.fileName}</p>
          <a
            href={viewerUrl}
            target="_blank"
            rel="noreferrer"
            className="ml-4 inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
          >
            Open viewer <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <iframe
          src={viewerUrl}
          title={`${access.material.fileName} viewer`}
          className="h-[72vh] min-h-[560px] w-full bg-white"
          referrerPolicy="no-referrer"
          allowFullScreen
        />
      </section>
    </main>
  )
}

function MaterialError({ message }: { message: string }) {
  return (
    <main className="container-page flex min-h-[65vh] items-center justify-center py-16">
      <section className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
        <FileText className="mx-auto h-10 w-10 text-cyan-300" aria-hidden="true" />
        <h1 className="mt-5 text-2xl font-bold text-slate-50">Material unavailable</h1>
        <p className="mt-3 text-slate-400">{message}</p>
        <Link href="/dashboard" className="primary-button mt-6">Back to dashboard</Link>
      </section>
    </main>
  )
}

function formatFileSize(size: number) {
  if (!Number.isFinite(size) || size <= 0) return "Unknown size"
  if (size < 1024) return `${size} bytes`
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
  return `${(size / 1024 / 1024).toFixed(2)} MB`
}
