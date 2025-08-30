import { Reveal } from "@/components/reveal"
import { HeartHandshake, Lightbulb, Target, Workflow } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      {/* Hero Visual */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <Reveal>
            <h1 className="text-4xl md:text-5xl font-extrabold text-balance">Who We Are</h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-4 max-w-3xl text-slate-300 md:text-lg">
              GetBestSMM is a Delhi NCR based social media and digital growth studio. We craft brand identities and
              design performance programs that convert attention into revenue.
            </p>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <img
            src="/images/analytics-desk.jpg"
            alt="Creative and analytics workstation"
            className="rounded-2xl border border-white/10 w-full h-auto object-cover"
          />
        </Reveal>
      </div>

      {/* Values */}
      <section className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          { icon: HeartHandshake, title: "Partnership", desc: "We embed with your team and win together." },
          { icon: Lightbulb, title: "Creativity", desc: "Thumb-stopping visuals and stories that resonate." },
          { icon: Target, title: "Performance", desc: "Every deliverable mapped to measurable outcomes." },
        ].map(({ icon: Icon, title, desc }) => (
          <Reveal key={title}>
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-rose-500 to-red-500 text-slate-950">
                <Icon size={18} />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-300">{desc}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Approach */}
      <section className="mt-14">
        <Reveal>
          <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-2">
            <Workflow className="text-rose-400" /> Our Approach
          </h2>
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-4">
          {["Research", "Strategy", "Production", "Optimization"].map((label, i) => (
            <Reveal key={label}>
              <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                <div className="text-xs text-rose-400">Phase {i + 1}</div>
                <div className="mt-1 font-semibold">{label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <Reveal delay={150}>
        <div className="mt-14 grad-accent rounded-xl p-[1px]">
          <div className="rounded-xl bg-[rgba(8,10,14,.85)] p-8">
            <h3 className="text-2xl font-extrabold">Let’s write your brand story next.</h3>
            <p className="text-slate-300 mt-1">Book a discovery call and get a roadmap in 48 hours.</p>
            <a
              href="https://wa.me/8920558773?text=Book%20a%20discovery%20call"
              className="mt-4 inline-flex rounded-md px-4 py-2 text-slate-950 font-semibold bg-gradient-to-r from-rose-500 to-red-500 hover:opacity-90 transition"
            >
              Book Now
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
