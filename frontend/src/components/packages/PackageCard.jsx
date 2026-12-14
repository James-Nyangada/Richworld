import { Clock } from "lucide-react"
import { categoryLabel, displayName, durationLabel, formatMoney, locationLine, packageUrl } from "@/lib/packages"
import { coverPhoto, sized } from "@/lib/photos"
import { fromPrice } from "@/lib/pricing"

function prices(pkg, currency) {
  const kes = fromPrice(pkg, "KES")
  const usd = fromPrice(pkg, "USD")
  const main = currency === "USD" ? usd && formatMoney(usd, "USD") : kes && formatMoney(kes, "KES")
  return { main, secondary: currency === "both" && usd ? `≈ ${formatMoney(usd, "USD")} international` : null }
}

function Badge({ children }) {
  return <span className="rounded-[3px] bg-[#a39a4d] px-1.5 py-0.5 text-xs font-bold uppercase text-white">{children}</span>
}

/**
 * Trip card.
 * variant "overlay": tall photo with the text on top (homepage, related trips).
 * variant "list": photo above a light panel (trip listings).
 * currency: "KES" (residents), "USD" (international) or "both".
 */
export default function PackageCard({ pkg, currency = "both", variant = "overlay", badge }) {
  const { main, secondary } = prices(pkg, currency)
  const label = badge || (pkg.featured ? "Popular" : categoryLabel(pkg.category))
  const name = displayName(pkg)
  const photo = sized(coverPhoto(pkg), 900)

  if (variant === "list") {
    return (
      <a href={packageUrl(pkg)} className="group flex flex-col overflow-hidden rounded-[3px] bg-slate-50 transition-shadow duration-300 hover:shadow-lg">
        <div className="relative aspect-[41/26] overflow-hidden">
          <img src={photo} alt={name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute left-7 top-7"><Badge>{label}</Badge></div>
        </div>
        <div className="flex flex-1 flex-col p-7">
          <p className="mb-2 text-sm text-gray-500">{locationLine(pkg)}</p>
          <h3 className="mb-4 text-[22px] leading-snug text-gray-900 transition-colors group-hover:text-orange-600">{name}</h3>
          <p className="mb-5 flex items-center gap-2 text-sm text-gray-900"><Clock size={15} className="text-orange-600" aria-hidden="true" />{durationLabel(pkg)}</p>
          <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 border-t border-gray-200 pt-4">
            {main ? <p className="text-sm text-gray-500">From <strong className="text-lg font-semibold text-orange-600">{main}</strong></p> : <p className="text-sm text-gray-600">Price on request</p>}
            {secondary && <p className="text-xs text-gray-500">{secondary}</p>}
          </div>
        </div>
      </a>
    )
  }

  return (
    <a href={packageUrl(pkg)} className="group relative flex h-[440px] flex-col justify-between overflow-hidden rounded-[3px] bg-gray-900 p-6 text-white sm:h-[500px] sm:p-[30px]">
      <img src={photo} alt={name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/50 transition-colors duration-300" />
      <div className="relative flex items-start justify-between gap-4">
        <Badge>{label}</Badge>
        {main ? (
          <p className="text-right text-sm text-white/85">
            From <strong className="text-base font-semibold text-white">{main}</strong>
            {secondary && <span className="block text-xs text-white/80">{secondary}</span>}
          </p>
        ) : (
          <p className="text-sm">Price on request</p>
        )}
      </div>
      <div className="relative pb-4">
        <p className="mb-2 text-sm leading-snug text-white/85">{locationLine(pkg)}</p>
        <h3 className="mb-4 text-2xl font-normal leading-[30px] transition-colors group-hover:text-orange-400">{name}</h3>
        <p className="flex items-center gap-2 text-sm"><Clock size={15} aria-hidden="true" />{durationLabel(pkg)}</p>
      </div>
    </a>
  )
}
