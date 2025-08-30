import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import Link from "next/link"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Poppins, Inter } from "next/font/google"
import { MessageSquare } from "lucide-react"

const heading = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-heading",
})

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-body",
})

export const metadata: Metadata = {
  title: "GetBestSMM – Digital Marketing & Social Media Management",
  description:
    "Grow your brand with GetBestSMM: Social Media Management, Branding, Content Creation, Paid Ads, and Influencer Marketing in Delhi NCR.",
  icons: {
    icon: "/icon.png",
  },
  generator: "v0.app",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn("dark antialiased", heading.variable, body.variable)}>
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(8,10,14,.7)] backdrop-blur supports-[backdrop-filter]:bg-[rgba(8,10,14,.55)]">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4">
          <img src="/images/logo.png" alt="GetBestSMM logo" className="h-16 md:h-20 w-auto" />
          <span
            className="hidden md:inline text-lg md:text-xl font-semibold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-rose-400 to-red-500"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            GetBestSMM
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/services">Services</NavLink>
          <NavLink href="/portfolio">Portfolio</NavLink>
          <NavLink href="/testimonials">Testimonials</NavLink>
          <NavLink href="/contact">Contact</NavLink>
          <NavLink href="/terms">Terms</NavLink>
        </nav>
        <Link
          href="https://wa.me/8920558773?text=I%20want%20to%20grow%20my%20brand%20with%20GetBestSMM"
          className="hidden md:inline-flex rounded-md px-3 py-2 text-sm font-semibold text-slate-950 bg-gradient-to-r from-rose-500 to-red-500 hover:opacity-90 transition"
        >
          Get Started
        </Link>
      </div>
    </header>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="relative text-slate-300 hover:text-white transition after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-rose-500 after:to-red-500 hover:after:w-full after:transition-all"
    >
      {children}
    </Link>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 grid gap-10 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="GetBestSMM logo" className="h-9 w-auto" />
            <p className="font-semibold">GetBestSMM</p>
          </div>
          <p className="text-sm text-slate-400">
            Delhi NCR’s trusted partner for Social Media Management, Branding, Paid Ads, and Influencer Marketing.
          </p>
          <a
            href="https://wa.me/8920558773?text=Hi%20GetBestSMM%20team!"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit rounded-md px-3 py-2 text-sm font-semibold text-slate-950 bg-gradient-to-r from-rose-500 to-red-500 hover:opacity-90 transition"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Company</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="hover:text-white">
                Case Studies
              </Link>
            </li>
            <li>
              <Link href="/testimonials" className="hover:text-white">
                Testimonials
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Services</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>
              <Link href="/services" className="hover:text-white">
                Social Media Management
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white">
                Branding & Logo
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white">
                Paid Ads
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">Resources</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="/#faqs" className="hover:text-white">
                  FAQs
                </a>
              </li>
              <li>
                <a href="/#process" className="hover:text-white">
                  Our Process
                </a>
              </li>
              <li>
                <a href="/#testimonials" className="hover:text-white">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>
          <p className="mt-6 text-xs text-slate-500">
            Built by{" "}
            <a href="https://nexturex.com" target="_blank" rel="noreferrer" className="underline underline-offset-4">
              NextureX
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/8920558773?text=Hi%20GetBestSMM%2C%20I%E2%80%99m%20interested%20in%20growing%20my%20brand."
      target="_blank"
      aria-label="Contact via WhatsApp"
      className="fixed bottom-5 right-5 z-50 group"
      rel="noreferrer"
    >
      <span className="inline-flex items-center gap-2 rounded-full p-[2px] bg-gradient-to-br from-rose-500 to-red-500 shadow-[0_0_24px_rgba(244,63,94,0.25)] transition-transform group-hover:scale-105">
        <span className="rounded-full bg-slate-950 px-4 py-3 flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-red-500 text-slate-950">
            <MessageSquare size={18} />
          </span>
          <span className="hidden sm:block text-sm font-semibold">WhatsApp</span>
        </span>
      </span>
    </a>
  )
}
