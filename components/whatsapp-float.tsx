"use client"
import Link from "next/link"
import { MessageCircle } from "lucide-react"

export function WhatsAppFloat({ phone = "+919999999999" }: { phone?: string }) {
  const text = encodeURIComponent("Hi! I'm interested in your SMM services. Please contact me.")
  return (
    <Link
      href={`https://wa.me/${phone.replace(/\D/g, "")}?text=${text}`}
      target="_blank"
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 rounded-full shadow-lg btn-gradient text-black px-5 py-3 flex items-center gap-2 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="font-medium">WhatsApp</span>
    </Link>
  )
}
