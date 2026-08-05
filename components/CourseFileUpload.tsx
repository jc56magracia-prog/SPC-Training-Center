"use client"

import {
  type ChangeEvent,
  useRef,
  useState,
} from "react"
import { useRouter } from "next/navigation"

import { uploadCourseFileAction } from "@/app/admin/actions"

type CourseFileUploadProps = {
  courseId: number
  currentFileName?: string
  currentFilePath?: string
}

const allowedFileTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "text/plain",
]

const allowedFileExtensions = [
  "pdf",
  "doc",
  "docx",
  "ppt",
  "pptx",
  "txt",
]

const maxFileSize = 6 * 1024 * 1024

export default function CourseFileUpload({
  courseId,
  currentFileName,
  currentFilePath,
}: CourseFileUploadProps) {
  const router = useRouter()

  const fileInputRef =
    useRef<HTMLInputElement | null>(null)

  const [file, setFile] =
    useState<File | null>(null)

  const [uploading, setUploading] =
    useState(false)

  const [success, setSuccess] =
    useState("")

  const [errorMessage, setErrorMessage] =
    useState("")

  const hasCurrentFile = Boolean(
    currentFileName || currentFilePath
  )

  function handleFileChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const selectedFile =
      event.target.files?.[0] ?? null

    setSuccess("")
    setErrorMessage("")

    if (!selectedFile) {
      setFile(null)
      return
    }

    const extension =
      selectedFile.name
        .split(".")
        .pop()
        ?.toLowerCase() ?? ""

    const validMimeType =
      allowedFileTypes.includes(
        selectedFile.type
      )

    const validExtension =
      allowedFileExtensions.includes(
        extension
      )

    if (!validMimeType && !validExtension) {
      setFile(null)

      setErrorMessage(
        "Only PDF, DOC, DOCX, PPT, PPTX, and TXT files are allowed."
      )

      event.target.value = ""
      return
    }

    if (selectedFile.size > maxFileSize) {
      setFile(null)

      setErrorMessage(
        "The file must not exceed 6 MB."
      )

      event.target.value = ""
      return
    }

    setFile(selectedFile)
  }

  async function handleUpload() {
    if (!file) {
      setErrorMessage(
        "Please select a file first."
      )
      return
    }

    setUploading(true)
    setSuccess("")
    setErrorMessage("")

    try {
      const formData = new FormData()

      formData.set(
        "courseId",
        String(courseId)
      )

      formData.set("file", file)

      /*
       * This is only informational.
       * The server action should still retrieve
       * the existing path from the database
       * before deleting or replacing a file.
       */
      if (currentFilePath) {
        formData.set(
          "currentFilePath",
          currentFilePath
        )
      }

      const result =
        await uploadCourseFileAction(
          formData
        )

      if (!result.success) {
        throw new Error(
          result.error ??
            "Unable to upload the course file."
        )
      }

      setFile(null)

      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }

      setSuccess(
        hasCurrentFile
          ? "Private course file replaced successfully."
          : "Private course file uploaded successfully."
      )

      router.refresh()
    } catch (error) {
      console.error(
        "Course file upload error:",
        error
      )

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to upload the course file."
      )
    } finally {
      setUploading(false)
    }
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-bold text-slate-50">
        Course File
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        Upload a private PDF, DOC, DOCX, PPT,
        PPTX, or TXT file. Maximum size is
        6 MB.
      </p>

      {hasCurrentFile && (
        <div className="mt-4 rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-400">
            Current file
          </p>

          <p className="mt-1 wrap-break-word text-sm text-cyan-200">
            {currentFileName ??
              "Uploaded course file"}
          </p>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
        onChange={handleFileChange}
        disabled={uploading}
        className="mt-5 block w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
      />

      {file && (
        <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-300">
          <p className="wrap-break-word font-semibold text-slate-50">
            {file.name}
          </p>

          <p className="mt-1 text-slate-400">
            {(
              file.size /
              1024 /
              1024
            ).toFixed(2)}{" "}
            MB
          </p>
        </div>
      )}

      {success && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-200"
        >
          {success}
        </p>
      )}

      {errorMessage && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300"
        >
          {errorMessage}
        </p>
      )}

      <button
        type="button"
        onClick={() =>
          void handleUpload()
        }
        disabled={!file || uploading}
        className="mt-5 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {uploading
          ? "Uploading..."
          : hasCurrentFile
            ? "Replace File"
            : "Upload File"}
      </button>
    </section>
  )
}
