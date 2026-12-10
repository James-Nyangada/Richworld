import { CheckCircle2 } from "lucide-react"
import { SITE, whatsappLink } from "@/lib/site"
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
    <div className="min-h-screen bg-gray-50 pt-32 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-10 text-center mb-8">
          <CheckCircle2 className="mx-auto text-green-600 mb-4" size={56} />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Thank you, your quote request is in</h1>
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
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-lg"
            >
              <WhatsAppIcon />
              Chat with us on WhatsApp
            </a>
            <a href="/packages" className="flex items-center justify-center border border-gray-300 text-gray-800 font-semibold px-8 py-4 rounded-lg hover:bg-gray-50">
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
    </div>
  )
}
