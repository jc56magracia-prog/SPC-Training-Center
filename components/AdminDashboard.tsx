import Link from "next/link"
import {
  ArrowUpRight,
  BookOpenCheck,
  Sparkles,
  Star,
  UsersRound,
} from "lucide-react"

import EnrollmentChart from "@/components/EnrollmentChart"
import { getDashboardAnalytics } from "@/data/dashboard"

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value)
}

function formatDate(date?: string) {
  if (!date) return "—"
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date))
}

const barFills = [
  "dash-bar-fill--blue",
  "dash-bar-fill--green",
  "dash-bar-fill--gold",
  "dash-bar-fill--violet",
  "dash-bar-fill--red",
  "dash-bar-fill--cyan",
]

export default async function AdminDashboard() {
  const analytics = await getDashboardAnalytics()

  const featuredPct = analytics.totalCourses
    ? ((analytics.featuredCourses / analytics.totalCourses) * 100).toFixed(1)
    : "0.0"

  const maxCatCount = Math.max(
    0,
    ...analytics.categories.map((c) => c.courseCount),
  )

  return (
    <div className="dash-page">
      {/* ── Page Header ──────────────────────────────────────── */}
      <header className="dash-header">
        <h1>Dashboard</h1>
        <p>Real-time overview of courses, students, and enrollments.</p>
      </header>

      <div className="dash-container">
        {/* ── Stat Cards ────────────────────────────────────── */}
        <section className="dash-stat-grid" aria-label="Key metrics">
          <article className="dash-stat-card dash-stat-card--green">
            <div className="dash-stat-top">
              <span className="dash-stat-icon">
                <BookOpenCheck aria-hidden="true" />
              </span>
              <span className="dash-stat-index">01</span>
            </div>
            <span className="dash-stat-value">
              {formatNumber(analytics.totalCourses)}
            </span>
            <span className="dash-stat-label">
              Total Courses
              <span className="dash-stat-sub">
                Active programs in the catalog
              </span>
            </span>
          </article>

          <article className="dash-stat-card dash-stat-card--gold">
            <div className="dash-stat-top">
              <span className="dash-stat-icon">
                <Sparkles aria-hidden="true" />
              </span>
              <span className="dash-stat-index">02</span>
            </div>
            <span className="dash-stat-value">
              {formatNumber(analytics.featuredCourses)}
            </span>
            <span className="dash-stat-label">
              Featured Courses
              <span className="dash-stat-sub">
                {featuredPct}% of all programs
              </span>
            </span>
          </article>

          <article className="dash-stat-card">
            <div className="dash-stat-top">
              <span className="dash-stat-icon">
                <UsersRound aria-hidden="true" />
              </span>
              <span className="dash-stat-index">03</span>
            </div>
            <span className="dash-stat-value">
              {formatNumber(analytics.totalStudents)}
            </span>
            <span className="dash-stat-label">
              Total Students
              <span className="dash-stat-sub">
                Approved and completed enrollments
              </span>
            </span>
          </article>

          <article className="dash-stat-card dash-stat-card--violet">
            <div className="dash-stat-top">
              <span className="dash-stat-icon">
                <Star aria-hidden="true" />
              </span>
              <span className="dash-stat-index">04</span>
            </div>
            <span className="dash-stat-value">
              {analytics.averageRating.toFixed(1)}
            </span>
            <span className="dash-stat-label">
              Average Rating
              <span className="dash-stat-sub">
                Rating across all programs
              </span>
            </span>
          </article>
        </section>

        {/* ── Analysis Grid ─────────────────────────────────── */}
        <div className="dash-analysis-grid">
          {/* ── Category Distribution ──────────────────────── */}
          <article className="dash-panel">
            <div className="dash-panel-header">
              <div>
                <h2>Courses by Category</h2>
                <p>How the current program catalog is distributed.</p>
              </div>
              <div className="dash-panel-total">
                <strong>{analytics.categories.length}</strong>
                <span>categories</span>
              </div>
            </div>

            {analytics.categories.length === 0 ? (
              <div className="dash-empty">
                <p>No category data available.</p>
              </div>
            ) : (
              <div className="dash-bars">
                {analytics.categories.map((cat, i) => {
                  const width = maxCatCount
                    ? (cat.courseCount / maxCatCount) * 100
                    : 0
                  const share = analytics.totalCourses
                    ? ((cat.courseCount / analytics.totalCourses) * 100).toFixed(0)
                    : "0"
                  return (
                    <div className="dash-bar-row" key={cat.category}>
                      <span className="dash-bar-label">{cat.category}</span>
                      <div className="dash-bar-track">
                        <span
                          className={`dash-bar-fill ${barFills[i % barFills.length]}`}
                          style={{ width: `${width}%` }}
                        />
                      </div>
                      <span className="dash-bar-count">
                        {cat.courseCount}
                        <span className="dash-bar-pct"> ({share}%)</span>
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </article>

          {/* ── Enrollment Trend ────────────────────────────── */}
          <article className="dash-panel">
            <div className="dash-panel-header">
              <div>
                <h2>Enrollment Trend</h2>
                <p>Monthly enrollment activity over time.</p>
              </div>
            </div>

            {analytics.enrollmentTrend.length === 0 ? (
              <div className="dash-empty">
                <p>No enrollment data available yet.</p>
              </div>
            ) : (
              <EnrollmentChart trend={analytics.enrollmentTrend} />
            )}
          </article>
        </div>

        {/* ── Recent Courses Table ───────────────────────────── */}
        <article className="dash-panel dash-table-panel">
          <div className="dash-table-header">
            <div>
              <h2>Recently Added Courses</h2>
              <p>The newest programs available in the training catalog.</p>
            </div>
            <Link href="/admin/courses" className="dash-table-link">
              View all <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          {analytics.recentCourses.length === 0 ? (
            <div className="dash-empty">
              <p>No courses available yet.</p>
            </div>
          ) : (
            <div className="dash-table-wrap">
              <table className="dash-table">
                <caption className="sr-only">
                  Recently added courses and their performance
                </caption>
                <thead>
                  <tr>
                    <th scope="col">title</th>
                    <th scope="col">category</th>
                    <th scope="col">students</th>
                    <th scope="col">rating</th>
                    <th scope="col">created_at</th>
                    <th scope="col">
                      <span className="sr-only">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.recentCourses.map((course) => (
                    <tr key={course.id}>
                      <td>
                        <Link
                          href={`/courses/${course.id}`}
                          className="dash-table-link-cell"
                        >
                          {course.title}
                        </Link>
                      </td>
                      <td>
                        <span className="dash-table-pill">{course.category}</span>
                      </td>
                      <td>
                        <span className="dash-table-metric">
                          <UsersRound aria-hidden="true" />
                          {formatNumber(course.students)}
                        </span>
                      </td>
                      <td>
                        <span className="dash-table-stars">
                          <Star aria-hidden="true" />
                          {course.rating.toFixed(1)}
                        </span>
                      </td>
                      <td style={{ color: "rgba(255, 255, 255, 0.32)" }}>{formatDate(course.createdAt)}</td>
                      <td>
                        <Link
                          href={`/admin/courses/${course.id}/edit`}
                          className="dash-table-link"
                          aria-label={`Edit ${course.title}`}
                        >
                          edit <ArrowUpRight aria-hidden="true" style={{ width: "0.5rem", display: "inline" }} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </article>
      </div>
    </div>
  )
}
