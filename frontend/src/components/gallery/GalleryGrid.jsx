"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { sized } from "@/lib/photos"

const PAGE = 12

/** Masonry photo wall with a full-screen viewer (arrow keys and Escape work). */
export default function GalleryGrid({ photos }) {
  const [visible, setVisible] = useState(PAGE)
  const [open, setOpen] = useState(null)
  const move = useCallback((dir) => setOpen((i) => (i === null ? null : (i + dir + photos.length) % photos.length)), [photos.length])

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null)
      if (e.key === "ArrowRight") move(1)
      if (e.key === "ArrowLeft") move(-1)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, move])

  const current = open === null ? null : photos[open]
  const round = "absolute z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white hover:bg-orange-600"

  return (
    <>
      <div className="columns-2 gap-4 lg:columns-3 lg:gap-[30px]">
        {photos.slice(0, visible).map((p, i) => (
          <button key={p._id || p.imageUrl} type="button" onClick={() => setOpen(i)} className="group relative mb-4 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-[3px] bg-slate-100 lg:mb-[30px]">
            <img src={sized(p.imageUrl, 700)} alt={p.caption || "Safari photo"} loading="lazy" className="min-h-40 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-12 text-left text-sm text-white sm:text-base">{p.caption}</span>
          </button>
        ))}
      </div>
      {visible < photos.length && (
        <div className="mt-8 text-center"><button type="button" onClick={() => setVisible((v) => v + PAGE)} className="btn bg-gray-900 text-white hover:bg-orange-600">Load more</button></div>
      )}

      {current && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4" onClick={() => setOpen(null)}>
          <button type="button" autoFocus aria-label="Close" onClick={() => setOpen(null)} className={`${round} right-4 top-4`}><X size={24} /></button>
          <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); move(-1) }} className={`${round} left-3 top-1/2`}><ChevronLeft size={26} /></button>
          <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); move(1) }} className={`${round} right-3 top-1/2`}><ChevronRight size={26} /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={sized(current.imageUrl, 1800)} alt={current.caption || "Safari photo"} className="max-h-[82vh] max-w-full object-contain" />
            <figcaption className="mt-4 text-center text-white">{current.caption} <span className="text-white/60">({open + 1} / {photos.length})</span></figcaption>
          </figure>
        </div>
      )}
    </>
  )
}
