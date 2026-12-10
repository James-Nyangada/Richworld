import { Search } from "lucide-react"
import { getPackages } from "@/lib/api"
import { categoryLabel, getDays, isEastAfrica, matchesQuery, packageUrl } from "@/lib/packages"
import { fromPrice } from "@/lib/pricing"
import { absoluteUrl } from "@/lib/site"
import { BUDGET_FILTERS, DAY_FILTERS } from "@/lib/filters"
import PackageCard from "@/components/packages/PackageCard"
import JsonLd from "@/components/seo/JsonLd"

export const revalidate = 300

const one = (v) => (Array.isArray(v) ? v[0] : v) || ""

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams
  const international = one(sp.market) === "international"
  const filtered = ["q", "days", "budget", "category"].some((k) => one(sp[k]))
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
    market: one(sp.market) === "international" ? "international" : "",
  }
  const international = params.market === "international"

  const all = await getPackages()
  const pool = international ? all.filter(isEastAfrica) : all
  const categories = [...new Set(pool.map((p) => String(p.category || "").toLowerCase()).filter(Boolean))].sort()

  const dayFilter = DAY_FILTERS.find((f) => f.value === params.days)
  const budgetFilter = BUDGET_FILTERS.find((f) => f.value === params.budget)

  const results = pool.filter((pkg) => {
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

  return (
    <div className="min-h-screen">
      {!hasFilters && <JsonLd data={itemList} />}

      {/* Hero */}
      <section className="relative h-96 overflow-hidden">
        <img src="/maasai-mara-wildlife-safari-scene.png" alt="Maasai Mara safari scene" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex items-center justify-center h-full text-center px-4">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              {international ? "Safaris for international visitors" : "Our Packages"}
            </h1>
            <p className="text-lg md:text-2xl text-white/90 max-w-2xl mx-auto">
              {international
                ? "Kenya & Tanzania safaris and beach holidays. Prices in USD per person."
                : "Kenya & Tanzania safaris, beach holidays and holidays abroad"}
            </p>
          </div>
        </div>
      </section>

      {/* Search + filters: a plain form, so it also works without JavaScript */}
      <section className="py-8 px-4 bg-white border-b">
        <form action="/packages" method="get" className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          {params.market && <input type="hidden" name="market" value={params.market} />}
          <div className="md:col-span-4">
            <label htmlFor="q" className="block text-sm font-medium text-gray-700 mb-1">Destination or trip</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                id="q"
                name="q"
                defaultValue={params.q}
                placeholder="e.g. Masai Mara, Watamu, Dubai"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <label htmlFor="days" className="block text-sm font-medium text-gray-700 mb-1">Days</label>
            <select id="days" name="days" defaultValue={params.days} className="w-full px-3 py-3 border border-gray-300 rounded-lg bg-white">
              <option value="">Any length</option>
              {DAY_FILTERS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">Budget per person</label>
            <select id="budget" name="budget" defaultValue={params.budget} className="w-full px-3 py-3 border border-gray-300 rounded-lg bg-white">
              <option value="">Any budget</option>
              {BUDGET_FILTERS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select id="category" name="category" defaultValue={params.category} className="w-full px-3 py-3 border border-gray-300 rounded-lg bg-white">
              <option value="">All types</option>
              {categories.map((c) => (
                <option key={c} value={c}>{categoryLabel(c)}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="md:col-span-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold">
            Search
          </button>
        </form>
        <div className="max-w-7xl mx-auto mt-4 flex flex-wrap gap-2 text-sm">
          <a
            href={buildHref(params, { market: "" })}
            className={`px-4 py-2 rounded-full border ${!international ? "bg-gray-900 text-white border-gray-900" : "border-gray-300 text-gray-700 hover:bg-gray-50"}`}
          >
            All packages (KES)
          </a>
          <a
            href={buildHref(params, { market: "international" })}
            className={`px-4 py-2 rounded-full border ${international ? "bg-gray-900 text-white border-gray-900" : "border-gray-300 text-gray-700 hover:bg-gray-50"}`}
          >
            International visitors (USD)
          </a>
          <a href="/residents" className="px-4 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50">
            Kenya resident offers
          </a>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 px-4 bg-gradient-to-b from-pink-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex flex-wrap items-center gap-4 justify-between">
            <p className="text-gray-600">
              Showing {results.length} of {pool.length} packages
            </p>
            {hasFilters && (
              <a href={buildHref({ market: params.market }, {})} className="text-blue-700 font-medium hover:underline">
                Clear filters
              </a>
            )}
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {results.map((pkg) => (
                <PackageCard key={pkg._id} pkg={pkg} currency={international ? "USD" : "both"} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">
                {pool.length === 0 ? "Packages are being updated. Please check back shortly." : "No packages match your search."}
              </p>
              <a href="/booking" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold">
                Ask us for a custom trip
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
