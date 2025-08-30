import { Reveal } from "@/components/reveal"
import { Trophy, Building2, Users } from "lucide-react"

export default function PortfolioPage() {
  const cases = [
    {
      title: "Vision Premier League (VPL)",
      icon: Trophy,
      desc: "Branding, schedule design, cinematic promos, and social marketing.",
    },
    { title: "Corporate Branding", icon: Building2, desc: "Scaled presence for multiple enterprises." },
    { title: "Influencer Collaborations", icon: Users, desc: "Campaigns that boosted growth and engagement." },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <Reveal>
        <h1 className="text-4xl md:text-5xl font-extrabold">Case Studies</h1>
      </Reveal>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {cases.map(({ title, icon: Icon, desc }) => (
          <Reveal key={title}>
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-rose-500 to-red-500 text-slate-950">
                <Icon size={18} />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-300">{desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Counters */}
      <section className="mt-12 grid gap-6 sm:grid-cols-3">
        {[
          { label: "Videos Produced", value: "400+" },
          { label: "Brand Identities", value: "60+" },
          { label: "Campaigns Launched", value: "120+" },
        ].map(({ label, value }) => (
          <Reveal key={label}>
            <div className="rounded-xl bg-white/5 border border-white/10 p-6">
              <p className="text-3xl font-extrabold">{value}</p>
              <p className="text-sm text-slate-400">{label}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Gallery */}
      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <Reveal>
          <div className="rounded-xl overflow-hidden border border-white/10">
            <img src="/images/analytics-desk.jpg" alt="Analytics & reporting" className="w-full h-auto object-cover" />
            <div className="p-4 text-sm text-slate-300">Analytics & Reporting</div>
          </div>
        </Reveal>
        <Reveal>
          <div className="rounded-xl overflow-hidden border border-white/10">
            <img
              src="/images/phones-futuristic.jpg"
              alt="Mobile-first campaigns"
              className="w-full h-auto object-cover"
            />
            <div className="p-4 text-sm text-slate-300">Mobile-first Campaigns</div>
          </div>
        </Reveal>
        <Reveal>
          <div className="rounded-xl overflow-hidden border border-white/10">
            <img
              src="/images/social-management.jpg"
              alt="Social media management"
              className="w-full h-auto object-cover"
            />
            <div className="p-4 text-sm text-slate-300">Social Management</div>
          </div>
        </Reveal>
      </section>

      <Reveal delay={150}>
        <div className="mt-12 rounded-xl border border-white/10 bg-white/5 p-6">
          <p className="text-2xl">⭐️⭐️⭐️⭐️⭐️</p>
          <blockquote className="mt-3 text-slate-200 italic">
            “From zero presence to thousands of followers—GetBestSMM made it happen.”
          </blockquote>
          <p className="mt-2 text-sm text-slate-400">— Client</p>
        </div>
      </Reveal>
    </div>
  )
}
