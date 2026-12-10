"use client"

import { useEffect } from "react"
import { track } from "@/lib/track"

/** Fires one analytics event when the page loads (e.g. package_view). */
export default function TrackOnMount({ event, params }) {
  const key = JSON.stringify(params || {})
  useEffect(() => {
    track(event, params || {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event, key])
  return null
}
