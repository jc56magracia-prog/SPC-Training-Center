"use client"

import {
  type FormEvent,
  useState,
} from "react"
import { useRouter } from "next/navigation"

import { createCourseAction } from "@/app/admin/actions"
import CourseImagePicker from "@/components/CourseImagePicker"
import type { CourseForm } from "@/data/types"

const initialForm: CourseForm = {
  title: "",
  description: "",
  category: "",
  instructor: "",
  duration: "",
  level: "",
  image: "",
  objectives: "",
  modules: "",
}

export default function AddCourseForm() {
  const router = useRouter()

  const [form, setForm] =
    useState<CourseForm>(initialForm)

  const [loading, setLoading] =
    useState(false)

  const [imageFile, setImageFile] =
    useState<File | null>(null)

  const [message, setMessage] =
    useState("")

  const [errorMessage, setErrorMessage] =
    useState("")

  function updateField(
    field: keyof CourseForm,
    value: string
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))

    setMessage("")
    setErrorMessage("")
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    setMessage("")
    setErrorMessage("")

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.category.trim() ||
      !form.instructor.trim() ||
      !form.duration.trim() ||
      !form.level.trim() ||
      !imageFile
    ) {
      setErrorMessage(
        "Please complete all required fields."
      )

      return
    }

    setLoading(true)

    const imageData = new FormData()
    imageData.set("image", imageFile)
    const result = await createCourseAction(form, imageData)

    setLoading(false)

    if (!result.success) {
      setErrorMessage(result.error ?? "Unable to create the course.")
      return
    }

    setMessage(
      `Course created successfully with ID ${result.id}.`
    )

    setForm(initialForm)
    setImageFile(null)

    router.refresh()
  }

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-16">
      <section className="mx-auto max-w-4xl">
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
            Admin Workspace
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-slate-50">
            Add a new course
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-8"
        >
          {message && (
            <p className="rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-200">
              {message}
            </p>
          )}

          {errorMessage && (
            <p className="rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
              {errorMessage}
            </p>
          )}

          <FormInput
            label="Course title"
            value={form.title}
            onChange={(value) =>
              updateField("title", value)
            }
          />

          <FormInput
            label="Category"
            value={form.category}
            onChange={(value) =>
              updateField("category", value)
            }
          />

          <FormTextarea
            label="Description"
            value={form.description}
            onChange={(value) =>
              updateField("description", value)
            }
          />

          <FormInput
            label="Instructor"
            value={form.instructor}
            onChange={(value) =>
              updateField("instructor", value)
            }
          />

          <FormInput
            label="Duration"
            value={form.duration}
            placeholder="Example: 8 weeks"
            onChange={(value) =>
              updateField("duration", value)
            }
          />

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Level
            </label>

            <select
              value={form.level}
              onChange={(event) =>
                updateField(
                  "level",
                  event.target.value
                )
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-50 outline-none focus:border-cyan-400"
            >
              <option value="">
                Select a level
              </option>
              <option value="Beginner">
                Beginner
              </option>
              <option value="Intermediate">
                Intermediate
              </option>
              <option value="Advanced">
                Advanced
              </option>
            </select>
          </div>

          <CourseImagePicker
            file={imageFile}
            required
            onChange={(file) => {
              setImageFile(file)
              setMessage("")
              setErrorMessage("")
            }}
          />

          <FormTextarea
            label="Learning objectives"
            value={form.objectives}
            placeholder="Enter one objective per line"
            onChange={(value) =>
              updateField(
                "objectives",
                value
              )
            }
          />

          <FormTextarea
            label="Course modules"
            value={form.modules}
            placeholder="Enter one module per line"
            onChange={(value) =>
              updateField("modules", value)
            }
          />

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
          >
            {loading
              ? "Creating..."
              : "Create Course"}
          </button>
        </form>
      </section>
    </div>
  )
}

function FormInput({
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
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-200">
        {label}
      </label>

      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-50 outline-none focus:border-cyan-400"
      />
    </div>
  )
}

function FormTextarea({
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
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-200">
        {label}
      </label>

      <textarea
        value={value}
        rows={5}
        placeholder={placeholder}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-50 outline-none focus:border-cyan-400"
      />
    </div>
  )
}
