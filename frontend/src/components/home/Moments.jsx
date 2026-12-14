import { Images } from "lucide-react"
import { SITE } from "@/lib/site"
import { sized } from "@/lib/photos"
import { SOCIALS } from "@/components/layout/SocialIcons"
import SectionHeading from "@/components/ui/SectionHeading"

/** Profile cover with the newest gallery photos, laid out like a social feed. */
export default function Moments({ photos }) {
  // One photo per caption first, so the three cards do not look the same
  const seen = new Set()
  const unique = photos.filter((p) => !seen.has(p.caption) && seen.add(p.caption))
  const shown = [...unique, ...photos.filter((p) => !unique.includes(p))].slice(0, 3)
  const facebook = SOCIALS.find((s) => s.label === "Facebook")
  const instagram = SOCIALS.find((s) => s.label === "Instagram")

  return (
    <section className="container-site pt-16">
      <span aria-hidden="true" className="mx-auto mb-10 block h-px w-80 max-w-full bg-orange-400" />
      <SectionHeading title="Explore Our Safari Moments & Stories" className="mb-12" />

      <div className="mx-auto max-w-[1220px]">
        <div className="rounded-md border border-gray-100 shadow-sm">
          <img src="/photos/camp-drive.webp" alt="Richworld Safaris Land Cruiser arriving at camp" loading="lazy" className="h-52 w-full rounded-t-md object-cover object-[center_45%] md:h-[305px]" />
          <div className="relative px-5 pb-8 pt-16 sm:pl-[132px] sm:pt-5">
            <span className="absolute -top-8 left-4 flex h-24 w-24 items-center justify-center rounded-full bg-white p-3 shadow-md">
              <img src="/photos/logo.png" alt="" loading="lazy" className="h-auto w-full" />
            </span>
            <div className="absolute -top-5 right-4 flex gap-3">
              {[facebook, instagram].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white px-4 py-2.5 text-xs font-medium text-gray-900 shadow-md hover:text-orange-600">
                  <Icon size={14} /> {label}
                </a>
              ))}
            </div>
            <h3 className="text-xl font-semibold text-gray-900">{SITE.name}</h3>
            <p className="mt-1 max-w-4xl text-gray-600">{SITE.description} Follow along for new trips, offers and stories from the bush.</p>
          </div>
        </div>

        {shown.length > 0 && (
          <div className="mt-5 grid gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <a key={p._id || p.imageUrl} href="/gallery" className="group rounded-md bg-white p-5 shadow-[0_0_16px_rgba(0,0,0,0.08)]">
                <div className="aspect-square overflow-hidden">
                  <img src={sized(p.imageUrl, 700)} alt={p.caption || "Safari photo"} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 p-1.5"><img src="/photos/logo.png" alt="" loading="lazy" /></span>
                  <p className="flex-1 text-sm font-semibold text-gray-900">{SITE.name}<span className="block text-xs font-normal text-gray-500">Our gallery</span></p>
                  <Images size={17} className="text-orange-600" aria-hidden="true" />
                </div>
                <p className="mt-4 text-[15px] text-gray-600">{p.caption}</p>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
