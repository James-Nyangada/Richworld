import { notFound } from "next/navigation"
import { Check, ChevronDown, Clock, MapPin, X } from "lucide-react"
import { getPackage, getPackages, getTestimonials, reviewsFor } from "@/lib/api"
import {
  allImages,
  categoryLabel,
  cleanItem,
  cleanList,
  displayName,
  durationLabel,
  formatMoney,
  getDays,
  hotels,
  itinerary,
  locationLine,
  overviewText,
  packageUrl,
  relatedPackages,
  slugOf,
} from "@/lib/packages"
import { fromPrice, priceTable } from "@/lib/pricing"
import { faqsFor } from "@/lib/faqs"
import { SITE, absoluteUrl, whatsappLink } from "@/lib/site"
import PageHero from "@/components/layout/PageHero"
import PackageTabs from "@/components/packages/PackageTabs"
import ExpandableText from "@/components/packages/ExpandableText"
import RatingBar from "@/components/reviews/RatingBar"
import ReviewsCarousel from "@/components/reviews/ReviewsCarousel"
import SectionHeading from "@/components/ui/SectionHeading"
import { coverPhoto, isPoster, sized } from "@/lib/photos"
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
  const title = `${displayName(pkg)} – ${durationLabel(pkg)}${kes ? ` from ${formatMoney(kes, "KES")}` : ""}`
  const description = overviewText(pkg).slice(0, 155)
  return {
    title,
    description,
    alternates: { canonical: packageUrl(pkg) },
    openGraph: { title, description, url: packageUrl(pkg), images: [coverPhoto(pkg)], type: "website" },
  }
}

function PriceTable({ pkg, currency, title, note }) {
  const table = priceTable(pkg, currency)
  if (!table) return null
  return (
    <div className="mb-6">
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 mb-3">{note}</p>
      <div className="overflow-x-auto border border-gray-100 rounded-[3px]">
        {table.kind === "rates" ? (
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-gray-500">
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
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-gray-500">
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

  const name = displayName(pkg)
  const gallery = [coverPhoto(pkg), ...images.filter((src) => src !== coverPhoto(pkg) && !src.includes("placeholder"))].map((src) => ({
    src: sized(src, 1200),
    thumb: sized(src, 240),
    poster: isPoster(src),
  }))
  // Facts we can stand behind for every trip, plus the first inclusions of this one
  const highlights = [
    ...included.slice(0, 6),
    "Can be tailored: dates, days and accommodation",
    "Resident rates in KES, international rates in USD",
    `Secure your place with a ${SITE.depositPercent}% deposit`,
  ]
  const heading = "mb-6 text-2xl text-gray-900"

  const overview = (
    <>
      <ExpandableText text={overviewText(pkg)} />
      <section className="relative mt-10 overflow-hidden bg-slate-50 p-7 sm:p-12">
        <h2 className={heading}>Highlights</h2>
        <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
          {highlights.map((item, i) => <li key={i} className="flex gap-3 text-gray-600"><Check size={18} className="mt-1 shrink-0 text-[#a39a4d]" aria-hidden="true" />{item}</li>)}
        </ul>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-20 h-44 w-44 rounded-full border-2 border-dashed border-gray-300" />
      </section>
      <div className="mt-10"><ImageGallery images={gallery} name={name} /></div>
      {pkg.specialNotes?.trim() && (
        <section className="mt-10">
          <h2 className={heading}>Good to know</h2>
          <p className="whitespace-pre-line leading-relaxed text-gray-600">{pkg.specialNotes.trim()}</p>
        </section>
      )}
    </>
  )

  const itineraryPanel = (
    <section>
      <h2 className={heading}>Day-by-day plan</h2>
      {plan.length > 0 && (
        <ol className="relative ml-4 border-l-2 border-dashed border-orange-300">
          {plan.map((d, i) => (
            <li key={i} className="relative pb-9 pl-10 last:pb-0">
              <span className="absolute -left-[19px] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-orange-600 text-sm font-bold text-white">{i + 1}</span>
              <h3 className="pt-1 text-lg font-semibold text-gray-900">{cleanItem(d.day) || `Day ${i + 1}`}</h3>
              {d.plan && <p className="mt-2 whitespace-pre-line leading-relaxed text-gray-600">{d.plan}</p>}
            </li>
          ))}
        </ol>
      )}
      {(plan.length === 0 || (days && plan.length < days)) && (
        <p className={`bg-orange-50 p-6 text-gray-700 ${plan.length ? "mt-9" : ""}`}>
          {days ? `This ${days}-day trip` : "This trip"} is planned around your dates. Ask for the full day-by-day plan and we will send it with your quote, or{" "}
          <a href={whatsappLink(`Hi, please send me the day-by-day plan for the ${name}.`)} target="_blank" rel="noopener noreferrer" data-placement="package_itinerary" className="font-semibold text-green-700 underline">ask on WhatsApp</a>.
        </p>
      )}
    </section>
  )

  const includedPanel = (included.length > 0 || excluded.length > 0 || stays.length > 0) && (
    <>
      <div className="grid gap-10 md:grid-cols-2">
        {included.length > 0 && (
          <section>
            <h2 className={heading}>Included</h2>
            <ul className="space-y-3">{included.map((item, i) => <li key={i} className="flex gap-3 text-gray-600"><Check className="mt-0.5 shrink-0 text-green-600" size={18} aria-hidden="true" />{item}</li>)}</ul>
          </section>
        )}
        {excluded.length > 0 && (
          <section>
            <h2 className={heading}>Not included</h2>
            <ul className="space-y-3">{excluded.map((item, i) => <li key={i} className="flex gap-3 text-gray-600"><X className="mt-0.5 shrink-0 text-red-500" size={18} aria-hidden="true" />{item}</li>)}</ul>
          </section>
        )}
      </div>
      {stays.length > 0 && (
        <section className="mt-10">
          <h2 className={heading}>Where you&apos;ll stay</h2>
          <ul className="divide-y divide-gray-200 border-y border-gray-200">
            {stays.map((h, i) => (
              <li key={i} className="flex justify-between gap-4 py-4">
                <span className="font-medium text-gray-900">{h.name.trim()}</span>
                {Number(h.price) > 0 && <span className="whitespace-nowrap text-gray-600">{formatMoney(h.price, "KES")} per night</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )

  const pricesPanel = (
    <section>
      <h2 className={heading}>Prices by season and group size</h2>
      <PriceTable pkg={pkg} currency="KES" title="Kenya residents (KES per person)" note="Resident rates. Pay by M-Pesa or card." />
      <PriceTable pkg={pkg} currency="USD" title="International visitors (USD per person)" note="Non-resident rates. Pay by card or Pesapal." />
      <p className="text-sm text-gray-500">
        Guide prices for standard accommodation, sharing a room. Your exact price depends on dates, availability and the lodges you choose, and is confirmed in your quote.
      </p>
    </section>
  )

  const faqPanel = (
    <section>
      <h2 className={heading}>Frequently asked questions</h2>
      <div className="divide-y divide-gray-200 border-y border-gray-200">
        {faq.map((f, i) => (
          <details key={i} className="group" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-gray-900 hover:text-orange-600">
              {f.question}
              <ChevronDown size={18} className="shrink-0 text-orange-600 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="pb-6 leading-relaxed text-gray-600">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )

  const tabs = [
    { id: "overview", label: "Overview", content: overview },
    { id: "itinerary", label: "Itinerary", content: itineraryPanel },
    includedPanel && { id: "included", label: "What's included", content: includedPanel },
    { id: "prices", label: "Prices & seasons", content: pricesPanel },
    { id: "faq", label: "FAQs", content: faqPanel },
  ].filter(Boolean)

  return (
    <div className="pb-24 lg:pb-0">
      <JsonLd data={tripLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd} />
      <TrackOnMount
        event="package_view"
        params={{ package_slug: slug, package_name: pkg.name, value: kes || undefined, currency: kes ? "KES" : undefined }}
      />

      <PageHero title={name} text={locationLine(pkg).toLowerCase() === name.toLowerCase() ? undefined : locationLine(pkg)} image={sized(coverPhoto(pkg), 1600)} crumbs={[{ label: "Tours & safaris", href: "/packages" }]} />

      <div className="container-site grid gap-x-8 gap-y-10 py-10 lg:grid-cols-[minmax(0,1fr)_400px]">
        <aside className="lg:order-2">
          <div className="bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.25)] lg:sticky lg:top-24">
            <dl className="flex justify-between gap-4 border-b border-gray-200 pb-5 text-sm text-gray-600">
              <div className="flex gap-2"><MapPin size={18} className="shrink-0 text-gray-900" aria-hidden="true" /><div><dt className="sr-only">Destination</dt><dd>{locationLine(pkg)}</dd></div></div>
              <div className="flex shrink-0 gap-2"><Clock size={18} className="shrink-0 text-gray-900" aria-hidden="true" /><div><dt className="sr-only">Duration</dt><dd className="font-semibold text-gray-900">{durationLabel(pkg)}</dd></div></div>
            </dl>
            <div className="py-5">
              <p className="text-sm text-gray-500">Kenya residents from</p>
              <p className="text-3xl font-bold text-orange-600">{kes ? formatMoney(kes, "KES") : "On request"}{kes && <span className="text-sm font-normal text-gray-500"> / person</span>}</p>
              {usd && <p className="mt-1 text-sm text-gray-600">International visitors from <strong className="text-gray-900">{formatMoney(usd, "USD")}</strong> / person</p>}
              {avgRating && <p className="mt-2 text-sm"><a href="#reviews" className="text-gray-700 underline underline-offset-2 hover:text-orange-600">{avgRating.toFixed(1)} ★ from {reviews.length} review{reviews.length > 1 ? "s" : ""} of this trip</a></p>}
            </div>
            <PackageActions pkg={pkg} slug={slug} />
            <div className="mt-5 flex items-center justify-between gap-3 text-sm">
              <a href="/trip-finder" className="border border-gray-900 px-5 py-3 font-semibold text-gray-900 hover:bg-gray-900 hover:text-white">Help me choose</a>
              <a href={`tel:${SITE.phone}`} data-placement="package_sidebar" className="font-semibold text-gray-900 underline underline-offset-4 hover:text-orange-600">{SITE.phoneDisplay}</a>
            </div>
            <p className="mt-5 text-center text-sm">
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(name)}`} data-placement="package_sidebar" className="font-medium text-gray-700 underline underline-offset-4 hover:text-orange-600">Or email {SITE.email}</a>
            </p>
          </div>
        </aside>
        <div className="min-w-0"><PackageTabs tabs={tabs} /></div>
      </div>

      {(reviews.length > 0 || testimonials.length > 0) && (
        <section id="reviews" className="bg-slate-50 py-14">
          <div className="container-site max-w-[1180px]">
            <SectionHeading title={reviews.length ? "Reviews of This Trip" : "What Our Guests Say"} className="mb-10" />
            <RatingBar reviews={reviews.length ? reviews : testimonials} />
            <ReviewsCarousel reviews={reviews.length ? reviews : testimonials} />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="container-site py-16">
          <SectionHeading title="You May Also Like" className="mb-12" />
          <div className="grid gap-[30px] md:grid-cols-2 lg:grid-cols-3">{related.map((p) => <PackageCard key={p._id} pkg={p} />)}</div>
        </section>
      )}

      <MobileActionBar pkg={pkg} slug={slug} />
    </div>
  )
}
