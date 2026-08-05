import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowUpRight,
  BookOpenCheck,
  GraduationCap,
  Layers3,
  Sparkles,
  Star,
  UsersRound,
  UserRoundCog,
} from "lucide-react"

import { getDashboardAnalytics } from "@/data/dashboard"
import { requireAdmin } from "@/lib/auth"

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value)
}

function formatDate(date?: string) {
  if (!date) return "No date"

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date))
}

export default async function AdminAnalyticsDashboard() {
  await requireAdmin("/admin")
  const analytics = await getDashboardAnalytics()
  const featuredPercentage = analytics.totalCourses
    ? (analytics.featuredCourses / analytics.totalCourses) * 100
    : 0
  const averageStudents = analytics.totalCourses
    ? Math.round(analytics.totalStudents / analytics.totalCourses)
    : 0
  const highestCategoryCount = Math.max(
    0,
    ...analytics.categories.map((category) => category.courseCount),
  )

  const statCards = [
    {
      label: "Total Courses",
      value: formatNumber(analytics.totalCourses),
      description: "Active programs in the catalog",
      icon: BookOpenCheck,
      tone: "mint",
    },
    {
      label: "Featured Courses",
      value: formatNumber(analytics.featuredCourses),
      description: `${featuredPercentage.toFixed(1)}% of all programs`,
      icon: Sparkles,
      tone: "gold",
    },
    {
      label: "Total Students",
      value: formatNumber(analytics.totalStudents),
      description: "Approved and completed enrollments",
      icon: UsersRound,
      tone: "blue",
    },
    {
      label: "Average Rating",
      value: analytics.averageRating.toFixed(1),
      description: "Rating across all programs",
      icon: Star,
      tone: "violet",
    },
  ]

  return (
    <div className="dashboard-page">
      <div className="dashboard-ambient" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="container-page dashboard-shell">
        <header className="dashboard-hero" data-reveal-group>
          <div className="dashboard-hero-copy">
            <p className="section-badge">
              <span /> Admin workspace
            </p>
            <h1>
              Training center <span>at a glance.</span>
            </h1>
            <p>
              A real-time view of course inventory, learner participation, and
              program performance across the SPC catalog.
            </p>
            <div className="dashboard-sync-status">
              <i aria-hidden="true" />
              Supabase data snapshot
              <span>Updated on every visit</span>
            </div>
          </div>

          <Link href="/admin/instructors" className="primary-button dashboard-add-button">
            <UserRoundCog aria-hidden="true" />
            Manage instructors
          </Link>
        </header>

        <section className="dashboard-stat-grid" aria-label="Key metrics" data-reveal-group>
          {statCards.map((card, index) => {
            const Icon = card.icon

            return (
              <article
                key={card.label}
                className={`dashboard-stat-card dashboard-stat-${card.tone}`}
              >
                <div className="dashboard-stat-top">
                  <span className="dashboard-stat-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="dashboard-stat-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p>{card.label}</p>
                <strong>{card.value}</strong>
                <small>{card.description}</small>
              </article>
            )
          })}
        </section>

        <section className="dashboard-analysis-grid">
          <article className="dashboard-panel dashboard-category-card" data-reveal="scale">
            <div className="dashboard-panel-heading">
              <div>
                <p className="dashboard-kicker">Catalog composition</p>
                <h2>Courses by category</h2>
                <p>How the current program catalog is distributed.</p>
              </div>
              <div className="dashboard-panel-total">
                <strong>{analytics.categories.length}</strong>
                <span>categories</span>
              </div>
            </div>

            {analytics.categories.length === 0 ? (
              <div className="dashboard-empty-state">
                <Layers3 aria-hidden="true" />
                <p>No category analytics available yet.</p>
              </div>
            ) : (
              <div className="dashboard-category-list">
                {analytics.categories.map((category, index) => {
                  const relativeWidth = highestCategoryCount
                    ? (category.courseCount / highestCategoryCount) * 100
                    : 0
                  const catalogShare = analytics.totalCourses
                    ? (category.courseCount / analytics.totalCourses) * 100
                    : 0

                  return (
                    <div className="dashboard-category-row" key={category.category}>
                      <span className="dashboard-category-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="dashboard-category-content">
                        <div className="dashboard-category-label">
                          <strong>{category.category}</strong>
                          <span>{catalogShare.toFixed(0)}% of catalog</span>
                        </div>
                        <div className="dashboard-category-track" aria-hidden="true">
                          <span
                            className="dashboard-category-fill"
                            style={{ width: `${relativeWidth}%` }}
                          />
                        </div>
                      </div>
                      <strong className="dashboard-category-count">
                        {formatNumber(category.courseCount)}
                      </strong>
                    </div>
                  )
                })}
              </div>
            )}
          </article>

          <article className="dashboard-panel dashboard-overview" data-reveal="scale">
            <div className="dashboard-panel-heading">
              <div>
                <p className="dashboard-kicker">Program health</p>
                <h2>Quick overview</h2>
                <p>High-level indicators from the active catalog.</p>
              </div>
            </div>

            <div
              className="dashboard-ring"
              style={
                { "--dashboard-target": `${featuredPercentage}%` } as CSSProperties
              }
              role="img"
              aria-label={`${featuredPercentage.toFixed(1)} percent of courses are featured`}
            >
              <div>
                <strong>{featuredPercentage.toFixed(1)}%</strong>
                <span>featured</span>
              </div>
            </div>

            <div className="dashboard-overview-list">
              <div>
                <span><GraduationCap aria-hidden="true" /></span>
                <p>Students per course<small>Average participation</small></p>
                <strong>{formatNumber(averageStudents)}</strong>
              </div>
              <div>
                <span><Layers3 aria-hidden="true" /></span>
                <p>Catalog categories<small>Active learning tracks</small></p>
                <strong>{formatNumber(analytics.categories.length)}</strong>
              </div>
            </div>
          </article>
        </section>

        <section className="dashboard-panel dashboard-recent" data-reveal>
          <div className="dashboard-panel-heading dashboard-recent-heading">
            <div>
              <p className="dashboard-kicker">Latest activity</p>
              <h2>Recently added courses</h2>
              <p>The newest programs available in the training catalog.</p>
            </div>
            <Link href="/admin/courses" className="dashboard-view-link">
              Manage courses <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <div className="dashboard-table-wrap">
            <table className="dashboard-table">
              <caption className="sr-only">Recently added courses and their performance</caption>
              <thead>
                <tr>
                  <th scope="col">Course</th>
                  <th scope="col">Category</th>
                  <th scope="col">Students</th>
                  <th scope="col">Rating</th>
                  <th scope="col">Date added</th>
                  <th scope="col"><span className="sr-only">Action</span></th>
                </tr>
              </thead>
              <tbody>
                {analytics.recentCourses.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="dashboard-table-empty">
                      No courses are available yet.
                    </td>
                  </tr>
                ) : (
                  analytics.recentCourses.map((course) => (
                    <tr key={course.id}>
                      <td>
                        <div className="dashboard-course-cell">
                          <span className="dashboard-course-image">
                            {course.image ? (
                              <Image
                                src={course.image}
                                alt=""
                                width={88}
                                height={64}
                              />
                            ) : (
                              <BookOpenCheck aria-hidden="true" />
                            )}
                          </span>
                          <div>
                            <Link href={`/courses/${course.id}`}>{course.title}</Link>
                            <span>{course.level}</span>
                          </div>
                        </div>
                      </td>
                      <td><span className="dashboard-category-pill">{course.category}</span></td>
                      <td>
                        <span className="dashboard-table-metric">
                          <UsersRound aria-hidden="true" />
                          {formatNumber(course.students)}
                        </span>
                      </td>
                      <td>
                        <span className="dashboard-table-rating">
                          <Star aria-hidden="true" />
                          {course.rating.toFixed(1)}
                        </span>
                      </td>
                      <td className="dashboard-table-date">{formatDate(course.createdAt)}</td>
                      <td>
                        <Link
                          href={`/admin/courses/${course.id}/edit`}
                          className="dashboard-edit-link"
                          aria-label={`Edit ${course.title}`}
                        >
                          Edit <ArrowUpRight aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
