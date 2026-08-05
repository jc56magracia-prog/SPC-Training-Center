"use client"

import {
  type FormEvent,
  type ReactNode,
  useState,
} from "react"
import { useRouter } from "next/navigation"

import { updateCourseAction } from "@/app/admin/actions"
import CourseImagePicker from "@/components/CourseImagePicker"
import type { Course, CourseForm } from "@/data/types"

type EditCourseFormState = CourseForm

type FormErrors = Partial<
  Record<keyof EditCourseFormState, string>
>

const requiredFields: Array<
  keyof EditCourseFormState
> = [
  "title",
  "description",
  "category",
  "instructor",
  "duration",
  "level",
  "image",
]

export default function EditCourseForm({
  course,
}: {
  course: Course
}) {
  const router = useRouter()

  const [form, setForm] =
    useState<EditCourseFormState>({
      title: course.title,
      description: course.description,
      category: course.category,
      instructor: course.instructor,
      duration: course.duration,
      level: course.level,
      image: course.image,
      objectives: course.objectives.join("\n"),
      modules: course.modules.join("\n"),
    })

  const [errors, setErrors] =
    useState<FormErrors>({})

  const [loading, setLoading] =
    useState(false)

  const [imageFile, setImageFile] =
    useState<File | null>(null)

  const [success, setSuccess] =
    useState(false)

  const [submitError, setSubmitError] =
    useState("")

  function updateField(
    field: keyof EditCourseFormState,
    value: string
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))

    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }))

    setSuccess(false)
    setSubmitError("")
  }

  function validate() {
    const nextErrors: FormErrors = {}

    requiredFields.forEach((field) => {
      if (!form[field].trim()) {
        nextErrors[field] =
          "This field is required."
      }
    })

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    setSuccess(false)
    setSubmitError("")

    if (!validate()) {
      return
    }

    setLoading(true)

    const imageData = new FormData()
    if (imageFile) imageData.set("image", imageFile)
    const result = await updateCourseAction(course.id, form, imageData)

    setLoading(false)

    if (!result.success) {
      setSubmitError(result.error ?? "Unable to update the course.")
      return
    }

    setSuccess(true)
    setImageFile(null)

    router.refresh()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8"
      noValidate
    >
      {success && (
        <div
          role="status"
          className="rounded-xl border border-cyan-300/30 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-200"
        >
          Course updated successfully.
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300"
        >
          {submitError}
        </div>
      )}

      <FormSection title="Basic Information">
        <Input
          label="Course title"
          value={form.title}
          error={errors.title}
          onChange={(value) =>
            updateField("title", value)
          }
        />

        <Input
          label="Category"
          value={form.category}
          error={errors.category}
          onChange={(value) =>
            updateField("category", value)
          }
        />

        <Textarea
          label="Description"
          value={form.description}
          error={errors.description}
          onChange={(value) =>
            updateField("description", value)
          }
        />
      </FormSection>

      <FormSection title="Course Details">
        <Input
          label="Instructor"
          value={form.instructor}
          error={errors.instructor}
          onChange={(value) =>
            updateField("instructor", value)
          }
        />

        <Input
          label="Duration"
          value={form.duration}
          error={errors.duration}
          placeholder="Example: 8 weeks"
          onChange={(value) =>
            updateField("duration", value)
          }
        />

        <Select
          label="Level"
          value={form.level}
          error={errors.level}
          options={[
            "Beginner",
            "Intermediate",
            "Advanced",
          ]}
          onChange={(value) =>
            updateField("level", value)
          }
        />
      </FormSection>

      <FormSection title="Media">
        <CourseImagePicker
          file={imageFile}
          currentImage={course.image}
          onChange={(file) => {
            setImageFile(file)
            setSuccess(false)
            setSubmitError("")
          }}
        />
      </FormSection>

      <FormSection title="Learning Content">
        <Textarea
          label="Learning objectives"
          value={form.objectives}
          placeholder="Enter one objective per line"
          onChange={(value) =>
            updateField("objectives", value)
          }
        />

        <Textarea
          label="Course modules"
          value={form.modules}
          placeholder="Enter one module per line"
          onChange={(value) =>
            updateField("modules", value)
          }
        />
      </FormSection>

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading
          ? "Updating..."
          : "Update Course"}
      </button>
    </form>
  )
}

function FormSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section>
      <h2 className="mb-5 text-lg font-semibold text-slate-50">
        {title}
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        {children}
      </div>
    </section>
  )
}

function Input({
  label,
  value,
  error,
  placeholder,
  onChange,
}: {
  label: string
  value: string
  error?: string
  placeholder?: string
  onChange: (value: string) => void
}) {
  const id = createFieldId(label)

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-slate-200"
      >
        {label}
      </label>

      <input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(event) =>
          onChange(event.target.value)
        }
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${id}-error` : undefined
        }
        className={`w-full rounded-lg border bg-slate-950 px-4 py-3 text-sm text-slate-50 outline-none transition ${
          error
            ? "border-red-400 focus:border-red-400"
            : "border-slate-700 focus:border-cyan-400"
        }`}
      />

      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 text-sm text-red-300"
        >
          {error}
        </p>
      )}
    </div>
  )
}

function Select({
  label,
  value,
  error,
  options,
  onChange,
}: {
  label: string
  value: string
  error?: string
  options: string[]
  onChange: (value: string) => void
}) {
  const id = createFieldId(label)

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-slate-200"
      >
        {label}
      </label>

      <select
        id={id}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className={`w-full rounded-lg border bg-slate-950 px-4 py-3 text-sm text-slate-50 outline-none transition ${
          error
            ? "border-red-400 focus:border-red-400"
            : "border-slate-700 focus:border-cyan-400"
        }`}
      >
        <option value="">
          Select a level
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}

function Textarea({
  label,
  value,
  error,
  placeholder,
  onChange,
}: {
  label: string
  value: string
  error?: string
  placeholder?: string
  onChange: (value: string) => void
}) {
  const id = createFieldId(label)

  return (
    <div className="md:col-span-2">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-slate-200"
      >
        {label}
      </label>

      <textarea
        id={id}
        value={value}
        rows={5}
        placeholder={placeholder}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className={`w-full resize-y rounded-lg border bg-slate-950 px-4 py-3 text-sm text-slate-50 outline-none transition ${
          error
            ? "border-red-400 focus:border-red-400"
            : "border-slate-700 focus:border-cyan-400"
        }`}
      />

      {error && (
        <p className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}

function createFieldId(label: string) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}
