import { getPackages } from "@/lib/api"
import { toClientPackage } from "@/lib/packages"
import { PLAN_TABS } from "@/lib/nav"
import PageHero from "@/components/layout/PageHero"
import BookingWizard from "@/components/booking/BookingWizard"
import NextSteps from "@/components/booking/NextSteps"

export const revalidate = 300

export const metadata = {
  title: "Plan my safari – get a price estimate",
  description:
    "Choose your trip and travel month, tell us who is travelling and your budget, and see a price estimate straight away. A Richworld travel consultant replies within 24 hours.",
  alternates: { canonical: "/booking" },
}

const one = (v) => (Array.isArray(v) ? v[0] : v) || ""

export default async function BookingPage({ searchParams }) {
  const sp = await searchParams
  const packages = (await getPackages()).map(toClientPackage)
  const market = one(sp.market)

  return (
    <>
      <PageHero title="Plan My Safari" text="Five quick steps. See a price estimate before you share your details." image="/photos/camp-drive.webp" tabs={PLAN_TABS} active="/booking" />
      <div className="container-site max-w-[1180px] py-16">
        <div className="grid lg:grid-cols-3 gap-x-14 gap-y-10">
          <div className="lg:col-span-2">
            <BookingWizard
              packages={packages}
              initialPackage={one(sp.package).slice(0, 120)}
              initialResidency={market === "resident" ? "resident" : market === "international" ? "non-resident" : ""}
            />
          </div>
          <aside className="lg:col-span-1 space-y-6">
            <NextSteps compact />
            <p className="text-sm text-gray-500">
              Your details are only used to prepare your quote. See our <a href="/privacy" className="underline">privacy policy</a>.
            </p>
          </aside>
        </div>
      </div>
    </>
  )
}
