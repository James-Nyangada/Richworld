// Business details used across the site. Change them here, not in components.

export const SITE = {
  name: "Richworld Safaris",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.richworldsafaris.com").replace(/\/$/, ""),
  tagline: "Kenya & Tanzania safaris and beach holidays",
  description:
    "Kenya and Tanzania safaris, beach holidays and holidays abroad, with resident prices in KES and international prices in USD. KATO bonded tour operator based in Thika, Kenya.",
  phone: "+254706770371",
  phoneDisplay: "+254 706 770 371",
  // wa.me only accepts the number in international format with digits only (no "+", spaces or dashes)
  whatsappNumber: "254706770371",
  email: "info@richworldsafaris.com",
  address: {
    street: "P.O. Box 823",
    locality: "Thika",
    country: "KE",
    countryName: "Kenya",
  },
  openingHours: "Mon – Fri, 9:00 am – 5:00 pm (EAT)",
  // Year the company started trading. Set it to show "X years in business" in the trust strip.
  // Left empty until the client confirms it.
  foundedYear: null,
  // Promises shown on the booking page, thank-you page and FAQs
  replyPromise: "A Richworld travel consultant replies within 24 hours on WhatsApp and email.",
  depositPercent: 20,
  balanceDueDays: 30,
  // Account names shown next to the social icons. The links themselves are in `social` below.
  handles: {
    instagram: "@rich_worldsafaris",
    facebook: "Rich_africansafaris",
    tiktok: "@rich_worldsafaris",
  },
  social: {
    facebook: "https://www.facebook.com/share/1Cn8UzFmVR/?mibextid=wwXIfr",
    x: "https://x.com/rich_safaris",
    instagram: "https://www.instagram.com/rich_worldsafaris",
    tiktok: "https://www.tiktok.com/@rich_worldsafaris",
  },
  cta: "Plan my safari",
}

export function whatsappLink(message) {
  const text = message || "Hi Richworld Safaris, I'd like help planning a trip."
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export function packageWhatsappMessage(name) {
  return `Hi, I'm interested in the ${name}.`
}

export function absoluteUrl(path = "/") {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`
}

export function yearsInBusiness(now = new Date()) {
  if (!SITE.foundedYear) return null
  return now.getFullYear() - SITE.foundedYear
}
