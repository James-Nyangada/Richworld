import { SITE } from "@/lib/site"
import JsonLd from "@/components/seo/JsonLd"

export const metadata = {
  title: "Best time to visit Kenya, Tanzania and the coast – month by month",
  description:
    "Month-by-month calendar for Masai Mara, Amboseli, Naivasha, the Kenya coast, northern Tanzania and Dubai: when to see the migration, when it rains and when to find good deals.",
  alternates: { canonical: "/best-time-to-visit" },
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
// 3 = best, 2 = good, 1 = possible (rain, heat or fewer animals, often lower prices)
const DESTINATIONS = [
  {
    name: "Masai Mara",
    q: "mara",
    months: [2, 2, 1, 1, 1, 2, 3, 3, 3, 3, 1, 2],
    note: "The Great Migration is usually in the Mara from July to October. January–February is dry with good game viewing. April–May brings the long rains and the lowest prices.",
  },
  {
    name: "Amboseli",
    q: "amboseli",
    months: [3, 3, 2, 1, 1, 3, 3, 3, 3, 3, 1, 2],
    note: "Dry seasons (June–October and January–February) give the clearest views of Kilimanjaro and elephants gathering at the swamps.",
  },
  {
    name: "Naivasha & Nakuru",
    q: "naivasha",
    months: [2, 2, 2, 1, 1, 2, 2, 2, 2, 2, 2, 2],
    note: "Good all year and close to Nairobi, so ideal for short breaks. Expect some rain in April and May.",
  },
  {
    name: "Kenya coast (Watamu, Malindi, Diani)",
    q: "watamu",
    months: [3, 3, 2, 1, 1, 1, 2, 2, 2, 3, 2, 3],
    note: "Hot, sunny and calm from December to March, and again in October. May and June are the wettest months on the coast.",
  },
  {
    name: "Northern Tanzania (Moshi, Arusha, Serengeti)",
    q: "tanzania",
    months: [3, 3, 2, 1, 1, 3, 3, 3, 3, 3, 2, 2],
    note: "June–October is dry with the migration in the northern Serengeti. January–February is calving season in the south. April–May is the long rains.",
  },
  {
    name: "Dubai",
    q: "dubai",
    months: [3, 3, 3, 2, 1, 1, 1, 1, 1, 2, 3, 3],
    note: "November to March is warm and pleasant. June to September is very hot, with lower hotel prices.",
  },
]

const LEVEL = {
  3: { label: "Best", className: "bg-green-600 text-white" },
  2: { label: "Good", className: "bg-green-200 text-green-900" },
  1: { label: "Possible", className: "bg-amber-100 text-amber-900" },
}

export default function BestTimePage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: DESTINATIONS.map((d) => ({
      "@type": "Question",
      name: `When is the best time to visit ${d.name}?`,
      acceptedAnswer: { "@type": "Answer", text: d.note },
    })),
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-16 px-4">
      <JsonLd data={faqLd} />
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Best time to visit</h1>
        <p className="text-lg text-gray-600 mb-8 max-w-3xl">
          A month-by-month guide to our main destinations. Every month has something to offer, and the quieter months usually have the best prices.
        </p>

        <div className="flex flex-wrap gap-3 mb-6 text-sm">
          {[3, 2, 1].map((l) => (
            <span key={l} className={`px-3 py-1 rounded-full ${LEVEL[l].className}`}>{LEVEL[l].label}</span>
          ))}
        </div>

        <div className="overflow-x-auto border border-gray-200 rounded-2xl mb-12">
          <table className="min-w-full text-sm">
            <caption className="sr-only">Best months to visit each destination</caption>
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="text-left px-4 py-3 font-semibold text-gray-700 sticky left-0 bg-gray-50">Destination</th>
                {MONTHS.map((m) => (
                  <th scope="col" key={m} className="px-2 py-3 font-semibold text-gray-700">{m}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {DESTINATIONS.map((d) => (
                <tr key={d.name}>
                  <th scope="row" className="text-left px-4 py-3 font-medium text-gray-900 whitespace-nowrap sticky left-0 bg-white">{d.name}</th>
                  {d.months.map((level, i) => (
                    <td key={i} className="px-1 py-2 text-center">
                      <span className={`block rounded-md px-1 py-2 text-xs font-semibold ${LEVEL[level].className}`} title={`${MONTHS[i]}: ${LEVEL[level].label}`}>
                        {LEVEL[level].label}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {DESTINATIONS.map((d) => (
            <section key={d.name} className="rounded-2xl bg-gray-50 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{d.name}</h2>
              <p className="text-gray-700 mb-3">{d.note}</p>
              <a href={`/packages?q=${encodeURIComponent(d.q)}`} className="text-blue-700 font-semibold">See {d.name} trips →</a>
            </section>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="/booking" className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-10 py-3.5 rounded-lg font-bold">
            {SITE.cta}
          </a>
        </div>
      </div>
    </div>
  )
}
