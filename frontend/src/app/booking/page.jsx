import { getPackages } from "@/lib/api"
import { toClientPackage } from "@/lib/packages"
import { SITE } from "@/lib/site"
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
    <div className="min-h-screen">
      <div className="relative h-72 bg-gradient-to-br from-orange-800 via-orange-600 to-orange-400 flex items-center justify-center overflow-hidden px-4">
        <div className="text-center pt-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-3">{SITE.cta}</h1>
          <p className="text-lg md:text-xl text-white/90">Five quick steps. See a price estimate before you share your details.</p>
        </div>
      </div>

      <div className="bg-white rounded-t-[3rem] -mt-12 relative z-10 px-4 md:px-6 py-14">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">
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
              🔒 Your details are only used to prepare your quote. See our <a href="/privacy" className="underline">privacy policy</a>.
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}
