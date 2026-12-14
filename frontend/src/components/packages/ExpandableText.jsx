"use client"

import { useState } from "react"

/** Long descriptions fade out after a few lines with a "View more" button. */
export default function ExpandableText({ text }) {
  const [open, setOpen] = useState(false)
  const long = text.length > 420
  return (
    <div>
      <div className={`relative ${long && !open ? "max-h-36 overflow-hidden" : ""}`}>
        <p className="whitespace-pre-line text-lg leading-relaxed text-gray-600">{text}</p>
        {long && !open && <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white" />}
      </div>
      {long && (
        <div className="mt-5 text-center">
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="link-arrow cursor-pointer">
            {open ? "View less" : "View more"} <span aria-hidden="true" className="text-orange-600">⟶</span>
          </button>
        </div>
      )}
    </div>
  )
}
