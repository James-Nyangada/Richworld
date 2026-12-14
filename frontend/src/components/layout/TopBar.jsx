import { ShieldCheck, Star } from "lucide-react"
import { getTestimonials } from "@/lib/api"
import { ratingSummary } from "@/lib/reviews"

/** White strip above the header: guest rating and bonding, like a letterhead. */
export function TopBarView({ count = 0, average = null }) {
  return (
    <div className="relative z-40 bg-white">
      <div className="container-site flex min-h-14 items-center justify-center gap-6 py-2 text-[11px] font-medium leading-snug text-gray-900 sm:gap-10 sm:text-sm">
        <a href="/testimonials" className="flex items-center gap-2 hover:text-orange-600 sm:gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow-500">
            <Star size={18} className="fill-current text-white" aria-hidden="true" />
          </span>
          <span>
            {count > 0 ? (
              <>
                <span className="block">
                  {average.toFixed(1)}/5 <span aria-hidden="true" className="tracking-widest">★★★★★</span>
                </span>
                <span className="block underline underline-offset-2">{count} guest review{count > 1 ? "s" : ""}</span>
              </>
            ) : (
              <>
                <span className="block">Guest reviews</span>
                <span className="block underline underline-offset-2">Read or write one</span>
              </>
            )}
          </span>
        </a>
        <a href="/about#why" className="flex items-center gap-2 hover:text-orange-600 sm:gap-3">
          <ShieldCheck size={32} className="shrink-0 text-blue-600" aria-hidden="true" />
          <span>
            <span className="block">KATO bonded</span>
            <span className="block underline underline-offset-2">Member tour operator</span>
          </span>
        </a>
      </div>
    </div>
  )
}

export default async function TopBar() {
  return <TopBarView {...ratingSummary(await getTestimonials())} />
}
