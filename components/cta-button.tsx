import type React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function CtaButton({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-md px-4 py-2 font-semibold text-slate-950 bg-gradient-to-r from-indigo-500 to-cyan-400 hover:opacity-90 transition shadow-lg",
        className,
      )}
    >
      {children}
    </Link>
  )
}
