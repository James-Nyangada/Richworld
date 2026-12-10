import Hero from "@/components/home/Hero"
import TrustBar from "@/components/home/TrustBar"
import VisitorPaths from "@/components/home/VisitorPaths"
import BestSelling from "@/components/home/BestSelling"
import BestDeals from "@/components/home/BestDeals"
import WhyBookWithUs from "@/components/home/WhyBookWithUs"
import Testimonials from "@/components/home/Testimonials"
import HowWeCanHelp from "@/components/home/HowWeCanHelp"
import JsonLd from "@/components/seo/JsonLd"
import { getPackages, getTestimonials } from "@/lib/api"
import { findPackage, packageUrl } from "@/lib/packages"
import { SITE, absoluteUrl } from "@/lib/site"

export const revalidate = 300

export const metadata = {
  alternates: { canonical: "/" },
}

// Homepage deal cards. `slug` is the package each card should open; `keywords` are
// used if that slug no longer exists. Without any match the card opens the quote
// form with `fallbackTrip` filled in (e.g. Cruises, until a cruise package is added).
const DEALS = [
  { id: 1, title: "Watamu deals", description: "Discover Watamu: your ultimate beach getaway awaits.", image: "/image-12.jpg", slug: "watamu-malindi", keywords: ["watamu"] },
  { id: 2, title: "Tanzania Moshi deals", description: "Safaris, Kilimanjaro views and more in northern Tanzania.", image: "/tanzania-serengeti-safari-landscape.png", badge: "BEST SAFARIS", slug: "tanzania-moshi-and-arusha", keywords: ["moshi", "tanzania"] },
  { id: 3, title: "Masai Mara deals", description: "Masai Mara: where wildlife dreams come true.", image: "/maasai-mara-wildlife-safari-scene.png", slug: "masai-mara-safari", keywords: ["masai mara", "mara"] },
  { id: 4, title: "Dubai deals", description: "Explore Dubai's wonders with unbeatable deals.", image: "/dubai-skyline.png", slug: "dubai-deals", keywords: ["dubai"] },
  { id: 5, title: "Cruises", description: "Unwind, explore and sail to new horizons.", image: "/luxury-cruise-ship-near-sydney-harbor-bridge.png", slug: "cruises", keywords: ["cruise"], fallbackTrip: "cruise-holiday" },
]

// Trips shown under "Best Selling": packages marked as featured in the admin, then the newest
function bestSellers(all, count = 6) {
  const featured = all.filter((p) => p.featured)
  const rest = all.filter((p) => !p.featured)
  return [...featured, ...rest].slice(0, count)
}

export default async function HomePage() {
  const [packages, testimonials] = await Promise.all([getPackages(), getTestimonials()])

  const deals = DEALS.map((deal) => {
    const pkg = findPackage(packages, deal)
    if (pkg) return { ...deal, href: packageUrl(pkg), cta: "View trip" }
    const trip = deal.fallbackTrip || deal.keywords[0]
    return { ...deal, href: `/booking?package=${encodeURIComponent(trip)}`, cta: "Get a quote" }
  })

  const ratings = testimonials.map((t) => Number(t.rating)).filter((r) => r > 0)
  const averageRating = ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : null

  const businessLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    logo: absoluteUrl("/richworld-4.png"),
    image: absoluteUrl("/hero-safari.jpg"),
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressCountry: SITE.address.country,
    },
    areaServed: ["Kenya", "Tanzania"],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    currenciesAccepted: "KES, USD",
    paymentAccepted: "Credit card, M-Pesa, Pesapal",
    sameAs: Object.values(SITE.social),
  }

  return (
    <div>
      <JsonLd data={businessLd} />
      <Hero />
      <TrustBar reviewCount={testimonials.length} averageRating={averageRating} />
      <BestSelling packages={bestSellers(packages)} />
      <VisitorPaths />
      <BestDeals deals={deals} />
      <WhyBookWithUs />
      <Testimonials testimonials={testimonials} />
      <HowWeCanHelp />
    </div>
  )
}
