"use client"

import Image from "next/image"
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react"
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react"

import styles from "./circular-testimonials.module.css"

export interface CircularTestimonial {
  quote: string
  name: string
  designation: string
  src: string
}

interface Colors {
  name?: string
  designation?: string
  testimony?: string
  arrowBackground?: string
  arrowForeground?: string
  arrowHoverBackground?: string
}

interface FontSizes {
  name?: string
  designation?: string
  quote?: string
}

interface CircularTestimonialsProps {
  testimonials: CircularTestimonial[]
  autoplay?: boolean
  colors?: Colors
  fontSizes?: FontSizes
}

type TestimonialStyle = CSSProperties & {
  "--control-bg"?: string
  "--control-hover"?: string
}

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)

    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  return reducedMotion
}

export function CircularTestimonials({
  testimonials,
  autoplay = true,
  colors = {},
  fontSizes = {},
}: CircularTestimonialsProps) {
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [manualPaused, setManualPaused] = useState(false)
  const [interactionPaused, setInteractionPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const carouselRef = useRef<HTMLDivElement>(null)

  const testimonialsLength = testimonials.length
  const activeTestimonial = testimonials[activeIndex]
  const previousIndex =
    (activeIndex - 1 + testimonialsLength) % testimonialsLength
  const nextIndex = (activeIndex + 1) % testimonialsLength
  const visibleTestimonials = useMemo(
    () =>
      Array.from(new Set([previousIndex, activeIndex, nextIndex])).map(
        (index) => ({ index, testimonial: testimonials[index] }),
      ),
    [activeIndex, nextIndex, previousIndex, testimonials],
  )

  const colorName = colors.name ?? "#ffffff"
  const colorDesignation = colors.designation ?? "rgba(255, 255, 255, 0.46)"
  const colorTestimony = colors.testimony ?? "rgba(255, 255, 255, 0.72)"
  const colorArrowBg = colors.arrowBackground ?? "rgba(9, 9, 9, 0.56)"
  const colorArrowFg = colors.arrowForeground ?? "#ffffff"
  const colorArrowHoverBg = colors.arrowHoverBackground ?? "rgba(255, 255, 255, 0.82)"
  const fontSizeName = fontSizes.name ?? "1.5rem"
  const fontSizeDesignation = fontSizes.designation ?? "0.925rem"
  const fontSizeQuote = fontSizes.quote ?? "1.125rem"

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    )

    observer.observe(carousel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateVisibility = () => {
      setPageVisible(document.visibilityState === "visible")
    }

    updateVisibility()
    document.addEventListener("visibilitychange", updateVisibility)
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility)
  }, [])

  useEffect(() => {
    if (activeIndex < testimonialsLength) return
    setActiveIndex(0)
  }, [activeIndex, testimonialsLength])

  const handleNext = useCallback(() => {
    if (testimonialsLength < 2) return
    setActiveIndex((current) => (current + 1) % testimonialsLength)
  }, [testimonialsLength])

  const handlePrevious = useCallback(() => {
    if (testimonialsLength < 2) return
    setActiveIndex(
      (current) => (current - 1 + testimonialsLength) % testimonialsLength,
    )
  }, [testimonialsLength])

  useEffect(() => {
    if (
      !autoplay ||
      manualPaused ||
      interactionPaused ||
      reducedMotion ||
      !isVisible ||
      !pageVisible ||
      testimonialsLength < 2
    ) {
      return
    }

    const interval = window.setInterval(handleNext, 5000)
    return () => window.clearInterval(interval)
  }, [
    autoplay,
    handleNext,
    interactionPaused,
    isVisible,
    manualPaused,
    pageVisible,
    reducedMotion,
    testimonialsLength,
  ])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      handlePrevious()
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      handleNext()
    } else if (event.key === "Home") {
      event.preventDefault()
      setActiveIndex(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setActiveIndex(Math.max(testimonialsLength - 1, 0))
    }
  }

  function getImageClass(index: number) {
    if (index === activeIndex) return styles.activePortrait
    if (index === previousIndex) return styles.previousPortrait
    return styles.nextPortrait
  }

  if (!activeTestimonial) return null

  const controlStyle: TestimonialStyle = {
    "--control-bg": colorArrowBg,
    "--control-hover": colorArrowHoverBg,
    color: colorArrowFg,
  }

  return (
    <div
      ref={carouselRef}
      className={`${styles.carousel} w-full max-w-6xl rounded-[1.75rem] border border-white/12 bg-[#030303]/70 px-5 py-10 shadow-2xl shadow-black/20 sm:px-10 lg:px-14`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Learner testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocus={() => setInteractionPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setInteractionPaused(false)
        }
      }}
    >
      <div className="grid items-center gap-16 md:grid-cols-2 md:gap-12 lg:gap-20">
        <div
          className={styles.portraitStage}
          aria-label="Learner portraits"
        >
          {visibleTestimonials.map(({ index, testimonial }) => (
            <button
              type="button"
              key={`${testimonial.name}-${testimonial.src}`}
              className={`${styles.portrait} ${getImageClass(index)}`}
              onClick={() => setActiveIndex(index)}
              tabIndex={0}
              aria-label={`Show testimonial from ${testimonial.name}`}
              aria-pressed={index === activeIndex}
            >
              <Image
                src={testimonial.src}
                alt={`${testimonial.name}, ${testimonial.designation}`}
                fill
                sizes="(max-width: 767px) 88vw, 38vw"
                loading="lazy"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-linear-to-t from-[#030303]/35 via-transparent to-transparent" />
            </button>
          ))}
        </div>

        <div className="flex min-h-80 flex-col justify-between">
          <div
            aria-live={
              manualPaused || interactionPaused || !autoplay ? "polite" : "off"
            }
          >
            <div
              key={activeIndex}
              className={reducedMotion ? "" : styles.copy}
            >
              <h3
                className="mb-1 font-bold tracking-[-0.025em]"
                style={{ color: colorName, fontSize: fontSizeName }}
              >
                {activeTestimonial.name}
              </h3>
              <p
                className="mb-8 font-mono font-semibold tracking-[0.08em] uppercase"
                style={{
                  color: colorDesignation,
                  fontSize: fontSizeDesignation,
                }}
              >
                {activeTestimonial.designation}
              </p>
              <blockquote
                className="m-0 leading-8"
                style={{
                  color: colorTestimony,
                  fontSize: fontSizeQuote,
                }}
              >
                “{activeTestimonial.quote}”
              </blockquote>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between gap-5">
            <p
              className="m-0 font-mono text-xs tracking-[0.14em] text-white/38"
              aria-live="polite"
            >
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="px-2 text-white/22">/</span>
              {String(testimonialsLength).padStart(2, "0")}
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                className={styles.control}
                onClick={handlePrevious}
                style={controlStyle}
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>

              {autoplay && (
                <button
                  type="button"
                  className={styles.control}
                  onClick={() => setManualPaused((current) => !current)}
                  style={controlStyle}
                  aria-label={
                    manualPaused
                      ? "Resume testimonial autoplay"
                      : "Pause testimonial autoplay"
                  }
                  aria-pressed={manualPaused}
                >
                  {manualPaused ? (
                    <Play className="size-4 fill-current" aria-hidden="true" />
                  ) : (
                    <Pause className="size-4 fill-current" aria-hidden="true" />
                  )}
                </button>
              )}

              <button
                type="button"
                className={styles.control}
                onClick={handleNext}
                style={controlStyle}
                aria-label="Next testimonial"
              >
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CircularTestimonials
