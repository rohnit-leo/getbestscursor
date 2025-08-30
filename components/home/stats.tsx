"use client"

export default function Stats() {
  const stats = [
    { k: "2.1x", v: "Avg. engagement lift" },
    { k: "300+", v: "Campaigns delivered" },
    { k: "98%", v: "Client retention" },
    { k: "7d", v: "Go‑live timeline" },
  ]
  return (
    <section aria-label="key metrics" className="py-10">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.v} className="rounded-xl border border-white/10 bg-black/30 p-5 text-center">
              <div className="text-2xl md:text-3xl font-semibold gradient-text">{s.k}</div>
              <div className="text-white/70 text-xs md:text-sm mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
