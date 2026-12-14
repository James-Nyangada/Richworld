// Header, footer and section-tab links. Edit the menus here.

export const MAIN_NAV = [
  {
    label: "About us",
    href: "/about",
    children: [
      { label: "Our story", href: "/about" },
      { label: "Why travel with us", href: "/about#why" },
      { label: "Our vehicles", href: "/about#vehicles" },
      { label: "Traveller reviews", href: "/testimonials" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    label: "Tours & safaris",
    href: "/packages",
    children: [
      { label: "All trips", href: "/packages" },
      { label: "Kenya resident offers (KES)", href: "/residents" },
      { label: "International visitors (USD)", href: "/packages?market=international" },
      { label: "Find my trip quiz", href: "/trip-finder" },
    ],
  },
  {
    label: "Destinations",
    href: "/destinations",
    children: [
      { label: "All destinations", href: "/destinations" },
      { label: "Best time to visit", href: "/best-time-to-visit" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
]

export const ABOUT_TABS = [
  { label: "Our story", href: "/about" },
  { label: "Traveller reviews", href: "/testimonials" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact us", href: "/contact" },
]

export const PLAN_TABS = [
  { label: "Plan my safari", href: "/booking" },
  { label: "Trip finder", href: "/trip-finder" },
  { label: "Best time to visit", href: "/best-time-to-visit" },
  { label: "FAQs", href: "/faq" },
]

export const FOOTER_COLUMNS = [
  {
    title: "Top destinations",
    links: [
      { label: "Masai Mara", href: "/packages?q=mara" },
      { label: "Amboseli", href: "/packages?q=amboseli" },
      { label: "Naivasha", href: "/packages?q=naivasha" },
      { label: "Watamu & Malindi", href: "/packages?q=watamu" },
      { label: "Diani & South Coast", href: "/packages?q=diani" },
      { label: "Moshi & Arusha", href: "/packages?q=tanzania" },
      { label: "Dubai", href: "/packages?q=dubai" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Why travel with us", href: "/about#why" },
      { label: "Our vehicles", href: "/about#vehicles" },
      { label: "Traveller reviews", href: "/testimonials" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "FAQs", href: "/faq" },
      { label: "Plan my safari", href: "/booking" },
      { label: "Trip finder", href: "/trip-finder" },
      { label: "Destinations", href: "/destinations" },
      { label: "Best time to visit", href: "/best-time-to-visit" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Tours & safaris",
    links: [
      { label: "All trips", href: "/packages" },
      { label: "Kenya resident offers", href: "/residents" },
      { label: "International visitors", href: "/packages?market=international" },
      { label: "Short breaks (1–3 days)", href: "/packages?days=1-3" },
      { label: "Longer trips (4–7 days)", href: "/packages?days=4-7" },
    ],
  },
]

// "Popular searches" chips on the homepage
export const SEARCH_TAGS = [
  ["Masai Mara safari", "/packages?q=mara"],
  ["Amboseli elephants", "/packages?q=amboseli"],
  ["Lake Naivasha", "/packages?q=naivasha"],
  ["Watamu holiday", "/packages?q=watamu"],
  ["Diani beach", "/packages?q=diani"],
  ["Tanzania safari", "/packages?q=tanzania"],
  ["Dubai deals", "/packages?q=dubai"],
  ["Malaysia", "/packages?q=malaysia"],
  ["Egypt & Israel", "/packages?q=egypt"],
  ["Kenya resident rates", "/residents"],
  ["Safaris in USD", "/packages?market=international"],
  ["Weekend getaways", "/packages?days=1-3"],
  ["Trips under KES 30,000", "/packages?budget=under-30k"],
  ["Best time to visit Kenya", "/best-time-to-visit"],
  ["Great Migration months", "/best-time-to-visit"],
  ["Trip finder quiz", "/trip-finder"],
]
