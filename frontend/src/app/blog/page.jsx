import { getBlogs } from "@/lib/api"
import { plainText } from "@/lib/sanitize"
import { sized } from "@/lib/photos"
import PageHero from "@/components/layout/PageHero"

export const revalidate = 300

export const metadata = {
  title: "Safari & travel blog",
  description: "Safari tips, destination guides and holiday ideas for Kenya, Tanzania and beyond from the Richworld Safaris team.",
  alternates: { canonical: "/blog" },
}

function formatDate(value) {
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
}

export default async function BlogPage() {
  const posts = await getBlogs()
  const recent = posts.slice(0, 5)
  return (
    <>
      <PageHero title="Blog" text="Destination guides, safari tips and holiday ideas from our team." image="/photos/hero-elephants.webp" />
      <div className="container-site grid gap-x-16 gap-y-14 py-16 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section aria-label="Articles" className="space-y-16">
          {posts.length === 0 && (
            <div className="bg-slate-50 px-6 py-16 text-center">
              <p className="mb-7 text-lg text-gray-600">Our first articles are on the way. In the meantime, browse our trips or see when to go.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <a href="/packages" className="btn-accent">Browse trips</a>
                <a href="/best-time-to-visit" className="btn-outline">Best time to visit</a>
              </div>
            </div>
          )}
          {posts.map((post) => (
            <article key={post._id}>
              <a href={`/blog/${post.slug}`} className="group block">
                {post.featuredImage && (
                  <div className="mb-6 h-64 overflow-hidden rounded-[3px] sm:h-[380px]">
                    <img src={sized(post.featuredImage, 1200)} alt={post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                )}
                <p className="text-xs font-medium uppercase text-gray-500">
                  <span className="text-orange-600">{post.category || "Blog"}</span>
                  {formatDate(post.date || post.createdAt) && ` · ${formatDate(post.date || post.createdAt)}`}
                </p>
                <h2 className="mt-3 text-2xl leading-snug text-gray-900 group-hover:text-orange-600">{post.title}</h2>
                <span aria-hidden="true" className="my-5 block h-px w-10 bg-gray-300" />
                <p className="leading-relaxed text-gray-600">{post.subtitle || plainText(post.content, 260)}</p>
                <span className="link-arrow mt-5">Read more <span aria-hidden="true" className="text-orange-600">⟶</span></span>
              </a>
            </article>
          ))}
        </section>

        <aside className="space-y-12 lg:border-l lg:border-gray-200 lg:pl-9">
          {recent.length > 0 && (
            <div>
              <h2 className="mb-6 border-b border-gray-200 pb-4 text-lg text-gray-900">Recent posts</h2>
              <ul className="space-y-5">
                {recent.map((p) => (
                  <li key={p._id}>
                    <a href={`/blog/${p.slug}`} className="group flex gap-4">
                      <img src={sized(p.featuredImage || "/photos/elephants.webp", 200)} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-[3px] object-cover" />
                      <span className="leading-snug text-gray-900 group-hover:text-orange-600"><span className="mb-1 block text-xs uppercase text-gray-500">{formatDate(p.date || p.createdAt)}</span>{p.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h2 className="mb-5 border-b border-gray-200 pb-4 text-lg text-gray-900">Travel guides</h2>
            <ul className="space-y-3 text-gray-600">
              <li><a href="/best-time-to-visit" className="hover:text-orange-600">Best time to visit, month by month</a></li>
              <li><a href="/destinations" className="hover:text-orange-600">Where we travel</a></li>
              <li><a href="/trip-finder" className="hover:text-orange-600">Find the trip that suits you</a></li>
              <li><a href="/faq" className="hover:text-orange-600">Booking and payment questions</a></li>
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-[3px] bg-orange-50">
            <div className="p-8 pb-6">
              <p className="mb-5 text-xs font-bold uppercase text-orange-700">Plan your trip</p>
              <p className="mb-6 text-xl font-semibold leading-snug text-gray-900">See a price estimate in five quick steps</p>
              <a href="/packages" className="btn-accent">See our trips</a>
            </div>
            <img src="/photos/hero-amboseli.webp" alt="" loading="lazy" className="h-44 w-full object-cover object-[75%_center]" />
          </div>
        </aside>
      </div>
    </>
  )
}
