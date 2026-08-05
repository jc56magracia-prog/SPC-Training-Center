"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpenCheck,
  BriefcaseBusiness,
  UsersRound,
} from "lucide-react";

import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";

const trainingExperience = {
  videoSrc: "/media/training-hero-720.mp4",
  mobileVideoSrc: "/media/training-hero-540.mp4",
  posterSrc: "/media/training-hero-poster.webp",
  background: "/media/training-hero-background.webp",
  bgVideoSrc: "/media/training-hero-720.mp4",
  mobileBgVideoSrc: "/media/training-hero-540.mp4",
  title: "Learn Build Advance",
  date: "SPC Training Center",
  scrollToExpand: "Scroll to enter the learning experience",
};

const outcomes = [
  {
    icon: BookOpenCheck,
    value: "6",
    label: "Focused technology programs",
  },
  {
    icon: UsersRound,
    value: "5,000+",
    label: "Learners supported",
  },
  {
    icon: BriefcaseBusiness,
    value: "95%",
    label: "Program completion rate",
  },
] as const;

function TypewriterText({
  children,
  delay = 0,
  duration = 0.8,
  reducedMotion,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  reducedMotion: boolean;
}) {
  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.span
      style={{ display: "inline-block" }}
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      animate={{ clipPath: "inset(0 0% 0 0)" }}
      transition={{ duration, delay, ease: "linear" }}
    >
      {children}
    </motion.span>
  );
}

function FadeUp({
  children,
  delay = 0,
  duration = 0.4,
  reducedMotion,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  reducedMotion: boolean;
}) {
  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function ScrollExpansionHeroDemo() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div className="min-h-screen">
      <ScrollExpandMedia
        mediaType="video"
        mediaSrc={trainingExperience.videoSrc}
        mobileMediaSrc={trainingExperience.mobileVideoSrc}
        posterSrc={trainingExperience.posterSrc}
        bgImageSrc={trainingExperience.background}
        bgVideoSrc={trainingExperience.bgVideoSrc}
        mobileBgVideoSrc={trainingExperience.mobileBgVideoSrc}
        title={trainingExperience.title}
        date={trainingExperience.date}
        scrollToExpand={trainingExperience.scrollToExpand}
        textBlend
        videoDuration={5}
      >
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="section-badge">
              <span />{" "}
              <TypewriterText delay={0} duration={0.6} reducedMotion={reducedMotion}>
                Applied technology learning
              </TypewriterText>
            </p>
            <h2 className="mt-6 max-w-3xl text-4xl leading-tight md:text-6xl">
              <TypewriterText delay={0.5} duration={1.0} reducedMotion={reducedMotion}>
                Turn guided practice into career-ready confidence.
              </TypewriterText>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              <TypewriterText delay={1.2} duration={0.9} reducedMotion={reducedMotion}>
                Learn through mentor-led labs, practical projects, and structured
                pathways designed for beginners and working professionals.
              </TypewriterText>
            </p>
            <FadeUp delay={1.8} duration={0.4} reducedMotion={reducedMotion}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/courses" className="primary-button">
                  Explore programs <ArrowUpRight aria-hidden="true" />
                </Link>
                <Link href="/enroll" className="secondary-button">
                  Talk to an advisor
                </Link>
              </div>
            </FadeUp>
          </div>

          <div
            className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1"
            role="group"
            aria-label="Training center highlights"
          >
            {outcomes.map(({ icon: Icon, value, label }, index) => (
              <FadeUp
                key={label}
                delay={2.0 + index * 0.15}
                duration={0.3}
                reducedMotion={reducedMotion}
              >
                <div className="metric-card flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-blue-300/20 bg-blue-500/10 text-blue-200">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="grid">
                    <strong className="text-xl text-white">{value}</strong>
                    <span className="text-sm text-slate-300">{label}</span>
                  </span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </ScrollExpandMedia>
    </div>
  );
}
