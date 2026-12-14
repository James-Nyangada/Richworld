import { reviewDate } from "@/lib/reviews"
import { plainText } from "@/lib/sanitize"
import { sized } from "@/lib/photos"
import { SEARCH_TAGS } from "@/lib/nav"
import SectionHeading from "@/components/ui/SectionHeading"

// Shown until there are enough blog articles
const GUIDES = [
  { tag: "Planning guide", title: "Best time to visit Kenya, Tanzania and the coast", text: "Month by month: when the Great Migration is in the Mara, when Kilimanjaro is clearest from Amboseli, when the coast is calm, and when prices are lowest.", href: "/best-time-to-visit", image: "/photos/sunrise.webp" },
  { tag: "Trip finder", title: "Which safari or holiday suits you?", text: "Answer four quick questions and see the trips that match your style, time and budget.", href: "/trip-finder", image: "/photos/cheetah-cruiser.webp" },
  { tag: "Kenya residents", title: "Holiday offers in KES, paid by M-Pesa", text: "Resident rates for safaris, beach breaks and holidays abroad.", href: "/residents", image: "/photos/watamu.webp" },
  { tag: "Good to know", title: "Booking, deposits and prices: your questions answered", text: "How quotes, deposits and payments work.", href: "/faq", image: "/photos/camp.webp" },
]

const Meta = ({ item }) => (
  <p className="text-xs font-medium uppercase text-gray-500">
    <span className="text-orange-600">{item.tag}</span>
    {item.date && <span> · {item.date}</span>}
  </p>
)

export default function TravelGuides({ posts = [] }) {
  const articles = posts.map((p) => ({
    tag: p.category || "Blog",
    date: reviewDate(p.date || p.createdAt),
    title: p.title,
    text: p.subtitle || plainText(p.content, 190),
    href: `/blog/${p.slug}`,
    image: p.featuredImage || "/photos/elephants.webp",
  }))
  const [first, ...rest] = [...articles, ...GUIDES].slice(0, 4)

  return (
    <section className="container-site pb-20 pt-16">
      <SectionHeading eyebrow="Travel insights & ideas" title="Latest Travel Guides" className="mb-12" />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-0">
        <a href={first.href} className="group grid gap-7 sm:grid-cols-[263px_1fr] lg:border-r lg:border-dashed lg:border-gray-300 lg:pr-14">
          <div className="h-72 overflow-hidden rounded-[3px] sm:h-[377px]">
            <img src={sized(first.image, 700)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div>
            <Meta item={first} />
            <h3 className="mt-3 text-xl leading-snug text-gray-900 group-hover:text-orange-600">{first.title}</h3>
            <span aria-hidden="true" className="my-6 block h-px w-10 bg-gray-300" />
            <p className="leading-relaxed text-gray-600">{first.text}</p>
            <span className="link-arrow mt-5">Read more <span aria-hidden="true" className="text-orange-600">⟶</span></span>
          </div>
        </a>
        <ul className="divide-y divide-dashed divide-gray-300 lg:pl-14">
          {rest.map((item) => (
            <li key={item.href} className="py-5 first:pt-0">
              <a href={item.href} className="group flex items-center gap-5 sm:gap-7">
                <div className="h-[100px] w-32 shrink-0 overflow-hidden rounded-[3px] sm:w-[170px]">
                  <img src={sized(item.image, 400)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div>
                  <Meta item={item} />
                  <h3 className="mt-2 text-lg leading-snug text-gray-900 group-hover:text-orange-600 sm:text-xl">{item.title}</h3>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16">
        <h2 className="mb-4 text-2xl text-gray-900">Popular searches</h2>
        <ul className="flex flex-wrap gap-1.5">
          {SEARCH_TAGS.map(([label, href]) => (
            <li key={label}><a href={href} className="block rounded-[3px] bg-slate-50 px-4 py-2 text-sm text-gray-600 transition-colors hover:bg-orange-600 hover:text-white">{label}</a></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
