"use client"

import { type FormEvent, useState } from "react"
import { useRouter } from "next/navigation"

import {
  createInstructorAction,
  updateInstructorAction,
} from "@/app/admin/instructors/actions"
import CourseImagePicker from "@/components/CourseImagePicker"
import type { InstructorForm as InstructorFormValues } from "@/data/types"

const emptyForm: InstructorFormValues = {
  name: "",
  role: "",
  specializations: "",
  experience: "",
  biography: "",
  active: true,
}

export default function InstructorForm({
  instructorId,
  initialValues = emptyForm,
  currentImage,
}: {
  instructorId?: number
  initialValues?: InstructorFormValues
  currentImage?: string
}) {
  const router = useRouter()
  const editing = Boolean(instructorId)
  const [form, setForm] = useState(initialValues)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  function updateField(
    field: keyof InstructorFormValues,
    value: string | boolean
  ) {
    setForm((current) => ({ ...current, [field]: value }))
    setSuccess("")
    setError("")
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSuccess("")
    setError("")

    if (
      !form.name.trim() ||
      !form.role.trim() ||
      !form.specializations.trim() ||
      !form.experience.trim() ||
      !form.biography.trim() ||
      (!editing && !imageFile)
    ) {
      setError("Complete all required instructor fields.")
      return
    }

    setLoading(true)
    const imageData = new FormData()
    if (imageFile) imageData.set("image", imageFile)

    const result = editing
      ? await updateInstructorAction(instructorId!, form, imageData)
      : await createInstructorAction(form, imageData)

    setLoading(false)

    if (!result.success) {
      setError(result.error ?? "Unable to save the instructor.")
      return
    }

    setImageFile(null)
    setSuccess(editing ? "Instructor updated successfully." : "Instructor created successfully.")

    if (!editing && "id" in result && result.id) {
      router.replace(`/admin/instructors/${result.id}/edit`)
    }
    router.refresh()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-7 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8"
      noValidate
    >
      {success && (
        <p role="status" className="rounded-xl border border-emerald-300/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
          {success}
        </p>
      )}
      {error && (
        <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <TextInput label="Full name" value={form.name} onChange={(value) => updateField("name", value)} />
        <TextInput label="Professional role" value={form.role} onChange={(value) => updateField("role", value)} />
        <TextInput label="Experience" value={form.experience} placeholder="Example: 10 years" onChange={(value) => updateField("experience", value)} />
        <div className="md:col-span-2">
          <TextArea
            label="Specializations"
            value={form.specializations}
            placeholder="Enter one specialization per line"
            rows={4}
            onChange={(value) => updateField("specializations", value)}
          />
        </div>
        <div className="md:col-span-2">
          <TextArea
            label="Biography"
            value={form.biography}
            placeholder="Describe the instructor's professional background"
            rows={6}
            onChange={(value) => updateField("biography", value)}
          />
        </div>
        <CourseImagePicker
          file={imageFile}
          currentImage={currentImage}
          label="Instructor photo"
          required={!editing}
          onChange={(file) => {
            setImageFile(file)
            setSuccess("")
            setError("")
          }}
        />
      </div>

      <label className="flex items-center gap-3 text-sm text-slate-300">
        <input
          type="checkbox"
          checked={form.active}
          onChange={(event) => updateField("active", event.target.checked)}
          className="h-4 w-4 rounded border-slate-700 bg-slate-950 text-cyan-400"
        />
        Show this instructor on the public mentors page
      </label>

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Saving..." : editing ? "Update Instructor" : "Add Instructor"}
      </button>
    </form>
  )
}

function TextInput({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string
  value: string
  placeholder?: string
  onChange: (value: string) => void
}) {
  const id = fieldId(label)
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-200">{label}</label>
      <input
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-50 outline-none focus:border-cyan-400"
      />
    </div>
  )
}

function TextArea({
  label,
  value,
  placeholder,
  rows,
  onChange,
}: {
  label: string
  value: string
  placeholder: string
  rows: number
  onChange: (value: string) => void
}) {
  const id = fieldId(label)
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-200">{label}</label>
      <textarea
        id={id}
        value={value}
        rows={rows}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-50 outline-none focus:border-cyan-400"
      />
    </div>
  )
}

function fieldId(label: string) {
  return `instructor-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
}
