// Destinations shown on /destinations and in the month-by-month calendar.

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
// 3 = best, 2 = good, 1 = possible (rain, heat or fewer animals, often lower prices)
export const DESTINATIONS = [
  {
    name: "Masai Mara",
    q: "mara",
    image: "/photos/lioness-cruiser.webp",
    months: [2, 2, 1, 1, 1, 2, 3, 3, 3, 3, 1, 2],
    note: "The Great Migration is usually in the Mara from July to October. January–February is dry with good game viewing. April–May brings the long rains and the lowest prices.",
  },
  {
    name: "Amboseli",
    q: "amboseli",
    image: "/photos/amboseli.webp",
    months: [3, 3, 2, 1, 1, 3, 3, 3, 3, 3, 1, 2],
    note: "Dry seasons (June–October and January–February) give the clearest views of Kilimanjaro and elephants gathering at the swamps.",
  },
  {
    name: "Naivasha & Nakuru",
    q: "naivasha",
    image: "/photos/naivasha.webp",
    months: [2, 2, 2, 1, 1, 2, 2, 2, 2, 2, 2, 2],
    note: "Good all year and close to Nairobi, so ideal for short breaks. Expect some rain in April and May.",
  },
  {
    name: "Kenya coast (Watamu, Malindi, Diani)",
    q: "watamu",
    image: "/photos/watamu.webp",
    months: [3, 3, 2, 1, 1, 1, 2, 2, 2, 3, 2, 3],
    note: "Hot, sunny and calm from December to March, and again in October. May and June are the wettest months on the coast.",
  },
  {
    name: "Northern Tanzania (Moshi, Arusha, Serengeti)",
    q: "tanzania",
    image: "/photos/tanzania.webp",
    months: [3, 3, 2, 1, 1, 3, 3, 3, 3, 3, 2, 2],
    note: "June–October is dry with the migration in the northern Serengeti. January–February is calving season in the south. April–May is the long rains.",
  },
  {
    name: "Dubai",
    q: "dubai",
    image: "/photos/dubai.webp",
    months: [3, 3, 3, 2, 1, 1, 1, 1, 1, 2, 3, 3],
    note: "November to March is warm and pleasant. June to September is very hot, with lower hotel prices.",
  },
]
