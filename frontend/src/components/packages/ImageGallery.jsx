"use client"

import { useState } from "react"

/** images: [{ src, thumb, poster }]. Posters are shown whole so their text stays readable. */
export default function ImageGallery({ images, name }) {
  const [selected, setSelected] = useState(0)
  if (!images?.length) return null
  const current = images[selected]
  return (
    <div>
      <a href={current.src} target="_blank" rel="noopener noreferrer" aria-label="Open full-size photo" className="block bg-slate-100">
        <img
          src={current.src}
          alt={current.poster ? `${name} – flyer with trip details` : `${name} – photo ${selected + 1}`}
          loading="lazy"
          className={`w-full rounded-[3px] ${current.poster ? "max-h-[820px] object-contain" : "h-[280px] object-cover sm:h-[460px]"}`}
        />
      </a>
      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((img, i) => (
            <button
              type="button"
              key={img.src + i}
              onClick={() => setSelected(i)}
              aria-label={img.poster ? "Show the trip flyer" : `Show photo ${i + 1}`}
              aria-pressed={selected === i}
              className={`relative h-20 w-24 cursor-pointer overflow-hidden rounded-[3px] ${selected === i ? "ring-2 ring-orange-600 ring-offset-2" : "opacity-80 hover:opacity-100"}`}
            >
              <img src={img.thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
              {img.poster && <span className="absolute inset-x-0 bottom-0 bg-black/75 py-0.5 text-center text-[11px] font-semibold text-white">Flyer</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
