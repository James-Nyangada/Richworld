// Filters shared by the packages page, the homepage quick search and the trip finder.

export const DAY_FILTERS = [
  { value: "1-3", label: "1–3 days", test: (d) => d >= 1 && d <= 3 },
  { value: "4-7", label: "4–7 days", test: (d) => d >= 4 && d <= 7 },
  { value: "8+", label: "8 days or more", test: (d) => d >= 8 },
]

// Budget bands use the per-person "from" price in KES
export const BUDGET_FILTERS = [
  { value: "under-30k", label: "Under KES 30,000 (≈ USD 230)", test: (kes) => kes < 30000 },
  { value: "30k-100k", label: "KES 30,000 – 100,000", test: (kes) => kes >= 30000 && kes <= 100000 },
  { value: "over-100k", label: "Over KES 100,000 (≈ USD 775)", test: (kes) => kes > 100000 },
]

// Destinations offered in the homepage quick search (value is the search keyword)
export const QUICK_DESTINATIONS = [
  { value: "mara", label: "Masai Mara" },
  { value: "amboseli", label: "Amboseli" },
  { value: "naivasha", label: "Naivasha" },
  { value: "watamu", label: "Watamu & Malindi" },
  { value: "diani", label: "Diani & South Coast" },
  { value: "tanzania", label: "Tanzania (Moshi & Arusha)" },
  { value: "dubai", label: "Dubai" },
  { value: "malaysia", label: "Malaysia" },
]
