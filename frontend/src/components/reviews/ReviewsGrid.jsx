"use client"

import { useState } from "react"
import ReviewCard from "./ReviewCard"

export default function ReviewsGrid({ reviews }) {
  const [visible, setVisible] = useState(9)
  return (
    <>
      <ul className="grid gap-x-[30px] gap-y-16 pt-16 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.slice(0, visible).map((r) => <li key={r._id}><ReviewCard review={r} /></li>)}
      </ul>
      {visible < reviews.length && (
        <div className="mt-10 text-center"><button type="button" onClick={() => setVisible((v) => v + 9)} className="btn bg-gray-900 text-white hover:bg-orange-600">Load more</button></div>
      )}
    </>
  )
}
