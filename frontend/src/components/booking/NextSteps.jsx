import { SITE } from "@/lib/site"
import PaymentLogos from "@/components/PaymentLogos"

/** Reply promise and what happens after a quote request. Server-safe. */
export default function NextSteps({ compact = false }) {
  const steps = [
    { title: "We reply within 24 hours", text: `${SITE.replyPromise} Office hours: ${SITE.openingHours}.` },
    { title: "You get your exact price", text: "We check availability for your month and send a confirmed itinerary and price." },
    { title: `Secure it with a ${SITE.depositPercent}% deposit`, text: "Pay by card (Visa, Mastercard) or Pesapal. Kenya residents can pay by M-Pesa." },
    { title: "Balance before you travel", text: `The balance is due ${SITE.balanceDueDays} days before your trip. Nothing is charged when you ask for a quote.` },
  ]
  return (
    <div className={`rounded-[3px] border border-gray-200 bg-slate-50 ${compact ? "p-5" : "p-6"}`}>
      <h3 className="font-semibold text-gray-900 mb-4">What happens next</h3>
      <ol className="space-y-4">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-3">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-600 text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
            <div>
              <p className="font-medium text-gray-900">{s.title}</p>
              <p className="text-sm text-gray-600">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-3 mt-5 pt-4 border-t border-gray-200 text-sm text-gray-500">
        <span className="font-medium">We accept:</span>
        <PaymentLogos chipClassName="border border-gray-200" />
      </div>
    </div>
  )
}
