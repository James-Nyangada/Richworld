import { getPackages, getTestimonials } from "@/lib/api"
import { categoryLabel, displayName, formatMoney, getDays, isEastAfrica, matchesQuery, packageUrl } from "@/lib/packages"
import { fromPrice } from "@/lib/pricing"
import { absoluteUrl } from "@/lib/site"
import { BUDGET_FILTERS, DAY_FILTERS, QUICK_DESTINATIONS } from "@/lib/filters"
import PageHero from "@/components/layout/PageHero"
import PackageCard from "@/components/packages/PackageCard"
import TripSearch from "@/components/packages/TripSearch"
import Stars from "@/components/ui/Stars"
import { coverPhoto, sized } from "@/lib/photos"
import { ratingSummary } from "@/lib/reviews"
import JsonLd from "@/components/seo/JsonLd"

export const revalidate = 300

const one = (v) => (Array.isArray(v) ? v[0] : v) || ""

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams
  const international = one(sp.market) === "international"
  const filtered = ["q", "days", "budget", "category", "sort"].some((k) => one(sp[k]))
  return {
    title: international ? "Kenya & Tanzania safaris in USD for international visitors" : "Safari packages and holiday tours",
    description: international
      ? "Kenya and Tanzania safari and beach packages with prices in USD per person. Pay by card or Pesapal."
      : "Browse Richworld Safaris packages: Masai Mara and Amboseli safaris, Watamu and Diani beach holidays, Tanzania trips and holidays abroad, with prices and number of days.",
    alternates: { canonical: international ? "/packages?market=international" : "/packages" },
    // Filtered result pages are thin duplicates of the main list
    robots: filtered ? { index: false, follow: true } : undefined,
  }
}

const SORTS = [
  { value: "", label: "Recommended" },
  { value: "price", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "days", label: "Shortest first" },
]

function sortTrips(list, sort) {
  const price = (p) => fromPrice(p, "KES") ?? Infinity
  if (sort === "price") return [...list].sort((a, b) => price(a) - price(b))
  if (sort === "price-desc") return [...list].sort((a, b) => (fromPrice(b, "KES") ?? 0) - (fromPrice(a, "KES") ?? 0))
  if (sort === "days") return [...list].sort((a, b) => (getDays(a) ?? 99) - (getDays(b) ?? 99))
  return list
}

function FilterGroup({ title, options, current, hrefFor }) {
  return (
    <div className="border-t border-gray-200 py-7">
      <h3 className="mb-4 text-[15px] font-semibold text-gray-900">{title}</h3>
      <ul className="space-y-2.5">
        {options.map((o) => {
          const on = o.value === current
          return (
            <li key={o.value || "all"}>
              <a href={hrefFor(on ? "" : o.value)} aria-current={on ? "true" : undefined} rel="nofollow" className={`flex items-center gap-3 text-[15px] hover:text-orange-600 ${on ? "font-semibold text-orange-600" : "text-gray-600"}`}>
                <span aria-hidden="true" className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border text-[10px] leading-none ${on ? "border-orange-600 bg-orange-600 text-white" : "border-gray-300"}`}>{on ? "✓" : ""}</span>
                {o.label}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function buildHref(params, changes) {
  const next = { ...params, ...changes }
  const qs = new URLSearchParams(Object.entries(next).filter(([, v]) => v))
  const s = qs.toString()
  return s ? `/packages?${s}` : "/packages"
}

export default async function PackagesPage({ searchParams }) {
  const sp = await searchParams
  const params = {
    q: one(sp.q).slice(0, 80),
    days: one(sp.days),
    budget: one(sp.budget),
    category: one(sp.category),
    sort: SORTS.some((o) => o.value === one(sp.sort)) ? one(sp.sort) : "",
    market: one(sp.market) === "international" ? "international" : "",
  }
  const international = params.market === "international"

  const [all, reviews] = await Promise.all([getPackages(), getTestimonials()])
  const { count, average } = ratingSummary(reviews)
  const pool = international ? all.filter(isEastAfrica) : all
  const categories = [...new Set(pool.map((p) => String(p.category || "").toLowerCase()).filter(Boolean))].sort()

  const dayFilter = DAY_FILTERS.find((f) => f.value === params.days)
  const budgetFilter = BUDGET_FILTERS.find((f) => f.value === params.budget)

  const matches = pool.filter((pkg) => {
    if (!matchesQuery(pkg, params.q)) return false
    if (params.category && String(pkg.category || "").toLowerCase() !== params.category) return false
    if (dayFilter) {
      const d = getDays(pkg)
      if (!d || !dayFilter.test(d)) return false
    }
    if (budgetFilter) {
      const kes = fromPrice(pkg, "KES")
      if (!kes || !budgetFilter.test(kes)) return false
    }
    return true
  })
  const results = sortTrips(matches, params.sort)
  const shown = new Set(results.map((p) => p._id))
  const suggestions = pool.filter((p) => !shown.has(p._id)).slice(0, 4)

  const hasFilters = params.q || params.days || params.budget || params.category

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: international ? "Kenya & Tanzania safaris for international visitors" : "Richworld Safaris packages",
    itemListElement: pool.map((pkg, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(packageUrl(pkg)),
      name: pkg.name,
    })),
  }

  const title = international ? "Safaris for International Visitors" : "Kenya & Tanzania Safari Packages"

  return (
    <>
      {!hasFilters && <JsonLd data={itemList} />}
      <PageHero
        title={title}
        text={international ? "Kenya & Tanzania safaris and beach holidays, priced in USD per person." : "Safaris, beach holidays and holidays abroad."}
        image="/photos/hero-amboseli.webp"
        position="75% center"
      />
      <TripSearch {...params} />

      <div className="container-site grid gap-x-16 gap-y-14 pb-20 pt-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section aria-label="Trips">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm text-gray-600">
            <p>
              Showing <strong className="text-gray-900">{results.length}</strong> of {pool.length} trips
              {hasFilters && <a href={buildHref({ market: params.market }, {})} className="ml-4 font-semibold text-orange-600 underline underline-offset-2">Clear filters</a>}
            </p>
            <nav aria-label="Sort trips" className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>Sort by</span>
              {SORTS.map((o) => (
                <a key={o.value} href={buildHref(params, { sort: o.value })} rel="nofollow" aria-current={o.value === params.sort ? "true" : undefined} className={o.value === params.sort ? "border-b-2 border-orange-500 font-semibold text-gray-900" : "hover:text-orange-600"}>{o.label}</a>
              ))}
            </nav>
          </div>

          {results.length > 0 ? (
            <div className="grid gap-[30px] sm:grid-cols-2">
              {results.map((pkg) => <PackageCard key={pkg._id} pkg={pkg} variant="list" currency={international ? "USD" : "both"} />)}
            </div>
          ) : (
            <div className="bg-slate-50 px-6 py-16 text-center">
              <p className="mb-6 text-lg text-gray-600">{pool.length === 0 ? "Packages are being updated. Please check back shortly." : "No trips match your search. We can design one for you."}</p>
              <a href="/booking" className="btn-primary">Ask us for a custom trip</a>
            </div>
          )}
        </section>

        <aside className="lg:border-l lg:border-gray-200 lg:pl-9">
          <h2 className="pb-6 text-xl text-gray-900">Filter by</h2>
          <FilterGroup
            title="Prices for"
            current={params.market}
            hrefFor={(market) => buildHref(params, { market })}
            options={[{ value: "international", label: "International visitors (USD)" }]}
          />
          <FilterGroup title="Price range" options={BUDGET_FILTERS} current={params.budget} hrefFor={(budget) => buildHref(params, { budget })} />
          <FilterGroup title="Destinations" options={QUICK_DESTINATIONS} current={params.q} hrefFor={(q) => buildHref(params, { q })} />
          {categories.length > 1 && (
            <FilterGroup title="Type of trip" options={categories.map((c) => ({ value: c, label: categoryLabel(c) }))} current={params.category} hrefFor={(category) => buildHref(params, { category })} />
          )}

          {count > 0 && (
            <div className="border-t border-gray-200 py-7">
              <h3 className="mb-5 text-[15px] font-semibold text-gray-900">Reviews</h3>
              <a href="/testimonials" className="mx-auto block w-fit px-9 py-5 text-center shadow-[0_2px_14px_rgba(0,0,0,0.12)] hover:shadow-lg">
                <span className="block text-sm font-semibold text-gray-800">Guest rating</span>
                <span className="my-1.5 flex items-center justify-center gap-2 text-xl font-bold text-gray-900">{average.toFixed(1)} <Stars rating={average} /></span>
                <span className="text-sm text-gray-600 underline underline-offset-2">Read our {count} review{count > 1 ? "s" : ""}</span>
              </a>
            </div>
          )}

          {suggestions.length > 0 && (
            <div className="border-t border-gray-200 py-7">
              <h3 className="mb-6 text-lg font-semibold text-gray-900">You may also like</h3>
              <ul className="space-y-5">
                {suggestions.map((p) => {
                  const currency = international ? "USD" : "KES"
                  const from = fromPrice(p, currency)
                  return (
                    <li key={p._id}>
                      <a href={packageUrl(p)} className="group flex items-center gap-4">
                        <img src={sized(coverPhoto(p), 200)} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-[3px] object-cover" />
                        <span className="text-[15px] leading-snug text-gray-900 group-hover:text-orange-600">
                          {displayName(p)}
                          {from && <span className="mt-1 block text-sm text-gray-500">From <strong className="text-orange-600">{formatMoney(from, currency)}</strong></span>}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  )
}
