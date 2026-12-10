import { getPackages } from "@/lib/api"
import { isEastAfrica } from "@/lib/packages"
import { SITE, whatsappLink } from "@/lib/site"
import PackageCard from "@/components/packages/PackageCard"

export const revalidate = 300

export const metadata = {
  title: "Holiday offers for Kenya residents in KES",
  description:
    "Resident rates in KES for Masai Mara, Amboseli and Naivasha safaris, Watamu and Diani beach holidays, Tanzania trips and holidays abroad. Pay by M-Pesa.",
  alternates: { canonical: "/residents" },
}

export default async function ResidentsPage() {
  const packages = await getPackages()
  const local = packages.filter(isEastAfrica)
  const abroad = packages.filter((p) => !isEastAfrica(p))

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-500 text-white pt-36 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <p className="uppercase tracking-widest text-sm text-green-100 mb-2">Kenya residents</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Holiday offers in KES</h1>
          <p className="text-lg md:text-xl text-green-50 max-w-3xl">
            Resident rates for safaris, beach breaks and holidays abroad. Prices are per person in Kenya shillings, and you can pay your deposit by
            M-Pesa.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="/booking?market=resident" className="bg-white text-green-800 font-bold px-8 py-3.5 rounded-lg text-center">
              {SITE.cta}
            </a>
            <a
              href={whatsappLink("Hi, I'm a Kenya resident. Please send me your current holiday offers.")}
              target="_blank"
              rel="noopener noreferrer"
              data-placement="residents_header"
              className="border border-white/70 text-white font-semibold px-8 py-3.5 rounded-lg text-center hover:bg-white/10"
            >
              Ask for offers on WhatsApp
            </a>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {[
            ["Resident rates", "Park fees and hotel rates for Kenya residents and citizens, not tourist prices."],
            ["Pay by M-Pesa", `Secure your trip with a ${SITE.depositPercent}% deposit by M-Pesa or card. Balance ${SITE.balanceDueDays} days before travel.`],
            ["Fast replies", SITE.replyPromise],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl bg-green-50 p-5">
              <h2 className="font-semibold text-gray-900 mb-1">{title}</h2>
              <p className="text-sm text-gray-700">{text}</p>
            </div>
          ))}
        </div>

        {local.length > 0 && (
          <>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Local getaways in Kenya & Tanzania</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
              {local.map((pkg) => (
                <PackageCard key={pkg._id} pkg={pkg} currency="KES" />
              ))}
            </div>
          </>
        )}

        {abroad.length > 0 && (
          <>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Holidays abroad</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {abroad.map((pkg) => (
                <PackageCard key={pkg._id} pkg={pkg} currency="KES" />
              ))}
            </div>
          </>
        )}

        {packages.length === 0 && <p className="text-gray-600">Offers are being updated. Please check back shortly or message us on WhatsApp.</p>}
      </section>
    </div>
  )
}
