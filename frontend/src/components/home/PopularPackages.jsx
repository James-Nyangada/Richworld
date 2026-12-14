import PackageCard from "@/components/packages/PackageCard"
import SectionHeading from "@/components/ui/SectionHeading"

/** Photo band with the heading; the first row of cards starts inside it. */
export default function PopularPackages({ packages }) {
  return (
    <section className="relative" aria-labelledby="popular">
      <div className="absolute inset-x-0 top-0 h-[470px] overflow-hidden bg-gray-900">
        <img src="/photos/kilimanjaro.webp" alt="" loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="container-site relative pt-12">
        <SectionHeading as="h1" id="popular" light title="Popular Kenya & Tanzania Trips" className="mb-10" />
        {packages.length > 0 ? (
          <div className="grid gap-[30px] md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => <PackageCard key={pkg._id} pkg={pkg} />)}
          </div>
        ) : (
          <p className="bg-white p-10 text-center text-gray-600 shadow">Our trips are being updated. Please check back shortly or ask us on WhatsApp.</p>
        )}
        <div className="mt-14 text-center">
          <a href="/packages" className="btn-accent">View all trips</a>
          <p className="mt-6 text-gray-600">
            Prices for <a href="/residents" className="font-semibold text-gray-900 underline underline-offset-4 hover:text-orange-600">Kenya residents (KES)</a>
            {" "}or <a href="/packages?market=international" className="font-semibold text-gray-900 underline underline-offset-4 hover:text-orange-600">international visitors (USD)</a>
          </p>
          <span aria-hidden="true" className="mx-auto mt-6 block h-0.5 w-24 bg-orange-500" />
        </div>
      </div>
    </section>
  )
}
