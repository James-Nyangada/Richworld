import { getPackages } from "@/lib/api"
import { toClientPackage } from "@/lib/packages"
import TripFinder from "@/components/trip-finder/TripFinder"

export const revalidate = 300

export const metadata = {
  title: "Trip finder – which safari or holiday suits you?",
  description: "Answer four quick questions and see the Richworld Safaris trips that match your style, time and budget.",
  alternates: { canonical: "/trip-finder" },
}

export default async function TripFinderPage() {
  const packages = (await getPackages()).map(toClientPackage)
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Find your trip</h1>
        <p className="text-lg text-gray-600 mb-10">Four quick questions. We&apos;ll show the trips that fit you best.</p>
        <TripFinder packages={packages} />
      </div>
    </div>
  )
}
