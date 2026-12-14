import { getPackages, getTestimonials } from "@/lib/api"
import { ABOUT_TABS } from "@/lib/nav"
import PageHero from "@/components/layout/PageHero"
import RatingBar from "@/components/reviews/RatingBar"
import ReviewForm from "@/components/reviews/ReviewForm"
import ReviewsGrid from "@/components/reviews/ReviewsGrid"
import SectionHeading from "@/components/ui/SectionHeading"

export const revalidate = 300

export const metadata = {
  title: "Traveller reviews",
  description: "Read what guests say about their Richworld Safaris trips, and share your own review.",
  alternates: { canonical: "/testimonials" },
}

export default async function TestimonialsPage() {
  const [reviews, packages] = await Promise.all([getTestimonials(), getPackages()])
  return (
    <>
      <PageHero title="Traveller Reviews" image="/photos/camp-drive.webp" tabs={ABOUT_TABS} active="/testimonials" />
      <section className="container-site py-12" aria-label="Reviews">
        <RatingBar reviews={reviews} href="#write" />
        {reviews.length > 0 && <ReviewsGrid reviews={reviews} />}
      </section>
      <section id="write" className="mx-auto max-w-[832px] px-4 pb-20 pt-8">
        <SectionHeading title="Share Your Story" className="mb-12" />
        <ReviewForm packageNames={packages.map((p) => p.name)} />
      </section>
    </>
  )
}
