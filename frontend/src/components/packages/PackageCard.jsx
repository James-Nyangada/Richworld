import { Clock, MapPin } from "lucide-react"
import { categoryLabel, durationLabel, firstImage, formatMoney, packageUrl } from "@/lib/packages"
import { fromPrice } from "@/lib/pricing"

/**
 * Package card with "from" price and number of days.
 * currency: "KES" (residents), "USD" (international) or "both".
 */
export default function PackageCard({ pkg, currency = "both", badge }) {
  const kes = fromPrice(pkg, "KES")
  const usd = fromPrice(pkg, "USD")
  const main = currency === "USD" ? usd && formatMoney(usd, "USD") : kes && formatMoney(kes, "KES")
  const secondary = currency === "both" && usd ? `≈ ${formatMoney(usd, "USD")} international` : null

  return (
    <a
      href={packageUrl(pkg)}
      className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={firstImage(pkg)}
          alt={pkg.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 bg-[#a39a4d] text-white text-xs font-bold px-2.5 py-1 rounded-sm tracking-wide uppercase">
          {badge || categoryLabel(pkg.category)}
        </span>
      </div>
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-2 gap-3">
          <span className="flex items-center gap-1 min-w-0">
            <MapPin size={14} className="shrink-0" />
            <span className="truncate">{pkg.location}</span>
          </span>
          <span className="flex items-center gap-1 shrink-0 font-medium text-gray-700">
            <Clock size={14} />
            {durationLabel(pkg)}
          </span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 leading-snug group-hover:text-blue-700">{pkg.name}</h3>
        <div className="mt-auto flex items-end justify-between gap-2">
          {main ? (
            <div>
              <span className="block text-xs text-gray-500">From</span>
              <span className="text-xl font-bold text-gray-900">{main}</span>
              <span className="text-xs text-gray-500"> / person</span>
              {secondary && <span className="block text-xs text-gray-500 mt-0.5">{secondary}</span>}
            </div>
          ) : (
            <span className="text-sm text-gray-600">Price on request</span>
          )}
          <span className="text-sm font-semibold text-blue-700 shrink-0">View trip →</span>
        </div>
      </div>
    </a>
  )
}
