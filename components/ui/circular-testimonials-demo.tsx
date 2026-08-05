"use client"

import { testimonials } from "@/data/testimonials"

import { CircularTestimonials } from "@/components/ui/circular-testimonials"

export function CircularTestimonialsDemo() {
  return (
    <CircularTestimonials
      testimonials={testimonials.map((testimonial) => ({
        quote: testimonial.review,
        name: testimonial.name,
        designation: testimonial.course,
        src: testimonial.image,
      }))}
      autoplay
      colors={{
        name: "#ffffff",
        designation: "rgba(255, 255, 255, 0.58)",
        testimony: "rgba(255, 255, 255, 0.72)",
        arrowBackground: "rgba(9, 9, 9, 0.56)",
        arrowForeground: "#ffffff",
        arrowHoverBackground: "rgba(255, 255, 255, 0.82)",
      }}
      fontSizes={{
        name: "clamp(1.5rem, 3vw, 1.85rem)",
        designation: "0.78rem",
        quote: "clamp(1.05rem, 2vw, 1.22rem)",
      }}
    />
  )
}
