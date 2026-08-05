import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Flag,
  GraduationCap,
  Lightbulb,
  Target,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how our practical, mentor-led technology programs prepare professionals for modern software and IT work.",
};

const informationCards = [
  {
    icon: Flag,
    title: "Mission",
    text: "Prepare learners with practical technology skills that match the expectations of modern software and IT teams.",
  },
  {
    icon: Compass,
    title: "Vision",
    text: "Become a trusted platform for professional technology education, career transitions, and continuous upskilling.",
  },
  {
    icon: Target,
    title: "Training Approach",
    text: "Combine concise technical instruction, guided laboratories, instructor feedback, and portfolio-focused outcomes.",
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "Clarity Before Complexity",
    text: "We explain technical concepts through structured and understandable learning materials.",
  },
  {
    icon: BookOpenCheck,
    title: "Practical Skills",
    text: "Every program includes guided exercises and projects that develop usable skills.",
  },
  {
    icon: Award,
    title: "Professional Feedback",
    text: "Learners receive focused feedback that supports continuous improvement.",
  },
  {
    icon: Users,
    title: "Accessible Learning",
    text: "Our programs support learners with different backgrounds and experience levels.",
  },
];

const achievements = [
  {
    value: "5,000+",
    label: "Trained learners",
  },
  {
    value: "95%",
    label: "Completion rate",
  },
  {
    value: "6",
    label: "Professional courses",
  },
  {
    value: "4",
    label: "Expert instructors",
  },
];

const process = [
  {
    title: "Skill Assessment",
    description:
      "Identify your current knowledge, career goals, and suitable learning path.",
  },
  {
    title: "Guided Technical Labs",
    description:
      "Apply core concepts through structured exercises and instructor-led practice.",
  },
  {
    title: "Portfolio Project",
    description:
      "Build a practical project that demonstrates your technical capabilities.",
  },
  {
    title: "Review and Certification",
    description:
      "Receive professional feedback, complete your assessment, and earn recognition.",
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden bg-slate-950">
      <section className="tech-scan relative isolate overflow-hidden border-b border-slate-800/80 py-20 sm:py-24 lg:py-28">
        <div className="grid-pan pointer-events-none absolute inset-0 bg-tech-grid bg-size-[40px_40px] opacity-25" />

        <div className="glow-pulse pointer-events-none absolute inset-x-0 top-0 mx-auto h-130 w-180 rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="ambient-drift pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

        <div
          className="scan-line pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/30 to-transparent"
        />

        <div className="float pointer-events-none absolute left-[8%] top-[30%] h-1.5 w-1.5 rounded-full bg-white/28 shadow-[0_0_8px_rgba(255,255,255,0.32)]" />

        <div
          className="float pointer-events-none absolute right-[12%] top-[55%] h-1 w-1 rounded-full bg-white/24 shadow-[0_0_6px_rgba(255,255,255,0.28)]"
        />

        <div className="container-page relative grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center" data-reveal-group>
          <div>
            <span className="section-badge">
              <GraduationCap className="h-4 w-4" />
              Professional IT Training
            </span>

            <h1
              className="fade-in mt-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              Build practical skills for a professional technology career.
            </h1>

            <p
              className="fade-up mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
            >
              We help learners progress from foundational knowledge to
              workplace-ready execution through structured programs,
              professional guidance, and project-based practice.
            </p>

            <div
              className="fade-up mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="/courses"
                className="about-hero-primary primary-button group inline-flex items-center justify-center gap-2"
              >
                Explore Courses
                <ArrowRight className="about-hero-primary-arrow h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="secondary-button inline-flex items-center justify-center"
              >
                Contact Our Team
              </Link>
            </div>

            <div className="stagger mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-3">
              <HeroStat value="6" label="Courses" />
              <HeroStat value="4" label="Instructors" />
              <HeroStat value="5K+" label="Learners" />
            </div>
          </div>

          <div
            className="scale-in relative lg:pl-4"
            data-parallax="0.025"
          >
            <div className="glow-pulse absolute -inset-6 rounded-4xl bg-linear-to-br from-cyan-500/15 via-transparent to-blue-500/10 blur-2xl" />

            <div className="about-image-card panel card-hover tilt-card tech-scan group relative overflow-hidden border-slate-700/70 p-3 shadow-2xl shadow-cyan-950/30">
              <div className="relative aspect-4/3 overflow-hidden rounded-xl">
                <Image
                  src="/about.webp"
                  alt="Professional technology training environment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="about-image-card-media object-cover"
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAkA4JYgCdAEO/hepgAAAABJRU5ErkJggg=="
                />

                <div className="absolute inset-0 bg-linear-to-t from-brand-navy via-brand-navy/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <div className="rounded-xl border border-white/10 bg-brand-navy/80 p-4 backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg border border-white/20 bg-white/10 p-2">
                        <BookOpenCheck className="h-5 w-5 text-cyan-200" />
                      </div>

                      <div>
                        <p className="font-semibold text-slate-50">
                          Structured professional learning
                        </p>
                        <p className="mt-1 text-sm leading-6 text-slate-300">
                          Guided programs designed around practical skills and
                          measurable outcomes.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="about-image-card-line pointer-events-none absolute left-0 top-0 h-px w-full bg-linear-to-r from-transparent via-cyan-300/70 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page relative py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="glow-pulse absolute right-[-5%] top-[20%] h-64 w-64 rounded-full bg-cyan-400/5 blur-3xl" />
          <div className="grid-pan absolute inset-0 bg-tech-grid bg-size-[44px_44px] opacity-[0.04]" />
        </div>

        <div className="stagger relative grid gap-6 lg:grid-cols-3" data-reveal-group>
          {informationCards.map((card, index) => (
            <InfoCard key={card.title} {...card} index={index} />
          ))}
        </div>
      </section>

      <section className="relative border-y border-slate-800/80 bg-slate-900/40 py-16 sm:py-20">
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-cyan-500/5 blur-[120px]" />

        <div
          className="scan-line pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/20 to-transparent"
        />

        <div
          className="float pointer-events-none absolute left-[20%] top-[30%] h-1.5 w-1.5 rounded-full bg-white/24 shadow-[0_0_6px_rgba(255,255,255,0.28)]"
        />

        <div className="container-page relative grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-start" data-reveal-group>
          <div className="slide-right">
            <span className="section-badge">Core Values</span>

            <h2 className="mt-5 max-w-2xl text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
              Professional learning built around clear principles.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
              Our training model focuses on clear instruction, practical
              application, regular feedback, and accessible learning
              experiences.
            </p>

            <div className="stagger mt-10 grid gap-4 sm:grid-cols-2" data-reveal-group>
              {values.map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="about-value-card card-hover tech-scan group rounded-2xl border border-slate-800 bg-slate-950/60 p-5 hover:border-cyan-400/40 hover:bg-slate-900/80"
                >
                  <div className="flex items-start gap-4">
                    <div className="about-value-icon rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-2.5 group-hover:border-cyan-300/40 group-hover:bg-cyan-400/15">
                      <Icon className="about-value-icon-symbol h-5 w-5 text-cyan-300" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-50">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {text}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div
            className="panel card-hover tilt-card tech-scan scale-in relative overflow-hidden p-6 sm:p-8"
          >
            <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-cyan-400/10 blur-[80px]" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3">
                  <Trophy className="h-6 w-6 text-cyan-300" />
                </div>

                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                    Our Impact
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold text-slate-50">
                    Training achievements
                  </h3>
                </div>
              </div>

              <div className="stagger mt-8 grid gap-4 sm:grid-cols-2" data-reveal-group>
                {achievements.map((achievement) => (
                  <div
                    key={achievement.label}
                    className="about-achievement-card group rounded-2xl border border-slate-700/60 bg-slate-950/70 p-5 hover:border-cyan-400/40"
                  >
                    <p className="transition-smooth text-3xl font-bold tracking-tight text-slate-50 group-hover:text-cyan-300">
                      {achievement.value}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      {achievement.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-700/60 bg-slate-950/60 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                <p className="text-sm leading-6 text-slate-300">
                  Each program follows structured learning objectives,
                  assessments, and practical project requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="fade-up mx-auto mb-12 max-w-3xl text-center">
          <span className="section-badge">Learning Process</span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            A clear path from enrollment to capability.
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-400">
            Each stage helps you develop, apply, review, and demonstrate your
            technical skills.
          </p>
        </div>

        <div className="stagger relative grid gap-5 md:grid-cols-2 xl:grid-cols-4" data-reveal-group>
          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-linear-to-r from-transparent via-cyan-400/30 to-transparent xl:block" />

          <div className="pointer-events-none absolute inset-0">
            <div className="glow-pulse absolute inset-x-0 top-0 mx-auto h-48 w-48 rounded-full bg-cyan-400/4 blur-3xl" />
          </div>

          {process.map((step, index) => (
            <article
              key={step.title}
              className="about-process-card group panel card-hover tech-scan relative h-full overflow-hidden p-6 hover:border-cyan-400/50"
            >
              <div className="about-process-line pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-300/70 to-transparent" />

              <div className="about-process-number relative flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-sm font-bold text-cyan-300 group-hover:border-cyan-300/40">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="mt-6 text-lg font-semibold text-slate-50">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="panel card-hover tech-scan fade-in group relative overflow-hidden border-cyan-400/20 px-6 py-10 sm:px-10 lg:px-12" data-reveal="scale">
          <div className="grid-pan pointer-events-none absolute inset-0 bg-tech-grid bg-size-[32px_32px] opacity-15" />

          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-150 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[110px]" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="section-badge">Career-Ready Skills</p>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                Start building your professional technology career.
              </h2>

              <p className="mt-4 text-base leading-7 text-slate-400">
                Choose a structured program, develop practical skills, and
                create projects that demonstrate your capabilities.
              </p>
            </div>

            <Link
              href="/enroll"
              className="about-cta-link primary-button group/button inline-flex shrink-0 items-center justify-center gap-2"
            >
              Enroll Now
              <ArrowRight className="about-cta-arrow h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  text,
  index,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  index: number;
}) {
  return (
    <article className="about-info-card group panel card-hover tech-scan relative h-full overflow-hidden p-6 hover:border-cyan-400/50">
      <div className="about-info-glow pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-400/0 blur-3xl group-hover:bg-cyan-400/10" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="about-info-icon rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 group-hover:border-cyan-300/40">
          <Icon className="h-6 w-6 text-cyan-300" />
        </div>

        <span className="transition-smooth text-sm font-bold text-slate-400 group-hover:text-cyan-400">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h2 className="relative mt-6 text-xl font-semibold text-slate-50">
        {title}
      </h2>

      <p className="relative mt-3 text-sm leading-7 text-slate-400">{text}</p>

      <div className="about-info-line relative mt-6 h-px w-10 bg-cyan-400/40 group-hover:bg-cyan-300" />
    </article>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="card-hover rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 backdrop-blur-sm hover:border-cyan-400/40 hover:bg-slate-900/80">
      <p className="text-xl font-bold text-slate-50">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">
        {label}
      </p>
    </div>
  );
}
