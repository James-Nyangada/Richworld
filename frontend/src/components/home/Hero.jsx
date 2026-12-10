"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search } from "lucide-react"
import { SITE } from "@/lib/site"
import { BUDGET_FILTERS, DAY_FILTERS, QUICK_DESTINATIONS } from "@/lib/filters"

const SLIDES = ["/hero-safari.jpg", "/maasai-mara-wildlife-safari-scene.png", "/zanzibar-beach-paradise-resort.png"]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % SLIDES.length), 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${SLIDES[current]})` }}
        />
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 pt-28 pb-16 text-center text-white">
        <p className="font-reey text-3xl md:text-4xl mb-3">Richworld Safaris</p>
        <h1 className="text-4xl md:text-6xl font-bold mb-5 text-balance">{SITE.tagline}</h1>
        <p className="text-lg md:text-xl font-light mb-8 text-white/90 max-w-3xl mx-auto text-balance">
          Masai Mara and Amboseli safaris, Watamu and Diani beach breaks, Tanzania trips and holidays abroad. Resident prices in KES, international prices in USD.
        </p>

        {/* Quick search: a plain GET form, works without JavaScript */}
        <form
          action="/packages"
          method="get"
          className="bg-white rounded-2xl shadow-2xl p-3 md:p-4 grid grid-cols-1 md:grid-cols-4 gap-3 text-left text-gray-800"
        >
          <div>
            <label htmlFor="hero-q" className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 px-1">Destination</label>
            <select id="hero-q" name="q" defaultValue="" className="w-full px-3 py-3 border border-gray-200 rounded-lg bg-white">
              <option value="">Anywhere</option>
              {QUICK_DESTINATIONS.map((d) => (
                <option key={d.value} value={d.value}>{d.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="hero-days" className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 px-1">Days</label>
            <select id="hero-days" name="days" defaultValue="" className="w-full px-3 py-3 border border-gray-200 rounded-lg bg-white">
              <option value="">Any length</option>
              {DAY_FILTERS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="hero-budget" className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 px-1">Budget per person</label>
            <select id="hero-budget" name="budget" defaultValue="" className="w-full px-3 py-3 border border-gray-200 rounded-lg bg-white">
              <option value="">Any budget</option>
              {BUDGET_FILTERS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="self-end flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold">
            <Search size={18} />
            Find trips
          </button>
        </form>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a href="/booking" className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-3.5 rounded-lg text-lg font-bold shadow-lg">
            {SITE.cta}
          </a>
          <a href="/trip-finder" className="text-white underline underline-offset-4 hover:text-orange-200">
            Not sure where to go? Take the trip finder quiz
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show background ${i + 1}`}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full ${i === current ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  )
}
