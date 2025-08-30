"use client"

export default function FeaturesGrid() {
  const items = [
    { title: "Full SMM Suite", desc: "Strategy, content, posting, DMs and community." },
    { title: "Paid Ads Ready", desc: "ROI-focused Meta, Google and LinkedIn ads." },
    { title: "Creator-Led Content", desc: "UGC style creatives that convert." },
    { title: "Daily Reporting", desc: "Metrics you can act on, not vanity numbers." },
    { title: "AI Assist", desc: "Faster idea generation and A/B iterations." },
    { title: "24×7 Support", desc: "We respond fast so you never stall." },
  ]
  return (
    <section aria-labelledby="features-title" className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 id="features-title" className="text-2xl md:text-3xl font-semibold text-white mb-6">
          Powerful features for modern brands
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {items.map((it) => (
            <div key={it.title} className="card-gradient rounded-xl p-5">
              <h3 className="text-white font-semibold">{it.title}</h3>
              <p className="text-white/70 mt-2 text-sm leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
