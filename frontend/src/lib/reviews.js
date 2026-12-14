// Review helpers. Safe on server and client.

/** Only what the page shows: reviewer email addresses must never reach the browser. */
export function toPublicReview(t) {
  return {
    _id: t._id,
    name: t.name,
    title: t.title,
    comment: t.comment,
    rating: Math.min(5, Math.max(1, Number(t.rating) || 5)),
    packageName: t.packageName || "",
    image: Array.isArray(t.images) ? t.images[0] || "" : "",
    createdAt: t.createdAt || "",
  }
}

export function ratingSummary(reviews) {
  const count = reviews?.length || 0
  if (!count) return { count: 0, average: null }
  return { count, average: reviews.reduce((sum, r) => sum + r.rating, 0) / count }
}

export function reviewDate(value) {
  const d = new Date(value)
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Nairobi" })
}
