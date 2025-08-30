"use client"

import type React from "react"
import { useCallback, useState } from "react"
import { Reveal } from "@/components/reveal"
import { Phone, Mail, MapPin, HelpCircle } from "lucide-react"

export default function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const onSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const base = "https://wa.me/8920558773"
      const text = `Hi GetBestSMM,%0A%0AMy Name: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(
        email,
      )}%0AMessage: ${encodeURIComponent(message)}%0A%0ALet’s talk!`
      const url = `${base}?text=${text}`
      window.open(url, "_blank", "noopener,noreferrer")
    },
    [name, email, message],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <Reveal>
            <h1 className="text-4xl md:text-5xl font-extrabold">Contact</h1>
          </Reveal>
          {/* quick info */}
          <Reveal delay={100}>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-slate-300 flex items-center gap-2">
                <Phone className="text-rose-400" size={16} /> WhatsApp: 8920558773
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-slate-300 flex items-center gap-2">
                <Mail className="text-rose-400" size={16} />
                <a className="underline" href="mailto:Swapnil.jain619@gmail.com">
                  Swapnil.jain619@gmail.com
                </a>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-slate-300 flex items-center gap-2">
                <MapPin className="text-rose-400" size={16} /> Delhi NCR
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <img
            src="/images/hero-bot.jpg"
            alt="Direct WhatsApp contact and chat assistance"
            className="rounded-2xl border border-white/10 w-full h-auto object-cover"
          />
        </Reveal>
      </div>

      {/* form */}
      <Reveal delay={150}>
        <form
          onSubmit={onSubmit}
          className="mt-8 grid gap-4 rounded-xl border border-white/10 bg-white/5 p-6 max-w-2xl"
        >
          <div className="grid gap-2">
            <label htmlFor="name" className="text-sm text-slate-300">
              Name
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-md bg-slate-900 border border-white/10 px-3 py-2 outline-none focus:border-rose-400"
              placeholder="Your name"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm text-slate-300">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-md bg-slate-900 border border-white/10 px-3 py-2 outline-none focus:border-rose-400"
              placeholder="you@example.com"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="message" className="text-sm text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={4}
              className="rounded-md bg-slate-900 border border-white/10 px-3 py-2 outline-none focus:border-rose-400"
              placeholder="Tell us about your brand and goals..."
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-md px-4 py-2 font-semibold text-slate-950 bg-gradient-to-r from-rose-500 to-red-500 hover:opacity-90 transition"
          >
            Send on WhatsApp
          </button>
        </form>
      </Reveal>

      {/* map placeholder + faqs */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="rounded-xl overflow-hidden border border-white/10">
            <div className="h-64 bg-[url('/placeholder.svg?height=256&width=800')] bg-center bg-cover" />
            <div className="p-4 text-sm text-slate-300">We work across Delhi NCR and pan-India remotely.</div>
          </div>
        </Reveal>
        <Reveal>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold flex items-center gap-2">
              <HelpCircle className="text-rose-400" size={18} />
              FAQs
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <span className="text-white">How soon will you reply?</span> Within 24 hours.
              </li>
              <li>
                <span className="text-white">What’s the onboarding process?</span> Discovery, plan, kickoff within a
                week.
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
