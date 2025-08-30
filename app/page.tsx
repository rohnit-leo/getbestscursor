import { CtaButton } from "@/components/cta-button"
import { Reveal } from "@/components/reveal"
import { Rocket, CheckCircle2, TrendingUp, Users, Star, ShieldCheck, HelpCircle } from "lucide-react"
import Link from "next/link"

export default function Page() {
  return (
    <>
      {/* Hero upgraded: 2-col with image, gradient accents, larger visual scale */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 pt-10 md:pt-12 pb-16 md:pb-24">
          <div className="grid md:grid-cols-2 items-center gap-10">
            <div>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                  <Rocket size={14} className="text-rose-400" />
                  Delhi NCR’s Best Social Media Management Company
                </div>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="mt-4 text-balance text-4xl md:text-6xl font-extrabold">
                  Grow Your Brand With <span className="gradient-text">GetBestSMM</span>
                </h1>
              </Reveal>
              <Reveal delay={150}>
                <p className="mt-5 max-w-3xl text-pretty text-slate-300 md:text-xl">
                  We build digital identities and deliver performance with strategy, design, and ROI-driven campaigns.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2 max-w-3xl">
                  {[
                    "End-to-End Social Media Solutions",
                    "Creative Branding & Logo Design",
                    "Paid Campaign Management (Meta, Google, LinkedIn, X)",
                    "Influencer & Performance Marketing",
                    "24/7 Dedicated Support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 text-rose-400">
                        <CheckCircle2 size={20} />
                      </span>
                      <span className="text-slate-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={250}>
                <div className="mt-10 flex flex-col sm:flex-row gap-3">
                  <CtaButton href="https://wa.me/8920558773?text=Let%E2%80%99s%20build%20my%20brand%20together" />
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center rounded-md px-4 py-2 font-semibold text-white border border-white/10 hover:border-white/20 transition"
                  >
                    Explore Services
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={320}>
                <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">Meta Ads</span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">Google Ads</span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">LinkedIn</span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">YouTube</span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={120}>
              <div className="relative">
                <div className="absolute -inset-6 rounded-3xl opacity-40 grad-accent blur-2xl" aria-hidden />
                <img
                  src="/images/hero-bot.jpg"
                  alt="AI-powered social engagement on mobile"
                  className="relative rounded-3xl border border-white/10 w-full h-auto object-cover card-glow"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Visual banner using social media management artwork */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-8">
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src="/images/social-management.jpg"
              alt="Social media management visuals"
              className="w-full h-auto object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
              <h3 className="text-xl md:text-2xl font-extrabold">Full-funnel Social Media Growth</h3>
              <p className="text-slate-300 text-sm md:text-base">Strategy • Content • Ads • Analytics</p>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 grid gap-6 sm:grid-cols-3">
          {[
            { label: "Projects Delivered", value: "150+" },
            { label: "Avg. Engagement Lift", value: "3.2x" },
            { label: "Client Retention", value: "92%" },
          ].map(({ label, value }) => (
            <Reveal key={label}>
              <div className="rounded-xl bg-white/5 border border-white/10 p-6">
                <p className="text-3xl font-extrabold">{value}</p>
                <p className="text-sm text-slate-400">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
          <Reveal>
            <h2 className="text-2xl md:text-4xl font-extrabold">What We Do</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { icon: TrendingUp, title: "Performance Marketing", desc: "Meta, Google, LinkedIn—built for ROI." },
              { icon: Users, title: "Community Growth", desc: "Turn followers into loyal customers." },
              { icon: ShieldCheck, title: "Brand & Identity", desc: "Distinct visuals, consistent voice." },
            ].map(({ icon: Icon, title, desc }) => (
              <Reveal key={title}>
                <article className="group rounded-xl border border-white/10 bg-white/5 p-6 hover:bg-white/[0.07] transition">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-rose-500 to-red-500 text-slate-950">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-4 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 rounded-2xl grad-brand opacity-30 blur-xl" aria-hidden />
                <img
                  src="/images/phones-futuristic.jpg"
                  alt="Modern social apps and capabilities"
                  className="relative rounded-2xl border border-white/10 w-full h-auto object-cover"
                />
              </div>
            </Reveal>
            <div>
              <Reveal>
                <h2 className="text-2xl md:text-4xl font-extrabold">Why brands pick us</h2>
              </Reveal>
              <Reveal delay={80}>
                <ul className="mt-6 space-y-3 text-slate-300">
                  {[
                    "Premium creatives that stop the scroll",
                    "Actionable analytics and transparent reporting",
                    "Paid media that actually compounds growth",
                    "Fast execution with a senior creative-first team",
                  ].map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="text-rose-400">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
          <Reveal>
            <h2 className="text-2xl md:text-4xl font-extrabold">Our Process</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {["Discover", "Plan", "Create", "Scale"].map((step, i) => (
              <Reveal key={step}>
                <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                  <div className="text-xs text-rose-400">Step {i + 1}</div>
                  <div className="mt-1 font-semibold">{step}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
          <Reveal>
            <h2 className="text-2xl md:text-4xl font-extrabold">Clients Love Us</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Reveal key={i}>
                <blockquote className="rounded-xl border border-white/10 bg-white/5 p-6">
                  <Star className="text-rose-400" size={18} />
                  <p className="mt-3 text-slate-200">
                    “GetBestSMM transformed our presence—fantastic creatives and performance.”
                  </p>
                  <p className="mt-2 text-xs text-slate-400">— Client {i}</p>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
          <Reveal>
            <h2 className="text-2xl md:text-4xl font-extrabold">FAQs</h2>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { q: "How fast can we start?", a: "Within 3-5 business days after discovery and onboarding." },
              { q: "Do you offer monthly plans?", a: "Yes—custom plans based on deliverables and goals." },
              { q: "Can you run ads as well?", a: "Absolutely. We manage Meta, Google, LinkedIn, and X." },
              { q: "Do you design logos?", a: "Yes, including brand kits and social guidelines." },
            ].map(({ q, a }) => (
              <Reveal key={q}>
                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start gap-2">
                    <HelpCircle className="text-rose-400 mt-0.5" size={18} />
                    <div>
                      <p className="font-medium">{q}</p>
                      <p className="text-sm text-slate-300 mt-1">{a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-14">
          <div className="grad-accent rounded-2xl p-[1px]">
            <div className="rounded-2xl bg-[rgba(8,10,14,.8)] p-8 md:p-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-extrabold">Ready to scale with GetBestSMM?</h3>
                  <p className="text-slate-300 mt-1">Talk to our team and get a tailored plan today.</p>
                </div>
                <CtaButton href="https://wa.me/8920558773?text=I%20want%20a%20tailored%20plan%20for%20my%20brand" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
