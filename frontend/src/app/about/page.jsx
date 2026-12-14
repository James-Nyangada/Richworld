import { ArrowRight, BadgeDollarSign, CalendarCheck, Map, MessagesSquare, ShieldCheck, SlidersHorizontal, Star } from "lucide-react"
import { getPackages, getTestimonials } from "@/lib/api"
import { ratingSummary } from "@/lib/reviews"
import { ABOUT_TABS } from "@/lib/nav"
import { QUICK_DESTINATIONS } from "@/lib/filters"
import { SITE } from "@/lib/site"
import PageHero, { PhotoBanner } from "@/components/layout/PageHero"
import SectionHeading from "@/components/ui/SectionHeading"
import RatingBar from "@/components/reviews/RatingBar"
import ReviewsCarousel from "@/components/reviews/ReviewsCarousel"

export const revalidate = 300

export const metadata = {
  title: "About us – our story",
  description: "Richworld Safaris is a full travel agency and tour operator in Kenya: safaris, beach holidays, holidays abroad, car hire and transport.",
  alternates: { canonical: "/about" },
}

const WHY = [
  { icon: ShieldCheck, title: "KATO bonded", text: "A bonded member of the Kenya Association of Tour Operators." },
  { icon: BadgeDollarSign, title: "Fair prices for everyone", text: "Resident rates in KES and clear international prices in USD, shown on every trip." },
  { icon: SlidersHorizontal, title: "Trips made around you", text: "Change the dates, the number of days, the activities and the level of accommodation." },
  { icon: CalendarCheck, title: "Easy to secure", text: `A ${SITE.depositPercent}% deposit holds your place. The balance is due ${SITE.balanceDueDays} days before you travel.` },
]

const VEHICLES = [
  { src: "/photos/fleet.webp", alt: "Richworld Safaris 4x4 Land Cruiser from behind", label: "Safari Land Cruiser" },
  { src: "/photos/minivan.webp", alt: "Richworld Safaris tour minivan", label: "Safari minivan" },
]

export default async function AboutPage() {
  const [packages, reviews] = await Promise.all([getPackages(), getTestimonials()])
  const { count, average } = ratingSummary(reviews)
  const stats = [
    packages.length > 0 && { icon: Map, value: packages.length, label: "Trips to choose from" },
    count > 0 && { icon: MessagesSquare, value: count, label: "Guest reviews" },
    average && { icon: Star, value: `${average.toFixed(1)} / 5`, label: "Average rating" },
    { icon: CalendarCheck, value: QUICK_DESTINATIONS.length, label: "Main destinations" },
  ].filter(Boolean)

  return (
    <>
      <PageHero title="About Us – Our Story" image="/photos/camp-drive.webp" tabs={ABOUT_TABS} active="/about" />

      <section className="mx-auto max-w-[832px] px-4 pb-16 pt-10">
        <img src="/photos/picnic.webp" alt="Guests enjoying a bush picnic next to a Richworld Safaris Land Cruiser" className="mb-9 h-64 w-full object-cover sm:h-[400px]" />
        <div className="article space-y-5">
          <p>
            Richworld Safaris is a full travel agency, consultancy and training company, offering reliable, competitive professional holiday services
            for inbound and outbound holiday makers.
          </p>
          <p>
            Our purpose is to create unforgettable safari experiences that connect travellers with the raw beauty of Africa&apos;s wilderness. We
            believe in sustainable tourism that benefits local communities while preserving the natural heritage for future generations.
          </p>
          <p>
            We offer safari packages with game drives, cultural tours, mountain climbing and beach holidays, and we arrange accommodation, flights and
            custom itineraries. From luxury lodges to budget camping safaris, we cater to all preferences and budgets.
          </p>
          <p>
            We strive to be the leading safari company in East Africa, known for our service, our guides and our commitment to conservation across the
            region.
          </p>
        </div>
        <div className="mt-9 text-center"><a href="/contact" className="btn-outline">Contact us <span aria-hidden="true" className="text-orange-500">⟶</span></a></div>
      </section>

      <section aria-label="Richworld in numbers" className="container-site">
        <dl className="grid grid-cols-2 gap-y-8 border-y border-gray-200 py-9 lg:grid-cols-4 lg:divide-x lg:divide-gray-200">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center justify-center gap-4">
              <Icon size={44} strokeWidth={1.25} className="shrink-0 text-orange-600" aria-hidden="true" />
              <div className="flex flex-col-reverse">
                <dt className="text-[11px] font-semibold uppercase text-gray-900">{label}</dt>
                <dd className="text-2xl font-bold text-gray-900">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <section id="why" className="container-site py-20">
        <SectionHeading title="Why Travel With Us" className="mb-12" />
        <div className="grid gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-[3px] bg-slate-50 p-8">
              <Icon size={36} strokeWidth={1.5} className="mb-5 text-orange-600" aria-hidden="true" />
              <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
              <p className="leading-relaxed text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="mx-auto max-w-[960px] px-6 pb-20">
          <SectionHeading eyebrow="Real traveller reviews" title="What Our Guests Say" className="mb-12" />
          <RatingBar reviews={reviews} />
          <ReviewsCarousel reviews={reviews} />
          <div className="mt-8 text-center"><a href="/testimonials" className="btn-accent">Read all reviews <ArrowRight size={16} /></a></div>
        </section>
      )}

      <section id="vehicles" className="mx-auto max-w-[832px] px-4 pb-20">
        <SectionHeading title="Our Safari Vehicles" className="mb-12" />
        <div className="grid gap-3 sm:grid-cols-2">
          {VEHICLES.map((v) => (
            <figure key={v.label}>
              <img src={v.src} alt={v.alt} loading="lazy" className="h-80 w-full object-cover" />
              <figcaption className="pt-3 text-center text-lg text-gray-900">{v.label}</figcaption>
            </figure>
          ))}
        </div>
        <p className="article mt-8 border-t border-gray-900 pt-8">
          We specialise in car hire and transport in Kenya and beyond. Our fleet covers saloon cars, mini SUVs, 4x4 SUVs, minivans, converted tourist
          Land Cruisers, Rosa buses and big buses, so couples, families and large groups all travel comfortably.
        </p>
        <img src="/photos/cruiser.webp" alt="Richworld Safaris Land Cruiser with its roof up under an acacia" loading="lazy" className="mt-8 h-72 w-full object-cover object-[center_65%]" />
        <div className="mt-9 text-center"><a href="/booking" className="btn-accent">Get a free personalised quote</a></div>
      </section>

      <PhotoBanner title="Richworld Safaris – Magic Redefined" cta="Start exploring" href="/packages" />
    </>
  )
}
