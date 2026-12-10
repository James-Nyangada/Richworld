"use client"

import { useState } from "react"

export default function ImageGallery({ images, name }) {
  const [selected, setSelected] = useState(0)
  if (!images?.length) return null
  return (
    <div className="mb-8">
      <img
        src={images[selected]}
        alt={`${name} – photo ${selected + 1}`}
        className="w-full h-[260px] sm:h-[400px] object-cover rounded-2xl shadow-sm mb-3"
      />
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {images.map((src, i) => (
            <button
              type="button"
              key={src + i}
              onClick={() => setSelected(i)}
              aria-label={`Show photo ${i + 1}`}
              className={`aspect-square rounded-lg overflow-hidden ${selected === i ? "ring-2 ring-blue-500" : "opacity-80 hover:opacity-100"}`}
            >
              <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
