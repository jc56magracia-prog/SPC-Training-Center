import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Mail, MapPin } from "lucide-react"

const explore = [
  ["About the center", "/about"],
  ["Training programs", "/courses"],
  ["Meet our mentors", "/instructors"],
  ["Contact advisors", "/contact"],
] as const

const learning = [
  ["Web development", "/courses"],
  ["Data and automation", "/courses"],
  ["Cloud technologies", "/courses"],
  ["View all programs", "/courses"],
] as const

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-glow" aria-hidden="true" />
      <div className="container-page">
        <div className="footer-lead" data-reveal>
          <p className="eyebrow">Build skills. Create opportunity.</p>
          <h2>Ready to move your technology career forward?</h2>
          <Link href="/enroll" className="primary-button">
            Start your application <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <div className="footer-grid" data-reveal-group>
          <div className="footer-brand">
            <Link href="/" className="brand">
              <span className="brand-seal">
                <Image src="/logo.webp" alt="San Pablo Colleges seal" width={52} height={52} loading="lazy" />
              </span>
              <span className="brand-copy">
                <strong>SPC Training Center</strong>
                <small>Professional technology learning</small>
              </span>
            </Link>
            <p>
              Applied programs, experienced mentors, and career-focused projects
              for modern technology roles.
            </p>
          </div>

          <FooterLinks title="Explore" links={explore} />
          <FooterLinks title="Learning paths" links={learning} />

          <div className="footer-contact">
            <h3>Visit or connect</h3>
            <p><MapPin aria-hidden="true" /> San Pablo City, Laguna</p>
            <Link href="/contact"><Mail aria-hidden="true" /> Send an advisor message</Link>
          </div>
        </div>

        <div className="footer-bottom" data-reveal="fade">
          <p>© 2026 SPC Training Center. All rights reserved.</p>
          <p><span /> Learning systems online</p>
        </div>
      </div>
    </footer>
  )
}

function FooterLinks({
  title,
  links,
}: {
  title: string
  links: readonly (readonly [string, string])[]
}) {
  return (
    <div className="footer-links">
      <h3>{title}</h3>
      {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
    </div>
  )
}
