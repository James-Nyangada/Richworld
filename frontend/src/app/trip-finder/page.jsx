import { getPackages } from "@/lib/api"
import { toClientPackage } from "@/lib/packages"
import { PLAN_TABS } from "@/lib/nav"
import PageHero from "@/components/layout/PageHero"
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
    <>
      <PageHero title="Find Your Trip" text="Four quick questions. We'll show the trips that fit you best." image="/photos/hero-amboseli.webp" position="70% center" tabs={PLAN_TABS} active="/trip-finder" />
      <div className="container-site py-16"><TripFinder packages={packages} /></div>
    </>
  )
}
