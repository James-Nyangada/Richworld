import { getPackages } from "@/lib/api"
import { isEastAfrica } from "@/lib/packages"
import { SITE, whatsappLink } from "@/lib/site"
import { Banknote, MessageCircle, Smartphone } from "lucide-react"
import PageHero from "@/components/layout/PageHero"
import SectionHeading from "@/components/ui/SectionHeading"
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

  const promises = [
    { icon: Banknote, title: "Resident rates", text: "Park fees and hotel rates for Kenya residents and citizens, not tourist prices." },
    { icon: Smartphone, title: "Pay by M-Pesa", text: `Secure your trip with a ${SITE.depositPercent}% deposit by M-Pesa or card. Balance ${SITE.balanceDueDays} days before travel.` },
    { icon: MessageCircle, title: "Fast replies", text: SITE.replyPromise },
  ]
  const groups = [
    { title: "Getaways in Kenya & Tanzania", list: local },
    { title: "Holidays Abroad", list: abroad },
  ].filter((g) => g.list.length > 0)

  return (
    <>
      <PageHero title="Kenya Resident Offers" text="Safaris, beach breaks and holidays abroad, priced per person in Kenya shillings." image="/photos/pool.webp" crumbs={[{ label: "Tours & safaris", href: "/packages" }]}>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/booking?market=resident" className="btn-primary">{SITE.cta}</a>
          <a href={whatsappLink("Hi, I'm a Kenya resident. Please send me your current holiday offers.")} target="_blank" rel="noopener noreferrer" data-placement="residents_header" className="btn-whatsapp">Ask for offers on WhatsApp</a>
        </div>
      </PageHero>

      <div className="container-site py-14">
        <div className="grid gap-[30px] md:grid-cols-3">
          {promises.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-5 rounded-[3px] bg-slate-50 p-7">
              <Icon size={34} strokeWidth={1.5} className="shrink-0 text-orange-600" aria-hidden="true" />
              <div><h2 className="mb-1 font-semibold text-gray-900">{title}</h2><p className="text-[15px] leading-relaxed text-gray-600">{text}</p></div>
            </div>
          ))}
        </div>
        {groups.map((g) => (
          <section key={g.title} className="pt-16">
            <SectionHeading title={g.title} className="mb-12" />
            <div className="grid gap-[30px] md:grid-cols-2 lg:grid-cols-3">{g.list.map((pkg) => <PackageCard key={pkg._id} pkg={pkg} currency="KES" variant="list" />)}</div>
          </section>
        ))}
        {packages.length === 0 && <p className="pt-14 text-center text-gray-600">Offers are being updated. Please check back shortly or message us on WhatsApp.</p>}
      </div>
    </>
  )
}
