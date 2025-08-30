import { Reveal } from "@/components/reveal"
import { CtaButton } from "@/components/cta-button"
import { Megaphone, Paintbrush, Video, Users, Target, CalendarDays, Check } from "lucide-react"

export default function ServicesPage() {
  const services = [
    { title: "Social Media Management", icon: Megaphone, desc: "Daily posting, reels, and engagement handling." },
    { title: "Branding & Logo Design", icon: Paintbrush, desc: "Logos, brand kits, and cohesive identity." },
    { title: "Paid Marketing Campaigns", icon: Target, desc: "Meta, Google, LinkedIn—optimized for ROI." },
    { title: "Content Creation & Editing", icon: Video, desc: "Video edits, graphics, and motion creatives." },
    { title: "Influencer Marketing", icon: Users, desc: "Right creators, real outcomes." },
    { title: "Event Marketing", icon: CalendarDays, desc: "Corporate and sports events that trend." },
  ]

  const plans = [
    {
      name: "Starter",
      price: "₹14,999/mo",
      features: ["12 posts + 4 reels", "Monthly report", "Basic ad setup"],
    },
    {
      name: "Growth",
      price: "₹29,999/mo",
      featured: true,
      features: ["16 posts + 8 reels", "Community mgmt", "Ad optimization + A/B tests"],
    },
    {
      name: "Scale",
      price: "₹59,999/mo",
      features: ["Custom calendar", "Full-funnel ads", "Influencer collabs"],
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      {/* Services hero visual for stronger first impression */}
      <Reveal>
        <div className="rounded-2xl overflow-hidden border border-white/10">
          <img
            src="/images/social-management.jpg"
            alt="Social media services overview"
            className="w-full h-auto object-cover"
          />
        </div>
      </Reveal>
      <Reveal>
        <h1 className="mt-8 text-4xl md:text-5xl font-extrabold">Services</h1>
      </Reveal>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ title, icon: Icon, desc }) => (
          <Reveal key={title}>
            <div className="group rounded-xl border border-white/10 bg-white/5 p-5 hover:bg-white/[0.07] transition">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-rose-500 to-red-500 text-slate-950">
                <Icon size={18} />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-300">{desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Pricing */}
      <section className="mt-14">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-extrabold">Plans that grow with you</h2>
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <Reveal key={p.name}>
              <div className={"rounded-2xl p-[1px] " + (p.featured ? "grad-accent" : "bg-white/10")}>
                <div className="rounded-2xl bg-[rgba(8,10,14,.85)] p-6">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-1 text-2xl font-extrabold">{p.price}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="text-rose-400" size={16} /> {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/8920558773?text=Interested%20in%20the%20${encodeURIComponent(p.name)}%20plan`}
                    className="mt-5 inline-flex rounded-md px-4 py-2 text-slate-950 font-semibold bg-gradient-to-r from-rose-500 to-red-500 hover:opacity-90 transition"
                  >
                    Choose {p.name}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Capabilities visual section */}
      <section className="mt-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <Reveal>
            <img
              src="/images/phones-futuristic.jpg"
              alt="Capabilities across modern apps"
              className="rounded-2xl border border-white/10 w-full h-auto object-cover"
            />
          </Reveal>
          <Reveal delay={100}>
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold">Execution that scales</h3>
              <ul className="mt-4 space-y-2 text-slate-300 text-sm">
                {[
                  "Content calendars and asset pipelines",
                  "Rapid ad testing with learning agendas",
                  "Creator collaborations with measurable ROI",
                  "Weekly dashboards and growth recommendations",
                ].map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-rose-400">•</span> {i}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <Reveal delay={150}>
        <div className="mt-12">
          <CtaButton href="https://wa.me/8920558773?text=I%20want%20a%20free%20consultation%20for%20my%20brand">
            💡 Ready to take your brand viral? Book a Free Consultation
          </CtaButton>
        </div>
      </Reveal>
    </div>
  )
}
