import type { Testimonial } from "./types";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Nadia Brooks",
    course: "Next.js Enterprise Applications",
    rating: 5,
    review:
      "The structure felt like a real engineering onboarding program. I left with a portfolio project and much stronger architecture habits.",
    initials: "NB",
    image: "/testimonials/nadia-brooks.webp",
  },
  {
    id: "t2",
    name: "Carlos Mendes",
    course: "Python Automation and Data Workflows",
    rating: 5,
    review:
      "Every module connected directly to workplace problems. I automated two reporting workflows before the course ended.",
    initials: "CM",
    image: "/testimonials/carlos-mendes.webp",
  },
  {
    id: "t3",
    name: "Avery Scott",
    course: "React Interface Systems",
    rating: 5,
    review:
      "The accessibility and component architecture lessons changed how I build frontends. The feedback was practical and precise.",
    initials: "AS",
    image: "/testimonials/avery-scott.webp",
  },
];
