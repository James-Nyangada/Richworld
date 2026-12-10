import { notFound } from "next/navigation"
import { Check, Clock, MapPin, Star, X } from "lucide-react"
import { getPackage, getPackages, getTestimonials, reviewsFor } from "@/lib/api"
import {
  allImages,
  categoryLabel,
  cleanItem,
  cleanList,
  durationLabel,
  formatMoney,
  getDays,
  hotels,
  itinerary,
  overviewText,
  packageUrl,
  relatedPackages,
  slugOf,
} from "@/lib/packages"
import { fromPrice, priceTable } from "@/lib/pricing"
import { faqsFor } from "@/lib/faqs"
import { SITE, absoluteUrl, whatsappLink } from "@/lib/site"
import ImageGallery from "@/components/packages/ImageGallery"
import PackageCard from "@/components/packages/PackageCard"
import { MobileActionBar, PackageActions } from "@/components/packages/PackageActions"
import JsonLd from "@/components/seo/JsonLd"
import TrackOnMount from "@/components/analytics/TrackOnMount"

export const revalidate = 300

export async function generateStaticParams() {
  const list = await getPackages()
  return list.map((p) => ({ packageSlug: slugOf(p) }))
}

export async function generateMetadata({ params }) {
  const { packageSlug } = await params
  const pkg = await getPackage(packageSlug)
  if (!pkg) return { title: "Package not found", robots: { index: false } }
  const kes = fromPrice(pkg, "KES")
  const title = `${pkg.name} – ${durationLabel(pkg)}${kes ? ` from ${formatMoney(kes, "KES")}` : ""}`
  const description = overviewText(pkg).slice(0, 155)
  return {
    title,
    description,
    alternates: { canonical: packageUrl(pkg) },
    openGraph: { title, description, url: packageUrl(pkg), images: allImages(pkg).slice(0, 1), type: "website" },
  }
}

function PriceTable({ pkg, currency, title, note }) {
  const table = priceTable(pkg, currency)
  if (!table) return null
  return (
    <div className="mb-6">
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 mb-3">{note}</p>
      <div className="overflow-x-auto border border-gray-100 rounded-lg">
        {table.kind === "rates" ? (
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th scope="col" className="px-4 py-3">Season</th>
                <th scope="col" className="px-4 py-3">Group size</th>
                <th scope="col" className="px-4 py-3">Level</th>
                <th scope="col" className="px-4 py-3 text-right">Per person</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {table.rows.map((r, i) => (
                <tr key={i}>
                  <td className="px-4 py-3">{r.season}</td>
                  <td className="px-4 py-3">{r.group}</td>
                  <td className="px-4 py-3">{r.tier}</td>
                  <td className="px-4 py-3 text-right font-semibold">{formatMoney(r.price, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th scope="col" className="px-4 py-3">Group size</th>
                {table.seasons.map((s) => (
                  <th scope="col" key={s.key} className="px-4 py-3 text-right">
                    {s.label}
                    <span className="block normal-case tracking-normal font-normal text-gray-400">{s.monthsLabel}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {table.rows.map((r) => (
                <tr key={r.group}>
                  <td className="px-4 py-3 whitespace-nowrap">{r.group}</td>
                  {r.prices.map((p, i) => (
                    <td key={i} className="px-4 py-3 text-right font-semibold whitespace-nowrap">{formatMoney(p, currency)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default async function PackageDetailPage({ params }) {
  const { packageSlug } = await params
  const [pkg, all, testimonials] = await Promise.all([getPackage(packageSlug), getPackages(), getTestimonials()])
  if (!pkg) notFound()

  const slug = slugOf(pkg)
  const images = allImages(pkg)
  const plan = itinerary(pkg)
  const included = cleanList(pkg.inclusions)
  const excluded = cleanList(pkg.exclusions)
  const stays = hotels(pkg)
  const reviews = reviewsFor(pkg, testimonials)
  const faq = faqsFor(pkg)
  const related = relatedPackages(pkg, all, 3)
  const kes = fromPrice(pkg, "KES")
  const usd = fromPrice(pkg, "USD")
  const days = getDays(pkg)
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + (Number(r.rating) || 0), 0) / reviews.length : null
  const url = absoluteUrl(packageUrl(pkg))

  const tripLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.name,
    description: overviewText(pkg),
    url,
    image: images,
    touristType: categoryLabel(pkg.category),
    ...(plan.length > 0 && {
      itinerary: {
        "@type": "ItemList",
        numberOfItems: plan.length,
        itemListElement: plan.map((d, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "TouristDestination", name: cleanItem(d.day) || `Day ${i + 1}`, description: d.plan },
        })),
      },
    }),
    offers: [
      kes && {
        "@type": "Offer",
        name: "Kenya resident price per person",
        price: kes,
        priceCurrency: "KES",
        availability: "https://schema.org/InStock",
        url,
      },
      usd && {
        "@type": "Offer",
        name: "International visitor price per person",
        price: usd,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url,
      },
    ].filter(Boolean),
    provider: { "@type": "TravelAgency", name: SITE.name, url: SITE.url, telephone: SITE.phone },
  }

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Packages", item: absoluteUrl("/packages") },
      { "@type": "ListItem", position: 3, name: pkg.name, item: url },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-28 lg:pt-32 pb-24 lg:pb-12">
      <JsonLd data={tripLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd} />
      <TrackOnMount
        event="package_view"
        params={{ package_slug: slug, package_name: pkg.name, value: kes || undefined, currency: kes ? "KES" : undefined }}
      />

      <div className="max-w-7xl mx-auto px-4">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-4">
          <a href="/" className="hover:text-blue-700">Home</a> / <a href="/packages" className="hover:text-blue-700">Packages</a> /{" "}
          <span className="text-gray-700">{pkg.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 min-w-0">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{pkg.name}</h1>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-gray-600 mb-6">
              <span className="flex items-center gap-1"><MapPin size={16} />{pkg.location}</span>
              <span className="flex items-center gap-1"><Clock size={16} />{durationLabel(pkg)}</span>
              <span className="bg-[#a39a4d] text-white text-xs font-bold px-2.5 py-1 rounded-sm uppercase">{categoryLabel(pkg.category)}</span>
              {avgRating && (
                <a href="#reviews" className="flex items-center gap-1 text-gray-700">
                  <Star size={16} className="text-yellow-500 fill-current" />
                  {avgRating.toFixed(1)} ({reviews.length} review{reviews.length > 1 ? "s" : ""})
                </a>
              )}
            </div>

            <ImageGallery images={images} name={pkg.name} />

            <section className="bg-white p-6 rounded-2xl shadow-sm mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-700 leading-relaxed">{overviewText(pkg)}</p>
              <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm">
                <div><dt className="text-gray-500">Length</dt><dd className="font-semibold">{durationLabel(pkg)}</dd></div>
                <div><dt className="text-gray-500">Destination</dt><dd className="font-semibold">{pkg.location}</dd></div>
                <div><dt className="text-gray-500">Residents from</dt><dd className="font-semibold">{kes ? formatMoney(kes, "KES") : "On request"}</dd></div>
                <div><dt className="text-gray-500">International from</dt><dd className="font-semibold">{usd ? formatMoney(usd, "USD") : "On request"}</dd></div>
              </dl>
            </section>

            {/* Day-by-day plan */}
            <section className="bg-white p-6 rounded-2xl shadow-sm mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Day-by-day plan</h2>
              {plan.length > 0 ? (
                <ol className="space-y-3">
                  {plan.map((d, i) => (
                    <li key={i}>
                      <details className="group border border-gray-100 rounded-lg" open={i === 0}>
                        <summary className="flex items-center gap-3 p-4 cursor-pointer list-none hover:bg-gray-50">
                          <span className="flex-shrink-0 w-10 h-10 bg-blue-100 text-blue-700 font-semibold rounded-full flex items-center justify-center">{i + 1}</span>
                          <span className="font-medium text-gray-900">{cleanItem(d.day) || `Day ${i + 1}`}</span>
                          <span className="ml-auto text-gray-400 group-open:rotate-180 transition-transform">▾</span>
                        </summary>
                        {d.plan && <p className="px-4 pb-4 pl-[4.25rem] text-gray-700 leading-relaxed whitespace-pre-line">{d.plan}</p>}
                      </details>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-gray-700">
                  {days ? `This ${days}-day trip` : "This trip"} is planned around your dates. Ask for the full day-by-day plan and we will send it with your quote,
                  or{" "}
                  <a href={whatsappLink(`Hi, please send me the day-by-day plan for the ${pkg.name}.`)} target="_blank" rel="noopener noreferrer" data-placement="package_itinerary" className="text-green-700 font-semibold underline">
                    ask on WhatsApp
                  </a>
                  .
                </p>
              )}
            </section>

            {/* Prices */}
            <section className="bg-white p-6 rounded-2xl shadow-sm mb-8" id="prices">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Prices by season and group size</h2>
              <PriceTable pkg={pkg} currency="KES" title="Kenya residents (KES per person)" note="Resident rates. Pay by M-Pesa or card." />
              <PriceTable pkg={pkg} currency="USD" title="International visitors (USD per person)" note="Non-resident rates. Pay by card or Pesapal." />
              <p className="text-sm text-gray-500">
                Guide prices for standard accommodation, sharing a room. Your exact price depends on dates, availability and the lodges you choose, and is confirmed in your quote.
              </p>
            </section>

            {/* Included / not included */}
            {(included.length > 0 || excluded.length > 0) && (
              <section className="bg-white p-6 rounded-2xl shadow-sm mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">What&apos;s included</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {included.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Included</h3>
                      <ul className="space-y-2">
                        {included.map((item, i) => (
                          <li key={i} className="flex gap-2 text-gray-700"><Check className="text-green-600 shrink-0 mt-0.5" size={18} />{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {excluded.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Not included</h3>
                      <ul className="space-y-2">
                        {excluded.map((item, i) => (
                          <li key={i} className="flex gap-2 text-gray-700"><X className="text-red-500 shrink-0 mt-0.5" size={18} />{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            {stays.length > 0 && (
              <section className="bg-white p-6 rounded-2xl shadow-sm mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Where you&apos;ll stay</h2>
                <ul className="divide-y divide-gray-100">
                  {stays.map((h, i) => (
                    <li key={i} className="flex justify-between py-3 gap-4">
                      <span className="font-medium text-gray-900">{h.name.trim()}</span>
                      {Number(h.price) > 0 && <span className="text-gray-600 whitespace-nowrap">{formatMoney(h.price, "KES")} per night</span>}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {pkg.specialNotes && pkg.specialNotes.trim() && (
              <section className="bg-white p-6 rounded-2xl shadow-sm mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Good to know</h2>
                <p className="text-gray-700 whitespace-pre-line">{pkg.specialNotes.trim()}</p>
              </section>
            )}

            {reviews.length > 0 && (
              <section className="bg-white p-6 rounded-2xl shadow-sm mb-8" id="reviews">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Reviews</h2>
                <div className="space-y-6">
                  {reviews.slice(0, 5).map((r) => (
                    <article key={r._id} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                      <div className="flex gap-1 mb-2" aria-label={`${r.rating} out of 5 stars`}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} className={i < r.rating ? "text-yellow-500 fill-current" : "text-gray-200"} />
                        ))}
                      </div>
                      <h3 className="font-semibold text-gray-900">{r.title}</h3>
                      <p className="text-gray-700 mt-1">{r.comment}</p>
                      <p className="text-sm text-gray-500 mt-2">{r.name}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <section className="bg-white p-6 rounded-2xl shadow-sm mb-8" id="faq">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
              <div className="space-y-3">
                {faq.map((f, i) => (
                  <details key={i} className="group border border-gray-100 rounded-lg">
                    <summary className="flex items-center justify-between gap-3 p-4 cursor-pointer list-none font-medium text-gray-900 hover:bg-gray-50">
                      {f.question}
                      <span className="text-gray-400 group-open:rotate-180 transition-transform">▾</span>
                    </summary>
                    <p className="px-4 pb-4 text-gray-700">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-[120px] bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="mb-5">
                <span className="text-gray-500 text-sm">Kenya residents from</span>
                <div className="text-3xl font-bold text-gray-900">
                  {kes ? formatMoney(kes, "KES") : "On request"} <span className="text-base font-normal text-gray-500">/ person</span>
                </div>
                {usd && (
                  <p className="text-gray-600 mt-1">
                    International visitors from <strong>{formatMoney(usd, "USD")}</strong> / person
                  </p>
                )}
                <p className="text-sm text-gray-500 mt-1">{durationLabel(pkg)}</p>
              </div>
              <PackageActions pkg={pkg} slug={slug} />
              <ul className="mt-5 space-y-2 text-sm text-gray-600">
                <li className="flex gap-2"><Check className="text-green-600 shrink-0" size={18} />Reply within 24 hours</li>
                <li className="flex gap-2"><Check className="text-green-600 shrink-0" size={18} />{SITE.depositPercent}% deposit secures your trip</li>
                <li className="flex gap-2"><Check className="text-green-600 shrink-0" size={18} />Pay by card, Pesapal or M-Pesa</li>
              </ul>
              <div className="mt-5 pt-5 border-t border-gray-100 text-sm">
                <p className="font-semibold mb-1">Prefer to call?</p>
                <a href={`tel:${SITE.phone}`} data-placement="package_sidebar" className="text-blue-700 font-medium">{SITE.phoneDisplay}</a>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">You may also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <PackageCard key={p._id} pkg={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <MobileActionBar pkg={pkg} slug={slug} />
    </div>
  )
}
