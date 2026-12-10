import { SITE } from "./site"
import { durationLabel, faqs as packageFaqs } from "./packages"

/** FAQs for a package: the admin's own FAQs first, then general answers that apply to every trip. */
export function faqsFor(pkg) {
  const own = packageFaqs(pkg)
  const general = [
    {
      question: `How long is the ${pkg.name}?`,
      answer: `${durationLabel(pkg)}. We can add nights or combine it with another destination. Tell us what you would like in the quote form or on WhatsApp.`,
    },
    {
      question: "Do you have prices for Kenya residents?",
      answer:
        "Yes. Kenya residents pay resident rates in KES and can pay by M-Pesa. International visitors are quoted in USD and can pay by card (Visa, Mastercard) or Pesapal.",
    },
    {
      question: "How do I book and pay?",
      answer: `Send a quote request or message us on WhatsApp. ${SITE.replyPromise} Once you are happy with the itinerary, you secure the trip with a ${SITE.depositPercent}% deposit and pay the balance ${SITE.balanceDueDays} days before travel.`,
    },
    {
      question: "Can I change this itinerary?",
      answer: "Yes. Every trip can be tailored: dates, accommodation level, number of days and activities.",
    },
  ]
  const asked = new Set(own.map((f) => f.question.trim().toLowerCase()))
  return [...own, ...general.filter((f) => !asked.has(f.question.toLowerCase()))].slice(0, 8)
}
