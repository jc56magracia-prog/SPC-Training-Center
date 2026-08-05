import type { Metadata } from "next";
import type { ReactNode } from "react";
import { requireStudent } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Enroll",
  description:
    "Request enrollment support and find the right professional technology program for your goals and schedule.",
};

export default async function EnrollLayout({ children }: { children: ReactNode }) {
  await requireStudent("/enroll");
  return children;
}
