import Link from "next/link"
import Image from "next/image"

const menus = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Careers", href: "/#careers" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Social Media Management", href: "/services" },
    { label: "Performance Marketing", href: "/services" },
    { label: "Branding & Creatives", href: "/services" },
    { label: "Content & SEO", href: "/services" },
  ],
  Resources: [
    { label: "FAQs", href: "/#faqs" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Blog", href: "/#blog" },
    { label: "Testimonials", href: "/#testimonials" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/#privacy" },
    { label: "Terms of Service", href: "/#terms" },
  ],
} as const

export function SiteFooter() {
  return (
    <footer className="footer mt-24">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="GetBest SMM logo" width={36} height={36} className="rounded-sm" />
              <span className="font-semibold">GETBEST SMM</span>
            </Link>
            <p className="text-sm text-white/70">
              Result-driven social media and digital growth partner from Delhi NCR.
            </p>
          </div>
          {Object.entries(menus).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold mb-4">{title}</h4>
              <ul className="space-y-3">
                {items.map((i) => (
                  <li key={i.label}>
                    <Link href={i.href} className="text-sm text-white/70 hover:text-white">
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-sm text-white/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} GETBEST SMM. All rights reserved.</p>
          <p>
            Built by{" "}
            <a href="https://nexturex.com" target="_blank" rel="noreferrer" className="hover:text-white">
              NextureX
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
