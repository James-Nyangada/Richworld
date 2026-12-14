import { CalendarDays, Send, Wallet } from "lucide-react"
import { BUDGET_FILTERS, DAY_FILTERS, QUICK_DESTINATIONS } from "@/lib/filters"

/** Search strip that overlaps the banner. A plain GET form, so it works without JavaScript. */
export default function TripSearch({ q = "", days = "", budget = "", market = "", category = "", sort = "", overlap = true }) {
  const known = QUICK_DESTINATIONS.some((d) => d.value === q)
  const cell = "flex items-center gap-3 border-b border-gray-200 px-5 md:border-b-0 md:border-r"
  const select = "w-full cursor-pointer truncate bg-white py-5 text-[15px] font-medium text-gray-900 focus:outline-none focus-visible:text-orange-700"
  return (
    <div className={`container-site relative z-10 ${overlap ? "-mt-9" : ""}`}>
      <form action="/packages" method="get" className="mx-auto grid max-w-[1000px] bg-white p-2 shadow-[0_4px_18px_rgba(0,0,0,0.18)] md:grid-cols-[1fr_1fr_1fr_auto]">
        {market && <input type="hidden" name="market" value={market} />}
        {category && <input type="hidden" name="category" value={category} />}
        {sort && <input type="hidden" name="sort" value={sort} />}
        <div className={cell}>
          <Send size={18} className="shrink-0 text-orange-600" aria-hidden="true" />
          <select name="q" aria-label="Destination" defaultValue={q} className={select}>
            <option value="">Where to?</option>
            {q && !known && <option value={q}>“{q}”</option>}
            {QUICK_DESTINATIONS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
        </div>
        <div className={cell}>
          <CalendarDays size={18} className="shrink-0 text-orange-600" aria-hidden="true" />
          <select name="days" aria-label="Number of days" defaultValue={days} className={select}>
            <option value="">How long?</option>
            {DAY_FILTERS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-3 px-5">
          <Wallet size={18} className="shrink-0 text-orange-600" aria-hidden="true" />
          <select name="budget" aria-label="Budget per person" defaultValue={budget} className={select}>
            <option value="">Budget per person</option>
            {BUDGET_FILTERS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>
        </div>
        <button type="submit" className="btn-accent mt-2 px-9 md:mt-0">Find trips</button>
      </form>
    </div>
  )
}
