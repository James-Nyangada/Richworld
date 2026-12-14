import RatingBar from "@/components/reviews/RatingBar"
import ReviewsCarousel from "@/components/reviews/ReviewsCarousel"

export default function ReviewsSection({ reviews }) {
  // No reviews yet: hide the whole section instead of showing an empty one
  if (!reviews.length) return null
  return (
    <section className="container-site mt-16" aria-labelledby="reviews-title">
      <div className="relative overflow-hidden bg-gray-900 px-5 pb-16 pt-9 sm:px-10 lg:px-[90px] lg:pb-28">
        <img src="/photos/impalas.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative">
          <h2 id="reviews-title" className="font-reey text-4xl leading-tight text-white md:text-5xl">Our Safari Reviews</h2>
          <span aria-hidden="true" className="mb-9 mt-11 block h-px w-36 bg-white/70" />
          <RatingBar reviews={reviews} />
          <ReviewsCarousel reviews={reviews} />
        </div>
      </div>
    </section>
  )
}
