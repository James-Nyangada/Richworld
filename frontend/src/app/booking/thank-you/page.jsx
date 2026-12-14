import { CheckCircle2 } from "lucide-react"
import { SITE, whatsappLink } from "@/lib/site"
import PageHero from "@/components/layout/PageHero"
import NextSteps from "@/components/booking/NextSteps"
import WhatsAppIcon from "@/components/packages/WhatsAppIcon"

export const metadata = {
  title: "Thank you – your quote request is in",
  robots: { index: false, follow: false },
}

const one = (v) => (Array.isArray(v) ? v[0] : v) || ""

export default async function ThankYouPage({ searchParams }) {
  const sp = await searchParams
  const ref = one(sp.ref).replace(/[^A-Z0-9-]/gi, "").slice(0, 30)
  const trip = one(sp.trip).slice(0, 120) || "my trip"
  const message = `Hi Richworld Safaris, I've just sent a quote request${ref ? ` (ref ${ref})` : ""} for ${trip}.`

  return (
    <>
      <PageHero title="Thank You" image="/photos/hero-cruiser.webp" crumbs={[{ label: "Plan my safari", href: "/booking" }]} />
      <div className="mx-auto max-w-[832px] px-4 py-16">
        <div className="bg-white shadow-[0_2px_14px_rgba(0,0,0,0.14)] p-8 md:p-10 text-center mb-8">
          <CheckCircle2 className="mx-auto text-green-600 mb-4" size={56} />
          <h2 className="text-3xl text-gray-900 mb-3">Your quote request is in</h2>
          <p className="text-gray-700 text-lg">
            We&apos;re preparing a quote for <strong>{trip}</strong>. {SITE.replyPromise}
          </p>
          {ref && (
            <p className="mt-4 text-gray-600">
              Your reference: <span className="font-mono font-semibold text-gray-900">{ref}</span>
            </p>
          )}
          <p className="text-sm text-gray-500 mt-2">A copy of your request has been sent to your email.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              data-placement="thank_you"
              className="btn-whatsapp"
            >
              <WhatsAppIcon />
              Chat with us on WhatsApp
            </a>
            <a href="/packages" className="btn-outline">
              Browse more trips
            </a>
          </div>
        </div>
        <NextSteps />
        <p className="text-center text-sm text-gray-500 mt-6">
          Need us sooner? Call <a href={`tel:${SITE.phone}`} className="underline">{SITE.phoneDisplay}</a> or email{" "}
          <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a>.
        </p>
      </div>
    </>
  )
}
