import { Suspense } from "react"
import dynamic from "next/dynamic"

import AboutSection from "@/components/AboutSection";
import CTA from "@/components/CTA";
import FeaturedCourses from "@/components/FeaturedCourses";
import Statistics from "@/components/Statistics";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";

const ScrollExpansionHeroDemo = dynamic(
  () => import("@/components/ui/scroll-expansion-hero-demo"),
  { ssr: false, loading: () => <HeroSkeleton /> }
)

export default function HomePage() {
  return (
    <>
      <ScrollExpansionHeroDemo />
      <Suspense fallback={<FeaturedCoursesSkeleton />}>
        <FeaturedCourses />
      </Suspense>
      <AboutSection />
      <WhyChooseUs />
      <Statistics />
      <Testimonials />
      <CTA />
    </>
  );
}

function HeroSkeleton() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="h-16 w-64 animate-shimmer rounded-xl bg-slate-800/50" />
        <div className="h-16 w-80 animate-shimmer rounded-xl bg-slate-800/50" />
        <div className="mx-auto h-10 w-48 animate-shimmer rounded-lg bg-slate-800/30" />
      </div>
    </div>
  )
}

function FeaturedCoursesSkeleton() {
  return (
    <section
      className="section-shell section-programs"
      aria-label="Loading featured programs"
    >
      <div className="container-page">
        <div className="mb-12 grid gap-5 lg:grid-cols-2">
          <div className="h-12 animate-shimmer rounded-xl bg-slate-800" />
          <div className="h-20 animate-shimmer rounded-xl bg-slate-800/70" />
        </div>
        <div className="h-[32rem] animate-shimmer rounded-3xl border border-blue-300/10 bg-slate-900/70" />
      </div>
    </section>
  )
}
