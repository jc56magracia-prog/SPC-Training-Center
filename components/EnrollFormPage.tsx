"use client"

import {
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
  useRef,
  useState,
} from "react"
import { useRouter } from "next/navigation"

import { createEnrollmentAction } from "@/app/enroll/actions"

import type {
  Course,
  EnrollmentForm,
} from "@/data/types"

const initialForm: EnrollmentForm = {
  fullName: "",
  email: "",
  phone: "",
  selectedCourse: "",
  experience: "",
  schedule: "",
  message: "",
  agreement: false,
}

const benefits = [
  "Career-aligned curriculum",
  "Guided labs and project reviews",
  "Flexible schedules",
  "Certificate after completion",
]

const maxDocumentSize = 6 * 1024 * 1024
const allowedDocumentTypes: Record<string, string[]> = {
  "application/pdf": ["pdf"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
  "application/msword": ["doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    "docx",
  ],
  "text/plain": ["txt"],
}

type FormErrors = Partial<
  Record<keyof EnrollmentForm | "document", string>
>

type EnrollFormPageProps = {
  courses: Course[]
  viewer: {
    email: string
    fullName: string
  }
  selectedCourseId: number | null
}

export default function EnrollFormPage({
  courses,
  viewer,
  selectedCourseId,
}: EnrollFormPageProps) {
  const router = useRouter()
  const documentInputRef =
    useRef<HTMLInputElement | null>(null)

  const [form, setForm] = useState<EnrollmentForm>({
    ...initialForm,
    fullName: viewer.fullName,
    email: viewer.email,
    selectedCourse:
      selectedCourseId &&
      courses.some((course) => course.id === selectedCourseId)
        ? selectedCourseId
        : "",
  })

  const [errors, setErrors] =
    useState<FormErrors>({})

  const [submitting, setSubmitting] =
    useState(false)

  const [successMessage, setSuccessMessage] =
    useState("")

  const [errorMessage, setErrorMessage] =
    useState("")

  const [documentFile, setDocumentFile] =
    useState<File | null>(null)

  function updateTextField(
    field:
      | "fullName"
      | "email"
      | "phone"
      | "experience"
      | "schedule"
      | "message",
    value: string
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))

    clearFieldError(field)
  }

  function updateCourse(
    value: number | ""
  ) {
    setForm((current) => ({
      ...current,
      selectedCourse: value,
    }))

    clearFieldError("selectedCourse")
  }

  function updateAgreement(
    value: boolean
  ) {
    setForm((current) => ({
      ...current,
      agreement: value,
    }))

    clearFieldError("agreement")
  }

  function clearFieldError(
    field: keyof EnrollmentForm
  ) {
    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }))

    setSuccessMessage("")
    setErrorMessage("")
  }

  function handleDocumentChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const selectedFile =
      event.target.files?.[0] ?? null

    setSuccessMessage("")
    setErrorMessage("")
    setErrors((current) => ({
      ...current,
      document: undefined,
    }))

    if (!selectedFile) {
      setDocumentFile(null)
      return
    }

    const documentError =
      getDocumentError(selectedFile)

    if (documentError) {
      setDocumentFile(null)
      setErrors((current) => ({
        ...current,
        document: documentError,
      }))
      event.target.value = ""
      return
    }

    setDocumentFile(selectedFile)
  }

  function validate(): boolean {
    const nextErrors: FormErrors = {}

    if (!form.fullName.trim()) {
      nextErrors.fullName =
        "Full name is required."
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email.trim()
      )
    ) {
      nextErrors.email =
        "Enter a valid email address."
    }

    if (!form.phone.trim()) {
      nextErrors.phone =
        "Phone number is required."
    }

    if (form.selectedCourse === "") {
      nextErrors.selectedCourse =
        "Select a course."
    }

    if (!form.experience) {
      nextErrors.experience =
        "Select your experience level."
    }

    if (!form.schedule) {
      nextErrors.schedule =
        "Select a preferred schedule."
    }

    if (!form.agreement) {
      nextErrors.agreement =
        "You must agree before submitting."
    }

    if (documentFile) {
      const documentError =
        getDocumentError(documentFile)

      if (documentError) {
        nextErrors.document = documentError
      }
    }

    setErrors(nextErrors)

    return (
      Object.keys(nextErrors).length === 0
    )
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    setSuccessMessage("")
    setErrorMessage("")

    if (!validate()) {
      window.requestAnimationFrame(() => {
        document
          .querySelector<HTMLElement>(
            '[aria-invalid="true"]'
          )
          ?.focus()
      })

      return
    }

    setSubmitting(true)

    try {
      const documentData = new FormData()

      if (documentFile) {
        documentData.set(
          "document",
          documentFile
        )
      }

      const result =
        await createEnrollmentAction(
          form,
          documentData
        )

      if (!result.success) {
        if (
          result.error
            ?.toLowerCase()
            .includes("log in")
        ) {
          const currentLocation =
            window.location.pathname +
            window.location.search

          router.replace(
            `/login?redirect=${encodeURIComponent(
              currentLocation
            )}`
          )

          return
        }

        setErrorMessage(
          result.error ??
            "Unable to submit enrollment."
        )

        return
      }

      setForm((current) => ({
        ...initialForm,

        // Keep account details after submission.
        fullName: current.fullName,
        email: current.email,
      }))

      setErrors({})
      setDocumentFile(null)

      if (documentInputRef.current) {
        documentInputRef.current.value = ""
      }

      setSuccessMessage(
        "Enrollment request submitted successfully. Please wait for administrator approval."
      )
    } catch (error) {
      console.error(
        "Enrollment submission error:",
        error
      )

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit enrollment."
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="advisory-page enroll-page container-page grid gap-12 py-16 lg:grid-cols-[0.85fr_1fr] lg:items-start lg:py-24">
      <div className="page-intro">
        <span className="section-badge">
          Start Learning
        </span>

        <h1 className="page-title">
          Enroll in a professional technology
          program.
        </h1>

        <p className="page-description">
          Submit your enrollment request using
          your authenticated account. Course
          materials will become available after
          an administrator approves your
          enrollment.
        </p>

        <div className="mt-8 grid gap-4">
          {benefits.map((item) => (
            <p
              key={item}
              className="flex items-center gap-3 text-slate-300"
            >
              <span
                className="text-cyan-300"
                aria-hidden="true"
              >
                ✓
              </span>

              {item}
            </p>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <MiniCard
            icon="01"
            title="Apply"
            text="Submit your course interest."
          />

          <MiniCard
            icon="02"
            title="Approval"
            text="Wait for administrator approval."
          />

          <MiniCard
            icon="03"
            title="Access"
            text="Open protected course materials."
          />
        </div>
      </div>

      <div className="form-panel fade-up lg:sticky lg:top-28">
        {successMessage && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 rounded-xl border border-emerald-300/30 bg-emerald-400/10 p-4 text-sm text-emerald-200"
          >
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300"
          >
            {errorMessage}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid gap-5"
          noValidate
        >
          <Input
            label="Full name"
            value={form.fullName}
            error={errors.fullName}
            autoComplete="name"
            onChange={(value) =>
              updateTextField(
                "fullName",
                value
              )
            }
          />

          <Input
            label="Email address"
            type="email"
            value={form.email}
            error={errors.email}
            autoComplete="email"
            readOnly
            onChange={(value) =>
              updateTextField(
                "email",
                value
              )
            }
          />

          <p className="-mt-3 text-xs text-slate-500">
            This email comes from your logged-in
            Supabase account.
          </p>

          <Input
            label="Phone number"
            type="tel"
            value={form.phone}
            error={errors.phone}
            autoComplete="tel"
            onChange={(value) =>
              updateTextField(
                "phone",
                value
              )
            }
          />

          <CourseSelect
            label="Selected course"
            value={form.selectedCourse}
            error={errors.selectedCourse}
            courses={courses}
            loading={false}
            onChange={updateCourse}
          />

          <TextSelect
            label="Learning experience"
            value={form.experience}
            error={errors.experience}
            onChange={(value) =>
              updateTextField(
                "experience",
                value
              )
            }
            options={[
              "Beginner",
              "Intermediate",
              "Advanced",
            ]}
          />

          <TextSelect
            label="Preferred schedule"
            value={form.schedule}
            error={errors.schedule}
            onChange={(value) =>
              updateTextField(
                "schedule",
                value
              )
            }
            options={[
              "Weekday evenings",
              "Weekend mornings",
              "Self-paced with check-ins",
            ]}
          />

          <div>
            <label
              htmlFor="message"
              className="field-label"
            >
              Message
            </label>

            <textarea
              id="message"
              value={form.message}
              onChange={(event) =>
                updateTextField(
                  "message",
                  event.target.value
                )
              }
              rows={4}
              placeholder="Tell us about your learning goals"
              className="field resize-y"
            />
          </div>

          <div>
            <label
              htmlFor="enrollment-document"
              className="field-label"
            >
              Résumé / Supporting document
              <span className="ml-2 text-xs font-normal text-slate-500">
                Optional
              </span>
            </label>

            <input
              ref={documentInputRef}
              id="enrollment-document"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.txt"
              onChange={handleDocumentChange}
              disabled={submitting}
              aria-invalid={Boolean(
                errors.document
              )}
              aria-describedby={
                errors.document
                  ? "enrollment-document-error"
                  : "enrollment-document-help"
              }
              className={`field file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-400 file:px-4 file:py-2 file:text-sm file:font-bold file:text-slate-950 ${
                errors.document
                  ? "border-red-400/60 focus:border-red-400"
                  : ""
              }`}
            />

            <p
              id="enrollment-document-help"
              className="mt-2 text-xs text-slate-500"
            >
              Upload a résumé, certificate, portfolio
              sample, ID, or another relevant supporting
              document. PDF, JPG, PNG, DOC, DOCX, or TXT,
              up to 6 MB. Only administrators can access
              this file.
            </p>

            {documentFile && (
              <div className="mt-3 rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100">
                <p className="wrap-break-word font-semibold">
                  {documentFile.name}
                </p>

                <p className="mt-1 text-xs text-cyan-200/70">
                  {formatFileSize(
                    documentFile.size
                  )}
                </p>
              </div>
            )}

            {errors.document && (
              <p
                id="enrollment-document-error"
                className="mt-2 text-sm text-red-300"
              >
                {errors.document}
              </p>
            )}
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-300">
              <input
                type="checkbox"
                checked={form.agreement}
                onChange={(event) =>
                  updateAgreement(
                    event.target.checked
                  )
                }
                aria-invalid={Boolean(
                  errors.agreement
                )}
                aria-describedby={
                  errors.agreement
                    ? "agreement-error"
                    : undefined
                }
                className="mt-1 h-4 w-4 shrink-0 rounded border-slate-700 bg-slate-950 text-cyan-400 focus:ring-cyan-400"
              />

              <span>
                I agree to be contacted about
                enrollment and course support.
              </span>
            </label>

            {errors.agreement && (
              <p
                id="agreement-error"
                className="mt-2 text-sm text-red-300"
              >
                {errors.agreement}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={
              submitting
            }
            className="primary-button flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span aria-hidden="true">
              ↗
            </span>

            <span>
              {submitting
                ? "Submitting..."
                : "Submit Enrollment"}
            </span>
          </button>
        </form>
      </div>
    </section>
  )
}

function MiniCard({
  icon,
  title,
  text,
}: {
  icon: ReactNode
  title: string
  text: string
}) {
  return (
    <div className="glow-border card-hover metric-card h-full hover:border-cyan-400/40">
      <div className="text-sm font-bold text-cyan-300">
        {icon}
      </div>

      <p className="mt-3 font-semibold text-slate-50">
        {title}
      </p>

      <p className="mt-1 text-xs leading-5 text-slate-400">
        {text}
      </p>
    </div>
  )
}

function Input({
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  readOnly = false,
}: {
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
  type?: string
  autoComplete?: string
  readOnly?: boolean
}) {
  const id = createFieldId(label)

  return (
    <div>
      <label
        htmlFor={id}
        className="field-label"
      >
        {label}
      </label>

      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        required
        readOnly={readOnly}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? `${id}-error`
            : undefined
        }
        className={`field ${
          error
            ? "border-red-400/60 focus:border-red-400"
            : ""
        } ${
          readOnly
            ? "cursor-not-allowed opacity-70"
            : ""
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

function CourseSelect({
  label,
  value,
  error,
  courses,
  loading,
  onChange,
}: {
  label: string
  value: number | ""
  error?: string
  courses: Course[]
  loading: boolean
  onChange: (value: number | "") => void
}) {
  const id = createFieldId(label)

  return (
    <div>
      <label
        htmlFor={id}
        className="field-label"
      >
        {label}
      </label>

      <select
        id={id}
        value={value}
        disabled={loading}
        onChange={(event) => {
          const selectedValue =
            event.target.value

          onChange(
            selectedValue === ""
              ? ""
              : Number(selectedValue)
          )
        }}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? `${id}-error`
            : undefined
        }
        className={`field ${
          error
            ? "border-red-400/60 focus:border-red-400"
            : ""
        }`}
      >
        <option value="">
          {loading
            ? "Loading courses..."
            : "Select a course"}
        </option>

        {courses.map((course) => (
          <option
            key={course.id}
            value={course.id}
          >
            {course.title}
          </option>
        ))}
      </select>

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

function TextSelect({
  label,
  value,
  error,
  onChange,
  options,
}: {
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
  options: string[]
}) {
  const id = createFieldId(label)

  return (
    <div>
      <label
        htmlFor={id}
        className="field-label"
      >
        {label}
      </label>

      <select
        id={id}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? `${id}-error`
            : undefined
        }
        className={`field ${
          error
            ? "border-red-400/60 focus:border-red-400"
            : ""
        }`}
      >
        <option value="">
          Select an option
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

function createFieldId(label: string) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

function getDocumentError(file: File) {
  if (file.size <= 0) {
    return "Select a non-empty file."
  }

  if (file.size > maxDocumentSize) {
    return "The file must not exceed 6 MB."
  }

  const extension =
    file.name
      .split(".")
      .pop()
      ?.toLowerCase() ?? ""

  if (
    !allowedDocumentTypes[file.type]?.includes(
      extension
    )
  ) {
    return "Use a PDF, JPG, PNG, DOC, DOCX, or TXT file."
  }

  return null
}

function formatFileSize(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}
