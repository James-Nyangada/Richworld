// Server-side data access. Pages call these during server rendering, so the
// HTML that search engines receive already contains the packages.
import { isPublic, slugOf } from "./packages"
import { toPublicReview } from "./reviews"

const API = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000").replace(/\/$/, "")

// Refresh cached API data every 5 minutes
export const REVALIDATE_SECONDS = 300

async function get(path) {
  try {
    const res = await fetch(`${API}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(25000),
    })
    if (!res.ok) return null
    return await res.json()
  } catch (err) {
    console.error(`[api] ${path} failed:`, err.message)
    return null
  }
}

export async function getPackages() {
  const data = await get("/api/packages")
  const list = Array.isArray(data) ? data : data?.packages ?? []
  return list.filter(isPublic)
}

export async function getPackage(slug) {
  const list = await getPackages()
  const found = list.find((p) => slugOf(p) === slug || p._id === slug)
  if (found) return found
  const single = await get(`/api/packages/${encodeURIComponent(slug)}`)
  return single && single._id && isPublic(single) ? single : null
}

export async function getTestimonials() {
  const data = await get("/api/testimonials/approved")
  return Array.isArray(data) ? data.map(toPublicReview) : []
}

/** Newest visible gallery photos. */
export async function getGallery(limit = 12) {
  const data = await get(`/api/gallery/visible?page=1&limit=${limit}`)
  return Array.isArray(data?.images) ? data.images.filter((i) => i?.imageUrl) : []
}

export async function getBlogs() {
  const data = await get("/api/blogs")
  return Array.isArray(data) ? data.filter((b) => b?.slug) : []
}

export async function getBlog(slug) {
  const data = await get(`/api/blogs/${encodeURIComponent(slug)}`)
  return data && data.slug ? data : null
}

/** Reviews whose package name matches this package. */
export function reviewsFor(pkg, testimonials) {
  const name = String(pkg?.name || "").trim().toLowerCase()
  return (testimonials || []).filter((t) => String(t.packageName || "").trim().toLowerCase() === name)
}
