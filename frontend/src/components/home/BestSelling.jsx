import { ArrowRight } from "lucide-react"
import PackageCard from "@/components/packages/PackageCard"

export default function BestSelling({ packages }) {
  if (!packages?.length) return null
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10 gap-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-reey text-red-600">Best Selling Trips</h2>
          <a href="/packages" className="hidden md:flex items-center text-gray-700 hover:text-blue-600 font-medium">
            View all tours
            <ArrowRight className="ml-2" size={20} />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg._id} pkg={pkg} badge={pkg.featured ? "Best seller" : undefined} />
          ))}
        </div>
        <div className="md:hidden text-center mt-8">
          <a href="/packages" className="inline-flex items-center text-gray-700 hover:text-blue-600 font-medium">
            View all tours
            <ArrowRight className="ml-2" size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
