// Pure helpers for package data coming from the API. Safe on server and client.

const HIDDEN_STATUSES = ["draft", "inactive"]

export function isPublic(pkg) {
  return !!pkg && !HIDDEN_STATUSES.includes(pkg.status)
}

export function slugOf(pkg) {
  return pkg?.slug || pkg?._id || ""
}

export function packageUrl(pkg) {
  return `/packages/${slugOf(pkg)}`
}

export function firstImage(pkg) {
  if (Array.isArray(pkg?.images) && pkg.images[0]) return pkg.images[0]
  if (typeof pkg?.images === "string" && pkg.images) return pkg.images
  if (typeof pkg?.image === "string" && pkg.image) return pkg.image
  return "/placeholder.jpg"
}

export function allImages(pkg) {
  const list = Array.isArray(pkg?.images) ? pkg.images.filter(Boolean) : []
  return list.length ? list : [firstImage(pkg)]
}

/** Number of days, or null when the trip length is flexible ("custom"). */
export function getDays(pkg) {
  if (Number(pkg?.days) > 0) return Number(pkg.days)
  const match = String(pkg?.duration || "").match(/(\d+)/)
  if (match) return Number(match[1])
  if (/custom|flexible/i.test(String(pkg?.duration || ""))) return null
  const plan = itinerary(pkg)
  return plan.length > 0 ? plan.length : null
}

export function durationLabel(pkg) {
  const days = getDays(pkg)
  if (!days) return "Flexible length"
  return days === 1 ? "1 day" : `${days} days`
}

/** Remove the "-" or "•" bullets the admin sometimes types in front of list items. */
export function cleanItem(text) {
  return String(text || "").replace(/^[\s\-–•*]+/, "").trim()
}

export function cleanList(list) {
  return (Array.isArray(list) ? list : []).map(cleanItem).filter(Boolean)
}

export function itinerary(pkg) {
  return (Array.isArray(pkg?.itinerary) ? pkg.itinerary : []).filter(
    (d) => (d?.day && d.day.trim()) || (d?.plan && d.plan.trim())
  )
}

export function hotels(pkg) {
  return (Array.isArray(pkg?.hotels) ? pkg.hotels : []).filter((h) => h?.name && h.name.trim())
}

export function faqs(pkg) {
  return (Array.isArray(pkg?.faqs) ? pkg.faqs : []).filter((f) => f?.question && f?.answer)
}

export function categoryLabel(category) {
  const c = String(category || "").trim()
  if (!c) return "Trip"
  return c.charAt(0).toUpperCase() + c.slice(1)
}

const EAST_AFRICA = [
  "kenya", "tanzania", "mara", "masai", "maasai", "naivasha", "nakuru", "watamu", "malindi", "amboseli",
  "diani", "diany", "mombasa", "taita", "tsavo", "salt lick", "samburu", "moshi", "arusha", "kilimanjaro",
  "serengeti", "zanzibar", "ngorongoro", "madaraka", "nairobi", "kajiado", "lamu", "coast", "turtle bay",
  "nanyuki", "laikipia", "uganda", "rwanda",
]

function haystack(pkg) {
  return [pkg?.name, pkg?.location, pkg?.category, pkg?.description].filter(Boolean).join(" ").toLowerCase()
}

/** Kenya, Tanzania and the region; everything else is a "holiday abroad". */
export function isEastAfrica(pkg) {
  const text = haystack(pkg)
  return EAST_AFRICA.some((word) => text.includes(word))
}

export function tripType(pkg) {
  const text = haystack(pkg)
  if (!isEastAfrica(pkg)) return "abroad"
  if (/(beach|coast|watamu|malindi|diani|diany|mombasa|zanzibar|lamu|turtle bay)/.test(text)) return "beach"
  return "safari"
}

export function matchesQuery(pkg, query) {
  const q = String(query || "").trim().toLowerCase()
  if (!q) return true
  const text = haystack(pkg)
  return q.split(/\s+/).every((word) => text.includes(word))
}

/** Up to `count` other trips: same type first, then same category, then the rest. */
export function relatedPackages(pkg, all, count = 3) {
  const others = (all || []).filter((p) => slugOf(p) !== slugOf(pkg))
  const score = (p) =>
    (tripType(p) === tripType(pkg) ? 2 : 0) + (p.category && p.category === pkg.category ? 1 : 0)
  return [...others].sort((a, b) => score(b) - score(a)).slice(0, count)
}

/** Find the package a homepage card should open: exact slug first, then a keyword match. */
export function findPackage(all, { slug, keywords = [] }) {
  const list = all || []
  const exact = slug && list.find((p) => slugOf(p) === slug)
  if (exact) return exact
  return list.find((p) => keywords.some((k) => haystack(p).includes(k.toLowerCase()))) || null
}

/** A readable overview even when the admin left the description empty. */
export function overviewText(pkg) {
  if (pkg?.description && pkg.description.trim()) return pkg.description.trim()
  const days = getDays(pkg)
  const length = days ? `${days}-day ` : ""
  const type = tripType(pkg) === "abroad" ? "holiday" : String(pkg?.category || "trip").toLowerCase()
  const highlights = cleanList(pkg?.inclusions).slice(0, 3)
  let text = `${pkg?.name} is a ${length}${type} to ${pkg?.location || "a great destination"}, planned and run by Richworld Safaris.`
  if (highlights.length) text += ` It includes ${highlights.join(", ").replace(/\.$/, "")}.`
  return text
}

export function formatMoney(amount, currency = "KES") {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) return ""
  return `${currency} ${Math.round(Number(amount)).toLocaleString("en-US")}`
}

/** Trim a package to the fields the browser needs (keeps client bundles small). */
export function toClientPackage(pkg) {
  return {
    _id: pkg._id,
    slug: slugOf(pkg),
    name: pkg.name,
    location: pkg.location,
    category: pkg.category,
    duration: pkg.duration,
    days: pkg.days ?? null,
    price: pkg.price ?? null,
    priceUSD: pkg.priceUSD ?? null,
    rates: Array.isArray(pkg.rates) ? pkg.rates : [],
    image: firstImage(pkg),
    status: pkg.status,
  }
}

/** "Salt lick,Waterhole view, Taita Hills" -> "Salt lick | Waterhole view | Taita Hills" */
export function locationLine(pkg) {
  return String(pkg?.location || "")
    .split(/,| and | & /i)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" | ")
}

/** Tidy typed names such as "Watamu/ Malindi". */
export function displayName(pkg) {
  return String(pkg?.name || "").replace(/\s*\/\s*/g, " & ").trim()
}
