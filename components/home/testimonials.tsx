"use client"

export default function Testimonials() {
  const quotes = [
    { q: "They 3×’d our Instagram reach in 60 days.", a: "D2C Apparel" },
    { q: "Finally getting sales from social, not just likes.", a: "Local Boutique" },
    { q: "Creatives are fire. Our CPA dropped 27%.", a: "EdTech Startup" },
  ]
  return (
    <section aria-labelledby="testimonials-title" className="py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 id="testimonials-title" className="text-2xl md:text-3xl font-semibold text-white mb-6">
          Loved by growth‑focused teams
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {quotes.map((t) => (
            <figure key={t.q} className="rounded-xl border border-white/10 bg-black/30 p-6">
              <blockquote className="text-white/90 leading-relaxed">“{t.q}”</blockquote>
              <figcaption className="text-white/60 text-sm mt-3">— {t.a}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
