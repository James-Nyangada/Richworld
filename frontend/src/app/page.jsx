import Hero from "@/components/home/Hero"
import Moments from "@/components/home/Moments"
import PopularPackages from "@/components/home/PopularPackages"
import ReviewsSection from "@/components/home/ReviewsSection"
import TravelGuides from "@/components/home/TravelGuides"
import TripSearch from "@/components/packages/TripSearch"
import JsonLd from "@/components/seo/JsonLd"
import { getBlogs, getGallery, getPackages, getTestimonials } from "@/lib/api"
import { isEastAfrica } from "@/lib/packages"
import { ratingSummary } from "@/lib/reviews"
import { SITE, absoluteUrl } from "@/lib/site"

export const revalidate = 300

export const metadata = {
  alternates: { canonical: "/" },
}

// Packages marked as featured in the admin come first, then Kenya & Tanzania trips, then the rest
function popular(all, count = 9) {
  const rank = (p) => (p.featured ? 0 : isEastAfrica(p) ? 1 : 2)
  return [...all].sort((a, b) => rank(a) - rank(b)).slice(0, count)
}

export default async function HomePage() {
  const [packages, reviews, photos, posts] = await Promise.all([getPackages(), getTestimonials(), getGallery(24), getBlogs()])
  const { average } = ratingSummary(reviews)

  const businessLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    logo: absoluteUrl("/richworld-4.png"),
    image: absoluteUrl("/photos/hero-amboseli.webp"),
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
    <>
      <JsonLd data={businessLd} />
      <Hero average={average} />
      <TripSearch />
      <p className="mx-auto max-w-[1270px] px-5 py-10 text-center text-xl leading-relaxed text-gray-600">
        At Richworld Safaris we plan Kenya and Tanzania safaris, beach holidays and holidays abroad for every traveller. From the Masai Mara and
        Amboseli to Watamu and Diani, you get resident prices in KES or international prices in USD, and a team that handles every detail.
      </p>
      <PopularPackages packages={popular(packages)} />
      <ReviewsSection reviews={reviews} />
      <Moments photos={photos} />
      <TravelGuides posts={posts} />
    </>
  )
}
