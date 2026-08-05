"use client"

import Image from "next/image"
import {
  type CSSProperties,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"
import { AnimatePresence, motion } from "motion/react"

import styles from "./scroll-expansion-hero.module.css"

export interface ScrollExpandMediaProps {
  mediaType?: "video" | "image"
  mediaSrc: string
  mobileMediaSrc?: string
  posterSrc?: string
  bgImageSrc: string
  bgVideoSrc?: string
  mobileBgVideoSrc?: string
  title?: string
  date?: string
  scrollToExpand?: string
  textBlend?: boolean
  videoDuration?: number
  children?: ReactNode
}

type NavigatorWithConnection = Navigator & {
  connection?: {
    saveData?: boolean
  }
}

const initialHeroStyle = {
  "--hero-bg-opacity": "1",
  "--hero-bg-blur": "6px",
  "--hero-bg-scale": "1.1",
  "--hero-frame-width": "300px",
  "--hero-frame-height": "400px",
  "--hero-overlay-opacity": "0.5",
  "--hero-text-shift": "0vw",
} as CSSProperties

function getYouTubeEmbedUrl(source: string) {
  if (source.includes("/embed/")) {
    const separator = source.includes("?") ? "&" : "?"
    return `${source}${separator}autoplay=1&mute=1&loop=1&controls=0&rel=0&disablekb=1&modestbranding=1`
  }

  const videoId = source.split("v=")[1]?.split("&")[0]
  if (!videoId) return source

  return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&controls=0&rel=0&disablekb=1&modestbranding=1&playlist=${videoId}`
}

export default function ScrollExpandMedia({
  mediaType = "video",
  mediaSrc,
  mobileMediaSrc,
  posterSrc,
  bgImageSrc,
  bgVideoSrc,
  mobileBgVideoSrc,
  title,
  date,
  scrollToExpand,
  textBlend = false,
  videoDuration,
  children,
}: ScrollExpandMediaProps) {
  const [showContent, setShowContent] = useState(false)
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState(false)
  const [posterOnly, setPosterOnly] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const bgVideoRef = useRef<HTMLVideoElement>(null)
  const progressRef = useRef(0)
  const pendingProgressRef = useRef(0)
  const expandedRef = useRef(false)
  const contentVisibleRef = useRef(false)
  const touchStartYRef = useRef(0)
  const frameRef = useRef(0)
  const isMobileRef = useRef(false)
  const reducedMotionRef = useRef(false)

  const setScrollLocked = useCallback((locked: boolean) => {
    document.body.classList.toggle("scroll-expansion-locked", locked)
  }, [])

  const applyProgress = useCallback(
    (nextProgress: number) => {
      const root = sectionRef.current
      progressRef.current = nextProgress
      pendingProgressRef.current = nextProgress

      if (root) {
        const mobile = isMobileRef.current
        const width = 300 + nextProgress * (mobile ? 650 : 1250)
        const height = 400 + nextProgress * (mobile ? 200 : 400)
        const textShift = nextProgress * (mobile ? 180 : 150)
        const blur = 6 - nextProgress * 6
        const scale = 1.1 - nextProgress * 0.1

        root.style.setProperty("--hero-bg-opacity", String(1 - nextProgress * 0.7))
        root.style.setProperty("--hero-bg-blur", `${blur}px`)
        root.style.setProperty("--hero-bg-scale", String(scale))
        root.style.setProperty("--hero-frame-width", `${width}px`)
        root.style.setProperty("--hero-frame-height", `${height}px`)
        root.style.setProperty(
          "--hero-overlay-opacity",
          String(0.5 - nextProgress * 0.3),
        )
        root.style.setProperty("--hero-text-shift", `${textShift}vw`)
      }

      if (nextProgress >= 1 && !expandedRef.current) {
        expandedRef.current = true
        contentVisibleRef.current = true
        setMediaFullyExpanded(true)
        setShowContent(true)
        setScrollLocked(false)
      } else if (nextProgress < 0.75 && contentVisibleRef.current) {
        contentVisibleRef.current = false
        setShowContent(false)
      }
    },
    [setScrollLocked],
  )

  const queueProgress = useCallback(
    (delta: number) => {
      pendingProgressRef.current = Math.min(
        Math.max(pendingProgressRef.current + delta, 0),
        1,
      )

      if (frameRef.current) return

      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = 0
        applyProgress(pendingProgressRef.current)
      })
    },
    [applyProgress],
  )

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)")
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const connection = (navigator as NavigatorWithConnection).connection

    const updatePreferences = () => {
      isMobileRef.current = mobileQuery.matches
      reducedMotionRef.current = motionQuery.matches
      setReducedMotion(motionQuery.matches)
      setPosterOnly(Boolean(motionQuery.matches || connection?.saveData))

      if (motionQuery.matches) {
        expandedRef.current = false
        contentVisibleRef.current = false
        applyProgress(1)
        setScrollLocked(false)
      } else {
        applyProgress(progressRef.current)
      }
    }

    updatePreferences()
    mobileQuery.addEventListener("change", updatePreferences)
    motionQuery.addEventListener("change", updatePreferences)

    return () => {
      mobileQuery.removeEventListener("change", updatePreferences)
      motionQuery.removeEventListener("change", updatePreferences)
    }
  }, [applyProgress, setScrollLocked])

  useEffect(() => {
    progressRef.current = 0
    pendingProgressRef.current = 0
    expandedRef.current = false
    contentVisibleRef.current = false
    applyProgress(reducedMotionRef.current ? 1 : 0)

    if (!reducedMotionRef.current) {
      setMediaFullyExpanded(false)
      setShowContent(false)
      setScrollLocked(true)
      window.scrollTo(0, 0)
    }
  }, [applyProgress, mediaSrc, mediaType, setScrollLocked])

  useEffect(() => {
    if (reducedMotion) return

    const collapseExpandedMedia = () => {
      expandedRef.current = false
      setMediaFullyExpanded(false)
      setScrollLocked(true)
    }

    const handleWheel = (event: WheelEvent) => {
      if (
        expandedRef.current &&
        event.deltaY < 0 &&
        window.scrollY <= 5
      ) {
        event.preventDefault()
        collapseExpandedMedia()
        return
      }

      if (!expandedRef.current) {
        event.preventDefault()
        queueProgress(event.deltaY * 0.0009)
      }
    }

    const handleTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? 0
    }

    const handleTouchMove = (event: TouchEvent) => {
      if (!touchStartYRef.current) return

      const touchY = event.touches[0]?.clientY ?? touchStartYRef.current
      const deltaY = touchStartYRef.current - touchY

      if (
        expandedRef.current &&
        deltaY < -20 &&
        window.scrollY <= 5
      ) {
        event.preventDefault()
        collapseExpandedMedia()
      } else if (!expandedRef.current) {
        event.preventDefault()
        queueProgress(deltaY * (deltaY < 0 ? 0.008 : 0.005))
        touchStartYRef.current = touchY
      }
    }

    const handleTouchEnd = () => {
      touchStartYRef.current = 0
    }

    window.addEventListener("wheel", handleWheel, { passive: false })
    window.addEventListener("touchstart", handleTouchStart, { passive: true })
    window.addEventListener("touchmove", handleTouchMove, { passive: false })
    window.addEventListener("touchend", handleTouchEnd, { passive: true })

    return () => {
      window.removeEventListener("wheel", handleWheel)
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", handleTouchEnd)
    }
  }, [queueProgress, reducedMotion, setScrollLocked])

  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current
    if (!video || !section || posterOnly) return

    let visible = false

    const syncPlayback = () => {
      if (visible && document.visibilityState === "visible") {
        void video.play().catch(() => undefined)
      } else {
        video.pause()
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        syncPlayback()
      },
      { threshold: 0.05 },
    )

    observer.observe(section)
    document.addEventListener("visibilitychange", syncPlayback)

    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", syncPlayback)
      video.pause()
    }
  }, [posterOnly])

  useEffect(() => {
    const bgVideo = bgVideoRef.current
    const section = sectionRef.current
    if (!bgVideo || !section || posterOnly) return

    let visible = false

    const syncPlayback = () => {
      if (visible && document.visibilityState === "visible") {
        void bgVideo.play().catch(() => undefined)
      } else {
        bgVideo.pause()
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        syncPlayback()
      },
      { threshold: 0.05 },
    )

    observer.observe(section)
    document.addEventListener("visibilitychange", syncPlayback)

    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", syncPlayback)
      bgVideo.pause()
    }
  }, [posterOnly])

  useEffect(
    () => () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
      setScrollLocked(false)
    },
    [setScrollLocked],
  )

  const [firstWord = "", ...remainingWords] = title?.split(" ") ?? []
  const restOfTitle = remainingWords.join(" ")
  const isYouTubeVideo =
    mediaType === "video" &&
    (mediaSrc.includes("youtube.com") || mediaSrc.includes("youtu.be"))

  return (
    <div
      ref={sectionRef}
      className={styles.root}
      style={initialHeroStyle}
      data-expanded={mediaFullyExpanded}
    >
      <section className="relative flex min-h-[100dvh] flex-col items-center justify-start">
        <div className="relative flex min-h-[100dvh] w-full flex-col items-center">
          <div className={styles.background} aria-hidden="true">
            {bgVideoSrc && !posterOnly ? (
              <video
                ref={bgVideoRef}
                muted
                loop
                playsInline
                preload="metadata"
                className={styles.bgVideo}
                poster={posterSrc}
                aria-hidden="true"
              >
                {mobileBgVideoSrc && (
                  <source
                    media="(max-width: 767px)"
                    src={mobileBgVideoSrc}
                    type="video/mp4"
                  />
                )}
                <source src={bgVideoSrc} type="video/mp4" />
              </video>
            ) : (
              <Image
                src={bgImageSrc}
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center"
                priority
                placeholder="blur"
                blurDataURL="data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAkA4JYgCdAEO/hepgAAAABJRU5ErkJggg=="
              />
            )}
            <div className="absolute inset-0 bg-slate-950/55" />
          </div>

          <div className="container relative z-10 mx-auto flex flex-col items-center justify-start">
            <div className="relative flex h-[100dvh] w-full flex-col items-center justify-center">
              <div className={styles.mediaFrame}>
                {mediaType === "video" ? (
                  isYouTubeVideo ? (
                    <div className="pointer-events-none relative h-full w-full">
                      <iframe
                        width="100%"
                        height="100%"
                        src={getYouTubeEmbedUrl(mediaSrc)}
                        title={title || "Featured training video"}
                        className="h-full w-full rounded-xl"
                        frameBorder="0"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                      <div className={styles.mediaOverlay} />
                    </div>
                  ) : posterOnly && posterSrc ? (
                    <div className="relative h-full w-full">
                      <Image
                        src={posterSrc}
                        alt={title || "Featured training experience"}
                        fill
                        sizes="95vw"
                        className="rounded-xl object-cover"
                        priority
                        placeholder="blur"
                        blurDataURL="data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAkA4JYgCdAEO/hepgAAAABJRU5ErkJggg=="
                      />
                      <div className={styles.mediaOverlay} />
                    </div>
                  ) : (
                    <div className="pointer-events-none relative h-full w-full">
                      <video
                        ref={videoRef}
                        poster={posterSrc}
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="metadata"
                        className="h-full w-full rounded-xl object-cover"
                        controls={false}
                        disablePictureInPicture
                        disableRemotePlayback
                        aria-label={title || "Featured training video"}
                        onTimeUpdate={
                          videoDuration
                            ? (event) => {
                                if (
                                  event.currentTarget.currentTime >=
                                  videoDuration
                                ) {
                                  event.currentTarget.currentTime = 0
                                }
                              }
                            : undefined
                        }
                      >
                        {mobileMediaSrc && (
                          <source
                            media="(max-width: 767px)"
                            src={mobileMediaSrc}
                            type="video/mp4"
                          />
                        )}
                        <source src={mediaSrc} type="video/mp4" />
                      </video>
                      <div className={styles.mediaOverlay} />
                    </div>
                  )
                ) : (
                  <div className="relative h-full w-full">
                    <Image
                      src={mediaSrc}
                      alt={title || "Featured training experience"}
                      fill
                      sizes="95vw"
                      className="rounded-xl object-cover"
                      priority
                      placeholder="blur"
                      blurDataURL="data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAkA4JYgCdAEO/hepgAAAABJRU5ErkJggg=="
                    />
                    <div className={styles.imageOverlay} />
                  </div>
                )}

                <div className="relative z-10 mt-4 flex flex-col items-center text-center">
                  {date && (
                    <p
                      className={`${styles.textLeft} font-mono text-sm font-semibold tracking-[0.14em] text-blue-100 uppercase md:text-base`}
                    >
                      {date}
                    </p>
                  )}
                  {scrollToExpand && (
                    <p
                      className={`${styles.textRight} text-center text-sm font-medium text-blue-100`}
                    >
                      {scrollToExpand}
                    </p>
                  )}
                </div>
              </div>

              <div
                className={`relative z-10 flex w-full flex-col items-center justify-center gap-3 px-4 text-center ${
                  textBlend ? "mix-blend-difference" : "mix-blend-normal"
                }`}
              >
                <h1
                  className={`${styles.textLeft} text-4xl font-bold tracking-[-0.055em] text-blue-100 sm:text-5xl md:text-7xl lg:text-8xl`}
                >
                  {firstWord}
                </h1>
                <h1
                  className={`${styles.textRight} max-w-5xl text-center text-4xl font-bold tracking-[-0.055em] text-blue-100 sm:text-5xl md:text-7xl lg:text-8xl`}
                >
                  {restOfTitle}
                </h1>
              </div>
            </div>

            <AnimatePresence>
              {showContent && (
                <motion.section
                  key="hero-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className={`flex w-full flex-col px-5 py-14 md:px-12 lg:py-24 ${styles.content}`}
                  aria-hidden={!showContent}
                >
                  {children}
                </motion.section>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  )
}
