"use client"

import { useDeferredValue, useMemo, useState } from "react"
import { Search, SlidersHorizontal } from "lucide-react"

import type { Course } from "@/data/types"
import CourseCarousel from "./CourseCarousel"

export default function CourseSearch({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [level, setLevel] = useState("All")
  const [sort, setSort] = useState("popular")
  const deferredQuery = useDeferredValue(query)

  const categories = ["All", ...Array.from(new Set(courses.map((course) => course.category)))]
  const levels = ["All", ...Array.from(new Set(courses.map((course) => course.level)))]

  const filteredCourses = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase()

    return courses
      .filter((course) => {
        const searchable = `${course.title} ${course.shortDescription} ${course.instructor} ${course.category}`.toLowerCase()
        return (
          searchable.includes(normalizedQuery) &&
          (category === "All" || course.category === category) &&
          (level === "All" || course.level === level)
        )
      })
      .sort((a, b) => sort === "rating" ? b.rating - a.rating : b.students - a.students)
  }, [category, courses, deferredQuery, level, sort])

  const groupedCourses = useMemo(() => {
    return filteredCourses.reduce<Array<{ category: string; courses: Course[] }>>((groups, course) => {
      const group = groups.find((item) => item.category === course.category)

      if (group) group.courses.push(course)
      else groups.push({ category: course.category, courses: [course] })

      return groups
    }, [])
  }, [filteredCourses])

  const hasFilters = query.trim() || category !== "All" || level !== "All"

  function clearFilters() {
    setQuery("")
    setCategory("All")
    setLevel("All")
    setSort("popular")
  }

  return (
    <section className="catalog-section">
      <div className="catalog-toolbar" data-reveal>
        <div className="catalog-search">
          <label htmlFor="course-search" className="sr-only">Search programs</label>
          <Search aria-hidden="true" />
          <input
            id="course-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search programs, skills, or mentors"
            className="field"
          />
        </div>

        <FilterSelect id="category-filter" label="Category" value={category} options={categories} onChange={setCategory} />
        <FilterSelect id="level-filter" label="Level" value={level} options={levels} onChange={setLevel} />
        <FilterSelect
          id="sort-courses"
          label="Sort by"
          value={sort}
          options={["popular", "rating"]}
          optionLabels={{ popular: "Most popular", rating: "Highest rated" }}
          onChange={setSort}
        />
      </div>

      <div className="catalog-summary" data-reveal="fade">
        <p aria-live="polite"><strong>{filteredCourses.length}</strong> {filteredCourses.length === 1 ? "program" : "programs"} available</p>
        {hasFilters ? (
          <button type="button" onClick={clearFilters}><SlidersHorizontal aria-hidden="true" /> Clear filters</button>
        ) : (
          <span><SlidersHorizontal aria-hidden="true" /> Complete catalog</span>
        )}
      </div>

      {filteredCourses.length > 0 ? (
        <div className="catalog-category-list">
          {groupedCourses.map((group, index) => (
            <section key={group.category} className="catalog-category">
              <header className="catalog-category-heading" data-reveal-group>
                <div><span>{String(index + 1).padStart(2, "0")}</span><p>Learning category</p></div>
                <div>
                  <h2>{group.category}</h2>
                  <p>{group.courses.length} {group.courses.length === 1 ? "focused program" : "focused programs"} in this pathway</p>
                </div>
              </header>
              <div data-reveal="scale">
                <CourseCarousel courses={group.courses} ariaLabel={`${group.category} programs`} />
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div><h2>No matching programs</h2><p>Try a broader search or reset the filters.</p><button type="button" className="secondary-button" onClick={clearFilters}>Reset catalog</button></div>
        </div>
      )}
    </section>
  )
}

function FilterSelect({
  id,
  label,
  value,
  options,
  optionLabels,
  onChange,
}: {
  id: string
  label: string
  value: string
  options: string[]
  optionLabels?: Record<string, string>
  onChange: (value: string) => void
}) {
  return (
    <div className="catalog-filter">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="field">
        {options.map((option) => <option key={option} value={option}>{optionLabels?.[option] ?? option}</option>)}
      </select>
    </div>
  )
}
