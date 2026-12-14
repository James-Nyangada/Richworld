import { getPackages } from "@/lib/api"
import { matchesQuery } from "@/lib/packages"
import { DESTINATIONS, MONTHS } from "@/lib/destinations"
import PageHero, { PhotoBanner } from "@/components/layout/PageHero"

export const revalidate = 300

export const metadata = {
  title: "Safari & holiday destinations",
  description: "Where we travel: Masai Mara, Amboseli, Naivasha, the Kenya coast, northern Tanzania and Dubai, with the best months for each.",
  alternates: { canonical: "/destinations" },
}

export default async function DestinationsPage() {
  const packages = await getPackages()
  return (
    <>
      <PageHero title="Destinations" image="/photos/hero-amboseli.webp" position="70% center" />
      <p className="mx-auto max-w-[1250px] text-balance px-5 py-10 text-center text-xl leading-relaxed text-gray-600">
        Golden plains, elephants below Kilimanjaro, flamingo lakes and warm Indian Ocean beaches. Each place has its own season, wildlife and
        character. Choose where to start and see the trips that go there.
      </p>
      <section className="container-site grid gap-[30px] pb-20 md:grid-cols-2 lg:grid-cols-3" aria-label="Destinations">
        {DESTINATIONS.map((d) => {
          const count = packages.filter((p) => matchesQuery(p, d.q)).length
          const best = MONTHS.filter((_, i) => d.months[i] === Math.max(...d.months))
          return (
            <a key={d.name} href={`/packages?q=${encodeURIComponent(d.q)}`} className="group relative flex h-[480px] flex-col justify-end overflow-hidden rounded-[3px] bg-gray-900 p-[30px] text-white">
              <img src={d.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />
              <div className="relative">
                <p className="mb-2 text-sm text-white/85">{count ? `${count} trip${count > 1 ? "s" : ""}` : "Custom trips"} · Best: {best.length > 8 ? "all year" : best.join(", ")}</p>
                <h2 className="mb-3 text-2xl transition-colors group-hover:text-orange-400">{d.name}</h2>
                <p className="line-clamp-4 text-[15px] leading-relaxed text-white/90">{d.note}</p>
              </div>
            </a>
          )
        })}
      </section>
      <PhotoBanner title="Not sure where to go?" cta="Take the trip finder quiz" href="/trip-finder" />
    </>
  )
}
