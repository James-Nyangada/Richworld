import { Star } from "lucide-react"

export default function Stars({ rating = 5, size = 16, className = "" }) {
  const full = Math.round(rating)
  return (
    <span className={`inline-flex gap-0.5 ${className}`} role="img" aria-label={`${Number(rating).toFixed(1).replace(/\.0$/, "")} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} aria-hidden="true" className={i <= full ? "fill-current text-yellow-500" : "fill-current text-gray-200"} />
      ))}
    </span>
  )
}
