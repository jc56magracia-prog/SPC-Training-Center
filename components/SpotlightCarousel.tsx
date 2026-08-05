"use client"

import {
  Children,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

type SpotlightCarouselProps = {
  children: ReactNode
  labels: string[]
  ariaLabel: string
  variant?: "course" | "instructor"
}

type SpotlightStyle = CSSProperties & {
  "--spotlight-x": string
  "--spotlight-scale": number
  "--spotlight-opacity": number
  "--spotlight-lift": string
}

export default function SpotlightCarousel({
  children,
  labels,
  ariaLabel,
  variant = "course",
}: SpotlightCarouselProps) {
  const items = Children.toArray(children)
  const [activeIndex, setActiveIndex] = useState(0)
  const pointerStart = useRef<number | null>(null)
  const didDrag = useRef(false)
  const safeActiveIndex = activeIndex < items.length ? activeIndex : 0
  const activeLabel = labels[safeActiveIndex]

  useEffect(() => {
    if (activeIndex >= items.length) setActiveIndex(0)
  }, [activeIndex, items.length])

  function goTo(index: number) {
    if (items.length === 0) return
    setActiveIndex((index + items.length) % items.length)
  }

  function handleKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a, button, input, select, textarea")) return

    if (event.key === "ArrowLeft") {
      event.preventDefault()
      goTo(activeIndex - 1)
    }

    if (event.key === "ArrowRight") {
      event.preventDefault()
      goTo(activeIndex + 1)
    }

    if (event.key === "Home") {
      event.preventDefault()
      goTo(0)
    }

    if (event.key === "End") {
      event.preventDefault()
      goTo(items.length - 1)
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("input, select, textarea")) return
    if (event.pointerType === "mouse" && event.button !== 0) return

    pointerStart.current = event.clientX
    didDrag.current = false
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return
    if (Math.abs(event.clientX - pointerStart.current) > 8) didDrag.current = true
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return

    const movement = pointerStart.current - event.clientX
    pointerStart.current = null

    if (movement > 48) goTo(safeActiveIndex + 1)
    if (movement < -48) goTo(safeActiveIndex - 1)

    window.setTimeout(() => { didDrag.current = false }, 0)
  }

  function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (!didDrag.current) return
    event.preventDefault()
    event.stopPropagation()
    didDrag.current = false
  }

  if (items.length === 0) return null

  return (
    <section
      className={`spotlight-carousel spotlight-carousel-${variant}`}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className="spotlight-ambient" aria-hidden="true"><span /><span /></div>

      <div
        className="spotlight-stage"
        tabIndex={0}
        onKeyDown={handleKeyboard}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { pointerStart.current = null; didDrag.current = false }}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={handleClickCapture}
      >
        {items.map((item, index) => {
          const offset = getCircularOffset(index, safeActiveIndex, items.length)
          const distance = Math.abs(offset)
          const isActive = distance === 0
          const isAdjacent = distance === 1
          const isHidden = distance > 1
          const style = {
            "--spotlight-x": `${offset * 76}%`,
            "--spotlight-scale": isActive ? 1 : 0.84,
            "--spotlight-opacity": isActive ? 1 : isAdjacent ? 0.48 : 0,
            "--spotlight-lift": isActive ? "0px" : "18px",
            zIndex: items.length - distance,
          } as SpotlightStyle

          return (
            <div
              key={labels[index] ?? index}
              style={style}
              className={`spotlight-slide ${isActive ? "is-active" : "is-side"} ${isHidden ? "is-hidden" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${items.length}: ${labels[index] ?? "Card"}`}
            >
              <div
                className="spotlight-slide-content"
                aria-hidden={!isActive}
              >
                {item}
              </div>

              {isAdjacent && (
                <button
                  type="button"
                  className="spotlight-side-selector"
                  onClick={() => goTo(index)}
                  tabIndex={-1}
                  aria-hidden="true"
                />
              )}
            </div>
          )
        })}
      </div>

      {items.length > 1 && (
        <div className="spotlight-controls">
          <button type="button" onClick={() => goTo(safeActiveIndex - 1)} aria-label="Show previous card">
            <ArrowLeft aria-hidden="true" />
          </button>

          <div className="spotlight-pagination" aria-label="Choose a card">
            {items.map((_, index) => (
              <button
                key={labels[index] ?? index}
                type="button"
                onClick={() => goTo(index)}
                className={index === safeActiveIndex ? "is-active" : ""}
                aria-label={`Show ${labels[index] ?? `card ${index + 1}`}`}
                aria-current={index === safeActiveIndex ? "true" : undefined}
              />
            ))}
          </div>

          <p className="spotlight-count" aria-live="polite">
            <strong>{String(safeActiveIndex + 1).padStart(2, "0")}</strong>
            <span>/</span>
            {String(items.length).padStart(2, "0")}
          </p>

          <button type="button" onClick={() => goTo(safeActiveIndex + 1)} aria-label="Show next card">
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      )}

      <p className="sr-only" aria-live="polite">Showing {activeLabel}</p>
    </section>
  )
}

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex
  const midpoint = total / 2

  if (offset > midpoint) offset -= total
  if (offset < -midpoint) offset += total

  return offset
}
