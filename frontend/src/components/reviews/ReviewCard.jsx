"use client"

import { useState } from "react"
import { Quote } from "lucide-react"
import Stars from "@/components/ui/Stars"
import { reviewDate } from "@/lib/reviews"
import { sized } from "@/lib/photos"

const LIMIT = 110

/** White review card with the avatar overlapping the top edge. */
export default function ReviewCard({ review }) {
  const [open, setOpen] = useState(false)
  const comment = String(review.comment || "").trim()
  const long = comment.length > LIMIT
  const text = open || !long ? comment : `${comment.slice(0, LIMIT).replace(/\s+\S*$/, "")}…`

  return (
    <article className="relative flex h-full flex-col items-center rounded-md bg-white px-6 pb-7 pt-14 text-center shadow-[0_2px_14px_rgba(0,0,0,0.1)]">
      <span className="absolute -top-10 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-orange-600 text-2xl font-semibold text-white shadow-md">
        {review.image ? (
          <img src={sized(review.image, 200)} alt="" loading="lazy" className="h-full w-full object-cover" />
        ) : (
          String(review.name || "G").trim().charAt(0).toUpperCase()
        )}
      </span>
      <p className="text-lg font-semibold text-gray-900">{review.name}</p>
      <h3 className="mt-1 line-clamp-2 min-h-[3.1rem] font-semibold leading-relaxed text-gray-800" title={review.title}>{review.title}</h3>
      <div className="relative my-4 flex flex-1 items-center">
        <Quote size={64} aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 fill-current text-orange-100" />
        <p className="relative text-[15px] leading-relaxed text-gray-600">
          {text}{" "}
          {long && (
            <button type="button" onClick={() => setOpen(!open)} className="cursor-pointer font-semibold text-blue-600 underline underline-offset-2">
              {open ? "Show less" : "Read more"}
            </button>
          )}
        </p>
      </div>
      <Stars rating={review.rating} size={19} />
      <p className="mt-2 text-xs text-gray-500">{[review.packageName, reviewDate(review.createdAt)].filter(Boolean).join(" · ")}</p>
    </article>
  )
}
