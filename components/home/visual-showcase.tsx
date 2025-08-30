"use client"

export default function VisualShowcase() {
  return (
    <section aria-labelledby="visuals-title" className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 id="visuals-title" className="text-2xl md:text-3xl font-semibold text-white mb-6">
          Crafted visuals that sell the scroll
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <img
            src="/images/hero-bot.jpg"
            alt="AI engagement helper with chat bubbles"
            className="pro-image w-full h-auto"
          />
          <img
            src="/images/phones-futuristic.jpg"
            alt="Futuristic mobile marketing experiences"
            className="pro-image w-full h-auto"
          />
          <img
            src="/images/analytics-desk.jpg"
            alt="Analytics dashboard and insights"
            className="pro-image w-full h-auto md:col-span-1"
          />
          <img
            src="/images/social-management.jpg"
            alt="Social media management and engagement"
            className="pro-image w-full h-auto md:col-span-1"
          />
        </div>
      </div>
    </section>
  )
}
