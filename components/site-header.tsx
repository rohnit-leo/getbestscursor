"use client"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"

const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/30 bg-black/30 border-b border-white/10">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="GetBest SMM logo" width={36} height={36} className="rounded-sm" />
          <span className="font-semibold tracking-tight">GETBEST SMM</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm text-white/80 hover:text-white transition">
              {n.label}
            </Link>
          ))}
          <Button asChild className="btn-gradient text-black font-medium">
            <Link
              href={"https://wa.me/919999999999?text=" + encodeURIComponent("Hi, I'm interested in your SMM services.")}
              target="_blank"
            >
              Get Quote
            </Link>
          </Button>
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="border-white/20 text-white/80 bg-transparent">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#0b0f13] text-white border-white/10">
              <SheetHeader>
                <SheetTitle className="gradient-text">GETBEST SMM</SheetTitle>
                <SheetDescription className="text-white/60">Navigate</SheetDescription>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-4">
                {nav.map((n) => (
                  <Link key={n.href} href={n.href} className="text-base">
                    {n.label}
                  </Link>
                ))}
                <Button asChild className="btn-gradient text-black font-medium">
                  <Link
                    href={
                      "https://wa.me/919999999999?text=" +
                      encodeURIComponent("Hi, I'm interested in your SMM services.")
                    }
                    target="_blank"
                  >
                    Get Quote
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
