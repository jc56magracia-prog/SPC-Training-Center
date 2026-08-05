"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const allowedTypes = ["image/jpeg", "image/png", "image/webp"]
const maxSize = 5 * 1024 * 1024

export default function CourseImagePicker({
  file,
  currentImage,
  label = "Course image",
  required = false,
  onChange,
}: {
  file: File | null
  currentImage?: string
  label?: string
  required?: boolean
  onChange: (file: File | null) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [previewUrl, setPreviewUrl] = useState(currentImage ?? "")
  const [error, setError] = useState("")

  useEffect(() => {
    if (!file) {
      setPreviewUrl(currentImage ?? "")
      if (inputRef.current) inputRef.current.value = ""
      return
    }

    const objectUrl = URL.createObjectURL(file)
    setPreviewUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [currentImage, file])

  function handleFile(selectedFile: File | null) {
    setError("")

    if (!selectedFile) {
      onChange(null)
      return
    }

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Use a JPEG, PNG, or WebP image.")
      onChange(null)
      return
    }

    if (selectedFile.size > maxSize) {
      setError("The image must not exceed 5 MB.")
      onChange(null)
      return
    }

    onChange(selectedFile)
  }

  return (
    <div className="md:col-span-2">
      <label htmlFor="course-image" className="mb-2 block text-sm font-medium text-slate-200">
        {label} {required && <span className="text-red-300">*</span>}
      </label>

      <div className="grid gap-5 sm:grid-cols-[220px_1fr] sm:items-center">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
          {previewUrl ? (
            <Image
              src={previewUrl}
              alt="Course image preview"
              fill
              sizes="220px"
              className="object-cover"
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center px-4 text-center text-sm text-slate-500">
              Select an image to preview it.
            </div>
          )}
        </div>

        <div>
          <input
            ref={inputRef}
            id="course-image"
            type="file"
            accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
            required={required}
            onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
            className="block w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200 file:mr-4 file:rounded-md file:border-0 file:bg-cyan-400 file:px-3 file:py-2 file:font-semibold file:text-slate-950"
          />
          <p className="mt-2 text-xs leading-5 text-slate-500">
            JPEG, PNG, or WebP. Maximum file size: 5 MB.
          </p>
          {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
        </div>
      </div>
    </div>
  )
}
