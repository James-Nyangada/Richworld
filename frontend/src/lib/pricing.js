// Price estimates for the quote form, package cards and package price tables.
//
// 1. If a package has a rate table (`rates`, entered in the admin), the estimate uses it.
// 2. Otherwise it is derived from the package's "from" prices with the factors below.
//    These factors are placeholders: replace them with the client's real rate table
//    (or enter `rates` / `priceUSD` per package in the admin) before relying on them.

export const PRICING = {
  // KES per 1 USD, used only when a package has no USD price of its own
  KES_PER_USD: 129,
  // Non-resident park fees and rates are higher than resident ones
  NON_RESIDENT_FACTOR: 1.6,
  TIERS: {
    budget: { label: "Budget", factor: 1, description: "Comfortable camps and standard hotels" },
    midrange: { label: "Mid-range", factor: 1.35, description: "Quality lodges and tented camps" },
    luxury: { label: "Luxury", factor: 2, description: "Top lodges, best locations, extra comfort" },
  },
  // Per-person price changes with group size (rooms and vehicles are shared)
  GROUPS: [
    { min: 1, max: 1, label: "1 traveller", factor: 1.35 },
    { min: 2, max: 2, label: "2 travellers", factor: 1 },
    { min: 3, max: 4, label: "3–4 travellers", factor: 0.95 },
    { min: 5, max: 99, label: "5+ travellers", factor: 0.9 },
  ],
  // Kenya & Tanzania seasons
  SEASONS: [
    { key: "low", label: "Low season", months: [4, 5, 11], monthsLabel: "Apr, May, Nov", factor: 0.9 },
    { key: "shoulder", label: "Shoulder season", months: [1, 2, 3, 6], monthsLabel: "Jan – Mar, Jun", factor: 1 },
    { key: "high", label: "High season", months: [7, 8, 9, 10, 12], monthsLabel: "Jul – Oct, Dec", factor: 1.2 },
  ],
  // An estimate is shown as a range: low = price × first value, high = price × second value
  SPREAD_RATES: [1, 1.15],
  SPREAD_DERIVED: [0.95, 1.2],
  ROUND: { KES: 500, USD: 10 },
}

export const CURRENCY = { resident: "KES", "non-resident": "USD" }

function roundTo(value, currency) {
  const step = PRICING.ROUND[currency] || 1
  return Math.max(step, Math.round(value / step) * step)
}

export function seasonForMonth(month) {
  return PRICING.SEASONS.find((s) => s.months.includes(Number(month))) || PRICING.SEASONS[1]
}

function groupFor(pax) {
  return PRICING.GROUPS.find((g) => pax >= g.min && pax <= g.max) || PRICING.GROUPS[1]
}

function rateValue(row, currency) {
  const v = currency === "KES" ? row.residentKES : row.nonResidentUSD
  return Number(v) > 0 ? Number(v) : null
}

function hasRates(pkg, currency) {
  return Array.isArray(pkg?.rates) && pkg.rates.some((r) => rateValue(r, currency))
}

/** Base "from" price per person (budget level, 2 sharing, shoulder season). */
export function basePrice(pkg, currency) {
  if (!pkg) return null
  if (hasRates(pkg, currency)) {
    const values = pkg.rates.map((r) => rateValue(r, currency)).filter(Boolean)
    return Math.min(...values)
  }
  if (currency === "KES") return Number(pkg.price) > 0 ? Number(pkg.price) : null
  if (Number(pkg.priceUSD) > 0) return Number(pkg.priceUSD)
  if (Number(pkg.price) > 0) return (Number(pkg.price) / PRICING.KES_PER_USD) * PRICING.NON_RESIDENT_FACTOR
  return null
}

/** Rounded "from" price for cards and the package sidebar. */
export function fromPrice(pkg, currency = "KES") {
  const base = basePrice(pkg, currency)
  return base ? roundTo(base, currency) : null
}

function pickRates(pkg, currency, { month, pax, tier }) {
  const rows = pkg.rates.filter((r) => rateValue(r, currency))
  const inMonth = (r) => !month || !r.months?.length || r.months.includes(Number(month))
  const inGroup = (r) => pax >= (r.minPax || 1) && pax <= (r.maxPax || 99)
  const inTier = (r) => !tier || (r.tier || "midrange") === tier
  const tries = [
    (r) => inMonth(r) && inGroup(r) && inTier(r),
    (r) => inMonth(r) && inGroup(r),
    (r) => inMonth(r) && inTier(r),
    (r) => inMonth(r),
    () => true,
  ]
  for (const test of tries) {
    const found = rows.filter(test)
    if (found.length) return found
  }
  return []
}

/**
 * Estimate for the quote form.
 * @returns {{low:number, high:number, totalLow:number, totalHigh:number, currency:string, pax:number, source:"rates"|"derived"} | null}
 */
export function estimate(pkg, { month, adults = 2, children = 0, residency = "non-resident", tier = "midrange" } = {}) {
  if (!pkg) return null
  const currency = CURRENCY[residency] || "USD"
  const pax = Math.max(1, Number(adults || 0) + Number(children || 0))
  const m = Number(month) || null

  let low
  let high
  let source

  if (hasRates(pkg, currency)) {
    const rows = pickRates(pkg, currency, { month: m, pax, tier })
    const values = rows.map((r) => rateValue(r, currency))
    if (!values.length) return null
    low = Math.min(...values) * PRICING.SPREAD_RATES[0]
    high = Math.max(...values) * PRICING.SPREAD_RATES[1]
    source = "rates"
  } else {
    const base = basePrice(pkg, currency)
    if (!base) return null
    const t = PRICING.TIERS[tier]?.factor ?? 1
    const g = groupFor(pax).factor
    const seasons = m ? [seasonForMonth(m)] : PRICING.SEASONS
    const factors = seasons.map((s) => s.factor)
    low = base * t * g * Math.min(...factors) * PRICING.SPREAD_DERIVED[0]
    high = base * t * g * Math.max(...factors) * PRICING.SPREAD_DERIVED[1]
    source = "derived"
  }

  low = roundTo(low, currency)
  high = Math.max(roundTo(high, currency), low)
  return { low, high, totalLow: low * pax, totalHigh: high * pax, currency, pax, source }
}

export function formatRange(low, high, currency) {
  const f = (n) => Math.round(n).toLocaleString("en-US")
  return low === high ? `${currency} ${f(low)}` : `${currency} ${f(low)}–${f(high)}`
}

/**
 * Table for the package page: one row per group size, one column per season.
 * When the package has its own rate table, its rows are returned as they are.
 */
export function priceTable(pkg, currency) {
  if (hasRates(pkg, currency)) {
    const tiers = PRICING.TIERS
    return {
      kind: "rates",
      rows: pkg.rates
        .filter((r) => rateValue(r, currency))
        .map((r) => ({
          season: r.season || "All year",
          group: r.maxPax >= 99 ? `${r.minPax || 1}+ travellers` : r.minPax === r.maxPax ? `${r.minPax} traveller${r.minPax > 1 ? "s" : ""}` : `${r.minPax}–${r.maxPax} travellers`,
          tier: tiers[r.tier]?.label || "Mid-range",
          price: rateValue(r, currency),
        })),
    }
  }
  const base = basePrice(pkg, currency)
  if (!base) return null
  return {
    kind: "derived",
    seasons: PRICING.SEASONS,
    rows: PRICING.GROUPS.map((g) => ({
      group: g.label,
      prices: PRICING.SEASONS.map((s) => roundTo(base * g.factor * s.factor, currency)),
    })),
  }
}
