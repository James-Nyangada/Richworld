"use client"

import { useEffect, useState } from "react"
import { Clock3, ShieldCheck, Star } from "lucide-react"

const SLIDES = [
  { src: "/photos/hero-cruiser.webp", position: "center 60%", alt: "Richworld Safaris Land Cruiser on the Masai Mara plains" },
  { src: "/photos/hero-amboseli.webp", position: "70% center", alt: "Elephant walking below Mount Kilimanjaro in Amboseli" },
  { src: "/photos/hero-elephants.webp", position: "center", alt: "Two elephants crossing the savannah" },
]

function Seal({ icon: Icon, top, bottom }) {
  return (
    <li className="flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full border border-gray-200 bg-white text-center text-gray-900 shadow-md">
      <Icon size={17} className="text-orange-600" aria-hidden="true" />
      <span className="text-[10px] font-extrabold leading-tight">{top}</span>
      <span className="text-[7px] font-semibold uppercase leading-tight tracking-wide text-gray-600">{bottom}</span>
    </li>
  )
}

/** Clean photo banner: no text on the picture, badges on the left, quiz button on the right. */
export default function Hero({ average = null }) {
  const [current, setCurrent] = useState(0)
  const [loaded, setLoaded] = useState(false) // later slides load only after the first one is on screen

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const start = setTimeout(() => setLoaded(true), 2500)
    const timer = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 7000)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [])

  return (
    <section aria-label="Richworld Safaris" className="relative h-[460px] overflow-hidden bg-slate-200 md:h-[600px]">
      {SLIDES.map((s, i) =>
        i === 0 || loaded ? (
          <img
            key={s.src}
            src={s.src}
            alt={i === current ? s.alt : ""}
            fetchPriority={i === 0 ? "high" : "auto"}
            style={{ objectPosition: s.position }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ${i === current ? "opacity-100" : "opacity-0"}`}
          />
        ) : null
      )}
      {/* Dark shade keeps the white menu readable on every photo */}
      <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black/80 via-black/60 via-45% to-transparent" />

      <div className="container-site relative h-full">
        <a href="/trip-finder" className="btn-header absolute right-4 top-[112px] bg-gray-900 hover:bg-orange-600 md:top-[130px]">Find my trip</a>
        <ul className="absolute bottom-16 left-4 space-y-2.5 md:bottom-28" aria-label="Why travellers trust us">
          <Seal icon={ShieldCheck} top="KATO" bottom="Bonded" />
          {average && <Seal icon={Star} top={`${average.toFixed(1)} / 5`} bottom="Guests" />}
          <Seal icon={Clock3} top="24 hours" bottom="Reply" />
        </ul>
      </div>
    </section>
  )
}
