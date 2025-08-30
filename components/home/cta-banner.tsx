"use client"

export default function CTABanner() {
  return (
    <section aria-label="primary call to action" className="py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="rounded-2xl p-8 md:p-10 text-center bg-[rgba(8,10,14,.8)] border border-white/10 relative overflow-hidden">
          <div
            className="absolute inset-0 -z-10 opacity-60"
            style={{ background: "radial-gradient(1200px 300px at 50% 0%, rgba(244,63,94,.25), transparent)" }}
          />
          <h3 className="text-2xl md:text-3xl font-semibold text-white">Ready to turn social into a growth channel?</h3>
          <p className="text-white/70 mt-2 max-w-2xl mx-auto">
            Get a free 15‑minute audit and a custom 30‑day content plan.
          </p>
          <a
            href="https://wa.me/919999999999?text=Hi%20GetBestSMM%2C%20I%27d%20like%20a%20free%20audit."
            className="inline-flex items-center justify-center px-5 py-3 rounded-lg btn-gradient mt-5 font-medium"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  )
}
