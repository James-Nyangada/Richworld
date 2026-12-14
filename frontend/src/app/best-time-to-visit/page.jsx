import { PLAN_TABS } from "@/lib/nav"
import { DESTINATIONS, MONTHS } from "@/lib/destinations"
import PageHero, { PhotoBanner } from "@/components/layout/PageHero"
import JsonLd from "@/components/seo/JsonLd"

export const metadata = {
  title: "Best time to visit Kenya, Tanzania and the coast – month by month",
  description:
    "Month-by-month calendar for Masai Mara, Amboseli, Naivasha, the Kenya coast, northern Tanzania and Dubai: when to see the migration, when it rains and when to find good deals.",
  alternates: { canonical: "/best-time-to-visit" },
}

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
    <>
      <JsonLd data={faqLd} />
      <PageHero title="Best Time to Visit" text="A month-by-month guide to our main destinations." image="/photos/impalas.webp" tabs={PLAN_TABS} active="/best-time-to-visit" />
      <div className="container-site py-14">
        <p className="article mx-auto mb-10 max-w-3xl text-center">
          Every month has something to offer, and the quieter months usually have the best prices.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-6 text-sm">
          {[3, 2, 1].map((l) => (
            <span key={l} className={`px-3 py-1 rounded-full ${LEVEL[l].className}`}>{LEVEL[l].label}</span>
          ))}
        </div>

        <div className="overflow-x-auto border border-gray-200 rounded-[3px] mb-14">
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

        <div className="grid gap-[30px] md:grid-cols-2">
          {DESTINATIONS.map((d) => (
            <section key={d.name} className="flex flex-col overflow-hidden rounded-[3px] bg-slate-50 sm:flex-row">
              <img src={d.image} alt="" loading="lazy" className="h-52 w-full object-cover sm:h-auto sm:w-48 sm:shrink-0" />
              <div className="p-7">
                <h2 className="mb-3 text-xl text-gray-900">{d.name}</h2>
                <p className="mb-4 leading-relaxed text-gray-600">{d.note}</p>
                <a href={`/packages?q=${encodeURIComponent(d.q)}`} className="link-arrow">See these trips <span aria-hidden="true" className="text-orange-600">⟶</span></a>
              </div>
            </section>
          ))}
        </div>
      </div>
      <PhotoBanner title="Know when you want to go?" image="/photos/hero-cruiser.webp" />
    </>
  )
}
