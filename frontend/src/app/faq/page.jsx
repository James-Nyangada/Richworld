import { PLAN_TABS } from "@/lib/nav"
import { SITE, whatsappLink } from "@/lib/site"
import PageHero, { PhotoBanner } from "@/components/layout/PageHero"
import JsonLd from "@/components/seo/JsonLd"

export const metadata = {
  title: "Frequently asked questions",
  description: "How quotes, deposits, resident rates, payments and custom trips work at Richworld Safaris.",
  alternates: { canonical: "/faq" },
}

const FAQS = [
  ["What kinds of trips do you offer?", "Wildlife safaris in Kenya and Tanzania, beach holidays on the Kenya coast, and holidays abroad such as Dubai, Malaysia, Egypt and Israel. We also arrange car hire and group transport."],
  ["Do you have prices for Kenya residents?", "Yes. Kenya residents pay resident rates in KES and can pay by M-Pesa. International visitors are quoted in USD."],
  ["Can you customise a trip?", "Yes. Every trip can be tailored: the dates, the number of days, the activities and the level of accommodation. Use the quote form or message us with your idea."],
  ["How do I book?", `Send a quote request or message us on WhatsApp. ${SITE.replyPromise} Once you are happy with the itinerary and price, you secure the trip with a deposit.`],
  ["How much is the deposit?", `A ${SITE.depositPercent}% deposit secures your trip. The balance is due ${SITE.balanceDueDays} days before you travel. Nothing is charged when you ask for a quote.`],
  ["How can I pay?", "By card (Visa or Mastercard), Pesapal or M-Pesa."],
  ["What is included in the price?", "Each trip page lists what is included and what is not. Your quote confirms the final list for your dates and lodges."],
  ["Are the prices on the website final?", "They are guide prices per person, sharing a room. The exact price depends on your dates, availability and the lodges you choose, and is confirmed in your quote."],
  ["When is the best time to go on safari?", "The dry months, June to October and January to February, usually give the best wildlife viewing. The Great Migration is usually in the Masai Mara from July to October. April and May are wetter, with the lowest prices. See our month-by-month calendar on the Best time to visit page."],
  ["Are animal sightings guaranteed?", "No one can promise that: the animals are wild. Our guides know the parks well and give you the best chance of good sightings."],
  ["Can we bring children?", "Yes. Tell us their ages in the quote form. Children's rates are confirmed in your quote."],
  ["Do you take large groups?", "Yes. Our fleet goes from saloon cars and safari Land Cruisers to minivans, Rosa buses and big buses, and the price per person is usually lower for groups."],
  ["What should I pack?", "Light clothes in neutral colours, a warm layer for early game drives, comfortable shoes, a hat, sunscreen, insect repellent, binoculars and a camera."],
  ["Can you cater for dietary needs?", "Yes. Tell us about allergies, dietary needs or celebrations when you ask for your quote and we will pass them to the lodges."],
]

export default function FaqPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  }
  return (
    <>
      <JsonLd data={ld} />
      <PageHero title="FAQs" text="Quick answers about booking, prices and travelling with us." image="/photos/impalas.webp" tabs={PLAN_TABS} active="/faq" />
      <section className="mx-auto max-w-[864px] px-4 py-14">
        <ol className="space-y-8">
          {FAQS.map(([q, a], i) => (
            <li key={q}>
              <h2 className="mb-3 text-lg font-semibold text-gray-900">{i + 1}. {q}</h2>
              <p className="article">{a}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 bg-orange-50 p-9 text-center">
          <p className="mb-5 text-xl text-gray-900">Still have a question?</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={whatsappLink("Hi Richworld Safaris, I have a question.")} target="_blank" rel="noopener noreferrer" data-placement="faq" className="btn-whatsapp">Ask on WhatsApp</a>
            <a href="/contact" className="btn-outline">Contact us</a>
          </div>
        </div>
      </section>
      <PhotoBanner title="Ready when you are" />
    </>
  )
}
