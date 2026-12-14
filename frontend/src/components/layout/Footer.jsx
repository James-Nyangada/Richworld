import { ArrowRight, ShieldCheck, Star } from "lucide-react"
import { SITE, whatsappLink } from "@/lib/site"
import { FOOTER_COLUMNS } from "@/lib/nav"
import WhatsAppIcon from "@/components/packages/WhatsAppIcon"
import { NAMED_SOCIALS, SOCIALS } from "./SocialIcons"

const FACES = ["lioness", "elephant", "giraffe", "cheetah", "buffalo", "impalas"]
const PAYMENTS = [
  ["VISA", "italic text-blue-900"],
  ["Mastercard", "text-orange-700"],
  ["pesapal", "text-sky-700"],
  ["M-PESA", "text-green-700"],
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gray-800 text-white">
      <img src="/photos/africa.svg" alt="" loading="lazy" className="pointer-events-none absolute left-1/2 top-24 hidden h-[calc(100%-9rem)] -translate-x-[58%] opacity-60 md:block" />

      <div className="container-site relative pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-7 text-sm font-bold uppercase text-orange-400">{col.title}</h2>
              <ul className="space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="transition-colors hover:text-orange-400">{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="mb-7 text-sm font-bold uppercase text-orange-400">Contact</h2>
            <ul className="space-y-3.5 text-[15px]">
              <li><a href={`tel:${SITE.phone}`} data-placement="footer" className="hover:text-orange-400">{SITE.phoneDisplay}</a></li>
              <li><a href={`mailto:${SITE.email}`} data-placement="footer" className="break-words hover:text-orange-400">{SITE.email}</a></li>
              {NAMED_SOCIALS.map(({ icon: Icon, href, label, handle }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${handle}`} className="flex items-center gap-2 hover:text-orange-400"><Icon size={16} /> {handle}</a>
                </li>
              ))}
              <li>{SITE.address.street}, {SITE.address.locality}, {SITE.address.countryName}</li>
              <li>{SITE.openingHours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div>
            <img src="/photos/logo.png" alt="Richworld Safaris" loading="lazy" className="mb-6 h-24 w-auto brightness-0 invert" />
            <p className="max-w-xl leading-relaxed">
              Richworld Safaris is a full travel agency and tour operator. We plan Kenya and Tanzania safaris, beach holidays and holidays abroad, with
              resident prices in KES and international prices in USD.
            </p>
          </div>

          <div>
            <p className="mb-4 text-2xl font-bold text-orange-400">Talk to a travel consultant</p>
            <p className="mb-7">{SITE.replyPromise}</p>
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex pl-3" aria-hidden="true">
                {FACES.map((f) => (
                  <img key={f} src={`/photos/${f}.webp`} alt="" loading="lazy" className="-ml-3 h-14 w-14 rounded-full border-2 border-gray-800 object-cover grayscale" />
                ))}
              </div>
              <a href={whatsappLink("Hello! I'm interested in your safari packages. Can you help me plan my adventure?")} target="_blank" rel="noopener noreferrer" data-placement="footer" className="btn-accent">
                <WhatsAppIcon className="h-4 w-4" /> Chat now
              </a>
            </div>
            <a href="/about" className="btn-accent mt-5">Meet Richworld <ArrowRight size={16} /></a>

            <div className="mt-10 flex flex-wrap gap-4">
              <div className="flex items-center gap-3 bg-white px-5 py-4 text-gray-900">
                <ShieldCheck size={34} className="text-blue-600" aria-hidden="true" />
                <p className="font-bold leading-tight">KATO<span className="block text-[11px] font-semibold tracking-wider text-gray-600">BONDED MEMBER</span></p>
              </div>
              <div className="flex items-center gap-3 bg-white px-5 py-4 text-gray-900">
                <span className="rounded-full bg-[#00AA6C] p-1.5"><Star size={20} className="fill-current text-white" aria-hidden="true" /></span>
                <p className="font-bold leading-tight">Tripadvisor<span className="block text-[11px] font-semibold tracking-wider text-gray-600">TRAVELLERS&apos; CHOICE</span></p>
              </div>
            </div>
          </div>
        </div>

        <ul className="mt-12 flex flex-wrap gap-2" aria-label="Payment methods">
          {PAYMENTS.map(([name, cls]) => (
            <li key={name} className={`rounded-[3px] bg-white px-3 py-1.5 text-xs font-extrabold ${cls}`}>{name}</li>
          ))}
        </ul>

        <div className="flex flex-col items-center justify-between gap-5 pb-24 pt-8 text-sm md:pb-8 lg:flex-row">
          <p suppressHydrationWarning>© {new Date().getFullYear()} <a href="/" className="text-orange-400">Richworld Safaris</a>. All rights reserved.</p>
          <ul className="flex gap-2.5">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-white transition-colors hover:bg-orange-500">
                  <Icon size={16} />
                </a>
              </li>
            ))}
          </ul>
          <p className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            <a href="/privacy" className="hover:text-orange-400">Privacy policy</a>
            <span>Designed by <a href="https://estetica-agency.com" className="hover:text-orange-400">Estetica Agency</a></span>
          </p>
        </div>
      </div>
    </footer>
  )
}
