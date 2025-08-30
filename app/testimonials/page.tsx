import type { Metadata } from "next"
import { Star, Quote, TrendingUp, Users, Award, Heart, Zap, CheckCircle } from "lucide-react"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "Client Testimonials - GetBestSMM",
  description: "Read what our clients say about GetBestSMM. Real testimonials from businesses we've helped grow through social media management and digital marketing.",
}

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-500/10 to-red-500/10" />
        <div className="relative container mx-auto px-4 md:px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-medium mb-6">
                <Heart className="h-4 w-4" />
                Client Success Stories
              </div>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                What Our Clients Say
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
                Real results from real businesses. Discover how GetBestSMM has transformed 
                brands and delivered measurable growth for our clients.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="flex items-center justify-center gap-8 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-rose-400" />
                  <span>4.9/5 Average Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-blue-400" />
                  <span>150+ Happy Clients</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span>92% Retention Rate</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Featured Success Stories</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Sarah Kumar",
                company: "TechFlow Solutions",
                role: "CEO & Founder",
                image: "/images/testimonial-1.jpg",
                rating: 5,
                text: "GetBestSMM transformed our startup's digital presence completely. Our social media engagement increased by 400% in just 6 months, and we've seen a 250% boost in website traffic. The team is incredibly professional and creative.",
                results: ["400% engagement increase", "250% website traffic boost", "15K+ new followers"],
                industry: "Technology"
              },
              {
                name: "Rajesh Mehta",
                company: "SpiceDelight Restaurant",
                role: "Owner",
                image: "/images/testimonial-2.jpg",
                rating: 5,
                text: "As a restaurant owner, I was struggling with social media. GetBestSMM not only created stunning content but also helped us increase our delivery orders by 180%. Their food photography is absolutely amazing!",
                results: ["180% delivery order increase", "50K+ reach on posts", "300+ new customers"],
                industry: "Food & Beverage"
              },
              {
                name: "Priya Sharma",
                company: "FashionForward Boutique",
                role: "Creative Director",
                image: "/images/testimonial-3.jpg",
                rating: 5,
                text: "The team at GetBestSMM understands fashion like no other agency. They've helped us build a loyal community of 25K+ followers and increased our online sales by 320%. Their creative vision is outstanding.",
                results: ["320% online sales increase", "25K+ loyal followers", "45% conversion rate"],
                industry: "Fashion & Retail"
              }
            ].map((testimonial, index) => (
              <Reveal key={index} delay={index * 100}>
                <div className="group bg-slate-900/50 rounded-2xl p-8 border border-slate-800 hover:border-rose-500/30 transition-all duration-500 hover:scale-105 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-500/10 to-red-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative">
                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="text-rose-400 fill-current" size={18} />
                      ))}
                    </div>
                    
                    {/* Quote */}
                    <div className="mb-6">
                      <Quote className="text-rose-400/50 mb-3" size={24} />
                      <p className="text-slate-300 leading-relaxed">"{testimonial.text}"</p>
                    </div>
                    
                    {/* Results */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-rose-400 mb-3">Key Results:</h4>
                      <div className="space-y-2">
                        {testimonial.results.map((result, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-slate-400">
                            <CheckCircle className="h-3 w-3 text-green-400" />
                            <span>{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Client Info */}
                    <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                      <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{testimonial.name}</p>
                        <p className="text-sm text-slate-400">{testimonial.role}</p>
                        <p className="text-sm text-rose-400">{testimonial.company}</p>
                      </div>
                    </div>
                    
                    {/* Industry Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800/50 text-slate-300 border border-slate-700">
                        {testimonial.industry}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Success Stories */}
      <section className="py-16 border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Success Across Industries</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                industry: "E-commerce",
                icon: TrendingUp,
                testimonials: [
                  {
                    name: "Amit Patel",
                    company: "HomeDecor Plus",
                    text: "Our online sales increased by 450% after working with GetBestSMM. Their targeted ad campaigns are incredibly effective.",
                    results: "450% sales increase"
                  },
                  {
                    name: "Neha Singh",
                    company: "BeautyBox India",
                    text: "The team created viral content that helped us reach 100K+ new customers. Our brand awareness has never been higher.",
                    results: "100K+ new customers"
                  }
                ]
              },
              {
                industry: "Healthcare",
                icon: Heart,
                testimonials: [
                  {
                    name: "Dr. Arjun Reddy",
                    company: "Wellness Clinic",
                    text: "GetBestSMM helped us build trust with our patients through educational content and authentic storytelling.",
                    results: "300% patient inquiries"
                  },
                  {
                    name: "Dr. Meera Kapoor",
                    company: "Dental Care Plus",
                    text: "Our social media presence now reflects our professional standards. Patient engagement has improved significantly.",
                    results: "200% engagement boost"
                  }
                ]
              }
            ].map((section, index) => (
              <Reveal key={index} delay={index * 150}>
                <div className="bg-slate-900/30 rounded-2xl p-8 border border-slate-800">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-rose-500/20 to-red-500/20">
                      <section.icon className="h-6 w-6 text-rose-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{section.industry}</h3>
                  </div>
                  <div className="space-y-6">
                    {section.testimonials.map((testimonial, i) => (
                      <div key={i} className="bg-slate-800/30 rounded-xl p-6 border border-slate-700">
                        <p className="text-slate-300 mb-4">"{testimonial.text}"</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-white">{testimonial.name}</p>
                            <p className="text-sm text-slate-400">{testimonial.company}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-rose-400">{testimonial.results}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-16 border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Video Testimonials</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group bg-slate-900/50 rounded-2xl overflow-hidden border border-slate-800 hover:border-rose-500/30 transition-all duration-300 hover:scale-105">
                  <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-red-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-white mb-2">Client Success Story #{i}</h3>
                    <p className="text-sm text-slate-400">Watch how we helped transform their business</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Numbers That Speak</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { label: "Happy Clients", value: "150+", icon: Users },
              { label: "Average Rating", value: "4.9/5", icon: Star },
              { label: "Projects Completed", value: "200+", icon: Award },
              { label: "Client Retention", value: "92%", icon: Heart }
            ].map((stat, index) => (
              <Reveal key={index} delay={index * 100}>
                <div className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500/20 to-red-500/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="h-8 w-8 text-rose-400" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-slate-400">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Our Success Stories?</h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-xl text-slate-400 mb-8">
                Let's create your success story together. Get started with a free consultation today.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/8920558773?text=I%20want%20to%20create%20my%20success%20story%20with%20GetBestSMM"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-rose-500 to-red-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all duration-300 group"
                >
                  Start Your Journey
                  <Zap className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 border border-slate-600 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all duration-300"
                >
                  Schedule a Call
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
