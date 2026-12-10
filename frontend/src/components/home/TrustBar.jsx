import { ShieldCheck, Star, MessageSquareQuote, CalendarCheck } from "lucide-react"
import { yearsInBusiness } from "@/lib/site"

/** Trust strip shown directly under the homepage banner. */
export default function TrustBar({ reviewCount = 0, averageRating = null }) {
  const years = yearsInBusiness()
  return (
    <section aria-label="Why travellers trust us" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap items-center justify-center lg:justify-between gap-x-10 gap-y-5 text-left">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-blue-300 shrink-0" />
          <div>
            <span className="block text-lg font-bold leading-none">KATO</span>
            <span className="text-[0.65rem] font-semibold text-gray-300 tracking-wider">BONDED MEMBER</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-[#00AA6C] rounded-full p-1"><Star className="w-5 h-5 text-white fill-current" /></span>
          <div>
            <span className="block text-lg font-bold leading-none">Tripadvisor</span>
            <span className="text-[0.65rem] font-semibold text-gray-300 tracking-wider">TRAVELLERS&apos; CHOICE</span>
          </div>
        </div>
        {reviewCount > 0 && (
          <a href="/testimonials" className="flex items-center gap-2 hover:text-orange-200">
            <MessageSquareQuote className="w-8 h-8 text-orange-300 shrink-0" />
            <div>
              <span className="block text-lg font-bold leading-none">
                {reviewCount} review{reviewCount > 1 ? "s" : ""}
                {averageRating ? ` · ${averageRating.toFixed(1)}★` : ""}
              </span>
              <span className="text-[0.65rem] font-semibold text-gray-300 tracking-wider">FROM OUR TRAVELLERS</span>
            </div>
          </a>
        )}
        {years > 0 && (
          <div className="flex items-center gap-2">
            <CalendarCheck className="w-8 h-8 text-green-300 shrink-0" />
            <div>
              <span className="block text-lg font-bold leading-none">{years}+ years</span>
              <span className="text-[0.65rem] font-semibold text-gray-300 tracking-wider">IN BUSINESS</span>
            </div>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-white/80 whitespace-nowrap">
          <span className="font-medium text-gray-400">Pay by</span>
          <span className="italic">VISA</span>
          <span>Mastercard</span>
          <span>pesapal</span>
          <span>M-PESA</span>
        </div>
      </div>
    </section>
  )
}
