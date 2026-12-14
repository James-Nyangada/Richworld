import { SITE } from "@/lib/site"

/** Section tabs that overlap the bottom of the banner. */
function SectionTabs({ tabs, active }) {
  return (
    <div className="container-site relative z-10 -mt-7">
      <div className="mx-auto flex max-w-[950px] items-stretch justify-between bg-white shadow-[0_3px_12px_rgba(0,0,0,0.28)]">
        <nav aria-label="Section" className="no-scrollbar flex overflow-x-auto px-2 sm:px-4">
          {tabs.map((t) => (
            <a
              key={t.href}
              href={t.href}
              aria-current={t.href === active ? "page" : undefined}
              className={`whitespace-nowrap border-b-2 px-3 py-4 text-sm sm:px-5 ${t.href === active ? "border-gray-900 font-semibold text-gray-900" : "border-transparent text-gray-600 hover:text-orange-600"}`}
            >
              {t.label}
            </a>
          ))}
        </nav>
        {active !== "/booking" && (
          <a href="/booking" className="m-1.5 hidden items-center bg-orange-600 px-6 text-sm font-semibold uppercase text-white hover:bg-orange-700 sm:flex">Enquire</a>
        )}
      </div>
    </div>
  )
}

/** Dark photo banner used at the top of every page except the homepage. */
export default function PageHero({ title, text, image = "/photos/hero-cruiser.webp", position = "center", crumbs = [], tabs, active, children }) {
  return (
    <>
      <section className="relative flex min-h-[400px] items-center overflow-hidden bg-gray-900 md:min-h-[450px]">
        <img src={image} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
        <div className="absolute inset-0 bg-black/60" />
        <div className="container-site relative pb-16 pt-32 text-center text-white">
          <h1 className="mx-auto max-w-5xl text-balance text-4xl font-light leading-tight md:text-6xl">{title}</h1>
          {text && <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-white/90">{text}</p>}
          <nav aria-label="Breadcrumb" className="mt-6 text-sm">
            <ol className="flex flex-wrap justify-center gap-x-2.5">
              {[{ label: "Home", href: "/" }, ...crumbs, { label: title }].map((c, i) => (
                <li key={i} className="flex gap-2.5">
                  {i > 0 && <span aria-hidden="true">&gt;</span>}
                  {c.href ? <a href={c.href} className="hover:text-orange-400">{c.label}</a> : <span aria-current="page" className="text-white/80">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          {children}
        </div>
      </section>
      {tabs && <SectionTabs tabs={tabs} active={active} />}
    </>
  )
}

/** Full-width photo band with one call to action, placed above the footer. */
export function PhotoBanner({ title = "Magic redefined", cta = SITE.cta, href = "/booking", image = "/photos/hero-elephants.webp" }) {
  return (
    <section className="relative flex min-h-[380px] items-center justify-center overflow-hidden bg-gray-900 md:min-h-[460px]">
      <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative px-4 text-center text-white">
        <h2 className="mb-8 text-balance text-4xl font-light md:text-5xl">{title}</h2>
        <a href={href} className="btn border border-white hover:bg-white hover:text-gray-900">{cta} <span aria-hidden="true" className="text-orange-400">⟶</span></a>
      </div>
    </section>
  )
}
