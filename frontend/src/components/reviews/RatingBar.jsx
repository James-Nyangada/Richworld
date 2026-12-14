import Stars from "@/components/ui/Stars"
import { ratingSummary } from "@/lib/reviews"

export default function RatingBar({ reviews, href = "/testimonials#write" }) {
  const { count, average } = ratingSummary(reviews)
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-md bg-orange-50 px-5 py-5">
      <div>
        <p className="font-semibold text-gray-800"><span className="text-red-700">Richworld</span> guest rating</p>
        {count > 0 ? (
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-gray-600">
            <strong className="text-lg leading-none text-gray-900">{average.toFixed(1)}</strong>
            <Stars rating={average} size={19} />
            <span>Based on <strong>{count}</strong> review{count > 1 ? "s" : ""}</span>
          </p>
        ) : (
          <p className="mt-1 text-sm text-gray-600">Be the first to share your trip.</p>
        )}
      </div>
      <a href={href} className="rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700">Write a review</a>
    </div>
  )
}
