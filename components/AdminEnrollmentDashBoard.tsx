"use client"

import {
  useMemo,
  useState,
} from "react"

import {
  deleteEnrollmentAction,
  updateEnrollmentStatusAction,
} from "@/app/admin/actions"

import type {
  Enrollment,
  EnrollmentStatus,
} from "@/data/types"

type StatusFilter =
  | "all"
  | EnrollmentStatus

const statusOptions: {
  value: EnrollmentStatus
  label: string
}[] = [
  {
    value: "pending",
    label: "Pending",
  },
  {
    value: "approved",
    label: "Approved",
  },
  {
    value: "rejected",
    label: "Rejected",
  },
  {
    value: "completed",
    label: "Completed",
  },
]

export default function AdminEnrollmentDashboard({
  initialEnrollments,
  administratorName,
  loadError,
}: {
  initialEnrollments: Enrollment[]
  administratorName: string
  loadError: string
}) {
  const [enrollments, setEnrollments] =
    useState<Enrollment[]>(initialEnrollments)

  const [loadingEnrollments, setLoadingEnrollments] =
    useState(false)

  const [search, setSearch] =
    useState("")

  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("all")

  const [updatingId, setUpdatingId] =
    useState<number | null>(null)

  const [deletingId, setDeletingId] =
    useState<number | null>(null)

  const [successMessage, setSuccessMessage] =
    useState("")

  const [errorMessage, setErrorMessage] =
    useState(loadError)

  const filteredEnrollments =
    useMemo(() => {
      const normalizedSearch =
        search.trim().toLowerCase()

      return enrollments.filter(
        (enrollment) => {
          const matchesStatus =
            statusFilter === "all" ||
            enrollment.status ===
              statusFilter

          const matchesSearch =
            !normalizedSearch ||
            enrollment.fullName
              .toLowerCase()
              .includes(normalizedSearch) ||
            enrollment.email
              .toLowerCase()
              .includes(normalizedSearch) ||
            enrollment.courseTitle
              ?.toLowerCase()
              .includes(normalizedSearch) ||
            String(enrollment.courseId).includes(
              normalizedSearch
            )

          return (
            matchesStatus &&
            matchesSearch
          )
        }
      )
    }, [
      enrollments,
      search,
      statusFilter,
    ])

  const totals = useMemo(() => {
    return {
      all: enrollments.length,

      pending: enrollments.filter(
        (item) =>
          item.status === "pending"
      ).length,

      approved: enrollments.filter(
        (item) =>
          item.status === "approved"
      ).length,

      rejected: enrollments.filter(
        (item) =>
          item.status === "rejected"
      ).length,

      completed: enrollments.filter(
        (item) =>
          item.status === "completed"
      ).length,
    }
  }, [enrollments])

  async function handleStatusUpdate(
    enrollmentId: number,
    status: EnrollmentStatus
  ) {
    const enrollment =
      enrollments.find(
        (item) =>
          item.id === enrollmentId
      )

    if (!enrollment) {
      setErrorMessage(
        "Enrollment could not be found."
      )
      return
    }

    if (enrollment.status === status) {
      return
    }

    setUpdatingId(enrollmentId)
    setSuccessMessage("")
    setErrorMessage("")

    try {
      const result =
        await updateEnrollmentStatusAction(
          enrollmentId,
          status
        )

      if (!result.success) {
        setErrorMessage(
          result.error ??
            "Unable to update enrollment."
        )
        return
      }

      setEnrollments((current) =>
        current.map((item) =>
          item.id === enrollmentId
            ? {
                ...item,
                status,
              }
            : item
        )
      )

      setSuccessMessage(
        `${enrollment.fullName}'s enrollment was marked as ${status}.`
      )
    } catch (error) {
      console.error(
        "Enrollment update failed:",
        error
      )

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to update enrollment."
      )
    } finally {
      setUpdatingId(null)
    }
  }

  async function handleDelete(
    enrollment: Enrollment
  ) {
    const confirmed =
      window.confirm(
        `Delete the enrollment request from ${enrollment.fullName}?`
      )

    if (!confirmed) {
      return
    }

    setDeletingId(enrollment.id)
    setSuccessMessage("")
    setErrorMessage("")

    try {
      const result =
        await deleteEnrollmentAction(
          enrollment.id
        )

      if (!result.success) {
        setErrorMessage(
          result.error ??
            "Unable to delete enrollment."
        )
        return
      }

      setEnrollments((current) =>
        current.filter(
          (item) =>
            item.id !== enrollment.id
        )
      )

      setSuccessMessage(
        `${enrollment.fullName}'s enrollment was deleted.`
      )
    } catch (error) {
      console.error(
        "Enrollment deletion failed:",
        error
      )

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to delete enrollment."
      )
    } finally {
      setDeletingId(null)
    }
  }

  async function handleRefresh() {
    setSuccessMessage("")
    setErrorMessage("")
    setLoadingEnrollments(true)
    window.location.reload()
  }

  return (
    <main className="container-page min-h-screen py-16 lg:py-24">
      <section className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="section-badge">
            Administrator
          </span>

          <h1 className="mt-4 text-3xl font-bold text-slate-50 sm:text-4xl">
            Enrollment Dashboard
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Review student enrollment requests,
            approve access to course materials,
            reject requests, and mark finished
            courses as completed.
          </p>

          <p className="mt-3 text-sm text-cyan-300">
            Signed in as {administratorName}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              void handleRefresh()
            }
            disabled={loadingEnrollments}
            className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loadingEnrollments
              ? "Refreshing..."
              : "Refresh"}
          </button>

        </div>
      </section>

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

      <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          label="All requests"
          value={totals.all}
        />

        <StatCard
          label="Pending"
          value={totals.pending}
        />

        <StatCard
          label="Approved"
          value={totals.approved}
        />

        <StatCard
          label="Rejected"
          value={totals.rejected}
        />

        <StatCard
          label="Completed"
          value={totals.completed}
        />
      </section>

      <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <div>
            <label
              htmlFor="enrollment-search"
              className="field-label"
            >
              Search enrollments
            </label>

            <input
              id="enrollment-search"
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search by student, email, course, or course ID"
              className="field"
            />
          </div>

          <div>
            <label
              htmlFor="status-filter"
              className="field-label"
            >
              Status
            </label>

            <select
              id="status-filter"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target
                    .value as StatusFilter
                )
              }
              className="field"
            >
              <option value="all">
                All statuses
              </option>

              {statusOptions.map(
                (option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                )
              )}
            </select>
          </div>
        </div>
      </section>

      {loadingEnrollments ? (
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-700 border-t-cyan-400" />

          <p className="mt-4 text-sm text-slate-400">
            Loading enrollment requests...
          </p>
        </section>
      ) : filteredEnrollments.length ===
        0 ? (
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
          <h2 className="text-xl font-semibold text-slate-100">
            No enrollments found
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            There are no enrollment requests
            matching the current filters.
          </p>
        </section>
      ) : (
        <section className="grid gap-5">
          {filteredEnrollments.map(
            (enrollment) => (
              <EnrollmentCard
                key={enrollment.id}
                enrollment={enrollment}
                updating={
                  updatingId ===
                  enrollment.id
                }
                deleting={
                  deletingId ===
                  enrollment.id
                }
                onStatusUpdate={
                  handleStatusUpdate
                }
                onDelete={handleDelete}
              />
            )
          )}
        </section>
      )}
    </main>
  )
}

function StatCard({
  label,
  value,
}: {
  label: string
  value: number
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <p className="text-sm text-slate-400">
        {label}
      </p>

      <p className="mt-2 text-3xl font-bold text-slate-50">
        {value}
      </p>
    </div>
  )
}

function EnrollmentCard({
  enrollment,
  updating,
  deleting,
  onStatusUpdate,
  onDelete,
}: {
  enrollment: Enrollment
  updating: boolean
  deleting: boolean
  onStatusUpdate: (
    enrollmentId: number,
    status: EnrollmentStatus
  ) => Promise<void>
  onDelete: (
    enrollment: Enrollment
  ) => Promise<void>
}) {
  const busy =
    updating || deleting

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold text-slate-50">
              {enrollment.fullName}
            </h2>

            <StatusBadge
              status={enrollment.status}
            />
          </div>

          <p className="mt-2 break-all text-sm text-cyan-300">
            {enrollment.email}
          </p>

          <p className="mt-1 text-sm text-slate-400">
            {enrollment.phone}
          </p>
        </div>

        <div className="text-left xl:text-right">
          <p className="text-sm font-semibold text-slate-100">
            {enrollment.courseTitle ??
              `Course #${enrollment.courseId}`}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Submitted{" "}
            {formatDate(
              enrollment.createdAt
            )}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <DetailItem
          label="Experience"
          value={enrollment.experience}
        />

        <DetailItem
          label="Preferred schedule"
          value={enrollment.schedule}
        />

        <DetailItem
          label="Agreement"
          value={
            enrollment.agreement
              ? "Accepted"
              : "Not accepted"
          }
        />
      </div>

      {enrollment.documentName && (
        <div className="mt-5 flex flex-col gap-4 rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-cyan-300">
              Résumé / supporting document
            </p>

            <p className="mt-2 wrap-break-word text-sm font-semibold text-slate-100">
              {enrollment.documentName}
            </p>

            {enrollment.documentSize !==
              undefined && (
              <p className="mt-1 text-xs text-slate-400">
                {formatFileSize(
                  enrollment.documentSize
                )}
              </p>
            )}
          </div>

          <a
            href={`/admin/enrollments/${enrollment.id}/document`}
            className="shrink-0 rounded-lg bg-cyan-400 px-4 py-2 text-center text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Download document
          </a>
        </div>
      )}

      {enrollment.message && (
        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Student message
          </p>

          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-300">
            {enrollment.message}
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <ActionButton
          label="Approve"
          disabled={
            busy ||
            enrollment.status ===
              "approved"
          }
          onClick={() =>
            void onStatusUpdate(
              enrollment.id,
              "approved"
            )
          }
        />

        <ActionButton
          label="Reject"
          disabled={
            busy ||
            enrollment.status ===
              "rejected"
          }
          onClick={() =>
            void onStatusUpdate(
              enrollment.id,
              "rejected"
            )
          }
        />

        <ActionButton
          label="Mark completed"
          disabled={
            busy ||
            enrollment.status ===
              "completed"
          }
          onClick={() =>
            void onStatusUpdate(
              enrollment.id,
              "completed"
            )
          }
        />

        <ActionButton
          label="Set pending"
          disabled={
            busy ||
            enrollment.status ===
              "pending"
          }
          onClick={() =>
            void onStatusUpdate(
              enrollment.id,
              "pending"
            )
          }
        />

        <button
          type="button"
          disabled={busy}
          onClick={() =>
            void onDelete(enrollment)
          }
          className="rounded-lg border border-red-400/40 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-400/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {deleting
            ? "Deleting..."
            : "Delete"}
        </button>
      </div>

      {updating && (
        <p className="mt-4 text-sm text-cyan-300">
          Updating enrollment status...
        </p>
      )}
    </article>
  )
}

function ActionButton({
  label,
  disabled,
  onClick,
}: {
  label: string
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {label}
    </button>
  )
}

function DetailItem({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-sm text-slate-200">
        {value}
      </p>
    </div>
  )
}

function StatusBadge({
  status,
}: {
  status: EnrollmentStatus
}) {
  const styles: Record<
    EnrollmentStatus,
    string
  > = {
    pending:
      "border-amber-300/30 bg-amber-400/10 text-amber-200",

    approved:
      "border-cyan-300/30 bg-cyan-400/10 text-cyan-200",

    rejected:
      "border-red-300/30 bg-red-400/10 text-red-200",

    completed:
      "border-emerald-300/30 bg-emerald-400/10 text-emerald-200",
  }

  return (
    <span
      className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}
    >
      {status}
    </span>
  )
}

function formatDate(value: string) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat(
    "en-PH",
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  ).format(date)
}

function formatFileSize(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}
