"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import ReviewCard from "./ReviewCard"

export default function ReviewsCarousel({ reviews }) {
  const track = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
    update()
    el.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      el.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  const move = (dir) => {
    const el = track.current
    el.scrollBy({ left: dir * (el.firstElementChild?.getBoundingClientRect().width || 300), behavior: "smooth" })
  }
  const arrow = "absolute top-[58%] z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-gray-700 shadow-lg hover:bg-orange-600 hover:text-white disabled:pointer-events-none disabled:opacity-0"

  return (
    <div className="relative">
      <ul ref={track} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto pb-5 pt-12" tabIndex={0} aria-label="Guest reviews">
        {reviews.map((r) => (
          <li key={r._id} className="w-full shrink-0 snap-start px-2 sm:w-1/2 lg:w-1/3"><ReviewCard review={r} /></li>
        ))}
      </ul>
      <button type="button" aria-label="Previous reviews" disabled={edge.start} onClick={() => move(-1)} className={`${arrow} -left-3 sm:-left-5`}><ChevronLeft size={22} /></button>
      <button type="button" aria-label="More reviews" disabled={edge.end} onClick={() => move(1)} className={`${arrow} -right-3 sm:-right-5`}><ChevronRight size={22} /></button>
    </div>
  )
}
