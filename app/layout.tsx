import type { Metadata } from "next";
import PageTransitionProvider from "@/components/PageTransitionProvider";
import SiteShell from "@/components/SiteShell";
import ThemeProvider from "@/lib/theme-provider";
import { getViewer } from "@/lib/auth";
import "./globals.css";
export const metadata: Metadata = {
  title: {
    default: "SPC Training Center | Career-Ready Technology Programs",
    template: "%s | SPC Training Center",
  },
  description:
    "Mentor-led technology training, practical projects, and structured learning paths for career-ready software and IT skills.",
  keywords: [
    "technology training",
    "software development courses",
    "IT training",
    "professional upskilling",
  ],
  authors: [{ name: "SPC Training Center" }],
  creator: "SPC Training Center",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SPC Training Center",
    title: "Career-Ready Technology Training",
    description:
      "Practical, mentor-led programs for modern software and IT careers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const viewer = await getViewer();

  return (
    <html lang="en">
      <body className="min-h-screen bg-canvas font-sans antialiased">
        <ThemeProvider>
          <PageTransitionProvider>
            <SiteShell viewer={viewer}>
              {children}
            </SiteShell>
          </PageTransitionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
