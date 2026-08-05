import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact our training advisors for program guidance, schedules, enrollment support, and team training options.",
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
